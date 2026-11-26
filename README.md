# BlueHelm — Dark Web Monitoring Welcome Platform

Monorepo for the **BlueHelm** dark-themed security landing page (**Scout EASM + Core SIEM** with **Dark Web Monitoring** focus), built strictly with Next.js (App Router), TypeScript, Tailwind CSS, FastAPI, plain SQL migrations, Python standard-library `sqlite3`, Pytest, and React Testing Library.

## Repository Structure

```text
.
├── backend/
│   ├── app/
│   │   ├── api/routes/      # health, modules, report-requests, newsletter, dashboard stub
│   │   ├── core/            # config, OWASP headers, sliding-window rate limiter, HS256 JWT stub
│   │   ├── db/              # sqlite3 connection, SQL migration runner, idempotent seed script
│   │   ├── schemas/         # FastAPI built-in Pydantic validation models
│   │   └── main.py          # FastAPI app entrypoint
│   ├── migrations/          # Plain SQL migrations (0001_initial_schema.sql)
│   ├── tests/               # Pytest API & validation suite
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── app/                 # Next.js App Router layout, global styles, page
│   ├── components/          # Modular dark-mode sections & hand-written inline SVG icons
│   ├── config/              # Placeholder configs (recognition.ts, testimonials.ts)
│   ├── lib/                 # Typed REST API client
│   ├── tests/               # React Testing Library + Vitest suite
│   ├── types/               # Strict TypeScript interfaces
│   ├── .env.example
│   └── package.json
├── ARCHITECTURE.md
├── .env.example
└── README.md
```

## Setup & Running Locally

### 1. Backend (FastAPI + SQLite)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
copy .env.example .env
.\.venv\Scripts\python.exe -m app.db.migrator
.\.venv\Scripts\python.exe -m app.db.seed
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Endpoints:
- `GET /api/health` — API + SQLite health probe
- `GET /api/modules` — Database-backed module tabs and feature cards
- `POST /api/report-requests` — Validates `{email, domain}`, persists to `report_requests`, returns `201` (rate-limited)
- `POST /api/newsletter` — Deduplicates `{email}`, persists to `newsletter_subscribers`, returns `201` or `409` (rate-limited)
- `GET /api/dashboard/summary` — Auth-ready JWT + RBAC stub (`401`/`403`/`200`)

### 2. Frontend (Next.js + Tailwind CSS)

In a second terminal:

```powershell
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`.

## Running Tests & Quality Checks

### Backend Tests (Pytest)

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -v
```

### Frontend Tests, Typecheck, Lint & Build

```powershell
cd frontend
npm run typecheck
npm run lint
npm test
npm run build
```
