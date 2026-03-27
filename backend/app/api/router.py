from fastapi import APIRouter

from app.api.routes import health, maintenance, telephony, waha

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(telephony.router, prefix="/telephony", tags=["telephony"])
api_router.include_router(waha.router, prefix="/waha", tags=["waha"])
api_router.include_router(maintenance.router, prefix="/maintenance", tags=["maintenance"])
