"""Shared FastAPI API dependencies."""

from app.db.connection import get_db

__all__ = ["get_db"]
