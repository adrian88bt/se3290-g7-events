# Best Community Service Platform

SE 3290 Group 7. A community services website organized around:

- **5 core services:** Community Events (with or without a room; an event at the center waits as
  "Pending room" until its booking is confirmed), Rooms (with equipment and third-party catering add-ons),
  Classes, Transportation (free rides from volunteer drivers; organizers can also offer a shuttle for their
  event or class), and Home Care (volunteer yard work, chores, errands).
- **Common utilities (COTS):** Calendar (month view that breaks down into week, day, and list),
  List, Form, Search, Notifications.
- **Packages (at least one per core service):** Community Event + Transportation, Host an Event, Room + Catering
  (third-party vendor), Class + Transportation, Errand Run (Home Care + Transportation).
- **Supporting services:** Donations and Giving (its own Give page), volunteering, an Organizations
  directory with pages for ISU student orgs (such as the Asian Student Union and the Japanese Association)
  and campus centers (such as the Pappajohn Center for Entrepreneurship and the Student Innovation Center),
  reporting, and awards.
  Fees and donations link out to the ISU Student Organization Marketplace and the ISU Foundation.

## Documentation

Documents live in [`docs/`](docs/), one numbered folder per document. See [`docs/README.md`](docs/README.md) for what each one is for.

| Document | Version and date | Formats |
|---|---|---|
| Scope Deliverables (Scope Statement, WBS, WBS Dictionary, Appendices A–D) | 4.9 · November 14, 2026 | [Markdown](docs/01-scope/Scope_Deliverables_Best_Community_Service.md) · [PDF](docs/01-scope/Scope_Deliverables_Best_Community_Service.pdf) · [Word](docs/01-scope/Scope_Deliverables_Best_Community_Service.docx) |
| Software Requirements Specification (IEEE SRS template) | 4.3 · November 14, 2026 | [Markdown](docs/02-requirements/SRS_Best_Community_Service.md) · [PDF](docs/02-requirements/SRS_Best_Community_Service.pdf) · [Word](docs/02-requirements/SRS_Best_Community_Service.docx) |
| Working Prototype (Prototype I and Prototype II, screen descriptions and screenshots) | 1.4 · November 14, 2026 | [PDF](docs/03-prototype/Working_Prototype.pdf) |
| Project schedule (ClickUp Gantt chart) | 1.0 · November 12, 2026 | [PDF](docs/04-schedule/Project_Schedule_ClickUp.pdf) |
| Planned Features for Stakeholders | 1.5 · November 14, 2026 | [Markdown](docs/05-stakeholders/Stakeholder_Feature_Overview.md) · [PDF](docs/05-stakeholders/Stakeholder_Feature_Overview.pdf) · [Word](docs/05-stakeholders/Stakeholder_Feature_Overview.docx) |
| How the Student Innovation Center Hosts Events (benchmark research) | 1.0 · November 13, 2026 | [Markdown](docs/06-research/SIC_Event_Hosting_Research.md) · [PDF](docs/06-research/SIC_Event_Hosting_Research.pdf) · [Word](docs/06-research/SIC_Event_Hosting_Research.docx) |
| Risk Management (RBS, risk dictionary, probability impact matrix) | 1.0 · November 15, 2026 | [Markdown](docs/07-risk/Risk_Management_Best_Community_Service.md) · [PDF](docs/07-risk/Risk_Management_Best_Community_Service.pdf) · [Word](docs/07-risk/Risk_Management_Best_Community_Service.docx) |

Earlier versions (Scope v4.1–v4.8, SRS v3.1–v4.2, Working Prototype v1.0–v1.3, stakeholder overview v1.0–v1.4, and the ISU org events platform) are in [`docs/archive/`](docs/archive/).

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
docs/               project documents, one numbered folder each (see docs/README.md)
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
