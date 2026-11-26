"""Idempotent SQLite seed script for BlueHelm modules and features."""

import sqlite3
from typing import Dict, List, TypedDict

from app.core.config import get_settings
from app.core.passwords import hash_password
from app.db.connection import open_connection
from app.db.migrator import apply_migrations


class FeatureSeed(TypedDict):
    slug: str
    title: str
    description: str
    icon_name: str
    display_order: int


class ModuleSeed(TypedDict):
    slug: str
    name: str
    tagline: str
    description: str
    display_order: int
    is_default: bool
    features: List[FeatureSeed]


MODULE_SEED_DATA: List[ModuleSeed] = [
    {
        "slug": "dark-web-monitoring",
        "name": "Dark Web Monitoring",
        "tagline": "Continuous intelligence across underground forums, dumps, and markets",
        "description": (
            "Surface leaked credentials, infostealer logs, underground forum chatter, "
            "and ransomware disclosures targeting your organization before exploitation."
        ),
        "display_order": 1,
        "is_default": True,
        "features": [
            {
                "slug": "credential-breach-detection",
                "title": "Credential breach detection",
                "description": (
                    "Spot leaked employee and customer credentials across dark web "
                    "dumps and combolists."
                ),
                "icon_name": "key",
                "display_order": 1,
            },
            {
                "slug": "stealer-log-monitoring",
                "title": "Stealer log monitoring",
                "description": (
                    "Track infostealer output exposing your users' sessions, "
                    "passwords, and cookies."
                ),
                "icon_name": "terminal",
                "display_order": 2,
            },
            {
                "slug": "hacker-forum-monitoring",
                "title": "Hacker forum monitoring",
                "description": (
                    "Follow chatter on underground forums where your brand, assets, "
                    "or data are mentioned."
                ),
                "icon_name": "forum",
                "display_order": 3,
            },
            {
                "slug": "black-market-monitoring",
                "title": "Black market monitoring",
                "description": (
                    "Detect your data, access, and accounts offered for sale on "
                    "illicit marketplaces."
                ),
                "icon_name": "market",
                "display_order": 4,
            },
            {
                "slug": "ransomware-group-tracking",
                "title": "Ransomware group tracking",
                "description": (
                    "Get early warning when ransomware crews list victims or leak "
                    "stolen data."
                ),
                "icon_name": "alert",
                "display_order": 5,
            },
            {
                "slug": "pii-exposure-detection",
                "title": "PII exposure detection",
                "description": (
                    "Find exposed personal data before it fuels fraud and account "
                    "takeover."
                ),
                "icon_name": "user-shield",
                "display_order": 6,
            },
        ],
    },
    {
        "slug": "autonomous-exposure-management",
        "name": "Autonomous Exposure Management",
        "tagline": "Continuous external attack surface discovery powered by Scout EASM",
        "description": (
            "Discover internet-facing infrastructure, validate exposed services, "
            "and route prioritized findings into Core SIEM correlation workflows."
        ),
        "display_order": 2,
        "is_default": False,
        "features": [
            {
                "slug": "external-asset-discovery",
                "title": "External asset discovery",
                "description": (
                    "Continuously map domains, subdomains, APIs, and cloud-facing "
                    "services across your perimeter."
                ),
                "icon_name": "radar",
                "display_order": 1,
            },
            {
                "slug": "exposure-prioritization",
                "title": "Exposure prioritization",
                "description": (
                    "Rank misconfigurations and exposed entry points by exploitability "
                    "and operational impact."
                ),
                "icon_name": "shield",
                "display_order": 2,
            },
            {
                "slug": "siem-alert-correlation",
                "title": "SIEM alert correlation",
                "description": (
                    "Enrich Core SIEM detections with live Scout EASM asset context "
                    "to accelerate triage."
                ),
                "icon_name": "activity",
                "display_order": 3,
            },
        ],
    },
    {
        "slug": "brand-protection",
        "name": "Brand Protection",
        "tagline": "Detect impersonation, spoofed domains, and external brand abuse",
        "description": (
            "Monitor lookalike domains, phishing infrastructure, and unauthorized "
            "brand usage targeting employees and customers."
        ),
        "display_order": 3,
        "is_default": False,
        "features": [
            {
                "slug": "lookalike-domain-detection",
                "title": "Lookalike domain detection",
                "description": (
                    "Identify newly registered typosquatting domains and suspicious "
                    "TLS certificates referencing your brand."
                ),
                "icon_name": "globe",
                "display_order": 1,
            },
            {
                "slug": "impersonation-alerts",
                "title": "Impersonation alerts",
                "description": (
                    "Spot fraudulent social profiles, fake login portals, and spoofed "
                    "communications early."
                ),
                "icon_name": "alert",
                "display_order": 2,
            },
            {
                "slug": "evidence-packaging",
                "title": "Evidence packaging",
                "description": (
                    "Organize verified indicators and timestamps to streamline "
                    "remediation and takedown workflows."
                ),
                "icon_name": "check",
                "display_order": 3,
            },
        ],
    },
    {
        "slug": "supply-chain-intelligence",
        "name": "Supply Chain Intelligence",
        "tagline": "Visibility into third-party posture, global threats, and partner risk",
        "description": (
            "Assess third-party cyber posture, correlate global attack developments, "
            "and surface vendor exposures before downstream impact."
        ),
        "display_order": 4,
        "is_default": False,
        "features": [
            {
                "slug": "analytics-dashboard",
                "title": "Analytics dashboard",
                "description": (
                    "Optimize your third-party risk management with the analytics "
                    "board."
                ),
                "icon_name": "chart",
                "display_order": 1,
            },
            {
                "slug": "global-news",
                "title": "Global news",
                "description": (
                    "Gain actionable insights from global cyber attack trends."
                ),
                "icon_name": "globe",
                "display_order": 2,
            },
            {
                "slug": "third-party-companies",
                "title": "Third-party companies",
                "description": (
                    "Identify potential risks and ensure the security of your supply "
                    "chain."
                ),
                "icon_name": "building",
                "display_order": 3,
            },
        ],
    },
]


def seed_modules(conn: sqlite3.Connection) -> Dict[str, int]:
    """Idempotently upsert modules and features using parameterized SQL."""
    modules_upserted = 0
    features_upserted = 0

    with conn:
        for mod in MODULE_SEED_DATA:
            conn.execute(
                """
                INSERT INTO modules (slug, name, tagline, description, display_order, is_default)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(slug) DO UPDATE SET
                    name = excluded.name,
                    tagline = excluded.tagline,
                    description = excluded.description,
                    display_order = excluded.display_order,
                    is_default = excluded.is_default;
                """,
                (
                    mod["slug"],
                    mod["name"],
                    mod["tagline"],
                    mod["description"],
                    mod["display_order"],
                    1 if mod["is_default"] else 0,
                ),
            )
            modules_upserted += 1

            row = conn.execute(
                "SELECT id FROM modules WHERE slug = ?;", (mod["slug"],)
            ).fetchone()
            assert row is not None
            module_id = int(row["id"])

            for feat in mod["features"]:
                conn.execute(
                    """
                    INSERT INTO module_features (
                        module_id, slug, title, description, icon_name, display_order
                    )
                    VALUES (?, ?, ?, ?, ?, ?)
                    ON CONFLICT(module_id, slug) DO UPDATE SET
                        title = excluded.title,
                        description = excluded.description,
                        icon_name = excluded.icon_name,
                        display_order = excluded.display_order;
                    """,
                    (
                        module_id,
                        feat["slug"],
                        feat["title"],
                        feat["description"],
                        feat["icon_name"],
                        feat["display_order"],
                    ),
                )
                features_upserted += 1

    return {
        "modules_upserted": modules_upserted,
        "features_upserted": features_upserted,
    }


def seed_users(conn: sqlite3.Connection) -> int:
    """Seed initial default security analyst and admin accounts with hashed passwords."""
    initial_users = [
        {
            "id": "usr-analyst-001",
            "email": "analyst@bluehelm.dev",
            "password": "BlueHelmSecurePassword2026!",
            "full_name": "Security Analyst",
            "role": "analyst",
        },
        {
            "id": "usr-admin-001",
            "email": "admin@bluehelm.dev",
            "password": "BlueHelmAdminPassword2026!",
            "full_name": "Security Administrator",
            "role": "admin",
        },
    ]

    users_upserted = 0
    with conn:
        for u in initial_users:
            existing = conn.execute("SELECT id FROM users WHERE email = ?;", (u["email"],)).fetchone()
            if existing is None:
                hashed = hash_password(u["password"])
                conn.execute(
                    """
                    INSERT INTO users (id, email, hashed_password, full_name, role, is_active, created_at)
                    VALUES (?, ?, ?, ?, ?, 1, '2026-11-26T00:00:00Z');
                    """,
                    (u["id"], u["email"], hashed, u["full_name"], u["role"]),
                )
                users_upserted += 1
    return users_upserted


def main() -> None:
    """CLI entrypoint: ensure migrations are applied and seed modules."""
    settings = get_settings()
    conn = open_connection(settings.database_path)
    try:
        apply_migrations(conn)
        counts = seed_modules(conn)
        users_count = seed_users(conn)
        print(
            f"Seed complete: {counts['modules_upserted']} modules, "
            f"{counts['features_upserted']} features, {users_count} users."
        )
    finally:
        conn.close()


if __name__ == "__main__":
    main()
