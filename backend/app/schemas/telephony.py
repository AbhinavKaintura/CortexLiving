from datetime import datetime

from pydantic import BaseModel, Field

from app.models.enums import CallStatus


class TelephonyCallEvent(BaseModel):
    call_id: str = Field(min_length=3, max_length=128)
    from_number: str = Field(min_length=5, max_length=32)
    to_number: str = Field(min_length=5, max_length=32)
    status: CallStatus
    started_at: datetime | None = None
    ended_at: datetime | None = None
