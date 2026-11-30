'use client';

// Host an Event package (64 chooser + 55a/55b Event Builder): basics → "Where is it?" →
// catering and shuttle → review. FR-1.3 to FR-1.5, FR-2.7 to FR-2.10.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useState } from 'react';

import { ErrorList, InfoRows, Loading, PageBand, Panel, StepRow, Tag, TwoColumn } from '@/components/ui';
import { formatDate, formatTime, todayIso, validateBooking } from '@/lib/rules';
import type { CommunityEvent, EventCategory } from '@/lib/types';
import { ROOMS, VENDORS, roomById, vendorById } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const STEPS = ['Basics', 'When and where', 'Catering and shuttle', 'Review'];

function addDays(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return todayIso(d);
}

export default function HostEventPage() {
  const hydrated = useHydrated();
  const bookings = useDemo((s) => s.bookings);
  const hostEvent = useDemo((s) => s.hostEvent);

  const [step, setStep] = useState(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<EventCategory>('student');
  const [capacity, setCapacity] = useState(40);
  const [date, setDate] = useState(addDays(14));
  const [start, setStart] = useState('18:00');
  const [end, setEnd] = useState('20:00');
  const [whereKind, setWhereKind] = useState<'none' | 'room'>('room');
  const [address, setAddress] = useState('');
  const [roomId, setRoomId] = useState('community-room');
  const [vendorId, setVendorId] = useState('');
  const [shuttle, setShuttle] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [created, setCreated] = useState<CommunityEvent | null>(null);

  if (!hydrated) return <Loading />;

  const room = roomById(roomId);
  const go = (n: number) => {
    setErrors([]);
    setStep(n);
    window.scrollTo({ top: 0 });
  };

  const checkStep = (): string[] => {
    if (step === 0) {
      const e: string[] = [];
      if (title.trim().length < 3) e.push('Give the event a name.');
      if (capacity < 1) e.push('Enter how many people can come.');
      return e;
    }
    if (step === 1) {
      if (whereKind === 'none') return address.trim() ? [] : ['Add an address or link for an event with no room.'];
      if (!room) return ['Pick a room.'];
      return validateBooking(room, { date, start, end, guests: capacity }, bookings, todayIso());
    }
    return [];
  };

  const next = () => {
    const e = checkStep();
    if (e.length) {
      setErrors(e);
      return;
    }
    go(step + 1);
  };

  const submit = () => {
    const res = hostEvent({
      title,
      description,
      category,
      capacity,
      date,
      start,
      end,
      shuttle,
      where: whereKind === 'room' ? { kind: 'room', roomId } : { kind: 'none', address },
      vendorId: whereKind === 'room' && vendorId ? vendorId : undefined,
    });
    if (!res.ok) {
      setErrors(res.errors);
      return;
    }
    setCreated(res.value);
    go(4);
  };

  const side = (
    <Panel tone="sand">
      <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
        How hosting works
      </Typography>
      <Stack component="ol" spacing={1} sx={{ pl: 2.5, m: 0, fontSize: 14 }}>
        <li>No room needed: your event publishes after approval.</li>
        <li>At the center: your event waits as “Pending room” and is hidden until the room booking is confirmed, then it publishes automatically.</li>
        <li>Meeting rooms book instantly; halls and outdoor spaces are reviewed by the Rooms Coordinator.</li>
      </Stack>
      <Typography fontSize={12} color="text.secondary" sx={{ mt: 2 }}>
        Posting as the Asian Student Union (demo user). ISU Student Engagement approval is simulated as approved.
      </Typography>
    </Panel>
  );

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Community Events', href: '/events' }, { label: 'Host an event' }]}
        title="Host an event"
        subtitle={
          <>
            <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
              <Tag tone="neutral">Rooms</Tag>
              <span>+</span>
              <Tag tone="cardinal">Events</Tag>
            </Stack>
            Book the room and post the event together. Every event says where it is: no room needed, or a room at the center.
          </>
        }
      />
      <StepRow steps={STEPS} current={Math.min(step, 3)} />
      <TwoColumn
        side={side}
        main={
          <Panel>
            {step === 0 && (
              <Stack spacing={2}>
                <Typography variant="h2">Basics</Typography>
                <TextField label="Event name" required value={title} onChange={(e) => setTitle(e.target.value)} />
                <TextField label="Description" multiline minRows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                <TextField select label="Type" value={category} onChange={(e) => setCategory(e.target.value as EventCategory)}>
                  <MenuItem value="student">Student org event</MenuItem>
                  <MenuItem value="center">Campus center event</MenuItem>
                  <MenuItem value="volunteer">Volunteer day</MenuItem>
                </TextField>
                <TextField
                  label="How many people can come"
                  type="number"
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  slotProps={{ htmlInput: { min: 1 } }}
                />
              </Stack>
            )}

            {step === 1 && (
              <Stack spacing={2}>
                <Typography variant="h2">Date and time</Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 2 }}>
                  <TextField label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
                  <TextField label="Starts" type="time" value={start} onChange={(e) => setStart(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
                  <TextField label="Ends" type="time" value={end} onChange={(e) => setEnd(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
                </Box>
                <Typography variant="h2" id="where-label">
                  Where is it?
                </Typography>
                <RadioGroup aria-labelledby="where-label" value={whereKind} onChange={(e) => setWhereKind(e.target.value as 'none' | 'room')}>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                    {(
                      [
                        ['none', 'No room needed', 'Off-site, outdoor, or online. Add an address or link.'],
                        ['room', 'At the center', 'Pick a room. The event stays “Pending room” until the booking is confirmed.'],
                      ] as const
                    ).map(([v, l, d]) => (
                      <Box key={v} sx={{ border: `2px solid ${whereKind === v ? ISU.cardinal : ISU.line}`, borderRadius: 1, p: 1.5 }}>
                        <FormControlLabel value={v} control={<Radio />} label={<Typography fontWeight={700}>{l}</Typography>} />
                        <Typography fontSize={13} color="text.secondary">
                          {d}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </RadioGroup>
                {whereKind === 'none' ? (
                  <TextField label="Address or link" required value={address} onChange={(e) => setAddress(e.target.value)} />
                ) : (
                  <>
                    <TextField select label="Room" value={roomId} onChange={(e) => setRoomId(e.target.value)}>
                      {ROOMS.map((r) => (
                        <MenuItem key={r.id} value={r.id}>
                          {r.name} (up to {r.capacity}) · {r.tier === 'instant' ? 'Books instantly' : 'Needs review'}
                        </MenuItem>
                      ))}
                    </TextField>
                    {room && (
                      <Typography fontSize={13} color="text.secondary">
                        {room.description} ${room.fee} per booking, paid on the ISU Student Organization Marketplace after approval. Bookable up to{' '}
                        {room.windowDays} days ahead{room.dailyLimitHours ? `, up to ${room.dailyLimitHours} hours a day` : ''}.
                      </Typography>
                    )}
                  </>
                )}
              </Stack>
            )}

            {step === 2 && (
              <Stack spacing={2}>
                <Typography variant="h2">Catering and shuttle</Typography>
                {whereKind === 'room' ? (
                  <>
                    <Typography fontSize={14}>Add catering from an approved outside vendor (optional). You pay the vendor directly.</Typography>
                    <RadioGroup value={vendorId} onChange={(e) => setVendorId(e.target.value)} aria-label="Caterer">
                      <FormControlLabel value="" control={<Radio />} label="No catering" />
                      {VENDORS.map((v) => (
                        <FormControlLabel
                          key={v.id}
                          value={v.id}
                          disabled={!v.approved}
                          control={<Radio />}
                          label={
                            <span>
                              <strong>{v.name}</strong> · {v.cuisine}
                              {v.approved ? ` · Contains: ${v.allergens.join(', ')}` : ' · not on the approved list'}
                            </span>
                          }
                        />
                      ))}
                    </RadioGroup>
                  </>
                ) : (
                  <Typography color="text.secondary">Catering is only offered for events in a room at the center.</Typography>
                )}
                <FormControlLabel
                  control={<Checkbox checked={shuttle} onChange={(e) => setShuttle(e.target.checked)} />}
                  label="Offer a free shuttle for guests (volunteer drivers)"
                />
              </Stack>
            )}

            {step === 3 && (
              <>
                <Typography variant="h2" sx={{ mb: 2 }}>
                  Review
                </Typography>
                <InfoRows
                  rows={[
                    ['Event', title],
                    ['When', `${formatDate(date)} · ${formatTime(start)}–${formatTime(end)}`],
                    ['Where', whereKind === 'room' ? `${room?.name} (${room?.tier === 'instant' ? 'books instantly' : 'needs review'})` : `No room needed · ${address}`],
                    ['Capacity', String(capacity)],
                    ['Catering', whereKind === 'room' && vendorId ? (vendorById(vendorId)?.name ?? '') : 'None'],
                    ['Shuttle', shuttle ? 'Yes' : 'No'],
                  ]}
                />
                <Typography fontSize={13} color="text.secondary" sx={{ mt: 2 }}>
                  {whereKind === 'room' && room?.tier === 'review'
                    ? 'Your event will be saved as “Pending room” and stay hidden until the Rooms Coordinator confirms the booking.'
                    : 'Your event will be published on the community calendar right away.'}
                </Typography>
              </>
            )}

            {step === 4 && created && (
              <Box role="status">
                {created.status === 'published' ? <Tag tone="olive">Published</Tag> : <Tag tone="teal">Pending room</Tag>}
                <Typography variant="h2" sx={{ my: 1.5 }}>
                  {created.status === 'published' ? 'Your event is live' : 'Room requested – event saved as a draft'}
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  {created.status === 'published'
                    ? `${created.title} is now on the Events page.`
                    : `${created.title} is waiting for the Rooms Coordinator. It publishes automatically when the booking is confirmed. In this prototype you can play the coordinator from your dashboard.`}
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Button variant="contained" component={NextLink} href="/dashboard">
                    Go to my dashboard
                  </Button>
                  {created.status === 'published' && (
                    <Button variant="outlined" component={NextLink} href={`/events/${created.id}`}>
                      View event
                    </Button>
                  )}
                </Stack>
              </Box>
            )}

            <ErrorList errors={errors} />
            {step < 4 && (
              <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
                {step === 0 ? (
                  <Button variant="outlined" component={NextLink} href="/events">
                    Cancel
                  </Button>
                ) : (
                  <Button variant="outlined" onClick={() => go(step - 1)}>
                    Back
                  </Button>
                )}
                {step < 3 ? (
                  <Button variant="contained" onClick={next}>
                    Next: {STEPS[step + 1]}
                  </Button>
                ) : (
                  <Button variant="contained" onClick={submit}>
                    Submit event
                  </Button>
                )}
              </Stack>
            )}
          </Panel>
        }
      />
    </>
  );
}
