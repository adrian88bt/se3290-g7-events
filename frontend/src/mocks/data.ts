// Demo data for the functional prototype. Every person, number, and partner detail is an
// example; nothing here is real personal data.

import type { CheckIn, CommunityEvent, ContactRequest, Org, Registration, Room, RoomBooking, Station, Vendor } from '@/lib/types';

export const DEMO_USER = {
  name: 'Jordan Lee (example)',
  email: 'jordan.lee@example.com',
  role: 'Events officer · Asian Student Union',
  orgSlug: 'asu',
};

export const ORGS: Org[] = [
  {
    slug: 'asu',
    name: 'Asian Student Union',
    short: 'ASU',
    type: 'student',
    blurb: 'Celebrates Asian and Asian American cultures. Members rake leaves, give rides, and host events.',
    about:
      'A student community celebrating Asian and Asian American cultures. With Best Community Service, members rake leaves, shovel snow, give rides, and host events that are open to everyone in Ames.',
    meets: 'Thursdays, 7:00 PM · Memorial Union',
    email: 'asu@example.edu',
    officeHours: 'Tuesdays, 3:00–5:00 PM · Student Services Building',
    socials: ['Instagram @asu.example', 'Discord: ASU Ames (example)'],
    officers: [
      { role: 'President', name: 'Sam Park (example)', inbox: 'president.asu@example.edu' },
      { role: 'Events officer', name: 'Jordan Lee (example)', inbox: 'events.asu@example.edu' },
      { role: 'Adviser', name: 'Dr. K.T. (example)', inbox: 'adviser.asu@example.edu' },
    ],
    awards: ['Organization of the Semester', 'Best Event', 'Most Neighbors Helped'],
    volunteerPartner: true,
  },
  {
    slug: 'ja',
    name: 'Japanese Association',
    short: 'JA',
    type: 'student',
    blurb: 'Shares Japanese language and culture through culture nights and free beginner classes.',
    about:
      'Shares Japanese language and culture with the community through culture nights, origami workshops, and free beginner conversation classes.',
    meets: 'Wednesdays, 6:30 PM · Community Room',
    email: 'ja@example.edu',
    officeHours: 'Mondays, 2:00–4:00 PM',
    socials: ['Instagram @ja.example'],
    officers: [
      { role: 'President', name: 'Aiko T. (example)', inbox: 'president.ja@example.edu' },
      { role: 'Adviser', name: 'Prof. M. (example)', inbox: 'adviser.ja@example.edu' },
    ],
    awards: ['Rising Star'],
    volunteerPartner: false,
  },
  {
    slug: 'ewb',
    name: 'Engineers Without Borders',
    short: 'EWB',
    type: 'student',
    blurb: 'Builds sustainable solutions. In Ames, members give rides and help at community events.',
    about:
      'Builds sustainable engineering solutions with communities. In Ames, members drive volunteer rides and help set up community events.',
    meets: 'Mondays, 6:00 PM · Engineering building',
    email: 'ewb@example.edu',
    officeHours: 'By appointment',
    socials: ['LinkedIn: EWB ISU (example)'],
    officers: [{ role: 'President', name: 'Chris D. (example)', inbox: 'president.ewb@example.edu' }],
    awards: ['Most Volunteer Hours', 'Most Rides Given'],
    volunteerPartner: true,
  },
  {
    slug: 'pappajohn',
    name: 'Pappajohn Center for Entrepreneurship',
    short: 'PCE',
    type: 'center',
    blurb: 'Startup workshops, pitch nights, and small business office hours at the center.',
    about:
      'A campus center that runs startup workshops, pitch nights, and small business office hours at the community center (example details).',
    meets: 'Pitch nights monthly · Community Room',
    email: 'pappajohn@example.edu',
    officeHours: 'Fridays, 10:00 AM–12:00 PM',
    socials: ['LinkedIn: Pappajohn Center (example)'],
    officers: [{ role: 'Program coordinator', name: 'Taylor R. (example)', inbox: 'programs.pce@example.edu' }],
    awards: ['Best Partnership'],
    volunteerPartner: false,
  },
  {
    slug: 'sic',
    name: 'Student Innovation Center',
    short: 'SIC',
    type: 'center',
    blurb: 'Maker open houses, repair cafés, and intro classes in 3D printing and more.',
    about:
      'A campus center with makerspaces. It runs open houses, repair cafés, and intro classes in 3D printing and laser cutting (example details).',
    meets: 'Open house monthly · Student Innovation Center',
    email: 'sic@example.edu',
    officeHours: 'Weekdays, 9:00 AM–5:00 PM',
    socials: ['Instagram @sic.example'],
    officers: [{ role: 'Outreach lead', name: 'Morgan P. (example)', inbox: 'outreach.sic@example.edu' }],
    awards: ['Best Partnership'],
    volunteerPartner: true,
  },
];

export const ROOMS: Room[] = [
  {
    id: 'main-hall',
    name: 'Main Hall',
    type: 'hall',
    capacity: 200,
    fee: 150,
    description: 'Stage, kitchen access, and AV.',
    accessibility: 'Step-free entrance, hearing loop, accessible restrooms',
    tier: 'review',
    windowDays: 90,
    dailyLimitHours: 0,
  },
  {
    id: 'community-room',
    name: 'Community Room',
    type: 'meeting',
    capacity: 60,
    fee: 60,
    description: 'Tables for workshops and meetings.',
    accessibility: 'Step-free entrance, adjustable tables',
    tier: 'instant',
    windowDays: 30,
    dailyLimitHours: 3,
  },
  {
    id: 'room-2',
    name: 'Room 2',
    type: 'meeting',
    capacity: 20,
    fee: 0,
    description: 'Small meeting room with a screen.',
    accessibility: 'Step-free entrance',
    tier: 'instant',
    windowDays: 30,
    dailyLimitHours: 3,
  },
  {
    id: 'garden-pavilion',
    name: 'Garden Pavilion',
    type: 'outdoor',
    capacity: 120,
    fee: 80,
    description: 'Covered outdoor space with picnic tables.',
    accessibility: 'Paved path from the parking lot',
    tier: 'review',
    windowDays: 90,
    dailyLimitHours: 0,
  },
];

export const VENDORS: Vendor[] = [
  { id: 'v1', name: 'Cyclone Catering Co. (example)', cuisine: 'Buffet and boxed lunches', allergens: ['wheat', 'milk', 'eggs'], approved: true },
  { id: 'v2', name: 'Campustown Noodle House (example)', cuisine: 'Noodles and rice bowls', allergens: ['soy', 'wheat', 'sesame'], approved: true },
  { id: 'v3', name: 'Prairie Bakery (example)', cuisine: 'Pastries and coffee', allergens: ['wheat', 'milk', 'eggs', 'tree nuts'], approved: true },
  { id: 'v4', name: 'Unlisted Food Truck (example)', cuisine: 'Not on the approved list', allergens: [], approved: false },
];

export const SEED_EVENTS: CommunityEvent[] = [
  {
    id: 'harvest-festival',
    title: 'Winter Harvest Festival',
    orgSlug: 'asu',
    host: 'Asian Student Union',
    date: '2026-12-12',
    start: '10:00',
    end: '15:00',
    where: { kind: 'room', roomId: 'main-hall' },
    category: 'student',
    description: 'Food trucks, crafts and games, live music, and a volunteer desk. Free and open to everyone in the community.',
    audience: 'All ages · Families · Seniors · ISU students',
    accessibility: 'Step-free entrance, accessible restrooms, quiet room',
    capacity: 200,
    registered: 158,
    shuttle: true,
    featured: true,
    status: 'published',
    bookingId: 'b-seed-1',
  },
  {
    id: 'snow-shovel-day',
    title: 'Snow shoveling day',
    orgSlug: 'asu',
    host: 'Asian Student Union',
    date: '2026-12-05',
    start: '09:00',
    end: '13:00',
    where: { kind: 'none', address: "Neighbors' driveways around north Ames" },
    category: 'volunteer',
    description: 'Clear driveways and walks for neighbors who cannot do it themselves. Shovels and hot cocoa provided.',
    audience: 'Volunteers 16 and older',
    accessibility: 'Outdoor work; let us know if you need a lighter task',
    capacity: 30,
    registered: 18,
    shuttle: false,
    featured: false,
    status: 'published',
  },
  {
    id: 'board-game-boba',
    title: 'Board Game and Boba Night',
    orgSlug: 'asu',
    host: 'Asian Student Union',
    date: '2026-12-10',
    start: '18:00',
    end: '21:00',
    where: { kind: 'room', roomId: 'community-room' },
    category: 'student',
    description: 'Board games, boba, and new friends. Open to everyone.',
    audience: 'Everyone',
    accessibility: 'Step-free entrance',
    capacity: 60,
    registered: 41,
    shuttle: false,
    featured: true,
    status: 'published',
    bookingId: 'b-seed-2',
  },
  {
    id: 'pitch-night',
    title: 'Startup pitch night',
    orgSlug: 'pappajohn',
    host: 'Pappajohn Center for Entrepreneurship',
    date: '2026-12-15',
    start: '18:00',
    end: '20:00',
    where: { kind: 'room', roomId: 'community-room' },
    category: 'center',
    description: 'Local founders pitch in five minutes; the audience votes for a community favorite (example).',
    audience: 'Everyone',
    accessibility: 'Step-free entrance, captions on the screen',
    capacity: 60,
    registered: 22,
    shuttle: false,
    featured: false,
    status: 'published',
    bookingId: 'b-seed-3',
  },
  {
    id: 'maker-open-house',
    title: 'Maker open house',
    orgSlug: 'sic',
    host: 'Student Innovation Center',
    date: '2026-12-19',
    start: '13:00',
    end: '16:00',
    where: { kind: 'none', address: 'Student Innovation Center, Iowa State campus' },
    category: 'center',
    description: 'Try 3D printing and laser cutting with student mentors (example).',
    audience: 'Ages 12 and up',
    accessibility: 'Elevator access, accessible workstations',
    capacity: 40,
    registered: 12,
    shuttle: true,
    featured: false,
    status: 'published',
  },
  {
    id: 'lunar-new-year',
    title: 'Lunar New Year Celebration',
    orgSlug: 'ja',
    host: 'Asian Student Union and the Japanese Association',
    date: '2027-02-06',
    start: '17:00',
    end: '20:00',
    where: { kind: 'room', roomId: 'main-hall' },
    category: 'student',
    description: 'Dance, food, and crafts to welcome the new year.',
    audience: 'Everyone',
    accessibility: 'Step-free entrance, quiet room',
    capacity: 200,
    registered: 64,
    shuttle: true,
    featured: true,
    status: 'published',
    bookingId: 'b-seed-4',
  },
];

export const SEED_BOOKINGS: RoomBooking[] = [
  { id: 'b-seed-1', ref: 'RM-1201-0001', roomId: 'main-hall', date: '2026-12-12', start: '09:00', end: '16:00', guests: 200, purpose: 'Winter Harvest Festival', status: 'confirmed', eventId: 'harvest-festival', createdAt: '2026-11-02T10:00:00' },
  { id: 'b-seed-2', ref: 'RM-1201-0002', roomId: 'community-room', date: '2026-12-10', start: '18:00', end: '21:00', guests: 60, purpose: 'Board Game and Boba Night', status: 'confirmed', eventId: 'board-game-boba', createdAt: '2026-11-05T10:00:00' },
  { id: 'b-seed-3', ref: 'RM-1201-0003', roomId: 'community-room', date: '2026-12-15', start: '18:00', end: '20:00', guests: 60, purpose: 'Startup pitch night', status: 'confirmed', eventId: 'pitch-night', createdAt: '2026-11-06T10:00:00' },
  { id: 'b-seed-4', ref: 'RM-1201-0004', roomId: 'main-hall', date: '2027-02-06', start: '16:00', end: '21:00', guests: 200, purpose: 'Lunar New Year Celebration', status: 'confirmed', eventId: 'lunar-new-year', createdAt: '2026-11-08T10:00:00' },
  { id: 'b-seed-5', ref: 'RM-1201-0005', roomId: 'room-2', date: '2026-12-08', start: '10:00', end: '11:30', guests: 8, purpose: 'Study group (private)', status: 'confirmed', createdAt: '2026-11-10T10:00:00' },
  { id: 'b-seed-6', ref: 'RM-1201-0006', roomId: 'garden-pavilion', date: '2026-12-19', start: '11:00', end: '15:00', guests: 60, purpose: 'Family reunion (private)', status: 'confirmed', createdAt: '2026-11-12T10:00:00' },
];

export const SEED_REQUESTS: ContactRequest[] = [
  {
    id: 'r-seed-1',
    name: 'Riley Morgan (example)',
    email: 'riley.m@example.com',
    phone: '(515) 555-0142',
    prefers: 'text',
    organization: 'Oak Street Neighbors',
    intent: 'collaborate',
    about: 'Winter Harvest Festival',
    timing: 'Sat, Dec 12 · or flexible',
    message: 'Our block association can bring 10 volunteers for setup and run a free cider table for families.',
    routedTo: 'asu',
    status: 'new',
    createdAt: '2026-11-27T09:12:00',
  },
  {
    id: 'r-seed-2',
    name: 'Dana Ruiz (example)',
    email: 'dana.r@example.com',
    prefers: 'phone',
    phone: '(515) 555-0199',
    intent: 'unsure',
    about: 'Asian Student Union',
    timing: 'Spring 2027',
    message: 'I run a small bakery and could donate pastries for an event.',
    routedTo: 'asu',
    status: 'new',
    createdAt: '2026-11-26T16:40:00',
  },
  {
    id: 'r-seed-3',
    name: 'Jamie Chen (example)',
    email: 'jamie.c@example.com',
    prefers: 'email',
    organization: 'Cyclone Robotics Club (example)',
    intent: 'host',
    about: 'Asian Student Union',
    timing: 'Spring 2027',
    message: 'We would like to host a robotics demo for kids together.',
    routedTo: 'asu',
    status: 'contacted',
    createdAt: '2026-11-20T11:00:00',
  },
];

/** FR-1.9: stations for events with check-in (the Winter Harvest Festival uses four, like 40a). */
export const SEED_STATIONS: Station[] = [
  { id: 'st-bg-a', eventId: 'board-game-boba', code: 'A', name: 'Main entrance' },
  { id: 'st-bg-b', eventId: 'board-game-boba', code: 'B', name: 'Boba table' },
  { id: 'st-hf-a', eventId: 'harvest-festival', code: 'A', name: 'Main entrance' },
  { id: 'st-hf-b', eventId: 'harvest-festival', code: 'B', name: 'Food trucks' },
  { id: 'st-hf-c', eventId: 'harvest-festival', code: 'C', name: 'Crafts and games' },
  { id: 'st-hf-d', eventId: 'harvest-festival', code: 'D', name: 'Volunteer desk' },
];

/** Registrations by other (example) people, so the check-in desk has someone to find. */
export const SEED_REGISTRATIONS: Registration[] = [
  { id: 'reg-seed-1', eventId: 'board-game-boba', name: 'Mei Chen (example)', email: 'mei.c@example.com', guests: 0, shuttleSeat: false, createdAt: '2026-11-20T10:00:00' },
  { id: 'reg-seed-2', eventId: 'board-game-boba', name: 'Alex Kim (example)', email: 'alex.k@example.com', guests: 1, shuttleSeat: false, createdAt: '2026-11-21T10:00:00' },
  { id: 'reg-seed-3', eventId: 'board-game-boba', name: 'Priya Nair (example)', email: 'priya.n@example.com', guests: 0, shuttleSeat: false, createdAt: '2026-11-22T10:00:00' },
  { id: 'reg-seed-4', eventId: 'harvest-festival', name: 'Sam Park (example)', email: 'sam.p@example.com', guests: 2, shuttleSeat: true, pickup: '30 minutes before the start', createdAt: '2026-11-18T10:00:00' },
];

export const SEED_CHECKINS: CheckIn[] = [
  { id: 'ci-seed-1', eventId: 'board-game-boba', stationId: 'st-bg-a', personKey: 'reg-seed-1', displayName: 'Mei Chen (example)', kind: 'registered', at: '2026-12-10T18:04:00' },
  { id: 'ci-seed-2', eventId: 'board-game-boba', stationId: 'st-bg-b', personKey: 'reg-seed-1', displayName: 'Mei Chen (example)', kind: 'registered', at: '2026-12-10T18:20:00' },
];

export function isSeedId(id: string): boolean {
  return id.includes('seed');
}

export function orgBySlug(slug: string | null | undefined): Org | undefined {
  return ORGS.find((o) => o.slug === slug);
}

export function roomById(id: string | undefined): Room | undefined {
  return ROOMS.find((r) => r.id === id);
}

export function vendorById(id: string | undefined): Vendor | undefined {
  return VENDORS.find((v) => v.id === id);
}
