"""Application configuration loaded from environment variables and optional .env file."""

import os
from functools import lru_cache
from pathlib import Path
from typing import Dict, List


_BACKEND_ROOT = Path(__file__).resolve().parents[2]


def _load_dotenv_file(env_path: Path) -> Dict[str, str]:
    """Parse key=value pairs from a local .env file without extra dependencies."""
    values: Dict[str, str] = {}
    if not env_path.is_file():
        return values
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        if key:
            values[key] = val
    return values


def _get_env(key: str, default: str, dotenv_values: Dict[str, str]) -> str:
    return os.environ.get(key, dotenv_values.get(key, default))


class Settings:
    """Runtime settings for the BlueHelm FastAPI service."""

    def __init__(self) -> None:
        dotenv_values = _load_dotenv_file(_BACKEND_ROOT / ".env")
        self.app_name: str = _get_env(
            "APP_NAME", "BlueHelm Security Platform API", dotenv_values
        )
        self.app_version: str = _get_env("APP_VERSION", "1.0.0", dotenv_values)
        self.environment: str = _get_env("ENVIRONMENT", "development", dotenv_values)
        self.database_path: str = _get_env(
            "DATABASE_PATH", str(_BACKEND_ROOT / "bluehelm.db"), dotenv_values
        )
        self.frontend_origin: str = _get_env(
            "FRONTEND_ORIGIN", "http://localhost:3000", dotenv_values
        )
        self.extra_cors_origins: str = _get_env(
            "EXTRA_CORS_ORIGINS", "", dotenv_values
        )
        self.rate_limit_max_requests: int = int(
            _get_env("RATE_LIMIT_MAX_REQUESTS", "10", dotenv_values)
        )
        self.rate_limit_window_seconds: int = int(
            _get_env("RATE_LIMIT_WINDOW_SECONDS", "60", dotenv_values)
        )
        self.jwt_secret_key: str = _get_env(
            "JWT_SECRET_KEY", "dev-only-change-in-production", dotenv_values
        )
        self.jwt_token_ttl_seconds: int = int(
            _get_env("JWT_TOKEN_TTL_SECONDS", "3600", dotenv_values)
        )

    @property
    def cors_origins(self) -> List[str]:
        """Return deduplicated allowed CORS origins."""
        origins = [self.frontend_origin.strip()]
        if self.extra_cors_origins:
            origins.extend(
                origin.strip()
                for origin in self.extra_cors_origins.split(",")
                if origin.strip()
            )
        return list(dict.fromkeys(origin for origin in origins if origin))


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings instance."""
    return Settings()
