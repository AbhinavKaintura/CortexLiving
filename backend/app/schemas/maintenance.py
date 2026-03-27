from pydantic import BaseModel, Field

from app.models.enums import TicketCategory, TicketPriority, TicketStatus


class MaintenanceTicketCreate(BaseModel):
    customer_phone: str = Field(min_length=5, max_length=32)
    title: str = Field(min_length=3, max_length=255)
    description: str = Field(min_length=5)
    category: TicketCategory


class MaintenanceTicketResponse(BaseModel):
    id: int
    customer_phone: str
    title: str
    description: str
    category: TicketCategory
    priority: TicketPriority
    status: TicketStatus
    assigned_to: str | None = None

    class Config:
        from_attributes = True
