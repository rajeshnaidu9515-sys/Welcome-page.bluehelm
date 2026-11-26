"""Tests for POST /api/newsletter deduplication, validation, and rate limiting."""

from pathlib import Path
from typing import Any

from app.db.connection import open_connection


def test_newsletter_subscribe_and_duplicate_conflict(
    api_request: Any, test_db_path: Path
) -> None:
    first = api_request(
        "POST",
        "/api/newsletter",
        json_body={"email": "Threat.Intel@Company.IO"},
    )
    assert first.status_code == 201
    data = first.json()
    assert data["status"] == "subscribed"
    assert len(data["id"]) == 36

    duplicate = api_request(
        "POST",
        "/api/newsletter",
        json_body={"email": "threat.intel@company.io"},
    )
    assert duplicate.status_code == 409

    conn = open_connection(str(test_db_path))
    try:
        count = conn.execute("SELECT COUNT(*) FROM newsletter_subscribers;").fetchone()[
            0
        ]
        assert count == 1
    finally:
        conn.close()


def test_newsletter_rejects_invalid_email(api_request: Any) -> None:
    response = api_request(
        "POST",
        "/api/newsletter",
        json_body={"email": "invalid@@domain"},
    )
    assert response.status_code == 422


def test_newsletter_enforces_rate_limit(api_request: Any) -> None:
    for idx in range(3):
        resp = api_request(
            "POST",
            "/api/newsletter",
            json_body={"email": f"user{idx}@example.org"},
        )
        assert resp.status_code == 201

    limited = api_request(
        "POST",
        "/api/newsletter",
        json_body={"email": "user4@example.org"},
    )
    assert limited.status_code == 429
