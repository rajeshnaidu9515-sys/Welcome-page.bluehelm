"""Tests for GET /api/health, OWASP security headers, and CORS policy."""

from typing import Any


def test_health_endpoint_returns_ok_and_security_headers(api_request: Any) -> None:
    response = api_request("GET", "/api/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["database"] == "ok"
    assert body["service"] == "BlueHelm Security Platform API"

    assert response.headers["x-content-type-options"] == "nosniff"
    assert response.headers["x-frame-options"] == "DENY"
    assert response.headers["referrer-policy"] == "strict-origin-when-cross-origin"
    assert "camera=()" in response.headers["permissions-policy"]
    assert response.headers["cache-control"] == "no-store"


def test_cors_allows_configured_frontend_origin_and_blocks_unknown_origin(
    api_request: Any,
) -> None:
    allowed = api_request(
        "OPTIONS",
        "/api/modules",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert allowed.status_code == 200
    assert allowed.headers.get("access-control-allow-origin") == "http://localhost:3000"

    disallowed = api_request(
        "OPTIONS",
        "/api/modules",
        headers={
            "Origin": "https://untrusted.example.com",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert disallowed.headers.get("access-control-allow-origin") is None
