"""Plain SQL migration runner for BlueHelm SQLite database."""

import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import List

from app.core.config import get_settings
from app.db.connection import open_connection


_MIGRATIONS_DIR = Path(__file__).resolve().parents[2] / "migrations"


def apply_migrations(
    conn: sqlite3.Connection, migrations_dir: Path = _MIGRATIONS_DIR
) -> List[str]:
    """Apply pending *.sql migration files in lexical order and record versions."""
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS schema_migrations (
            version TEXT PRIMARY KEY,
            applied_at TEXT NOT NULL
        );
        """
    )
    conn.commit()

    applied_rows = conn.execute("SELECT version FROM schema_migrations;").fetchall()
    already_applied = {row["version"] for row in applied_rows}

    newly_applied: List[str] = []
    for sql_file in sorted(migrations_dir.glob("*.sql")):
        version = sql_file.name
        if version in already_applied:
            continue

        sql_script = sql_file.read_text(encoding="utf-8")
        applied_at = datetime.now(timezone.utc).isoformat()
        with conn:
            conn.executescript(sql_script)
            conn.execute(
                "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?);",
                (version, applied_at),
            )
        newly_applied.append(version)

    return newly_applied


def main() -> None:
    """CLI entrypoint to run pending SQL migrations."""
    settings = get_settings()
    conn = open_connection(settings.database_path)
    try:
        applied = apply_migrations(conn)
        if applied:
            print(f"Applied migrations: {', '.join(applied)}")
        else:
            print("Database schema is up to date.")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
