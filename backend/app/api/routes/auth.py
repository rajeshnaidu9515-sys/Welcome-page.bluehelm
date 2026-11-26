"""Authentication endpoints for user login, verification, and profile."""

import logging
import sqlite3

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_db
from app.core.auth import AuthenticatedUser, create_access_token, get_current_user
from app.core.passwords import verify_password
from app.core.rate_limit import enforce_post_rate_limit
from app.core.security import mask_email
from app.schemas.auth import LoginRequest, LoginResponse, UserOut

logger = logging.getLogger("bluehelm.api.auth")
router = APIRouter(prefix="/auth", tags=["auth"])


@router.post(
    "/login",
    response_model=LoginResponse,
    dependencies=[Depends(enforce_post_rate_limit)],
    summary="Authenticate with email and password",
)
def login(
    payload: LoginRequest,
    db: sqlite3.Connection = Depends(get_db),
) -> LoginResponse:
    """Verify credentials and return a signed HS256 access token."""
    user_row = db.execute(
        """
        SELECT id, email, hashed_password, full_name, role, is_active
        FROM users
        WHERE email = ?;
        """,
        (payload.email,),
    ).fetchone()

    if user_row is None:
        logger.warning("Failed login attempt for unknown email %s", mask_email(payload.email))
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user_row["is_active"]:
        logger.warning("Login attempt for deactivated account %s", mask_email(payload.email))
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is inactive. Please contact your security administrator.",
        )

    if not verify_password(payload.password, user_row["hashed_password"]):
        logger.warning("Failed login password verification for %s", mask_email(payload.email))
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = create_access_token(
        subject=user_row["id"],
        role=user_row["role"],
    )

    logger.info("User %s successfully authenticated (role=%s)", user_row["id"], user_row["role"])

    return LoginResponse(
        access_token=token,
        token_type="bearer",
        user=UserOut(
            id=user_row["id"],
            email=user_row["email"],
            full_name=user_row["full_name"],
            role=user_row["role"],
        ),
    )


@router.get(
    "/me",
    response_model=UserOut,
    summary="Get current authenticated user profile",
)
def get_current_user_profile(
    current_user: AuthenticatedUser = Depends(get_current_user),
    db: sqlite3.Connection = Depends(get_db),
) -> UserOut:
    """Return the profile of the verified JWT token holder."""
    user_row = db.execute(
        """
        SELECT id, email, full_name, role, is_active
        FROM users
        WHERE id = ?;
        """,
        (current_user.sub,),
    ).fetchone()

    if user_row is None or not user_row["is_active"]:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found or inactive.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return UserOut(
        id=user_row["id"],
        email=user_row["email"],
        full_name=user_row["full_name"],
        role=user_row["role"],
    )
