import { describe, expect, it } from 'vitest';

import { ORGS, ROOMS, SEED_BOOKINGS, SEED_EVENTS } from '@/mocks/data';

import {
  canMoveRequest,
  canRegister,
  purgeClosedRequests,
  eventStatusAfterRoomDecision,
  filterEvents,
  initialBookingStatus,
  initialEventStatus,
  replyBy,
  routeRequest,
  roomsThatFit,
  searchOrgs,
  validateBooking,
} from './rules';
import type { CommunityEvent } from './types';

const TODAY = '2026-12-01';
const room = (id: string) => ROOMS.find((r) => r.id === id)!;
const event = (over: Partial<CommunityEvent> = {}): CommunityEvent => ({ ...SEED_EVENTS[0], ...over });

describe('events: where it is and Pending room (FR-1.3 to FR-1.6)', () => {
  it('publishes an event with no room and holds an event at the center as Pending room', () => {
    expect(initialEventStatus({ kind: 'none', address: 'Ada Hayden Park' })).toBe('published');
    expect(initialEventStatus({ kind: 'room', roomId: 'main-hall' })).toBe('pending_room');
  });

  it('publishes a pending event when its room is confirmed and flags it when declined', () => {
    expect(eventStatusAfterRoomDecision('pending_room', 'confirmed')).toBe('published');
    expect(eventStatusAfterRoomDecision('pending_room', 'declined')).toBe('room_declined');
    expect(eventStatusAfterRoomDecision('pending_room', 'pending_review')).toBe('pending_room');
    expect(eventStatusAfterRoomDecision('published', 'declined')).toBe('published');
  });

  it('hides pending events and past events from the public list (FR-1.5, FR-1.7)', () => {
    const list = [
      event({ id: 'a', date: '2026-12-05' }),
      event({ id: 'b', date: '2026-12-06', status: 'pending_room' }),
      event({ id: 'c', date: '2026-11-01' }),
    ];
    expect(filterEvents(list, 'all', TODAY).map((e) => e.id)).toEqual(['a']);
  });

  it('filters by category and "no room needed" and sorts by date', () => {
    const noRoom = filterEvents(SEED_EVENTS, 'no_room', TODAY);
    expect(noRoom.length).toBeGreaterThan(0);
    expect(noRoom.every((e) => e.where.kind === 'none')).toBe(true);
    const centers = filterEvents(SEED_EVENTS, 'center', TODAY);
    expect(centers.every((e) => e.category === 'center')).toBe(true);
    const all = filterEvents(SEED_EVENTS, 'all', TODAY);
    expect(all.map((e) => e.date)).toEqual([...all.map((e) => e.date)].sort());
  });
});

describe('registration (FR-1.8)', () => {
  const e = event({ id: 'x', capacity: 10, registered: 8 });

  it('accepts a valid registration', () => {
    expect(canRegister(e, 'a@example.com', 1, [])).toEqual({ ok: true });
  });

  it('rejects duplicates by email, bad emails, and going over capacity', () => {
    const existing = [{ id: 'r1', eventId: 'x', name: 'A', email: 'A@example.com', guests: 0, shuttleSeat: false, createdAt: '' }];
    expect(canRegister(e, 'a@example.com', 0, existing).ok).toBe(false);
    expect(canRegister(e, 'not-an-email', 0, []).ok).toBe(false);
    expect(canRegister(e, 'b@example.com', 2, []).ok).toBe(false);
  });

  it('rejects registration for an event that is not published', () => {
    expect(canRegister(event({ status: 'pending_room' }), 'a@example.com', 0, []).ok).toBe(false);
  });
});

describe('room booking rules (FR-2.3, FR-2.9, FR-2.10)', () => {
  it('books meeting rooms instantly and sends halls to review', () => {
    expect(initialBookingStatus(room('community-room'))).toBe('confirmed');
    expect(initialBookingStatus(room('main-hall'))).toBe('pending_review');
  });

  it('accepts a booking inside every limit', () => {
    expect(validateBooking(room('community-room'), { date: '2026-12-20', start: '10:00', end: '12:00', guests: 30 }, [], TODAY)).toEqual([]);
  });

  it('enforces the booking window, daily limit, capacity, and time order', () => {
    const r = room('community-room');
    expect(validateBooking(r, { date: '2027-02-01', start: '10:00', end: '11:00', guests: 10 }, [], TODAY).join()).toMatch(/30 days ahead/);
    expect(validateBooking(r, { date: '2026-12-20', start: '10:00', end: '14:00', guests: 10 }, [], TODAY).join()).toMatch(/3 hours a day/);
    expect(validateBooking(r, { date: '2026-12-20', start: '10:00', end: '11:00', guests: 61 }, [], TODAY).join()).toMatch(/up to 60/);
    expect(validateBooking(r, { date: '2026-12-20', start: '11:00', end: '10:00', guests: 10 }, [], TODAY).join()).toMatch(/after the start/);
    expect(validateBooking(r, { date: '2026-11-20', start: '10:00', end: '11:00', guests: 10 }, [], TODAY).join()).toMatch(/past/);
  });

  it('rejects double-booking the same room but allows back-to-back slots', () => {
    const r = room('community-room');
    // Seed: Community Room is booked Dec 10, 6–9 PM.
    expect(validateBooking(r, { date: '2026-12-10', start: '19:00', end: '20:00', guests: 10 }, SEED_BOOKINGS, TODAY).join()).toMatch(/already booked/);
    expect(validateBooking(r, { date: '2026-12-10', start: '16:00', end: '18:00', guests: 10 }, SEED_BOOKINGS, TODAY)).toEqual([]);
  });

  it('only suggests rooms that fit the group and type', () => {
    expect(roomsThatFit(ROOMS, 100, 'any').map((r) => r.id)).toEqual(['main-hall', 'garden-pavilion']);
    expect(roomsThatFit(ROOMS, 10, 'meeting').every((r) => r.type === 'meeting')).toBe(true);
  });
});

describe('organizations directory (FR-8.1)', () => {
  it('searches by name and filters by type', () => {
    expect(searchOrgs(ORGS, 'japanese', 'all').map((o) => o.slug)).toEqual(['ja']);
    expect(searchOrgs(ORGS, '', 'center').map((o) => o.slug)).toEqual(['pappajohn', 'sic']);
    expect(searchOrgs(ORGS, '', 'volunteer').every((o) => o.volunteerPartner)).toBe(true);
  });
});

describe('contact requests (FR-1.24, FR-1.25)', () => {
  it('only allows forward status moves', () => {
    expect(canMoveRequest('new', 'contacted')).toBe(true);
    expect(canMoveRequest('contacted', 'converted')).toBe(true);
    expect(canMoveRequest('converted', 'new')).toBe(false);
    expect(canMoveRequest('closed', 'contacted')).toBe(false);
  });

  it('sets the reply-by date 3 business days out, skipping weekends', () => {
    expect(replyBy('2026-11-27T09:00:00')).toBe('2026-12-02'); // Friday → Wednesday
    expect(replyBy('2026-11-30T09:00:00')).toBe('2026-12-03'); // Monday → Thursday
  });

  it('routes event requests to the host and others to the Events Coordinator', () => {
    expect(routeRequest(SEED_EVENTS.find((e) => e.id === 'pitch-night'))).toBe('pappajohn');
    expect(routeRequest(undefined)).toBe('coordinator');
  });

  it('deletes closed requests 90 days after closing (BR-13)', () => {
    const base = { name: 'A', email: 'a@example.com', prefers: 'email' as const, intent: 'unsure' as const, about: '', timing: '', message: '', routedTo: 'asu', createdAt: '' };
    const reqs = [
      { ...base, id: 'old', status: 'closed' as const },
      { ...base, id: 'recent', status: 'closed' as const },
      { ...base, id: 'open', status: 'new' as const },
    ];
    const kept = purgeClosedRequests(reqs, { old: '2026-08-01', recent: '2026-11-01' }, TODAY);
    expect(kept.map((r) => r.id)).toEqual(['recent', 'open']);
  });
});
