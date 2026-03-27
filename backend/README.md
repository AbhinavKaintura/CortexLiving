# Cortex Living Backend

FastAPI backend for WhatsApp-first automation.

## Scope in this implementation

- MVP-1 foundation: missed call event webhook and WhatsApp fallback trigger.
- MVP-2 foundation: maintenance ticket API with emergency priority detection.
- Core persistence for conversations, messages, and maintenance tickets.

## Setup

1. Create virtual environment and activate it.
2. Install dependencies.
3. Copy `.env.example` to `.env` and update values.
4. Start the API server.

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

If your current directory is `backend/app`, either run:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

or from `backend` run:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API endpoints

- `GET /api/health`
- `POST /api/telephony/events`
- `POST /api/waha/webhook`
- `POST /api/maintenance/tickets`
- `GET /api/maintenance/tickets`

## Notes

- Current schema creation uses `Base.metadata.create_all` on startup for fast MVP iteration.
- Replace with Alembic migrations before production.
- WAHA client currently posts to `/api/sendText` and can be adapted to your exact WAHA version.
- Telephony and WAHA webhooks support optional HMAC SHA-256 signature verification with `X-Webhook-Signature`.
- WAHA delivery events update outbound message status when message IDs match persisted provider IDs.

## Missed call -> Vapi voice callback

This backend now supports triggering a Vapi outbound call when a missed call webhook is received.

Required env vars:

- `TELEPHONY_MISSED_CALL_TARGET_NUMBER`: Number that should trigger this flow (example: `8532893073`).
- `MISSED_CALL_VOICE_CALLBACK_ENABLED`: `true` to trigger Vapi outbound call.
- `MISSED_CALL_WHATSAPP_FALLBACK_ENABLED`: `true` to send WhatsApp welcome if Vapi call initiation fails.
- `VAPI_API_KEY`: Vapi private API key.
- `VAPI_ASSISTANT_ID`: Assistant ID from Vapi dashboard.
- `VAPI_PHONE_NUMBER_ID`: Phone Number ID in Vapi used for outbound calls.
- `VAPI_BASE_URL`: Defaults to `https://api.vapi.ai`.
- `VAPI_CALL_PHONE_PATH`: Defaults to `/call/phone`.

Behavior:

1. `POST /api/telephony/events` receives missed call event.
2. If event status is "not picked" and destination number matches `TELEPHONY_MISSED_CALL_TARGET_NUMBER`, backend starts a Vapi outbound call to the caller.
3. If Vapi call creation fails and WhatsApp fallback is enabled, backend sends the existing WhatsApp welcome message.

Important telephony note:

- If you want the caller to talk to AI immediately on the same inbound call, your telephony provider must support inbound call forwarding/answer webhook to Vapi (or a SIP bridge). Missed-call callback creates a new outbound call, not takeover of the original dropped call.
