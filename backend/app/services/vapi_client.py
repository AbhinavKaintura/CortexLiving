import httpx

from app.core.config import get_settings


class VapiClient:
    def __init__(self) -> None:
        self.settings = get_settings()

    def _ensure_required_settings(self) -> None:
        if not self.settings.vapi_api_key:
            raise RuntimeError("VAPI_API_KEY is not configured")
        if not self.settings.vapi_assistant_id:
            raise RuntimeError("VAPI_ASSISTANT_ID is not configured")
        if not self.settings.vapi_phone_number_id:
            raise RuntimeError("VAPI_PHONE_NUMBER_ID is not configured")

    async def create_outbound_call(self, to_number: str, metadata: dict[str, str] | None = None) -> str:
        self._ensure_required_settings()

        payload: dict[str, object] = {
            "assistantId": self.settings.vapi_assistant_id,
            "phoneNumberId": self.settings.vapi_phone_number_id,
            "customer": {"number": to_number},
        }
        if metadata:
            payload["metadata"] = metadata

        headers = {
            "Authorization": f"Bearer {self.settings.vapi_api_key}",
            "Content-Type": "application/json",
        }

        async with httpx.AsyncClient(timeout=12.0) as client:
            response = await client.post(
                f"{self.settings.vapi_base_url.rstrip('/')}/{self.settings.vapi_call_phone_path.strip('/')}",
                json=payload,
                headers=headers,
            )
            response.raise_for_status()
            data = response.json()

        call_id = data.get("id") or data.get("callId")
        if not call_id:
            raise RuntimeError("Vapi response did not include call id")

        return str(call_id)
