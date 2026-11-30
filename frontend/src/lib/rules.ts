// Business rules from the SRS, kept as pure functions so they can be unit tested
// and moved to the Django API later without changing the screens.

import type {
  BookingStatus,
  CommunityEvent,
  ContactRequest,
  EventCategory,
  EventStatus,
  EventWhere,
  Org,
  OrgType,
  Registration,
  CheckIn,
  Station,
  RequestStatus,
  Room,
  RoomBooking,
} from './types';

// ---------- time helpers

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function daysBetween(fromIso: string, toIso: string): number {
  const a = Date.UTC(...ymd(fromIso));
  const b = Date.UTC(...ymd(toIso));
  return Math.round((b - a) / 86_400_000);
}

function ymd(iso: string): [number, number, number] {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return [y, m - 1, d];
}

export function todayIso(now: Date = new Date()): string {
  // America/Chicago is close enough to local time for a demo; use the local date.
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// ---------- events (FR-1.3 to FR-1.8)

/** FR-1.4 / FR-1.5: no room → publishes after approval; at the center → "Pending room" draft. */
export function initialEventStatus(where: EventWhere): EventStatus {
  return where.kind === 'room' ? 'pending_room' : 'published';
}

/** FR-1.5 / FR-1.6: the room decision moves a pending event on. */
export function eventStatusAfterRoomDecision(current: EventStatus, booking: BookingStatus): EventStatus {
  if (current !== 'pending_room') return current;
  if (booking === 'confirmed') return 'published';
  if (booking === 'declined') return 'room_declined';
  return current;
}

/** Only published events are public (FR-1.5: pending drafts are hidden). */
export function isPublic(e: CommunityEvent): boolean {
  return e.status === 'published';
}

export function spotsLeft(e: CommunityEvent): number {
  return Math.max(0, e.capacity - e.registered);
}

export type EventFilter = 'all' | 'featured' | EventCategory | 'no_room';

/** FR-1.7: filter upcoming events by organization type, category, and "no room needed". */
export function filterEvents(events: CommunityEvent[], filter: EventFilter, today: string): CommunityEvent[] {
  return events
    .filter(isPublic)
    .filter((e) => e.date >= today)
    .filter((e) => {
      switch (filter) {
        case 'all':
          return true;
        case 'featured':
          return e.featured;
        case 'no_room':
          return e.where.kind === 'none';
        default:
          return e.category === filter;
      }
    })
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}

export type RegistrationCheck = { ok: true } | { ok: false; reason: string };

/** FR-1.8: register without duplicates and without going over capacity. */
export function canRegister(
  e: CommunityEvent,
  email: string,
  guests: number,
  existing: Registration[],
): RegistrationCheck {
  if (!isPublic(e)) return { ok: false, reason: 'This event is not open for registration yet.' };
  const clean = email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean)) return { ok: false, reason: 'Enter a valid email address.' };
  if (existing.some((r) => r.eventId === e.id && r.email.toLowerCase() === clean)) {
    return { ok: false, reason: 'You are already registered for this event with this email.' };
  }
  if (guests < 0 || guests > 5) return { ok: false, reason: 'You can bring up to 5 guests.' };
  if (1 + guests > spotsLeft(e)) return { ok: false, reason: `Only ${spotsLeft(e)} spots are left.` };
  return { ok: true };
}

// ---------- rooms (FR-2.3, FR-2.9, FR-2.10)

export type BookingInput = { date: string; start: string; end: string; guests: number };

/** Returns every problem with a booking request; an empty list means it can be sent. */
export function validateBooking(
  room: Room,
  input: BookingInput,
  existing: RoomBooking[],
  today: string,
): string[] {
  const errors: string[] = [];
  const s = toMinutes(input.start);
  const e = toMinutes(input.end);
  const ahead = daysBetween(today, input.date);

  if (!input.date) errors.push('Pick a date.');
  else if (ahead < 0) errors.push('Pick a date that is not in the past.');
  else if (ahead > room.windowDays) errors.push(`${room.name} can be booked up to ${room.windowDays} days ahead.`);

  if (e <= s) errors.push('The end time must be after the start time.');
  if (room.dailyLimitHours > 0 && e - s > room.dailyLimitHours * 60) {
    errors.push(`${room.name} can be held for up to ${room.dailyLimitHours} hours a day.`);
  }
  if (input.guests < 1) errors.push('Enter how many guests you expect.');
  else if (input.guests > room.capacity) errors.push(`${room.name} holds up to ${room.capacity} people.`);

  // The database rejects double-booking (exclusion constraint); the prototype checks it here.
  const clash = existing.some(
    (b) =>
      b.roomId === room.id &&
      b.date === input.date &&
      b.status !== 'declined' &&
      toMinutes(b.start) < e &&
      s < toMinutes(b.end),
  );
  if (clash) errors.push(`${room.name} is already booked at that time.`);
  return errors;
}

/** FR-2.9: rooms that book instantly are confirmed at once; others wait for review. */
export function initialBookingStatus(room: Room): BookingStatus {
  return room.tier === 'instant' ? 'confirmed' : 'pending_review';
}

export function roomsThatFit(rooms: Room[], guests: number, type: Room['type'] | 'any'): Room[] {
  return rooms.filter((r) => r.capacity >= guests && (type === 'any' || r.type === type));
}

// ---------- organizations (FR-8.1)

export function searchOrgs(orgs: Org[], query: string, type: OrgType | 'all' | 'volunteer'): Org[] {
  const q = query.trim().toLowerCase();
  return orgs.filter((o) => {
    if (type === 'volunteer' && !o.volunteerPartner) return false;
    if (type !== 'all' && type !== 'volunteer' && o.type !== type) return false;
    if (!q) return true;
    return [o.name, o.short, o.blurb, o.about].some((t) => t.toLowerCase().includes(q));
  });
}

// ---------- contact requests (FR-1.24, FR-1.25, BR-13)

const NEXT: Record<RequestStatus, RequestStatus[]> = {
  new: ['contacted', 'converted', 'closed'],
  contacted: ['converted', 'closed'],
  converted: [],
  closed: [],
};

export function canMoveRequest(from: RequestStatus, to: RequestStatus): boolean {
  return NEXT[from].includes(to);
}

/** Requests about an event go to its host; anything else goes to the Events Coordinator. */
export function routeRequest(event: CommunityEvent | undefined): string {
  return event?.orgSlug ?? 'coordinator';
}

/** Reply within 3 business days (FR-1.24); weekends do not count. */
export function replyBy(createdIso: string): string {
  const d = new Date(createdIso);
  let added = 0;
  while (added < 3) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) added++;
  }
  return todayIso(d);
}

/** BR-13: closed requests are deleted 90 days after closing. */
export function purgeClosedRequests(requests: ContactRequest[], closedOn: Record<string, string>, today: string) {
  return requests.filter((r) => r.status !== 'closed' || !closedOn[r.id] || daysBetween(closedOn[r.id], today) < 90);
}

export function requestCounts(requests: ContactRequest[]): Record<RequestStatus | 'all', number> {
  const c = { all: requests.length, new: 0, contacted: 0, converted: 0, closed: 0 };
  for (const r of requests) c[r.status]++;
  return c;
}

// ---------- formatting

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' }) {
  const [y, m, d] = ymd(iso);
  return new Date(y, m, d).toLocaleDateString('en-US', opts);
}

export function formatTime(hhmm: string): string {
  const mins = toMinutes(hhmm);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12}:00 ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function makeRef(prefix: string, n: number): string {
  return `${prefix}-${String(n).padStart(4, '0')}`;
}

// ---------- check-in (FR-1.8 to FR-1.14, FR-1.20)

/** Finds a registration by NetID (email name), email, confirmation code, or full name. */
export function findRegistration(query: string, eventId: string, registrations: Registration[]): Registration | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  return registrations.find((r) => {
    if (r.eventId !== eventId) return false;
    const email = r.email.toLowerCase();
    return email === q || email.split('@')[0] === q || r.id.toLowerCase() === q || r.name.toLowerCase().replace(' (example)', '') === q.replace(' (example)', '');
  });
}

/** The key that makes a person count once, no matter how many stations they visit (FR-1.11). */
export function personKeyFor(query: string, match: Registration | undefined): string {
  return match ? match.id : `guest:${query.trim().toLowerCase()}`;
}

export type CheckInStats = { total: number; unique: number; walkIns: number; perStation: Record<string, number> };

/** FR-1.12: totals for all stations or for the selected stations. */
export function checkInStats(checkins: CheckIn[], stationIds?: string[]): CheckInStats {
  const list = stationIds ? checkins.filter((c) => stationIds.includes(c.stationId)) : checkins;
  const perStation: Record<string, number> = {};
  for (const c of list) perStation[c.stationId] = (perStation[c.stationId] ?? 0) + 1;
  return {
    total: list.length,
    unique: new Set(list.map((c) => c.personKey)).size,
    walkIns: list.filter((c) => c.kind === 'walk_in').length,
    perStation,
  };
}

/** FR-1.14: export check-ins as CSV. */
export function checkInsToCsv(checkins: CheckIn[], stations: Station[]): string {
  const esc = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const rows = checkins.map((c) => {
    const st = stations.find((s) => s.id === c.stationId);
    return [c.at, st ? `${st.code} · ${st.name}` : c.stationId, c.displayName, c.kind].map(esc).join(',');
  });
  return ['time,station,person,type', ...rows].join('\n');
}

// ---------- calendar (FR-2.2, WBS 11.1)

/** Monday-first weeks covering the month; days outside the month are included to fill the weeks. */
export function monthGrid(year: number, month: number): string[][] {
  const first = new Date(year, month, 1);
  const start = new Date(first);
  start.setDate(1 - ((first.getDay() + 6) % 7));
  const weeks: string[][] = [];
  const d = new Date(start);
  do {
    const week: string[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(todayIso(d));
      d.setDate(d.getDate() + 1);
    }
    weeks.push(week);
  } while (d.getMonth() === month);
  return weeks;
}

export type CalendarItem = {
  id: string;
  date: string;
  start: string;
  label: string;
  kind: 'event' | 'room';
  href?: string;
};

/**
 * Items shown on the shared calendar: public events (cardinal chips) and room bookings that are not
 * a public event (neutral "Reserved" chips, no details). Pending events stay hidden (FR-1.5).
 */
export function calendarItems(events: CommunityEvent[], bookings: RoomBooking[], show: 'all' | 'events' | 'rooms', roomName: (id: string) => string): CalendarItem[] {
  const items: CalendarItem[] = [];
  if (show !== 'rooms') {
    for (const e of events.filter(isPublic)) {
      items.push({ id: e.id, date: e.date, start: e.start, label: `${formatTime(e.start).replace(':00', '')} ${e.title}`, kind: 'event', href: `/events/${e.id}` });
    }
  }
  if (show !== 'events') {
    const publicBookings = new Set(events.filter(isPublic).map((e) => e.bookingId));
    for (const b of bookings.filter((x) => x.status !== 'declined' && !publicBookings.has(x.id))) {
      items.push({ id: b.id, date: b.date, start: b.start, label: `${roomName(b.roomId)} reserved`, kind: 'room' });
    }
  }
  return items.sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}
