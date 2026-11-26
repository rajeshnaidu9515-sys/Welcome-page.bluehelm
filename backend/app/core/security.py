"""Security headers ASGI middleware, sanitization, and PII-safe logging helpers."""

import re
from typing import MutableMapping, Sequence, Tuple

from starlette.types import ASGIApp, Message, Receive, Scope, Send


_CONTROL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def sanitize_text(value: str) -> str:
    """Strip outer whitespace and remove non-printable control characters."""
    return _CONTROL_CHARS_RE.sub("", value).strip()


def mask_email(email: str) -> str:
    """Redact local-part of email before logging to avoid exposing raw PII."""
    if "@" not in email:
        return "***"
    local, domain = email.split("@", 1)
    prefix = local[0] if local else "*"
    return f"{prefix}***@{domain}"


class SecurityHeadersMiddleware:
    """Pure ASGI middleware attaching OWASP baseline security headers."""

    def __init__(self, app: ASGIApp) -> None:
        self.app = app

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        path = scope.get("path", "")

        async def send_with_headers(message: Message) -> None:
            if message["type"] == "http.response.start":
                raw_headers: Sequence[Tuple[bytes, bytes]] = message.get("headers", [])
                headers_map: MutableMapping[bytes, bytes] = dict(raw_headers)
                headers_map[b"x-content-type-options"] = b"nosniff"
                headers_map[b"x-frame-options"] = b"DENY"
                headers_map[b"referrer-policy"] = b"strict-origin-when-cross-origin"
                headers_map[b"permissions-policy"] = (
                    b"camera=(), microphone=(), geolocation=()"
                )
                headers_map[b"content-security-policy"] = (
                    b"default-src 'self'; frame-ancestors 'none'"
                )
                if path.startswith("/api/"):
                    headers_map[b"cache-control"] = b"no-store"
                message["headers"] = list(headers_map.items())
            await send(message)

        await self.app(scope, receive, send_with_headers)
