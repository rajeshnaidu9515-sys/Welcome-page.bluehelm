"""Tests for POST /api/report-requests validation, persistence, and rate limiting."""

from pathlib import Path
from typing import Any

from app.db.connection import open_connection


def test_create_report_request_success(api_request: Any, test_db_path: Path) -> None:
    response = api_request(
        "POST",
        "/api/report-requests",
        json_body={
            "email": "Security.Lead@AcmeCorp.COM",
            "domain": "  ACMECORP.COM ",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["domain"] == "acmecorp.com"
    assert data["status"] == "recorded"
    assert len(data["id"]) == 36

    conn = open_connection(str(test_db_path))
    try:
        row = conn.execute(
            "SELECT email, domain FROM report_requests WHERE id = ?;", (data["id"],)
        ).fetchone()
        assert row is not None
        assert row["email"] == "security.lead@acmecorp.com"
        assert row["domain"] == "acmecorp.com"
    finally:
        conn.close()


def test_create_report_request_rejects_invalid_email(api_request: Any) -> None:
    response = api_request(
        "POST",
        "/api/report-requests",
        json_body={"email": "not-an-email", "domain": "your-company.com"},
    )
    assert response.status_code == 422


import pytest


@pytest.mark.parametrize(
    "bad_domain",
    [
        "https://your-company.com",
        "your-company.com/login",
        "localhost",
        "bad domain.com",
        "-invalid-.com",
        "a" * 255 + ".com",
    ],
)
def test_create_report_request_rejects_bad_domains(
    api_request: Any, bad_domain: str
) -> None:
    response = api_request(
        "POST",
        "/api/report-requests",
        json_body={"email": "sec@your-company.com", "domain": bad_domain},
    )
    assert response.status_code == 422, f"Expected 422 for domain: {bad_domain}"


def test_create_report_request_rejects_extra_fields(api_request: Any) -> None:
    response = api_request(
        "POST",
        "/api/report-requests",
        json_body={
            "email": "sec@your-company.com",
            "domain": "your-company.com",
            "run_active_scan": True,
        },
    )
    assert response.status_code == 422


def test_create_report_request_enforces_rate_limit(api_request: Any) -> None:
    for idx in range(3):
        resp = api_request(
            "POST",
            "/api/report-requests",
            json_body={
                "email": f"analyst{idx}@your-company.com",
                "domain": "your-company.com",
            },
        )
        assert resp.status_code == 201

    limited = api_request(
        "POST",
        "/api/report-requests",
        json_body={
            "email": "analyst4@your-company.com",
            "domain": "your-company.com",
        },
    )
    assert limited.status_code == 429
    assert "retry-after" in limited.headers
