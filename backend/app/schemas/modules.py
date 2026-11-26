"""Pydantic response schemas for modules, features, and health checks."""

from typing import List, Literal

from pydantic import BaseModel


class ModuleFeatureOut(BaseModel):
    """Serialized capability card inside a BlueHelm module."""

    id: int
    slug: str
    title: str
    description: str
    icon_name: str
    display_order: int


class ModuleOut(BaseModel):
    """Serialized BlueHelm security module with ordered feature cards."""

    id: int
    slug: str
    name: str
    tagline: str
    description: str
    display_order: int
    is_default: bool
    features: List[ModuleFeatureOut]


class ModulesListResponse(BaseModel):
    """Payload returned by GET /api/modules."""

    modules: List[ModuleOut]


class HealthResponse(BaseModel):
    """Payload returned by GET /api/health."""

    status: Literal["ok"]
    service: str
    version: str
    database: Literal["ok"]
