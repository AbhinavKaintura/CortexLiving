from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = Field(default="Cortex Living Backend", alias="APP_NAME")
    app_env: str = Field(default="development", alias="APP_ENV")
    app_host: str = Field(default="0.0.0.0", alias="APP_HOST")
    app_port: int = Field(default=8000, alias="APP_PORT")
    log_level: str = Field(default="INFO", alias="LOG_LEVEL")

    database_url: str = Field(alias="DATABASE_URL")

    waha_base_url: str = Field(alias="WAHA_BASE_URL")
    waha_session: str = Field(default="default", alias="WAHA_SESSION")
    waha_api_key: str | None = Field(default=None, alias="WAHA_API_KEY")

    manager_whatsapp_group: str = Field(alias="MANAGER_WHATSAPP_GROUP")
    default_bot_language: str = Field(default="en", alias="DEFAULT_BOT_LANGUAGE")
    supported_languages: str = Field(default="en,hi", alias="SUPPORTED_LANGUAGES")
    telephony_provider: str = Field(default="generic", alias="TELEPHONY_PROVIDER")
    telephony_webhook_secret: str | None = Field(default=None, alias="TELEPHONY_WEBHOOK_SECRET")
    waha_webhook_secret: str | None = Field(default=None, alias="WAHA_WEBHOOK_SECRET")
    telephony_missed_call_target_number: str | None = Field(default=None, alias="TELEPHONY_MISSED_CALL_TARGET_NUMBER")

    vapi_base_url: str = Field(default="https://api.vapi.ai", alias="VAPI_BASE_URL")
    vapi_call_phone_path: str = Field(default="/call/phone", alias="VAPI_CALL_PHONE_PATH")
    vapi_api_key: str | None = Field(default=None, alias="VAPI_API_KEY")
    vapi_assistant_id: str | None = Field(default=None, alias="VAPI_ASSISTANT_ID")
    vapi_phone_number_id: str | None = Field(default=None, alias="VAPI_PHONE_NUMBER_ID")

    missed_call_voice_callback_enabled: bool = Field(default=True, alias="MISSED_CALL_VOICE_CALLBACK_ENABLED")
    missed_call_whatsapp_fallback_enabled: bool = Field(default=True, alias="MISSED_CALL_WHATSAPP_FALLBACK_ENABLED")


@lru_cache
def get_settings() -> Settings:
    return Settings()
