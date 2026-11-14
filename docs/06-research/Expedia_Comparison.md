# Expedia Comparison: What Expedia Has That We Don't

SE 3290 Group 7 · Best Community Service · Version 1.0 · November 13, 2026

Expedia is the analogous design named in the SRS deliverable. This note compares its features with Best Community Service as of SRS v4.0 and Prototype II. It is based on Expedia's well-known features, not a fresh review of the site; check details before citing them.

## Worth adding

These serve services already in the project narrative, so adding them does not break the deliverable's "no unwanted features" rule.

| Expedia feature | Best Community Service version | What we have today |
|---|---|---|
| Change or cancel a booking online, with the cancellation policy shown before booking | "Change or cancel" on every booking, ride, enrollment, and home-help request, with the rules (for example, room fee refunds) shown on the review step | "You can cancel any time from your dashboard" on events only; no change or cancel flows; no stated policies |
| Share a trip with other people | Share a request with a family member or caregiver so they can follow a parent's ride or home-help visit | Requests can be made *for* someone else, but not shared or followed |
| Saved lists (the heart) and price alerts | Save events and classes; "Notify me" when a full class, room time, or event spot opens | Waitlists only; nothing saved; no alerts |
| Reviews and ratings | A short rating after a class, ride, or home-help visit, seen only by coordinators | "Ride and rate" is mentioned on Transportation; event feedback goes into the event report; nothing for classes or home help |
| One tabbed search box (Stays, Flights, Cars) | "What do you need?" with tabs for events, rooms, classes, rides, and help, each with its own date and size fields | One keyword search and quick-action buttons |
| Help center and support chat | Help and FAQ pages, plus "Call or email us" on every flow | Contact details in the footer and side panels; help pages listed only under user documentation in the SRS |

## Partly covered already

| Expedia feature | Our equivalent | Gap |
|---|---|---|
| Bundles ("add a car") | Packages and in-flow offers | None |
| Filters and sorting | Filters on lists and the calendar | No sort controls (soonest, closest, free first) |
| Map view | — | Map / Location is backlog (TBD-6) |
| Trips page | Personal dashboard with grouped package status | None |
| Confirmation numbers | Room requests have one (RM-…) | Rides, enrollments, and home help have none |
| Accessibility filters | "Wheelchair accessible" in the calendar filters | Not on room or class lists |
| Notifications | Public notifications (46) and the organization admin notifications screen (50b) | None |

## Not worth adding

These would be unwanted features for the deliverable.

- Loyalty points and member prices: volunteer hours and awards already reward people.
- Recommendations based on browsing history.
- Native mobile apps: already out of scope.
- Many currencies and languages. Spanish may matter to some neighbors, but the narrative does not ask for it.

## Recommendation

Add the first three — change or cancel with clear policies, sharing with a caregiver, and save plus "Notify me". All three serve the narrative's older and disabled users and its fee-based services, and each needs only a few requirements and two or three screens. Discuss ratings and the tabbed home search as a group.
