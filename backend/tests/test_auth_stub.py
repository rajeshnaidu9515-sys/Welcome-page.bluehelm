"""Tests for the auth-ready JWT and role-based access control dependency stub."""

from typing import Any

from app.core.auth import create_access_token
from app.core.config import Settings


def test_protected_dashboard_rejects_missing_and_invalid_tokens(
    api_request: Any, test_settings: Settings
) -> None:
    missing = api_request("GET", "/api/dashboard/summary")
    assert missing.status_code == 401

    expired = create_access_token(
        subject="analyst-1", role="analyst", settings=test_settings, ttl_seconds=-10
    )
    expired_resp = api_request(
        "GET",
        "/api/dashboard/summary",
        headers={"Authorization": f"Bearer {expired}"},
    )
    assert expired_resp.status_code == 401

    tampered = api_request(
        "GET",
        "/api/dashboard/summary",
        headers={"Authorization": "Bearer abc.def.ghi"},
    )
    assert tampered.status_code == 401


def test_protected_dashboard_enforces_role_authorization(
    api_request: Any, test_settings: Settings
) -> None:
    viewer_token = create_access_token(
        subject="viewer-1", role="viewer", settings=test_settings
    )
    forbidden = api_request(
        "GET",
        "/api/dashboard/summary",
        headers={"Authorization": f"Bearer {viewer_token}"},
    )
    assert forbidden.status_code == 403

    analyst_token = create_access_token(
        subject="analyst-1", role="analyst", settings=test_settings
    )
    allowed = api_request(
        "GET",
        "/api/dashboard/summary",
        headers={"Authorization": f"Bearer {analyst_token}"},
    )
    assert allowed.status_code == 200
    body = allowed.json()
    assert body["viewer"]["role"] == "analyst"
    assert body["metrics"]["report_requests_total"] == 0
