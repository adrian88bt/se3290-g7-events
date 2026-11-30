'use client';

// 41a–41d Room Booking (FR-2.3, FR-2.7 to FR-2.10): find a room → date and time → add-ons → request sent.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

import { ErrorList, FilterPills, InfoRows, Loading, PageBand, Panel, StepRow, Tag, TwoColumn } from '@/components/ui';
import { formatDate, formatTime, roomsThatFit, todayIso, validateBooking } from '@/lib/rules';
import type { RoomBooking, RoomType } from '@/lib/types';
import { ROOMS, VENDORS, roomById, vendorById } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const STEPS = ['Find a room', 'Date and time', 'Add-ons', 'Request sent'];

function plusDays(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return todayIso(d);
}

function RoomBookingFlow() {
  const params = useSearchParams();
  const hydrated = useHydrated();
  const bookings = useDemo((s) => s.bookings);
  const bookRoom = useDemo((s) => s.bookRoom);

  const [step, setStep] = useState(0);
  const [guests, setGuests] = useState(40);
  const [type, setType] = useState<RoomType | 'any'>('any');
  const [roomId, setRoomId] = useState(params.get('room') ?? '');
  const [date, setDate] = useState(plusDays(10));
  const [start, setStart] = useState('10:00');
  const [end, setEnd] = useState('12:00');
  const [purpose, setPurpose] = useState('');
  const [vendorId, setVendorId] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [done, setDone] = useState<RoomBooking | null>(null);

  if (!hydrated) return <Loading />;

  const room = roomById(roomId);
  const fits = roomsThatFit(ROOMS, guests, type);
  const go = (n: number) => {
    setErrors([]);
    setStep(n);
    window.scrollTo({ top: 0 });
  };

  const next = () => {
    if (step === 0) {
      if (!room) return setErrors(['Pick one of the available rooms.']);
      if (guests > room.capacity) return setErrors([`${room.name} holds up to ${room.capacity} people.`]);
    }
    if (step === 1 && room) {
      const e = validateBooking(room, { date, start, end, guests }, bookings, todayIso());
      if (!purpose.trim()) e.push('Tell us what the room is for.');
      if (e.length) return setErrors(e);
    }
    go(step + 1);
  };

  const submit = () => {
    const res = bookRoom({ roomId, date, start, end, guests, purpose: purpose.trim(), vendorId: vendorId || undefined });
    if (!res.ok) return setErrors(res.errors);
    setDone(res.value);
    go(3);
  };

  const side = (
    <Panel tone="sand">
      <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
        Your booking
      </Typography>
      <InfoRows
        rows={[
          ['Date', step >= 1 ? formatDate(date) : '–'],
          ['Time', step >= 1 ? `${formatTime(start)}–${formatTime(end)}` : '–'],
          ['Guests', String(guests)],
          ['Room', room?.name ?? '–'],
          ['Catering', vendorId ? (vendorById(vendorId)?.name ?? '') : 'None'],
        ]}
      />
      <Typography fontSize={13} sx={{ mt: 2 }}>
        Fees are paid through the ISU Student Organization Marketplace after approval. This prototype takes no payment.
      </Typography>
    </Panel>
  );

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Rooms', href: '/rooms' }, { label: 'Book a room' }]}
        title="Book a room"
        subtitle="Pick a group size to see which rooms fit, then choose a date and time."
      />
      <StepRow steps={STEPS} current={step} />
      <TwoColumn
        side={side}
        main={
          <Panel>
            {step === 0 && (
              <Stack spacing={2}>
                <Typography variant="h2">How many and what kind</Typography>
                <TextField
                  label="Expected guests"
                  type="number"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  slotProps={{ htmlInput: { min: 1 } }}
                  sx={{ maxWidth: 240 }}
                />
                <FilterPills
                  label="Room type"
                  value={type}
                  onChange={setType}
                  options={[
                    { value: 'any', label: 'Any' },
                    { value: 'hall', label: 'Hall' },
                    { value: 'meeting', label: 'Meeting room' },
                    { value: 'outdoor', label: 'Outdoor' },
                  ]}
                />
                <Typography variant="h2">Available rooms</Typography>
                <RadioGroup value={roomId} onChange={(e) => setRoomId(e.target.value)} aria-label="Available rooms">
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
                    {fits.map((r) => (
                      <Box key={r.id} sx={{ border: `2px solid ${roomId === r.id ? ISU.cardinal : ISU.line}`, borderRadius: 1, p: 1.5 }}>
                        <FormControlLabel value={r.id} control={<Radio />} label={<Typography fontWeight={700}>{r.name}</Typography>} />
                        <Stack direction="row" spacing={0.75} sx={{ mb: 0.75 }}>
                          <Tag tone="neutral">Up to {r.capacity}</Tag>
                          {r.tier === 'instant' ? <Tag tone="blue">Books instantly</Tag> : <Tag tone="neutral">Needs review</Tag>}
                        </Stack>
                        <Typography fontSize={13} color="text.secondary">
                          {r.description} {r.fee ? `$${r.fee} per booking.` : 'Free for members.'}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </RadioGroup>
                {fits.length === 0 && <Typography>No room fits {guests} guests with this filter. Try “Any” or fewer guests.</Typography>}
                <Box sx={{ borderLeft: `4px solid ${ISU.darkCardinal}`, bgcolor: ISU.sand, p: 1.5, fontSize: 13 }}>
                  Meeting rooms book instantly, up to 30 days ahead, for up to 3 hours a day. Halls and outdoor spaces are reviewed by the
                  Rooms Coordinator and can be requested up to 90 days ahead.
                </Box>
              </Stack>
            )}

            {step === 1 && (
              <Stack spacing={2}>
                <Typography variant="h2">Date and time</Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 2 }}>
                  <TextField label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
                  <TextField label="Start time" type="time" value={start} onChange={(e) => setStart(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
                  <TextField label="End time" type="time" value={end} onChange={(e) => setEnd(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
                </Box>
                <TextField label="What is it for?" required value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Club meeting, birthday party, workshop…" />
                <Typography fontSize={13} color="text.secondary">
                  Already booked that day:{' '}
                  {bookings
                    .filter((b) => b.roomId === roomId && b.date === date && b.status !== 'declined')
                    .map((b) => `${formatTime(b.start)}–${formatTime(b.end)}`)
                    .join(', ') || 'nothing'}
                </Typography>
              </Stack>
            )}

            {step === 2 && (
              <Stack spacing={2}>
                <Typography variant="h2">Add-ons</Typography>
                <Typography fontSize={14}>Choose an approved outside caterer (optional). The request goes to the vendor and you pay them directly.</Typography>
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
              </Stack>
            )}

            {step === 3 && done && room && (
              <Box role="status">
                {done.status === 'confirmed' ? <Tag tone="olive">Booking confirmed</Tag> : <Tag tone="teal">Request sent · needs review</Tag>}
                <Typography variant="h2" sx={{ my: 1.5 }}>
                  {done.status === 'confirmed' ? `${room.name} is yours` : 'Request sent to the Rooms Coordinator'}
                </Typography>
                <InfoRows
                  rows={[
                    ['Reference', done.ref],
                    ['When', `${formatDate(done.date)} · ${formatTime(done.start)}–${formatTime(done.end)}`],
                    ['Status', done.status === 'confirmed' ? 'Confirmed' : 'Pending review (usually 2 business days)'],
                  ]}
                />
                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button variant="contained" component={NextLink} href="/dashboard">
                    Go to my dashboard
                  </Button>
                  <Button variant="outlined" component={NextLink} href="/rooms">
                    Back to rooms
                  </Button>
                </Stack>
              </Box>
            )}

            <ErrorList errors={errors} />
            {step < 3 && (
              <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
                {step === 0 ? (
                  <Button variant="outlined" component={NextLink} href="/rooms">
                    Back to rooms
                  </Button>
                ) : (
                  <Button variant="outlined" onClick={() => go(step - 1)}>
                    Back
                  </Button>
                )}
                {step < 2 ? (
                  <Button variant="contained" onClick={next}>
                    {step === 0 ? 'Choose a time' : 'Next: Add-ons'}
                  </Button>
                ) : (
                  <Button variant="contained" onClick={submit}>
                    Send request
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

export default function RoomBookingPage() {
  return (
    <Suspense fallback={<Loading />}>
      <RoomBookingFlow />
    </Suspense>
  );
}
