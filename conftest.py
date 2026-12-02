"""Shared Pytest fixtures for isolated SQLite database and ASGI API testing."""

import asyncio
from pathlib import Path
from typing import Any, Dict, Generator, Optional

import httpx
import pytest

from app.core.config import Settings, get_settings
from app.core.rate_limit import rate_limiter
from app.db.connection import open_connection
from app.db.migrator import apply_migrations
from app.db.seed import seed_modules, seed_users
from app.main import create_app


@pytest.fixture()
def test_db_path(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Path:
    """Create a fresh migrated and seeded SQLite database for each test."""
    db_file = tmp_path / "bluehelm_test.db"
    monkeypatch.setenv("DATABASE_PATH", str(db_file))
    monkeypatch.setenv("FRONTEND_ORIGIN", "http://localhost:3000")
    monkeypatch.setenv("RATE_LIMIT_MAX_REQUESTS", "3")
    monkeypatch.setenv("RATE_LIMIT_WINDOW_SECONDS", "60")
    monkeypatch.setenv("JWT_SECRET_KEY", "test-secret-key-for-unit-tests")

    get_settings.cache_clear()
    rate_limiter.reset()

    conn = open_connection(str(db_file))
    try:
        apply_migrations(conn)
        seed_modules(conn)
        seed_users(conn)
    finally:
        conn.close()

    return db_file


@pytest.fixture()
def test_settings(test_db_path: Path) -> Settings:
    """Return active test Settings instance."""
    return get_settings()


@pytest.fixture()
def api_request(
    test_db_path: Path,
) -> Generator[Any, None, None]:
    """Return a synchronous helper invoking the FastAPI ASGI app via httpx."""
    application = create_app()

    def _call(
        method: str,
        path: str,
        json_body: Optional[Dict[str, Any]] = None,
        headers: Optional[Dict[str, str]] = None,
    ) -> httpx.Response:
        async def _send() -> httpx.Response:
            transport = httpx.ASGITransport(app=application)
            async with httpx.AsyncClient(
                transport=transport, base_url="http://testserver"
            ) as client:
                return await client.request(
                    method, path, json=json_body, headers=headers
                )

        return asyncio.run(_send())

    yield _call
    rate_limiter.reset()
    get_settings.cache_clear()
