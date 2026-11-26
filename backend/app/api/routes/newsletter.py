"""Endpoint for deduplicated newsletter email subscriptions."""

import logging
import sqlite3
from datetime import datetime, timezone
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_db
from app.core.rate_limit import enforce_post_rate_limit
from app.core.security import mask_email
from app.schemas.newsletter import (
    NewsletterSubscribeCreate,
    NewsletterSubscribeResponse,
)

logger = logging.getLogger("bluehelm.api.newsletter")
router = APIRouter(tags=["newsletter"])


@router.post(
    "/newsletter",
    response_model=NewsletterSubscribeResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(enforce_post_rate_limit)],
    summary="Subscribe to BlueHelm threat intelligence updates",
)
def subscribe_newsletter(
    payload: NewsletterSubscribeCreate,
    db: sqlite3.Connection = Depends(get_db),
) -> NewsletterSubscribeResponse:
    """Deduplicate and persist a newsletter subscriber email."""
    existing = db.execute(
        "SELECT id FROM newsletter_subscribers WHERE email = ?;",
        (payload.email,),
    ).fetchone()
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This email is already subscribed to updates.",
        )

    subscriber_id = str(uuid4())
    created_at = datetime.now(timezone.utc).isoformat()

    try:
        with db:
            db.execute(
                """
                INSERT INTO newsletter_subscribers (id, email, created_at)
                VALUES (?, ?, ?);
                """,
                (subscriber_id, payload.email, created_at),
            )
    except sqlite3.IntegrityError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This email is already subscribed to updates.",
        )

    logger.info(
        "Newsletter subscription created id=%s email=%s",
        subscriber_id,
        mask_email(payload.email),
    )
    return NewsletterSubscribeResponse(
        id=subscriber_id,
        status="subscribed",
        created_at=created_at,
    )
