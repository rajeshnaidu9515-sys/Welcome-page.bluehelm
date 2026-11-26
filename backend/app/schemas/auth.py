"""Pydantic validation schemas for authentication."""

import re
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.core.security import sanitize_text

_EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$")


class LoginRequest(BaseModel):
    """Payload for POST /api/auth/login."""

    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    email: str = Field(min_length=5, max_length=254)
    password: str = Field(min_length=8, max_length=128)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = sanitize_text(value).lower()
        if len(cleaned) > 254 or not _EMAIL_RE.match(cleaned):
            raise ValueError("Provide a valid work email address.")
        return cleaned


class LoginResponse(BaseModel):
    """Payload returned on successful login."""

    access_token: str
    token_type: Literal["bearer"]
    user: "UserOut"


class UserOut(BaseModel):
    """Public user profile."""

    id: str
    email: str
    full_name: str
    role: str


LoginResponse.model_rebuild()
