# Scope Management Deliverables

**Best Community Service Platform**  
SE 3290: Software Project Management · Group 7 · Iowa State University  
Version 4.9 — November 14, 2026


## Deliverable 1: Project Scope Statement

| Item | Detail |
|---|---|
| Project Title | Best Community Service Platform |
| Prepared by / Date | Group 7 — November 14, 2026 |
| Version | 4.9 (November 14, 2026): Adds contact requests (“Get in touch”) and an admin requests inbox (1.1.5), an organization Contact tab and a member’s own view of each organization (8.1.3), share-and-embed tools — an upcoming-events widget, a calendar feed, and link buttons (8.1.4) — and the matching Prototype II screens (15.1.13); embedded forms and a public data API are moved to the backlog. 4.8 (November 14, 2026): Adds dues tracking for organization members, with payment source (ISU Marketplace online, card on a Clover Flex terminal, or cash) and the date and time paid (8.5); a personal dashboard with a volunteer hours tracker, organizations with roles and dues, and a link to the admin portal (10.7); a date and time picker for calendars (11.1.5); co-host organizations and event collaborators with access levels (1.1.4); separate Setup and Promotion sections and private Special notes on event forms (1.1.1, 1.1.3); and the matching Prototype II screens (15.1.12). 4.7 (November 13, 2026): Adds the Organization Spotlight page with fair, size-adjusted rankings (9.5.4), public nominations with adviser verification (9.5.2), award badges on organization pages, directory cards, and Home (9.5.3), the organization admin notifications screen (10.9), and the matching Prototype II screens (15.1.11). 4.6 (November 13, 2026): Work packages checked for the SRS deliverable: each appears once, and five redundant ones are marked (2.1.2, 3.1.2, 3.3.2, 16.1, 16.2) so resource estimates use 141 work packages; Home Care names older adults and people with disabilities, and Rooms names funerals and community meetings, as in the project narrative. 4.5 (November 13, 2026): Shuttle is renamed Transportation, and “shuttle” now means only a shuttle an event or class organizer chooses to offer (4.5); adds community event proposals (1.1.3), room booking tiers, windows, and limits (2.2.3), clearer packages that are offered inside each service’s flow and tracked as one item (10), site navigation with a Services menu, service tabs, and page tabs (11.6), and the Prototype II screens for these changes (15.1.8), the organization admin portal and event day (10.9, 1.3.5, 9.8, 15.1.9), and community needs (7.5, 15.1.10). 4.4 (November 10, 2026): Adds Prototype II, a revised copy of the working prototype: step-by-step flows for the five core services (WBS 15.1.6), service-state and utility screens such as notifications, search results, waitlist, room agreement and fee, declined room, and package failure (15.1.7), and a 60-30-10 color system with ISU browns, red-and-white buttons, and a WCAG 2.1 AA contrast audit (15.4). Prototype I stays as submitted. 4.3: Adds multi-station event check-in (WBS 1.3.3) and per-station check-in statistics (1.3.4), modeled on the MST v1 tap-in and event stats pages. 4.2: Community Events becomes a core service, separate from Rooms and linked to it by “Pending room”; Home Care ranks below Community Events; Donations becomes a supporting Give service; every core service has a package (adds Host an Event and Errand Run); adds the Organizations directory and org pages, including campus centers. 4.1 made Shuttle a volunteer-driver service; 4.0 reorganized the scope into core services, utilities, and packages. |

### Project Justification

Best Community Service is a non-profit that supports the local community from its own building with paid staff, volunteers, small fees, and donations. People cannot find or book its services online, events are hard to discover, and services that naturally go together — a class and a ride to it, a room and catering for it, an event and the room it needs — are arranged separately. This project builds an interactive website organized around five core services that can be combined into packages, with one shared calendar showing everything that happens and pages for the organizations that run it.

### Customer Wants vs. Needs

| Item | Detail |
|---|---|
| Wants (project description and customer notes) | Five core services — Community Events, Rooms, Classes, Transportation, and Home Care (Home Care ranks below Community Events) — built on common off-the-shelf utilities (Calendar, List, Form, Search, Notifications); packages for every core service; Donations as its own area rather than a core service; and pages for organizations such as the Pappajohn Center for Entrepreneurship, the Student Innovation Center, and ISU student orgs. |
| Needs (elaborated by our team) | Events and rooms stay separate but linked: an event needs no room, or it waits as “Pending room” until its room booking is confirmed. Packages: Community Event + Transportation, Host an Event, Room + Catering from a third-party vendor, Class + Transportation, Errand Run. Home Care for older adults, people with disabilities, and anyone who needs help (yard work such as raking leaves, chores, errands), delivered by cleared volunteers. Transportation as free rides from volunteer drivers (not a bus route); an event or class organizer can also offer a shuttle for their own event or class. An Organizations directory and org pages for student orgs and campus centers. A month calendar that breaks down into week, day, and list views, filtered by service and role. Conflict-free scheduling of rooms, vehicles, volunteers, and equipment. Fees and donations by link-out to the ISU Student Organization Marketplace and ISU Foundation. |

### Service Model

- **5 core services:** Community Events (with or without a room), Rooms (with add-ons for equipment and outside catering), Classes, Transportation (volunteer drivers, plus organizer shuttles for events and classes), Home Care.
- **Supporting services:** Donations and Giving (ISU Foundation link-out), Volunteering (powers events, classes, rides, and home help), Organizations & Partners (directory and org pages), Reporting & Awards.
- **Common utilities (COTS):** Calendar, List, Form, Search, Notifications — shared by every service.
- **Packages (composite services):** Community Event + Transportation; Host an Event (Room + Event + Catering); Room + Catering (third-party vendor); Class + Transportation; Errand Run (Home Care + Transportation).
- **Payments:** Link-out only: ISU Student Organization Marketplace for fees; ISU Foundation for donations; no card data stored.

### User Roles (Personas)

- **Community member:** finds and posts events, books rooms, classes, and rides; requests home help (ISU or community account).
- **Donor:** gives through the ISU Foundation, known or anonymous.
- **Volunteer:** teaches, drives neighbors in their own car, does home-help jobs, staffs events.
- **ISU org officer / adviser:** leads a partner org’s events and volunteering (e.g., Asian Student Union, Japanese Association); campus center staff (e.g., Pappajohn Center for Entrepreneurship, Student Innovation Center) post workshops and events.
- **Staff:** Service Coordinators (Rooms, Classes, Transportation, Home Care, Volunteers), Finance Manager, Program Director.
- **Student Engagement Staff / System Administrator:** ISU oversight of org events and awards; technical operations. Appendix A–B.

### In Scope

- WBS 1–12: core, supporting, package services, common utilities, platform services, including staff functions for the full system.
- Migration of legacy Makerspace Tracker events data (13).
- **Planning & managing:** SRS, design document, PM plan (14).
- **Working prototype:** Figma user-side screens (15): Prototype I (as submitted) and Prototype II (step-by-step service flows, service-state screens, and the refreshed color system).
- **Building & deploying:** client, server, database, hosting, CI/CD, testing, training (16).

### Out of Scope / Backlog

- Map / location utility (backlog for a later release).
- In-house catering kitchen operations (catering is provided by approved third-party vendors).
- Medical care; payroll and HR; storing or processing card data; native mobile apps.
- Back-office screens and backend data in the graded prototype.
- Embedded forms on other websites and a public data API (backlog; the embeddable events widget, calendar feed, and link buttons are in scope).

### Acceptance Criteria

- Every work package meets its acceptance criteria.
- Each core service and each package passes an end-to-end test.
- Every booking, class, ride, job, and event appears correctly on the month, week, day, and list calendar views, filtered by role.
- No event at the center is published before its room booking is confirmed.
- No room, vehicle, volunteer, or equipment unit can be double-booked; no uncleared volunteer can be assigned.
- Automated tests cover every permission-matrix cell; recorded fees and gifts reconcile with references.

### Constraints & Assumptions

- Stack: Django 5.2 LTS + DRF 3.15, Next.js 15 + MUI v6 + TypeScript, PostgreSQL 17, Redis 7, Zustand; pytest, Vitest, Playwright; Docker, Kubernetes (Helm), GitLab CI.
- ISU policies (student org recognition, event authorization, Marketplace, Foundation), FERPA, ISU brand colors, WCAG 2.1 AA.
- Assumes Best Community Service is a recognized ISU campus organization; Transportation, Home Care, and most Community Events are free; Rooms and some Classes charge fees; caterers are approved outside vendors paid directly.

## Deliverable 2: Work Breakdown Structure (WBS)

Level 0 is the Home Page. Services 1–5 are the five core services, led by Community Events; 6–9 are supporting services (6 is Donations and Giving); 10 holds the package services, with at least one package per core service; 11 the common utilities (COTS); 12 the platform services; 13 the legacy data migration. Following the SE 3290 guidance, 14–16 separate planning & managing, the working prototype, and system build & deployment. (WP) marks work packages. Total: **210 elements, 156 work packages**. **Work package accounting:** every work package appears exactly once. 5 are marked *redundant* (2.1.2, 3.1.2, 3.3.2, 16.1, 16.2): they stay in the tree for traceability, but their effort is counted in the work package named, so resource calculations use **151 work packages**. Work packages whose dictionary entry says “reuses 11.x” count only their service-specific work (fields, rules, and screens); the shared utility itself is counted once in WBS 11.

- **Home Page (Level 0)**
- **1 Service 1: Community Events**
  - 1.1 Event Posting & Approval
    - 1.1.1 Event form & risk questionnaire *(WP)*
    - 1.1.2 Event approval *(WP)*
    - 1.1.3 Community event proposals *(WP)*
    - 1.1.4 Co-hosts and collaborators *(WP)*
    - 1.1.5 Contact requests and requests inbox *(WP)*
  - 1.2 Event Location & Room Link
    - 1.2.1 No-room events *(WP)*
    - 1.2.2 Pending-room events *(WP)*
  - 1.3 Discovery & Attendance
    - 1.3.1 Event listings & filters *(WP)*
    - 1.3.2 Registration & check-in *(WP)*
    - 1.3.3 Multi-station check-in *(WP)*
    - 1.3.4 Station check-in statistics *(WP)*
    - 1.3.5 Public kiosk mode *(WP)*
- **2 Service 2: Rooms**
  - 2.1 Room Catalog & Availability
    - 2.1.1 Room catalog *(WP)*
    - 2.1.2 Availability *(WP, redundant: counted in 11.1 and 12.11)*
  - 2.2 Room Booking
    - 2.2.1 Booking request & approval *(WP)*
    - 2.2.2 Rental fee & agreement *(WP)*
    - 2.2.3 Booking tiers, windows, and limits *(WP)*
  - 2.3 Room Add-ons
    - 2.3.1 Equipment add-on *(WP)*
    - 2.3.2 Catering vendor add-on *(WP)*
    - 2.3.3 Food safety & vendor approval *(WP)*
- **3 Service 3: Classes**
  - 3.1 Class Catalog
    - 3.1.1 Class listings *(WP)*
    - 3.1.2 Search & filters *(WP, redundant: counted in 11.2 and 11.4)*
  - 3.2 Enrollment
    - 3.2.1 Enroll & waitlist *(WP)*
    - 3.2.2 Class fees *(WP)*
  - 3.3 Sessions & Attendance
    - 3.3.1 Session schedule & changes *(WP)*
    - 3.3.2 Attendance *(WP, redundant: counted in 1.3.2)*
  - 3.4 Instructors
    - 3.4.1 Instructor assignment *(WP)*
    - 3.4.2 Materials & announcements *(WP)*
- **4 Service 4: Transportation**
  - 4.1 Ride Requests
    - 4.1.1 Ride request form *(WP)*
    - 4.1.2 Ride tracking & notices *(WP)*
  - 4.2 Volunteer Drivers
    - 4.2.1 Driver eligibility *(WP)*
    - 4.2.2 Driver availability & ride offers *(WP)*
  - 4.3 Matching
    - 4.3.1 Ride matching *(WP)*
    - 4.3.2 Conflict-free driver schedules *(WP)*
  - 4.4 Trip Records
    - 4.4.1 Trip log *(WP)*
    - 4.4.2 Driver hours *(WP)*
  - 4.5 Organizer Shuttles
    - 4.5.1 Event and class shuttle option *(WP)*
- **5 Service 5: Home Care**
  - 5.1 Home Help Requests
    - 5.1.1 Request form *(WP)*
    - 5.1.2 Review & scheduling *(WP)*
  - 5.2 Volunteer Matching
    - 5.2.1 Task matching & group jobs *(WP)*
    - 5.2.2 In-home clearance *(WP)*
  - 5.3 Job Management
    - 5.3.1 Check-in/out & notes *(WP)*
    - 5.3.2 Missed-job alerts *(WP)*
  - 5.4 Privacy & Safety
    - 5.4.1 Restricted requester details *(WP)*
    - 5.4.2 Incident reporting *(WP)*
- **6 Service 6: Donations and Giving (supporting)**
  - 6.1 Giving
    - 6.1.1 Donate page *(WP)*
    - 6.1.2 FundISU campaigns *(WP)*
  - 6.2 In-Kind Donations
    - 6.2.1 In-kind offer form *(WP)*
    - 6.2.2 Inventory hand-off *(WP)*
  - 6.3 Sponsorships
    - 6.3.1 Sponsorship tracking *(WP)*
    - 6.3.2 Sponsor recognition *(WP)*
  - 6.4 Gift Records & Thanks
    - 6.4.1 Gift records *(WP)*
    - 6.4.2 Recognition & thanks *(WP)*
- **7 Service 7: Volunteering (supporting)**
  - 7.1 Opportunities
    - 7.1.1 Opportunity board *(WP)*
    - 7.1.2 Individual & group sign-up *(WP)*
  - 7.2 Profiles & Clearances
    - 7.2.1 Skills & availability *(WP)*
    - 7.2.2 Clearance verification *(WP)*
  - 7.3 Hours
    - 7.3.1 Hours logging *(WP)*
    - 7.3.2 Hours verification *(WP)*
  - 7.4 Service Transcript *(WP)*
  - 7.5 Community Needs Board *(WP)*
- **8 Service 8: Organizations & Partners (supporting)**
  - 8.1 Organization Directory & Pages
    - 8.1.1 Organizations directory *(WP)*
    - 8.1.2 Organization pages *(WP)*
    - 8.1.3 Organization contact and member view *(WP)*
    - 8.1.4 Share and embed *(WP)*
  - 8.2 Recognition & Renewal *(WP)*
  - 8.3 Roster & Roles *(WP)*
  - 8.4 Service Commitments *(WP)*
  - 8.5 Dues Tracking *(WP)*
- **9 Service 9: Reporting, Impact & Awards (supporting)**
  - 9.1 Service Dashboards *(WP)*
  - 9.2 Volunteer & Org Impact *(WP)*
  - 9.3 Financial Summary *(WP)*
  - 9.4 Exports *(WP)*
  - 9.5 Scorecards & Awards
    - 9.5.1 Scorecards *(WP)*
    - 9.5.2 Nominations & judging *(WP)*
    - 9.5.3 Results & badges *(WP)*
    - 9.5.4 Organization spotlight page *(WP)*
  - 9.6 Staff Check-in & Attendance
    - 9.6.1 Check-in pages *(WP)*
    - 9.6.2 Attendance pages *(WP)*
  - 9.7 Periodic Stats Reports
    - 9.7.1 Week / month / year report views *(WP)*
    - 9.7.2 Scheduled report delivery *(WP)*
  - 9.8 Event Reports *(WP)*
- **10 Composite / Package Services**
  - 10.1 Class + Transportation *(WP)*
  - 10.2 Room + Catering (third-party vendor) *(WP)*
  - 10.3 Community Event + Transportation *(WP)*
  - 10.4 Host an Event *(WP)*
  - 10.5 Errand Run *(WP)*
  - 10.6 Service Request Hub *(WP)*
  - 10.7 Personal Dashboard *(WP)*
  - 10.8 Staff Portal & Role-based Views *(WP)*
  - 10.9 Organization Admin Portal *(WP)*
- **11 Common Utilities (COTS)**
  - 11.1 Calendar
    - 11.1.1 Month view *(WP)*
    - 11.1.2 Week, day, and list breakdown *(WP)*
    - 11.1.3 Personal and role-filtered calendars *(WP)*
    - 11.1.4 iCal feeds *(WP)*
    - 11.1.5 Date and time picker *(WP)*
  - 11.2 List *(WP)*
  - 11.3 Form *(WP)*
  - 11.4 Search *(WP)*
  - 11.5 Notifications *(WP)*
  - 11.6 Site Navigation
    - 11.6.1 Services menu and Get Involved menu *(WP)*
    - 11.6.2 Service tabs and page tabs *(WP)*
- **12 Platform Services**
  - 12.1 Identity & Accounts *(WP)*
  - 12.2 Permission Engine *(WP)*
  - 12.3 Audit Logging *(WP)*
  - 12.4 REST API & OpenAPI *(WP)*
  - 12.5 Background Jobs *(WP)*
  - 12.6 App Shell & Design System *(WP)*
  - 12.7 Data Layer *(WP)*
  - 12.8 File Storage *(WP)*
  - 12.9 System Settings *(WP)*
  - 12.10 Payment Link-out *(WP)*
  - 12.11 Scheduling & Resource Booking Engine *(WP)*
- **13 Data Migration (Legacy Makerspace Tracker)**
  - 13.1 Data mapping *(WP)*
  - 13.2 ETL scripts *(WP)*
  - 13.3 Validation & reconciliation *(WP)*
  - 13.4 Cutover & archive *(WP)*
- **14 Project Management (Planning & Managing the Work)**
  - 14.1 Initiation
    - 14.1.1 Project charter & stakeholders *(WP)*
    - 14.1.2 Personas & role definitions *(WP)*
  - 14.2 Software Requirements Specification
    - 14.2.1 Customer Wants *(WP)*
    - 14.2.2 Detailed requirements (Needs) *(WP)*
  - 14.3 Design Document
    - 14.3.1 High-level wireframe *(WP)*
    - 14.3.2 Detailed screen list *(WP)*
    - 14.3.3 Use-case diagram *(WP)*
    - 14.3.4 Use cases (Cockburn format) *(WP)*
  - 14.4 Project Management Plan
    - 14.4.1 Scope statement & baseline *(WP)*
    - 14.4.2 WBS & activity list *(WP)*
    - 14.4.3 Schedule & budget *(WP)*
    - 14.4.4 Risk breakdown structure & matrix *(WP)*
  - 14.5 Monitoring & Change Control *(WP)*
  - 14.6 Stakeholder Coordination *(WP)*
  - 14.7 Project Closure *(WP)*
- **15 Working Prototype**
  - 15.1 Prototype Screens
    - 15.1.1 Home, services, and login *(WP)*
    - 15.1.2 Core service screens *(WP)*
    - 15.1.3 Packages and calendar screens *(WP)*
    - 15.1.4 Dashboard and role views *(WP)*
    - 15.1.5 Organization screens *(WP)*
    - 15.1.6 Step-by-step core service flows *(WP)*
    - 15.1.7 Service states and utility screens *(WP)*
    - 15.1.8 Navigation, packages, and transportation updates *(WP)*
    - 15.1.9 Organization admin and event-day screens *(WP)*
    - 15.1.10 Community needs and simplified home screens *(WP)*
    - 15.1.11 Spotlight, nomination, and admin notification screens *(WP)*
    - 15.1.12 Dashboard, dues, and collaborator screens *(WP)*
    - 15.1.13 Request, contact, membership, and embed screens *(WP)*
  - 15.2 Validation & iteration *(WP)*
  - 15.3 Submission package *(WP)*
  - 15.4 Prototype II design system and accessibility pass *(WP)*
- **16 System Build, Testing & Deployment**
  - 16.1 Frontend development *(WP, redundant: counted in WBS 1–13)*
  - 16.2 Backend development *(WP, redundant: counted in WBS 1–13)*
  - 16.3 Database provisioning *(WP)*
  - 16.4 Hosting & environments *(WP)*
  - 16.5 CI/CD pipeline *(WP)*
  - 16.6 Testing & QA *(WP)*
  - 16.7 Deployment *(WP)*
  - 16.8 Documentation & training *(WP)*

## Deliverable 3: Scope Baseline

The scope baseline is the approved Scope Statement (Deliverable 1), the WBS (Deliverable 2), and the WBS Dictionary below. Changes go through change control.

### WBS Dictionary

| ID | Element | Description | Deliverable / Acceptance Criteria | Components | Depends On |
|---|---|---|---|---|---|
| 0 | Home Page | Search bar, the 5 core services (Community Events first), packages for every core service, a month community calendar, how-it-works, ways to get involved, and a separate Give band for donations. | Home page shows all 5 cores, 5 packages, the month calendar, and the Give band; renders for every role. | Next.js: app/(home) | — |
| 1 | Community Events | Public events posted by student orgs, campus centers, staff, and neighbors, with or without a room at the center. Events are a core service of their own; a room is attached only when the event needs one. | Events can be posted, approved, found, registered for, and checked into. | events app, features/events | 2, 11 |
| 1.1 | Event Posting & Approval | Post an event and route it for approval. | Events are approved before publishing. | events/models.py | 11.3 |
| 1.1.1 | Event form & risk questionnaire (WP) | Audience and risk flags (alcohol, food, raffle, animals, fireworks/flame, vendors, tents, minors). The form has separate Setup and Promotion sections and a private Special notes field for staff, co-hosts, and (optionally) volunteers. | Answers drive the approval path. | features/events/EventForm | 11.3 |
| 1.1.2 | Event approval (WP) | Student-org events: ISU Student Engagement authorization; staff events: Program Director. See Appendix C. | Approval blocked while checklist items are open. | authorization app | 1.1.1, 8.3 |
| 1.1.3 | Community event proposals (WP) | Neighbors without an organization propose an event on a short form: name, host, date, description, where it is, and setup needs (AV, signs, calendar listing). The Events Coordinator reviews it; org officers and staff use the full event builder. | Every proposal is answered within 3 business days (Friday–Sunday requests the next Monday); nothing publishes before review. | features/events/ProposalForm | 1.1.1, 11.3 |
| 1.1.4 | Co-hosts and collaborators (WP) | While building an event, the host invites co-host organizations and individual collaborators (by name, NetID, or email, several at once). Co-hosts get full access and see the event on their organization page and in their admin portal; collaborators get Can edit, Check-in only, or Can view access to that event only. Invitations show Accepted or Invited, and co-host admins accept or decline from their notifications. | Only host and co-host admins can publish, cancel, or remove the event; access ends when a collaborator is removed; every change is audited. | events/collaborators.py, features/events/Builder | 1.1.1, 10.9, 12.2 |
| 1.1.5 | Contact requests and requests inbox (WP) | A public “Get in touch about an event” form collects name, email, optional phone, the preferred way to be contacted, optional organization, what the person wants (host, collaborate on an existing event, partner, or not sure), the event or organization, rough timing, and a message, with consent. Requests about an event go to its host admins; others go to the Events Coordinator. Admins work them in a Requests inbox (New, Contacted, Converted, Closed) and turn them into a co-host invitation, a collaborator invitation, or a draft event. | Every request is answered within 3 business days; contact details are seen only by the organization’s admins and staff and never shown on the site; closed requests are deleted after 90 days. | events/requests.py, features/orgadmin/Requests | 1.1.4, 11.3, 11.5 |
| 1.2 | Event Location & Room Link | Every event answers “Where is it?”: no room needed, or at the center. | A room-linked event never publishes without a confirmed booking. | events/location.py | 2.2 |
| 1.2.1 | No-room events (WP) | Off-site, outdoor, or virtual events (for example, a leaf-raking day in neighbors’ yards) give an address or link and publish after approval. | Publishes with no room booking. | features/events/EventForm | 1.1.2 |
| 1.2.2 | Pending-room events (WP) | Events at the center pick a room and wait as a “Pending room” draft; they publish automatically once the Rooms Coordinator confirms the booking. If the booking is declined, the organizer is told and can pick another room or go room-free. | No “Pending room” event is public; it publishes within one minute of booking confirmation. | events/room_link.py, Celery | 2.2.1, 12.5 |
| 1.3 | Discovery & Attendance | Find, register for, and check into events. | Capacity respected. | features/events | 1.1 |
| 1.3.1 | Event listings & filters (WP) | Upcoming events with filters by organization, category, and “no room needed”, plus a mini month calendar. | Filters combine; results match the calendar. | reuses 11.1, 11.2 | 11.1, 11.2 |
| 1.3.2 | Registration & check-in (WP) | Register (incl. guests) and kiosk check-in by ISU card, NetID, or QR. | Capacity respected; duplicates prevented. | features/checkin/Kiosk | 12.1 |
| 1.3.3 | Multi-station check-in (WP) | One event can have several check-in stations (e.g., Station A main entrance, B food trucks, C crafts, D volunteer desk). Organizers add stations with a name, location, and open hours; each station gets its own kiosk link and QR. The kiosk works like the MST v1 tap-in page: ISU card tap, NetID, QR, or guest name, with an optional access key. | Every check-in records the event and the station; a person counts once per event however many stations they visit; a kiosk shows only its own station. | features/checkin/StationKiosk, events/stations.py | 1.3.2, 12.11 |
| 1.3.4 | Station check-in statistics (WP) | Event stats for all stations combined or any selected stations: total check-ins, unique attendees, per-station counts, hourly buckets, and major, classification, and college breakdowns as in MST v1 event stats; CSV export. | Per-station totals add up to the event total; filters change every chart and table; export matches the selected stations. | features/checkin/StationStats, analytics/checkins.py | 1.3.3, 9.7.1 |
| 1.3.5 | Public kiosk mode (WP) | A public kiosk shows only the event name, an optional station name, and a check-in field. Counts, lists, and settings sit behind a discreet lock button that asks for a staff PIN; staff set up each kiosk machine with toggles (station name, guest check-in, card tap). | No attendee data or counts are visible without the staff PIN. | features/checkin/PublicKiosk | 1.3.3, 12.2 |
| 2 | Rooms | Rent rooms and the hall for weddings, community meetings, memorials and funerals, celebrations, and events; equipment and outside catering are room add-ons. A booking can also be posted as a public community event (1.2.2). | A room can be found, booked, paid for, and used, with add-ons, without double-booking. | rooms app, features/rooms | 11, 12 |
| 2.1 | Room Catalog & Availability | What can be booked and when. | Catalog matches bookable rooms. | rooms/models.py | 12.7 |
| 2.1.1 | Room catalog (WP) | Rooms with capacity, layout, photos, accessibility, and fee. | All active rooms listed. | features/rooms/Catalog | 12.8 |
| 2.1.2 | Availability (WP, redundant) | Redundant for resources: effort is counted in 11.1 Month view and 12.11 Scheduling engine. Availability shown in the shared Calendar (month/week/day). | Calendar matches confirmed bookings. | reuses 11.1 | 11.1, 12.11 |
| 2.2 | Room Booking | Request, approve, and pay. | Bookings never overlap. | rooms/bookings.py | 12.11 |
| 2.2.1 | Booking request & approval (WP) | Request a slot with the shared Form; Rooms Coordinator approves; overlaps blocked by exclusion constraint. | Overlapping bookings rejected by the database. | POST /api/v1/rooms/{id}/book/ | 2.1.2, 11.3 |
| 2.2.2 | Rental fee & agreement (WP) | Renter accepts rules; fee paid by link-out to the ISU Student Organization Marketplace. | Confirmed only after agreement and payment reference. | rooms/fees.py | 12.10 |
| 2.2.3 | Booking tiers, windows, and limits (WP) | Each room is “Books instantly” (meeting rooms) or “Needs review” with the approving role named (halls and outdoor spaces). Meeting rooms open 30 days ahead with a 3-hour daily limit per member; review spaces can be requested up to 90 days ahead. | The tier shows on room cards and in the booking summary; bookings outside the window or over the limit are rejected. | rooms/rules.py | 2.2.1, 12.9 |
| 2.3 | Room Add-ons | Optional extras attached to a booking. | Add-ons appear on the booking and calendar. | rooms/addons.py | 2.2 |
| 2.3.1 | Equipment add-on (WP) | Tables, chairs, AV, tents from inventory; quantities reserved per booking. | Reserved quantity never exceeds stock. | equipment app | 2.2.1, 12.11 |
| 2.3.2 | Catering vendor add-on (WP) | Choose an approved third-party caterer; request is handed to the vendor; renter pays the vendor directly. | Only approved vendors selectable; vendor confirmation recorded. | vendors app | 2.2.1 |
| 2.3.3 | Food safety & vendor approval (WP) | Vendor list maintained with ISU food-safety requirements; allergen info shown. | Unapproved vendors hidden. | vendors/approval.py | 1.1.2 |
| 3 | Classes | Spanish, arts and crafts, and painting classes taught by volunteers. | People can find, enroll in, and attend classes. | classes app, features/classes | 7, 11 |
| 3.1 | Class Catalog | Public list of classes. | Every active class shows schedule, fee, seats. | GET /api/v1/classes/ | 11.2 |
| 3.1.1 | Class listings (WP) | Subject, level, age group, schedule, location, instructor, fee or free. | All fields display. | classes/models.py | 12.7 |
| 3.1.2 | Search & filters (WP, redundant) | Redundant for resources: effort is counted in 11.2 List and 11.4 Search. Uses shared Search and List. | Filters combine correctly. | reuses 11.2, 11.4 | 11.2, 11.4 |
| 3.2 | Enrollment | Enroll, waitlist, fees. | No overbooking. | classes/enrollment.py | 3.1 |
| 3.2.1 | Enroll & waitlist (WP) | Enroll up to capacity; automatic waitlist promotion. | Waitlist promotes in order. | POST /api/v1/classes/{id}/enroll/ | 11.3 |
| 3.2.2 | Class fees (WP) | Paid classes link out to the Marketplace; seat held until payment reference recorded. | Unpaid holds expire. | classes/fees.py | 12.10 |
| 3.3 | Sessions & Attendance | Sessions on the shared Calendar; attendance. | Attendance per session. | classes/sessions.py | 3.2 |
| 3.3.1 | Session schedule & changes (WP) | Sessions appear on student calendars; changes trigger notifications. | Every change notifies enrolled students. | reuses 11.1, 11.5 | 11.1, 11.5 |
| 3.3.2 | Attendance (WP, redundant) | Redundant for resources: effort is counted in 1.3.2 Registration & check-in. Instructor marks attendance or students check in by QR. | Totals match check-ins. | reuses 1.3.2 | 1.3.2 |
| 3.4 | Instructors | Volunteer instructors. | Every class has a cleared instructor. | classes app | 7 |
| 3.4.1 | Instructor assignment (WP) | Assign volunteers with instructor clearance. | Uncleared volunteers cannot be assigned. | classes/instructors.py | 7.2.2 |
| 3.4.2 | Materials & announcements (WP) | Visible to enrolled students only. | Access restricted. | features/classes/ClassPage | 12.8 |
| 4 | Transportation | Free rides given by volunteer drivers in their own vehicles — to classes, appointments, errands, and events. Not a fixed bus route. | Riders request rides; every ride is matched to a cleared volunteer driver. | rides app, features/transportation | 7, 11 |
| 4.1 | Ride Requests | Riders ask for a ride. | Tracked from request to drop-off. | rides/requests.py | 11.3 |
| 4.1.1 | Ride request form (WP) | Pickup, drop-off, date and time, return trip, mobility needs (e.g., wheelchair-friendly vehicle), companion; can be requested for someone else. | Required fields validated; needs visible to drivers. | reuses 11.3 | 11.3 |
| 4.1.2 | Ride tracking & notices (WP) | Status (Requested, Matched, On the way, Completed, Cancelled) with notifications to rider and driver. | Rider notified at each change. | reuses 11.5 | 11.5 |
| 4.2 | Volunteer Drivers | Neighbors who sign up to drive. | Only cleared drivers can take rides. | rides/drivers.py | 7.2 |
| 4.2.1 | Driver eligibility (WP) | Valid license, insurance, background check, and vehicle details (seats, wheelchair-friendly). | Expired clearances block new rides. | rides/drivers.py | 7.2.2 |
| 4.2.2 | Driver availability & ride offers (WP) | Drivers post available hours on the shared Calendar and can claim open ride requests that fit. | Claimed rides appear on the driver’s calendar. | reuses 11.1 | 11.1, 4.2.1 |
| 4.3 | Matching | Pair rides with drivers. | Every accepted ride has one driver. | rides/matching.py | 4.1, 4.2 |
| 4.3.1 | Ride matching (WP) | Suggest drivers by time, area, and vehicle needs; the Transportation Coordinator can assign or reassign. | Unmatched rides flagged 24 hours ahead. | features/transportation/Matching | 4.2.2 |
| 4.3.2 | Conflict-free driver schedules (WP) | A driver cannot be booked for overlapping rides (exclusion constraint). | Double-booking rejected by the database. | rides/schedule.py | 4.3.1, 12.11 |
| 4.4 | Trip Records | Trip log and driver hours. | Every ride closed with outcome. | rides/trips.py | 4.3 |
| 4.4.1 | Trip log (WP) | Pickup and drop-off times, no-shows, notes. | Feeds the Transportation dashboard. | rides/trips.py | 4.3.2 |
| 4.4.2 | Driver hours (WP) | Completed rides add volunteer hours for the driver. | Hours appear after verification. | rides/trips.py | 7.3.1 |
| 4.5 | Organizer Shuttles | An event host or class organizer can choose to offer a free shuttle. On the site, “shuttle” means only this organizer-run option; everyday rides are Transportation. | Shuttle seats are offered only where the organizer turned the option on. | rides/shuttles.py | 1.1, 3.1 |
| 4.5.1 | Event and class shuttle option (WP) | “Offer a free shuttle” in the event builder; events with one show “Shuttle available”, and attendees reserve a seat while registering. Seats are driven by cleared volunteer drivers. | Reserved seats never exceed shuttle capacity; events without the option show no seat offer. | features/events/Builder, rides/shuttles.py | 4.3, 10.3 |
| 5 | Home Care | General help at home for older adults, people with disabilities, and anyone else who needs it — yard work like raking leaves, light chores, errands, and friendly visits — delivered mostly by volunteers. | Home help is requested, matched, completed, and logged safely. | homecare app, features/homecare | 7, 11 |
| 5.1 | Home Help Requests | Request and review. | Every request reviewed by the Home Care Coordinator. | homecare/requests.py | 11.3 |
| 5.1.1 | Request form (WP) | Task type (yard work, chores, errands, visits), address, preferred dates, access notes; can be submitted for someone else. | Consent captured; required fields validated. | reuses 11.3 | 11.3 |
| 5.1.2 | Review & scheduling (WP) | Coordinator accepts, schedules, or refers out; one-off jobs or recurring help. | Decision recorded with reason. | homecare/review.py | 5.1.1 |
| 5.2 | Volunteer Matching | Match tasks to volunteers. | Only cleared volunteers matched for in-home tasks. | homecare/matching.py | 7.2 |
| 5.2.1 | Task matching & group jobs (WP) | Match by skill and availability; group jobs such as a leaf-raking day staffed by an ISU org (e.g., the Asian Student Union). | Group sign-ups fill the job without overbooking. | homecare/jobs.py | 7.1.2, 12.11 |
| 5.2.2 | In-home clearance (WP) | Tasks inside a home require a background check; outdoor yard work requires orientation only. | Clearance rules enforced server-side. | homecare/rules.py | 7.2.2 |
| 5.3 | Job Management | Deliver and record jobs. | Every job closed as done or missed. | homecare/jobs.py | 5.2 |
| 5.3.1 | Check-in/out & notes (WP) | Volunteer checks in and out; short job notes. | Notes visible to the coordinator and requester only. | features/homecare/Job | 5.2.1 |
| 5.3.2 | Missed-job alerts (WP) | Alert the coordinator when a job is not checked in. | Alert within 15 minutes of start. | homecare/tasks.py | 11.5 |
| 5.4 | Privacy & Safety | Protect requester information. | Access limited and audited. | homecare/permissions.py | 12.2 |
| 5.4.1 | Restricted requester details (WP) | Addresses and access notes visible only to the coordinator, assigned volunteers, and Program Director. | Every view audited. | homecare/permissions.py | 12.2, 12.3 |
| 5.4.2 | Incident reporting (WP) | Report safety concerns; escalate to Program Director. | Acknowledged within one business day. | homecare/incidents.py | 12.3 |
| 6 | Donations and Giving (supporting) | Separate from the core services: gifts from known and anonymous donors, in-kind donations, and sponsorships, processed through the ISU Foundation (Appendix D). | Giving links out correctly; gifts recorded and acknowledged. | donations app, features/donate | 12 |
| 6.1 | Giving | Online giving by link-out. | Donate page always reaches the Foundation page. | features/donate | 12.10 |
| 6.1.1 | Donate page (WP) | Links to the ISU Foundation designation (tax-deductible; Foundation issues receipts). | Link opens the correct designation. | features/donate/DonatePage | 12.10 |
| 6.1.2 | FundISU campaigns (WP) | Project campaigns linked to FundISU with progress. | Goal and progress shown. | donations/campaigns.py | 6.1.1 |
| 6.2 | In-Kind Donations | Goods offered. | Every offer accepted or declined with a reason. | donations/inkind.py | 11.3 |
| 6.2.1 | In-kind offer form (WP) | Items, photos, pickup details. | Finance Manager reviews each offer. | reuses 11.3 | 11.3, 12.8 |
| 6.2.2 | Inventory hand-off (WP) | Accepted equipment goes to the room equipment inventory. | Item appears in inventory. | donations/inkind.py | 2.3.1 |
| 6.3 | Sponsorships | Corporate sponsorships via the ISU Foundation. | No solicitation before Foundation approval. | donations/sponsors.py | 12.10 |
| 6.3.1 | Sponsorship tracking (WP) | Record requests and Foundation corporate office decisions. | “Solicited” blocked until approved. | donations/sponsors.py | 12.10 |
| 6.3.2 | Sponsor recognition (WP) | Logos on events and pages with permission. | Only approved sponsors shown. | features/donate/Sponsors | 6.3.1 |
| 6.4 | Gift Records & Thanks | Records reconciled with Foundation reports. | Monthly totals reconcile. | donations/gifts.py | 12.3 |
| 6.4.1 | Gift records (WP) | Import or enter gifts from Foundation/Workday reports; anonymous gifts without identity. | Totals match reports. | donations/gifts.py | 12.10 |
| 6.4.2 | Recognition & thanks (WP) | Opt-in donor wall and thank-you notifications. | Anonymous donors never displayed. | reuses 11.5 | 6.4.1, 11.5 |
| 7 | Volunteering (supporting) | The volunteer workforce behind Home Care, Classes, Transportation, and Events — not a standalone service. | Volunteers sign up, get cleared, serve, and see verified hours. | volunteers app | 11, 12 |
| 7.1 | Opportunities | Shifts and jobs from every service. | Shifts show requirements and open spots. | GET /api/v1/opportunities/ | 11.2 |
| 7.1.1 | Opportunity board (WP) | Instructor, driver, home-help, event crew shifts in List and Calendar views. | Filters by service and date. | reuses 11.1, 11.2 | 11.1, 11.2 |
| 7.1.2 | Individual & group sign-up (WP) | Org officers sign up groups (e.g., leaf-raking day). | Spots never exceed the limit. | POST /api/v1/shifts/{id}/signup/ | 7.1.1, 8.3 |
| 7.2 | Profiles & Clearances | Skills, availability, clearances. | No volunteer serves without required clearances. | volunteers/clearances.py | 12.1 |
| 7.2.1 | Skills & availability (WP) | Skills (e.g., Spanish, yard work), weekly availability. | Editable by the volunteer only. | features/volunteer/Profile | 12.1 |
| 7.2.2 | Clearance verification (WP) | Volunteer Coordinator verifies training, background check, driver verification; expiry tracked. | Expiring clearances flagged 30 days ahead. | volunteers/clearances.py | 12.8 |
| 7.3 | Hours | Logged and verified hours. | Only verified hours count. | volunteers/hours.py | 7.1 |
| 7.3.1 | Hours logging (WP) | From shift, trip, and job check-in/out. | Edits audited. | volunteers/hours.py | 7.1.2 |
| 7.3.2 | Hours verification (WP) | Coordinator verifies; org adviser co-verifies org hours. | Unverified hours excluded from scorecards. | features/volunteer/HoursReview | 7.3.1, 8.3 |
| 7.4 | Service Transcript (WP) | Downloadable verified hours. | PDF matches verified hours. | features/volunteer/Transcript | 7.3.2 |
| 7.5 | Community Needs Board (WP) | Neighbors and partners post needs and projects (for example, leaf raking for a senior or a ramp build); volunteers browse, sign up alone or as a group, and see their own record (My volunteering) and the community’s (Community impact). | Every posted need is reviewed before it is listed; sign-ups never exceed the spots. | features/volunteer/Needs | 7.1, 11.3 |
| 8 | Organizations & Partners (supporting) | ISU student orgs (examples: Asian Student Union, Japanese Association, Engineers Without Borders), campus centers (examples: Pappajohn Center for Entrepreneurship, Student Innovation Center), and community partners that volunteer, co-host, and post events. | Org roles and recognition follow ISU rules. | orgs app | 12.1, 12.2 |
| 8.1 | Organization Directory & Pages | Public directory and a page for each organization. | Only Active orgs listed. | features/orgs | 11.2 |
| 8.1.1 | Organizations directory (WP) | Search plus filters (student orgs, campus centers, volunteer partners); cards with type badge, one-line summary, and next event. | Filters combine; every card opens its org page. | features/orgs/Directory | 11.2, 11.4 |
| 8.1.2 | Organization pages (WP) | Upcoming events, volunteer roles, news and photos, about, dues or fees by Marketplace link-out, and related orgs. | Shows only the org’s published events and open roles. | features/orgs/OrgPage | 1.3.1, 7.1 |
| 8.1.3 | Organization contact and member view (WP) | Each organization page has a Contact tab (club email, meetings, office hours, social accounts, officers and adviser with role inboxes, and a Get in touch button) and, for signed-in members, a private “Your membership” card (role, dues, hours with the organization, next shift, own events, and links to the dashboard and admin portal). | Personal phone numbers and addresses are never shown; the membership card is visible only to that member. | features/orgs/OrgPage | 8.1.2, 8.5, 1.1.5 |
| 8.1.4 | Share and embed (WP) | Organization admins generate an embeddable upcoming-events widget (which events, how many, theme, Register buttons, live preview), copy the organization’s calendar feed (.ics), and copy link buttons that open the real Register and Get in touch pages here. | Widgets show only public events and no personal information; every form opens on this site. | features/orgadmin/Embed, embed app | 8.1.2, 11.1.4 |
| 8.2 | Recognition & Renewal (WP) | ISU tier and renewal checklist (5+ members, President, Treasurer, eligible adviser). | Inactive orgs cannot host public events or enter awards. | orgs/recognition.py | 8.3 |
| 8.3 | Roster & Roles (WP) | Officers and adviser, org-scoped and time-bound. | One President and one Treasurer at a time. | orgs/roles.py | 12.2 |
| 8.4 | Service Commitments (WP) | An org adopts a recurring service — e.g., the Asian Student Union runs a monthly leaf-raking day; the Japanese Association teaches a Japanese language and culture class. | Commitment shifts appear on the board. | orgs/commitments.py | 7.1 |
| 8.5 | Dues Tracking (WP) | Each member’s dues status per term: Paid, Unpaid, Waived, or Pending. Online payments on the ISU Student Organization Marketplace are recorded automatically from the order reference; card payments on the organization’s Clover Flex terminal and cash are recorded by the treasurer with the receipt number, amount, and the date and time paid. Reminders, CSV export, and a member-facing status line with a Marketplace link. | Members see only their own status; waiver reasons are visible only to the treasurer and president; no card data is stored; dues never limit volunteering or public events. | orgs/dues.py, features/orgadmin/Dues | 8.3, 12.10, 12.3 |
| 9 | Reporting, Impact & Awards (supporting) | Dashboards, impact, finances, and partner awards. | Numbers reconcile with source records. | analytics, awards apps | 1–8 |
| 9.1 | Service Dashboards (WP) | Per-core-service metrics. | Coordinators see their service; Director sees all. | features/stats | 1–5 |
| 9.2 | Volunteer & Org Impact (WP) | Verified hours and people served. | Matches verified hours. | analytics/impact.py | 7.3.2 |
| 9.3 | Financial Summary (WP) | Fees and gifts by reference. | Totals match references. | analytics/finance.py | 6.4.1, 12.10 |
| 9.4 | Exports (WP) | Role-filtered CSV/PDF; audited. | Only permitted fields. | exports app | 12.2, 12.3 |
| 9.5 | Scorecards & Awards | Community Impact Award and other categories. | A cycle runs end to end. | awards app | 9.2 |
| 9.5.1 | Scorecards (WP) | Frozen at the cycle deadline. | Frozen scorecards do not change. | awards/scorecard.py | 9.2 |
| 9.5.2 | Nominations & judging (WP) | Anyone with an account nominates an organization for a judged category (Best Event, Best Partnership) by the deadline; the organization’s adviser verifies within 5 business days; the committee judges with recusal; the nominator sees the status. | Recused judges cannot see the nomination. | awards/judging.py | 9.5.1, 8.3 |
| 9.5.3 | Results & badges (WP) | Winners published; award badges on organization pages and directory cards, an awards section on each winning organization’s page, and a spotlight band on Home. | Badges link to the award. | features/awards | 9.5.2 |
| 9.5.4 | Organization spotlight page (WP) | Each semester: the organization of the semester, category winners (Best Event, Most Volunteer Hours, Most Neighbors Helped, Most Rides Given, Best Partnership, Rising Star) with runners-up, and a leaderboard that can rank by overall score, hours per member, or total hours, so small organizations can compete. | Every number traces to verified hours or recorded check-ins; rankings match the frozen scorecards. | features/awards/Spotlight | 9.5.1, 9.2 |
| 9.6 | Staff Check-in & Attendance | Admin screens for checking people in and reviewing attendance for events, class sessions, volunteer shifts, rides, and home-care jobs. | Every occurrence has a check-in page and an attendance record. | features/staff/attendance | 1.3.2, 10.8 |
| 9.6.1 | Check-in pages (WP) | Staff console and kiosk per occurrence: look up by ISU card, NetID, QR, or name; walk-ins and guests; live headcount against capacity. | Check-in confirmed in under 1 second; duplicates blocked. | features/staff/CheckIn | 1.3.2, 11.2 |
| 9.6.2 | Attendance pages (WP) | Per-occurrence attendance lists (present, late, no-show), corrections with a reason, no-show follow-up, CSV/PDF export. | Corrections audited; totals match check-ins. | features/staff/Attendance | 9.6.1, 12.3 |
| 9.7 | Periodic Stats Reports | Weekly, monthly, and yearly reports per core service and organization-wide. | Report numbers match source records. | analytics/reports.py, features/staff/Reports | 9.1, 9.6 |
| 9.7.1 | Week / month / year report views (WP) | Attendance, bookings, rides, home-care jobs, enrollments, volunteer hours, fees and gifts; switch period, compare with the previous period, filter by service, org, or role. | Period totals reconcile with daily records. | features/staff/Reports | 9.6.2, 11.2 |
| 9.7.2 | Scheduled report delivery (WP) | Weekly, monthly, and yearly PDF/CSV reports emailed to the Program Director and coordinators; role-filtered. | Reports arrive on schedule with only permitted data. | analytics/tasks.py | 9.7.1, 11.5, 12.5 |
| 9.8 | Event Reports (WP) | A report created automatically when an event ends: registrations against check-ins, attendance by station and hour, volunteers and hours, rides, and feedback; shared with the host organization as a PDF. | The report appears within one hour of the event’s end, and its totals match the check-in records. | analytics/event_reports.py | 1.3.4, 9.6 |
| 10 | Composite / Package Services | Packages combine core services in one request; every core service has at least one package. Each package card names the services it combines, and the package is also offered inside each service’s own flow. Plus cross-service hubs. | Each package and hub passes an end-to-end test. | packages app, features/packages | 1–5, 11 |
| 10.1 | Class + Transportation (WP) | Enroll in a class that offers transportation and request a volunteer ride to every session. | One request creates a linked enrollment and ride(s). | packages/class_transportation.py | 3.2, 4.1, 4.2 |
| 10.2 | Room + Catering (third-party vendor) (WP) | Book a room, then choose an approved outside caterer for that booking. | Booking and vendor request linked; vendor paid directly. | packages/room_catering.py | 2.2, 2.3.2 |
| 10.3 | Community Event + Transportation (WP) | Register for an event and reserve seats on the host’s free shuttle for yourself or guests; offered only when the organizer turns the shuttle on (4.5.1). | Registration and shuttle seats linked; seats matched to volunteer drivers. | packages/event_transportation.py | 1.3.2, 4.1 |
| 10.4 | Host an Event (WP) | Book a room, publish the event, and add outside catering in one flow; the event waits as “Pending room” until the booking is confirmed. | Booking, event, and vendor request linked; the event publishes only after confirmation. | packages/host_event.py | 1.2.2, 2.2, 2.3.2 |
| 10.5 | Errand Run (WP) | Request home help with errands and add a volunteer ride to the store or an appointment. | Home-help job and ride linked and scheduled back to back. | packages/errand_run.py | 5.1, 4.1 |
| 10.6 | Service Request Hub (WP) | Track every request and package in one place; a package shows as one item with each part’s status. | All request types visible with status. | features/requests | 1–5 |
| 10.7 | Personal Dashboard (WP) | My requests, bookings, shifts, gifts, and my calendar; a volunteer hours tracker (semester goal, verified and pending hours, hours by service, recent entries, log hours, service transcript); my organizations with role, hours, and dues status; and, for organization admins, an Admin tools strip that opens the admin portal, the event builder, and admin notifications. | Each role sees the right widgets. | features/home/Dashboard | 10.6, 11.1 |
| 10.8 | Staff Portal & Role-based Views (WP) | Role switcher; coordinator, Finance, Director, Student Engagement, Org Officer, Adviser, and System Admin views, each with a role-filtered calendar, check-in and attendance pages (9.6), and period reports (9.7). | Each view shows only permitted data (Appendix B). | features/staff | 12.2, 11.1 |
| 10.9 | Organization Admin Portal (WP) | For an organization’s top admins (president and officers) and staff: dashboard, events, profile, preferences, org page editor, calendar, and organization analytics. The sidebar groups pages in dropdown categories and lets each admin pin favorites. The 7-step event builder (basics; when and where; registration; check-in stations; volunteers and shuttle; risk and approval; review) is shared by staff and org officers. | Each admin sees only their organization; pinned favorites persist; the builder saves drafts. | features/orgadmin | 8.3, 10.8, 1.1.1 |
| 11 | Common Utilities (COTS) | Reusable commercial off-the-shelf style components used by every service. | Every service uses these instead of custom copies. | features/shared | 12 |
| 11.1 | Calendar | Central calendar — the platform’s main way to see what is happening. | One calendar engine for all services and roles. | features/shared/calendar | 12.11 |
| 11.1.1 | Month view (WP) | Month grid with color-coded service chips, legend, today marker, and service filters. | Every booking, class, ride, job, and event appears on the right day. | CalendarMonth | 12.11 |
| 11.1.2 | Week, day, and list breakdown (WP) | Month breaks down into week, day, and list views with the same filters. | Switching views keeps the date and filters. | ViewToggle | 11.1.1 |
| 11.1.3 | Personal and role-filtered calendars (WP) | Public community calendar, personal calendar, and role calendars that show only what the role may see. | Private bookings show as “Reserved”; restricted items hidden. | calendar/permissions.py | 11.1.2, 12.2 |
| 11.1.4 | iCal feeds (WP) | Personal and per-service subscriptions. | Feeds import into Outlook and Google Calendar. | GET /api/v1/calendar.ics | 11.1.3 |
| 11.1.5 | Date and time picker (WP) | Calendar toolbar with Today, previous and next, a date-range field, a time-range field, and Day, Week, and Month; both fields open a picker with a mini month, quick time ranges (morning, afternoon, evening, all day), and From and To times. | Applying a range updates the calendar without losing filters; keyboard accessible. | calendar/DateTimePicker | 11.1.2 |
| 11.2 | List (WP) | Sortable, filterable, paginated lists and tables. | Keyboard accessible; filters reflected in the URL. | features/shared/list | 12.4 |
| 11.3 | Form (WP) | Accessible form framework with validation, saved drafts, and multi-step package forms. | WCAG-labelled fields; errors announced. | features/shared/form | 12.4 |
| 11.4 | Search (WP) | Site-wide keyword and semantic (pgvector) search across rooms, classes, rides, help, and events. | Relevant results for test queries. | search app | 12.7 |
| 11.5 | Notifications (WP) | Email and in-app notifications and reminders for every request and status change. | Recipients match role rules; jobs retry on failure. | notifications app, Celery | 12.5 |
| 11.6 | Site Navigation | Header and in-page navigation shared by every page. | Every service page is reachable within two clicks from the header. | features/shared/nav | 12.6 |
| 11.6.1 | Services menu and Get Involved menu (WP) | Utility row: My Dashboard, Give, Info For, Sign Ons, and search. Menu bar: Services (the five core services with their main tasks and the packages), Organizations, Calendar, and Get Involved. | Menus open by click and keyboard and are announced to screen readers; the header has no more than 9 options. | features/shared/nav/Header | 12.6 |
| 11.6.2 | Service tabs and page tabs (WP) | Service pages show a tab row to switch between services and a page tab row for that service’s sections; breadcrumbs start “Home / Services”. Step-by-step flows hide both rows. | The active tab is marked by color and an underline or fill, not color alone. | features/shared/nav/Tabs | 11.6.1 |
| 12 | Platform Services | Infrastructure behind the utilities and services. | All services use these consistently. | — | — |
| 12.1 | Identity & Accounts (WP) | ISU SSO for NetID users; email-verified community accounts. | No ISU passwords stored. | accounts app | — |
| 12.2 | Permission Engine (WP) | Role-, org-, and service-scoped access. Appendix A–B. | Tests cover every permission-matrix cell. | accounts/permissions.py | 12.1 |
| 12.3 | Audit Logging (WP) | Append-only log of sensitive actions. | Every sensitive action logged. | audit app | 12.2 |
| 12.4 | REST API & OpenAPI (WP) | Versioned /api/v1 with OpenAPI 3 schema. | Contract tests pass. | DRF, drf-spectacular | 12.2 |
| 12.5 | Background Jobs (WP) | Scheduled and async jobs. | Jobs retry on failure. | Celery + Redis 7 | 12.4 |
| 12.6 | App Shell & Design System (WP) | Next.js App Router, Zustand, MUI with ISU brand tokens; WCAG 2.1 AA. | Accessibility audit passes. | Next.js 15 + MUI v6 | — |
| 12.7 | Data Layer (WP) | PostgreSQL 17 with pgvector and btree_gist. | Migrations run cleanly. | Django ORM | — |
| 12.8 | File Storage (WP) | Photos, documents, clearances; restricted access. | Restricted files served only to permitted roles. | django-storages | 12.7 |
| 12.9 | System Settings (WP) | Fees, hold periods, lead times, vendor list, privacy thresholds. | Editable by authorized roles only. | settings app | 12.7 |
| 12.10 | Payment Link-out (WP) | Fees link out to the ISU Student Organization Marketplace; donations to the ISU Foundation; references recorded; no card data. | Every paid item has a reference. | payments app | 12.7 |
| 12.11 | Scheduling & Resource Booking Engine (WP) | Conflict-free booking of rooms, vehicles, drivers, volunteers, and equipment (btree_gist exclusion constraints); feeds the Calendar. | No resource can be double-booked. | scheduling app | 12.7 |
| 13 | Data Migration (Legacy Makerspace Tracker) | Import historical events data. | Migrated data reconciles. | migration tooling | 12.7 |
| 13.1 | Data mapping (WP) | Map legacy tables; makerspace-staff roles not migrated. | Mapping approved. | mapping spec | 12.7 |
| 13.2 | ETL scripts (WP) | Idempotent management commands. | Re-runs create no duplicates. | manage.py import_legacy_* | 13.1 |
| 13.3 | Validation & reconciliation (WP) | Counts and attendance compared. | Counts match. | reconciliation report | 13.2 |
| 13.4 | Cutover & archive (WP) | Final import; legacy read-only. | History present. | cutover checklist | 13.3, 16.7 |
| 14 | Project Management (Planning & Managing the Work) | Planning and managing artifacts mapped to the SE 3290 deliverables. | All PM artifacts approved. | — | — |
| 14.1 | Initiation | Charter, stakeholders, personas. | Charter approved. | charter | — |
| 14.1.1 | Project charter & stakeholders (WP) | Objectives, sponsor, roles, milestones. | Charter signed off. | charter | — |
| 14.1.2 | Personas & role definitions (WP) | Personas and Appendix A. | Each role mapped to permissions. | Appendix A | 14.1.1 |
| 14.2 | Software Requirements Specification | Wants → Needs; list of services. | Every service traced to requirements. | SRS | 14.1 |
| 14.2.1 | Customer Wants (WP) | Project description and customer notes. | Wants agreed. | SRS: Wants | 14.1.2 |
| 14.2.2 | Detailed requirements (Needs) (WP) | Functional and non-functional requirements, packages, utilities. | Requirements testable and traceable. | SRS: Needs | 14.2.1 |
| 14.3 | Design Document | User-facing design. | Consistent with the SRS. | design document | 14.2 |
| 14.3.1 | High-level wireframe (WP) | Main screens and connections. | All prototype screens included. | Figma | 14.2.2 |
| 14.3.2 | Detailed screen list (WP) | Contents of each screen. | Every screen in 15.1 described. | screen list | 14.3.1 |
| 14.3.3 | Use-case diagram (WP) | Roles and main use cases. | All roles represented. | UML diagram | 14.1.2 |
| 14.3.4 | Use cases (Cockburn format) (WP) | Main and alternate scenario per use case. | Covers each core service and package. | use-case document | 14.3.3 |
| 14.4 | Project Management Plan | Scope, WBS, schedule, budget, risk. | PM plan approved. | PM plan | 14.2 |
| 14.4.1 | Scope statement & baseline (WP) | This document. | Baseline approved. | this document | 14.2 |
| 14.4.2 | WBS & activity list (WP) | Work packages into activities. | Each work package has activities. | activity list | 14.4.1 |
| 14.4.3 | Schedule & budget (WP) | For the complete system, not only the prototype. | Estimates cover WBS 1–16. | Gantt, budget | 14.4.2 |
| 14.4.4 | Risk breakdown structure & matrix (WP) | Risks with responses. | Top risks have owners. | RBS, risk matrix | 14.4.1 |
| 14.5 | Monitoring & Change Control (WP) | Status, backlog, change requests. | Changes approved before work. | change log | 14.4 |
| 14.6 | Stakeholder Coordination (WP) | Student Engagement, ISU Foundation, Marketplace/COA, catering vendors. | Rules signed off. | meeting notes | 14.2 |
| 14.7 | Project Closure (WP) | Final presentation, report, lessons learned. | Deliverables accepted. | final report | 15, 16 |
| 15 | Working Prototype | Interactive user-facing mockup in Figma, as Prototype I (submitted) and Prototype II (revised), plus HTML source and screenshots. | All user-side screens navigable; submitted. | Figma prototype | 14.3 |
| 15.1 | Prototype Screens | Screens from the design screen list. | Every listed screen present. | Figma frames | 14.3.2 |
| 15.1.1 | Home, services, and login (WP) | Home with search, 5 cores, 5 packages, month calendar, and Give band; services list; login. | Matches wireframe. | Figma | 14.3.1 |
| 15.1.2 | Core service screens (WP) | Community Events, Rooms, Classes, Transportation, and Home Care, each with a request form and a Packages section; a separate Give (Donations) page. | All 5 request flows clickable. | Figma | 14.3.1 |
| 15.1.3 | Packages and calendar screens (WP) | Package flows and month/week/day/list calendar. | Each package flow clickable. | Figma | 14.3.1 |
| 15.1.4 | Dashboard and role views (WP) | Personal dashboard and role-based views, including staff check-in, multi-station kiosk check-in and per-station stats, attendance, and weekly/monthly/yearly report screens (supporting). | Role switcher works. | Figma | 14.3.1 |
| 15.1.5 | Organization screens (WP) | Organizations directory and org pages: Asian Student Union, Japanese Association, Engineers Without Borders, Pappajohn Center for Entrepreneurship, Student Innovation Center. | Every directory card opens its org page. | Figma | 14.3.1 |
| 15.1.6 | Step-by-step core service flows (WP) | Prototype II: four linked steps for each core service, with a step indicator, Back and Next, and a summary panel – event registration (40a–40d), room booking (41a–41d), class enrollment (42a–42d), ride request (43a–43d), and home help request (44a–44d). | Every request button on a core page opens its flow; each flow ends on the dashboard and calendar. | Figma (Prototype II) | 15.1.2, 11.3 |
| 15.1.7 | Service states and utility screens (WP) | Search results (45), notifications (46), ride not matched in a package (40e), room agreement and fee (41e), booking confirmed and pending event published (41f), room declined (41g), and class waitlist (42e). | Each screen traces to its SRS requirement (FR-11.7, FR-11.8, FR-10.7, FR-2.4, FR-1.5, FR-1.6, FR-3.3). | Figma (Prototype II) | 15.1.6 |
| 15.1.8 | Navigation, packages, and transportation updates (WP) | Prototype II, November 13, 2026: Services menu, service tabs, and page tabs; package cards that show the combined services, the outcome, the benefit, numbered steps, and a specific action; in-flow package offers (40a, 41c, 42b); grouped package status on review (40c) and the dashboard (12); “How packages work” on Services; event proposal screens (64–64c); calendar search (03e) and filters; room booking tiers (41a); the Transportation rename with organizer shuttles (55e, 06e). | Every new screen and link works; Prototype I is unchanged. | Figma (Prototype II) | 15.1.6, 15.4 |
| 15.1.9 | Organization admin and event-day screens (WP) | Prototype II: admin dashboard, events, profile, preferences, and org page editor (50–54); event builder and event detail (55a–55h); admin calendar with filters (56, 56b); check-in desk, attendance, and live analytics (57a–57c); event report (58); organization analytics (59); public kiosk, checked in, staff PIN, and setup (32–32d). | Every admin screen has the admin header, sidebar, and footer; the kiosk shows no counts without the PIN. | Figma (Prototype II) | 15.1.4 |
| 15.1.10 | Community needs and simplified home screens (WP) | Prototype II: Community needs board, need detail, and signed up (60–60c); My volunteering (61); Community impact (62); post a need or project (63); and a simplified Home with less information (01 Home – Simplified). Older staff-role screens were removed from Prototype II. | Every community-needs screen is reachable from Get Involved. | Figma (Prototype II) | 15.1.1 |
| 15.1.11 | Spotlight, nomination, and admin notification screens (WP) | Prototype II: Organization Spotlight (65), Nominate an Organization (65b), Nomination Received (65c), award badges on organization pages (27–31) and the Organizations directory (13), the awards section on the Asian Student Union page (27), the spotlight band on Home and Home – Simplified, and the organization admin notifications screen (50b) opened from the admin bell and sidebar. | Every new screen is reachable and every badge links to the spotlight. | Figma (Prototype II) | 15.1.9, 15.1.10 |
| 15.1.12 | Dashboard, dues, and collaborator screens (WP) | Prototype II: the redesigned dashboard (12) with the admin tools strip, volunteer hours tracker, organizations with dues, and calendar toolbar; the date and time picker overlay; Org Admin – Dues (50c); the Record a dues payment overlay; Hosts and collaborators in event builder step 1 (55a); separate Setup, Promotion, and Special notes in step 2 (55b) and on the community proposal form (64b); Hosts and team on the event detail (55h); and the co-host invitation in admin notifications (50b). | Every new control and link works; no card data appears on any screen. | Figma (Prototype II) | 15.1.4, 15.1.9 |
| 15.1.13 | Request, contact, membership, and embed screens (WP) | Prototype II: Get in Touch About an Event (66) and Request Sent (66b) with entry points on the Post an event chooser (64), event pages (40a), the Events page, Home, the Organizations directory, and the Get Involved menu; Org Admin – Requests (50d); the Asian Student Union Contact tab (27c) and “Your membership” card (27); Org Admin – Share and embed (50e); and the cleaned-up list of 36 prototype flows. | Every new screen is reachable from its entry points; contact details appear only on admin screens. | Figma (Prototype II) | 15.1.11, 15.1.12 |
| 15.2 | Validation & iteration (WP) | Review and refine. | Feedback addressed. | review notes | 15.1 |
| 15.3 | Submission package (WP) | HTML source and screenshots. | Submitted on time. | source, screenshots | 15.2 |
| 15.4 | Prototype II design system and accessibility pass (WP) | 60-30-10 color distribution: neutral backgrounds, cardinal and burgundy brand areas, and ISU browns for giving and staff areas; ISU secondary colors only on the calendar; cardinal buttons with white text; contrast audit of every text layer. | No text below WCAG 2.1 AA contrast; Prototype I unchanged. | Figma (Prototype II) | 15.2 |
| 16 | System Build, Testing & Deployment | Building and deploying the complete system. | System deployed and accepted. | — | 1–13 |
| 16.1 | Frontend development (WP, redundant) | Redundant for resources: effort is counted in the user-facing work packages of WBS 1–13 and 12.6. Next.js + MUI + TypeScript features. | UI criteria met. | frontend/ | 15, 12.6 |
| 16.2 | Backend development (WP, redundant) | Redundant for resources: effort is counted in the server-side work packages of WBS 1–13. Django apps and DRF endpoints. | API criteria met. | backend/ | 12.2, 12.4 |
| 16.3 | Database provisioning (WP) | PostgreSQL 17; backups and restore tests. | Backups restore. | PostgreSQL 17 | 12.7 |
| 16.4 | Hosting & environments (WP) | Docker on Kubernetes via Helm; domain and TLS. | Production over HTTPS. | Docker, Kubernetes (Helm) | — |
| 16.5 | CI/CD pipeline (WP) | Lint, tests, builds, deploys. | Failing builds blocked. | GitLab CI | 16.1, 16.2 |
| 16.6 | Testing & QA (WP) | pytest + factory-boy, Vitest, Playwright, permission-matrix, accessibility, security, UAT. | All criteria verified. | test plan, results | 16.1–16.3 |
| 16.7 | Deployment (WP) | Release with rollback plan. | Smoke test passes. | deployment checklist | 16.4–16.6 |
| 16.8 | Documentation & training (WP) | Guides for staff, volunteers, org officers; developer docs. | Docs delivered; training held. | guides | 16.7 |

## Supporting Detail

### Appendix A: Roles

Org roles are scoped to an organization and expire at term end; coordinator roles are scoped to one service.

| Role | Scope | Who | Main responsibilities |
|---|---|---|---|
| Public Visitor | System | Anyone, not signed in | Browse services, packages, community calendar, organizations, and the Give page. |
| Member | System | ISU SSO or email-verified account | Book rooms, classes, rides, packages; request home help; own calendar. |
| Volunteer | Per role | Member with approved profile | Shifts and jobs matching clearances; sees only assigned home-help details. |
| Org Officer | Per org | ISU student org officer | Org events (with or without a room), org page, group sign-ups, roster, nominations (President). |
| Adviser | Per org | Half-time+ permanent ISU employee | Endorse risk-flagged org events; co-verify hours and nominations. |
| Service Coordinator | Per service | Staff: Rooms, Classes, Transportation, Home Care, or Volunteers | Run their service, approvals, dispatch/matching, vendor list (Rooms), verify hours, record fees. |
| Finance Manager | Organization | Staff | Payment references, gifts, sponsorships, in-kind offers, reports. |
| Program Director | Organization | Staff lead | All services; approves staff events; reports; award committee. |
| Student Engagement Staff | Campus | ISU Memorial Union Student Engagement | Authorize student-org events; org recognition; co-run awards. |
| System Administrator | System | Platform IT | SSO, settings, migration, audit log; no business approvals. |

### Appendix B: Permission Matrix

✓ allowed · Own own records · Org own org · Svc own service · Assigned only assigned jobs · — not allowed. Every signed-in role inherits Member rights.

| Permission | Pub | Mbr | Vol | Off | Adv | Coord | Fin | Dir | SE | Admin |
|---|---|---|---|---|---|---|---|---|---|---|
| Browse services, packages, community calendar | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Book / enroll / request / start a package | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| Own calendar, requests, hours, gifts | — | Own | Own | Own | Own | Own | Own | Own | Own | — |
| Volunteer sign-up | — | Apply | ✓ | Group | ✓ | ✓ | ✓ | ✓ | — | — |
| Approve, assign, dispatch, match | — | — | — | — | — | Svc | — | ✓ | — | — |
| See home-help requester details | — | — | Assigned | — | — | HomeCare | — | ✓ | — | — |
| Manage catalogs and vendor list | — | — | — | — | — | Svc | — | ✓ | — | — |
| Verify clearances / hours | — | — | — | — | Org hrs | Svc | — | ✓ | — | — |
| Create / edit events | — | — | — | Org | — | Rooms | — | ✓ | — | — |
| Authorize student-org events | — | — | — | — | — | — | — | — | ✓ | — |
| Record payment references | — | — | — | Org | — | Svc | ✓ | ✓ | — | — |
| Donations & sponsorships | — | — | — | — | — | — | ✓ | View | — | — |
| Org recognition & awards config | — | — | — | — | — | — | — | ✓ | ✓ | — |
| Role-filtered staff calendar & reports | — | — | — | Org | Org | Svc | Finance | ✓ | Orgs | — |
| Settings, SSO, migration, audit log | — | — | — | — | — | — | — | — | — | ✓ |

### Appendix C: Event Approval Workflow

An event needs no room, or it attaches a room booking and waits as “Pending room” until the booking is confirmed. Student-org events follow ISU Event Authorization; staff events are approved by the Program Director.

| Step | Status | Actor | Rule |
|---|---|---|---|
| 1 | Draft | Org officer or Rooms Coordinator | Event details plus audience & risk questionnaire; location is “No room needed” (address or link) or a room at the center (booking attached). |
| 2 | Classified | System | Student-org members-only, no flags → no authorization; student-org open to non-members → ISU authorization; staff-hosted → Program Director. |
| 3 | Adviser Review | Adviser | Student-org events with a risk flag. |
| 4 | Student Engagement / Director Review | Reviewer | ISU reference recorded; catering vendor must be approved when food is served. |
| 5 | Approved / Changes / Denied | Reviewer | Approval blocked while checklist items are open. |
| 6 | Published | System | Room-linked events publish only after the booking is confirmed; the event then appears on the community calendar, its org page, and opens registration and ride requests. |

### Appendix D: Payments & Donations

Payments are link-out only; the platform never handles card data.

| Money type | Channel | What the platform does |
|---|---|---|
| Room rental, class fees, equipment | ISU Student Organization Marketplace (link-out) | Links to the item; staff record the reference; booking confirms. |
| Catering (Room + Catering package) | Paid directly to the approved third-party vendor | Hands the request to the vendor and records the vendor’s confirmation. |
| Charitable donations | ISU Foundation (link-out; receipts from the Foundation) | Donate page links out; gifts recorded from Foundation reports. |
| Project crowdfunding | FundISU | Campaign pages link out and show progress. |
| Sponsorships | ISU Foundation (corporate office approves first) | Tracks requests; blocks solicitation until approved. |
| Free services (Transportation, Home Care, most Community Events) | None | No payment step; optional donation prompt. |
