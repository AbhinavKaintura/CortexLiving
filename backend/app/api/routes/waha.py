from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import verify_hmac_sha256
from app.db.session import get_db_session
from app.models.conversation import Conversation, ConversationMessage
from app.models.enums import MessageDeliveryStatus
from app.schemas.waha import WahaWebhookEvent
from app.services.missed_call_service import MissedCallService

router = APIRouter()
service = MissedCallService()
settings = get_settings()


_WAHA_DELIVERY_STATUS_MAP = {
    "sent": MessageDeliveryStatus.SENT,
    "delivered": MessageDeliveryStatus.DELIVERED,
    "read": MessageDeliveryStatus.READ,
    "failed": MessageDeliveryStatus.FAILED,
    "received": MessageDeliveryStatus.RECEIVED,
}


async def _get_or_create_conversation(db: AsyncSession, customer_phone: str) -> Conversation:
    existing = await db.scalar(
        select(Conversation)
        .where(Conversation.customer_phone == customer_phone)
        .order_by(Conversation.created_at.desc())
        .limit(1)
    )
    if existing:
        return existing
    created = Conversation(customer_phone=customer_phone)
    db.add(created)
    await db.flush()
    return created


@router.post("/webhook")
async def receive_waha_event(
    request: Request,
    db: AsyncSession = Depends(get_db_session),
) -> dict[str, str]:
    body = await request.body()
    signature = request.headers.get("x-webhook-signature")
    if not verify_hmac_sha256(signature_header=signature, secret=settings.waha_webhook_secret, payload=body):
        raise HTTPException(status_code=401, detail="invalid waha signature")

    payload = WahaWebhookEvent.model_validate_json(body)

    if payload.event in {"message.status", "message.ack", "message.delivered"} and payload.status:
        target = await db.scalar(
            select(ConversationMessage).where(ConversationMessage.provider_message_id == payload.status.id)
        )
        if target:
            target.delivery_status = _WAHA_DELIVERY_STATUS_MAP.get(payload.status.status.lower(), MessageDeliveryStatus.SENT)
            await db.commit()
            return {"result": "delivery_updated"}
        return {"result": "delivery_unknown_message"}

    message = payload.message
    if not message or not message.body:
        return {"result": "ignored"}

    conversation = await _get_or_create_conversation(db=db, customer_phone=message.from_number)

    db.add(
        ConversationMessage(
            conversation_id=conversation.id,
            direction="inbound",
            body=message.body,
            provider_message_id=message.id,
            delivery_status=MessageDeliveryStatus.RECEIVED,
        )
    )
    await db.commit()

    lowered = message.body.lower()
    if "manager" in lowered or "human" in lowered or "urgent" in lowered:
        await service.escalate_to_manager_group(
            db=db,
            customer_phone=message.from_number,
            summary=message.body,
            urgency="high" if "urgent" in lowered else "normal",
        )
        return {"result": "escalated"}

    return {"result": "stored"}
