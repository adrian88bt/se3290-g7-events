# Software Requirements Specification

**Best Community Service Platform**  
SE 3290: Software Project Management · Group 7 · Iowa State University  
Version 3.1 (Draft) — October 27, 2026


## 1. Introduction

### 1.1 Purpose

This document specifies the requirements of the Best Community Service Platform, reorganized around five core services, common utilities, and package services (Scope Deliverables v4.1, WBS 13.2).

### 1.2 Scope

An interactive website for Best Community Service, a non-profit that supports the local community from its own building. Five core services — Rooms, Classes, Shuttle, Home Care, Donations — share common utilities (Calendar, List, Form, Search, Notifications) and combine into packages. Volunteers, including ISU student organizations such as the Asian Student Union and the Japanese Association, power Home Care, Classes, Shuttle, and events. Fees and donations link out to the ISU Student Organization Marketplace and ISU Foundation. Map/Location is backlog.

### 1.3 Definitions

| Term | Meaning |
|---|---|
| Core service | One of the five primary services: Rooms, Classes, Shuttle, Home Care, Donations. |
| Package | A composite request that combines core services (e.g., Class + Shuttle). |
| Common utility (COTS) | A shared, off-the-shelf style component used by every service: Calendar, List, Form, Search, Notifications. |
| Third-party vendor | An approved outside caterer paid directly by the renter. |
| Clearance | A verified volunteer requirement (training, background check, driver verification) with expiry. |
| Must / Should / Could | Required / important but deferrable / nice to have. |

## 2. Overall Description

### 2.1 Product Functions (List of Services)

| # | Service | Description |
|---|---|---|
| 1 | Rooms (core) | Room and hall rental; community events hosted in rooms; equipment and third-party catering add-ons. |
| 2 | Classes (core) | Spanish, arts and crafts, and painting classes taught by volunteers. |
| 3 | Shuttle (core) | Free rides given by volunteer drivers — to classes, appointments, errands, and events. |
| 4 | Home Care (core) | Volunteer help at home: yard work like raking leaves, chores, errands, visits. |
| 5 | Donations (core) | ISU Foundation giving, FundISU campaigns, in-kind gifts, sponsorships. |
| 6 | Volunteering (supporting) | The volunteer workforce behind Home Care, Classes, Shuttle, and events. |
| 7 | Organizations & Partners (supporting) | ISU student orgs (e.g., Asian Student Union, Japanese Association) and community partners. |
| 8 | Reporting, Impact & Awards (supporting) | Dashboards; staff check-in and attendance pages; weekly/monthly/yearly reports; impact, finances, Community Impact Award. |
| 9 | Packages (composite) | Class + Shuttle; Room + Catering (third-party vendor); Community Event + Shuttle; request hub; staff role views. |
| 10 | Common utilities (COTS) | Calendar (month → week/day/list), List, Form, Search, Notifications. |
| 11 | Platform services | SSO, permissions, audit, API, jobs, payment link-out, scheduling engine. |

### 2.2 Operating Environment

| Layer | Technology | Purpose |
|---|---|---|
| Backend | Django 5.2 LTS + Django REST Framework 3.15 | REST API, ORM, permissions |
| Frontend | Next.js 15 (React 19) + MUI v6 + TypeScript | Web UI with ISU brand tokens |
| Database | PostgreSQL 17 (pgvector, btree_gist) | Semantic search; conflict-free bookings |
| Cache / jobs | Redis 7 + Celery | Caching, notifications, reminders |
| State | Zustand | Client-side state |
| Testing | pytest + factory-boy, Vitest, Playwright | Backend, frontend, end-to-end |
| Infrastructure | Docker, Kubernetes (Helm), GitLab CI | Deployment and CI/CD |

### 2.3 Assumptions

- Best Community Service is a recognized ISU campus organization (OI-1).
- Shuttle and Home Care are free; Rooms and some Classes charge fees; catering is paid to vendors directly.
- User roles and permissions follow Scope Deliverables v4.1, Appendices A–B.

## 3. Specific Requirements

72 functional requirements (66 Must), each traced to Scope Deliverables v4.1.

#### 1. Rooms

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-1.1 | The system shall list rooms with capacity, layout, photos, accessibility features, and fee. | Must | 1.1.1 |
| FR-1.2 | Room availability shall be shown in the shared Calendar in month, week, and day views. | Must | 1.1.2 |
| FR-1.3 | Members shall request a room time slot through the shared Form; the Rooms Coordinator approves; the database shall reject overlapping bookings. | Must | 1.2.1 |
| FR-1.4 | A booking shall be confirmed only after the renter accepts the rental agreement and a Marketplace payment reference is recorded. | Must | 1.2.2 |
| FR-1.5 | Hosts shall create community events in a booked room with an audience and risk questionnaire. | Must | 1.3.1 |
| FR-1.6 | Student-org events open to non-members shall follow ISU Student Engagement authorization; staff events shall require Program Director approval. | Must | 1.3.2 |
| FR-1.7 | Members and guests shall register for events and check in at a kiosk by ISU card, NetID, QR, or name, without duplicates. | Must | 1.3.3 |
| FR-1.8 | Renters should add equipment (tables, chairs, AV, tents) to a booking; reserved quantities shall never exceed stock. | Should | 1.4.1 |
| FR-1.9 | Renters shall be able to choose an approved third-party caterer for a booking; the request is sent to the vendor and the renter pays the vendor directly. | Must | 1.4.2 |
| FR-1.10 | Only vendors on the approved list (meeting ISU food-safety requirements) shall be selectable; allergen information shall be displayed. | Must | 1.4.3 |

#### 2. Classes

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-2.1 | The system shall list classes (Spanish, arts and crafts, painting) with level, age group, schedule, location, instructor, fee or free, and seats left. | Must | 2.1.1 |
| FR-2.2 | Users shall search and filter classes using the shared Search and List utilities. | Must | 2.1.2 |
| FR-2.3 | Members shall enroll up to capacity; beyond capacity they join a waitlist promoted in order. | Must | 2.2.1 |
| FR-2.4 | Paid classes shall link out to the Marketplace; seats are held until a payment reference is recorded and expire after the hold period. | Must | 2.2.2 |
| FR-2.5 | Class sessions shall appear on each student’s calendar; changes shall trigger notifications. | Must | 2.3.1 |
| FR-2.6 | Instructors shall record attendance or students check in by QR. | Must | 2.3.2 |
| FR-2.7 | Only volunteers with the instructor clearance shall be assignable as instructors. | Must | 2.4.1 |
| FR-2.8 | Instructors should post materials visible only to enrolled students. | Should | 2.4.2 |

#### 3. Shuttle

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-3.1 | Members shall request rides with pickup, drop-off, date and time, return trip, mobility needs, and companion, for themselves or someone else. | Must | 3.1.1 |
| FR-3.2 | Riders and drivers shall be notified at each ride status change (Requested, Matched, On the way, Completed, Cancelled). | Must | 3.1.2 |
| FR-3.3 | Only volunteers with a valid license, insurance, background check, and registered vehicle shall be able to drive. | Must | 3.2.1 |
| FR-3.4 | Volunteer drivers shall post their available hours on the shared Calendar and claim open ride requests that fit. | Must | 3.2.2 |
| FR-3.5 | The system shall suggest drivers by time, area, and vehicle needs; the Shuttle Coordinator can assign or reassign; unmatched rides are flagged 24 hours ahead. | Must | 3.3.1 |
| FR-3.6 | The database shall reject overlapping rides for the same driver. | Must | 3.3.2 |
| FR-3.7 | Drivers shall close each ride with outcome; completed rides add pending volunteer hours. | Must | 3.4.1–3.4.2 |

#### 4. Home Care

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-4.1 | Anyone (or someone on their behalf) shall request home help by task type — yard work such as raking leaves, light chores, errands, or friendly visits — with address, dates, and access notes. | Must | 4.1.1 |
| FR-4.2 | The Home Care Coordinator shall accept, schedule (one-off or recurring), or refer out each request with a recorded reason. | Must | 4.1.2 |
| FR-4.3 | The system shall match jobs to volunteers by skill and availability and support group jobs (e.g., a leaf-raking day) filled by ISU org sign-ups such as the Asian Student Union. | Must | 4.2.1 |
| FR-4.4 | Tasks inside a home shall require a background check; outdoor yard work shall require orientation only; rules enforced server-side. | Must | 4.2.2 |
| FR-4.5 | Volunteers shall check in and out of each job and leave short notes. | Must | 4.3.1 |
| FR-4.6 | The system shall alert the coordinator when a job is not checked in within 15 minutes of its start. | Must | 4.3.2 |
| FR-4.7 | Requester addresses and access notes shall be visible only to the coordinator, assigned volunteers, and the Program Director; every view is audited. | Must | 4.4.1 |
| FR-4.8 | Volunteers shall report incidents, which escalate to the Program Director. | Must | 4.4.2 |

#### 5. Donations

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-5.1 | The Donate page shall link out to the ISU Foundation designation for Best Community Service. | Must | 5.1.1 |
| FR-5.2 | Campaigns should link to FundISU and show goal and progress. | Should | 5.1.2 |
| FR-5.3 | Members shall offer in-kind donations; the Finance Manager accepts or declines with a reason; accepted equipment goes to the room inventory. | Must | 5.2 |
| FR-5.4 | The system shall track sponsorship requests and block solicitation until the ISU Foundation corporate office approves. | Must | 5.3.1 |
| FR-5.5 | Gifts shall be recorded from Foundation reports; anonymous donors shall never be displayed. | Must | 5.4 |

#### 6. Volunteering (supporting)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-6.1 | The opportunity board shall list shifts and jobs from Home Care, Classes, Shuttle, and events in list and calendar views. | Must | 6.1.1 |
| FR-6.2 | Members shall sign up for shifts they are cleared for; org officers shall sign up groups. | Must | 6.1.2 |
| FR-6.3 | The Volunteer Coordinator shall verify clearances; expiring clearances are flagged 30 days ahead. | Must | 6.2.2 |
| FR-6.4 | Only verified hours shall count; org advisers co-verify org hours; volunteers download a verified transcript. | Must | 6.3–6.4 |

#### 7. Organizations & Partners (supporting)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-7.1 | The system shall show a directory of Active partner orgs; Student Engagement sets tier and renewal status. | Must | 7.1–7.2 |
| FR-7.2 | Presidents shall assign officers; the database allows one President and one Treasurer at a time. | Must | 7.3 |
| FR-7.3 | Orgs should adopt recurring services that create shifts automatically — e.g., the Asian Student Union’s monthly leaf-raking day or a Japanese Association culture class. | Should | 7.4 |

#### 8. Reporting, Impact & Awards (supporting)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-8.1 | Each coordinator shall see a dashboard for their core service; the Program Director sees all. | Must | 8.1 |
| FR-8.2 | The system shall report verified hours, people served, fees, and gifts, reconciled to references; exports are role-filtered and audited. | Must | 8.2–8.4 |
| FR-8.3 | The system shall run award cycles from frozen scorecards to published winners with automatic judge recusal. | Must | 8.5 |
| FR-8.4 | Staff shall have a check-in page for every event, class session, volunteer shift, ride, and home-care job, with lookup by ISU card, NetID, QR, or name, walk-ins, guests, and a live headcount. | Must | 8.6.1 |
| FR-8.5 | Staff shall review and correct attendance per occurrence (present, late, no-show); corrections require a reason and are audited; lists export to CSV/PDF. | Must | 8.6.2 |
| FR-8.6 | Staff shall view weekly, monthly, and yearly reports per service and organization-wide, compare with the previous period, and filter by service, org, or role. | Must | 8.7.1 |
| FR-8.7 | The system should email scheduled weekly, monthly, and yearly reports to the Program Director and coordinators, filtered to each role. | Should | 8.7.2 |

#### 9. Packages (composite services)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-9.1 | Class + Shuttle: one request shall create an enrollment and linked volunteer ride request(s) to and from the class. | Must | 9.1 |
| FR-9.2 | Room + Catering: one request shall create a room booking and a linked request to an approved third-party caterer. | Must | 9.2 |
| FR-9.3 | Community Event + Shuttle: one request shall register the member (and guests) and request volunteer rides, matched to drivers who signed up for the event. | Must | 9.3 |
| FR-9.4 | If any part of a package fails (e.g., no volunteer driver available), the member shall be told before confirming and may keep the rest. | Must | 9.1–9.3 |
| FR-9.5 | Members shall track every request and package in one Service Request Hub and a personal dashboard. | Must | 9.4–9.5 |
| FR-9.6 | Staff shall switch between role-based views; each shows only permitted data and a role-filtered calendar. | Must | 9.6 |

#### 10. Common Utilities (COTS)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-10.1 | The Calendar shall provide a month view with color-coded service chips, a legend, a today marker, and service filters. | Must | 10.1.1 |
| FR-10.2 | The month view shall break down into week, day, and list views, keeping the selected date and filters. | Must | 10.1.2 |
| FR-10.3 | The system shall provide a public community calendar, a personal calendar, and role-filtered staff calendars; private bookings show as “Reserved”. | Must | 10.1.3 |
| FR-10.4 | The system could provide personal and per-service iCal feeds. | Could | 10.1.4 |
| FR-10.5 | All lists and tables shall support sorting, filtering, pagination, and keyboard use. | Must | 10.2 |
| FR-10.6 | All forms shall use one accessible form framework with labelled fields, announced errors, saved drafts, and multi-step package forms. | Must | 10.3 |
| FR-10.7 | A site-wide search shall find rooms, classes, rides, home help, and events by keyword and meaning (pgvector). | Must | 10.4 |
| FR-10.8 | The system shall send email and in-app notifications and reminders for every request and status change. | Must | 10.5 |

#### 11. Platform Services

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-11.1 | NetID users sign in via ISU SSO; others use email-verified accounts; no ISU passwords stored. | Must | 11.1 |
| FR-11.2 | All endpoints enforce role-, org-, and service-scoped permissions server-side and deny by default. | Must | 11.2 |
| FR-11.3 | Sensitive actions are written to an append-only audit log. | Must | 11.3 |
| FR-11.4 | Fees link out to the Marketplace and donations to the ISU Foundation; references are recorded; no card data is stored. | Must | 11.10 |
| FR-11.5 | The scheduling engine prevents double-booking of rooms, vehicles, drivers, volunteers, and equipment and feeds the Calendar. | Must | 11.11 |

#### 12. Data Migration

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-12.1 | Legacy Makerspace Tracker events data shall be imported with idempotent commands and a reconciliation report. | Must | 12.1–12.3 |

### Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-1 | Performance | p95 API under 300 ms with 200 concurrent users; month calendar renders in under 1.5 s. |
| NFR-2 | Scalability | Horizontal scaling on Kubernetes for 1,000 concurrent users at peak events. |
| NFR-3 | Availability | 99.5% uptime; daily backups (RPO ≤ 24 h, RTO ≤ 4 h); missed-job alerts keep running during deploys. |
| NFR-4 | Security | HTTPS (TLS 1.2+); OWASP ASVS Level 2; rate limiting; scanning in GitLab CI. |
| NFR-5 | Privacy | Home-help addresses and clearance documents restricted and audited; FERPA for student data; anonymous donors never exposed. |
| NFR-6 | Safety | No uncleared volunteer can drive riders, teach, or do in-home tasks. |
| NFR-7 | Payments | No card data stored or processed; payments happen on Marketplace, Foundation, or vendor pages. |
| NFR-8 | Accessibility | WCAG 2.1 AA, including the calendar (keyboard navigation between days, screen-reader day summaries). |
| NFR-9 | Brand | Cardinal with white text; gold as non-text accent only, never next to black; no pink tints. |
| NFR-10 | Usability | Any core service or package can be requested in under 3 minutes (UAT). |
| NFR-11 | Maintainability | Services use the shared utilities; coverage ≥ 80% backend / ≥ 70% frontend; Playwright E2E per core service and package. |

## 4. Open Issues

| ID | Issue |
|---|---|
| OI-1 | Confirm Best Community Service can use the Student Organization Marketplace and an ISU Foundation designation. |
| OI-2 | Confirm how catering vendors are approved and listed, and whether any vendor fees pass through the platform. |
| OI-3 | Confirm Home Care clearance rules (in-home vs. outdoor tasks) and liability coverage for volunteers. |
| OI-4 | Confirm Student Engagement lead times and our proposed adviser step. |
| OI-5 | Schedule the Map / Location utility (currently backlog). |

### Approval

| Role | Signature / Date |
|---|---|
| Project Manager (Group 7) | Signature: ______________________    Date: __________ |
| Instructor / Customer | Signature: ______________________    Date: __________ |
