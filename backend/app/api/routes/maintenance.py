from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db_session
from app.schemas.maintenance import MaintenanceTicketCreate, MaintenanceTicketResponse
from app.services.maintenance_service import MaintenanceService

router = APIRouter()
service = MaintenanceService()


@router.post("/tickets", response_model=MaintenanceTicketResponse)
async def create_ticket(
    payload: MaintenanceTicketCreate,
    db: AsyncSession = Depends(get_db_session),
) -> MaintenanceTicketResponse:
    ticket = await service.create_ticket(db=db, payload=payload)
    return MaintenanceTicketResponse.model_validate(ticket)


@router.get("/tickets", response_model=list[MaintenanceTicketResponse])
async def list_tickets(db: AsyncSession = Depends(get_db_session)) -> list[MaintenanceTicketResponse]:
    tickets = await service.list_tickets(db=db)
    return [MaintenanceTicketResponse.model_validate(item) for item in tickets]
