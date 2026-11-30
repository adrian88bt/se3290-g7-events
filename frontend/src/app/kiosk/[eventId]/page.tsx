'use client';

// 32 Station Kiosk – Public and 32b Checked in (FR-1.10, FR-1.20): only the event name, the station,
// and a check-in box. The site header, footer, and prototype banner are hidden on this route.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

import { Loading } from '@/components/ui';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

function Kiosk() {
  const { eventId } = useParams<{ eventId: string }>();
  const params = useSearchParams();
  const hydrated = useHydrated();
  const event = useDemo((s) => s.events.find((e) => e.id === eventId));
  // Select the whole list and filter outside the selector, so the selector result stays stable.
  const stations = useDemo((s) => s.stations).filter((x) => x.eventId === eventId);
  const checkIn = useDemo((s) => s.checkIn);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState<string | null>(null);

  // 32b: the welcome screen resets for the next person after a few seconds.
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(null), 4000);
    return () => clearTimeout(t);
  }, [done]);

  if (!hydrated) return <Loading />;
  const station = stations.find((s) => s.id === params.get('station')) ?? stations[0];
  if (!event || !station) return <Typography sx={{ p: 4 }}>This kiosk is not set up. Ask a staff member.</Typography>;

  const submit = () => {
    const res = checkIn(event.id, station.id, query);
    if (!res.ok) return setError(res.errors[0]);
    setError('');
    setQuery('');
    setDone(res.value.checkin.displayName.split(' ')[0]);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: ISU.sand, display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, display: 'flex', gap: 1.5, alignItems: 'baseline' }}>
        <Typography sx={{ fontFamily: 'var(--font-serif), Georgia, serif', fontWeight: 700, color: ISU.cardinal, fontSize: 20 }}>IOWA STATE UNIVERSITY</Typography>
        <Typography fontSize={13} fontWeight={700} color="text.secondary">
          Best Community Service
        </Typography>
      </Box>
      <Box sx={{ flex: 1, display: 'grid', placeItems: 'center', px: 2 }}>
        <Box sx={{ bgcolor: '#fff', border: `1px solid ${ISU.line}`, borderRadius: 3, p: { xs: 3, sm: 6 }, width: '100%', maxWidth: 620, textAlign: 'center' }}>
          {done ? (
            <Box role="status">
              <Typography sx={{ fontSize: 64, color: ISU.olive, lineHeight: 1 }} aria-hidden>
                ✓
              </Typography>
              <Typography variant="h1" sx={{ my: 2 }}>
                Welcome, {done}!
              </Typography>
              <Typography>You are checked in to {event.title}. Enjoy!</Typography>
              <Button variant="outlined" sx={{ mt: 3 }} onClick={() => setDone(null)}>
                Next person
              </Button>
            </Box>
          ) : (
            <Box component="form" onSubmit={(e) => (e.preventDefault(), submit())}>
              <Typography color="text.secondary">Welcome to</Typography>
              <Typography variant="h1" sx={{ my: 2 }}>
                {event.title}
              </Typography>
              <Box component="span" sx={{ bgcolor: ISU.sand, borderRadius: 10, px: 1.5, py: 0.5, fontSize: 13, fontWeight: 700 }}>
                {station.name}
              </Box>
              <Typography sx={{ mt: 3, mb: 2 }}>Check in to join the fun.</Typography>
              <TextField
                autoFocus
                size="medium"
                label="Tap your ISU card, or type your NetID or name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                error={!!error}
                helperText={error || ' '}
              />
              <Button type="submit" variant="contained" size="large" fullWidth sx={{ py: 1.5, fontSize: 18 }}>
                Check in
              </Button>
              <Typography fontSize={13} color="text.secondary" sx={{ mt: 2 }}>
                Have a QR code from your confirmation email? Hold it up to the camera.
              </Typography>
              <Typography fontSize={12} color="text.secondary" sx={{ mt: 1 }}>
                We use check-ins only to count attendance.
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
      <Box sx={{ textAlign: 'right', p: 2 }}>
        <IconButton component={NextLink} href="/admin/check-in" aria-label="Staff: exit kiosk" sx={{ fontSize: 16 }}>
          🔒
        </IconButton>
      </Box>
    </Box>
  );
}

export default function KioskPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Kiosk />
    </Suspense>
  );
}
