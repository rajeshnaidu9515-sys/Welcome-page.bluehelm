"""Secure password hashing and verification using Python standard library PBKDF2-HMAC-SHA256."""

import hashlib
import hmac
import os


_ITERATIONS = 600_000


def hash_password(password: str) -> str:
    """Generate a cryptographic salt and hash a plain-text password."""
    salt = os.urandom(16)
    key = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, _ITERATIONS)
    return f"{salt.hex()}:{key.hex()}"


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Safely verify a plain-text password against stored salt:hash."""
    try:
        salt_hex, key_hex = hashed_password.split(":", 1)
        salt = bytes.fromhex(salt_hex)
        expected_key = bytes.fromhex(key_hex)
    except (ValueError, AttributeError):
        return False

    computed_key = hashlib.pbkdf2_hmac(
        "sha256", plain_password.encode("utf-8"), salt, _ITERATIONS
    )
    return hmac.compare_digest(expected_key, computed_key)
