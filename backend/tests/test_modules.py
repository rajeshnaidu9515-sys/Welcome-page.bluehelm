"""Tests for GET /api/modules returning database-seeded tabs and feature cards."""

from typing import Any


def test_get_modules_returns_seeded_tabs_and_features(api_request: Any) -> None:
    response = api_request("GET", "/api/modules")
    assert response.status_code == 200
    modules = response.json()["modules"]

    assert len(modules) == 4
    assert [m["slug"] for m in modules] == [
        "dark-web-monitoring",
        "autonomous-exposure-management",
        "brand-protection",
        "supply-chain-intelligence",
    ]

    dark_web = modules[0]
    assert dark_web["is_default"] is True
    assert [f["title"] for f in dark_web["features"]] == [
        "Credential breach detection",
        "Stealer log monitoring",
        "Hacker forum monitoring",
        "Black market monitoring",
        "Ransomware group tracking",
        "PII exposure detection",
    ]

    supply_chain = modules[3]
    assert [f["title"] for f in supply_chain["features"]] == [
        "Analytics dashboard",
        "Global news",
        "Third-party companies",
    ]
