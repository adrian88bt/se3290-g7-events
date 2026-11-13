---
title: "How the Student Innovation Center Hosts Events"
subtitle: "Benchmark research for Best Community Service · SE 3290 Group 7"
date: "Version 1.0 · As of November 13, 2026 · Prepared by Adrian Thongsavath"
---

## Summary

The Student Innovation Center (SICTR) splits event hosting across three tools: LibCal for quick room bookings, a staff-reviewed Event Request Form for real events, and a website Events Calendar for promotion. LibCal is used for spaces, not for running SICTR's own events.

- **LibCal books rooms only.** Standard meeting rooms (up to 10 people) open 30 days out; large conference rooms (10–20) open 7 days out; both cap at 3 hours a day.
- **Events go through a form, not self-service.** Event spaces such as the Atrium, Stepatorium, and Multipurpose Space are requested on the Event Request Form; staff reply with availability, and a request "does not guarantee a reservation."
- **One form covers the whole event.** It asks about space, technology, catering, calendar listing, signage, tours, and building partners in one request.
- **Promotion is separate.** Events appear on the website Events Calendar (List and Month views, search, tags); a listing is opt-in on the request form.
- **Partner events use the Library's LibCal calendar.** The ISU Repair Café appeared on the University Library's LibCal event calendar, co-sponsored by SICTR.

For Best Community Service, this confirms our split of Rooms and Community Events, and suggests adding a reviewed "Host an event" request with add-ons, like SICTR's form.

## Official websites

The center's site, [sictr.iastate.edu](https://sictr.iastate.edu/), groups everything about events under one menu, **Reservations and Events**, and puts Room Reservations in the top utility bar too.

| Page | What it does |
| --- | --- |
| [Events Calendar](https://sictr.iastate.edu/events/) | Public listing with List and Month views, a "Find Events" search, a tag filter (for example Public, Student Innovation Center), and a "featured only" toggle |
| [Host an Event](https://sictr.iastate.edu/reservations-and-events/host-an-event/) | Lists event spaces and the Event Request Form; explains AV, catering, signage, tours, and partner options |
| [Room Reservations](https://sictr.iastate.edu/reservations-and-events/room-reservations/) | Room types and rules, with links into LibCal |
| [Student Organization Office Spaces](https://sictr.iastate.edu/reservations-and-events/student-organization-office/) | Office space for student organizations |
| [Innovation Programs](https://sictr.iastate.edu/innovation-programs/) | One page per signature program: Creativity Carnival, Applied AI Challenge, IGNITE Innovation Showcase, EXCITE! Open House, Repair Café, All Makers' Creation Contest |

Signature programs each get their own page with the date, what to bring, partners, and a volunteer sign-up note, for example the [Repair Café page](https://sictr.iastate.edu/innovation-programs/repair-cafe/). Large events such as IGNITE also have a [full schedule page](https://sictr.iastate.edu/programs-events/ignite-showcase/full-ignite-schedule). Some events are cross-posted to the university's [faculty and staff events listing](https://facultystaff.info.iastate.edu/event/ignite-innovation-showcase-2).

## How SICTR uses LibCal

SICTR runs its own LibCal site, [sictr-iastate.libcal.com](https://sictr-iastate.libcal.com/spaces?lid=15606&gid=38061&c=0), for self-service room and makerspace bookings. Bookings are open to all Iowa State students, faculty, and staff ([Room Reservations](https://sictr.iastate.edu/reservations-and-events/room-reservations/)).

| Space | Size | Limit | Opens | Booked in |
| --- | --- | --- | --- | --- |
| [Standard meeting rooms](https://sictr-iastate.libcal.com/spaces?lid=15606&gid=38061&c=0) | Up to 10 people | 3 hours a day | 30 days ahead | LibCal |
| [Large conference rooms](https://sictr-iastate.libcal.com/spaces?lid=15606&gid=52162) | 10–20 people | 3 hours a day | 7 days ahead | LibCal |
| Large rooms more than a week out, Atrium, Stepatorium, Multipurpose Space | Event size | Staff decide | Any time | [Event Request Form](https://sictr.iastate.edu/reservations-and-events/host-an-event/) |
| Launch Pad (4250) | Event size | Dean-level approval first | Any time | Event Request Form |
| Composites, Paint and Finishing, Letterpress Lab | Makerspace | Training required | — | LibCal locations on the same site |
| General classrooms and the auditorium | Class size | — | — | [FPM Room Scheduling](https://www.fpm.iastate.edu/roomscheduling/) |

**What the LibCal page offers:**

- Location tabs (meeting rooms, makerspaces, event areas) and categories (Standard, Large)
- A capacity filter (3–6 or 7–15 people)
- An availability grid with Available, Your Booking, and Unavailable/Padding states, and a "Submit Times" button
- A hard stop at the end of the bookable window, plus a tech-support email

Each bookable room also has an **electronic reservation panel** outside the door that shows and takes bookings ([Inside Iowa State, March 2025](https://inside.iastate.edu/article/2025/03/27/sicrooms)). Bookings are first come, first served unless made at least one business day ahead.

**Events on LibCal.** SICTR's own website calendar is not LibCal. Partner events can still appear on the University Library's LibCal calendar: the [ISU Repair Café listing](https://iastate.libcal.com/event/15425606) (Oct. 22, 2025, SICTR atrium) shows categories (Drop-in, Event), audiences (Public, Undergrads, ISU staff and others), sponsors, a contact, and "add to iCal or Google Calendar" buttons.

## The event journey

A meeting takes one step in LibCal; an event takes a form, a staff reply, a setup meeting, and an opt-in calendar listing.

![SICTR booking and event paths: meeting rooms are self-service; events go through staff review](images/sic-event-journey.png){width=6.5in}

None of the pages we read describe attendee registration on SICTR's own site; the Repair Café was listed as drop-in on the Library's LibCal calendar. Volunteers for signature programs sign up through a form posted on the program page.

## What applies to Best Community Service

SICTR's model mostly confirms our design. The main gap: SICTR makes people use three separate places (LibCal, a form, a calendar), and our platform can join them into one flow.

| SICTR practice | Our current design | Recommendation |
| --- | --- | --- |
| Small rooms self-booked in LibCal; events reviewed by staff | Rooms booking flow (41a–41g); events wait as "Pending room" | Keep. Add self-service tiers: small rooms book instantly, event spaces need review |
| Booking windows (30 days small, 7 days large) and a 3-hour daily cap | No windows or caps defined | Add booking-window and daily-limit rules to the SRS for Rooms |
| One Event Request Form covers space, AV, catering, signage, tours, partners, calendar listing | Host an Event package (room, publish, catering) and the event builder (55a–55g) | Add AV needs, signage, and "list on the calendar" to the builder and the community proposal form (64b) |
| Staff reply with availability; "does not guarantee a reservation" | 64c says "in review" | Keep, and say the response time (SICTR: Friday–Sunday requests wait until Monday) |
| Events Calendar with List and Month views, search, tags, featured filter | Calendar with search, filters, and four views | Add a "Featured" toggle and tag chips such as Public |
| Electronic panels outside each room | Multi-station kiosks for event check-in | Not adopted here; room door panels are a separate project |
| LibCal event pages show audience, category, sponsors, iCal and Google Calendar buttons | Event detail and registration (40a) | Add Audience tags and "Add to calendar" on event pages |
| Signature programs get their own page with partners and volunteer sign-up | Org pages (27–31) and Community Needs (60) | Let an org page feature a recurring program, such as a Repair Café, with volunteer roles |
| Approval for special spaces (Launch Pad needs a dean) | Student Engagement and adviser approval | Add a per-room "needs approval by" setting |

**Not applicable:** SICTR's makerspace training gates (Canvas course plus Making 101), college-owned rooms the center cannot book, and NetID-only access. Our users include community members without NetIDs.

## Sources and limits

All pages were opened on November 13, 2026.

- [Student Innovation Center home page and menus](https://sictr.iastate.edu/)
- [Host an Event](https://sictr.iastate.edu/reservations-and-events/host-an-event/)
- [Room Reservations](https://sictr.iastate.edu/reservations-and-events/room-reservations/)
- [Events Calendar](https://sictr.iastate.edu/events/)
- [SICTR LibCal: meeting rooms](https://sictr-iastate.libcal.com/spaces?lid=15606&gid=38061&c=0)
- [University Library LibCal: ISU Repair Café, Oct. 22, 2025](https://iastate.libcal.com/event/15425606)
- [Repair Café program page](https://sictr.iastate.edu/innovation-programs/repair-cafe/)
- [Inside Iowa State: A guide to reserving space in the Student Innovation Center (March 27, 2025)](https://inside.iastate.edu/article/2025/03/27/sicrooms)

**Limits:**

- The Events Calendar loaded without any events in our capture, so the plugin behind it and what each listing shows are not confirmed.
- The LibCal grid's room list and confirmation emails did not appear in our capture, so sign-in rules and messages are not confirmed.
- Sources disagree on one rule: the March 2025 article says large rooms open 5 days ahead, while the current Room Reservations page says 7. This report uses 7.
- Fees for SICTR event spaces are not published; the center's contact is innovate@iastate.edu, 515-294-2649.
