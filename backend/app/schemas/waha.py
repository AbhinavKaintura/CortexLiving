from pydantic import BaseModel, Field


class WahaWebhookMessage(BaseModel):
    id: str | None = None
    from_number: str = Field(alias="from")
    body: str | None = None


class WahaDeliveryStatus(BaseModel):
    id: str
    status: str


class WahaWebhookEvent(BaseModel):
    event: str
    message: WahaWebhookMessage | None = None
    status: WahaDeliveryStatus | None = None


class OutboundWhatsAppMessage(BaseModel):
    to: str
    body: str
