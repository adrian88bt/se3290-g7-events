import { beforeEach, describe, expect, it } from 'vitest';

import { todayIso } from '@/lib/rules';

import { useDemo } from './demoStore';

function inDays(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return todayIso(d);
}

beforeEach(() => {
  localStorage.clear();
  useDemo.getState().reset();
});

describe('Host an Event package (FR-1.3 to FR-1.6)', () => {
  const base = { description: '', category: 'student' as const, start: '18:00', end: '20:00', capacity: 40, shuttle: false };

  it('publishes an event with no room right away', () => {
    const res = useDemo.getState().hostEvent({ ...base, title: 'Park cleanup', date: inDays(5), where: { kind: 'none', address: 'Brookside Park' } });
    expect(res.ok && res.value.status).toBe('published');
  });

  it('publishes at once when the room books instantly', () => {
    const res = useDemo.getState().hostEvent({ ...base, title: 'Study night', date: inDays(5), where: { kind: 'room', roomId: 'community-room' } });
    expect(res.ok && res.value.status).toBe('published');
  });

  it('holds a hall event as Pending room until the coordinator decides', () => {
    const s = useDemo.getState();
    const res = s.hostEvent({ ...base, title: 'Winter concert', capacity: 150, date: inDays(20), where: { kind: 'room', roomId: 'main-hall' } });
    if (!res.ok) throw new Error(res.errors.join());
    expect(res.value.status).toBe('pending_room');

    useDemo.getState().decideBooking(res.value.bookingId!, 'confirmed');
    expect(useDemo.getState().events.find((e) => e.id === res.value.id)?.status).toBe('published');
  });

  it('lets the organizer switch to "No room needed" after a decline', () => {
    const res = useDemo.getState().hostEvent({ ...base, title: 'Craft fair', capacity: 100, date: inDays(20), where: { kind: 'room', roomId: 'garden-pavilion' } });
    if (!res.ok) throw new Error(res.errors.join());
    useDemo.getState().decideBooking(res.value.bookingId!, 'declined');
    expect(useDemo.getState().events.find((e) => e.id === res.value.id)?.status).toBe('room_declined');

    useDemo.getState().switchToNoRoom(res.value.id, 'Ames Public Library');
    const after = useDemo.getState().events.find((e) => e.id === res.value.id)!;
    expect(after.status).toBe('published');
    expect(after.where).toEqual({ kind: 'none', address: 'Ames Public Library' });
  });

  it('refuses a room event that breaks a booking rule and creates nothing', () => {
    const before = useDemo.getState().events.length;
    const res = useDemo.getState().hostEvent({ ...base, title: 'Too long', start: '09:00', end: '17:00', date: inDays(5), where: { kind: 'room', roomId: 'community-room' } });
    expect(res.ok).toBe(false);
    expect(useDemo.getState().events.length).toBe(before);
  });
});

describe('registration and requests', () => {
  it('registers once per email and updates the count', () => {
    const s = useDemo.getState();
    const before = s.events.find((e) => e.id === 'board-game-boba')!.registered;
    expect(s.register('board-game-boba', { name: 'A', email: 'a@example.com', guests: 2, shuttleSeat: false }).ok).toBe(true);
    expect(useDemo.getState().events.find((e) => e.id === 'board-game-boba')!.registered).toBe(before + 3);
    expect(useDemo.getState().register('board-game-boba', { name: 'A', email: 'a@example.com', guests: 0, shuttleSeat: false }).ok).toBe(false);
  });

  it('routes a request about an event to its host and moves it through the inbox', () => {
    const req = useDemo.getState().sendRequest({
      name: 'Riley',
      email: 'riley@example.com',
      prefers: 'email',
      intent: 'collaborate',
      about: 'Startup pitch night',
      timing: 'Flexible',
      message: 'We can bring judges.',
      eventId: 'pitch-night',
    });
    expect(req.routedTo).toBe('pappajohn');
    expect(useDemo.getState().moveRequest(req.id, 'contacted')).toBe(true);
    expect(useDemo.getState().moveRequest(req.id, 'new')).toBe(false);
  });

  it('sends general requests to the Events Coordinator', () => {
    const req = useDemo.getState().sendRequest({ name: 'Sam', email: 's@example.com', prefers: 'email', intent: 'unsure', about: 'x', timing: 'x', message: 'Hello there' });
    expect(req.routedTo).toBe('coordinator');
  });
});

describe('check-in at stations (FR-1.9 to FR-1.11)', () => {
  it('matches registered people, flags repeat check-ins, and records guests and walk-ins', () => {
    const s = useDemo.getState();
    const first = s.checkIn('board-game-boba', 'st-bg-a', 'alex.k');
    if (!first.ok) throw new Error(first.errors.join());
    expect(first.value.checkin.kind).toBe('registered');
    expect(first.value.repeat).toBe(false);

    const again = useDemo.getState().checkIn('board-game-boba', 'st-bg-b', 'Alex Kim');
    expect(again.ok && again.value.repeat).toBe(true);

    const guest = useDemo.getState().checkIn('board-game-boba', 'st-bg-a', 'Robin Guest');
    expect(guest.ok && guest.value.checkin.kind).toBe('guest');
    const walk = useDemo.getState().checkIn('board-game-boba', 'st-bg-a', 'Pat Walk', true);
    expect(walk.ok && walk.value.checkin.kind).toBe('walk_in');
  });

  it('refuses an empty check-in or a station from another event', () => {
    expect(useDemo.getState().checkIn('board-game-boba', 'st-bg-a', '  ').ok).toBe(false);
    expect(useDemo.getState().checkIn('board-game-boba', 'st-hf-a', 'mei.c').ok).toBe(false);
  });

  it('adds stations with the next letter', () => {
    expect(useDemo.getState().addStation('board-game-boba', 'Game shelf').code).toBe('C');
  });
});
