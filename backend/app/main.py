"""FastAPI application entrypoint for BlueHelm."""

from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import auth, dashboard, health, modules, newsletter, report_requests
from app.core.config import get_settings
from app.core.security import SecurityHeadersMiddleware
from app.db.connection import open_connection
from app.db.migrator import apply_migrations
from app.db.seed import seed_modules, seed_users


@asynccontextmanager
async def _lifespan(_app: FastAPI) -> AsyncGenerator[None, None]:
    settings = get_settings()
    conn = open_connection(settings.database_path)
    try:
        apply_migrations(conn)
        seed_modules(conn)
        seed_users(conn)
    finally:
        conn.close()
    yield


def create_app() -> FastAPI:
    """Create and configure the BlueHelm FastAPI application."""
    settings = get_settings()

    application = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description=(
            "Backend API for BlueHelm (Scout EASM + Core SIEM) Dark Web Monitoring."
        ),
        lifespan=_lifespan,
    )

    application.add_middleware(SecurityHeadersMiddleware)
    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Accept", "Authorization"],
    )

    application.include_router(health.router, prefix="/api")
    application.include_router(auth.router, prefix="/api")
    application.include_router(modules.router, prefix="/api")
    application.include_router(report_requests.router, prefix="/api")
    application.include_router(newsletter.router, prefix="/api")
    application.include_router(dashboard.router, prefix="/api")

    return application


app = create_app()
