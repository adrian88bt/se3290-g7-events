# Software Requirements Specification

**Best Community Service Platform**  
SE 3290: Software Project Management · Group 7 · Iowa State University  
Version 4.3 — November 14, 2026  
Prepared with the IEEE SRS template (IEEE Std 830-1998, ISO/IEC/IEEE 29148:2018)

## Revision History

| Version | Date | Description | Author |
|---|---|---|---|
| 3.0 | October 27, 2026 | Reorganized around five core services, common utilities, and packages. | Group 7 |
| 3.1 | October 27, 2026 | Shuttle as a volunteer-driver service; ISU club examples; staff check-in, attendance, and period reports. | Group 7 |
| 3.2 | October 28, 2026 | Community Events becomes a core service linked to Rooms by “Pending room”; Donations becomes a supporting Give service; a package for every core service; Organizations directory and org pages. | Group 7 |
| 3.3 | October 29, 2026 | Multi-station event check-in and per-station statistics (FR-1.9 to FR-1.14). | Group 7 |
| 3.4 | November 10, 2026 | Prototype II: step-by-step request flows (FR-11.6), contrast targets (NFR-8), 60-30-10 color rules (NFR-9), TBD-7. | Group 7 |
| 3.5 | November 12, 2026 | Restructured to the IEEE 830 / ISO/IEC/IEEE 29148 outline: references, product perspective, user characteristics, constraints, apportioning, external interface requirements, verification methods, and quality attributes. NFR-9 allows ISU secondary colors for status badges; adds NFR-12 Portability. | Group 7 |
| 3.6 | November 13, 2026 | Benchmarked against the Student Innovation Center’s LibCal and event request process [11]: community event proposals and review times (FR-1.15 to FR-1.19), room booking tiers, windows, and daily limits (FR-2.9, FR-2.10), featured org programs (FR-8.7), calendar search and filters (FR-11.9); FR-2.3 and FR-11.4 revised; TBD-9. | Group 7 |
| 3.7 | November 13, 2026 | Shuttle renamed Transportation; an organizer-run shuttle for an event or class (FR-4.8); package cards, in-flow package offers, and grouped package status (FR-10.10 to FR-10.12); header navigation, service tabs, and page tabs (UI-7, UI-8); public kiosk mode (FR-1.20), community needs (FR-7.5, FR-7.6), event reports and organization analytics (FR-9.8, FR-9.9), and the organization admin portal and shared event builder (FR-10.13, FR-10.14); traced to Scope Deliverables v4.9. | Group 7 |
| 4.0 | November 13, 2026 | Rebuilt on the IEEE SRS template (srs_template-ieee) required by the SRS deliverable: document conventions, intended audience, operating environment, user documentation, system features with description and priority and stimulus/response sequences, other nonfunctional requirements, business rules, glossary, analysis models, and TBD list. Requirements grouped as core, composite, common, and supporting services, with high-level estimates of the backend system and data storage. Adds analogous designs reviewed, a narrative traceability check, and the justification of every feature added as a customer Need. Home Care names older adults and people with disabilities; Rooms names funerals and community meetings. Traced to Scope Deliverables v4.9. | Group 7 |
| 4.1 | November 13, 2026 | Organization Spotlight with size-fair rankings (FR-9.10), nominations with adviser verification (FR-9.11), award badges and the Home spotlight band (FR-9.12), and the organization admin notifications screen (FR-10.15); feature 4.4.4 adds a nomination stimulus/response; Appendix B.3 updated; traced to Scope Deliverables v4.9. | Group 7 |
| 4.2 | November 14, 2026 | Dues tracking with payment source and time paid (FR-8.8 to FR-8.10, HI-4, BR-11, BR-12, TBD-10); dashboard volunteer hours tracker and organizations panel with an admin entry (FR-10.16, FR-10.17); calendar date and time picker (FR-11.10); co-host organizations and event collaborators with access levels (FR-1.21, FR-1.22); separate Setup and Promotion options and private Special notes on event requests (FR-1.17 revised, FR-1.23); feature 4.4.3 adds a dues stimulus/response; Appendix B.3 updated; traced to Scope Deliverables v4.9. | Group 7 |
| 4.3 | November 14, 2026 | Contact requests and the requests inbox (FR-1.24, FR-1.25, BR-13); organization Contact tab, member view, and share-and-embed tools (FR-8.11 to FR-8.13, TBD-11); embedded forms and a public data API moved to the backlog; features 4.1.1 and 4.4.3 add stimulus/response sequences; traced to Scope Deliverables v4.9. | Group 7 |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) describes version 1.0 of the Best Community Service Platform, the website requested in the SE 3290 project narrative [12]. It covers the whole system: the public website, the staff and organization tools behind it, and the backend system and data storage that support them. It is the agreement between Group 7 and the customer on what the system shall do, and the baseline for design, the working prototype, cost and schedule estimates (WBS 14.2 in Scope Deliverables v4.9 [3]), testing, and change control.

### 1.2 Document Conventions

- **Requirement IDs.** Functional requirements are FR-*s.n*, where *s* is the service number used in the WBS (1 Community Events … 13 Data Migration). Other requirements use UI- (user interface), HI- (hardware), SI- (software interface), CI- (communications), NFR- (nonfunctional), BR- (business rule), BE- (backend estimate), and DS- (data storage). IDs never change; removed requirements are not reused.
- **Wording.** “Shall” marks a binding requirement, “should” a desirable one, and “could” an optional one.
- **Priority.** Every requirement has its own priority: Must (High), Should (Medium), or Could (Low). Each feature in section 4 also has an overall priority; a feature’s priority does not override its individual requirements.
- **Verification.** T = test, D = demonstration, I = inspection, A = analysis.
- **Traceability.** The WBS column links each requirement to its work package in Scope Deliverables v4.9 [3]. Screen numbers such as 41a refer to Prototype II frames [4].
- **Typography.** Requirement tables use cardinal header rows; terms in “quotes” are labels that appear on screen; text marked (example) is sample content.

### 1.3 Intended Audience and Reading Suggestions

| Reader | Read first | Then |
|---|---|---|
| Customer (Best Community Service) and instructor | 1.4 Product Scope, 2.2 Product Functions, Appendix B.2 (narrative check) | Section 4 for the services they care about |
| Project manager | 1.4, 2.7 Assumptions, Appendix C (TBD list) | 4.5 and 4.6 estimates, Scope Deliverables [3] |
| Developers | 2.4 to 2.5 environment and constraints, section 3 | Section 4 by service, section 5 |
| Designers | 3.1 User Interfaces, Prototype II [4] | Stimulus/response sequences in section 4 |
| Testers | 1.2 conventions (verification codes) | Every requirement table; 5 Nonfunctional |
| ISU stakeholders (Student Engagement, Foundation, Marketplace) | 2.1 Product Perspective, 5.5 Business Rules | 4.4 Supporting Services |

Section 2 describes the product as a whole. Section 3 states the external interfaces. Section 4 states the functional requirements, grouped by service. Section 5 states the nonfunctional requirements and business rules, and section 6 the remaining requirements. The appendices hold the glossary, analysis models, and the list of open issues.

### 1.4 Product Scope

Best Community Service is a non-profit that supports the local community from its own building. It charges small fees for some services, offers others for free, relies on volunteers and on full-time and part-time paid employees, and is funded by donations from known and anonymous donors and by those fees [12]. The platform lets the community find and request every service online in under three minutes, and lets staff run the services from the same system.

**In scope.** Five core services — Community Events, Rooms (with equipment rental and catering), Classes (Spanish, arts and crafts, and painting), Transportation (rides and organizer shuttles), and Home Care (for older adults, people with disabilities, and other neighbors who need help) — five packages that combine them, shared common services, the supporting services that keep the organization running (Donations and Giving, Volunteering, Organizations, Reporting), the staff tools for paid employees, and the backend system and data storage that support them.

**Out of scope.** Medical or nursing care, payroll and HR processing, storing or processing card data, native mobile apps, in-house catering kitchen operations, the Map / Location utility (backlog, TBD-6), and embedded forms on other websites or a public data API (backlog).

### 1.5 References

| ID | Document |
|---|---|
| [1] | IEEE Std 830-1998, IEEE Recommended Practice for Software Requirements Specifications. |
| [2] | ISO/IEC/IEEE 29148:2018, Systems and software engineering – Life cycle processes – Requirements engineering. |
| [3] | Group 7, Scope Deliverables v4.9 (Scope Statement, WBS, WBS Dictionary, Appendices A–D), November 13, 2026. |
| [4] | Group 7, Best Community Service working prototype, Figma, Prototype I and Prototype II. |
| [5] | Iowa State University, Web Style and Story Guide. |
| [6] | W3C, Web Content Accessibility Guidelines (WCAG) 2.1. |
| [7] | OWASP, Application Security Verification Standard (ASVS) 4.0. |
| [8] | U.S. Department of Education, Family Educational Rights and Privacy Act (FERPA). |
| [9] | Iowa State University Student Engagement, student organization recognition and event authorization policies. |
| [10] | Makerspace Tracker (MST v1) event tap-in and event statistics pages (legacy system). |
| [11] | Group 7, How the Student Innovation Center Hosts Events (benchmark research), November 13, 2026. |
| [12] | SE 3290, Best Community Service project narrative and initiation tips (Team Project SE 3290), Fall 2026. |
| [13] | SE 3290, Deliverable: Project SRS, Fall 2026, and the IEEE SRS template (srs_template-ieee.doc). |
| [14] | Expedia, travel booking website (expedia.com), reviewed as an analogous design. |

## 2. Overall Description

### 2.1 Product Perspective

The platform is a new, self-contained web application for Best Community Service. It replaces the events data in the legacy Makerspace Tracker (migrated under FR-13.1) and works alongside existing Iowa State University systems rather than replacing them: sign-on uses ISU SSO, fees link out to the ISU Student Organization Marketplace, and donations link out to the ISU Foundation. Staff use the same application through role-based views.

| Interface | Relationship to the platform |
|---|---|
| ISU single sign-on | Authenticates NetID users; the platform stores no ISU passwords. |
| ISU Student Organization Marketplace | Collects room and class fees; the platform records payment references only. |
| ISU Foundation and FundISU | Collects donations and runs campaigns; gifts are recorded from Foundation reports. |
| Email and text messaging services | Deliver notifications and reminders. |
| Legacy Makerspace Tracker | Source of historical events data, imported once and archived. |
| Check-in kiosks | Browsers at event stations with ISU card readers or cameras for QR codes. |

#### Analogous designs reviewed

For the fine details, the team reviewed similar web applications and adopted only what serves the narrative:

| Design | What we reviewed | What we adopted |
|---|---|---|
| Expedia [14] | Bundles such as Flight + Hotel booked in one checkout; search with filters; a step-by-step checkout with a review step; a “Trips” page that keeps every booking in one place. | Packages that combine two services in one request (4.2); search and filters on every list (4.3); step-by-step request flows with a review step (UI-2); the personal dashboard where a package shows as one item with each part’s status (FR-10.12). |
| LibCal at the ISU Student Innovation Center [11] | Self-service room booking with windows and daily limits; a staff-reviewed event request form; a public events calendar with search and featured events. | Room booking tiers, windows, and limits (FR-2.9, FR-2.10); community event proposals with a stated review time (FR-1.15, FR-1.16); calendar search and featured filter (FR-11.9, FR-1.19). |
| Makerspace Tracker (MST v1) [10] | Event tap-in kiosk and event statistics. | Multi-station check-in and station statistics (FR-1.9 to FR-1.14). |

### 2.2 Product Functions

The requirements are organized into five groups. Core services are what the community comes for; composite services combine them; common services are shared by all of them; supporting services keep the organization running; the backend system and data storage support everything.

![Service groups: packages combine the core services, which share the supporting and common services, the backend system, and data storage](images/srs-service-groups.png){width=6.5in}

| # | Service | Description |
|---|---|---|
| 1 | Community Events (core) | Events from student orgs, campus centers, staff, and neighbors, with or without a room; a room-linked event waits as “Pending room” until its booking is confirmed. |
| 2 | Rooms (core) | Room and hall rental with equipment and third-party catering add-ons; a booking can be posted as a public event. |
| 3 | Classes (core) | Spanish, arts and crafts, and painting classes taught by volunteers. |
| 4 | Transportation (core) | Free rides given by volunteer drivers — to classes, appointments, errands, and events; organizers can also offer a shuttle for their event or class. |
| 5 | Home Care (core) | Volunteer help at home for older adults, people with disabilities, and other neighbors: yard work like raking leaves, chores, errands, visits. |
| 6 | Donations and Giving (supporting) | Separate Give page: ISU Foundation giving, FundISU campaigns, in-kind gifts, sponsorships. |
| 7 | Volunteering (supporting) | The volunteer workforce behind events, classes, rides, and home help. |
| 8 | Organizations & Partners (supporting) | Organizations directory and org pages for ISU student orgs (e.g., Asian Student Union, Japanese Association, Engineers Without Borders) and campus centers (e.g., Pappajohn Center for Entrepreneurship, Student Innovation Center). |
| 9 | Reporting, Impact & Awards (supporting) | Dashboards; staff check-in and attendance pages; weekly/monthly/yearly reports; impact, finances, Community Impact Award. |
| 10 | Packages (composite) | Community Event + Transportation; Host an Event; Room + Catering (third-party vendor); Class + Transportation; Errand Run; request hub; staff role views. |
| 11 | Common utilities (COTS) | Calendar (month → week/day/list), List, Form, Search, Notifications. |
| 12 | Platform services | SSO, permissions, audit, API, jobs, payment link-out, scheduling engine. |

### 2.3 User Classes and Characteristics

| User class | Description | Technical expertise |
|---|---|---|
| Community member | Finds and posts events; books rooms, classes, and rides; requests home help. ISU or community account. | Varies widely, including older adults; needs plain language and large targets. |
| Donor | Gives through the ISU Foundation, known or anonymous. | Low to moderate. |
| Volunteer | Teaches, drives neighbors, does home-help jobs, staffs events. | Moderate; often on a phone. |
| ISU org officer and adviser | Leads a partner organization’s events and volunteering; campus center staff post workshops. | Moderate. |
| Service coordinators | Run Rooms, Classes, Transportation, Home Care, and Volunteers day to day. | Moderate; daily users. |
| Finance Manager and Program Director | Review money, approvals, and organization-wide reports. | Moderate. |
| Student Engagement staff | Authorize student-org events and set org status. | Moderate. |
| System Administrator | Operates and configures the system. | High. |

The most important user classes are community members (largest group, widest range of skills, including older adults and people with disabilities) and service coordinators (daily users who run the services).

### 2.4 Operating Environment

- **Users:** the two latest versions of Chrome, Edge, Firefox, and Safari on desktop and on phones from 360 px wide (NFR-12, UI-3). Station kiosks run a browser in full-screen mode with a USB card reader (HI-1).
- **Servers:** containers on a Kubernetes cluster (Helm), with PostgreSQL 17 (pgvector, btree_gist) and Redis 7; production and staging environments (4.5).
- **Coexisting systems:** ISU single sign-on, the ISU Student Organization Marketplace, the ISU Foundation and FundISU, and an email and text-message provider.

### 2.5 Design and Implementation Constraints

- **Technology stack:** Backend: Django 5.2 LTS + Django REST Framework 3.15; Frontend: Next.js 15 (React 19) + MUI v6 + TypeScript; Database: PostgreSQL 17 (pgvector, btree_gist); Cache / jobs: Redis 7 + Celery; State: Zustand; Testing: pytest + factory-boy, Vitest, Playwright; Infrastructure: Docker, Kubernetes (Helm), GitLab CI.
- **Policies:** ISU student organization recognition, event authorization, Marketplace, and Foundation policies [9]; FERPA for student data [8].
- **Brand and accessibility:** ISU Web Style and Story Guide [5] and WCAG 2.1 AA [6] (NFR-8, NFR-9).
- **Payments:** link-out only; the platform never stores or processes card data (NFR-7).
- **Security:** OWASP ASVS Level 2 [7] (NFR-4).

### 2.6 User Documentation

- Short online help and FAQ pages for community members, written in plain language.
- Quick-start guides for volunteers, organization officers, and each service coordinator, and a staff manual for the Program Director and Finance Manager (WBS 16.8).
- Developer documentation: the OpenAPI 3 description of the API (CI-2) and a deployment runbook.
- Training sessions for staff and organization officers before go-live.

### 2.7 Assumptions and Dependencies

- Best Community Service is a recognized ISU campus organization (TBD-1).
- Transportation, Home Care, and most Community Events are free; Rooms and some Classes charge fees; catering is paid to vendors directly.
- User roles and permissions follow Scope Deliverables v4.9, Appendices A–B.
- The platform depends on ISU SSO, the Student Organization Marketplace, the ISU Foundation designation, and an email and text-message provider being available (TBD-1).
- Volunteer clearance rules (background checks, driver verification) are set by Best Community Service and ISU (TBD-3).
- Release 1 delivers all Must and Should requirements; Could requirements and the Map / Location utility come later. The graded working prototype shows user-side screens only.

## 3. External Interface Requirements

### 3.1 User Interfaces

| ID | Requirement | Priority | Verify |
|---|---|---|---|
| UI-1 | Every public page shall use the ISU header (utility row and a white site bar with 3–7 links), the shared footer, and ISU brand tokens (NFR-9). | Must | I |
| UI-2 | Every core service request shall be a step-by-step flow with a step indicator, Back and Next actions, a summary panel, and a review step (FR-11.6). | Must | D |
| UI-3 | Pages shall be responsive from 360 px phones to 1440 px desktops without horizontal scrolling. | Must | T |
| UI-4 | All interactive controls shall be keyboard operable with a visible focus indicator and a target of at least 24 × 24 px. | Must | T |
| UI-5 | Status badges shall show a text label as well as a color (NFR-8). | Must | I |
| UI-6 | The user interface shall match the screens of Prototype II [4] unless a change is approved through change control. | Should | I |
| UI-7 | The header shall have a utility row (My Dashboard, Give, Info For, Sign Ons, and search) and a menu bar with Services, Organizations, Calendar, and Get Involved; the Services menu shall list the five core services with their main tasks and the packages. | Must | D |
| UI-8 | Service pages shall show a service tab row and a page tab row for that service’s sections, with the active tab marked by more than color; breadcrumbs shall start “Home / Services”; step-by-step flows shall hide both rows. | Should | I |

### 3.2 Hardware Interfaces

| ID | Requirement | Priority | Verify |
|---|---|---|---|
| HI-1 | Station kiosks shall accept ISU card taps from a USB card reader that acts as a keyboard (FR-1.10). | Must | T |
| HI-2 | Kiosks and staff devices should scan QR codes with the device camera. | Should | D |
| HI-3 | No other special hardware shall be required; the platform runs in a current web browser. | Must | I |
| HI-4 | The platform shall not connect to card terminals: card payments taken on an organization’s Clover Flex terminal are recorded by receipt number only, and no card data reaches the platform (NFR-7). | Must | I |

### 3.3 Software Interfaces

| ID | Requirement | Priority | Verify |
|---|---|---|---|
| SI-1 | NetID sign-in shall use ISU single sign-on; other users use email-verified accounts (FR-12.1). | Must | T |
| SI-2 | Fees shall link out to the ISU Student Organization Marketplace and record the returned payment reference (FR-12.4). | Must | T |
| SI-3 | Donations shall link out to the ISU Foundation designation and FundISU campaigns (FR-6.1, FR-6.2). | Must | D |
| SI-4 | Notifications shall be sent through an email service and a text-message provider (provider TBD, TBD-8). | Must | T |
| SI-5 | The system shall read legacy Makerspace Tracker events data through a one-time import (FR-13.1). | Must | T |
| SI-6 | The system should publish personal and per-service iCal feeds (FR-11.4). | Should | D |

### 3.4 Communications Interfaces

| ID | Requirement | Priority | Verify |
|---|---|---|---|
| CI-1 | All traffic shall use HTTPS with TLS 1.2 or later (NFR-4). | Must | T |
| CI-2 | The frontend and backend shall communicate through a versioned REST API (/api/v1) documented in OpenAPI 3. | Must | I |
| CI-3 | Emails shall be sent over authenticated SMTP with SPF and DKIM. | Must | T |

## 4. System Features

128 functional requirements, grouped as the SRS deliverable suggests: core services (4.1), composite services (4.2), common services (4.3), supporting services (4.4), the backend system (4.5), and system data storage (4.6).


### 4.1 Core Services

The five services the community comes for. Each has a public page, a step-by-step request flow, and at least one package.

#### 4.1.1 Community Events

**Description and priority.** Public events from Best Community Service staff, student organizations, campus centers, and neighbors — with or without a room at the center — with registration, multi-station check-in, and statistics. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A member opens an event and selects “Register”. **Response:** The system shows the steps, holds a spot, and adds the event to the member’s calendar.
2. **Stimulus:** An organizer submits an event at the center. **Response:** The event is held as “Pending room” and publishes automatically when the room booking is confirmed.
3. **Stimulus:** A neighbor without an organization proposes an event. **Response:** The proposal goes to the Events Coordinator, who answers within 3 business days.
4. **Stimulus:** An attendee taps an ISU card at a station kiosk. **Response:** The kiosk confirms the check-in without showing counts; the station and time are recorded once per person.
5. **Stimulus:** A host invites the Japanese Association as a co-host and a volunteer with Check-in only access. **Response:** Each invitation shows “Invited”; the co-host admin accepts from their notifications, and the volunteer can open only the check-in desk for that event.
6. **Stimulus:** A neighbor sends “Get in touch” from the Harvest Festival page, offering volunteers. **Response:** The request reaches the Asian Student Union’s Requests inbox; an officer contacts the neighbor and turns the request into a collaborator invitation.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-1.1 | Student orgs, campus centers, staff, and members shall post community events with an audience and risk questionnaire. | Must | T | 1.1.1 |
| FR-1.2 | Student-org events open to non-members shall follow ISU Student Engagement authorization; staff events shall require Program Director approval. | Must | T | 1.1.2 |
| FR-1.3 | Every event shall state where it is: “No room needed” (off-site, outdoor, or virtual, with an address or link) or a room at the center. | Must | T | 1.2 |
| FR-1.4 | An event with no room shall publish after approval without any room booking. | Must | T | 1.2.1 |
| FR-1.5 | An event at the center shall be held as a “Pending room” draft, hidden from the public, until its room booking is confirmed, and then publish automatically within one minute. | Must | T | 1.2.2 |
| FR-1.6 | If the room booking for a pending event is declined, the organizer shall be notified and may pick another room or switch to “No room needed”. | Must | T | 1.2.2 |
| FR-1.7 | Users shall browse upcoming events and filter them by organization, category, and “no room needed”, with a mini month calendar. | Must | D | 1.3.1 |
| FR-1.8 | Members and guests shall register for events and check in at a kiosk by ISU card, NetID, QR, or name, without duplicates. | Must | T | 1.3.2 |
| FR-1.9 | Organizers shall add one or more check-in stations to an event (for example Stations A, B, C, and D), each with a name, location, and open hours, and each with its own kiosk link and QR code. | Must | T | 1.3.3 |
| FR-1.10 | Each station kiosk shall work like the MST v1 tap-in page: check in by ISU card tap, NetID, QR, or guest name, enforce the event’s access key when set, and show the station name, its count, and recent check-ins. | Must | T | 1.3.3 |
| FR-1.11 | Every check-in shall record the event, the station, and the time; a person shall count once toward the event’s unique attendees no matter how many stations they visit, while each station visit is still recorded. | Must | T | 1.3.3 |
| FR-1.12 | Staff shall view event check-in statistics for all stations combined or for any selected stations: total check-ins, unique attendees, check-ins per station, and hourly buckets. | Must | T | 1.3.4 |
| FR-1.13 | Station statistics should include major, classification, and college breakdowns as in the MST v1 event stats page, and per-station totals shall add up to the event total. | Should | T | 1.3.4 |
| FR-1.14 | Staff shall export check-ins for the selected stations to CSV. | Must | T | 1.3.4 |
| FR-1.15 | Community members without an organization shall propose an event through a short form (name, host, date, description, and where it is); proposals are reviewed by the Events Coordinator before they publish. Org officers and staff use the full event builder. | Must | T | 1.1.3 |
| FR-1.16 | The system shall tell the requester the review time when an event proposal or event-space request is sent: a reply within 3 business days, with requests sent Friday to Sunday reviewed the next Monday, and a note that a request does not guarantee a room. | Should | I | 1.1.2 |
| FR-1.17 | Event requests should have separate Setup options (AV, signs or a banner, tables and chairs, early access to set up) and Promotion options (community calendar listing, a request to be featured, showing on the host’s and co-hosts’ pages, notifying followers). | Should | T | 1.1.1, 2.3.1 |
| FR-1.18 | Each event page shall show its audience tags (for example All ages, Families, Seniors, ISU students) and category, and users shall filter events by audience. | Should | D | 1.3.1 |
| FR-1.19 | Event pages shall offer “Add to calendar” as an .ics file and a Google Calendar link; staff may mark events as Featured, and the Events page and calendar shall filter by Featured. | Should | T | 1.3.1, 11.1.4 |
| FR-1.20 | A public check-in kiosk shall show only the event name, an optional station name, and a check-in field; counts, lists, and settings shall require a staff PIN entered through a discreet lock button. | Must | T | 1.3.5 |
| FR-1.21 | While creating or editing an event, the host shall invite co-host organizations and individual collaborators (by name, NetID, or email, several at once); each invitation shows Accepted or Invited, and co-host admins accept or decline from their notifications. | Must | T | 1.1.4 |
| FR-1.22 | Co-host organizations shall get full access and show the event on their organization page and in their admin portal; collaborators shall get Can edit, Check-in only, or Can view access to that event only; only host and co-host admins may publish, cancel, or remove the event, and every access change is audited. | Must | T | 1.1.4, 12.2, 12.3 |
| FR-1.23 | Event requests and proposals shall have a Special notes field for staff, the Rooms Coordinator, and co-host admins (and, if the organizer chooses, volunteers on their shift); special notes shall never appear on the public event page. | Must | T | 1.1.1, 1.1.3, 12.2 |
| FR-1.24 | Anyone shall be able to send a “Get in touch about an event” request with their name, email, optional phone, preferred contact method, optional organization, what they want (host an event, collaborate on an existing event, partner, or not sure yet), the event or organization, rough timing, a message, and consent; requests about an event go to its host admins and others to the Events Coordinator, and the requester is told to expect a reply within 3 business days. | Must | T | 1.1.5 |
| FR-1.25 | Organization admins shall work requests in a Requests inbox with the statuses New, Contacted, Converted, and Closed, see the requester’s contact details and message, and turn a request into a co-host invitation, a collaborator invitation, or a draft event; new requests appear in admin notifications. | Must | T | 1.1.5, 10.9, 11.5 |

#### 4.1.2 Rooms, Equipment Rental, and Catering

**Description and priority.** Rental of the hall and rooms for weddings, community meetings, memorials and funerals, and celebrations, with rental equipment and approved outside caterers as add-ons. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A member searches by date, size, and room type. **Response:** The system lists open rooms with capacity, fee, and “Books instantly” or “Needs review”.
2. **Stimulus:** The member picks a time and adds tables, chairs, AV, and a caterer. **Response:** The system checks stock and the booking rules and shows the total.
3. **Stimulus:** The member accepts the rental agreement and pays on the Marketplace. **Response:** The booking is confirmed and appears on the calendar.
4. **Stimulus:** The member asks for an overlapping time. **Response:** The system refuses it and suggests open times.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-2.1 | The system shall list rooms with capacity, layout, photos, accessibility features, and fee. | Must | D | 2.1.1 |
| FR-2.2 | Room availability shall be shown in the shared Calendar in month, week, and day views. | Must | T | 2.1.2 |
| FR-2.3 | Members shall request a room time slot through the shared Form; bookings of rooms set to review are approved by the Rooms Coordinator (FR-2.9); the database shall reject overlapping bookings. | Must | T | 2.2.1 |
| FR-2.4 | A booking shall be confirmed only after the renter accepts the rental agreement and a Marketplace payment reference is recorded. | Must | T | 2.2.2 |
| FR-2.5 | A renter should be able to post the booking as a public community event, which follows the Pending-room rule (FR-1.5). | Should | T | 2.2.1, 1.2.2 |
| FR-2.6 | Renters should add equipment (tables, chairs, AV, tents) to a booking; reserved quantities shall never exceed stock. | Should | T | 2.3.1 |
| FR-2.7 | Renters shall be able to choose an approved third-party caterer for a booking; the request is sent to the vendor and the renter pays the vendor directly. | Must | T | 2.3.2 |
| FR-2.8 | Only vendors on the approved list (meeting ISU food-safety requirements) shall be selectable; allergen information shall be displayed. | Must | T | 2.3.3 |
| FR-2.9 | Each room shall have a booking tier set by the Rooms Coordinator: “Books instantly” (self-service, such as meeting rooms) or “Needs review” with the approving role named (such as halls and outdoor spaces); the tier shall show on room cards and in the booking summary. | Must | T | 2.2.3 |
| FR-2.10 | Each room type shall have a booking window and a daily limit, enforced when booking; defaults are meeting rooms up to 30 days ahead and 3 hours a day per member, and review spaces up to 90 days ahead (TBD-9). | Must | T | 2.2.3 |

#### 4.1.3 Classes

**Description and priority.** Spanish, arts and crafts, and painting classes taught by volunteer instructors, free or for a small fee. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A member opens a class and selects “Enroll”. **Response:** The system enrolls the member or, when full, adds them to the waitlist.
2. **Stimulus:** A paid class is chosen. **Response:** A seat is held while the member pays on the Marketplace.
3. **Stimulus:** A session changes. **Response:** Every enrolled student is notified.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-3.1 | The system shall list classes (Spanish, arts and crafts, painting) with level, age group, schedule, location, instructor, fee or free, and seats left. | Must | D | 3.1.1 |
| FR-3.2 | Users shall search and filter classes using the shared Search and List utilities. | Must | T | 3.1.2 |
| FR-3.3 | Members shall enroll up to capacity; beyond capacity they join a waitlist promoted in order. | Must | T | 3.2.1 |
| FR-3.4 | Paid classes shall link out to the Marketplace; seats are held until a payment reference is recorded and expire after the hold period. | Must | T | 3.2.2 |
| FR-3.5 | Class sessions shall appear on each student’s calendar; changes shall trigger notifications. | Must | T | 3.3.1 |
| FR-3.6 | Instructors shall record attendance or students check in by QR. | Must | T | 3.3.2 |
| FR-3.7 | Only volunteers with the instructor clearance shall be assignable as instructors. | Must | T | 3.4.1 |
| FR-3.8 | Instructors should post materials visible only to enrolled students. | Should | T | 3.4.2 |

#### 4.1.4 Transportation (rides and shuttles)

**Description and priority.** Free rides from cleared volunteer drivers to classes, appointments, errands, and events, plus free shuttles that an event or class organizer chooses to offer. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A member requests a ride for themselves or someone else. **Response:** The system records pickup, drop-off, time, return trip, and mobility needs and looks for a driver.
2. **Stimulus:** A cleared driver claims the ride. **Response:** The rider gets the driver’s name, car, and arrival time.
3. **Stimulus:** An organizer turns on “Offer a free shuttle”. **Response:** The event shows “Shuttle available”, and attendees can reserve seats up to capacity.
4. **Stimulus:** No driver is found 24 hours ahead. **Response:** The Transportation Coordinator is alerted to assign one.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-4.1 | Members shall request rides with pickup, drop-off, date and time, return trip, mobility needs, and companion, for themselves or someone else. | Must | T | 4.1.1 |
| FR-4.2 | Riders and drivers shall be notified at each ride status change (Requested, Matched, On the way, Completed, Cancelled). | Must | T | 4.1.2 |
| FR-4.3 | Only volunteers with a valid license, insurance, background check, and registered vehicle shall be able to drive. | Must | T | 4.2.1 |
| FR-4.4 | Volunteer drivers shall post their available hours on the shared Calendar and claim open ride requests that fit. | Must | T | 4.2.2 |
| FR-4.5 | The system shall suggest drivers by time, area, and vehicle needs; the Transportation Coordinator can assign or reassign; unmatched rides are flagged 24 hours ahead. | Must | T | 4.3.1 |
| FR-4.6 | The database shall reject overlapping rides for the same driver. | Must | T | 4.3.2 |
| FR-4.7 | Drivers shall close each ride with outcome; completed rides add pending volunteer hours. | Must | T | 4.4.1–4.4.2 |
| FR-4.8 | An event host or class organizer shall be able to offer a free shuttle; only events and classes with a shuttle shall show “Shuttle available” and let attendees reserve seats, up to the shuttle’s capacity. | Must | T | 4.5.1 |

#### 4.1.5 Home Care

**Description and priority.** Volunteer help at home for older adults, people with disabilities, and any neighbor who needs it: yard work such as raking leaves, light chores, errands, and friendly visits. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A member requests help for themselves or someone they care for. **Response:** The request goes to the Home Care Coordinator for review.
2. **Stimulus:** The coordinator accepts the job. **Response:** The system matches cleared volunteers; in-home tasks require a background check.
3. **Stimulus:** A volunteer checks in at the home. **Response:** The job is tracked; a missed check-in alerts the coordinator within 15 minutes.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-5.1 | Anyone (or someone on their behalf) shall request home help by task type — yard work such as raking leaves, light chores, errands, or friendly visits — with address, dates, and access notes. | Must | T | 5.1.1 |
| FR-5.2 | The Home Care Coordinator shall accept, schedule (one-off or recurring), or refer out each request with a recorded reason. | Must | T | 5.1.2 |
| FR-5.3 | The system shall match jobs to volunteers by skill and availability and support group jobs (e.g., a leaf-raking day) filled by ISU org sign-ups such as the Asian Student Union. | Must | T | 5.2.1 |
| FR-5.4 | Tasks inside a home shall require a background check; outdoor yard work shall require orientation only; rules enforced server-side. | Must | T | 5.2.2 |
| FR-5.5 | Volunteers shall check in and out of each job and leave short notes. | Must | T | 5.3.1 |
| FR-5.6 | The system shall alert the coordinator when a job is not checked in within 15 minutes of its start. | Must | T | 5.3.2 |
| FR-5.7 | Requester addresses and access notes shall be visible only to the coordinator, assigned volunteers, and the Program Director; every view is audited. | Must | T | 5.4.1 |
| FR-5.8 | Volunteers shall report incidents, which escalate to the Program Director. | Must | T | 5.4.2 |

### 4.2 Composite Services

#### 4.2.1 Packages

**Description and priority.** Packages combine core services in one request, like a travel bundle: Community Event + Transportation, Host an Event, Room + Catering, Class + Transportation, and Errand Run (Home Care + Transportation). Every core service has at least one package. The group also holds the request hub, the personal dashboard, the staff and organization admin portals, and the shared event builder. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A member registers for an event that offers a shuttle and ticks “Reserve a seat on the event shuttle”. **Response:** One request creates the registration and the shuttle seat.
2. **Stimulus:** One part of a package cannot be filled, such as no driver. **Response:** The member is told before confirming and can keep the rest.
3. **Stimulus:** The member opens the dashboard. **Response:** The package shows as one item with each part’s status.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-10.1 | Every core service shall offer at least one package, shown on its service page and on the Home and Services pages. | Must | T | 10 |
| FR-10.2 | Community Event + Transportation: for events whose host offers a shuttle (FR-4.8), one request shall register the member (and guests) and reserve shuttle seats, matched to volunteer drivers. | Must | T | 10.3 |
| FR-10.3 | Host an Event: one request shall book a room, create the event as “Pending room”, and optionally request an approved caterer; the event publishes only after the booking is confirmed. | Must | T | 10.4 |
| FR-10.4 | Room + Catering: one request shall create a room booking and a linked request to an approved third-party caterer. | Must | T | 10.2 |
| FR-10.5 | Class + Transportation: for classes that offer transportation, one request shall create an enrollment and linked volunteer ride request(s) to and from every session. | Must | T | 10.1 |
| FR-10.6 | Errand Run: one request shall create a home-help errand job and a linked volunteer ride, scheduled back to back. | Must | T | 10.5 |
| FR-10.7 | If any part of a package fails (e.g., no volunteer driver available), the member shall be told before confirming and may keep the rest. | Must | T | 10.1–10.5 |
| FR-10.8 | Members shall track every request and package in one Service Request Hub and a personal dashboard. | Must | T | 10.6–10.7 |
| FR-10.9 | Staff shall switch between role-based views; each shows only permitted data and a role-filtered calendar. | Must | T | 10.8 |
| FR-10.10 | Every package card should name the services it combines, state the outcome and the benefit, list its steps in order, and end with an action that says what happens (for example, “Enroll and add rides”). | Should | I | 10, 15.1.8 |
| FR-10.11 | A package shall also be offered inside the flow of each service it extends: a shuttle seat at event registration, catering at room add-ons, and rides at class enrollment. | Must | T | 10.1–10.4 |
| FR-10.12 | On the review step and the dashboard, a package should show as one item with each part’s own status (for example, “Enrolled” and “6 of 8 drivers found”). | Should | D | 10.6–10.7 |
| FR-10.13 | An organization’s top admins and staff shall have an admin portal (dashboard, events, profile, preferences, org page editor, calendar) whose sidebar groups pages in dropdown categories and lets each admin pin favorites. | Must | D | 10.9 |
| FR-10.14 | Staff and org officers shall create events in one shared 7-step event builder (basics; when and where; registration; check-in stations; volunteers and shuttle; risk and approval; review) that saves drafts. | Must | T | 1.1.1, 10.9 |
| FR-10.15 | Organization admins shall have a notifications screen that lists unread and read items, filters them by type (approvals, events, volunteers, room bookings, payments), gives each item an action button, offers “Mark all as read”, and shows how they are notified (portal, email, text, weekly digest); approvals and payments stay listed until they are done. | Must | T | 10.9, 11.5 |
| FR-10.16 | The personal dashboard shall show the member’s volunteer hours: verified and pending hours against a semester goal, hours by service, recent entries with their status, and actions to log hours and download a service transcript. | Must | D | 10.7, 7.3 |
| FR-10.17 | The dashboard shall list the member’s organizations with their role, hours with each organization, and dues status; members with admin access shall also see an Admin tools strip that opens the admin portal, the event builder, and admin notifications. | Must | D | 10.7, 10.9 |

### 4.3 Common Services

#### 4.3.1 Calendar, List, Form, Search, Notifications, and Navigation

**Description and priority.** Shared, off-the-shelf style components used by every service, so each is built and tested once: the month calendar with week, day, and list views; lists and tables; the form framework for step-by-step flows; site-wide search; notifications; and the site navigation (UI-7, UI-8). Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A visitor types a keyword in the calendar search. **Response:** Matching items stay visible, others are dimmed, and the matches are listed.
2. **Stimulus:** A user switches from month to week view. **Response:** The date and filters are kept.
3. **Stimulus:** A request changes status. **Response:** The requester gets an email and in-app notification.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-11.1 | The Calendar shall provide a month view with color-coded service chips, a legend, a today marker, and service filters. | Must | D | 11.1.1 |
| FR-11.2 | The month view shall break down into week, day, and list views, keeping the selected date and filters. | Must | T | 11.1.2 |
| FR-11.3 | The system shall provide a public community calendar, a personal calendar, and role-filtered staff calendars; private bookings show as “Reserved” and public events show their room when they have one. | Must | D | 11.1.3 |
| FR-11.4 | The system should provide personal and per-service iCal feeds, offered as “Subscribe (.ics)” on every calendar view. | Should | D | 11.1.4 |
| FR-11.5 | All lists and tables shall support sorting, filtering, pagination, and keyboard use. | Must | T | 11.2 |
| FR-11.6 | All forms shall use one accessible form framework with labelled fields, announced errors, saved drafts, and multi-step package forms; every core service request shall be a step-by-step flow with a step indicator, Back and Next actions, and a review step before submitting. | Must | T | 11.3, 15.1.6 |
| FR-11.7 | A site-wide search shall find events, rooms, classes, rides, home help, and organizations by keyword and meaning (pgvector). | Must | T | 11.4 |
| FR-11.8 | The system shall send email and in-app notifications and reminders for every request and status change, including when a pending event publishes. | Must | T | 11.5 |
| FR-11.9 | Every calendar view shall have a search field and a filter panel (services, cost and access, host, and Featured); search results shall dim non-matching items on the calendar and list the matches below it. | Must | T | 11.1.1, 11.4 |
| FR-11.10 | Calendars should offer a toolbar with Today, previous and next, a date-range picker, a time-range picker, and Day, Week, and Month views; the picker shall offer quick ranges (morning, afternoon, evening, all day) and From and To times. | Should | D | 11.1.5 |

### 4.4 Supporting Services

Services that keep the organization running: donations, the volunteers who deliver most services, the partner organizations, and the reports and staff tools used by paid employees.

#### 4.4.1 Donations and Giving

**Description and priority.** Gifts from known and anonymous donors through the ISU Foundation, FundISU campaigns, in-kind donations, and sponsorships, on a separate Give page. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A donor selects “Give online”. **Response:** The system opens the ISU Foundation designation; the Foundation processes the gift and receipt.
2. **Stimulus:** A donor chooses to give anonymously. **Response:** The donor’s name is never shown on the site.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-6.1 | The Give page shall be separate from the core services and link out to the ISU Foundation designation for Best Community Service. | Must | T | 6.1.1 |
| FR-6.2 | Campaigns should link to FundISU and show goal and progress. | Should | T | 6.1.2 |
| FR-6.3 | Members shall offer in-kind donations; the Finance Manager accepts or declines with a reason; accepted equipment goes to the room inventory. | Must | T | 6.2 |
| FR-6.4 | The system shall track sponsorship requests and block solicitation until the ISU Foundation corporate office approves. | Must | T | 6.3.1 |
| FR-6.5 | Gifts shall be recorded from Foundation reports; anonymous donors shall never be displayed. | Must | T | 6.4 |

#### 4.4.2 Volunteering

**Description and priority.** The volunteer workforce behind events, classes, rides, and home help: an opportunity board, clearances, verified hours, a service transcript, and the community needs board. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** A volunteer signs up for a shift. **Response:** The system checks clearances and open spots and confirms the shift.
2. **Stimulus:** A neighbor posts a need, such as leaf raking for a senior. **Response:** After review, volunteers can sign up alone or as a group.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-7.1 | The opportunity board shall list shifts and jobs from Community Events, Classes, Transportation, and Home Care in list and calendar views. | Must | D | 7.1.1 |
| FR-7.2 | Members shall sign up for shifts they are cleared for; org officers shall sign up groups. | Must | T | 7.1.2 |
| FR-7.3 | The Volunteer Coordinator shall verify clearances; expiring clearances are flagged 30 days ahead. | Must | T | 7.2.2 |
| FR-7.4 | Only verified hours shall count; org advisers co-verify org hours; volunteers download a verified transcript. | Must | T | 7.3–7.4 |
| FR-7.5 | Neighbors and partners shall post community needs and projects for review; volunteers shall browse them and sign up alone or as a group, up to the open spots. | Must | T | 7.5 |
| FR-7.6 | Volunteers should see their own record (My volunteering) and a public Community impact page of verified hours and people helped. | Should | D | 7.5, 9.2 |

#### 4.4.3 Organizations and Partners

**Description and priority.** A directory and pages for the ISU student organizations and campus centers that host events and supply volunteers. Priority: **Medium**.

**Stimulus/response sequences.**

1. **Stimulus:** A visitor filters the directory by “Campus centers”. **Response:** Only campus centers are listed, each with its next event.
2. **Stimulus:** An officer edits the org page. **Response:** Changes publish; name and type changes need Student Engagement approval.
3. **Stimulus:** A treasurer records a dues payment taken in cash at a meeting, with the receipt number and the time paid. **Response:** The member’s status changes to Paid, the change is audited, and the member can be emailed a receipt.
4. **Stimulus:** An officer copies the events widget code from Share and embed. **Response:** The organization’s website shows its next public events, and each Register link opens the event here.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-8.1 | The system shall show a searchable Organizations directory of Active student orgs and campus centers, filterable by type (student orgs, campus centers, volunteer partners), with a type badge, summary, and next event on each card. | Must | D | 8.1.1 |
| FR-8.2 | Each organization shall have a page with upcoming events, volunteer roles, news and photos, about details, dues or fees by Marketplace link-out, and related organizations. | Must | D | 8.1.2 |
| FR-8.3 | Org officers and campus center staff should edit their own org page; changes to name and type require Student Engagement approval. | Should | T | 8.1.2, 8.3 |
| FR-8.4 | Student Engagement shall set each student org’s tier and renewal status; inactive orgs cannot host public events. | Must | T | 8.2 |
| FR-8.5 | Presidents shall assign officers; the database allows one President and one Treasurer at a time. | Must | T | 8.3 |
| FR-8.6 | Orgs should adopt recurring services that create shifts automatically — e.g., the Asian Student Union’s monthly leaf-raking day, a Japanese Association culture class, or a Pappajohn Center workshop. | Should | T | 8.4 |
| FR-8.7 | An org page should feature a recurring signature program (for example a Repair Café at the Student Innovation Center) with its next date, partners, volunteer roles, sign-up, and “Add to calendar”. | Should | D | 8.1.2, 8.4 |
| FR-8.8 | Organization treasurers and presidents should track each member’s dues per term as Paid, Unpaid, Waived, or Pending, with totals, filters by status and payment source, reminders to unpaid members, and CSV export. | Should | T | 8.5 |
| FR-8.9 | Each payment should record its source — online on the ISU Student Organization Marketplace (recorded automatically from the order reference), card on the organization’s Clover Flex terminal, or cash — with the amount, the date and time paid, the receipt or order number, an optional note, and who recorded it; the member can be emailed a receipt. | Should | T | 8.5, 12.10 |
| FR-8.10 | Members shall see only their own dues status, with a link to pay on the Marketplace; waiver reasons shall be visible only to the treasurer and president, advisers shall have view-only access, every change shall be audited, and dues status shall never limit volunteering or public events. | Must | T | 8.5, 12.2, 12.3 |
| FR-8.11 | Each organization page should have a Contact tab with the club email, meeting time and place, office hours, social accounts, the officers and adviser with role inboxes, and a Get in touch button; personal phone numbers and addresses shall never be shown. | Should | D | 8.1.3 |
| FR-8.12 | A signed-in member should see a private “Your membership” card on each of their organizations’ pages with their role, dues status, hours with the organization, next shift, and own events, and links to the dashboard and (for admins) the admin portal. | Should | D | 8.1.3, 8.5 |
| FR-8.13 | Organization admins could generate an embeddable upcoming-events widget (choice of events, count, and theme, with a live preview), copy the organization’s calendar feed, and copy link buttons that open the Register and Get in touch pages on this site; widgets shall show only public events. | Could | D | 8.1.4 |

#### 4.4.4 Reporting, Impact, Awards, and Staff Operations

**Description and priority.** Dashboards, check-in and attendance pages, period reports, event reports, organization analytics, and awards — the tools paid staff use to manage the business. Priority: **High**.

**Stimulus/response sequences.**

1. **Stimulus:** An event ends. **Response:** An event report is created within one hour and shared with the host organization.
2. **Stimulus:** A coordinator opens the weekly report. **Response:** The report shows the period’s totals compared with the previous period.
3. **Stimulus:** A member nominates an organization for Best Event. **Response:** The adviser is asked to verify it, and the nomination shows “Waiting for adviser” until the committee reviews it.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-9.1 | Each coordinator shall see a dashboard for their core service; the Program Director sees all. | Must | T | 9.1 |
| FR-9.2 | The system shall report verified hours, people served, fees, and gifts, reconciled to references; exports are role-filtered and audited. | Must | T | 9.2–9.4 |
| FR-9.3 | The system shall run award cycles from frozen scorecards to published winners with automatic judge recusal. | Must | T | 9.5 |
| FR-9.4 | Staff shall have a check-in page for every event, class session, volunteer shift, ride, and home-care job, with lookup by ISU card, NetID, QR, or name, walk-ins, guests, and a live headcount. | Must | T | 9.6.1 |
| FR-9.5 | Staff shall review and correct attendance per occurrence (present, late, no-show); corrections require a reason and are audited; lists export to CSV/PDF. | Must | T | 9.6.2 |
| FR-9.6 | Staff shall view weekly, monthly, and yearly reports per service and organization-wide, compare with the previous period, and filter by service, org, or role. | Must | T | 9.7.1 |
| FR-9.7 | The system should email scheduled weekly, monthly, and yearly reports to the Program Director and coordinators, filtered to each role. | Should | T | 9.7.2 |
| FR-9.8 | When an event ends, the system shall create an event report (registrations against check-ins, attendance by station and hour, volunteers and hours, rides, and feedback) within one hour and share it with the host organization. | Must | T | 9.8 |
| FR-9.9 | Organization admins should see organization analytics across their events: attendance trends, volunteer hours, and reach. | Should | D | 9.2, 10.9 |
| FR-9.10 | Each semester the system should publish an Organization Spotlight: the organization of the semester, category winners (Best Event, Most Volunteer Hours, Most Neighbors Helped, Most Rides Given, Best Partnership, Rising Star) with runners-up, and a leaderboard that can rank by overall score, hours per member, or total hours. | Should | D | 9.5.4 |
| FR-9.11 | Members should nominate an organization for the judged categories (Best Event, Best Partnership); the organization’s adviser verifies the nomination within 5 business days before the committee reviews it, and the nominator sees its status. | Should | T | 9.5.2 |
| FR-9.12 | Award winners should get a badge on their organization page and directory card, and an awards section on their page; Home should show a spotlight band that links to the winners. | Should | I | 9.5.3 |

### 4.5 Backend System (high-level estimate)

The backend supports every service above. Platform requirements first, then a high-level sizing estimate for budgeting (WBS 12 and 16); the numbers are planning estimates, not commitments.

**Functional requirements.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-12.1 | NetID users sign in via ISU SSO; others use email-verified accounts; no ISU passwords stored. | Must | T | 12.1 |
| FR-12.2 | All endpoints enforce role-, org-, and service-scoped permissions server-side and deny by default. | Must | T | 12.2 |
| FR-12.3 | Sensitive actions are written to an append-only audit log. | Must | T | 12.3 |
| FR-12.4 | Fees link out to the Marketplace and donations to the ISU Foundation; references are recorded; no card data is stored. | Must | T | 12.10 |
| FR-12.5 | The scheduling engine prevents double-booking of rooms, vehicles, drivers, volunteers, and equipment and feeds the Calendar. | Must | T | 12.11 |

**High-level estimate.**

| ID | Component | Role | Estimated size |
|---|---|---|---|
| BE-1 | Web frontend (Next.js) | All public and staff screens | About 90 public screens (Prototype II) and 30 staff screens; 2 containers |
| BE-2 | REST API (Django + DRF) | Business logic for all services | About 15 domain apps and 150 endpoints; 2 to 4 containers, scaling for 1,000 concurrent users (NFR-2) |
| BE-3 | Background workers (Celery + Redis) | Notifications, reminders, pending-room publishing, event reports, scheduled reports, imports | 2 worker containers; about 20 scheduled or queued job types |
| BE-4 | Scheduling engine | Conflict-free booking of rooms, vehicles, drivers, volunteers, and equipment | Exclusion constraints in PostgreSQL, part of BE-2 |
| BE-5 | Search | Keyword and meaning search across services | PostgreSQL full-text search and pgvector, part of BE-2 |
| BE-6 | Integrations | ISU SSO, Marketplace and Foundation link-outs, email and text provider | 4 external interfaces (section 3.3) |
| BE-7 | Hosting | Production and staging | Kubernetes cluster of about 3 nodes (4 vCPU, 16 GB RAM each) for production, 1 node for staging |

### 4.6 System Data Storage (high-level estimate)

| ID | Requirement | Priority | Verify |
|---|---|---|---|
| DS-1 | All service data shall be stored in one PostgreSQL 17 database, with constraints that prevent double-booking (FR-12.5). | Must | I |
| DS-2 | Photos, documents, volunteer clearances, and generated reports shall be stored in access-controlled file storage (WBS 12.8). | Must | T |
| DS-3 | Backups shall run daily and be kept for 30 days (NFR-3: RPO ≤ 24 h, RTO ≤ 4 h). | Must | T |
| DS-4 | Restricted data (home-help addresses, clearance documents, student records) shall be encrypted at rest and accessed only by permitted roles (NFR-5). | Must | T |

**Estimated volume in the first year**, assuming about 3,000 accounts:

| Data | Estimated records per year | Estimated size |
|---|---|---|
| Accounts, roles, and organizations | 3,000 accounts; 50 organizations | Under 50 MB |
| Events, registrations, and check-ins | 400 events; 12,000 registrations; 30,000 check-ins | About 300 MB |
| Room bookings, equipment, and catering requests | 1,500 bookings | About 50 MB |
| Classes, enrollments, and attendance | 60 classes; 1,200 enrollments; 10,000 attendance marks | About 100 MB |
| Rides, shuttle seats, and home-care jobs | 4,000 rides; 1,500 jobs | About 150 MB |
| Volunteer shifts and hours | 10,000 hour entries | About 100 MB |
| Gifts, fees, and payment references | 2,500 records | Under 50 MB |
| Notifications and audit log | 150,000 notifications; 500,000 audit entries | About 1 GB |
| Search index (pgvector) | One entry per listing | About 200 MB |
| Files (photos, documents, reports) | About 20,000 files | About 20 GB |
| Legacy Makerspace Tracker import (FR-13.1) | One-time | Under 1 GB |

Total: about 3 GB of database data and 20 GB of files in the first year; with 30 days of daily backups, plan for about 100 GB of storage.

**Data migration.**

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-13.1 | Legacy Makerspace Tracker events data shall be imported with idempotent commands and a reconciliation report. | Must | T | 13.1–13.3 |

## 5. Other Nonfunctional Requirements

### 5.1 Performance Requirements

| ID | Requirement | Verify |
|---|---|---|
| NFR-1 | p95 API under 300 ms with 200 concurrent users; month calendar renders in under 1.5 s. | T |
| NFR-2 | Horizontal scaling on Kubernetes for 1,000 concurrent users at peak events. | T |

### 5.2 Safety Requirements

| ID | Attribute | Requirement | Verify |
|---|---|---|---|
| NFR-6 | Safety | No uncleared volunteer can drive riders, teach, or do in-home tasks. | T |

### 5.3 Security Requirements

| ID | Attribute | Requirement | Verify |
|---|---|---|---|
| NFR-4 | Security | HTTPS (TLS 1.2+); OWASP ASVS Level 2; rate limiting; scanning in GitLab CI. | T |
| NFR-5 | Privacy | Home-help addresses and clearance documents restricted and audited; FERPA for student data; anonymous donors never exposed. | T |

| ID | Requirement | Verify |
|---|---|---|
| NFR-7 | No card data stored or processed; payments happen on Marketplace, Foundation, or vendor pages. | I |

### 5.4 Software Quality Attributes

| ID | Attribute | Requirement | Verify |
|---|---|---|---|
| NFR-3 | Reliability and availability | 99.5% uptime; daily backups (RPO ≤ 24 h, RTO ≤ 4 h); missed-job alerts and pending-event publishing keep running during deploys. | A |
| NFR-10 | Usability | Any core service or package can be requested in under 3 minutes (UAT). | D |
| NFR-11 | Maintainability | Services use the shared utilities; coverage ≥ 80% backend / ≥ 70% frontend; Playwright E2E per core service and package. | A |
| NFR-12 | Portability | The system shall run in containers on any conformant Kubernetes cluster and support the two latest versions of Chrome, Edge, Firefox, and Safari on desktop and mobile. | T |

| ID | Requirement | Verify |
|---|---|---|
| NFR-8 | WCAG 2.1 AA, including the calendar (keyboard navigation between days, screen-reader day summaries); text contrast of at least 4.5:1 (3:1 for large text) and 3:1 for controls; color is never the only cue (calendar chips have labels and a legend). | T |
| NFR-9 | ISU Web Style and Story Guide with a 60-30-10 color distribution: neutral backgrounds (about 60%), cardinal and burgundy brand areas with ISU browns (about 30%), and accents (about 10%). Buttons are cardinal with white text, or white with cardinal text on dark bands; gold only as a non-text accent, never next to black. ISU secondary colors (blue, navy, green, khaki) are used only for calendar service colors and status badges (for example, green for done, blue for in review, navy for in progress, brown for payment needed, cardinal for needs attention), each with text that meets NFR-8. Header with utility row and a white site bar (3–7 links); Oxford comma, no ampersands, spaced en dashes in site copy. | I |

Priority among quality attributes: accessibility and privacy first, then reliability, usability, and maintainability.

### 5.5 Business Rules

| ID | Rule | Related |
|---|---|---|
| BR-1 | An event at the center is public only after its room booking is confirmed. | FR-1.5 |
| BR-2 | Student organization events open to non-members need ISU Student Engagement authorization; staff events need Program Director approval. | FR-1.2 |
| BR-3 | Only cleared volunteers may drive riders, teach, or work inside a home. | NFR-6, FR-4.3, FR-5.4 |
| BR-4 | Fees are paid only on the ISU Student Organization Marketplace and gifts only through the ISU Foundation; a booking is confirmed only after the rental agreement is accepted and a payment reference is recorded. | FR-2.4, FR-12.4 |
| BR-5 | Anonymous donors are never displayed. | FR-6.5 |
| BR-6 | Meeting rooms book instantly up to 30 days ahead and up to 3 hours a day per member; halls and outdoor spaces need Rooms Coordinator review and can be requested up to 90 days ahead. | FR-2.9, FR-2.10 |
| BR-7 | Shuttle seats are offered only for events and classes whose organizer turned the shuttle on. | FR-4.8 |
| BR-8 | Community event proposals are answered within 3 business days; requests sent Friday to Sunday are reviewed the next Monday. | FR-1.15, FR-1.16 |
| BR-9 | Only an organization’s own admins manage its page and events; inactive organizations cannot host public events. | FR-8.3, FR-8.4 |
| BR-10 | Home-help addresses and access notes are visible only to the Home Care Coordinator, assigned volunteers, and the Program Director. | NFR-5 |
| BR-11 | Dues status never limits volunteering, public events, or any core service; an organization may limit only its own members-only events. | FR-8.10 |
| BR-12 | Card payments for dues are taken only on the organization’s own terminal or the ISU Marketplace; the platform records receipt or order numbers, never card numbers. | HI-4, NFR-7 |
| BR-13 | Contact details sent with a request are used only to reply, are seen only by the receiving organization’s admins and staff, and are deleted 90 days after the request is closed. | FR-1.24, FR-1.25, NFR-5 |

## 6. Other Requirements

- **Legal:** FERPA applies to student data [8]; anonymous donors are never displayed (BR-5).
- **Database:** see 4.6 for storage, backup, and the one-time legacy data migration (FR-13.1).
- **Reuse:** every service shall use the common services in 4.3 rather than its own copies (NFR-11), and each common service is built once (Scope Deliverables v4.9, WBS 11).
- **Internationalization:** the site is in English; dates and times are stored in UTC and shown in America/Chicago.

## Appendix A: Glossary

| Term | Meaning |
|---|---|
| Core service | One of the five primary services: Community Events, Rooms, Classes, Transportation, Home Care. |
| Package | A composite request that combines core services (e.g., Class + Transportation). Every core service has at least one. |
| Shuttle | A free shuttle that an event host or class organizer chooses to offer for their own event or class. Everyday rides are the Transportation service. |
| Pending room | Status of an event at the center whose room booking is not yet confirmed; hidden from the public until confirmed. |
| Check-in station | One of several check-in points at a single event (for example Station A at the main entrance), each with its own kiosk; every check-in records its station. |
| Organization page | Public page for a student org or campus center with its events, volunteer roles, news, and about details. |
| Common utility (COTS) | A shared, off-the-shelf style component used by every service: Calendar, List, Form, Search, Notifications. |
| Third-party vendor | An approved outside caterer paid directly by the renter. |
| Clearance | A verified volunteer requirement (training, background check, driver verification) with expiry. |
| Prototype I / Prototype II | The submitted Figma prototype (I) and its revised copy (II) with step-by-step service flows, service-state screens, and the refreshed color system (WBS 15). |
| Must / Should / Could | Required / important but deferrable / nice to have. |
| COTS | Commercial off-the-shelf. |
| FR / NFR | Functional requirement / non-functional requirement. |
| SSO | Single sign-on through Iowa State University. |
| WBS | Work Breakdown Structure (Scope Deliverables v4.9). |
| WCAG | Web Content Accessibility Guidelines. |
| TBD | To be determined; tracked in Appendix C. |
| Verify (verification method) | T = test, D = demonstration, I = inspection, A = analysis. |

## Appendix B: Analysis Models

### B.1 Service groups

Section 2.2 shows the service groups and how packages sit on top of the core services, which share the common services and the backend.

### B.2 Narrative traceability (completeness)

Every feature in the project narrative [12] is covered:

| Project narrative | Requirements | Prototype II screens |
|---|---|---|
| An interactive website for “Best Community Service” | UI-1 to UI-8, FR-11.1 to FR-11.9 | 01 Home, 02 Services, all flows |
| Small fees for some services; others free | FR-2.4, FR-3.4, FR-12.4, BR-4 | 41e, 42c |
| Relies on volunteers to provide some services | FR-7.1 to FR-7.6, FR-3.7, FR-4.3, FR-5.3 | 09, 60–63 |
| Paid full-time and part-time employees manage the business and run the services | FR-9.1 to FR-9.9, FR-10.8, FR-10.13 | 50–59 (staff screens are optional in the prototype) |
| Donations from known and anonymous donors | FR-6.1 to FR-6.5, BR-5 | 07 Give |
| Large spaces for weddings, community meetings, and funerals | FR-2.1 to FR-2.5, FR-2.9, FR-2.10 | 06 Rooms, 41a–41g |
| Rental service for equipment needed for events | FR-2.6 | 10 Equipment, 41c |
| Catering services | FR-2.7, FR-2.8, FR-10.4 | 11 Catering, 41c |
| Spanish, arts and crafts, and painting classes given by volunteers | FR-3.1 to FR-3.8 | 04 Classes, 42a–42e |
| Home care for the elderly and handicapped | FR-5.1 to FR-5.8 | 08 Home Care, 44a–44d |
| Shuttle and ride services | FR-4.1 to FR-4.8 | 05 Transportation, 43a–43d, 55e |
| Home page, list of services, login page, service details, how to request a service [12] | UI-2, FR-11.6, FR-12.1 | 01, 02, 03 Login, core pages, flows |

### B.3 Features added as customer Needs (conciseness)

The narrative is the customer’s Wants. Each feature below goes beyond it and was added as a Need because it serves a narrative feature; no unrelated service was added.

| Feature | Why it is needed |
|---|---|
| Community Events as its own service | The building hosts social events; most events need registration and check-in whether or not they need a room. |
| Packages (4.2) | Narrative services naturally go together (a class and a ride to it, a room and its catering); one request saves the community time. |
| Organizations directory and pages | Student organizations and campus centers host the events and supply the volunteers the narrative relies on. |
| Community needs board | Lets neighbors ask for the home care and volunteer help the narrative describes. |
| Contact requests, organization contact, and share-and-embed | Lets neighbors and partners start a conversation before anything is scheduled, gives each organization one place for its contact details, and lets partners show public events on their own sites; forms stay on this site, so contact data and sign-in stay protected. |
| Dues tracking | Organization pages already link dues to the Marketplace (FR-8.2); recording paid, unpaid, waived, and pending status, with the source and time paid, helps treasurers without the platform handling money. Kept to four statuses. |
| Reporting, event reports, awards, and the Organization Spotlight | Gives paid employees what they need to manage the business, and rewards the volunteers and partner organizations the narrative relies on; rankings per member keep it fair to small groups. |
| Multi-station check-in and public kiosk | Large events at the building need fast, private check-in. |
| Legacy data migration | Keeps the organization’s past events history from its current Makerspace Tracker. |

### B.4 Traceability summary

| Section | Service | Requirements | Must | WBS |
|---|---|---|---|---|
| 3.2.1 | Community Events | 25 | 20 | 1 |
| 3.2.2 | Rooms | 10 | 8 | 2 |
| 3.2.3 | Classes | 8 | 7 | 3 |
| 3.2.4 | Transportation | 8 | 8 | 4 |
| 3.2.5 | Home Care | 8 | 8 | 5 |
| 3.2.6 | Donations and Giving (supporting) | 5 | 4 | 6 |
| 3.2.7 | Volunteering (supporting) | 6 | 5 | 7 |
| 3.2.8 | Organizations & Partners (supporting) | 13 | 5 | 8 |
| 3.2.9 | Reporting, Impact & Awards (supporting) | 12 | 7 | 9 |
| 3.2.10 | Packages (composite services) | 17 | 15 | 10 |
| 3.2.11 | Common Utilities (COTS) | 10 | 8 | 11 |
| 3.2.12 | Platform Services | 5 | 5 | 12 |
| 3.2.13 | Data Migration | 1 | 1 | 13 |

## Appendix C: To Be Determined List

| ID | Open issue |
|---|---|
| TBD-1 | Confirm Best Community Service can use the Student Organization Marketplace and an ISU Foundation designation. |
| TBD-2 | Confirm how catering vendors are approved and listed, and whether any vendor fees pass through the platform. |
| TBD-3 | Confirm Home Care clearance rules (in-home vs. outdoor tasks) and liability coverage for volunteers. |
| TBD-4 | Confirm Student Engagement lead times and our proposed adviser step, including for room-linked pending events. |
| TBD-5 | Confirm with the Pappajohn Center for Entrepreneurship and the Student Innovation Center what they want on their org pages; the prototype uses example content. |
| TBD-6 | Schedule the Map / Location utility (currently backlog). |
| TBD-7 | Confirm with the instructor which prototype is graded; Prototype II is the current design and Prototype I is kept as submitted. |
| TBD-8 | Choose the email and text-message providers for notifications (SI-4). |
| TBD-9 | Confirm room booking tiers, booking windows, and daily limits (FR-2.9, FR-2.10). |
| TBD-10 | Confirm with ISU Student Engagement whether student organizations already track rosters or dues in an ISU system, and how Clover Flex and cash payments are deposited and reconciled (FR-8.8 to FR-8.10). |
| TBD-11 | Confirm ISU web policy for embedding the events widget on partner websites (frames, branding, and accessibility review). |

## Approval

| Role | Signature / Date |
|---|---|
| Project Manager (Group 7) | Signature: ______________________    Date: __________ |
| Instructor / Customer | Signature: ______________________    Date: __________ |
