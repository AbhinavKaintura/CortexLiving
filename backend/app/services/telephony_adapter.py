from collections.abc import Mapping

from app.models.enums import CallStatus
from app.schemas.telephony import TelephonyCallEvent


_NOT_PICKED_STATES = {"not_picked", "no-answer", "no_answer", "busy", "failed", "canceled", "cancelled"}
_PICKED_STATES = {"picked", "answered", "completed", "in-progress", "in_progress"}


class TelephonyPayloadAdapter:
    def normalize(self, payload: Mapping[str, object]) -> TelephonyCallEvent:
        call_id = str(payload.get("call_id") or payload.get("CallSid") or payload.get("id") or "")
        from_number = str(payload.get("from_number") or payload.get("From") or payload.get("from") or "")
        to_number = str(payload.get("to_number") or payload.get("To") or payload.get("to") or "")
        raw_status = str(payload.get("status") or payload.get("CallStatus") or payload.get("DialCallStatus") or "").strip().lower()

        if not call_id or not from_number or not to_number:
            raise ValueError("telephony payload missing required fields")

        if raw_status in _NOT_PICKED_STATES:
            status = CallStatus.NOT_PICKED
        elif raw_status in _PICKED_STATES:
            status = CallStatus.PICKED
        else:
            status = CallStatus.NOT_PICKED

        return TelephonyCallEvent(
            call_id=call_id,
            from_number=from_number,
            to_number=to_number,
            status=status,
        )
