-- Migration 0001: Initial relational schema for BlueHelm welcome platform
-- Compatible with SQLite (dev) and structured with standard SQL foreign keys & indexes.

CREATE TABLE IF NOT EXISTS report_requests (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    domain TEXT NOT NULL,
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_report_requests_email
    ON report_requests (email);

CREATE INDEX IF NOT EXISTS ix_report_requests_domain
    ON report_requests (domain);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS ix_newsletter_subscribers_email
    ON newsletter_subscribers (email);

CREATE TABLE IF NOT EXISTS modules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    is_default INTEGER NOT NULL DEFAULT 0 CHECK (is_default IN (0, 1))
);

CREATE UNIQUE INDEX IF NOT EXISTS ix_modules_slug
    ON modules (slug);

CREATE TABLE IF NOT EXISTS module_features (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    module_id INTEGER NOT NULL,
    slug TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon_name TEXT NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (module_id) REFERENCES modules (id) ON DELETE CASCADE,
    UNIQUE (module_id, slug)
);

CREATE INDEX IF NOT EXISTS ix_module_features_module_id
    ON module_features (module_id);
