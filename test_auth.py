"""Tests for user authentication, password verification, and profile endpoints."""

from typing import Any


def test_login_success(api_request: Any) -> None:
    response = api_request(
        "POST",
        "/api/auth/login",
        json_body={
            "email": "analyst@bluehelm.dev",
            "password": "BlueHelmSecurePassword2026!",
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["email"] == "analyst@bluehelm.dev"
    assert data["user"]["role"] == "analyst"


def test_login_invalid_password(api_request: Any) -> None:
    response = api_request(
        "POST",
        "/api/auth/login",
        json_body={
            "email": "analyst@bluehelm.dev",
            "password": "WrongPassword123!",
        },
    )
    assert response.status_code == 401
    assert "Invalid email or password" in response.json()["detail"]


def test_login_nonexistent_user(api_request: Any) -> None:
    response = api_request(
        "POST",
        "/api/auth/login",
        json_body={
            "email": "ghost@bluehelm.dev",
            "password": "AnyPassword123!",
        },
    )
    assert response.status_code == 401
    assert "Invalid email or password" in response.json()["detail"]


def test_get_current_user_profile_with_valid_token(api_request: Any) -> None:
    login_resp = api_request(
        "POST",
        "/api/auth/login",
        json_body={
            "email": "admin@bluehelm.dev",
            "password": "BlueHelmAdminPassword2026!",
        },
    )
    token = login_resp.json()["access_token"]

    profile_resp = api_request(
        "GET",
        "/api/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert profile_resp.status_code == 200
    user = profile_resp.json()
    assert user["email"] == "admin@bluehelm.dev"
    assert user["role"] == "admin"
    assert user["full_name"] == "Security Administrator"
