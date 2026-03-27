from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.enums import TicketPriority, TicketStatus
from app.models.ticket import MaintenanceTicket
from app.schemas.maintenance import MaintenanceTicketCreate


_EMERGENCY_KEYWORDS = {
    "fire",
    "spark",
    "short circuit",
    "water burst",
    "leak",
    "no power",
    "current",
}


def _detect_priority(text: str) -> TicketPriority:
    lower = text.lower()
    if any(keyword in lower for keyword in _EMERGENCY_KEYWORDS):
        return TicketPriority.HIGH
    return TicketPriority.NORMAL


class MaintenanceService:
    async def create_ticket(self, db: AsyncSession, payload: MaintenanceTicketCreate) -> MaintenanceTicket:
        priority = _detect_priority(f"{payload.title} {payload.description}")
        ticket = MaintenanceTicket(
            customer_phone=payload.customer_phone,
            title=payload.title,
            description=payload.description,
            category=payload.category,
            priority=priority,
            status=TicketStatus.NEW,
        )
        db.add(ticket)
        await db.commit()
        await db.refresh(ticket)
        return ticket

    async def list_tickets(self, db: AsyncSession) -> list[MaintenanceTicket]:
        rows = await db.scalars(select(MaintenanceTicket).order_by(MaintenanceTicket.created_at.desc()))
        return list(rows)
