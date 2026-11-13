# Software Requirements Specification

**Best Community Service Platform**  
SE 3290: Software Project Management · Group 7 · Iowa State University  
Version 3.7 (Draft) — November 13, 2026  
Prepared in the format of IEEE Std 830-1998 and ISO/IEC/IEEE 29148:2018

## Revision History

| Version | Date | Description | Author |
|---|---|---|---|
| 3.0 | October 27, 2026 | Reorganized around five core services, common utilities, and packages. | Group 7 |
| 3.1 | October 27, 2026 | Shuttle as a volunteer-driver service; ISU club examples; staff check-in, attendance, and period reports. | Group 7 |
| 3.2 | October 28, 2026 | Community Events becomes a core service linked to Rooms by “Pending room”; Donations becomes a supporting Give service; a package for every core service; Organizations directory and org pages. | Group 7 |
| 3.3 | October 29, 2026 | Multi-station event check-in and per-station statistics (FR-1.9 to FR-1.14). | Group 7 |
| 3.4 | November 10, 2026 | Prototype II: step-by-step request flows (FR-11.6), contrast targets (NFR-8), 60-30-10 color rules (NFR-9), OI-7. | Group 7 |
| 3.5 | November 12, 2026 | Restructured to the IEEE 830 / ISO/IEC/IEEE 29148 outline: references, product perspective, user characteristics, constraints, apportioning, external interface requirements, verification methods, and quality attributes. NFR-9 allows ISU secondary colors for status badges; adds NFR-12 Portability. | Group 7 |
| 3.6 | November 13, 2026 | Benchmarked against the Student Innovation Center’s LibCal and event request process [11]: community event proposals and review times (FR-1.15 to FR-1.19), room booking tiers, windows, and daily limits (FR-2.9, FR-2.10), featured org programs (FR-8.7), calendar search and filters (FR-11.9); FR-2.3 and FR-11.4 revised; OI-9. | Group 7 |
| 3.7 | November 13, 2026 | Shuttle renamed Transportation; an organizer-run shuttle for an event or class (FR-4.8); package cards, in-flow package offers, and grouped package status (FR-10.10 to FR-10.12); header navigation, service tabs, and page tabs (UI-7, UI-8); public kiosk mode (FR-1.20), community needs (FR-7.5, FR-7.6), event reports and organization analytics (FR-9.8, FR-9.9), and the organization admin portal and shared event builder (FR-10.13, FR-10.14); traced to Scope Deliverables v4.5. | Group 7 |

## 1. Introduction

### 1.1 Purpose

This document specifies the software requirements of the Best Community Service Platform (WBS 14.2 in Scope Deliverables v4.5). It is the agreement between Group 7 and the customer on what the system shall do, and the baseline for design, the working prototype, testing, and change control. Its readers are the customer and instructor, the Group 7 project team (developers, designers, and testers), and Iowa State University stakeholders such as Student Engagement.

### 1.2 Scope

An interactive website for Best Community Service, a non-profit that supports the local community from its own building. Five core services — Community Events, Rooms, Classes, Transportation, and Home Care — share common utilities (Calendar, List, Form, Search, Notifications), and each core service has at least one package. Events and rooms are separate but linked: an event needs no room, or it waits as “Pending room” until its booking is confirmed. Donations are a separate Give service. An Organizations directory and org pages cover ISU student organizations such as the Asian Student Union and the Japanese Association and campus centers such as the Pappajohn Center for Entrepreneurship and the Student Innovation Center. Fees and donations link out to the ISU Student Organization Marketplace and ISU Foundation. Map/Location is backlog.

The platform shall let the community find and request services in under three minutes, prevent double-booking of rooms, vehicles, volunteers, and equipment, keep requester data private, and give staff role-filtered dashboards and reports. It does not include medical care, payroll, card processing, native mobile apps, or in-house catering operations.

### 1.3 Definitions, Acronyms, and Abbreviations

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
| WBS | Work Breakdown Structure (Scope Deliverables v4.5). |
| WCAG | Web Content Accessibility Guidelines. |
| TBD | To be determined; tracked as an open issue in Appendix A. |
| Verify (verification method) | T = test, D = demonstration, I = inspection, A = analysis. |

### 1.4 References

| ID | Document |
|---|---|
| [1] | IEEE Std 830-1998, IEEE Recommended Practice for Software Requirements Specifications. |
| [2] | ISO/IEC/IEEE 29148:2018, Systems and software engineering – Life cycle processes – Requirements engineering. |
| [3] | Group 7, Scope Deliverables v4.5 (Scope Statement, WBS, WBS Dictionary, Appendices A–D), November 13, 2026. |
| [4] | Group 7, Best Community Service working prototype, Figma, Prototype I and Prototype II. |
| [5] | Iowa State University, Web Style and Story Guide. |
| [6] | W3C, Web Content Accessibility Guidelines (WCAG) 2.1. |
| [7] | OWASP, Application Security Verification Standard (ASVS) 4.0. |
| [8] | U.S. Department of Education, Family Educational Rights and Privacy Act (FERPA). |
| [9] | Iowa State University Student Engagement, student organization recognition and event authorization policies. |
| [10] | Makerspace Tracker (MST v1) event tap-in and event statistics pages (legacy system). |
| [11] | Group 7, How the Student Innovation Center Hosts Events (benchmark research), November 13, 2026. |

### 1.5 Overview

Section 2 describes the product as a whole: its context, functions, users, constraints, and assumptions. Section 3 states the specific requirements: external interfaces, functional requirements by service, performance, design constraints, and quality attributes. Each requirement has a unique ID, a priority (Must, Should, or Could), a verification method, and a trace to the WBS. Appendix A lists open issues; Appendix B summarizes traceability.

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

### 2.2 Product Functions

| # | Service | Description |
|---|---|---|
| 1 | Community Events (core) | Events from student orgs, campus centers, staff, and neighbors, with or without a room; a room-linked event waits as “Pending room” until its booking is confirmed. |
| 2 | Rooms (core) | Room and hall rental with equipment and third-party catering add-ons; a booking can be posted as a public event. |
| 3 | Classes (core) | Spanish, arts and crafts, and painting classes taught by volunteers. |
| 4 | Transportation (core) | Free rides given by volunteer drivers — to classes, appointments, errands, and events; organizers can also offer a shuttle for their event or class. |
| 5 | Home Care (core) | Volunteer help at home: yard work like raking leaves, chores, errands, visits. |
| 6 | Donations and Giving (supporting) | Separate Give page: ISU Foundation giving, FundISU campaigns, in-kind gifts, sponsorships. |
| 7 | Volunteering (supporting) | The volunteer workforce behind events, classes, rides, and home help. |
| 8 | Organizations & Partners (supporting) | Organizations directory and org pages for ISU student orgs (e.g., Asian Student Union, Japanese Association, Engineers Without Borders) and campus centers (e.g., Pappajohn Center for Entrepreneurship, Student Innovation Center). |
| 9 | Reporting, Impact & Awards (supporting) | Dashboards; staff check-in and attendance pages; weekly/monthly/yearly reports; impact, finances, Community Impact Award. |
| 10 | Packages (composite) | Community Event + Transportation; Host an Event; Room + Catering (third-party vendor); Class + Transportation; Errand Run; request hub; staff role views. |
| 11 | Common utilities (COTS) | Calendar (month → week/day/list), List, Form, Search, Notifications. |
| 12 | Platform services | SSO, permissions, audit, API, jobs, payment link-out, scheduling engine. |

### 2.3 User Characteristics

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

### 2.4 Design and Implementation Constraints

- **Technology stack:** Backend: Django 5.2 LTS + Django REST Framework 3.15; Frontend: Next.js 15 (React 19) + MUI v6 + TypeScript; Database: PostgreSQL 17 (pgvector, btree_gist); Cache / jobs: Redis 7 + Celery; State: Zustand; Testing: pytest + factory-boy, Vitest, Playwright; Infrastructure: Docker, Kubernetes (Helm), GitLab CI.
- **Policies:** ISU student organization recognition, event authorization, Marketplace, and Foundation policies [9]; FERPA for student data [8].
- **Brand and accessibility:** ISU Web Style and Story Guide [5] and WCAG 2.1 AA [6] (NFR-8, NFR-9).
- **Payments:** link-out only; the platform never stores or processes card data (NFR-7).
- **Security:** OWASP ASVS Level 2 [7] (NFR-4).

### 2.5 Assumptions and Dependencies

- Best Community Service is a recognized ISU campus organization (OI-1).
- Transportation, Home Care, and most Community Events are free; Rooms and some Classes charge fees; catering is paid to vendors directly.
- User roles and permissions follow Scope Deliverables v4.5, Appendices A–B.
- The platform depends on ISU SSO, the Student Organization Marketplace, the ISU Foundation designation, and an email and text-message provider being available (Appendix A, OI-1).
- Volunteer clearance rules (background checks, driver verification) are set by Best Community Service and ISU (OI-3).

### 2.6 Apportioning of Requirements

- **Release 1 (this project):** all Must requirements and the Should requirements in sections 3.2 to 3.5.
- **Later releases:** Could requirements such as personal iCal feeds (FR-11.4), and the Map / Location utility (backlog, OI-6).
- **Working prototype (WBS 15):** user-side screens only; back-office screens and backend data are out of scope for the graded prototype.

## 3. Specific Requirements

### 3.1 External Interface Requirements

#### 3.1.1 User Interfaces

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

#### 3.1.2 Hardware Interfaces

| ID | Requirement | Priority | Verify |
|---|---|---|---|
| HI-1 | Station kiosks shall accept ISU card taps from a USB card reader that acts as a keyboard (FR-1.10). | Must | T |
| HI-2 | Kiosks and staff devices should scan QR codes with the device camera. | Should | D |
| HI-3 | No other special hardware shall be required; the platform runs in a current web browser. | Must | I |

#### 3.1.3 Software Interfaces

| ID | Requirement | Priority | Verify |
|---|---|---|---|
| SI-1 | NetID sign-in shall use ISU single sign-on; other users use email-verified accounts (FR-12.1). | Must | T |
| SI-2 | Fees shall link out to the ISU Student Organization Marketplace and record the returned payment reference (FR-12.4). | Must | T |
| SI-3 | Donations shall link out to the ISU Foundation designation and FundISU campaigns (FR-6.1, FR-6.2). | Must | D |
| SI-4 | Notifications shall be sent through an email service and a text-message provider (provider TBD, OI-8). | Must | T |
| SI-5 | The system shall read legacy Makerspace Tracker events data through a one-time import (FR-13.1). | Must | T |
| SI-6 | The system could publish personal and per-service iCal feeds (FR-11.4). | Could | D |

#### 3.1.4 Communications Interfaces

| ID | Requirement | Priority | Verify |
|---|---|---|---|
| CI-1 | All traffic shall use HTTPS with TLS 1.2 or later (NFR-4). | Must | T |
| CI-2 | The frontend and backend shall communicate through a versioned REST API (/api/v1) documented in OpenAPI 3. | Must | I |
| CI-3 | Emails shall be sent over authenticated SMTP with SPF and DKIM. | Must | T |

### 3.2 Functional Requirements

110 functional requirements (92 Must), organized by service and traced to Scope Deliverables v4.5 [3]. Verification: T = test, D = demonstration, I = inspection, A = analysis.

#### 3.2.1 Community Events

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
| FR-1.17 | Event requests should include setup and promotion options: AV needs, signs or a banner, listing on the community calendar, and a request to be featured. | Should | T | 1.1.1, 2.3.1 |
| FR-1.18 | Each event page shall show its audience tags (for example All ages, Families, Seniors, ISU students) and category, and users shall filter events by audience. | Should | D | 1.3.1 |
| FR-1.19 | Event pages shall offer “Add to calendar” as an .ics file and a Google Calendar link; staff may mark events as Featured, and the Events page and calendar shall filter by Featured. | Should | T | 1.3.1, 11.1.4 |
| FR-1.20 | A public check-in kiosk shall show only the event name, an optional station name, and a check-in field; counts, lists, and settings shall require a staff PIN entered through a discreet lock button. | Must | T | 1.3.5 |

#### 3.2.2 Rooms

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
| FR-2.10 | Each room type shall have a booking window and a daily limit, enforced when booking; defaults are meeting rooms up to 30 days ahead and 3 hours a day per member, and review spaces up to 90 days ahead (OI-9). | Must | T | 2.2.3 |

#### 3.2.3 Classes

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

#### 3.2.4 Transportation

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

#### 3.2.5 Home Care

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

#### 3.2.6 Donations and Giving (supporting)

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-6.1 | The Give page shall be separate from the core services and link out to the ISU Foundation designation for Best Community Service. | Must | T | 6.1.1 |
| FR-6.2 | Campaigns should link to FundISU and show goal and progress. | Should | T | 6.1.2 |
| FR-6.3 | Members shall offer in-kind donations; the Finance Manager accepts or declines with a reason; accepted equipment goes to the room inventory. | Must | T | 6.2 |
| FR-6.4 | The system shall track sponsorship requests and block solicitation until the ISU Foundation corporate office approves. | Must | T | 6.3.1 |
| FR-6.5 | Gifts shall be recorded from Foundation reports; anonymous donors shall never be displayed. | Must | T | 6.4 |

#### 3.2.7 Volunteering (supporting)

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-7.1 | The opportunity board shall list shifts and jobs from Community Events, Classes, Transportation, and Home Care in list and calendar views. | Must | D | 7.1.1 |
| FR-7.2 | Members shall sign up for shifts they are cleared for; org officers shall sign up groups. | Must | T | 7.1.2 |
| FR-7.3 | The Volunteer Coordinator shall verify clearances; expiring clearances are flagged 30 days ahead. | Must | T | 7.2.2 |
| FR-7.4 | Only verified hours shall count; org advisers co-verify org hours; volunteers download a verified transcript. | Must | T | 7.3–7.4 |
| FR-7.5 | Neighbors and partners shall post community needs and projects for review; volunteers shall browse them and sign up alone or as a group, up to the open spots. | Must | T | 7.5 |
| FR-7.6 | Volunteers should see their own record (My volunteering) and a public Community impact page of verified hours and people helped. | Should | D | 7.5, 9.2 |

#### 3.2.8 Organizations & Partners (supporting)

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-8.1 | The system shall show a searchable Organizations directory of Active student orgs and campus centers, filterable by type (student orgs, campus centers, volunteer partners), with a type badge, summary, and next event on each card. | Must | D | 8.1.1 |
| FR-8.2 | Each organization shall have a page with upcoming events, volunteer roles, news and photos, about details, dues or fees by Marketplace link-out, and related organizations. | Must | D | 8.1.2 |
| FR-8.3 | Org officers and campus center staff should edit their own org page; changes to name and type require Student Engagement approval. | Should | T | 8.1.2, 8.3 |
| FR-8.4 | Student Engagement shall set each student org’s tier and renewal status; inactive orgs cannot host public events. | Must | T | 8.2 |
| FR-8.5 | Presidents shall assign officers; the database allows one President and one Treasurer at a time. | Must | T | 8.3 |
| FR-8.6 | Orgs should adopt recurring services that create shifts automatically — e.g., the Asian Student Union’s monthly leaf-raking day, a Japanese Association culture class, or a Pappajohn Center workshop. | Should | T | 8.4 |
| FR-8.7 | An org page should feature a recurring signature program (for example a Repair Café at the Student Innovation Center) with its next date, partners, volunteer roles, sign-up, and “Add to calendar”. | Should | D | 8.1.2, 8.4 |

#### 3.2.9 Reporting, Impact & Awards (supporting)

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

#### 3.2.10 Packages (composite services)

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

#### 3.2.11 Common Utilities (COTS)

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

#### 3.2.12 Platform Services

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-12.1 | NetID users sign in via ISU SSO; others use email-verified accounts; no ISU passwords stored. | Must | T | 12.1 |
| FR-12.2 | All endpoints enforce role-, org-, and service-scoped permissions server-side and deny by default. | Must | T | 12.2 |
| FR-12.3 | Sensitive actions are written to an append-only audit log. | Must | T | 12.3 |
| FR-12.4 | Fees link out to the Marketplace and donations to the ISU Foundation; references are recorded; no card data is stored. | Must | T | 12.10 |
| FR-12.5 | The scheduling engine prevents double-booking of rooms, vehicles, drivers, volunteers, and equipment and feeds the Calendar. | Must | T | 12.11 |

#### 3.2.13 Data Migration

| ID | Requirement | Priority | Verify | WBS |
|---|---|---|---|---|
| FR-13.1 | Legacy Makerspace Tracker events data shall be imported with idempotent commands and a reconciliation report. | Must | T | 13.1–13.3 |

### 3.3 Performance Requirements

| ID | Requirement | Verify |
|---|---|---|
| NFR-1 | p95 API under 300 ms with 200 concurrent users; month calendar renders in under 1.5 s. | T |
| NFR-2 | Horizontal scaling on Kubernetes for 1,000 concurrent users at peak events. | T |

### 3.4 Design Constraints

#### 3.4.1 Standards Compliance

| ID | Requirement | Verify |
|---|---|---|
| NFR-8 | WCAG 2.1 AA, including the calendar (keyboard navigation between days, screen-reader day summaries); text contrast of at least 4.5:1 (3:1 for large text) and 3:1 for controls; color is never the only cue (calendar chips have labels and a legend). | T |
| NFR-9 | ISU Web Style and Story Guide with a 60-30-10 color distribution: neutral backgrounds (about 60%), cardinal and burgundy brand areas with ISU browns (about 30%), and accents (about 10%). Buttons are cardinal with white text, or white with cardinal text on dark bands; gold only as a non-text accent, never next to black. ISU secondary colors (blue, navy, green, khaki) are used only for calendar service colors and status badges (for example, green for done, blue for in review, navy for in progress, brown for payment needed, cardinal for needs attention), each with text that meets NFR-8. Header with utility row and a white site bar (3–7 links); Oxford comma, no ampersands, spaced en dashes in site copy. | I |
| NFR-7 | No card data stored or processed; payments happen on Marketplace, Foundation, or vendor pages. | I |

#### 3.4.2 Other Constraints

See section 2.4 for the technology stack and policies the design shall follow.

### 3.5 Software System Attributes

| ID | Attribute | Requirement | Verify |
|---|---|---|---|
| NFR-3 | Reliability and availability | 99.5% uptime; daily backups (RPO ≤ 24 h, RTO ≤ 4 h); missed-job alerts and pending-event publishing keep running during deploys. | A |
| NFR-4 | Security | HTTPS (TLS 1.2+); OWASP ASVS Level 2; rate limiting; scanning in GitLab CI. | T |
| NFR-5 | Privacy | Home-help addresses and clearance documents restricted and audited; FERPA for student data; anonymous donors never exposed. | T |
| NFR-6 | Safety | No uncleared volunteer can drive riders, teach, or do in-home tasks. | T |
| NFR-10 | Usability | Any core service or package can be requested in under 3 minutes (UAT). | D |
| NFR-11 | Maintainability | Services use the shared utilities; coverage ≥ 80% backend / ≥ 70% frontend; Playwright E2E per core service and package. | A |
| NFR-12 | Portability | The system shall run in containers on any conformant Kubernetes cluster and support the two latest versions of Chrome, Edge, Firefox, and Safari on desktop and mobile. | T |

### 3.6 Other Requirements

- **Data migration:** see FR-13.1.
- **Legal:** FERPA for student data; anonymous donors are never displayed (FR-6.5, NFR-5).

## Appendix A: Open Issues (TBD List)

| ID | Issue |
|---|---|
| OI-1 | Confirm Best Community Service can use the Student Organization Marketplace and an ISU Foundation designation. |
| OI-2 | Confirm how catering vendors are approved and listed, and whether any vendor fees pass through the platform. |
| OI-3 | Confirm Home Care clearance rules (in-home vs. outdoor tasks) and liability coverage for volunteers. |
| OI-4 | Confirm Student Engagement lead times and our proposed adviser step, including for room-linked pending events. |
| OI-5 | Confirm with the Pappajohn Center for Entrepreneurship and the Student Innovation Center what they want on their org pages; the prototype uses example content. |
| OI-6 | Schedule the Map / Location utility (currently backlog). |
| OI-7 | Confirm with the instructor which prototype is graded; Prototype II is the current design and Prototype I is kept as submitted. |
| OI-8 | Choose the email and text-message providers for notifications (SI-4). |
| OI-9 | Confirm room booking tiers, booking windows, and daily limits (FR-2.9, FR-2.10). |

## Appendix B: Traceability Summary

| Section | Service | Requirements | Must | WBS |
|---|---|---|---|---|
| 3.2.1 | Community Events | 20 | 15 | 1 |
| 3.2.2 | Rooms | 10 | 8 | 2 |
| 3.2.3 | Classes | 8 | 7 | 3 |
| 3.2.4 | Transportation | 8 | 8 | 4 |
| 3.2.5 | Home Care | 8 | 8 | 5 |
| 3.2.6 | Donations and Giving (supporting) | 5 | 4 | 6 |
| 3.2.7 | Volunteering (supporting) | 6 | 5 | 7 |
| 3.2.8 | Organizations & Partners (supporting) | 7 | 4 | 8 |
| 3.2.9 | Reporting, Impact & Awards (supporting) | 9 | 7 | 9 |
| 3.2.10 | Packages (composite services) | 14 | 12 | 10 |
| 3.2.11 | Common Utilities (COTS) | 9 | 8 | 11 |
| 3.2.12 | Platform Services | 5 | 5 | 12 |
| 3.2.13 | Data Migration | 1 | 1 | 13 |

## Approval

| Role | Signature / Date |
|---|---|
| Project Manager (Group 7) | Signature: ______________________    Date: __________ |
| Instructor / Customer | Signature: ______________________    Date: __________ |
