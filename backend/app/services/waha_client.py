import httpx

from app.core.config import get_settings


class WahaClient:
    def __init__(self) -> None:
        self.settings = get_settings()

    async def send_text(self, to: str, body: str) -> str | None:
        payload = {
            "chatId": to,
            "text": body,
            "session": self.settings.waha_session,
        }
        headers: dict[str, str] = {"Content-Type": "application/json"}
        if self.settings.waha_api_key:
            headers["X-Api-Key"] = self.settings.waha_api_key

        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.post(f"{self.settings.waha_base_url}/api/sendText", json=payload, headers=headers)
            response.raise_for_status()
            data = response.json() if response.content else {}
            if isinstance(data, dict):
                return data.get("id") or data.get("messageId")
            return None
