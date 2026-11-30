// Site navigation from the Prototype II header components ("Header / Top bar" and
// "Header / Menu bar"). Links to screens this prototype does not build go to /later/<slug>,
// which names the Figma frame and the requirements so nothing is a dead end.

export type NavLink = { label: string; href: string };
export type NavGroup = { title?: string; links: NavLink[] };
export type MegaMenu = { id: string; label: string; heading: NavLink; groups: NavGroup[]; footer?: { label: string; links: NavLink[] } };

export const later = (slug: string) => `/later/${slug}`;

export const MENUS: MegaMenu[] = [
  {
    id: 'services',
    label: 'Services',
    heading: { label: 'All services', href: '/#services' },
    groups: [
      { title: 'Events', links: [{ label: 'Upcoming events', href: '/events' }, { label: 'Post an event', href: '/events/host' }, { label: 'Events calendar', href: '/calendar?show=events' }] },
      { title: 'Rooms', links: [{ label: 'Find a room', href: '/rooms/book' }, { label: 'Equipment', href: later('equipment') }, { label: 'Catering', href: '/rooms#catering' }] },
      { title: 'Classes', links: [{ label: 'Browse classes', href: later('classes') }, { label: 'Enroll', href: later('class-enrollment') }, { label: 'My classes', href: later('classes') }] },
      { title: 'Transportation', links: [{ label: 'Request a ride', href: later('ride-request') }, { label: 'My rides', href: later('transportation') }, { label: 'Drive for us', href: later('transportation') }] },
      { title: 'Home Care', links: [{ label: 'Request help', href: later('home-help') }, { label: 'My requests', href: later('home-care') }, { label: 'Help a neighbor', href: later('home-care') }] },
    ],
    footer: {
      label: 'Packages',
      links: [
        { label: 'Event + Transportation', href: '/events/harvest-festival' },
        { label: 'Host an Event', href: '/events/host' },
        { label: 'Room + Catering', href: '/rooms/book' },
        { label: 'Class + Transportation', href: later('class-enrollment') },
        { label: 'Errand Run', href: later('home-help') },
      ],
    },
  },
  {
    id: 'organizations',
    label: 'Organizations',
    heading: { label: 'Organizations', href: '/organizations' },
    groups: [
      {
        links: [
          { label: 'All Organizations', href: '/organizations' },
          { label: 'Asian Student Union', href: '/organizations/asu' },
          { label: 'Japanese Association', href: '/organizations/ja' },
          { label: 'Engineers Without Borders', href: '/organizations/ewb' },
        ],
      },
      {
        links: [
          { label: 'Pappajohn Center for Entrepreneurship', href: '/organizations/pappajohn' },
          { label: 'Student Innovation Center', href: '/organizations/sic' },
          { label: 'Start a Partnership', href: '/get-in-touch' },
        ],
      },
    ],
  },
  {
    id: 'calendar',
    label: 'Calendar',
    heading: { label: 'Community Calendar', href: '/calendar' },
    groups: [
      { links: [{ label: 'Month View', href: '/calendar' }, { label: 'Week View', href: later('calendar-week') }] },
      { links: [{ label: 'Day View', href: '/rooms#availability' }, { label: 'List View', href: '/calendar?view=list' }] },
    ],
  },
  {
    id: 'involved',
    label: 'Get Involved',
    heading: { label: 'Get involved', href: '/#get-involved' },
    groups: [
      { title: 'Volunteer', links: [{ label: 'Find a shift', href: later('volunteering') }, { label: 'Community needs', href: later('community-needs') }, { label: 'Post a need or project', href: later('community-needs') }] },
      { title: 'Your impact', links: [{ label: 'My volunteering', href: later('volunteering') }, { label: 'Community impact', href: later('community-impact') }, { label: 'Organization spotlight', href: later('spotlight') }] },
      { title: 'Give', links: [{ label: 'Give online', href: later('give') }, { label: 'Organizations', href: '/organizations' }] },
      { title: 'Host or collaborate', links: [{ label: 'Post or propose an event', href: '/events/host' }, { label: 'Get in touch about an event', href: '/get-in-touch' }] },
    ],
  },
];

export const INFO_FOR: MegaMenu = {
  id: 'info',
  label: 'Info For',
  heading: { label: 'Info For', href: later('info-for') },
  groups: [
    { links: [{ label: 'For Neighbors', href: later('info-for') }, { label: 'For Volunteers', href: later('info-for') }] },
    { links: [{ label: 'For Student organizations', href: '/organizations' }, { label: 'For Donors', href: later('give') }] },
    { links: [{ label: 'For Staff', href: '/admin/requests' }] },
  ],
};

/** Service tabs shown under the header on core service pages (06e, 06). */
export const SERVICE_TABS: NavLink[] = [
  { label: 'Events', href: '/events' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Classes', href: later('classes') },
  { label: 'Transportation', href: later('transportation') },
  { label: 'Home Care', href: later('home-care') },
];

export type LaterPage = { title: string; frames: string; requirements: string; summary: string; related?: NavLink };

/** Screens designed in Figma but not built in this prototype. */
export const LATER: Record<string, LaterPage> = {
  classes: { title: 'Classes', frames: '04 Classes, 42a–42e Class Enrollment', requirements: 'FR-3.1 to FR-3.8 (SRS 3.2.3)', summary: 'Spanish, arts and crafts, and painting classes taught by volunteers, with enrollment, waitlists, and fees by Marketplace link-out.' },
  'class-enrollment': { title: 'Class enrollment and Class + Transportation', frames: '42a–42e Class Enrollment', requirements: 'FR-3.x, Class + Transportation package (WBS 10.1)', summary: 'Enroll in a class and add a volunteer ride to every session in one request.' },
  transportation: { title: 'Transportation', frames: '05 Transportation, 43a–43d Ride Request', requirements: 'FR-4.1 to FR-4.8 (SRS 3.2.4)', summary: 'Free rides from cleared volunteer drivers to classes, appointments, errands, and events.' },
  'ride-request': { title: 'Request a ride', frames: '43a–43d Ride Request, 40e No driver available', requirements: 'FR-4.x', summary: 'Trip, pickup time, review, and ride status, with a fallback when no driver is available.', related: { label: 'Reserve an event shuttle seat instead', href: '/events/harvest-festival' } },
  'home-care': { title: 'Home Care', frames: '08 Home Care, 44a–44d Home Help Request', requirements: 'FR-5.1 to FR-5.8 (SRS 3.2.5)', summary: 'Volunteers help neighbors with yard work like raking leaves, light chores, and errands.' },
  'home-help': { title: 'Request home help and Errand Run', frames: '44a–44d Home Help Request', requirements: 'FR-5.x, Errand Run package (WBS 10.5)', summary: 'Request home help and add a ride to the store or an appointment in one request.' },
  equipment: { title: 'Equipment (room add-on)', frames: '10 Equipment', requirements: 'FR-2.5, FR-2.6', summary: 'Projectors, tables, and sound equipment added to a room booking.', related: { label: 'Book a room', href: '/rooms/book' } },
  'calendar-week': { title: 'Calendar – Week View', frames: '03b Calendar – Week', requirements: 'FR-2.2, WBS 11.1', summary: 'The week view of the community calendar. The month and list views are built.', related: { label: 'Open the month view', href: '/calendar' } },
  volunteering: { title: 'Volunteering', frames: '09 Volunteering, 61 My Volunteering', requirements: 'FR-7.1 to FR-7.6 (SRS 3.2.7)', summary: 'Find volunteer shifts, sign up, and track verified hours.' },
  'community-needs': { title: 'Community Needs', frames: '60 Community Needs, 60b–60c, 63 Post a Need', requirements: 'FR-7.x', summary: 'Neighbors post needs (for example, leaf raking) and volunteers sign up.' },
  'community-impact': { title: 'Community Impact', frames: '62 Community Impact', requirements: 'FR-9.x (SRS 3.2.9)', summary: 'Hours, neighbors helped, and events hosted across the community.' },
  spotlight: { title: 'Organization Spotlight', frames: '65 Organization Spotlight, 65b–65c', requirements: 'FR-9.x', summary: 'Semester awards for organizations, with nominations.' },
  give: { title: 'Give to the center', frames: '07 Give (Donations)', requirements: 'FR-6.1 to FR-6.5 (SRS 3.2.6)', summary: 'Donations are separate from services and go through the ISU Foundation (link-out).' },
  'info-for': { title: 'Info For', frames: 'Header / Top bar (Info For menu)', requirements: 'Site information architecture', summary: 'Landing pages for neighbors, volunteers, student organizations, donors, and staff.' },
  'sign-ons': { title: 'Sign Ons', frames: '03 Login', requirements: 'SRS 3.2.12 (ISU SSO, Okta)', summary: 'Sign in with ISU NetID through Okta. The prototype uses one demo user instead.' },
  search: { title: 'Search', frames: '45 Search Results', requirements: 'Common utility: Search (SRS 3.2.11)', summary: 'Search across events, rooms, classes, and organizations.', related: { label: 'Search organizations', href: '/organizations' } },
  notifications: { title: 'Notifications', frames: '46 Notifications, 50b Org Admin – Notifications', requirements: 'Common utility: Notifications (SRS 3.2.11)', summary: 'Reminders and status updates by email and in the app.' },
  'admin-overview': { title: 'Org Admin – Dashboard', frames: '50 Org Admin – Dashboard', requirements: 'WBS 10.9', summary: 'An organization admin’s overview of events, members, and requests.' },
  'admin-events': { title: 'Org Admin – Events and registrations', frames: '51 Org Admin – Events, 57b Attendance', requirements: 'WBS 10.9, FR-1.12', summary: 'All of an organization’s events with their registrations.' },
  'admin-org': { title: 'Organization page editor', frames: '54 Organization Page Editor, 50e Share and embed', requirements: 'FR-8.3, FR-8.13', summary: 'Edit the organization page, contact details, and the embeddable events widget.' },
  'admin-money': { title: 'Org Admin – Dues', frames: '50c Org Admin – Dues', requirements: 'FR-8.8 to FR-8.10', summary: 'Track dues by Marketplace reference and waivers.' },
  'admin-reports': { title: 'Reports and analytics', frames: '57c Live analytics, 58 Event Report, 59 Organization Analytics', requirements: 'FR-1.13, FR-9.1', summary: 'Live check-in charts, event reports, and organization analytics.' },
  'admin-volunteering': { title: 'Org Admin – Volunteering', frames: '55e Volunteers and shuttle', requirements: 'FR-7.x', summary: 'Volunteer roles and shifts for an organization’s events.' },
  profile: { title: 'My profile and preferences', frames: '52 My Profile, 53 Preferences', requirements: 'SRS 3.2.12', summary: 'Contact details, notification preferences, and accessibility settings.' },
};
