import logging

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
import httpx

from app.core.config import get_settings
from app.models.conversation import Conversation, ConversationMessage
from app.models.enums import CallStatus, MessageDeliveryStatus
from app.schemas.telephony import TelephonyCallEvent
from app.services.vapi_client import VapiClient
from app.services.waha_client import WahaClient


def _welcome_message() -> str:
    return (
        "Hey! You contacted our PG. I am Cortex Living at your service. "
        "How can I help you today?\n"
        "Namaste! Aapne hamare PG se sampark kiya. Main Cortex Living hoon, batayein kaise madad karun?"
    )


class MissedCallService:
    def __init__(self) -> None:
        self.settings = get_settings()
        self.waha_client = WahaClient()
        self.vapi_client = VapiClient()

    @staticmethod
    def _normalize_phone(number: str) -> str:
        return "".join(ch for ch in number if ch.isdigit())

    def _is_target_number(self, number: str) -> bool:
        if not self.settings.telephony_missed_call_target_number:
            return True

        incoming = self._normalize_phone(number)
        target = self._normalize_phone(self.settings.telephony_missed_call_target_number)
        return incoming.endswith(target) or target.endswith(incoming)

    async def handle_call_event(self, db: AsyncSession, event: TelephonyCallEvent) -> dict[str, str]:
        if event.status != CallStatus.NOT_PICKED:
            return {"result": "ignored", "reason": "call_was_picked"}

        if not self._is_target_number(event.to_number):
            return {"result": "ignored", "reason": "not_target_number"}

        existing = await db.scalar(select(Conversation).where(Conversation.source_call_id == event.call_id))
        if existing:
            return {"result": "ignored", "reason": "duplicate_call_event"}

        conversation = Conversation(
            customer_phone=event.from_number,
            source_call_id=event.call_id,
            language=self.settings.default_bot_language,
        )
        db.add(conversation)
        await db.flush()

        call_attempt_message: ConversationMessage | None = None
        if self.settings.missed_call_voice_callback_enabled:
            call_attempt_message = ConversationMessage(
                conversation_id=conversation.id,
                direction="outbound",
                message_type="voice_call",
                body="Initiating Vapi voice callback for missed call.",
                delivery_status=MessageDeliveryStatus.PENDING,
            )
            db.add(call_attempt_message)
            await db.commit()
            await db.refresh(call_attempt_message)

        if self.settings.missed_call_voice_callback_enabled:
            try:
                call_id = await self.vapi_client.create_outbound_call(
                    to_number=event.from_number,
                    metadata={"sourceCallId": event.call_id, "targetNumber": event.to_number},
                )
                if call_attempt_message:
                    call_attempt_message.provider_message_id = call_id
                    call_attempt_message.delivery_status = MessageDeliveryStatus.SENT
                    await db.commit()
                return {
                    "result": "processed",
                    "action": "voice_callback_started",
                    "conversation_id": str(conversation.id),
                    "vapi_call_id": call_id,
                }
            except (httpx.HTTPError, RuntimeError) as exc:
                if call_attempt_message:
                    call_attempt_message.delivery_status = MessageDeliveryStatus.FAILED
                    await db.commit()
                logging.getLogger(__name__).warning("Failed to start Vapi callback: %s", exc)

                if not self.settings.missed_call_whatsapp_fallback_enabled:
                    return {
                        "result": "failed",
                        "reason": "voice_callback_failed",
                        "conversation_id": str(conversation.id),
                    }
        elif not self.settings.missed_call_whatsapp_fallback_enabled:
            return {
                "result": "ignored",
                "reason": "all_missed_call_actions_disabled",
                "conversation_id": str(conversation.id),
            }

        welcome = _welcome_message()
        outbound_message = ConversationMessage(
            conversation_id=conversation.id,
            direction="outbound",
            body=welcome,
            delivery_status=MessageDeliveryStatus.PENDING,
        )
        db.add(outbound_message)
        await db.commit()
        await db.refresh(outbound_message)

        try:
            provider_message_id = await self.waha_client.send_text(to=event.from_number, body=welcome)
            outbound_message.provider_message_id = provider_message_id
            outbound_message.delivery_status = MessageDeliveryStatus.SENT
            await db.commit()
        except httpx.HTTPError:
            outbound_message.delivery_status = MessageDeliveryStatus.FAILED
            await db.commit()
            raise

        return {
            "result": "processed_with_fallback",
            "action": "whatsapp_fallback_sent",
            "conversation_id": str(conversation.id),
        }

    async def escalate_to_manager_group(
        self,
        db: AsyncSession,
        customer_phone: str,
        summary: str,
        urgency: str = "normal",
    ) -> None:
        alert = (
            f"Escalation from bot\n"
            f"Customer: {customer_phone}\n"
            f"Urgency: {urgency}\n"
            f"Summary: {summary}"
        )
        await self.waha_client.send_text(to=self.settings.manager_whatsapp_group, body=alert)
