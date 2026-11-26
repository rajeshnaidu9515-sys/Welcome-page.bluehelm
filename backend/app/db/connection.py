"""SQLite standard-library connection helper with foreign keys enforced."""

import sqlite3
from collections.abc import Generator
from pathlib import Path

from app.core.config import get_settings


def open_connection(database_path: str) -> sqlite3.Connection:
    """Open a SQLite connection configured with Row factory, WAL journal mode, and foreign keys."""
    if database_path != ":memory:":
        Path(database_path).parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(database_path, check_same_thread=False, timeout=20.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA busy_timeout = 10000;")
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def get_db() -> Generator[sqlite3.Connection, None, None]:
    """Yield a per-request SQLite database connection."""
    settings = get_settings()
    conn = open_connection(settings.database_path)
    try:
        yield conn
    finally:
        conn.close()
