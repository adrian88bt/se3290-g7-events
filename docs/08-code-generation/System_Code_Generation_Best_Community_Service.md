---
title: "System Code Generation"
subtitle: "Best Community Service Platform"
author: "Group 7 · Adrian Thongsavath, Cai Chen, Miray Hirabayashi, Winson Vetsavong"
date: "Version 1.0 · November 30, 2026 · Functional prototype generated from the Prototype II design and SRS v4.3"
toc-title: "Contents"
---

## Revision History

| Version | Date | Changes | Author |
|---|---|---|---|
| 1.0 | November 30, 2026 | First release: functional prototype v0.1 (five journeys), generation method, traceability, test results, and deployment. | Group 7 |

## 1. Purpose and scope

This deliverable turns the approved design into working code. We used an AI coding agent to generate a **functional prototype** of the Best Community Service platform from three inputs:

- the **Prototype II** Figma design (95 screens, 36 flows);
- the **Software Requirements Specification v4.3** (128 functional requirements);
- the **Scope Deliverables v4.9** (WBS and WBS dictionary).

The prototype is not production code. It runs in the browser with **demo data** and a **mock service layer** in place of the Django API. There is no real sign-in, database, email, or payment. It shows that the main journeys work end to end and follow the business rules in the SRS, and it gives the team a codebase to build the real system on.

| Item | Value |
|---|---|
| Repository | github.com/adrian88bt/se3290-g7-events (folder `frontend/`) |
| Commit | `2e34e4b` (tag `v0.1-prototype`) |
| Live prototype | Vercel (see section 8) |
| Generated code | 28 files, about 4,200 lines: 2,186 in pages, 553 in components, 503 in business rules, 345 in demo data, 414 in the store, and 517 in tests and scripts |
| Checks | 28 unit tests and 8 end-to-end tests pass; lint, type check, and production build pass |

### 1.1 What was built: five journeys

We chose five journeys from the **Must** requirements. Together they cover the platform's anchor service (Community Events), the service that makes it different (Host an Event, which combines Rooms and Events), and the organization features added in SRS v4.3.

| # | Journey | Pages | Requirements | WBS |
|---|---|---|---|---|
| J1 | Find an event and register, with an optional shuttle seat | `/events`, `/events/[id]` | FR-1.7, FR-1.8 | 1.3.1, 1.3.2, 10.3 |
| J2 | Host an Event: "Where is it?" and "Pending room" | `/events/host`, `/dashboard` | FR-1.3 to FR-1.6 | 1.2, 1.2.1, 1.2.2, 10.4 |
| J3 | Book a room with an approved caterer | `/rooms`, `/rooms/book` | FR-2.1 to FR-2.3, FR-2.7 to FR-2.10 | 2.1.1, 2.1.2, 2.2.1, 2.2.3, 2.3.2, 2.3.3, 10.2 |
| J4 | Browse organizations and contact one | `/organizations`, `/organizations/[slug]` | FR-8.1, FR-8.2, FR-8.11, FR-8.12 | 8.1.1, 8.1.2, 8.1.3 |
| J5 | Get in touch about an event, then work the request in the admin inbox | `/get-in-touch`, `/admin/requests` | FR-1.24, FR-1.25, BR-13 | 1.1.5, 10.9 |

### 1.2 What is mocked or left out

| Area | In this prototype |
|---|---|
| Sign-in (ISU SSO, Okta) | Mocked: one demo user, "Jordan Lee (example)", an events officer of the Asian Student Union. |
| Database and API | Mocked: a Zustand store saved in the browser (localStorage). "Reset demo data" in the top bar restores the starting data. |
| Rooms Coordinator review | Mocked: a "Demo only" box on the dashboard approves or declines room bookings. The real back-office screen is out of scope. |
| ISU Student Engagement approval (FR-1.2) | Mocked: treated as approved. |
| Payments, fees, and the rental agreement (FR-2.4) | Not built. Pages say fees are paid on the ISU Student Organization Marketplace. |
| Email and text notifications | Not sent. Confirmation pages say what would be sent. |
| Check-in kiosk and stations (FR-1.9 to FR-1.12) | Not built (next candidate journey). |
| Classes, Transportation, Home Care, Donations | Shown on the home page as "Not in this prototype". |

## 2. How the code was generated

### 2.1 Tools

| Tool | Role |
|---|---|
| Claude Code (Anthropic; model Claude Opus 5.5) | AI coding agent: planned the build, read the design and requirements, wrote the code and tests, ran the checks, and fixed failures. |
| Figma MCP server | Gave the agent read-only access to the Prototype II file: the list of frames and screenshots of each frame used. |
| Next.js 15, React 19, MUI v6, TypeScript, Zustand | The existing frontend foundation from October 11. The prototype reuses it, so nothing new had to be installed. |
| Vitest and Playwright | Unit tests for business rules; browser tests for each journey. |
| GitHub and GitHub Actions | Version control and continuous integration on every push. |
| Vercel | Hosting for the live prototype. |

Our step guide (`08 System Code Generation/opencode_figma_prototype_guide.md`) was written for OpenCode. We followed the same nine steps with Claude Code. Section 2.2 maps them, and appendix A gives the guide's prompts filled in for our project, so a teammate can repeat the process with either tool.

### 2.2 Process

The process follows the rules for AI agents from Figma and Anthropic:

- read the design before coding;
- define "done" before building;
- give the agent checks it can run;
- check the result against the design before calling it finished.

| Step (from the guide) | What happened |
|---|---|
| 1. Set up and read the inputs | The agent read the repository, the SRS, the Scope, and the 08 folder. It confirmed that the repository held only the October 11 foundation (about 400 lines and a health check). |
| 2. Read the Figma design | It listed all 100+ frames on the Prototype II page and downloaded screenshots of the 10 frames used: 01, 06e, 13, 27, 40a, 41a, 50d, 55b, 64, and 66. |
| 3. Match requirements to the design | It pulled the Must requirements and their WBS IDs from the SRS. The trace column of the SRS gave the WBS links (section 4). |
| 4. Plan the build | It proposed five journeys, a mock service layer, the existing stack, and Vercel. Adrian approved the plan: generate the code, then write the document; host on Vercel; stay on GitHub. |
| 5. Build | Order: data types and business rules first, then the store, the shared layout, and each journey. |
| 6. Test | It ran lint, type check, unit tests, the production build, Playwright journey tests, and a check that the pages fit a phone screen. It took screenshots and compared them with the Figma frames (section 5). |
| 7–8. Deploy | It pushed to GitHub (CI ran), then deployed to Vercel (section 8). |
| 9. Hand off | It updated the README and wrote this document. |

### 2.3 Prompt pattern

Every prompt to the agent used the six parts from our guide: **Role, Context, Task, Requirements, Constraints, Output format.** The constraints that mattered most:

- **Scope:** the SRS decides what is in; Figma decides the look.
- **Mock only:** no real login, database, payments, or outside services.
- **Brand:** ISU colors (cardinal and white buttons, gold only as an accent), WCAG contrast, and no real personal data. All names say "(example)".
- **Safety:** ask before pushing, deploying, or creating accounts.

Appendix A lists the actual requests from this session and the filled-in prompt templates.

### 2.4 Human review

The agent's work was checked in three ways:

1. **Automated checks:** the tests and build in section 6, which the agent had to pass before committing.
2. **Visual comparison:** screenshots of the built pages next to the Figma frames (section 5).
3. **Team review (before submission on December 3):** each teammate opens the live prototype, runs one journey, and records any problem as a GitHub issue.

## 3. Architecture

The prototype lives in `frontend/` and uses the existing Next.js App Router project.

| Folder | Contents |
|---|---|
| `src/app/` | One folder per page: `events`, `events/[id]`, `events/host`, `rooms`, `rooms/book`, `organizations`, `organizations/[slug]`, `get-in-touch`, `admin/requests`, `dashboard`, and the home page. |
| `src/components/` | Site header, prototype banner, footer, event card, and shared pieces: page band, step row, filter pills, tags, and label–value rows. |
| `src/lib/types.ts` | Domain types that follow the SRS entities: events, rooms, bookings, organizations, vendors, registrations, and contact requests. |
| `src/lib/rules.ts` | Business rules as pure functions, unit tested (section 3.1). |
| `src/mocks/data.ts` | Demo data: 5 organizations, 4 rooms, 4 caterers, 6 events, 4 bookings, and 3 contact requests. |
| `src/stores/demoStore.ts` | The mock service layer. Pages call its actions, such as `register`, `hostEvent`, `bookRoom`, `decideBooking`, `sendRequest`, and `moveRequest`. They never touch the data directly. |
| `e2e/journeys.spec.ts` | One Playwright test per journey, plus a phone-size test. |
| `scripts/capture-screens.spec.ts` | Takes the screenshots used in this document (`npm run screens`). |

**Path to the real system.** The rules in `rules.ts` match the Django service layer planned in the SRS. The store's actions match the REST endpoints one for one. Replacing the store with API calls moves the prototype to the real backend without changing the pages. The database will enforce the double-booking rule with an exclusion constraint (`btree_gist`); `validateBooking` does the same check in the prototype.

### 3.1 Business rules in code

| Rule | Function | Source |
|---|---|---|
| An event with no room publishes after approval; an event at the center waits as "Pending room". | `initialEventStatus` | FR-1.4, FR-1.5 |
| A confirmed booking publishes its pending event; a declined booking flags it so the organizer can pick another room or switch to "No room needed". | `eventStatusAfterRoomDecision`, `switchToNoRoom` | FR-1.5, FR-1.6 |
| Only published, upcoming events are public; filters by category and "no room needed". | `isPublic`, `filterEvents` | FR-1.5, FR-1.7 |
| One registration per email per event, up to 5 guests, within capacity. | `canRegister` | FR-1.8 |
| Meeting rooms book instantly; the hall and the pavilion need review. | `initialBookingStatus` | FR-2.9 |
| Booking window (30 or 90 days), 3-hour daily limit for meeting rooms, capacity, time order, and no double-booking. | `validateBooking` | FR-2.3, FR-2.10 |
| Only approved caterers can be chosen; allergens are shown. | vendor list in the booking steps | FR-2.7, FR-2.8 |
| Directory search and type filters. | `searchOrgs` | FR-8.1 |
| Requests about an event go to its host; others go to the Events Coordinator. | `routeRequest` | FR-1.24 |
| Reply within 3 business days, skipping weekends. | `replyBy` | FR-1.24 |
| Request statuses only move forward: New, Contacted, Converted, or Closed. | `canMoveRequest` | FR-1.25 |
| Closed requests are deleted after 90 days. | `purgeClosedRequests` | BR-13 |

## 4. Requirements traceability

Test types: **U** = unit test, **E** = end-to-end (Playwright) test, **S** = screenshot review.

| Requirement | Priority | WBS | Built in | Test | Status |
|---|---|---|---|---|---|
| FR-1.3 Every event says where it is | Must | 1.2 | `events/host` | U, E | Done |
| FR-1.4 No-room events publish without a booking | Must | 1.2.1 | `events/host`, `rules.ts` | U, E | Done |
| FR-1.5 "Pending room" draft until the booking is confirmed | Must | 1.2.2 | `events/host`, `dashboard` | U, E | Done |
| FR-1.6 Declined room: pick another room or switch to no room | Must | 1.2.2 | `dashboard` | U | Done (no end-to-end test) |
| FR-1.7 Browse and filter upcoming events | Must | 1.3.1 | `events` | U, E | Done (no mini calendar) |
| FR-1.8 Register without duplicates | Must | 1.3.2 | `events/[id]` | U, E | Registration done; kiosk check-in not built |
| FR-1.24 Get in touch request | Must | 1.1.5 | `get-in-touch` | U, E | Done |
| FR-1.25 Requests inbox with statuses | Must | 1.1.5, 10.9 | `admin/requests` | U, E | Done |
| BR-13 Contact data used only to reply; deleted 90 days after closing | – | 1.1.5 | `rules.ts`, page notices | U | Rule done; no scheduled job |
| FR-2.1 Room list with capacity, fee, and accessibility | Must | 2.1.1 | `rooms` | S | Done |
| FR-2.2 Availability in month, week, and day views | Must | 2.1.2 | `rooms` (day table) | S | Partial: day view only |
| FR-2.3 Request a time slot | Must | 2.2.1 | `rooms/book` | U, E | Done |
| FR-2.4 Rental agreement and Marketplace payment reference | Must | 2.2.2 | – | – | Not built (payments out of scope) |
| FR-2.7 Choose an approved caterer | Must | 2.3.2 | `rooms/book`, `events/host` | E | Done |
| FR-2.8 Approved vendors only; allergens shown | Must | 2.3.3 | `rooms/book` | E | Done |
| FR-2.9 Booking tier: "Books instantly" or "Needs review" | Must | 2.2.3 | `rules.ts`, `rooms` | U, E | Done |
| FR-2.10 Booking window and daily limit | Must | 2.2.3 | `rules.ts` | U, E | Done |
| FR-8.1 Searchable organizations directory | Must | 8.1.1 | `organizations` | U, E | Done |
| FR-8.2 Organization page | Must | 8.1.2 | `organizations/[slug]` | E | Partial: events, awards, about (no volunteer roles, news, or dues) |
| FR-8.11 Contact tab with role inboxes | Should | 8.1.3 | `organizations/[slug]` | E | Done |
| FR-8.12 Private "Your membership" card | Should | 8.1.3, 8.5 | `organizations/[slug]` | S | Done with fixed demo values |

**Summary:** 21 requirements traced. 16 are done, 4 are partial, and 1 is not built (payments, which are out of scope for the prototype). Of the 19 Must requirements, 15 are done and 4 are partial or not built (FR-1.8 kiosk check-in, FR-2.2, FR-2.4, and FR-8.2).

## 5. Design fidelity

The figures put each Figma frame next to the built page at the same width (1,440 pixels, top of the page). Colors, type, layout, and wording follow the frames: cardinal buttons, a sand-colored page band, serif headings (Merriweather), dark cardinal tags, and the same step rows and side panels.

![Figure 1. 06e Community Events: Figma (left) and built page (right).](images/cmp_events.png)

![Figure 2. 40a Event Registration – 1 Details.](images/cmp_registration.png)

![Figure 3. 41a Room Booking – 1 Find a room.](images/cmp_room.png)

![Figure 4. 13 Organizations.](images/cmp_orgs.png)

![Figure 5. 66 Get in touch about an event.](images/cmp_contact.png)

![Figure 6. 50d Org Admin – Requests.](images/cmp_requests.png)

**Intended differences from the design:**

- **Header:** the Figma header has dropdown menus (Services, Organizations, Calendar, Get Involved) plus Give, Info For, Sign Ons, and search. The prototype uses five plain links to the built journeys, a hamburger menu on phones, and a teal "Functional prototype" banner with "Reset demo data".
- **Footer:** shorter, without social icons or policy links.
- **Room booking:** the date and time are on step 2 instead of step 1, so step 1 can filter rooms by group size first.
- **Event Builder:** the 7 steps (55a–55g) are reduced to 4: Basics, When and where, Catering and shuttle, Review. Check-in stations, registration settings, volunteers, and the risk questionnaire are left for a later release.
- **Org admin:** the Requests inbox uses the public site layout instead of the admin side menu.

## 6. Test results

All checks ran on November 30, 2026, on Windows 11 with Node 24, on the code at commit `2e34e4b`. GitHub Actions runs the same frontend checks on every push.

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass, no warnings |
| Type check | `npm run typecheck` | Pass |
| Unit tests | `npm test` | **28 of 28 pass** (4 files) |
| Production build | `npm run build` | Pass; 12 routes, first load 104–194 kB |
| End-to-end tests | `npm run test:e2e` (Chromium) | **8 of 8 pass** in 10.7 s |
| Phone layout | e2e test at 390 × 844 | Pass: no sideways scrolling; the menu works |
| Screenshot review | `npm run screens` (21 screens) | Reviewed against Figma (section 5) |
| GitHub Actions CI | Push of `2e34e4b` to `main` | Pass: frontend, backend, and e2e jobs (run 46470388393) |

**End-to-end tests:**

| Test | What it proves |
|---|---|
| Home page | The page loads, the main menu shows, and the prototype banner is visible. |
| J1 | Filters work; registering with a shuttle seat and 2 guests succeeds; the registration shows on the dashboard; registering twice with the same email is refused. |
| J2 (hall) | An event in the Main Hall becomes "Pending room" and is hidden from the Events page. After the coordinator approves, it is "Published" and listed. |
| J2 (rules) | A 5-hour Community Room event is refused (3-hour limit); the same event with "No room needed" goes live at once. |
| J3 | Booking without a purpose shows an error; an unapproved caterer cannot be chosen; the Community Room books instantly with a bakery add-on. |
| J4 | Searching "innovation" finds one organization; its page lists its event; the Contact tab shows role inboxes and the privacy note. |
| J5 | Sending without consent shows an error; with consent, the request goes to the event's host (Asian Student Union). In the inbox it moves New → Contacted → Converted. |
| Phone | The menu opens and the Organizations page fits a 390-pixel screen. |

**Accessibility (built in, not formally audited):**

- labels on every form field;
- `aria-current` on the active step and menu link;
- error boxes announced with `role="alert"`;
- a visible gold focus ring;
- all text pairs pass WCAG AA contrast (cardinal on white is 5.9:1);
- the gold accent is never used for text.

**Not yet tested:** a screen-reader pass, browsers other than Chromium, and slow networks.

## 7. Problems found and fixed during generation

These are the places where the agent's first output was wrong or incomplete, and how each was found.

| # | Problem | How it was found | Fix |
|---|---|---|---|
| 1 | The room booking's default time (5–7 PM, 10 days ahead) overlapped a demo booking (Board Game Night, Dec 10), so the form showed "already booked" before the user changed anything. | J3 end-to-end test failed | Default time changed to 10 AM–noon. This was a real bug, and the double-booking rule caught it. |
| 2 | 4 more end-to-end tests failed on the first run because their locators matched more than one element. Next.js adds an empty `role="alert"` route announcer, and some text appears in both the breadcrumb and the heading. | Playwright strict-mode errors | Tests target the form's error box and specific roles. |
| 3 | A helper component was exported from a Next.js page file, which Next.js does not allow. | Agent's own review before the first build | Moved to `components/ui.tsx`. |
| 4 | Saved browser data could make the first screen differ from the server HTML (a hydration mismatch). | Design review | Pages that read the store wait one render (`useHydrated`). |
| 5 | MUI's default outlined button border is cardinal at 50% opacity, which looks pink. That breaks the ISU rule "never tint cardinal toward pink". | Screenshot review | The theme sets a solid cardinal border. |
| 6 | OneDrive sync broke the `.next` build folder (`EINVAL: readlink`). | Build error | Clean rebuild. Recommendation: keep the repository outside OneDrive. |
| 7 | Next.js warned about a lockfile in a parent folder. | Build warning | `outputFileTracingRoot` set in `next.config.ts`. |
| 8 | One screenshot caught a dropdown menu while it was closing. | Screenshot review | The script waits for the menu to close. |

**Lesson:** the automated tests found the most important problem (#1). The screenshot comparison found the brand problem (#5). Neither would have shown up from reading the generated code alone, which is why the guide asks for runnable checks and a visual comparison.

## 8. Deployment

| Item | Value |
|---|---|
| Platform | Vercel (free Hobby plan), connected to the GitHub repository |
| Project root | `frontend` |
| Build command | `npm run build` (Next.js, detected automatically) |
| Environment variables | None needed |
| Live URL | Added when the deployment is approved and published |
| Visibility | Public link; demo data only, so no personal data is exposed |
| Redeploy | Every push to `main` deploys automatically |
| Roll back | Vercel dashboard › Deployments › an earlier deployment › "Promote to Production" |

**Run it locally:**

```sh
git clone https://github.com/adrian88bt/se3290-g7-events.git
cd se3290-g7-events/frontend
npm ci
npm run dev          # http://localhost:3000
npm test             # unit tests
npm run build && npx playwright install chromium && npm run test:e2e
```

## 9. Screens

![Figure 7. Home.](images/01_home.png)

![Figure 8. Host an Event, step 2: "Where is it?" with the Main Hall (needs review).](images/05_host_where.png)

![Figure 9. After submitting: the event is saved as "Pending room".](images/06_host_pending.png)

![Figure 10. Dashboard: the pending event and the demo Rooms Coordinator box.](images/07_dashboard_pending.png)

![Figure 11. Room booking error: the booking rules in action.](images/11_book_error.png)

![Figure 12. Asian Student Union page with the private "Your membership" card.](images/15_org_asu.png)

![Figure 13. Phone layout (390 pixels): Events and an organization page.](images/mobile_pair.png)

## 10. Known gaps and next steps

**Gaps in this prototype:**

- the partial requirements in section 4 (calendar views, organization page sections, payments);
- no real sign-in or roles: anyone can open the admin inbox and the demo Rooms Coordinator box;
- demo data lives in one browser, so two people cannot see each other's changes.

**What the real product still needs:**

1. Connect the pages to the Django REST API: replace `demoStore.ts` actions with API calls and move `rules.ts` checks to the server.
2. Add ISU SSO (Okta) and role-based access (SRS 3.2.12).
3. Build the check-in kiosk and stations (FR-1.9 to FR-1.12) and the calendar month and week views (FR-2.2, WBS 11.1).
4. Add the Marketplace payment reference and rental agreement (FR-2.4), and email notifications.
5. Run an accessibility audit with a screen reader, and load tests.

## Appendix A. Prompts

### A.1 Requests in the generation session

| # | Prompt (from Adrian) | What the agent did |
|---|---|---|
| 1 | "Help me plan for the 08 System Code Generation." | Reviewed the 08 folder and the repository. Proposed the stack, five journeys, phases, and the outline of this document. |
| 2 | "Make me the deliverable doc. This is due on Thursday and we will stay on GitHub for now." | Asked whether to generate the code first and where to host. Answers: "Generate the code, then doc" and "Vercel". |
| 3 | (Approved plan) | Read Figma, wrote the code and tests, ran all checks, fixed failures, pushed to GitHub, deployed, and wrote this document. |

### A.2 Filled-in prompt templates (to repeat with OpenCode)

Plan agent: read the inputs

```text
Role: Tech lead for a course prototype, not a production app.
Context: Repository se3290-g7-events. Reuse the existing frontend/ (Next.js 15, MUI v6, Zustand).
- Documents: docs/02-requirements/SRS_Best_Community_Service.md (v4.3),
  docs/01-scope/Scope_Deliverables_Best_Community_Service.md (v4.9)
- Figma file: mH0A5nFufdfWwxz2kDrHtn, page "Prototype II"
- Key frames: 06e Community Events, 40a–40d Event Registration, 55b When and where,
  41a–41d Room Booking, 13 Organizations, 27 Asian Student Union, 66 Get in touch, 50d Requests
- Deadline: Thursday, December 3, 2026
- Hosting: Vercel
Task: Read the documents and check which Figma MCP tools are available.
Requirements: Say what you could read, what is missing or unreadable, and what is unclear.
Constraints: Until I approve, don't create files, install anything, edit Figma, or deploy.
Never use real personal data or secrets.
Output format: Three short lists: read, missing, unclear.
```

Build agent: one journey

```text
Role: Front-end developer.
Context: The approved plan, frontend/src/lib/rules.ts, and Figma frames 55a–55b (Event Builder).
Task: Build journey J2 Host an Event: Basics → When and where ("No room needed" or
"At the center" with a room) → Catering and shuttle → Review.
Requirements: An event at the center is saved as "Pending room" and hidden until the booking
is confirmed (FR-1.5); meeting rooms book instantly, the hall needs review (FR-2.9); enforce
the booking window and daily limit (FR-2.10). Use demo data only. Add a unit test for each
rule and one Playwright test for the journey.
Constraints: Don't change the documents or Figma. Ask before adding packages or deploying.
Output format: Files changed, requirement IDs done, check results, open issues.
```

The guide in `08 System Code Generation/` has the other prompts (test, prepare to deploy, deploy, and hand off). We used them as written, with the same filled-in context.
