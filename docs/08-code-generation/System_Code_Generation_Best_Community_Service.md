---
title: "System Code Generation"
subtitle: "Best Community Service Platform"
author: "Group 7 · Adrian Thongsavath, Cai Chen, Miray Hirabayashi, Winson Vetsavong"
date: "Version 1.2 · December 2, 2026 · Functional prototype generated from the Prototype II design and SRS v4.3"
toc-title: "Contents"
---

## Revision History

| Version | Date | Changes | Author |
|---|---|---|---|
| 1.2 | December 2, 2026 | Publishes the prototype on Vercel at https://se3290-g7-events.vercel.app; the 11 end-to-end tests pass against the live site. Adds screenshots of the build, test, and deployment steps (sections 6.1, 8.1, and 8.2). All checks were run again on December 2. Records the passing CI run for version 1.1, the Docker Compose deployment, and problem #15. Lists what is in the Canvas ZIP file (section 8.3). | Group 7 |
| 1.1 | November 30, 2026 | Prototype v0.2. The header now matches the Figma mega menus. Adds service tabs and section pills, the org admin side menu, "Coming in a later release" pages for unbuilt screens, and two journeys: J6 calendar and J7 check-in. Traceability now covers 27 requirements, and the Must count from version 1.0 is corrected (18, not 19). Adds new figures, tests, and problems found. | Group 7 |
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
| Commit | `3557dd5` (tag `v0.2-prototype`); version 1.0 described `2e34e4b` (tag `v0.1-prototype`) |
| Live prototype | https://se3290-g7-events.vercel.app (Vercel; see section 8) |
| Generated code | 34 files, about 5,800 lines: 3,006 in pages, 811 in components, 598 in business rules and navigation, 374 in demo data, 358 in the store, and 686 in tests and scripts |
| Checks | 36 unit tests and 11 end-to-end tests pass; lint, type check, and production build pass |

### 1.1 What was built: seven journeys and the site navigation

We chose the journeys from the **Must** requirements. Together they cover:

- the platform's anchor service (Community Events);
- the service that makes it different (Host an Event, which combines Rooms and Events);
- the organization features added in SRS v4.3;
- the shared calendar;
- event-day check-in.

| # | Journey | Pages | Requirements | WBS |
|---|---|---|---|---|
| J1 | Find an event and register, with an optional shuttle seat | `/events`, `/events/[id]` | FR-1.7, FR-1.8 | 1.3.1, 1.3.2, 10.3 |
| J2 | Host an Event: "Where is it?" and "Pending room" | `/events/host`, `/dashboard` | FR-1.3 to FR-1.6 | 1.2, 1.2.1, 1.2.2, 10.4 |
| J3 | Book a room with an approved caterer | `/rooms`, `/rooms/book` | FR-2.1 to FR-2.3, FR-2.7 to FR-2.10 | 2.1.1, 2.1.2, 2.2.1, 2.2.3, 2.3.2, 2.3.3, 10.2 |
| J4 | Browse organizations and contact one | `/organizations`, `/organizations/[slug]` | FR-8.1, FR-8.2, FR-8.11, FR-8.12 | 8.1.1, 8.1.2, 8.1.3 |
| J5 | Get in touch about an event, then work the request in the admin inbox | `/get-in-touch`, `/admin/requests` | FR-1.24, FR-1.25, BR-13 | 1.1.5, 10.9 |
| J6 | See events and room reservations on the community calendar (month and list) | `/calendar` | FR-2.2 | 2.1.2, 11.1 |
| J7 | Check people in at the staff desk and at a public station kiosk | `/admin/check-in`, `/kiosk/[eventId]` | FR-1.9 to FR-1.12, FR-1.14, FR-1.20 | 1.3.3, 1.3.4, 1.3.5 |

**Site navigation (version 1.1).** The header matches the Figma components "Header / Top bar" and "Header / Menu bar":

- the **Services**, **Organizations**, **Calendar**, and **Get Involved** mega menus;
- the **Info For** menu, plus Give, Sign Ons, and search;
- service tabs (Events, Rooms, Classes, Transportation, Home Care) and section pills on the service pages;
- the org admin side menu on admin pages.

Every menu link works. Links to screens that are designed but not built open a **"Coming in a later release"** page (24 of them) that names the Figma frames and the requirements.

### 1.2 What is mocked or left out

| Area | In this prototype |
|---|---|
| Sign-in (ISU SSO, Okta) | Mocked: one demo user, "Jordan Lee (example)", an events officer of the Asian Student Union. "Sign Ons" opens a later-release page. |
| Database and API | Mocked: a Zustand store saved in the browser (localStorage). "Reset demo data" in the top bar restores the starting data. |
| Rooms Coordinator review | Mocked: a "Demo only" box on the dashboard approves or declines room bookings. The real back-office screen is out of scope. |
| ISU Student Engagement approval (FR-1.2) | Mocked: treated as approved. |
| Card reader and QR camera at the kiosk (HI-1) | Mocked: the kiosk accepts a typed NetID, email, confirmation code, or name. A USB card reader that types like a keyboard would work the same way. QR scanning is not built. |
| Payments, fees, and the rental agreement (FR-2.4) | Not built. Pages say fees are paid on the ISU Student Organization Marketplace. |
| Email and text notifications | Not sent. Confirmation pages say what would be sent. |
| Classes, Transportation, Home Care, Donations, Volunteering | In the menus, linked to "Coming in a later release" pages. |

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
| 2. Read the Figma design | It listed all frames on the Prototype II page and downloaded screenshots of the frames used: 01, 03a, 06e, 13, 27, 32, 40a, 41a, 50d, 55b, 57a, 64, 66, and the two header components. |
| 3. Match requirements to the design | It pulled the Must requirements and their WBS IDs from the SRS. The trace column of the SRS gave the WBS links (section 4). |
| 4. Plan the build | It proposed five journeys, a mock service layer, the existing stack, and Vercel. Adrian approved the plan: generate the code, then write the document; host on Vercel; stay on GitHub. After reviewing version 1.0, Adrian asked for the Figma header and the recommended additions (version 1.1). |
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
3. **Team review:** Adrian reviewed version 1.0 on localhost and found that the header menus and many screens were missing. That review led to version 1.1. Before submission on December 3, each teammate opens the live prototype, runs one journey, and records any problem as a GitHub issue.

## 3. Architecture

The prototype lives in `frontend/` and uses the existing Next.js App Router project.

| Folder | Contents |
|---|---|
| `src/app/` | One folder per page: `events`, `events/[id]`, `events/host`, `rooms`, `rooms/book`, `calendar`, `organizations`, `organizations/[slug]`, `get-in-touch`, `dashboard`, `admin/requests`, `admin/check-in` (with the admin side menu in `admin/layout.tsx`), `kiosk/[eventId]`, `later/[slug]`, and the home page. |
| `src/components/` | The site header with mega menus, prototype banner, footer, event card, and shared pieces: page band, step row, service tabs, section pills, package cards, filter pills, tags, and label–value rows. |
| `src/lib/types.ts` | Domain types that follow the SRS entities: events, rooms, bookings, organizations, vendors, registrations, contact requests, stations, and check-ins. |
| `src/lib/rules.ts` | Business rules as pure functions, unit tested (section 3.1). |
| `src/lib/navigation.ts` | The Figma menus, the service tabs, and the 24 "Coming in a later release" pages with their frames and requirements. |
| `src/mocks/data.ts` | Demo data: 5 organizations, 4 rooms, 4 caterers, 6 events, 6 bookings, 3 contact requests, 6 stations, 4 registrations, and 2 check-ins. |
| `src/stores/demoStore.ts` | The mock service layer. Pages call its actions, such as `register`, `hostEvent`, `bookRoom`, `decideBooking`, `sendRequest`, `moveRequest`, `checkIn`, and `addStation`. They never touch the data directly. |
| `e2e/journeys.spec.ts` | One Playwright test per journey, plus tests for the header, the service tabs, and phone layouts. |
| `scripts/capture-screens.spec.ts` | Takes the screenshots used in this document (`npm run screens`). |

**Path to the real system.** The rules in `rules.ts` match the Django service layer planned in the SRS. The store's actions match the REST endpoints one for one. Replacing the store with API calls moves the prototype to the real backend without changing the pages. The database will enforce the double-booking rule with an exclusion constraint (`btree_gist`); `validateBooking` does the same check in the prototype.

### 3.1 Business rules in code

| Rule | Function | Source |
|---|---|---|
| An event with no room publishes after approval; an event at the center waits as "Pending room". | `initialEventStatus` | FR-1.4, FR-1.5 |
| A confirmed booking publishes its pending event; a declined booking flags it so the organizer can pick another room or switch to "No room needed". | `eventStatusAfterRoomDecision`, `switchToNoRoom` | FR-1.5, FR-1.6 |
| Only published, upcoming events are public; filters by category and "no room needed". | `isPublic`, `filterEvents` | FR-1.5, FR-1.7 |
| One registration per email per event, up to 5 guests, within capacity. | `canRegister` | FR-1.8 |
| Check in by NetID, email, confirmation code, or name; unmatched names check in as guests. | `findRegistration`, `checkIn` | FR-1.8, FR-1.10 |
| A person counts once toward unique attendees, however many stations they visit; totals for all or selected stations. | `personKeyFor`, `checkInStats` | FR-1.11, FR-1.12 |
| Export check-ins for the selected stations as CSV. | `checkInsToCsv` | FR-1.14 |
| Meeting rooms book instantly; the hall and the pavilion need review. | `initialBookingStatus` | FR-2.9 |
| Booking window (30 or 90 days), 3-hour daily limit for meeting rooms, capacity, time order, and no double-booking. | `validateBooking` | FR-2.3, FR-2.10 |
| Only approved caterers can be chosen; allergens are shown. | vendor list in the booking steps | FR-2.7, FR-2.8 |
| The calendar shows public events; a room booking that is not a public event shows only as "reserved"; pending events stay hidden. | `monthGrid`, `calendarItems` | FR-2.2, FR-1.5 |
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
| FR-1.5 "Pending room" draft until the booking is confirmed | Must | 1.2.2 | `events/host`, `dashboard`, `calendar` | U, E | Done |
| FR-1.6 Declined room: pick another room or switch to no room | Must | 1.2.2 | `dashboard` | U | Done (no end-to-end test) |
| FR-1.7 Browse and filter upcoming events | Must | 1.3.1 | `events`, `calendar` | U, E | Done |
| FR-1.8 Register without duplicates; check in at a kiosk | Must | 1.3.2 | `events/[id]`, `kiosk` | U, E | Done |
| FR-1.9 Check-in stations with names | Must | 1.3.3 | `admin/check-in` | U, E | Done (no open hours) |
| FR-1.10 Kiosk check-in by card tap, NetID, QR, or guest name | Must | 1.3.3 | `kiosk/[eventId]` | U, E | Partial: typed NetID, email, code, or name; no QR or access key |
| FR-1.11 Each check-in records event, station, and time; a person counts once | Must | 1.3.3 | `rules.ts`, `admin/check-in` | U, E | Done |
| FR-1.12 Statistics for all or selected stations | Must | 1.3.4 | `admin/check-in` | U, S | Done (totals; charts are in 57c, later) |
| FR-1.14 Export check-ins to CSV | Must | 1.3.4 | `admin/check-in` | U | Done |
| FR-1.20 Public kiosk shows only the event, station, and check-in box | Must | 1.3.5 | `kiosk/[eventId]` | E | Partial: no staff PIN (32c) |
| FR-1.24 Get in touch request | Must | 1.1.5 | `get-in-touch` | U, E | Done |
| FR-1.25 Requests inbox with statuses | Must | 1.1.5, 10.9 | `admin/requests` | U, E | Done |
| BR-13 Contact data used only to reply; deleted 90 days after closing | – | 1.1.5 | `rules.ts`, page notices | U | Partial: rule done; no scheduled job |
| FR-2.1 Room list with capacity, fee, and accessibility | Must | 2.1.1 | `rooms` | S | Done |
| FR-2.2 Availability in month, week, and day views | Must | 2.1.2 | `calendar`, `rooms` | U, E | Partial: month, list, and day; week view later |
| FR-2.3 Request a time slot | Must | 2.2.1 | `rooms/book` | U, E | Done |
| FR-2.4 Rental agreement and Marketplace payment reference | Must | 2.2.2 | – | – | Not built (payments out of scope) |
| FR-2.7 Choose an approved caterer | Must | 2.3.2 | `rooms/book`, `events/host` | E | Done |
| FR-2.8 Approved vendors only; allergens shown | Must | 2.3.3 | `rooms`, `rooms/book` | E | Done |
| FR-2.9 Booking tier: "Books instantly" or "Needs review" | Must | 2.2.3 | `rules.ts`, `rooms` | U, E | Done |
| FR-2.10 Booking window and daily limit | Must | 2.2.3 | `rules.ts` | U, E | Done |
| FR-8.1 Searchable organizations directory | Must | 8.1.1 | `organizations` | U, E | Done |
| FR-8.2 Organization page | Must | 8.1.2 | `organizations/[slug]` | E | Partial: events, awards, about (no volunteer roles, news, or dues) |
| FR-8.11 Contact tab with role inboxes | Should | 8.1.3 | `organizations/[slug]` | E | Done |
| FR-8.12 Private "Your membership" card | Should | 8.1.3, 8.5 | `organizations/[slug]` | S | Done with fixed demo values |

**Summary:** 27 requirements traced. 21 are done, 5 are partial, and 1 is not built (payments, which are out of scope for the prototype). Of the 24 Must requirements, 19 are done; FR-1.10, FR-1.20, FR-2.2, and FR-8.2 are partial, and FR-2.4 is not built.

## 5. Design fidelity

The figures put each Figma frame next to the built page at the same width (1,440 pixels, top of the page). Colors, type, layout, navigation, and wording follow the frames: cardinal buttons, a sand-colored page band, serif headings (Merriweather), dark cardinal tags, the gold rules in the mega menus, and the same step rows, service tabs, and side panels.

![Figure 1. Header / Menu bar with the Services menu open: Figma (top) and built header (bottom).](images/cmp_header.png)

![Figure 2. 06e Community Events: Figma (left) and built page (right), with service tabs and section pills.](images/cmp_events.png)

![Figure 3. 40a Event Registration – 1 Details.](images/cmp_registration.png)

![Figure 4. 41a Room Booking – 1 Find a room.](images/cmp_room.png)

![Figure 5. 03a Calendar – Month.](images/cmp_calendar.png)

![Figure 6. 13 Organizations.](images/cmp_orgs.png)

![Figure 7. 66 Get in touch about an event.](images/cmp_contact.png)

![Figure 8. 50d Org Admin – Requests, with the admin side menu.](images/cmp_requests.png)

![Figure 9. 57a Event – Check-in desk.](images/cmp_checkin.png)

![Figure 10. 32 Station Kiosk – Public.](images/cmp_kiosk.png)

**Intended differences from the design:**

- **Room booking:** the date and time are on step 2 instead of step 1, so step 1 can filter rooms by group size first.
- **Event Builder:** the 7 steps (55a–55g) are reduced to 4: Basics, When and where, Catering and shuttle, Review. Check-in stations are added at the check-in desk instead. Registration settings, volunteers, and the risk questionnaire are left for a later release.
- **Calendar:** shows community events and room reservations only. Classes, rides, and home-care jobs (blue, teal, and olive in 03a) join when those services are built. The Week view opens a later-release page; Day opens the rooms availability table.
- **Admin top bar:** keeps the wordmark, organization, Create button, and user. Search, notifications, and help are left out.
- **Kiosk:** the staff PIN (32c) and setup (32d) screens are not built. The lock icon goes straight back to the check-in desk.
- **Footer:** no social icons or policy links.
- **Prototype banner:** a teal "Functional prototype" bar with "Reset demo data" sits above the header on every page except the kiosk.

## 6. Test results

All checks ran on November 30, 2026, and again on December 2, 2026, on Windows 11 with Node 24.20 and npm 11.19, on the code at commit `3557dd5` (the December run used `e8d82e7`, which only adds documents). GitHub Actions runs the same checks on every push.

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass, no warnings |
| Type check | `npm run typecheck` | Pass |
| Unit tests | `npm test` | **36 of 36 pass** (4 files) |
| Production build | `npm run build` | Pass; 16 routes, 14 static pages |
| End-to-end tests | `npm run test:e2e` (Chromium) | **11 of 11 pass** (15.3 s on November 30; 16.1 s on December 2) |
| Phone layout | e2e test at 390 × 844 on 4 pages | Pass: no sideways scrolling; the menu works |
| Screenshot review | `npm run screens` (28 screens) | Reviewed against Figma (section 5) |
| Live site | `BASE_URL=https://se3290-g7-events.vercel.app npx playwright test` | **11 of 11 pass** against the Vercel deployment in 18.1 s (Figure 19) |
| GitHub Actions CI | Push to `main` | Version 1.0 (`2e34e4b`): pass in frontend, backend, and e2e jobs (run 46470388393). Version 1.1 (`e8d82e7`): pass in all three jobs (run 46476825303, 3 min 13 s). |

### 6.1 Build and test screenshots

These screenshots were taken on December 2, 2026. Each shows the real terminal output of the command; only the window frame was added.

![Figure 11. Build step 1: tool versions, lint, and type check. Both exit with no errors or warnings.](images/ev_checks.png)

![Figure 12. Build step 2: the production build compiles and lists the 16 routes.](images/ev_build.png)

![Figure 13. Testing: 36 unit tests pass in 4 files (business rules, the demo store, and the API status checks).](images/ev_unit.png)

![Figure 14. Testing: all 11 end-to-end tests pass in Chromium. The warning on the first line is problem #15 in section 7.](images/ev_e2e.png)

![Figure 15. Testing: GitHub Actions. The last five pushes pass; run 46476825303 (version 1.1) passes the frontend, backend, and e2e jobs.](images/ev_ci.png)

### 6.2 What the end-to-end tests prove


| Test | What it proves |
|---|---|
| Header | The Services menu opens and closes with Escape; "Browse classes" opens the Classes later-release page with its Figma frames; the Organizations menu opens the Japanese Association page. |
| Service tabs | Events is marked as the current tab; the Events page shows its packages; the Rooms tab opens Rooms with the approved caterers. |
| J1 | Filters work; registering with a shuttle seat and 2 guests succeeds; the registration shows on the dashboard; registering twice with the same email is refused. |
| J2 (hall) | An event in the Main Hall becomes "Pending room" and is hidden from the Events page. After the coordinator approves, it is "Published" and listed. |
| J2 (rules) | A 5-hour Community Room event is refused (3-hour limit); the same event with "No room needed" goes live at once. |
| J3 | Booking without a purpose shows an error; an unapproved caterer cannot be chosen; the Community Room books instantly with a bakery add-on. |
| J4 | Searching "innovation" finds one organization; its page lists its event; the Contact tab shows role inboxes and the privacy note. |
| J5 | Sending without consent shows an error; with consent, the request goes to the event's host (Asian Student Union). In the inbox it moves New → Contacted → Converted. |
| J6 | The list view shows the Winter Harvest Festival and "Room 2 reserved"; the Events filter hides the reservation; the month view shows a Monday-first grid. |
| J7 | At the staff desk, "priya.n" checks in and is matched to her registration; unique people stays correct (Mei Chen checked in at two stations but counts once). The public kiosk has no site menu and no counts. A guest check-in shows "Welcome, Robin!" and appears in the staff list. |
| Phone | The mobile menu opens Organizations; Organizations, Calendar, the check-in desk, and the kiosk fit a 390-pixel screen. |

**Accessibility (built in, not formally audited):**

- labels on every form field;
- `aria-expanded` on menu buttons, with menus that close on Escape;
- `aria-current` on the active step, tab, and menu link;
- error boxes announced with `role="alert"` and results with `role="status"`;
- a visible gold focus ring;
- all text pairs pass WCAG AA contrast (lowest: white on olive, 4.74:1; cardinal on white, 5.88:1);
- the gold accent is never used for text.

**Not yet tested:** a screen-reader pass, browsers other than Chromium, and slow networks.

## 7. Problems found and fixed during generation

These are the places where the agent's output was wrong or incomplete, and how each was found.

| # | Problem | How it was found | Fix |
|---|---|---|---|
| 1 | The room booking's default time (5–7 PM, 10 days ahead) overlapped a demo booking (Board Game Night, Dec 10), so the form showed "already booked" before the user changed anything. | J3 end-to-end test failed | Default time changed to 10 AM–noon. This was a real bug, and the double-booking rule caught it. |
| 2 | 4 more end-to-end tests failed on the first run because their locators matched more than one element. Next.js adds an empty `role="alert"` route announcer, and some text appears in both the breadcrumb and the heading. | Playwright strict-mode errors | Tests target the form's error box and specific roles. |
| 3 | A helper component was exported from a Next.js page file, which Next.js does not allow. | Agent's own review before the first build | Moved to `components/ui.tsx`. |
| 4 | Saved browser data could make the first screen differ from the server HTML (a hydration mismatch). | Design review | Pages that read the store wait one render (`useHydrated`). |
| 5 | MUI's default outlined button border is cardinal at 50% opacity, which looks pink. That breaks the ISU rule "never tint cardinal toward pink". | Screenshot review | The theme sets a solid cardinal border. |
| 6 | OneDrive sync breaks the `.next` build folder (`EINVAL: readlink`). It happened twice. | Build error | Clean rebuild (`rm -rf .next`). Recommendation: keep the repository outside OneDrive. |
| 7 | Next.js warned about a lockfile in a parent folder. | Build warning | `outputFileTracingRoot` set in `next.config.ts`. |
| 8 | One screenshot caught a dropdown menu while it was closing. | Screenshot review | The script waits for the menu to close. |
| 9 | **Version 1.0 left out the Figma header menus and sub-navigation and linked only five pages.** The agent had cut them to save time and listed the cut only as a design difference. | Adrian's review on localhost | Version 1.1 builds the full header, service tabs, side menu, and later-release pages. **Lesson:** scope cuts that change how the product looks need the owner's approval, not just a note in the document. |
| 10 | All 11 end-to-end tests failed once: a localhost server left running from an earlier step kept serving a deleted build, and Playwright reuses a running server. | Every test timed out | Stopped the old server process; the tests then passed. |
| 11 | The calendar page scrolled sideways by 19 pixels on a phone (the month title and buttons did not wrap). | New phone-layout test | The toolbar wraps and the title shrinks on small screens. |
| 12 | A kiosk test looked for "BEST COMMUNITY SERVICE" to prove the menu was hidden, but the kiosk's own "Best Community Service" label matched it. | Test failure | The test checks that the main navigation is absent. |
| 13 | Filtering inside a Zustand selector returns a new list on every render, which can cause an endless re-render loop. | Agent's own review | The page selects the whole list and filters it outside the selector. |
| 14 | The version 1.0 traceability summary said 19 Must requirements; the table had 18. | Recount for version 1.1 | Corrected in section 4. |
| 15 | The Playwright test server runs `next start`, but the build uses `output: 'standalone'`. Next.js warns that the two do not match (Figure 14). The tests still pass because `next start` falls back to the normal build output. | Re-running the tests for this version | Not fixed yet. The Vercel deployment does not use `next start`, so it is not affected. Next step: drop `standalone` now that Vercel is the host, or have Playwright start `node .next/standalone/server.js`. |

**Lesson:** the automated tests found the functional problems (#1, #10, #11). The screenshot comparison found the brand problem (#5). The human review found the biggest gap (#9). None of these would have shown up from reading the generated code alone, which is why the guide asks for runnable checks, a visual comparison, and a person who approves the plan.

## 8. Deployment

| Item | Value |
|---|---|
| Platform | Vercel (free Hobby plan), project `se3290-g7-events` |
| Project root | `frontend` |
| Build command | `npm run build` (Next.js, detected automatically) |
| Environment variables | None needed |
| Live URL | **https://se3290-g7-events.vercel.app** (deployed December 2, 2026, deployment `dpl_BKLpmozPjAzkRyfYtxL5yvYD61YR`) |
| Visibility | Public link; demo data only, so no personal data is exposed |
| Redeploy | Run `npx vercel deploy --prod` in `frontend/`. The project is not connected to GitHub yet, so a push does not deploy; `vercel git connect` turns that on |
| Roll back | Vercel dashboard › Deployments › an earlier deployment › "Promote to Production" |

### 8.1 Vercel deployment (live)

We deployed the `frontend` folder with the Vercel CLI. Vercel detected Next.js, ran `npm run build` on its own build machine (1 min 12 s), and published it at the production URL. Every page we checked answers with HTTP 200. We then ran the same 11 end-to-end tests against the live site instead of a local server (Playwright reads `BASE_URL`), and all of them pass.

![Figure 16. Deployment: `vercel deploy --prod` publishes the build; `vercel inspect` shows it Ready in production with the alias se3290-g7-events.vercel.app; each page returns HTTP 200.](images/ev_vercel.png)

![Figure 17. The live prototype at https://se3290-g7-events.vercel.app.](images/ev_vercel_home.png)

![Figure 18. The live Calendar page for December 2026, with the demo events and a room reservation.](images/ev_vercel_calendar.png)

![Figure 19. Testing the deployment: all 11 end-to-end tests pass against the live Vercel site.](images/ev_e2e_live.png)

### 8.2 Docker Compose deployment (local stack)

The repository's `docker-compose.yml` starts the whole development stack: PostgreSQL 17, Redis 7, the Django API on port 8000, and the prototype on port 3000. We ran it on December 2, 2026. Use it to work on the prototype and the API together on one computer.

| Container | Image | Port |
|---|---|---|
| `se3290-g7-events-frontend-1` | `node:22-alpine` (runs `npm ci && npm run dev`) | 3000 |
| `se3290-g7-events-backend-1` | built from `backend/` (Django) | 8000 |
| `se3290-g7-events-db-1` | `pgvector/pgvector:pg17` (health-checked) | 5432 |
| `se3290-g7-events-redis-1` | `redis:7-alpine` | 6379 |

![Figure 20. Deployment: `docker compose up -d` starts the stack, `docker compose ps` shows all four containers up (the database healthy), and the frontend log shows the Events page served with status 200.](images/ev_docker.png)

![Figure 21. The prototype at http://localhost:3000, served by the frontend container.](images/ev_docker_home.png)

![Figure 22. The Events page from the same container, with the service tabs and section pills.](images/ev_docker_events.png)

**Problem found while deploying:** the first `docker compose up` failed with "ports are not available: … 0.0.0.0:3000 … Only one usage of each socket address". A `next start` server from an earlier local test was still using port 3000. Stopping it fixed the error. Only one server can use port 3000 at a time, so stop the Docker frontend (`docker compose stop frontend`) before running the Playwright tests, or the other way round.

### 8.3 What is in the ZIP file

The Canvas ZIP file is the repository's `main` branch on December 2, 2026 (the commit that adds this version of the document), made with `git archive`. It holds only files tracked in Git, so it leaves out `node_modules`, build output, test reports, and the local `.env` file.

| Folder | Contents |
|---|---|
| `frontend/` | The generated prototype: `src/` (pages, components, rules, demo data, store), `e2e/` tests, the screenshot script, and its configuration |
| `backend/` | The Django API foundation: settings, the accounts and core apps, a health check at `/api/v1/health/`, and API docs at `/api/v1/docs/` |
| `deploy/helm/` | A Helm chart for a later Kubernetes deployment (not used by the prototype) |
| `docs/` | All Group 7 deliverables, including this document in `08-code-generation/` |
| `.github/workflows/` | The CI pipeline (frontend, backend, and e2e jobs) |
| `docker-compose.yml`, `.env.example`, `README.md` | Running the stack and setup steps |

To run it from the ZIP file: unzip it, copy `.env.example` to `.env`, and run `docker compose up`, or use the commands below.

### 8.4 Run it locally



```sh
git clone https://github.com/adrian88bt/se3290-g7-events.git
cd se3290-g7-events/frontend
npm ci
npm run dev          # http://localhost:3000
npm test             # unit tests
npm run build && npx playwright install chromium && npm run test:e2e
```

## 9. Screens

![Figure 23. Home.](images/01_home.png)

![Figure 24. Host an Event, step 2: "Where is it?" with the Main Hall (needs review).](images/05_host_where.png)

![Figure 25. After submitting: the event is saved as "Pending room".](images/06_host_pending.png)

![Figure 26. Dashboard: the pending event and the demo Rooms Coordinator box.](images/07_dashboard_pending.png)

![Figure 27. Room booking error: the booking rules in action.](images/11_book_error.png)

![Figure 28. Asian Student Union page with the private "Your membership" card.](images/15_org_asu.png)

![Figure 29. A "Coming in a later release" page: Classes, with its Figma frames and requirements.](images/23_later_classes.png)

![Figure 30. The kiosk after a check-in (32b).](images/28_kiosk_done.png)

![Figure 31. Phone layout (390 pixels): Events and an organization page.](images/mobile_pair.png)

## 10. Known gaps and next steps

**Gaps in this prototype:**

- the partial requirements in section 4 (calendar week view, kiosk QR and staff PIN, organization page sections, the BR-13 deletion job) and payments;
- no real sign-in or roles: anyone can open the admin pages and the demo Rooms Coordinator box;
- demo data lives in one browser, so two people cannot see each other's changes, and a kiosk on one device cannot update a desk on another.

**What the real product still needs:**

1. Connect the pages to the Django REST API: replace `demoStore.ts` actions with API calls and move `rules.ts` checks to the server.
2. Add ISU SSO (Okta) and role-based access (SRS 3.2.12), including the kiosk staff PIN.
3. Build the calendar week view, the kiosk QR scanner and setup screen, and live check-in analytics (57c).
4. Build the remaining services behind the later-release pages: Classes, Transportation, Home Care, Volunteering, and Give.
5. Add the Marketplace payment reference and rental agreement (FR-2.4), and email notifications.
6. Run an accessibility audit with a screen reader, and load tests.

## Appendix A. Prompts

### A.1 Requests in the generation session

| # | Prompt (from Adrian) | What the agent did |
|---|---|---|
| 1 | "Help me plan for the 08 System Code Generation." | Reviewed the 08 folder and the repository. Proposed the stack, five journeys, phases, and the outline of this document. |
| 2 | "Make me the deliverable doc. This is due on Thursday and we will stay on GitHub for now." | Asked whether to generate the code first and where to host. Answers: "Generate the code, then doc" and "Vercel". |
| 3 | (Approved plan) | Read Figma, wrote the code and tests, ran all checks, fixed failures, pushed to GitHub, and wrote version 1.0 of this document. |
| 4 | "Give me a local host." | Started the production build on http://localhost:3000 and checked that every page responded. |
| 5 | "I don't see the subheaders at all or all the Figma screens. Is that intentional?" | Explained that the header menus, sub-navigation, and most screens had been cut, and recommended what to add before Thursday. |
| 6 | "Go ahead and do the recommendations." | Read the header, calendar, kiosk, and check-in desk frames. Built the Figma header, service tabs, admin side menu, later-release pages, the calendar, and check-in. Added tests, fixed failures, and wrote version 1.1. |
| 7 | "I just got this error when I ran the docker compose" (port 3000 already in use) | Found that its own `next start` server from request 4 still held port 3000, stopped it, and explained how to rerun `docker compose up`. |
| 8 | Pasted the Canvas requirements: a document with tables, summaries, agent outputs, and screenshots of building, deployment, and testing; and a ZIP file of the repository. | Ran every check again, captured the terminal and browser output as screenshots, added sections 6.1 and 8.2, and made the ZIP file with `git archive`. |
| 9 | Ran `npx vercel login`. | Deployed `frontend/` to Vercel production, checked each page, ran the 11 end-to-end tests against the live site, and wrote version 1.2 of this document. |

### A.2 Filled-in prompt templates (to repeat with OpenCode)

Plan agent: read the inputs

```text
Role: Tech lead for a course prototype, not a production app.
Context: Repository se3290-g7-events. Reuse the existing frontend/ (Next.js 15, MUI v6, Zustand).
- Documents: docs/02-requirements/SRS_Best_Community_Service.md (v4.3),
  docs/01-scope/Scope_Deliverables_Best_Community_Service.md (v4.9)
- Figma file: mH0A5nFufdfWwxz2kDrHtn, page "Prototype II"
- Key frames: Header / Top bar, Header / Menu bar, 06e Community Events, 40a–40d Event
  Registration, 55b When and where, 41a–41d Room Booking, 03a Calendar – Month,
  13 Organizations, 27 Asian Student Union, 66 Get in touch, 50d Requests,
  57a Check-in desk, 32 Station Kiosk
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
Constraints: Don't change the documents or Figma. Keep the Figma header and navigation; any
link to an unbuilt screen goes to a "Coming in a later release" page. Ask before adding
packages, cutting anything visible in Figma, or deploying.
Output format: Files changed, requirement IDs done, check results, open issues.
```

The guide in `08 System Code Generation/` has the other prompts (test, prepare to deploy, deploy, and hand off). We used them as written, with the same filled-in context.
