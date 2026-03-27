import hashlib
import hmac


def verify_hmac_sha256(signature_header: str | None, secret: str | None, payload: bytes) -> bool:
    if not secret:
        return True
    if not signature_header:
        return False

    expected = hmac.new(secret.encode("utf-8"), payload, hashlib.sha256).hexdigest()
    provided = signature_header.strip()
    if provided.startswith("sha256="):
        provided = provided.split("=", 1)[1]
    return hmac.compare_digest(provided, expected)
