# Risk Management Deliverable

**Best Community Service Platform**  
SE 3290: Software Project Management · Group 7 · Iowa State University  
Version 1.0 — November 15, 2026

## Revision History

| Version | Date | Description | Author |
|---|---|---|---|
| 1.0 | November 15, 2026 | First version: risk breakdown structure, risk dictionary with 93 risks, probability impact matrix, top ten risks, and watch list. Based on SRS v4.3, Scope Deliverables v4.9, and Working Prototype v1.4. | Group 7 |

## 1. Introduction

This deliverable identifies and rates the risks to the Best Community Service Platform, the website that will run the center’s Community Events, Rooms, Classes, Transportation, and Home Care services, packages, organization pages, and giving. It covers the full project: the build from January to May 2027, go-live on May 7, 2027, and the first months of operation.

### 1.1 Method

- The risk breakdown structure (RBS) uses the four categories and twelve groups from the assignment. We added a fifth category, **Safety, privacy, and compliance**, with three groups, because the platform handles home addresses, volunteer clearances, student records, and rides.
- Risks were drafted with an AI assistant from our SRS v4.3 (including the TBD list, business rules, and non-functional requirements), Scope Deliverables v4.9, and Prototype II, then checked against the project facts. The team reviews the ratings before submission.
- References such as BR-3 or TBD-8 point to the SRS, so each risk can be traced to the requirement it threatens.

### 1.2 Rating scale

| Rating | Probability | Impact |
|---|---|---|
| Low (1) | Unlikely during the project (under about 20%). | Minor delay or workaround; no effect on go-live or user safety. |
| Medium (2) | Could happen (about 20% to 60%). | Noticeable delay, extra cost, or a feature launches late or reduced. |
| High (3) | Likely (over about 60%). | Go-live is missed, a core service cannot run, or people’s safety or private data is affected. |

The **risk score** is probability × impact (1 to 9). Scores of 6 or 9 are **high**, 3 or 4 are **medium**, and 1 or 2 are **low**.

## 2. Part 1: Risk Breakdown Structure

The RBS has 5 categories, 15 groups, and 93 risk events. The figure shows the hierarchy; the list below repeats it with the risk IDs in each group.

![Risk breakdown structure for the Best Community Service Platform](images/risk-rbs.png){width=100%}

- **0 Best Community Service Platform**
    - **1 Business**
        - 1.1 Competitors (6 risks: R01–R06)
            - R01 Organizations keep using existing tools
            - R02 LibCal stays the default for rooms
            - R03 Community calendars already exist
            - R04 Riders prefer existing ride services
            - R05 Volunteers log hours on other platforms
            - R06 ISU adopts a different campus platform
        - 1.2 Suppliers (7 risks: R07–R13)
            - R07 ISU single sign-on approval is delayed
            - R08 Student Organization Marketplace cannot be used
            - R09 Email and text provider not chosen in time
            - R10 Catering vendors are not approved
            - R11 Breaking changes in open-source libraries
            - R12 No hosting from ISU IT
            - R13 ISU Foundation designation is delayed
        - 1.3 Cash flow (6 risks: R14–R19)
            - R14 No funding for running costs after launch
            - R15 Text-message costs exceed the estimate
            - R16 Sponsorships fall short
            - R17 Cash and card dues are not reconciled
            - R18 Free tool limits slow the team
            - R19 Kiosk hardware is not funded
    - **2 Technical**
        - 2.1 Hardware (6 risks: R20–R25)
            - R20 Card readers do not read ISU cards
            - R21 Kiosk tablets are lost or broken
            - R22 QR codes do not scan reliably
            - R23 Too few suitable volunteer vehicles
            - R24 Team laptops cannot run the full stack
            - R25 Managed devices block camera or USB input
        - 2.2 Software (8 risks: R26–R33)
            - R26 Double-booking bug in the scheduling engine
            - R27 Pending-room events publish incorrectly
            - R28 Search results are poor or slow
            - R29 Calendar misses performance targets
            - R30 Legacy data import fails
            - R31 Embedded widget breaks on partner sites
            - R32 Test coverage targets are not met
            - R33 Role and access rules are wrong
        - 2.3 Network (6 risks: R34–R39)
            - R34 Weak Wi-Fi at event venues
            - R35 Hosting outage during a big event
            - R36 Traffic spike overwhelms the site
            - R37 Emails land in spam
            - R38 Bots abuse public forms
            - R39 Expired certificate or domain
    - **3 Organizational**
        - 3.1 Executive support (6 risks: R40–R45)
            - R40 Sponsor decisions are slow
            - R41 Student Engagement does not accept the process
            - R42 Leadership change at the center
            - R43 Grading uses the older prototype
            - R44 No owner after the course ends
            - R45 Campus centers do not take part
        - 3.2 User support (7 risks: R46–R52)
            - R46 Older neighbors find the site hard to use
            - R47 Officers do not use the admin portal
            - R48 Officers change every semester
            - R49 Volunteers do not log hours or check in
            - R50 Not enough cleared volunteers
            - R51 Requesters give wrong details or do not show up
            - R52 Training before launch is poorly attended
        - 3.3 Team support (6 risks: R53–R58)
            - R53 A team member is unavailable
            - R54 Knowledge is held by one or two members
            - R55 Skill gaps in key technologies
            - R56 Disagreements slow decisions
            - R57 Members graduate or change plans
            - R58 Repository conflicts or lost work
    - **4 Project management**
        - 4.1 Estimates (7 risks: R59–R65)
            - R59 Scope grew faster than the plan
            - R60 Work package effort is underestimated
            - R61 Waiting time on ISU offices is not in the schedule
            - R62 Accessibility work takes longer
            - R63 Data migration takes longer
            - R64 Hosting size and cost are wrong
            - R65 Academic breaks are not in the schedule
        - 4.2 Communication (6 risks: R66–R71)
            - R66 Documents and prototype get out of sync
            - R67 Requirements are misunderstood
            - R68 Slow replies from ISU offices
            - R69 Decisions are not recorded
            - R70 Stakeholders are not told about changes
            - R71 Users ignore too many notifications
        - 4.3 Resources (6 risks: R72–R77)
            - R72 Too few team hours
            - R73 No dedicated tester
            - R74 Staging environment is limited
            - R75 No designer during the build
            - R76 Coordinators lack time for clearances
            - R77 Not enough rooms or equipment at peak times
    - **5 Safety, privacy, and compliance (added)**
        - 5.1 Data privacy and security (6 risks: R78–R83)
            - R78 Home-help addresses are exposed
            - R79 Student data shown to the wrong people
            - R80 An admin account is taken over
            - R81 Contact requests are kept too long
            - R82 An anonymous donor is revealed
            - R83 A known vulnerability in a dependency
        - 5.2 Volunteer and rider safety (5 risks: R84–R88)
            - R84 An uncleared volunteer is assigned
            - R85 Accident during a volunteer ride
            - R86 Safety incident in a home is not escalated
            - R87 A rider is left without a ride
            - R88 Minors at events need extra rules
        - 5.3 Accessibility and policy (5 risks: R89–R93)
            - R89 Accessibility audit finds failures
            - R90 Brand review asks for changes
            - R91 Embedding is not allowed by ISU policy
            - R92 Event authorization rules change
            - R93 Rental agreement needs legal review

## 3. Part 1: Risk Dictionary

Each risk event has an ID, its category and group (from the headings and the RBS code), a short description, and a probability and impact of Low, Medium, or High.

### 3.1 Business

#### RBS 1.1 Competitors — category: Business

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R01 | Organizations keep using existing tools | Student organizations already post events and track members in CyStart, Instagram, and group chats. If officers see no reason to switch, few organizations will move their events, and the calendar will look empty. | High | High |
| R02 | LibCal stays the default for rooms | The Student Innovation Center and the libraries already book rooms in LibCal. Users may keep booking there, which splits room data between two systems and causes conflicts. | Medium | Medium |
| R03 | Community calendars already exist | City, library, and visitor bureau calendars already list Ames events. Neighbors may not see why they need another calendar, so public event traffic stays low. | Medium | Medium |
| R04 | Riders prefer existing ride services | CyRide Dial-A-Ride, county paratransit, and rideshare apps already offer rides. Riders may not trust volunteer drivers, so Transportation sees little use. | Medium | Low |
| R05 | Volunteers log hours on other platforms | Volunteers and organizations may keep logging hours on other volunteer sites. Hours in our tracker and the Organization Spotlight would then be incomplete. | Medium | Medium |
| R06 | ISU adopts a different campus platform | The university could choose a commercial events or engagement product for all of campus. That could make parts of our platform redundant before launch. | Low | High |

#### RBS 1.2 Suppliers — category: Business

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R07 | ISU single sign-on approval is delayed | Connecting to ISU single sign-on needs an IT security review. If the review takes longer than planned, NetID users cannot sign in at launch (SI-1). | Medium | High |
| R08 | Student Organization Marketplace cannot be used | Fees and dues rely on the ISU Student Organization Marketplace returning a payment reference (SI-2, TBD-1). If access is refused or no reference is returned, paid bookings cannot be confirmed. | Medium | High |
| R09 | Email and text provider not chosen in time | The email and text-message provider is still open (TBD-8). A late choice, or a provider with low sending limits, delays reminders and notifications. | Medium | Medium |
| R10 | Catering vendors are not approved | Room + Catering and Host an Event depend on approved third-party vendors (TBD-2). If few vendors are approved or they drop out, those packages cannot be offered. | Medium | Low |
| R11 | Breaking changes in open-source libraries | The stack (Next.js 15, MUI v6, Django 5.2, PostgreSQL 17) may release breaking updates or security patches during the build. Upgrades take time away from features. | Medium | Medium |
| R12 | No hosting from ISU IT | The plan assumes a small Kubernetes cluster (BE-7). If ISU IT cannot host it, the team must find and pay for another provider and redo deployment. | Medium | High |
| R13 | ISU Foundation designation is delayed | Giving links need an ISU Foundation designation (SI-3, TBD-1). A delay means the Give page launches without a working donation link. | Low | Medium |

#### RBS 1.3 Cash flow — category: Business

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R14 | No funding for running costs after launch | Hosting, text messages, and domain costs continue after the course ends. Without a budget owner, the site could be shut down soon after go-live. | High | High |
| R15 | Text-message costs exceed the estimate | Reminders for large events and rides can send thousands of texts. Costs could exceed the estimate and force the center to turn texts off. | Medium | Medium |
| R16 | Sponsorships fall short | Some events and the spotlight awards expect sponsor support through the ISU Foundation. If sponsors do not commit, events shrink or awards lose prizes. | Medium | Medium |
| R17 | Cash and card dues are not reconciled | Dues paid in cash or on the Clover Flex terminal are recorded by hand (TBD-10). Missing receipts or late deposits make the dues roster disagree with bank records. | Medium | Low |
| R18 | Free tool limits slow the team | The team uses free plans (for example ClickUp limits daily automation calls). Hitting limits slows planning, and paid upgrades are not budgeted. | Low | Low |
| R19 | Kiosk hardware is not funded | Event check-in needs tablets and USB card readers. If the center cannot buy them, check-in falls back to paper and attendance data is lost. | Medium | Medium |

### 3.2 Technical

#### RBS 2.1 Hardware — category: Technical

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R20 | Card readers do not read ISU cards | Kiosks expect a USB reader that types the card number (HI-1). A reader that outputs a different format, or ISU card changes, would break tap-in check-in. | Medium | Medium |
| R21 | Kiosk tablets are lost or broken | Kiosks are set up at busy public events. A dropped, stolen, or dead tablet stops check-in at that station. | Medium | Low |
| R22 | QR codes do not scan reliably | Staff devices scan QR codes with the camera (HI-2). Poor light, cracked screens, or old phones make scanning slow at the door. | Medium | Low |
| R23 | Too few suitable volunteer vehicles | Rides use volunteers’ own vehicles. Breakdowns and few wheelchair-friendly vehicles mean some ride requests cannot be matched. | High | Medium |
| R24 | Team laptops cannot run the full stack | The local stack runs PostgreSQL, Redis, Celery, the API, and the frontend in containers. Older laptops run it slowly, which slows development and testing. | Medium | Low |
| R25 | Managed devices block camera or USB input | If kiosks are ISU-managed devices, security settings may block the camera, USB readers, or full-screen mode, and setup must be redone. | Low | Medium |

#### RBS 2.2 Software — category: Technical

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R26 | Double-booking bug in the scheduling engine | Rooms, drivers, volunteers, and equipment rely on database exclusion constraints (FR-12.5). A bug or a missed edge case lets two bookings share one resource. | Medium | High |
| R27 | Pending-room events publish incorrectly | A background job publishes an event when its room booking is confirmed (BR-1). If the job fails, events never appear, or appear before the room is confirmed. | Medium | High |
| R28 | Search results are poor or slow | Site-wide search combines keyword and meaning search with pgvector. Poor tuning returns the wrong services and users give up. | Medium | Medium |
| R29 | Calendar misses performance targets | The month calendar must render in under 1.5 seconds (NFR-1). Busy months with many events, rooms, and filters may be too slow. | Medium | Medium |
| R30 | Legacy data import fails | Old Makerspace Tracker events are imported once (SI-5). Missing fields and duplicates can make the import fail or bring in bad data. | High | Medium |
| R31 | Embedded widget breaks on partner sites | Partner websites have their own styles and security settings. The events widget may display badly or be blocked (FR-8.13). | Medium | Low |
| R32 | Test coverage targets are not met | Coverage targets are 80% backend and 70% frontend (NFR-11). Under time pressure tests get skipped and bugs reach users. | Medium | Medium |
| R33 | Role and access rules are wrong | Admins, co-hosts, collaborators, treasurers, and coordinators all have different rights. A mistake could give a collaborator edit rights or hide data from staff. | Medium | High |

#### RBS 2.3 Network — category: Technical

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R34 | Weak Wi-Fi at event venues | Outdoor and off-site events often have weak Wi-Fi or cell service. Without an offline mode, kiosk check-in fails. | High | Medium |
| R35 | Hosting outage during a big event | A cluster or database outage during registration or a large event breaks the site when it is needed most and misses 99.5% uptime (NFR-3). | Medium | High |
| R36 | Traffic spike overwhelms the site | Popular events and the start of a semester can bring 1,000 users at once (NFR-2). Scaling that is not tested leads to slow pages and errors. | Medium | Medium |
| R37 | Emails land in spam | If email authentication (SPF, DKIM) or the sender’s reputation is wrong, ISU and other mail filters send confirmations and reminders to spam (CI-3). | Medium | Medium |
| R38 | Bots abuse public forms | Public forms such as Get in touch and registration can be flooded by bots, filling inboxes and taking event spots. | Medium | Medium |
| R39 | Expired certificate or domain | An expired TLS certificate or domain registration takes the whole site offline until someone with access renews it. | Low | High |

### 3.3 Organizational

#### RBS 3.1 Executive support — category: Organizational

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R40 | Sponsor decisions are slow | Several items need the Program Director’s decision (TBD-1 to TBD-11). If they stay open, the team builds on guesses and has to redo work. | Medium | High |
| R41 | Student Engagement does not accept the process | Student-org events follow ISU event authorization (BR-2, TBD-4). If Student Engagement rejects the proposed adviser step or lead times, the event flow must change. | Medium | Medium |
| R42 | Leadership change at the center | A new director or new university priorities could cut or change the project before launch. | Low | High |
| R43 | Grading uses the older prototype | The instructor may grade Prototype I instead of Prototype II (TBD-7). Work shown only in Prototype II would then not count. | Low | Medium |
| R44 | No owner after the course ends | Go-live is May 7, 2027, when the course ends. Without a named owner for maintenance, bugs and security updates go unfixed. | High | High |
| R45 | Campus centers do not take part | The Pappajohn Center and the Student Innovation Center have not confirmed their pages (TBD-5). Their pages stay as example content. | Medium | Low |

#### RBS 3.2 User support — category: Organizational

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R46 | Older neighbors find the site hard to use | Many Home Care and Transportation users are older adults who prefer phone calls. If the site is hard for them, they stop using the services. | High | Medium |
| R47 | Officers do not use the admin portal | Officers may keep dues and rosters in their own spreadsheets. Dues tracking and reports would then be incomplete. | Medium | Medium |
| R48 | Officers change every semester | Student officers change each semester or year. Trained admins leave, and new officers do not know how to use the portal. | High | Medium |
| R49 | Volunteers do not log hours or check in | If volunteers skip check-in or forget to log hours, the hours tracker, transcripts, and spotlight rankings are wrong. | Medium | Medium |
| R50 | Not enough cleared volunteers | Rides, classes, and home help need cleared volunteers (BR-3). If too few finish clearance, requests go unmatched. | High | High |
| R51 | Requesters give wrong details or do not show up | Wrong phone numbers or addresses, and no-shows for rides and help, waste volunteer time. | Medium | Low |
| R52 | Training before launch is poorly attended | Training for staff and officers is planned before the May 7 go-live, which falls in finals week. Few may attend. | High | Medium |

#### RBS 3.3 Team support — category: Organizational

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R53 | A team member is unavailable | Illness, other courses, jobs, or interviews can take a member away for weeks. With four members, one absence is a quarter of the team. | Medium | High |
| R54 | Knowledge is held by one or two members | Much of the design and documentation was produced by one or two members. If they are unavailable, others cannot continue quickly. | High | Medium |
| R55 | Skill gaps in key technologies | Django, Kubernetes, accessibility testing, and security work are new to some members. Learning time slows the build. | Medium | Medium |
| R56 | Disagreements slow decisions | Design and priority disagreements without a clear decision rule slow progress and cause rework. | Low | Medium |
| R57 | Members graduate or change plans | Members may graduate, transfer, or take internships, so the same team may not be available between semesters. | Medium | High |
| R58 | Repository conflicts or lost work | The repository folder sits inside OneDrive. Sync conflicts and unmerged branches can corrupt files or lose work. | Medium | Medium |

### 3.4 Project management

#### RBS 4.1 Estimates — category: Project management

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R59 | Scope grew faster than the plan | The prototype grew to 95 screens and the SRS to 128 requirements. The January to May 2027 build may not fit everything that is now planned. | High | High |
| R60 | Work package effort is underestimated | There are 151 counted work packages for four part-time students over about 16 weeks. Most estimates are untested guesses. | High | High |
| R61 | Waiting time on ISU offices is not in the schedule | Single sign-on, Marketplace, and Foundation setups depend on other offices. Their response time is not in the estimates. | High | Medium |
| R62 | Accessibility work takes longer | Meeting WCAG 2.1 AA for the calendar, forms, and kiosks needs testing with screen readers and keyboards, which is often underestimated. | Medium | Medium |
| R63 | Data migration takes longer | Cleaning legacy data and mapping it to the new model usually takes more time than planned. | Medium | Medium |
| R64 | Hosting size and cost are wrong | Server sizing (BE-7) is an estimate. Real use may need more capacity, or the plan may overpay. | Medium | Medium |
| R65 | Academic breaks are not in the schedule | Spring break, exams, and project deadlines in other courses reduce available hours in weeks the schedule treats as normal. | Medium | Medium |

#### RBS 4.2 Communication — category: Project management

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R66 | Documents and prototype get out of sync | The SRS, Scope, prototype, and stakeholder overview change often. Someone may build from an older version. | Medium | Medium |
| R67 | Requirements are misunderstood | Coordinators may read a requirement differently than the team. Change requests then arrive late in testing. | Medium | Medium |
| R68 | Slow replies from ISU offices | Questions to Student Engagement, IT, and the Foundation go by email and can take weeks to answer. | High | Medium |
| R69 | Decisions are not recorded | Decisions made in chat are not copied to ClickUp or the documents, so they are lost or argued again. | Medium | Low |
| R70 | Stakeholders are not told about changes | If stakeholders are not told about new features or date changes, they plan around an old version. | Low | Medium |
| R71 | Users ignore too many notifications | Too many emails and texts lead users to unsubscribe and miss important reminders. | Medium | Low |

#### RBS 4.3 Resources — category: Project management

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R72 | Too few team hours | Four students with other courses have about 10 hours a week each. That limits how much of the plan can be built. | High | High |
| R73 | No dedicated tester | Testing is shared by the developers. It gets squeezed at the end and bugs slip through. | High | Medium |
| R74 | Staging environment is limited | Staging runs on one node. It cannot reproduce load or failures seen in production. | Medium | Low |
| R75 | No designer during the build | After the prototype no one is assigned to design. New screens may drift from the ISU style. | Low | Low |
| R76 | Coordinators lack time for clearances | Service Coordinators review volunteer clearances and requests. If they are busy, clearances and approvals back up. | Medium | High |
| R77 | Not enough rooms or equipment at peak times | Demand for rooms and equipment peaks in the same weeks. Requests are turned down and users go back to other systems. | Medium | Medium |

### 3.5 Safety, privacy, and compliance (added)

#### RBS 5.1 Data privacy and security — category: Safety, privacy, and compliance

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R78 | Home-help addresses are exposed | Addresses and access notes must be seen only by the coordinator, assigned volunteers, and the Program Director (BR-10). A leak puts vulnerable neighbors at risk. | Low | High |
| R79 | Student data shown to the wrong people | Student records are covered by FERPA (NFR-5). Showing a student’s data to the wrong role is a legal and trust problem. | Low | High |
| R80 | An admin account is taken over | A stolen officer password lets someone post fake events or read member data. | Low | High |
| R81 | Contact requests are kept too long | Contact details in requests must be deleted 90 days after closing (BR-13). If the cleanup job fails, data is kept longer than promised. | Medium | Medium |
| R82 | An anonymous donor is revealed | Anonymous donors must never be shown (BR-5). A report or page that shows a name breaks donor trust. | Low | High |
| R83 | A known vulnerability in a dependency | A security hole in a library or container image is discovered and exploited before it is patched (NFR-4). | Medium | High |

#### RBS 5.2 Volunteer and rider safety — category: Safety, privacy, and compliance

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R84 | An uncleared volunteer is assigned | Expired clearances must block assignments (BR-3). A missed expiry lets an uncleared person drive a rider or enter a home. | Low | High |
| R85 | Accident during a volunteer ride | A crash during a ride raises liability questions that are not yet settled (TBD-3). | Low | High |
| R86 | Safety incident in a home is not escalated | If an incident report is not acknowledged within one business day, a neighbor or volunteer may stay at risk. | Low | High |
| R87 | A rider is left without a ride | A driver cancels late or does not show, and a rider misses a medical appointment or is left at an event. | Medium | High |
| R88 | Minors at events need extra rules | Some community events include children. Supervision and consent rules are not yet modeled in the event form. | Low | Medium |

#### RBS 5.3 Accessibility and policy — category: Safety, privacy, and compliance

| ID | Risk event | Description | Probability | Impact |
|---|---|---|---|---|
| R89 | Accessibility audit finds failures | An ISU accessibility review finds WCAG 2.1 AA failures (NFR-8) and launch is delayed until they are fixed. | Medium | High |
| R90 | Brand review asks for changes | ISU’s web style review (NFR-9) asks for changes to colors, logos, or layouts late in the build. | Low | Medium |
| R91 | Embedding is not allowed by ISU policy | ISU web policy may not allow the events widget on partner sites (TBD-11). | Medium | Low |
| R92 | Event authorization rules change | ISU may change its event authorization rules, and the approval flow must be updated. | Medium | Medium |
| R93 | Rental agreement needs legal review | Room rental agreements and liability waivers may need university legal review, delaying paid room bookings. | Medium | Medium |

## 4. Part 2: Probability Impact Matrix

All 93 risks are plotted on the 3 × 3 matrix below. Rows are probability and columns are impact; cell color shows the rating (red high, gold medium, gray low).

![Probability impact matrix with all risks](images/risk-matrix.png){width=100%}

### 4.1 Matrix as a table

| Probability | Low impact | Medium impact | High impact |
|---|---|---|---|
| **High** | — | R23, R30, R34, R46, R48, R52, R54, R61, R68, R73 | R01, R14, R44, R50, R59, R60, R72 |
| **Medium** | R04, R10, R17, R21, R22, R24, R31, R45, R51, R69, R71, R74, R91 | R02, R03, R05, R09, R11, R15, R16, R19, R20, R28, R29, R32, R36, R37, R38, R41, R47, R49, R55, R58, R62, R63, R64, R65, R66, R67, R77, R81, R92, R93 | R07, R08, R12, R26, R27, R33, R35, R40, R53, R57, R76, R83, R87, R89 |
| **Low** | R18, R75 | R13, R25, R43, R56, R70, R88, R90 | R06, R39, R42, R78, R79, R80, R82, R84, R85, R86 |

### 4.2 Summary

| Rating | Scores | Risks | Share |
|---|---|---|---|
| High | 6 or 9 | 31 | 33% |
| Medium | 3 or 4 | 40 | 43% |
| Low | 1 or 2 | 22 | 24% |


| Category | Risks | High-rated | Average score |
|---|---|---|---|
| Business | 19 | 5 | 4.2 |
| Technical | 20 | 7 | 4.2 |
| Organizational | 19 | 9 | 4.8 |
| Project management | 19 | 7 | 4.6 |
| Safety, privacy, and compliance | 16 | 3 | 3.6 |


Project management and organizational risks carry the most weight: the scope has grown faster than a four-person student team can build, and the platform needs owners, volunteers, and ISU offices outside the team to succeed. Technical risks are mostly medium and can be reduced with testing.

## 5. Top Ten Risks and Responses

Top Ten Risk Item Tracking: the ten risks the team will review at every sprint meeting, with a planned response and an owner (by role).

| Rank | Risk | Score | Response | Owner |
|---|---|---|---|---|
| 1 | R59 Scope grew faster than the plan | 9 (High × High) | Freeze scope for the build at the SRS 4.3 Must requirements; move Should and Could items to a release backlog; review scope in every sprint. | Project manager |
| 2 | R60 Work package effort is underestimated | 9 (High × High) | Re-estimate the work packages with three-point estimates in the first sprint; track velocity and re-plan at each milestone. | Project manager |
| 3 | R72 Too few team hours | 9 (High × High) | Build Must requirements first; cut or defer packages and awards if velocity is low; agree weekly hours per member. | Project manager |
| 4 | R44 No owner after the course ends | 9 (High × High) | Name a maintenance owner at the center before launch; hand over documentation, accounts, and a runbook. | Program Director |
| 5 | R14 No funding for running costs after launch | 9 (High × High) | Get a written running-cost budget (hosting, texts, domain) from the center before the build starts. | Program Director |
| 6 | R50 Not enough cleared volunteers | 9 (High × High) | Start volunteer recruitment and clearances in February; track cleared volunteers per service each week. | Volunteer Coordinator |
| 7 | R01 Organizations keep using existing tools | 9 (High × High) | Recruit five pilot organizations (ASU, JA, EWB, Pappajohn Center, SIC); offer free promotion and the share-and-embed tools. | Events Coordinator |
| 8 | R07 ISU single sign-on approval is delayed | 6 (Medium × High) | Submit the single sign-on request in January; keep email-verified accounts as a fallback for launch. | Technical lead |
| 9 | R26 Double-booking bug in the scheduling engine | 6 (Medium × High) | Use database exclusion constraints and automated tests for every resource type; run load tests on bookings. | Technical lead |
| 10 | R53 A team member is unavailable | 6 (Medium × High) | Pair members on each area; keep work in ClickUp and the repository so others can take over. | Project manager |

## 6. Watch List

Low-rated risks are not given a response now but are checked once a month in case their probability or impact rises:

- R04 Riders prefer existing ride services (medium probability, low impact)
- R10 Catering vendors are not approved (medium probability, low impact)
- R13 ISU Foundation designation is delayed (low probability, medium impact)
- R17 Cash and card dues are not reconciled (medium probability, low impact)
- R18 Free tool limits slow the team (low probability, low impact)
- R21 Kiosk tablets are lost or broken (medium probability, low impact)
- R22 QR codes do not scan reliably (medium probability, low impact)
- R24 Team laptops cannot run the full stack (medium probability, low impact)
- R25 Managed devices block camera or USB input (low probability, medium impact)
- R31 Embedded widget breaks on partner sites (medium probability, low impact)
- R43 Grading uses the older prototype (low probability, medium impact)
- R45 Campus centers do not take part (medium probability, low impact)
- R51 Requesters give wrong details or do not show up (medium probability, low impact)
- R56 Disagreements slow decisions (low probability, medium impact)
- R69 Decisions are not recorded (medium probability, low impact)
- R70 Stakeholders are not told about changes (low probability, medium impact)
- R71 Users ignore too many notifications (medium probability, low impact)
- R74 Staging environment is limited (medium probability, low impact)
- R75 No designer during the build (low probability, low impact)
- R88 Minors at events need extra rules (low probability, medium impact)
- R90 Brand review asks for changes (low probability, medium impact)
- R91 Embedding is not allowed by ISU policy (medium probability, low impact)

## 7. References

1. Group 7, *Software Requirements Specification: Best Community Service Platform*, v4.3, November 14, 2026.
2. Group 7, *Scope Management Deliverables: Best Community Service Platform*, v4.9, November 14, 2026.
3. Group 7, *Working Prototype*, v1.4, November 14, 2026.
4. K. Schwalbe, *Information Technology Project Management*, Chapter 11: Project Risk Management (course lecture notes, ITPM 11).
