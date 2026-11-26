"""Health check endpoint verifying API and SQLite database readiness."""

import sqlite3

from fastapi import APIRouter, Depends

from app.api.deps import get_db
from app.core.config import Settings, get_settings
from app.schemas.modules import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse, summary="Health check")
def health_check(
    db: sqlite3.Connection = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> HealthResponse:
    """Confirm FastAPI service availability and SQLite query execution."""
    db.execute("SELECT 1;").fetchone()
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        database="ok",
    )
