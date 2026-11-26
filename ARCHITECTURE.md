# BlueHelm Landing Platform Architecture

This monorepo implements the public welcome interface and intake API for **BlueHelm**, connecting dark web threat intake to **Scout EASM** and **Core SIEM** workflows.

## 1. Component Boundaries

- **Frontend (`frontend/`):** Next.js App Router single-page landing experience built in TypeScript and Tailwind CSS with zero external icon, UI, or animation dependencies. Module tabs and feature cards are fetched dynamically from `GET /api/modules`, while report requests (`POST /api/report-requests`) and newsletter subscriptions (`POST /api/newsletter`) enforce both client-side and server-side validation.
- **Backend API (`backend/`):** FastAPI REST service backed by Python standard-library `sqlite3` and plain SQL migrations (`backend/migrations/`). All queries use `?` parameter binding, CORS is restricted to `FRONTEND_ORIGIN`, `POST` routes enforce an in-memory sliding-window rate limiter, and OWASP baseline headers are attached via pure ASGI middleware.
- **Auth-Ready Console Boundary (`app/core/auth.py` & `app/api/routes/dashboard.py`):** Provides an HS256 JWT verification and role-guard dependency (`require_role("admin", "analyst")`) so future authenticated console views can mount alongside the public landing routes without refactoring security primitives.

## 2. How This Connects to BlueHelm, Scout EASM, and Core SIEM

1. **Public Intake (`report_requests`):** When a prospect submits a corporate domain (`your-company.com`) and work email, `POST /api/report-requests` validates and records the inquiry without triggering unverified active scans.
2. **Scout EASM Integration Point:** In production, an internal worker consumes recorded `report_requests` rows to scope external asset discovery (domains, subdomains, exposed services) inside **Scout EASM**.
3. **Dark Web Monitoring & Core SIEM Correlation:** Dark web breach signals (credential dumps, stealer logs, underground forum chatter, black markets, ransomware leak sites, and PII exposure) are normalized and correlated against Scout EASM asset boundaries inside **Core SIEM**, enabling automated detection rules and supply-chain risk triage.
