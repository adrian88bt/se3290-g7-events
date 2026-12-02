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
| System Code Generation (functional prototype: method, traceability, tests, deployment) | 1.2 · December 2, 2026 | [Markdown](docs/08-code-generation/System_Code_Generation_Best_Community_Service.md) · [PDF](docs/08-code-generation/System_Code_Generation_Best_Community_Service.pdf) · [Word](docs/08-code-generation/System_Code_Generation_Best_Community_Service.docx) |

Earlier versions (Scope v4.1–v4.8, SRS v3.1–v4.2, Working Prototype v1.0–v1.3, stakeholder overview v1.0–v1.4, and the ISU org events platform) are in [`docs/archive/`](docs/archive/).

## Functional prototype (v0.2)

**Live:** https://se3290-g7-events.vercel.app (Vercel; redeploy with `npx vercel deploy --prod` in `frontend/`). To run the end-to-end tests against it: `BASE_URL=https://se3290-g7-events.vercel.app npx playwright test`.

The `frontend/` app is a **functional prototype** of seven Prototype II journeys, with the Figma header and menus, generated from the Figma
design and the SRS (see [`docs/08-code-generation/`](docs/08-code-generation/)). It uses demo data saved in
the browser; there is no real sign-in, database, email, or payment. Use **Reset demo data** in the top bar to
start over.

| Journey | Pages | Requirements |
|---|---|---|
| J1 Find and register for an event | `/events`, `/events/[id]` | FR-1.7, FR-1.8 |
| J2 Host an Event (Pending room) | `/events/host`, `/dashboard` | FR-1.3 to FR-1.6, WBS 10.4 |
| J3 Book a room with catering | `/rooms`, `/rooms/book` | FR-2.1 to FR-2.3, FR-2.7 to FR-2.10 |
| J4 Organizations | `/organizations`, `/organizations/[slug]` | FR-8.1, FR-8.2, FR-8.11, FR-8.12 |
| J5 Get in touch and Requests inbox | `/get-in-touch`, `/admin/requests` | FR-1.24, FR-1.25, BR-13 |
| J6 Calendar (month and list) | `/calendar` | FR-2.2 |
| J7 Check-in desk and station kiosk | `/admin/check-in`, `/kiosk/[eventId]` | FR-1.9 to FR-1.12, FR-1.14, FR-1.20 |

Menu links to screens that are designed but not built open a "Coming in a later release" page (`/later/[slug]`)
that names the Figma frames and requirements.

Business rules live in `frontend/src/lib/rules.ts` and the mock service layer in
`frontend/src/stores/demoStore.ts`, so a later release can swap in the Django API without changing the pages.
The Django backend is still the foundation (health check only).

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
  src/app/          pages (App Router): events, rooms, organizations, get-in-touch, dashboard, admin
  src/components/   site header and footer, shared UI pieces
  src/lib/          domain types and business rules (unit tested)
  src/mocks/        demo data (all names are examples)
  src/stores/       Zustand stores, including the mock service layer
  src/theme/        MUI theme with ISU brand colors
  e2e/              Playwright journey tests
  scripts/          screenshot capture for the documents (npm run screens)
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

- Frontend: http://localhost:3000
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

The prototype does not need the backend: `cd frontend && npm ci && npm run dev` is enough.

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
