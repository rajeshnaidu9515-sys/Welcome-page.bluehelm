"""Auth-protected dashboard summary stub demonstrating JWT + RBAC dependency."""

import sqlite3
from typing import Dict

from fastapi import APIRouter, Depends

from app.api.deps import get_db
from app.core.auth import AuthenticatedUser, require_role

router = APIRouter(tags=["dashboard"])


@router.get(
    "/dashboard/summary",
    summary="Protected summary stub for future BlueHelm console",
)
def dashboard_summary(
    user: AuthenticatedUser = Depends(require_role("admin", "analyst")),
    db: sqlite3.Connection = Depends(get_db),
) -> Dict[str, object]:
    """Return aggregate counts (no PII) for authorized analysts/admins."""
    report_count = db.execute(
        "SELECT COUNT(*) AS cnt FROM report_requests;"
    ).fetchone()["cnt"]
    subscriber_count = db.execute(
        "SELECT COUNT(*) AS cnt FROM newsletter_subscribers;"
    ).fetchone()["cnt"]
    return {
        "viewer": {"sub": user.sub, "role": user.role},
        "metrics": {
            "report_requests_total": int(report_count),
            "newsletter_subscribers_total": int(subscriber_count),
        },
    }
