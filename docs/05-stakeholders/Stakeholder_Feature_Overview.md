---
title: "Best Community Service – Planned Features for Stakeholders"
subtitle: "SE 3290 Group 7 · Iowa State University"
date: "As of November 13, 2026 · Prepared by Adrian Thongsavath"
---

## At a glance

Best Community Service will get one website where neighbors can find events, book rooms, take classes, get free rides, and request help at home, and where staff run all of it. Planning is complete through the working prototype; the full build is planned for January to May 2027, with go-live on May 7, 2027.

- **Five core services:** Community Events, Rooms, Classes, Shuttle, and Home Care.
- **Five packages** that combine services into one request, such as an event plus a ride.
- **Supporting services:** giving, volunteering, organization pages, and reporting.
- **Staff tools:** role-based views, multi-station event check-in, attendance, and reports.
- **Status:** every feature below is shown in the clickable Figma prototype (Prototype II) and specified in SRS v3.5. Nothing is built in production yet.

This document reflects the plan as of November 13, 2026 (Scope Deliverables v4.4, SRS v3.5).

## Who it serves

| Group | What they can do |
| --- | --- |
| Community members | Find and register for events, book rooms, enroll in classes, request free rides and home help, and track everything on one dashboard. ISU or community account. |
| Donors | Give through the ISU Foundation, by name or anonymously, and offer in-kind donations. |
| Volunteers | Sign up to teach, drive neighbors, do home-help jobs, or staff events; log verified hours and download a service transcript. |
| ISU student organizations and advisers | Post events, run an organization page, sign up groups for volunteer jobs, and adopt recurring services. |
| Campus centers (Pappajohn Center, Student Innovation Center) | Post workshops and open houses and run their own organization page. |
| Service coordinators | Run Rooms, Classes, Shuttle, Home Care, and Volunteers day to day: approvals, matching, check-in, and attendance. |
| Finance Manager and Program Director | Approve fees, gifts, sponsorships, and staff events; see organization-wide reports. |
| ISU Student Engagement | Authorize student-organization events and set organization status. |

## Core services

Each core service has a page with listings, a step-by-step request flow (details, your information, review, confirmation), and the packages that include it.

| Service | What people can do | Key rules | Cost |
| --- | --- | --- | --- |
| Community Events | Browse and filter events by organization and category; register with guests; check in at any station by ISU card, NetID, QR code, or name; post an event. | An event is either “No room needed” or held as a “Pending room” draft until its room booking is confirmed, then publishes automatically. Student-org events follow Student Engagement approval. | Mostly free |
| Rooms | See rooms by date, size, and type; pick an open time; add equipment and an approved caterer; request the booking. | No double-booking; a booking is confirmed only after the rental agreement is accepted and the fee is paid on the ISU Marketplace. Caterers show allergen information. | Rental fee |
| Classes | Browse classes (Spanish, arts and crafts, painting); enroll or join a waitlist; add rides to every session. | Waitlist moves up in order; a paid seat is held while the fee is paid. | Free or small fee |
| Shuttle | Request a ride for yourself or someone else, pick a pickup time, add a return trip and mobility needs, and follow the ride status. | Drivers are cleared volunteers; a driver can never be double-booked. | Free |
| Home Care | Request yard work, friendly visits, chores, or errands, for yourself or someone else, with access notes and preferred dates. | Address and access notes are seen only by the coordinator and matched, cleared volunteers; in-home jobs need a background check. | Free |

## Packages

A package turns several services into one request. If one part cannot be filled, such as no driver being free, the person is told before confirming and can keep the rest.

| Package | Combines | Steps |
| --- | --- | --- |
| Community Event + Shuttle | Events, Shuttle | Register, add a ride, confirm |
| Host an Event | Rooms, Events, catering | Book a room, publish the event when the booking is confirmed, add catering |
| Room + Catering | Rooms, approved caterer | Book a room, choose a caterer, confirm |
| Class + Shuttle | Classes, Shuttle | Enroll, pick a pickup time, confirm |
| Errand Run | Home Care, Shuttle | Request home help, add a ride to the store or appointment, confirm |

## Supporting services and organizations

- **Give:** a separate page that links to the ISU Foundation designation and FundISU campaigns with goal and progress; in-kind offers reviewed by the Finance Manager; sponsorships held until the Foundation approves; anonymous donors never shown.
- **Volunteering:** an opportunity board of shifts across all services, individual and group sign-up, clearance checks with expiry reminders, verified hours, and a downloadable service transcript.
- **Organizations:** a searchable directory of student organizations and campus centers, and a page for each with events, volunteer roles, news, and dues by Marketplace link. Prototype pages: Asian Student Union, Japanese Association, Engineers Without Borders, Pappajohn Center for Entrepreneurship, and Student Innovation Center (example content).
- **Reporting and awards:** service dashboards, volunteer and organization impact, financial summaries, exports, and a Community Impact Award cycle.

## Staff tools

- **Role-based views:** a staff portal for each coordinator, the Finance Manager, the Program Director, Student Engagement, organization officers, advisers, and the system administrator, each showing only what that role may see and a role-filtered calendar.
- **Multi-station event check-in:** one event can have several check-in stations (for example a main entrance, food trucks, crafts, and a volunteer desk), each with its own kiosk and QR code. A person counts once toward unique attendees however many stations they visit.
- **Check-in statistics:** totals, unique attendees, per-station counts, hourly buckets, and major, classification, and college breakdowns, filtered by station and exportable to CSV.
- **Attendance and reports:** attendance per session with audited corrections, and weekly, monthly, and yearly reports by service, emailed on a schedule.

## Shared features, accessibility, privacy, and payments

- **Calendar:** one community calendar with month, week, day, and list views, color-coded by service with a legend; personal and staff calendars.
- **Search and notifications:** site-wide search across services and organizations; email, text, and in-app notifications for every request and status change.
- **Sign-in:** ISU single sign-on for NetID users; email-verified accounts for everyone else.
- **Accessibility:** WCAG 2.1 AA, including keyboard use and screen-reader support on the calendar; every text in Prototype II passes the contrast check.
- **Brand:** ISU cardinal and gold with ISU browns; neutral page backgrounds; status colors always paired with words.
- **Privacy and safety:** home-help addresses and volunteer clearance documents restricted and audited; FERPA for student data; only cleared volunteers drive, teach, or work inside homes.
- **Payments:** the platform never stores card data; fees go through the ISU Student Organization Marketplace and gifts through the ISU Foundation.

## Timeline

![Project timeline: phases and milestones, September 2026 to May 2027](images/stakeholder-timeline.png)

Planning and the working prototype finish this semester; the build runs from January 11 to May 7, 2027, and the project closes on May 14, 2027.

## Decisions we need from stakeholders

| # | Decision | Who can answer |
| --- | --- | --- |
| OI-1 | Can Best Community Service use the ISU Student Organization Marketplace and an ISU Foundation designation? | Best Community Service, ISU |
| OI-2 | How are catering vendors approved and listed, and do any vendor fees pass through the platform? | Best Community Service |
| OI-3 | Home Care clearance rules (in-home vs. outdoor jobs) and volunteer liability coverage. | Best Community Service, ISU |
| OI-4 | Student Engagement lead times and the proposed adviser approval step, including for pending-room events. | ISU Student Engagement |
| OI-5 | What the Pappajohn Center and the Student Innovation Center want on their organization pages. | Both centers |
| OI-6 | When to schedule the Map / Location feature (currently backlog). | Best Community Service |
| OI-8 | Which email and text-message providers to use for notifications. | Best Community Service |

## Out of scope, and where to see more

**Not included:** medical care, payroll and HR, card processing, native mobile apps, in-house catering, and the Map / Location feature (backlog).

- **Clickable prototype (Prototype II):** [open in Figma](https://www.figma.com/proto/mH0A5nFufdfWwxz2kDrHtn/Best-Community-Service?node-id=284-6775&starting-point-node-id=284%3A6775&scaling=min-zoom&content-scaling=fixed)
- **Requirements:** Software Requirements Specification v3.5 (IEEE 830 format), 90 functional requirements.
- **Scope:** Scope Deliverables v4.4, WBS with 186 elements.
- **Schedule:** ClickUp project schedule (Gantt chart) with milestones, dependencies, and owners.

Questions or feedback: contact Group 7.
