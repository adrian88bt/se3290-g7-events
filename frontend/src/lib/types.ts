// Domain types for the functional prototype. They follow the SRS entities (events, rooms,
// organizations, vendors, contact requests) but hold demo data only.

export type OrgType = 'student' | 'center';

export type Org = {
  slug: string;
  name: string;
  short: string;
  type: OrgType;
  blurb: string;
  about: string;
  meets: string;
  email: string;
  officeHours: string;
  socials: string[];
  officers: { role: string; name: string; inbox: string }[];
  awards: string[];
  volunteerPartner: boolean;
};

export type RoomType = 'hall' | 'meeting' | 'outdoor';
/** FR-2.9: "Books instantly" (self-service) or "Needs review" by the Rooms Coordinator. */
export type BookingTier = 'instant' | 'review';

export type Room = {
  id: string;
  name: string;
  type: RoomType;
  capacity: number;
  fee: number;
  description: string;
  accessibility: string;
  tier: BookingTier;
  /** FR-2.10: how many days ahead the room can be booked. */
  windowDays: number;
  /** FR-2.10: hours per day one person can hold (0 = no daily limit). */
  dailyLimitHours: number;
};

export type Vendor = {
  id: string;
  name: string;
  cuisine: string;
  allergens: string[];
  approved: boolean;
};

export type EventCategory = 'student' | 'center' | 'volunteer';

/** FR-1.3: every event says where it is. */
export type EventWhere = { kind: 'none'; address: string } | { kind: 'room'; roomId: string };

/** FR-1.4 to FR-1.6: an event at the center waits as "Pending room" until its booking is confirmed. */
export type EventStatus = 'pending_room' | 'published' | 'room_declined';

export type CommunityEvent = {
  id: string;
  title: string;
  orgSlug: string | null;
  host: string;
  date: string; // yyyy-mm-dd
  start: string; // HH:MM, 24 h
  end: string;
  where: EventWhere;
  category: EventCategory;
  description: string;
  audience: string;
  accessibility: string;
  capacity: number;
  registered: number;
  shuttle: boolean;
  featured: boolean;
  status: EventStatus;
  /** Room booking that holds this event, when it is at the center. */
  bookingId?: string;
};

export type Registration = {
  id: string;
  eventId: string;
  name: string;
  email: string;
  guests: number;
  shuttleSeat: boolean;
  pickup?: string;
  createdAt: string;
};

export type BookingStatus = 'pending_review' | 'confirmed' | 'declined';

export type RoomBooking = {
  id: string;
  ref: string;
  roomId: string;
  date: string;
  start: string;
  end: string;
  guests: number;
  purpose: string;
  vendorId?: string;
  status: BookingStatus;
  eventId?: string;
  createdAt: string;
};

export type RequestIntent = 'host' | 'collaborate' | 'partner' | 'unsure';
export type RequestStatus = 'new' | 'contacted' | 'converted' | 'closed';
export type ContactMethod = 'email' | 'phone' | 'text';

export type ContactRequest = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  prefers: ContactMethod;
  organization?: string;
  intent: RequestIntent;
  about: string;
  timing: string;
  message: string;
  /** Org slug that receives the request, or "coordinator" for the Events Coordinator (FR-1.24). */
  routedTo: string;
  status: RequestStatus;
  outcome?: string;
  createdAt: string;
};

/** FR-1.9: a check-in station for an event (for example, Station A at the main entrance). */
export type Station = {
  id: string;
  eventId: string;
  code: string; // A, B, C…
  name: string;
};

/** FR-1.11: every check-in records the event, the station, and the time. */
export type CheckIn = {
  id: string;
  eventId: string;
  stationId: string;
  /** Who checked in: the registration id when matched, otherwise the guest name. */
  personKey: string;
  displayName: string;
  kind: 'registered' | 'guest' | 'walk_in';
  at: string; // ISO time
};
