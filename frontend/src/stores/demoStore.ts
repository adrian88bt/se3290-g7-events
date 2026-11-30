'use client';

// Mock service layer. Screens call these actions instead of an API; a later release swaps
// them for calls to the Django REST API without changing the screens. State is kept in
// localStorage so the demo survives a page refresh.

import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  canMoveRequest,
  canRegister,
  findRegistration,
  personKeyFor,
  eventStatusAfterRoomDecision,
  initialBookingStatus,
  initialEventStatus,
  makeRef,
  routeRequest,
  todayIso,
  validateBooking,
} from '@/lib/rules';
import type {
  CheckIn,
  CommunityEvent,
  ContactRequest,
  EventCategory,
  EventWhere,
  Registration,
  RequestStatus,
  RoomBooking,
  Station,
} from '@/lib/types';
import {
  DEMO_USER,
  SEED_BOOKINGS,
  SEED_CHECKINS,
  SEED_EVENTS,
  SEED_REGISTRATIONS,
  SEED_REQUESTS,
  SEED_STATIONS,
  roomById,
} from '@/mocks/data';

export type Result<T> = { ok: true; value: T } | { ok: false; errors: string[] };

export type NewEventInput = {
  title: string;
  description: string;
  category: EventCategory;
  date: string;
  start: string;
  end: string;
  capacity: number;
  where: EventWhere;
  vendorId?: string;
  shuttle: boolean;
};

export type BookingRequest = {
  roomId: string;
  date: string;
  start: string;
  end: string;
  guests: number;
  purpose: string;
  vendorId?: string;
  eventId?: string;
};

export type RequestInput = Omit<ContactRequest, 'id' | 'routedTo' | 'status' | 'createdAt' | 'outcome'> & {
  /** The event the request is about, if any; its host receives the request. */
  eventId?: string;
  /** The organization page the request came from, if it is not about a specific event. */
  orgSlug?: string;
};

type State = {
  events: CommunityEvent[];
  bookings: RoomBooking[];
  registrations: Registration[];
  requests: ContactRequest[];
  stations: Station[];
  checkins: CheckIn[];
  counter: number;
};

export type CheckInResult = { checkin: CheckIn; registration?: Registration; repeat: boolean };

type Actions = {
  register: (eventId: string, r: Omit<Registration, 'id' | 'eventId' | 'createdAt'>) => Result<Registration>;
  cancelRegistration: (id: string) => void;
  bookRoom: (req: BookingRequest) => Result<RoomBooking>;
  hostEvent: (input: NewEventInput) => Result<CommunityEvent>;
  /** Stands in for the Rooms Coordinator's review screen (back office is out of scope). */
  decideBooking: (bookingId: string, decision: 'confirmed' | 'declined') => void;
  /** FR-1.6: after a decline, the organizer can switch the event to "No room needed". */
  switchToNoRoom: (eventId: string, address: string) => void;
  sendRequest: (input: RequestInput) => ContactRequest;
  moveRequest: (id: string, to: RequestStatus, outcome?: string) => boolean;
  /** FR-1.8, FR-1.10, FR-1.11: check in at a station by NetID, email, confirmation code, or name. */
  checkIn: (eventId: string, stationId: string, query: string, walkIn?: boolean) => Result<CheckInResult>;
  /** FR-1.9: add a station to an event. */
  addStation: (eventId: string, name: string) => Station;
  reset: () => void;
};

const seed = (): State => ({
  events: SEED_EVENTS.map((e) => ({ ...e })),
  bookings: SEED_BOOKINGS.map((b) => ({ ...b })),
  registrations: SEED_REGISTRATIONS.map((r) => ({ ...r })),
  requests: SEED_REQUESTS.map((r) => ({ ...r })),
  stations: SEED_STATIONS.map((x) => ({ ...x })),
  checkins: SEED_CHECKINS.map((c) => ({ ...c })),
  counter: 10,
});

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40);

export const useDemo = create<State & Actions>()(
  persist(
    (set, get) => ({
      ...seed(),

      register: (eventId, r) => {
        const s = get();
        const event = s.events.find((e) => e.id === eventId);
        if (!event) return { ok: false, errors: ['Event not found.'] };
        const check = canRegister(event, r.email, r.guests, s.registrations);
        if (!check.ok) return { ok: false, errors: [check.reason] };
        const reg: Registration = {
          ...r,
          id: `reg-${s.counter + 1}`,
          eventId,
          createdAt: new Date().toISOString(),
        };
        set({
          counter: s.counter + 1,
          registrations: [...s.registrations, reg],
          events: s.events.map((e) => (e.id === eventId ? { ...e, registered: e.registered + 1 + r.guests } : e)),
        });
        return { ok: true, value: reg };
      },

      cancelRegistration: (id) => {
        const s = get();
        const reg = s.registrations.find((r) => r.id === id);
        if (!reg) return;
        set({
          registrations: s.registrations.filter((r) => r.id !== id),
          events: s.events.map((e) =>
            e.id === reg.eventId ? { ...e, registered: Math.max(0, e.registered - 1 - reg.guests) } : e,
          ),
        });
      },

      bookRoom: (req) => {
        const s = get();
        const room = roomById(req.roomId);
        if (!room) return { ok: false, errors: ['Pick a room.'] };
        const errors = validateBooking(room, req, s.bookings, todayIso());
        if (errors.length) return { ok: false, errors };
        const n = s.counter + 1;
        const booking: RoomBooking = {
          ...req,
          id: `b-${n}`,
          ref: makeRef(`RM-${req.date.slice(5, 7)}${req.date.slice(8, 10)}`, n),
          status: initialBookingStatus(room),
          createdAt: new Date().toISOString(),
        };
        set({ counter: n, bookings: [...s.bookings, booking] });
        return { ok: true, value: booking };
      },

      hostEvent: (input) => {
        const errors: string[] = [];
        if (input.title.trim().length < 3) errors.push('Give the event a name.');
        if (!input.date) errors.push('Pick a date.');
        if (input.where.kind === 'none' && !input.where.address.trim()) {
          errors.push('Add an address or link for an event with no room.');
        }
        if (errors.length) return { ok: false, errors };

        let bookingId: string | undefined;
        let status = initialEventStatus(input.where);
        const id = `${slug(input.title)}-${get().counter + 1}`;

        if (input.where.kind === 'room') {
          const booked = get().bookRoom({
            roomId: input.where.roomId,
            date: input.date,
            start: input.start,
            end: input.end,
            guests: input.capacity,
            purpose: input.title,
            vendorId: input.vendorId,
            eventId: id,
          });
          if (!booked.ok) return booked;
          bookingId = booked.value.id;
          // A room that books instantly confirms at once, so the event publishes right away.
          status = eventStatusAfterRoomDecision(status, booked.value.status);
        }

        const s = get();
        const event: CommunityEvent = {
          id,
          title: input.title.trim(),
          orgSlug: DEMO_USER.orgSlug,
          host: 'Asian Student Union',
          date: input.date,
          start: input.start,
          end: input.end,
          where: input.where,
          category: input.category,
          description: input.description.trim() || 'Details coming soon.',
          audience: 'Everyone',
          accessibility: input.where.kind === 'room' ? (roomById(input.where.roomId)?.accessibility ?? '') : 'Ask the host',
          capacity: input.capacity,
          registered: 0,
          shuttle: input.shuttle,
          featured: false,
          status,
          bookingId,
        };
        set({ counter: s.counter + 1, events: [...s.events, event] });
        return { ok: true, value: event };
      },

      decideBooking: (bookingId, decision) => {
        const s = get();
        const booking = s.bookings.find((b) => b.id === bookingId);
        if (!booking || booking.status !== 'pending_review') return;
        set({
          bookings: s.bookings.map((b) => (b.id === bookingId ? { ...b, status: decision } : b)),
          events: s.events.map((e) =>
            e.bookingId === bookingId ? { ...e, status: eventStatusAfterRoomDecision(e.status, decision) } : e,
          ),
        });
      },

      switchToNoRoom: (eventId, address) => {
        set({
          events: get().events.map((e) =>
            e.id === eventId && e.status === 'room_declined'
              ? { ...e, where: { kind: 'none', address }, status: 'published', bookingId: undefined }
              : e,
          ),
        });
      },

      sendRequest: (input) => {
        const s = get();
        const { eventId, orgSlug, ...rest } = input;
        const event = s.events.find((e) => e.id === eventId);
        const req: ContactRequest = {
          ...rest,
          id: `r-${s.counter + 1}`,
          routedTo: event ? routeRequest(event) : (orgSlug ?? 'coordinator'),
          status: 'new',
          createdAt: new Date().toISOString(),
        };
        set({ counter: s.counter + 1, requests: [req, ...s.requests] });
        return req;
      },

      moveRequest: (id, to, outcome) => {
        const s = get();
        const req = s.requests.find((r) => r.id === id);
        if (!req || !canMoveRequest(req.status, to)) return false;
        set({ requests: s.requests.map((r) => (r.id === id ? { ...r, status: to, outcome } : r)) });
        return true;
      },

      checkIn: (eventId, stationId, query, walkIn = false) => {
        const s = get();
        const q = query.trim();
        if (!q) return { ok: false, errors: ['Tap your ISU card, or type your NetID or name.'] };
        if (!s.stations.some((x) => x.id === stationId && x.eventId === eventId)) return { ok: false, errors: ['Pick a station.'] };
        const registration = walkIn ? undefined : findRegistration(q, eventId, s.registrations);
        const personKey = personKeyFor(q, registration);
        const repeat = s.checkins.some((c) => c.eventId === eventId && c.personKey === personKey);
        const checkin: CheckIn = {
          id: `ci-${s.counter + 1}`,
          eventId,
          stationId,
          personKey,
          displayName: registration?.name ?? q,
          kind: registration ? 'registered' : walkIn ? 'walk_in' : 'guest',
          at: new Date().toISOString(),
        };
        set({ counter: s.counter + 1, checkins: [checkin, ...s.checkins] });
        return { ok: true, value: { checkin, registration, repeat } };
      },

      addStation: (eventId, name) => {
        const s = get();
        const used = s.stations.filter((x) => x.eventId === eventId).length;
        const station: Station = { id: `st-${s.counter + 1}`, eventId, code: String.fromCharCode(65 + used), name: name.trim() || 'New station' };
        set({ counter: s.counter + 1, stations: [...s.stations, station] });
        return station;
      },

      reset: () => set({ ...seed() }),
    }),
    {
      name: 'bcs-demo-v2',
      storage: createJSONStorage(() => localStorage),
      partialize: ({ events, bookings, registrations, requests, stations, checkins, counter }) => ({
        events,
        bookings,
        registrations,
        requests,
        stations,
        checkins,
        counter,
      }),
    },
  ),
);

/**
 * True after the first client render. Pages that read the demo store wait for it, so the
 * server HTML (seed data) and the first client render (localStorage data) always match.
 */
export function useHydrated(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}
