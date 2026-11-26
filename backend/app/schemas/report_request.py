"""Pydantic validation schemas for free dark web report requests."""

import re
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.core.security import sanitize_text


_EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$")
_DOMAIN_RE = re.compile(
    r"^(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$"
)


class ReportRequestCreate(BaseModel):
    """Validated payload for POST /api/report-requests."""

    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    email: str = Field(min_length=5, max_length=254)
    domain: str = Field(min_length=3, max_length=253)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = sanitize_text(value).lower()
        if len(cleaned) > 254 or not _EMAIL_RE.match(cleaned):
            raise ValueError("Provide a valid work email address.")
        return cleaned

    @field_validator("domain")
    @classmethod
    def validate_domain(cls, value: str) -> str:
        cleaned = sanitize_text(value).lower()
        if "://" in cleaned or "/" in cleaned or " " in cleaned:
            raise ValueError("Enter a bare domain such as your-company.com.")
        if not _DOMAIN_RE.match(cleaned):
            raise ValueError("Provide a valid domain name (e.g., your-company.com).")
        return cleaned


class ReportRequestResponse(BaseModel):
    """Response returned after persisting a free dark web report request."""

    id: str
    domain: str
    status: Literal["recorded"]
    created_at: str
