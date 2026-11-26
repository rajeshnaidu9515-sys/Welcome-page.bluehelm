"""Modules endpoint serving database-backed BlueHelm tabs and feature cards."""

import sqlite3
from typing import Dict, List

from fastapi import APIRouter, Depends

from app.api.deps import get_db
from app.schemas.modules import ModuleFeatureOut, ModuleOut, ModulesListResponse

router = APIRouter(tags=["modules"])


@router.get("/modules", response_model=ModulesListResponse, summary="List modules")
def list_modules(db: sqlite3.Connection = Depends(get_db)) -> ModulesListResponse:
    """Return ordered platform modules and their feature cards from SQLite."""
    module_rows = db.execute(
        """
        SELECT id, slug, name, tagline, description, display_order, is_default
        FROM modules
        ORDER BY display_order ASC, id ASC;
        """
    ).fetchall()

    feature_rows = db.execute(
        """
        SELECT id, module_id, slug, title, description, icon_name, display_order
        FROM module_features
        ORDER BY display_order ASC, id ASC;
        """
    ).fetchall()

    features_by_module: Dict[int, List[ModuleFeatureOut]] = {}
    for row in feature_rows:
        mod_id = int(row["module_id"])
        features_by_module.setdefault(mod_id, []).append(
            ModuleFeatureOut(
                id=int(row["id"]),
                slug=str(row["slug"]),
                title=str(row["title"]),
                description=str(row["description"]),
                icon_name=str(row["icon_name"]),
                display_order=int(row["display_order"]),
            )
        )

    modules = [
        ModuleOut(
            id=int(row["id"]),
            slug=str(row["slug"]),
            name=str(row["name"]),
            tagline=str(row["tagline"]),
            description=str(row["description"]),
            display_order=int(row["display_order"]),
            is_default=bool(row["is_default"]),
            features=features_by_module.get(int(row["id"]), []),
        )
        for row in module_rows
    ]

    return ModulesListResponse(modules=modules)
