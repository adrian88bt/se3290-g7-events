# Software Requirements Specification

**Best Community Service Platform**  
SE 3290: Software Project Management · Group 7 · Iowa State University  
Version 3.4 (Draft) — November 10, 2026


## 1. Introduction

### 1.1 Purpose

This document specifies the requirements of the Best Community Service Platform, organized around five core services, supporting services, common utilities, and package services (Scope Deliverables v4.4, WBS 14.2).

### 1.2 Scope

An interactive website for Best Community Service, a non-profit that supports the local community from its own building. Five core services — Community Events, Rooms, Classes, Shuttle, and Home Care — share common utilities (Calendar, List, Form, Search, Notifications), and each core service has at least one package. Events and rooms are separate but linked: an event needs no room, or it waits as “Pending room” until its booking is confirmed. Donations are a separate Give service. An Organizations directory and org pages cover ISU student organizations such as the Asian Student Union and the Japanese Association and campus centers such as the Pappajohn Center for Entrepreneurship and the Student Innovation Center. Fees and donations link out to the ISU Student Organization Marketplace and ISU Foundation. Map/Location is backlog.

### 1.3 Definitions

| Term | Meaning |
|---|---|
| Core service | One of the five primary services: Community Events, Rooms, Classes, Shuttle, Home Care. |
| Package | A composite request that combines core services (e.g., Class + Shuttle). Every core service has at least one. |
| Pending room | Status of an event at the center whose room booking is not yet confirmed; hidden from the public until confirmed. |
| Check-in station | One of several check-in points at a single event (for example Station A at the main entrance), each with its own kiosk; every check-in records its station. |
| Organization page | Public page for a student org or campus center with its events, volunteer roles, news, and about details. |
| Common utility (COTS) | A shared, off-the-shelf style component used by every service: Calendar, List, Form, Search, Notifications. |
| Third-party vendor | An approved outside caterer paid directly by the renter. |
| Clearance | A verified volunteer requirement (training, background check, driver verification) with expiry. |
| Prototype I / Prototype II | The submitted Figma prototype (I) and its revised copy (II) with step-by-step service flows, service-state screens, and the refreshed color system (WBS 15). |
| Must / Should / Could | Required / important but deferrable / nice to have. |

## 2. Overall Description

### 2.1 Product Functions (List of Services)

| # | Service | Description |
|---|---|---|
| 1 | Community Events (core) | Events from student orgs, campus centers, staff, and neighbors, with or without a room; a room-linked event waits as “Pending room” until its booking is confirmed. |
| 2 | Rooms (core) | Room and hall rental with equipment and third-party catering add-ons; a booking can be posted as a public event. |
| 3 | Classes (core) | Spanish, arts and crafts, and painting classes taught by volunteers. |
| 4 | Shuttle (core) | Free rides given by volunteer drivers — to classes, appointments, errands, and events. |
| 5 | Home Care (core) | Volunteer help at home: yard work like raking leaves, chores, errands, visits. |
| 6 | Donations and Giving (supporting) | Separate Give page: ISU Foundation giving, FundISU campaigns, in-kind gifts, sponsorships. |
| 7 | Volunteering (supporting) | The volunteer workforce behind events, classes, rides, and home help. |
| 8 | Organizations & Partners (supporting) | Organizations directory and org pages for ISU student orgs (e.g., Asian Student Union, Japanese Association, Engineers Without Borders) and campus centers (e.g., Pappajohn Center for Entrepreneurship, Student Innovation Center). |
| 9 | Reporting, Impact & Awards (supporting) | Dashboards; staff check-in and attendance pages; weekly/monthly/yearly reports; impact, finances, Community Impact Award. |
| 10 | Packages (composite) | Community Event + Shuttle; Host an Event; Room + Catering (third-party vendor); Class + Shuttle; Errand Run; request hub; staff role views. |
| 11 | Common utilities (COTS) | Calendar (month → week/day/list), List, Form, Search, Notifications. |
| 12 | Platform services | SSO, permissions, audit, API, jobs, payment link-out, scheduling engine. |

### 2.2 Operating Environment

| Layer | Technology | Purpose |
|---|---|---|
| Backend | Django 5.2 LTS + Django REST Framework 3.15 | REST API, ORM, permissions |
| Frontend | Next.js 15 (React 19) + MUI v6 + TypeScript | Web UI with ISU brand tokens |
| Database | PostgreSQL 17 (pgvector, btree_gist) | Semantic search; conflict-free bookings |
| Cache / jobs | Redis 7 + Celery | Caching, notifications, reminders, pending-event publishing |
| State | Zustand | Client-side state |
| Testing | pytest + factory-boy, Vitest, Playwright | Backend, frontend, end-to-end |
| Infrastructure | Docker, Kubernetes (Helm), GitLab CI | Deployment and CI/CD |

### 2.3 Assumptions

- Best Community Service is a recognized ISU campus organization (OI-1).
- Shuttle, Home Care, and most Community Events are free; Rooms and some Classes charge fees; catering is paid to vendors directly.
- User roles and permissions follow Scope Deliverables v4.4, Appendices A–B.

## 3. Specific Requirements

90 functional requirements (81 Must), each traced to Scope Deliverables v4.4.

#### 1. Community Events

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-1.1 | Student orgs, campus centers, staff, and members shall post community events with an audience and risk questionnaire. | Must | 1.1.1 |
| FR-1.2 | Student-org events open to non-members shall follow ISU Student Engagement authorization; staff events shall require Program Director approval. | Must | 1.1.2 |
| FR-1.3 | Every event shall state where it is: “No room needed” (off-site, outdoor, or virtual, with an address or link) or a room at the center. | Must | 1.2 |
| FR-1.4 | An event with no room shall publish after approval without any room booking. | Must | 1.2.1 |
| FR-1.5 | An event at the center shall be held as a “Pending room” draft, hidden from the public, until its room booking is confirmed, and then publish automatically within one minute. | Must | 1.2.2 |
| FR-1.6 | If the room booking for a pending event is declined, the organizer shall be notified and may pick another room or switch to “No room needed”. | Must | 1.2.2 |
| FR-1.7 | Users shall browse upcoming events and filter them by organization, category, and “no room needed”, with a mini month calendar. | Must | 1.3.1 |
| FR-1.8 | Members and guests shall register for events and check in at a kiosk by ISU card, NetID, QR, or name, without duplicates. | Must | 1.3.2 |
| FR-1.9 | Organizers shall add one or more check-in stations to an event (for example Stations A, B, C, and D), each with a name, location, and open hours, and each with its own kiosk link and QR code. | Must | 1.3.3 |
| FR-1.10 | Each station kiosk shall work like the MST v1 tap-in page: check in by ISU card tap, NetID, QR, or guest name, enforce the event’s access key when set, and show the station name, its count, and recent check-ins. | Must | 1.3.3 |
| FR-1.11 | Every check-in shall record the event, the station, and the time; a person shall count once toward the event’s unique attendees no matter how many stations they visit, while each station visit is still recorded. | Must | 1.3.3 |
| FR-1.12 | Staff shall view event check-in statistics for all stations combined or for any selected stations: total check-ins, unique attendees, check-ins per station, and hourly buckets. | Must | 1.3.4 |
| FR-1.13 | Station statistics should include major, classification, and college breakdowns as in the MST v1 event stats page, and per-station totals shall add up to the event total. | Should | 1.3.4 |
| FR-1.14 | Staff shall export check-ins for the selected stations to CSV. | Must | 1.3.4 |

#### 2. Rooms

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-2.1 | The system shall list rooms with capacity, layout, photos, accessibility features, and fee. | Must | 2.1.1 |
| FR-2.2 | Room availability shall be shown in the shared Calendar in month, week, and day views. | Must | 2.1.2 |
| FR-2.3 | Members shall request a room time slot through the shared Form; the Rooms Coordinator approves; the database shall reject overlapping bookings. | Must | 2.2.1 |
| FR-2.4 | A booking shall be confirmed only after the renter accepts the rental agreement and a Marketplace payment reference is recorded. | Must | 2.2.2 |
| FR-2.5 | A renter should be able to post the booking as a public community event, which follows the Pending-room rule (FR-1.5). | Should | 2.2.1, 1.2.2 |
| FR-2.6 | Renters should add equipment (tables, chairs, AV, tents) to a booking; reserved quantities shall never exceed stock. | Should | 2.3.1 |
| FR-2.7 | Renters shall be able to choose an approved third-party caterer for a booking; the request is sent to the vendor and the renter pays the vendor directly. | Must | 2.3.2 |
| FR-2.8 | Only vendors on the approved list (meeting ISU food-safety requirements) shall be selectable; allergen information shall be displayed. | Must | 2.3.3 |

#### 3. Classes

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-3.1 | The system shall list classes (Spanish, arts and crafts, painting) with level, age group, schedule, location, instructor, fee or free, and seats left. | Must | 3.1.1 |
| FR-3.2 | Users shall search and filter classes using the shared Search and List utilities. | Must | 3.1.2 |
| FR-3.3 | Members shall enroll up to capacity; beyond capacity they join a waitlist promoted in order. | Must | 3.2.1 |
| FR-3.4 | Paid classes shall link out to the Marketplace; seats are held until a payment reference is recorded and expire after the hold period. | Must | 3.2.2 |
| FR-3.5 | Class sessions shall appear on each student’s calendar; changes shall trigger notifications. | Must | 3.3.1 |
| FR-3.6 | Instructors shall record attendance or students check in by QR. | Must | 3.3.2 |
| FR-3.7 | Only volunteers with the instructor clearance shall be assignable as instructors. | Must | 3.4.1 |
| FR-3.8 | Instructors should post materials visible only to enrolled students. | Should | 3.4.2 |

#### 4. Shuttle

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-4.1 | Members shall request rides with pickup, drop-off, date and time, return trip, mobility needs, and companion, for themselves or someone else. | Must | 4.1.1 |
| FR-4.2 | Riders and drivers shall be notified at each ride status change (Requested, Matched, On the way, Completed, Cancelled). | Must | 4.1.2 |
| FR-4.3 | Only volunteers with a valid license, insurance, background check, and registered vehicle shall be able to drive. | Must | 4.2.1 |
| FR-4.4 | Volunteer drivers shall post their available hours on the shared Calendar and claim open ride requests that fit. | Must | 4.2.2 |
| FR-4.5 | The system shall suggest drivers by time, area, and vehicle needs; the Shuttle Coordinator can assign or reassign; unmatched rides are flagged 24 hours ahead. | Must | 4.3.1 |
| FR-4.6 | The database shall reject overlapping rides for the same driver. | Must | 4.3.2 |
| FR-4.7 | Drivers shall close each ride with outcome; completed rides add pending volunteer hours. | Must | 4.4.1–4.4.2 |

#### 5. Home Care

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-5.1 | Anyone (or someone on their behalf) shall request home help by task type — yard work such as raking leaves, light chores, errands, or friendly visits — with address, dates, and access notes. | Must | 5.1.1 |
| FR-5.2 | The Home Care Coordinator shall accept, schedule (one-off or recurring), or refer out each request with a recorded reason. | Must | 5.1.2 |
| FR-5.3 | The system shall match jobs to volunteers by skill and availability and support group jobs (e.g., a leaf-raking day) filled by ISU org sign-ups such as the Asian Student Union. | Must | 5.2.1 |
| FR-5.4 | Tasks inside a home shall require a background check; outdoor yard work shall require orientation only; rules enforced server-side. | Must | 5.2.2 |
| FR-5.5 | Volunteers shall check in and out of each job and leave short notes. | Must | 5.3.1 |
| FR-5.6 | The system shall alert the coordinator when a job is not checked in within 15 minutes of its start. | Must | 5.3.2 |
| FR-5.7 | Requester addresses and access notes shall be visible only to the coordinator, assigned volunteers, and the Program Director; every view is audited. | Must | 5.4.1 |
| FR-5.8 | Volunteers shall report incidents, which escalate to the Program Director. | Must | 5.4.2 |

#### 6. Donations and Giving (supporting)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-6.1 | The Give page shall be separate from the core services and link out to the ISU Foundation designation for Best Community Service. | Must | 6.1.1 |
| FR-6.2 | Campaigns should link to FundISU and show goal and progress. | Should | 6.1.2 |
| FR-6.3 | Members shall offer in-kind donations; the Finance Manager accepts or declines with a reason; accepted equipment goes to the room inventory. | Must | 6.2 |
| FR-6.4 | The system shall track sponsorship requests and block solicitation until the ISU Foundation corporate office approves. | Must | 6.3.1 |
| FR-6.5 | Gifts shall be recorded from Foundation reports; anonymous donors shall never be displayed. | Must | 6.4 |

#### 7. Volunteering (supporting)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-7.1 | The opportunity board shall list shifts and jobs from Community Events, Classes, Shuttle, and Home Care in list and calendar views. | Must | 7.1.1 |
| FR-7.2 | Members shall sign up for shifts they are cleared for; org officers shall sign up groups. | Must | 7.1.2 |
| FR-7.3 | The Volunteer Coordinator shall verify clearances; expiring clearances are flagged 30 days ahead. | Must | 7.2.2 |
| FR-7.4 | Only verified hours shall count; org advisers co-verify org hours; volunteers download a verified transcript. | Must | 7.3–7.4 |

#### 8. Organizations & Partners (supporting)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-8.1 | The system shall show a searchable Organizations directory of Active student orgs and campus centers, filterable by type (student orgs, campus centers, volunteer partners), with a type badge, summary, and next event on each card. | Must | 8.1.1 |
| FR-8.2 | Each organization shall have a page with upcoming events, volunteer roles, news and photos, about details, dues or fees by Marketplace link-out, and related organizations. | Must | 8.1.2 |
| FR-8.3 | Org officers and campus center staff should edit their own org page; changes to name and type require Student Engagement approval. | Should | 8.1.2, 8.3 |
| FR-8.4 | Student Engagement shall set each student org’s tier and renewal status; inactive orgs cannot host public events. | Must | 8.2 |
| FR-8.5 | Presidents shall assign officers; the database allows one President and one Treasurer at a time. | Must | 8.3 |
| FR-8.6 | Orgs should adopt recurring services that create shifts automatically — e.g., the Asian Student Union’s monthly leaf-raking day, a Japanese Association culture class, or a Pappajohn Center workshop. | Should | 8.4 |

#### 9. Reporting, Impact & Awards (supporting)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-9.1 | Each coordinator shall see a dashboard for their core service; the Program Director sees all. | Must | 9.1 |
| FR-9.2 | The system shall report verified hours, people served, fees, and gifts, reconciled to references; exports are role-filtered and audited. | Must | 9.2–9.4 |
| FR-9.3 | The system shall run award cycles from frozen scorecards to published winners with automatic judge recusal. | Must | 9.5 |
| FR-9.4 | Staff shall have a check-in page for every event, class session, volunteer shift, ride, and home-care job, with lookup by ISU card, NetID, QR, or name, walk-ins, guests, and a live headcount. | Must | 9.6.1 |
| FR-9.5 | Staff shall review and correct attendance per occurrence (present, late, no-show); corrections require a reason and are audited; lists export to CSV/PDF. | Must | 9.6.2 |
| FR-9.6 | Staff shall view weekly, monthly, and yearly reports per service and organization-wide, compare with the previous period, and filter by service, org, or role. | Must | 9.7.1 |
| FR-9.7 | The system should email scheduled weekly, monthly, and yearly reports to the Program Director and coordinators, filtered to each role. | Should | 9.7.2 |

#### 10. Packages (composite services)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-10.1 | Every core service shall offer at least one package, shown on its service page and on the Home and Services pages. | Must | 10 |
| FR-10.2 | Community Event + Shuttle: one request shall register the member (and guests) and request volunteer rides, matched to drivers who signed up for the event. | Must | 10.3 |
| FR-10.3 | Host an Event: one request shall book a room, create the event as “Pending room”, and optionally request an approved caterer; the event publishes only after the booking is confirmed. | Must | 10.4 |
| FR-10.4 | Room + Catering: one request shall create a room booking and a linked request to an approved third-party caterer. | Must | 10.2 |
| FR-10.5 | Class + Shuttle: one request shall create an enrollment and linked volunteer ride request(s) to and from the class. | Must | 10.1 |
| FR-10.6 | Errand Run: one request shall create a home-help errand job and a linked volunteer ride, scheduled back to back. | Must | 10.5 |
| FR-10.7 | If any part of a package fails (e.g., no volunteer driver available), the member shall be told before confirming and may keep the rest. | Must | 10.1–10.5 |
| FR-10.8 | Members shall track every request and package in one Service Request Hub and a personal dashboard. | Must | 10.6–10.7 |
| FR-10.9 | Staff shall switch between role-based views; each shows only permitted data and a role-filtered calendar. | Must | 10.8 |

#### 11. Common Utilities (COTS)

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-11.1 | The Calendar shall provide a month view with color-coded service chips, a legend, a today marker, and service filters. | Must | 11.1.1 |
| FR-11.2 | The month view shall break down into week, day, and list views, keeping the selected date and filters. | Must | 11.1.2 |
| FR-11.3 | The system shall provide a public community calendar, a personal calendar, and role-filtered staff calendars; private bookings show as “Reserved” and public events show their room when they have one. | Must | 11.1.3 |
| FR-11.4 | The system could provide personal and per-service iCal feeds. | Could | 11.1.4 |
| FR-11.5 | All lists and tables shall support sorting, filtering, pagination, and keyboard use. | Must | 11.2 |
| FR-11.6 | All forms shall use one accessible form framework with labelled fields, announced errors, saved drafts, and multi-step package forms; every core service request shall be a step-by-step flow with a step indicator, Back and Next actions, and a review step before submitting. | Must | 11.3, 15.1.6 |
| FR-11.7 | A site-wide search shall find events, rooms, classes, rides, home help, and organizations by keyword and meaning (pgvector). | Must | 11.4 |
| FR-11.8 | The system shall send email and in-app notifications and reminders for every request and status change, including when a pending event publishes. | Must | 11.5 |

#### 12. Platform Services

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-12.1 | NetID users sign in via ISU SSO; others use email-verified accounts; no ISU passwords stored. | Must | 12.1 |
| FR-12.2 | All endpoints enforce role-, org-, and service-scoped permissions server-side and deny by default. | Must | 12.2 |
| FR-12.3 | Sensitive actions are written to an append-only audit log. | Must | 12.3 |
| FR-12.4 | Fees link out to the Marketplace and donations to the ISU Foundation; references are recorded; no card data is stored. | Must | 12.10 |
| FR-12.5 | The scheduling engine prevents double-booking of rooms, vehicles, drivers, volunteers, and equipment and feeds the Calendar. | Must | 12.11 |

#### 13. Data Migration

| ID | Requirement | Priority | WBS |
|---|---|---|---|
| FR-13.1 | Legacy Makerspace Tracker events data shall be imported with idempotent commands and a reconciliation report. | Must | 13.1–13.3 |

### Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-1 | Performance | p95 API under 300 ms with 200 concurrent users; month calendar renders in under 1.5 s. |
| NFR-2 | Scalability | Horizontal scaling on Kubernetes for 1,000 concurrent users at peak events. |
| NFR-3 | Availability | 99.5% uptime; daily backups (RPO ≤ 24 h, RTO ≤ 4 h); missed-job alerts and pending-event publishing keep running during deploys. |
| NFR-4 | Security | HTTPS (TLS 1.2+); OWASP ASVS Level 2; rate limiting; scanning in GitLab CI. |
| NFR-5 | Privacy | Home-help addresses and clearance documents restricted and audited; FERPA for student data; anonymous donors never exposed. |
| NFR-6 | Safety | No uncleared volunteer can drive riders, teach, or do in-home tasks. |
| NFR-7 | Payments | No card data stored or processed; payments happen on Marketplace, Foundation, or vendor pages. |
| NFR-8 | Accessibility | WCAG 2.1 AA, including the calendar (keyboard navigation between days, screen-reader day summaries); text contrast of at least 4.5:1 (3:1 for large text) and 3:1 for controls; color is never the only cue (calendar chips have labels and a legend). |
| NFR-9 | Brand and style | ISU Web Style and Story Guide with a 60-30-10 color distribution: neutral backgrounds (about 60%), cardinal and burgundy brand areas with ISU browns (about 30%), and accents (about 10%). Buttons are cardinal with white text, or white with cardinal text on dark bands; gold only as a non-text accent, never next to black; ISU secondary colors (blue, navy, green, khaki) only as calendar service colors. Header with utility row and a white site bar (3–7 links); Oxford comma, no ampersands, spaced en dashes in site copy. |
| NFR-10 | Usability | Any core service or package can be requested in under 3 minutes (UAT). |
| NFR-11 | Maintainability | Services use the shared utilities; coverage ≥ 80% backend / ≥ 70% frontend; Playwright E2E per core service and package. |

## 4. Open Issues

| ID | Issue |
|---|---|
| OI-1 | Confirm Best Community Service can use the Student Organization Marketplace and an ISU Foundation designation. |
| OI-2 | Confirm how catering vendors are approved and listed, and whether any vendor fees pass through the platform. |
| OI-3 | Confirm Home Care clearance rules (in-home vs. outdoor tasks) and liability coverage for volunteers. |
| OI-4 | Confirm Student Engagement lead times and our proposed adviser step, including for room-linked pending events. |
| OI-5 | Confirm with the Pappajohn Center for Entrepreneurship and the Student Innovation Center what they want on their org pages; the prototype uses example content. |
| OI-6 | Schedule the Map / Location utility (currently backlog). |
| OI-7 | Confirm with the instructor which prototype is graded; Prototype II is the current design and Prototype I is kept as submitted. |

### Approval

| Role | Signature / Date |
|---|---|
| Project Manager (Group 7) | Signature: ______________________    Date: __________ |
| Instructor / Customer | Signature: ______________________    Date: __________ |
