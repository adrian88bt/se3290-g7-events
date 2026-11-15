---
title: "Best Community Service – Planned Features for Stakeholders"
subtitle: "SE 3290 Group 7 · Iowa State University"
date: "Version 1.5 · As of November 14, 2026 · Prepared by Adrian Thongsavath"
---

## At a glance

Best Community Service will get one website where neighbors can find events, book rooms, take classes, get free rides, and request help at home, and where staff run all of it. Planning is complete through the working prototype; the full build is planned for January to May 2027, with go-live on May 7, 2027.

- **Five core services:** Community Events, Rooms, Classes, Transportation, and Home Care.
- **Five packages** that combine services into one request, such as an event plus a ride.
- **Supporting services:** giving, volunteering, organization pages, and reporting.
- **Staff tools:** role-based views, multi-station event check-in, attendance, and reports.
- **Status:** every feature below is shown in the clickable Figma prototype (Prototype II) and specified in SRS v4.3. Nothing is built in production yet.

This document reflects the plan as of November 14, 2026 (Scope Deliverables v4.9, SRS v4.3).

## Who it serves

| Group | What they can do |
| --- | --- |
| Community members | Find and register for events, book rooms, enroll in classes, request free rides and home help, and track everything on one dashboard. ISU or community account. |
| Donors | Give through the ISU Foundation, by name or anonymously, and offer in-kind donations. |
| Volunteers | Sign up to teach, drive neighbors, do home-help jobs, or staff events; log verified hours and download a service transcript. |
| ISU student organizations and advisers | Post events, run an organization page, sign up groups for volunteer jobs, and adopt recurring services. |
| Campus centers (Pappajohn Center, Student Innovation Center) | Post workshops and open houses and run their own organization page. |
| Service coordinators | Run Rooms, Classes, Transportation, Home Care, and Volunteers day to day: approvals, matching, check-in, and attendance. |
| Finance Manager and Program Director | Approve fees, gifts, sponsorships, and staff events; see organization-wide reports. |
| ISU Student Engagement | Authorize student-organization events and set organization status. |

## Core services

Each core service has a page with listings, a step-by-step request flow (details, your information, review, confirmation), and the packages that include it.

| Service | What people can do | Key rules | Cost |
| --- | --- | --- | --- |
| Community Events | Browse and filter events by organization and category; register with guests; check in at any station by ISU card, NetID, QR code, or name; post an event. | An event is either “No room needed” or held as a “Pending room” draft until its room booking is confirmed, then publishes automatically. Student-org events follow Student Engagement approval. | Mostly free |
| Rooms | See rooms by date, size, and type; pick an open time; add equipment and an approved caterer; request the booking. | No double-booking; a booking is confirmed only after the rental agreement is accepted and the fee is paid on the ISU Marketplace. Caterers show allergen information. | Rental fee |
| Classes | Browse classes (Spanish, arts and crafts, painting); enroll or join a waitlist; add rides to every session. | Waitlist moves up in order; a paid seat is held while the fee is paid. | Free or small fee |
| Transportation | Request a ride for yourself or someone else, pick a pickup time, add a return trip and mobility needs, and follow the ride status. | Drivers are cleared volunteers; a driver can never be double-booked. Event hosts and class organizers can also offer a free shuttle for their own event or class. | Free |
| Home Care | Request yard work, friendly visits, chores, or errands, for yourself or someone else, with access notes and preferred dates. | Address and access notes are seen only by the coordinator and matched, cleared volunteers; in-home jobs need a background check. | Free |

## Packages

A package turns several services into one request. Each package card shows which services it combines and what you get, and the package is also offered inside the normal flow, for example “Reserve a seat on the event shuttle” while registering. After you submit, the package shows as one item with each part’s status. If one part cannot be filled, such as no driver being free, the person is told before confirming and can keep the rest.

| Package | Combines | Steps |
| --- | --- | --- |
| Community Event + Transportation | Events, Transportation | Register, reserve a seat on the host’s shuttle, confirm (only for events whose host offers a shuttle) |
| Host an Event | Rooms, Events, catering | Book a room, publish the event when the booking is confirmed, add catering |
| Room + Catering | Rooms, approved caterer | Book a room, choose a caterer, confirm |
| Class + Transportation | Classes, Transportation | Enroll, pick a pickup time, confirm (for classes that offer transportation) |
| Errand Run | Home Care, Transportation | Request home help, add a ride to the store or appointment, confirm |

## Supporting services and organizations

- **Give:** a separate page that links to the ISU Foundation designation and FundISU campaigns with goal and progress; in-kind offers reviewed by the Finance Manager; sponsorships held until the Foundation approves; anonymous donors never shown.
- **Volunteering:** an opportunity board of shifts across all services, individual and group sign-up, clearance checks with expiry reminders, verified hours, and a downloadable service transcript.
- **Organizations:** a searchable directory of student organizations and campus centers, and a page for each with events, volunteer roles, news, and dues by Marketplace link. Prototype pages: Asian Student Union, Japanese Association, Engineers Without Borders, Pappajohn Center for Entrepreneurship, and Student Innovation Center (example content).
- **Community needs:** neighbors and partners post needs and projects, such as leaf raking for a senior; volunteers sign up alone or as a group and see their impact.
- **Organization spotlight:** each semester the site celebrates the organization of the semester and winners in categories such as Best Event and Most Volunteer Hours, with a leaderboard that also ranks by hours per member so small clubs can compete. Anyone can nominate a club for Best Event or Best Partnership, and winners get a badge on their page.
- **Reporting and awards:** service dashboards, volunteer and organization impact, financial summaries, exports, and a Community Impact Award cycle.

## Staff tools

- **Role-based views:** a staff portal for each coordinator, the Finance Manager, the Program Director, Student Engagement, organization officers, advisers, and the system administrator, each showing only what that role may see and a role-filtered calendar.
- **Multi-station event check-in:** one event can have several check-in stations (for example a main entrance, food trucks, crafts, and a volunteer desk), each with its own kiosk and QR code. A person counts once toward unique attendees however many stations they visit.
- **Check-in statistics:** totals, unique attendees, per-station counts, hourly buckets, and major, classification, and college breakdowns, filtered by station and exportable to CSV.
- **Attendance and reports:** attendance per session with audited corrections, and weekly, monthly, and yearly reports by service, emailed on a schedule.

- **Organization admin portal:** student organization officers and staff get a dashboard, an event builder (7 steps), a calendar, their org page editor, and organization analytics, with a sidebar where they pin favorite pages.
- **Get in touch before planning:** anyone can send a short request with their contact information to host, co-host, or help with an event. The organization or our Events Coordinator replies within 3 business days, and nothing is scheduled until both sides agree.
- **Organization contact and your membership:** each organization page has a Contact tab with its email, meetings, and officers’ role inboxes, and members see a private card with their role, dues, and hours for that organization.
- **Share on other websites:** organizations can put a small list of their upcoming events on their own website, share a calendar feed, and use link buttons that open registration here. Embedded forms are a future idea.
- **Co-hosts and collaborators:** when building an event, organizers can invite other organizations as co-hosts and individual collaborators with the right level of access — edit, check-in only, or view only. Event forms keep setup needs and promotion choices separate, with private special notes for staff and co-hosts.
- **Dues tracking for organizations:** treasurers see who has paid, not paid, been waived, or is pending, and how each person paid — online on the ISU Marketplace, by card on the club’s Clover Flex terminal, or in cash — with the date and time. Members see only their own status, and dues never stop anyone from volunteering.
- **Notifications for organization admins:** one screen for approvals, room bookings, volunteer sign-ups, payments, and messages, each with a button to act on it.
- **Public kiosk and event reports:** a kiosk anyone walks past shows only the event name and a check-in field (counts and settings need a staff PIN), and a report is created automatically when each event ends.

## Shared features, accessibility, privacy, and payments

- **Calendar:** one community calendar with month, week, day, and list views, color-coded by service with a legend; personal and staff calendars.
- **Navigation:** a short header with Services (all five services and the packages in one menu), Organizations, Calendar, and Get Involved; each service page has tabs to switch services and to reach its sections.
- **Personal dashboard:** volunteer hours against a semester goal (verified and pending), the organizations you belong to with your role and dues status, a one-click way into the admin portal for officers, and a calendar with a date and time picker.
- **Search and notifications:** site-wide search across services and organizations; email, text, and in-app notifications for every request and status change.
- **Sign-in:** ISU single sign-on for NetID users; email-verified accounts for everyone else.
- **Accessibility:** WCAG 2.1 AA, including keyboard use and screen-reader support on the calendar; every text in Prototype II passes the contrast check.
- **Brand:** ISU cardinal and gold with ISU browns; neutral page backgrounds; status colors always paired with words.
- **Privacy and safety:** home-help addresses and volunteer clearance documents restricted and audited; FERPA for student data; only cleared volunteers drive, teach, or work inside homes.
- **Payments:** the platform never stores card data; fees go through the ISU Student Organization Marketplace and gifts through the ISU Foundation.

## Timeline

![Project timeline: phases and milestones, September 2026 to May 2027](images/stakeholder-timeline.png)

Planning and the working prototype finish this semester; the build runs from January 11 to May 7, 2027, and the project closes on May 14, 2027.

## Version history

| Version | Date | Changes |
| --- | --- | --- |
| 1.5 | November 14, 2026 | Adds Get in touch requests, organization contact and member view, and share-and-embed tools; references SRS v4.3 and Scope Deliverables v4.9. |
| 1.4 | November 14, 2026 | Adds dues tracking, the improved personal dashboard, and event co-hosts and collaborators; references SRS v4.3 and Scope Deliverables v4.9. |
| 1.3 | November 13, 2026 | Adds the organization spotlight, nominations, award badges, and admin notifications; references SRS v4.3 and Scope Deliverables v4.9. |
| 1.2 | November 13, 2026 | References SRS v4.3 (IEEE SRS template) and Scope Deliverables v4.9. |
| 1.1 | November 13, 2026 | Shuttle renamed Transportation, with organizer-run shuttles for events and classes; clearer packages; Services menu and page tabs; community event proposals; room booking tiers and limits; calendar search; organization admin portal, public kiosk, event reports, and community needs. |
| 1.0 | November 13, 2026 | First version, from Scope Deliverables v4.4 and SRS v3.5. |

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

**Not included:** medical care, payroll and HR, card processing, native mobile apps, in-house catering, and, for later, the Map / Location feature, embedded forms on other websites, and a public data API (backlog).

- **Clickable prototype (Prototype II):** [open in Figma](https://www.figma.com/proto/mH0A5nFufdfWwxz2kDrHtn/Best-Community-Service?node-id=284-6775&starting-point-node-id=284%3A6775&scaling=min-zoom&content-scaling=fixed)
- **Requirements:** Software Requirements Specification v4.3 (IEEE SRS template), 128 functional requirements.
- **Scope:** Scope Deliverables v4.9, WBS with 210 elements.
- **Schedule:** ClickUp project schedule (Gantt chart) with milestones, dependencies, and owners.

Questions or feedback: contact Group 7.
