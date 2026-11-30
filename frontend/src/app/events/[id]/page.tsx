'use client';

// 40a–40d Event Registration (FR-1.8): details → your information → review → confirmed,
// with the optional shuttle seat from the Community Event + Transportation package.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';

import { whereLabel } from '@/components/EventCard';
import { ErrorList, InfoRows, Loading, PageBand, Panel, StepRow, Tag, TwoColumn } from '@/components/ui';
import { formatDate, formatTime, isPublic, spotsLeft } from '@/lib/rules';
import type { Registration } from '@/lib/types';
import { DEMO_USER } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const STEPS = ['Event details', 'Your information', 'Review', 'Confirmed'];
const PICKUPS = ['30 minutes before the start', '1 hour before the start'];

export default function EventRegistrationPage() {
  const { id } = useParams<{ id: string }>();
  const hydrated = useHydrated();
  const event = useDemo((s) => s.events.find((e) => e.id === id));
  const register = useDemo((s) => s.register);

  const [step, setStep] = useState(0);
  const [shuttle, setShuttle] = useState(false);
  const [pickup, setPickup] = useState(PICKUPS[0]);
  const [name, setName] = useState(DEMO_USER.name);
  const [email, setEmail] = useState(DEMO_USER.email);
  const [guests, setGuests] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [done, setDone] = useState<Registration | null>(null);

  if (!hydrated) return <Loading />;
  if (!event) {
    return (
      <PageBand crumbs={[{ label: 'Home', href: '/' }, { label: 'Community Events', href: '/events' }]} title="Event not found">
        <Button variant="contained" component={NextLink} href="/events" sx={{ mt: 2 }}>
          Back to events
        </Button>
      </PageBand>
    );
  }

  const left = spotsLeft(event);
  const go = (n: number) => {
    setErrors([]);
    setStep(n);
    window.scrollTo({ top: 0 });
  };

  const submit = () => {
    const res = register(event.id, { name: name.trim(), email: email.trim(), guests, shuttleSeat: shuttle, pickup: shuttle ? pickup : undefined });
    if (!res.ok) {
      setErrors(res.errors);
      return;
    }
    setDone(res.value);
    go(3);
  };

  const glance = (
    <Panel tone="sand">
      <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
        At a glance
      </Typography>
      <InfoRows
        rows={[
          ['Date', formatDate(event.date)],
          ['Time', `${formatTime(event.start)}–${formatTime(event.end)}`],
          ['Spots left', String(left)],
        ]}
      />
      <Box sx={{ bgcolor: '#fff', border: `1px solid ${ISU.line}`, borderRadius: 1, p: 1.5, mt: 2 }}>
        <Typography fontWeight={700} fontSize={13}>
          Want to co-host or help with this event?
        </Typography>
        <Typography fontSize={12} color="text.secondary" sx={{ my: 0.5 }}>
          Send the hosts a short request with your contact information.
        </Typography>
        <MuiLink component={NextLink} href={`/get-in-touch?event=${event.id}`} fontSize={13}>
          Get in touch →
        </MuiLink>
      </Box>
      <Typography fontSize={13} sx={{ mt: 2 }}>
        You can cancel any time from your dashboard.
      </Typography>
    </Panel>
  );

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Community Events', href: '/events' }, { label: event.title }]}
        title={event.title}
        subtitle={`${formatDate(event.date)} · ${formatTime(event.start)}–${formatTime(event.end)} · ${whereLabel(event)}. Hosted by the ${event.host}.`}
      />
      <StepRow steps={STEPS} current={step} />
      <TwoColumn
        side={glance}
        main={
          <Panel>
            {!isPublic(event) && (
              <Box role="status" sx={{ mb: 2 }}>
                <Tag tone="teal">Pending room</Tag>
                <Typography sx={{ mt: 1 }}>
                  This event is waiting for its room booking to be confirmed. It opens for registration once it is published.
                </Typography>
              </Box>
            )}

            {step === 0 && (
              <>
                <Typography variant="h2" sx={{ mb: 1.5 }}>
                  About this event
                </Typography>
                <Typography sx={{ mb: 2 }}>{event.description}</Typography>
                <InfoRows
                  rows={[
                    ['When', `${formatDate(event.date, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}, ${formatTime(event.start)}–${formatTime(event.end)}`],
                    ['Where', event.where.kind === 'room' ? `${whereLabel(event)} (room booking confirmed)` : `${whereLabel(event)} (no room needed)`],
                    ['Host', event.host],
                    ['Audience', event.audience],
                    ['Cost', 'Free'],
                    ['Spots left', `${left} of ${event.capacity}`],
                    ['Accessibility', event.accessibility],
                  ]}
                />
                {event.shuttle && (
                  <Box sx={{ bgcolor: ISU.sand, p: 2, borderRadius: 1, mt: 3 }}>
                    <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                      <Tag tone="cardinal">Events</Tag>
                      <Typography>+</Typography>
                      <Tag tone="teal">Transportation</Tag>
                    </Stack>
                    <FormControlLabel
                      control={<Checkbox checked={shuttle} onChange={(e) => setShuttle(e.target.checked)} />}
                      label="Reserve a seat on the event shuttle"
                    />
                    <Typography fontSize={12} color="text.secondary">
                      The host offers a free shuttle for this event. You choose the pickup time in the next step.
                    </Typography>
                  </Box>
                )}
                <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
                  <Button variant="outlined" component={NextLink} href="/events">
                    Back to events
                  </Button>
                  <Button variant="contained" disabled={!isPublic(event) || left === 0} onClick={() => go(1)}>
                    {left === 0 ? 'Event is full' : 'Register'}
                  </Button>
                </Stack>
              </>
            )}

            {step === 1 && (
              <Box
                component="form"
                noValidate
                onSubmit={(ev) => {
                  ev.preventDefault();
                  go(2);
                }}
              >
                <Typography variant="h2" sx={{ mb: 2 }}>
                  Your information
                </Typography>
                <Stack spacing={2}>
                  <TextField label="Full name" required value={name} onChange={(e) => setName(e.target.value)} />
                  <TextField label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  <TextField
                    select
                    label="Guests coming with you"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    helperText="Up to 5 guests."
                  >
                    {[0, 1, 2, 3, 4, 5].map((n) => (
                      <MenuItem key={n} value={n}>
                        {n}
                      </MenuItem>
                    ))}
                  </TextField>
                  {shuttle && (
                    <TextField select label="Shuttle pickup" value={pickup} onChange={(e) => setPickup(e.target.value)}>
                      {PICKUPS.map((p) => (
                        <MenuItem key={p} value={p}>
                          {p}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                </Stack>
                <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
                  <Button variant="outlined" onClick={() => go(0)}>
                    Back
                  </Button>
                  <Button variant="contained" type="submit" disabled={!name.trim() || !email.trim()}>
                    Review
                  </Button>
                </Stack>
              </Box>
            )}

            {step === 2 && (
              <>
                <Typography variant="h2" sx={{ mb: 2 }}>
                  Review
                </Typography>
                <InfoRows
                  rows={[
                    ['Event', `${event.title} · ${formatDate(event.date)}`],
                    ['Name', name],
                    ['Email', email],
                    ['Guests', String(guests)],
                    ['Shuttle seat', shuttle ? `Yes · ${pickup}` : 'No'],
                    ['Cost', 'Free'],
                  ]}
                />
                <ErrorList errors={errors} />
                <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
                  <Button variant="outlined" onClick={() => go(1)}>
                    Back
                  </Button>
                  <Button variant="contained" onClick={submit}>
                    Confirm registration
                  </Button>
                </Stack>
              </>
            )}

            {step === 3 && done && (
              <Box role="status">
                <Tag tone="olive">Confirmed</Tag>
                <Typography variant="h2" sx={{ my: 1.5 }}>
                  You are registered
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  We saved your spot for {event.title} on {formatDate(event.date)}.
                  {done.shuttleSeat && ' Your shuttle seat is reserved; the driver will text you the pickup spot.'} A confirmation
                  email would be sent to {done.email} (not sent in this prototype).
                </Typography>
                <InfoRows rows={[['Confirmation', done.id.toUpperCase()], ['Check-in', 'Show your ISU card, NetID, or this confirmation at any station']]} />
                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button variant="contained" component={NextLink} href="/dashboard">
                    Go to my dashboard
                  </Button>
                  <Button variant="outlined" component={NextLink} href="/events">
                    More events
                  </Button>
                </Stack>
              </Box>
            )}
          </Panel>
        }
      />
    </>
  );
}
