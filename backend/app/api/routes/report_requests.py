"""Endpoint for recording free dark web report requests."""

import logging
import sqlite3
from datetime import datetime, timezone
from uuid import uuid4

from fastapi import APIRouter, Depends, status

from app.api.deps import get_db
from app.core.rate_limit import enforce_post_rate_limit
from app.schemas.report_request import ReportRequestCreate, ReportRequestResponse

logger = logging.getLogger("bluehelm.api.report_requests")
router = APIRouter(tags=["report-requests"])


@router.post(
    "/report-requests",
    response_model=ReportRequestResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(enforce_post_rate_limit)],
    summary="Submit a free dark web report request",
)
def create_report_request(
    payload: ReportRequestCreate,
    db: sqlite3.Connection = Depends(get_db),
) -> ReportRequestResponse:
    """Validate and persist a dark web report request without running active scans."""
    request_id = str(uuid4())
    created_at = datetime.now(timezone.utc).isoformat()

    with db:
        db.execute(
            """
            INSERT INTO report_requests (id, email, domain, created_at)
            VALUES (?, ?, ?, ?);
            """,
            (request_id, payload.email, payload.domain, created_at),
        )

    logger.info(
        "Recorded report request id=%s domain=%s",
        request_id,
        payload.domain,
    )
    return ReportRequestResponse(
        id=request_id,
        domain=payload.domain,
        status="recorded",
        created_at=created_at,
    )
