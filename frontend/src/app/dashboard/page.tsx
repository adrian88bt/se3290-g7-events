'use client';

// 12 Dashboard (simplified): my registrations, my room bookings, and my hosted events.
// The "Rooms Coordinator" box stands in for the back-office review screen, which is out of scope.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useState } from 'react';

import { whereLabel } from '@/components/EventCard';
import { Loading, PageBand, Panel, Tag } from '@/components/ui';
import { formatDate, formatTime } from '@/lib/rules';
import type { CommunityEvent } from '@/lib/types';
import { DEMO_USER, SEED_EVENTS, isSeedId, roomById } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

function EventStatusTag({ e }: { e: CommunityEvent }) {
  if (e.status === 'published') return <Tag tone="olive">Published</Tag>;
  if (e.status === 'pending_room') return <Tag tone="teal">Pending room</Tag>;
  return <Tag tone="cardinal">Room declined</Tag>;
}

function DeclinedActions({ e }: { e: CommunityEvent }) {
  const switchToNoRoom = useDemo((s) => s.switchToNoRoom);
  const [address, setAddress] = useState('');
  return (
    <Box sx={{ mt: 1.5, p: 1.5, bgcolor: '#FCEFF1', borderRadius: 1 }}>
      <Typography fontSize={13} sx={{ mb: 1 }}>
        The room was declined. Pick another room by hosting again, or switch to “No room needed” (FR-1.6).
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <TextField label="Address or link" value={address} onChange={(ev) => setAddress(ev.target.value)} />
        <Button variant="contained" disabled={!address.trim()} onClick={() => switchToNoRoom(e.id, address.trim())} sx={{ flexShrink: 0 }}>
          Switch to no room
        </Button>
      </Stack>
    </Box>
  );
}

export default function DashboardPage() {
  const hydrated = useHydrated();
  const { events, bookings, registrations: allRegistrations, cancelRegistration, decideBooking } = useDemo();
  const registrations = allRegistrations.filter((r) => !isSeedId(r.id));

  if (!hydrated) return <Loading />;

  const hosted = events.filter((e) => !SEED_EVENTS.some((x) => x.id === e.id));
  const myBookings = bookings.filter((b) => !b.id.startsWith('b-seed'));
  const pending = bookings.filter((b) => b.status === 'pending_review');

  return (
    <>
      <PageBand crumbs={[{ label: 'Home', href: '/' }, { label: 'My Dashboard' }]} title={`Welcome back, ${DEMO_USER.name.split(' ')[0]}`}
        subtitle={DEMO_USER.role}
        actions={
          <Button variant="outlined" component={NextLink} href="/admin/requests" sx={{ bgcolor: '#fff' }}>
            Org admin portal
          </Button>
        }
      />
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, sm: 3 }, py: 4, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, alignItems: 'start' }}>
        <Panel>
          <Typography variant="h2" sx={{ mb: 2 }}>
            My registrations
          </Typography>
          {registrations.length === 0 && (
            <Typography color="text.secondary">
              None yet. <MuiLink component={NextLink} href="/events">Find an event →</MuiLink>
            </Typography>
          )}
          <Stack spacing={1.5}>
            {registrations.map((r) => {
              const e = events.find((x) => x.id === r.eventId);
              if (!e) return null;
              return (
                <Box key={r.id} sx={{ borderBottom: `1px solid ${ISU.line}`, pb: 1.5 }}>
                  <Typography fontWeight={700}>{e.title}</Typography>
                  <Typography fontSize={13} color="text.secondary">
                    {formatDate(e.date)} · {formatTime(e.start)} · {whereLabel(e)} · {r.guests} guest{r.guests === 1 ? '' : 's'}
                    {r.shuttleSeat ? ` · shuttle pickup ${r.pickup}` : ''}
                  </Typography>
                  <Button size="small" sx={{ px: 0 }} onClick={() => cancelRegistration(r.id)} aria-label={`Cancel registration for ${e.title}`}>
                    Cancel registration
                  </Button>
                </Box>
              );
            })}
          </Stack>
        </Panel>

        <Panel>
          <Typography variant="h2" sx={{ mb: 2 }}>
            Events I am hosting
          </Typography>
          {hosted.length === 0 && (
            <Typography color="text.secondary">
              None yet. <MuiLink component={NextLink} href="/events/host">Host an event →</MuiLink>
            </Typography>
          )}
          <Stack spacing={1.5}>
            {hosted.map((e) => (
              <Box key={e.id} sx={{ borderBottom: `1px solid ${ISU.line}`, pb: 1.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <EventStatusTag e={e} />
                  <Typography fontWeight={700}>{e.title}</Typography>
                </Stack>
                <Typography fontSize={13} color="text.secondary" sx={{ mt: 0.5 }}>
                  {formatDate(e.date)} · {formatTime(e.start)} · {whereLabel(e)}
                </Typography>
                {e.status === 'published' && (
                  <MuiLink component={NextLink} href={`/events/${e.id}`} fontSize={13}>
                    View public page →
                  </MuiLink>
                )}
                {e.status === 'pending_room' && (
                  <Typography fontSize={13}>Hidden from the public until the room booking is confirmed.</Typography>
                )}
                {e.status === 'room_declined' && <DeclinedActions e={e} />}
              </Box>
            ))}
          </Stack>
        </Panel>

        <Panel>
          <Typography variant="h2" sx={{ mb: 2 }}>
            My room bookings
          </Typography>
          {myBookings.length === 0 && (
            <Typography color="text.secondary">
              None yet. <MuiLink component={NextLink} href="/rooms/book">Book a room →</MuiLink>
            </Typography>
          )}
          <Stack spacing={1.5}>
            {myBookings.map((b) => (
              <Box key={b.id} sx={{ borderBottom: `1px solid ${ISU.line}`, pb: 1.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  {b.status === 'confirmed' ? <Tag tone="olive">Confirmed</Tag> : b.status === 'declined' ? <Tag tone="cardinal">Declined</Tag> : <Tag tone="teal">Pending review</Tag>}
                  <Typography fontWeight={700}>
                    {roomById(b.roomId)?.name} · {b.ref}
                  </Typography>
                </Stack>
                <Typography fontSize={13} color="text.secondary" sx={{ mt: 0.5 }}>
                  {formatDate(b.date)} · {formatTime(b.start)}–{formatTime(b.end)} · {b.purpose}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Panel>

        <Panel tone="sand">
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Tag tone="teal">Demo only</Tag>
            <Typography variant="h2">Rooms Coordinator</Typography>
          </Stack>
          <Typography fontSize={13} color="text.secondary" sx={{ mb: 2 }}>
            The back-office review screen is out of scope, so this box plays the Rooms Coordinator. Approving a booking publishes its pending event;
            declining it notifies the organizer.
          </Typography>
          {pending.length === 0 && <Typography fontSize={14}>No bookings waiting for review.</Typography>}
          <Stack spacing={1.5}>
            {pending.map((b) => (
              <Box key={b.id} sx={{ bgcolor: '#fff', p: 1.5, borderRadius: 1 }}>
                <Typography fontWeight={700} fontSize={14}>
                  {roomById(b.roomId)?.name} · {formatDate(b.date)} · {formatTime(b.start)}–{formatTime(b.end)}
                </Typography>
                <Typography fontSize={13} color="text.secondary">
                  {b.purpose} · {b.guests} guests · {b.ref}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Button size="small" variant="contained" onClick={() => decideBooking(b.id, 'confirmed')}>
                    Approve {b.ref}
                  </Button>
                  <Button size="small" variant="outlined" onClick={() => decideBooking(b.id, 'declined')}>
                    Decline {b.ref}
                  </Button>
                </Stack>
              </Box>
            ))}
          </Stack>
        </Panel>
      </Box>
    </>
  );
}
