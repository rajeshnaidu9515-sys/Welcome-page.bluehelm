"""Pydantic validation schemas for newsletter subscriptions."""

import re
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.core.security import sanitize_text


_EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$")


class NewsletterSubscribeCreate(BaseModel):
    """Validated payload for POST /api/newsletter."""

    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    email: str = Field(min_length=5, max_length=254)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = sanitize_text(value).lower()
        if len(cleaned) > 254 or not _EMAIL_RE.match(cleaned):
            raise ValueError("Provide a valid email address.")
        return cleaned


class NewsletterSubscribeResponse(BaseModel):
    """Response returned after creating a newsletter subscription."""

    id: str
    status: Literal["subscribed"]
    created_at: str
