from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import verify_hmac_sha256
from app.db.session import get_db_session
from app.services.missed_call_service import MissedCallService
from app.services.telephony_adapter import TelephonyPayloadAdapter

router = APIRouter()
service = MissedCallService()
adapter = TelephonyPayloadAdapter()
settings = get_settings()


@router.post("/events")
async def receive_call_event(
    request: Request,
    db: AsyncSession = Depends(get_db_session),
) -> dict[str, str]:
    body = await request.body()
    signature = request.headers.get("x-webhook-signature")
    if not verify_hmac_sha256(signature_header=signature, secret=settings.telephony_webhook_secret, payload=body):
        raise HTTPException(status_code=401, detail="invalid telephony signature")

    content_type = request.headers.get("content-type", "").lower()
    if "application/json" in content_type:
        payload_raw = await request.json()
    else:
        form_data = await request.form()
        payload_raw = dict(form_data)

    try:
        event = adapter.normalize(payload_raw)
    except (ValueError, TypeError) as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    return await service.handle_call_event(db=db, event=event)
