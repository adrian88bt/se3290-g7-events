# ISU Organization Events & Recognition Platform

SE 3290 Group 7. An Iowa State–affiliated platform where student organizations publish events, get
Student Engagement authorization when required, track attendance and service hours, and earn
stats-based awards. Requirements live in [`docs/`](docs/) (SRS and Scope Deliverables).

This repository is the **foundation**: project structure, tooling, CI, and a health check. No product
features yet.

## Stack

| Layer | Technology |
|---|---|
| Backend | Django 5.2 LTS + Django REST Framework 3.15 |
| Frontend | Next.js 15 (React 19) + MUI v6 + TypeScript |
| Database | PostgreSQL 17 (pgvector, btree_gist) |
| Cache | Redis 7 |
| State | Zustand |
| Testing | pytest + factory-boy (backend), Vitest (frontend), Playwright (E2E) |
| Infrastructure | Docker, Kubernetes (Helm), GitLab CI |

## Layout

```
backend/            Django project
  config/           settings, URLs, WSGI/ASGI
  apps/accounts/    custom User model (set up before the first migration)
  apps/core/        health endpoint; migration enabling pgvector + btree_gist
frontend/           Next.js app (App Router)
  src/app/          layout, providers, home page
  src/theme/        MUI theme with ISU brand colors
  src/stores/       Zustand stores
  e2e/              Playwright tests
deploy/helm/        Kubernetes chart (placeholder)
docs/               SRS and Scope Deliverables
.github/workflows/  GitHub Actions CI (mirrors .gitlab-ci.yml)
.gitlab-ci.yml      GitLab CI
```

## Run it locally (Docker)

Requires Docker Desktop.

```sh
cp .env.example .env
docker compose up --build
```

- Frontend: http://localhost:3000 (shows "API: online" when the backend is reachable)
- API health: http://localhost:8000/api/v1/health/
- API docs (Swagger): http://localhost:8000/api/v1/docs/
- Django admin: http://localhost:8000/admin/ (create a user with `docker compose exec backend python manage.py createsuperuser`)

## Run it without Docker

Start PostgreSQL 17 with pgvector and Redis 7 yourself (or `docker compose up db redis`), then:

```sh
# backend (Python 3.12)
cd backend
python -m venv .venv && . .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
python manage.py migrate
python manage.py runserver

# frontend (Node 22)
cd frontend
npm ci
npm run dev
```

## Checks

| | Command (from `backend/` or `frontend/`) |
|---|---|
| Backend lint | `ruff check .` |
| Backend migrations up to date | `python manage.py makemigrations --check --dry-run` |
| Backend tests | `pytest` (needs PostgreSQL + Redis) |
| Frontend lint / types | `npm run lint` / `npm run typecheck` |
| Frontend unit tests | `npm test` |
| E2E | `npm run build && npm run test:e2e` (first run: `npx playwright install chromium`) |

CI runs all of these on every push and pull request.

## Conventions

- **API:** versioned under `/api/v1/`. Endpoints require authentication by default; opt out explicitly
  (as the health check does).
- **Brand:** use the tokens in `frontend/src/theme/theme.ts`. Gold `#F1BE48` is an accent only, never
  text and never next to black; never tint cardinal toward pink.
- **Time:** stored in UTC, shown in America/Chicago.

## Moving to GitLab

The GitLab pipeline is already in `.gitlab-ci.yml`. To move:

1. Create an empty project on GitLab (or use **New project → Import project → GitHub** to bring
   issues and merge requests along).
2. If not importing, push the code:
   ```sh
   git remote add gitlab git@<gitlab-host>:<group>/se3290-g7-events.git
   git push gitlab --all && git push gitlab --tags
   ```
3. Confirm the pipeline passes on GitLab. The runner must use the Docker (or Kubernetes) executor so the
   PostgreSQL and Redis `services:` can start.
4. Make GitLab the `origin`, then delete `.github/` and archive the GitHub repository.
