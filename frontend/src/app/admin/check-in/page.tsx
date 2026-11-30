'use client';

// 57a Event – Check-in desk (staff): FR-1.9 stations, FR-1.11 unique attendees, FR-1.12 stats for
// all or selected stations, FR-1.14 CSV export, FR-1.20 counts and lists stay on staff screens.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useState } from 'react';

import { whereLabel } from '@/components/EventCard';
import { ErrorList, Loading, PageBand, Panel, Tag } from '@/components/ui';
import { checkInStats, checkInsToCsv, formatDate, formatTime } from '@/lib/rules';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

export default function CheckInDeskPage() {
  const hydrated = useHydrated();
  const { events, stations, checkins, checkIn, addStation } = useDemo();
  const withStations = events.filter((e) => e.status === 'published' && stations.some((s) => s.eventId === e.id));
  const [eventId, setEventId] = useState('board-game-boba');
  const [selected, setSelected] = useState<string[] | null>(null);
  const [stationId, setStationId] = useState('');
  const [query, setQuery] = useState('');
  const [newStation, setNewStation] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  if (!hydrated) return <Loading />;

  const event = withStations.find((e) => e.id === eventId) ?? withStations[0];
  if (!event) return <Loading />;
  const evStations = stations.filter((s) => s.eventId === event.id);
  const evCheckins = checkins.filter((c) => c.eventId === event.id);
  const chosen = selected ?? evStations.map((s) => s.id);
  const stats = checkInStats(evCheckins, chosen);
  const deskStation = stationId && evStations.some((s) => s.id === stationId) ? stationId : evStations[0]?.id;

  const doCheckIn = (walkIn: boolean) => {
    setErrors([]);
    const res = checkIn(event.id, deskStation, query, walkIn);
    if (!res.ok) return setErrors(res.errors);
    const { checkin, registration, repeat } = res.value;
    setMessage(
      `${checkin.displayName} checked in${registration ? ' (registered)' : walkIn ? ' as a walk-in' : ' as a guest'}.` +
        (repeat ? ' Already checked in earlier, so they still count once.' : ''),
    );
    setQuery('');
  };

  const exportCsv = () => {
    const csv = checkInsToCsv(evCheckins.filter((c) => chosen.includes(c.stationId)), evStations);
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.id}-check-ins.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Events' }, { label: event.title }, { label: 'Check-in desk' }]}
        title={
          <>
            Check-in desk <Tag tone="teal">Live now</Tag>
          </>
        }
        subtitle={`${formatDate(event.date)} · ${formatTime(event.start)} · ${whereLabel(event)} · Hosted by the ${event.host}`}
        actions={
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" sx={{ bgcolor: '#fff' }} component={NextLink} href={`/kiosk/${event.id}?station=${deskStation}`}>
              Open public kiosk
            </Button>
          </Stack>
        }
      >
        <TextField select label="Event" value={event.id} onChange={(e) => (setEventId(e.target.value), setSelected(null), setMessage(null))} sx={{ mt: 2, maxWidth: 420, bgcolor: '#fff' }}>
          {withStations.map((e) => (
            <MenuItem key={e.id} value={e.id}>
              {e.title} · {formatDate(e.date)}
            </MenuItem>
          ))}
        </TextField>
      </PageBand>

      <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }} aria-live="polite">
          {[
            [stats.total, 'Check-ins so far'],
            [stats.unique, 'Unique people'],
            [stats.walkIns, 'Walk-ins'],
            [`${chosen.length} of ${evStations.length}`, 'Stations selected'],
          ].map(([n, l]) => (
            <Panel key={String(l)} sx={{ p: 2 }}>
              <Typography variant="h2" component="p">
                {n}
              </Typography>
              <Typography fontSize={13} color="text.secondary">
                {l}
              </Typography>
            </Panel>
          ))}
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3, alignItems: 'start' }}>
          <Stack spacing={3}>
            <Panel>
              <Typography variant="h2" sx={{ mb: 2 }}>
                Check someone in
              </Typography>
              <Stack spacing={2}>
                <TextField select label="At station" value={deskStation} onChange={(e) => setStationId(e.target.value)}>
                  {evStations.map((s) => (
                    <MenuItem key={s.id} value={s.id}>
                      {s.code} · {s.name}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="Find a person"
                  placeholder="Name, NetID, email, or confirmation code"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && doCheckIn(false)}
                />
              </Stack>
              <ErrorList errors={errors} />
              {message && (
                <Typography role="status" sx={{ mt: 2, p: 1.5, bgcolor: '#EEF3E0', borderLeft: `4px solid ${ISU.olive}` }}>
                  {message}
                </Typography>
              )}
              <Stack direction="row" spacing={1.5} justifyContent="flex-end" sx={{ mt: 2 }}>
                <Button variant="outlined" onClick={() => doCheckIn(true)}>
                  Add walk-in
                </Button>
                <Button variant="contained" onClick={() => doCheckIn(false)}>
                  Check in
                </Button>
              </Stack>
            </Panel>

            <Panel>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                <Typography variant="h2">Recent check-ins (staff only)</Typography>
                <Button size="small" variant="outlined" onClick={exportCsv}>
                  Export CSV
                </Button>
              </Stack>
              {evCheckins.length === 0 && <Typography color="text.secondary">No check-ins yet.</Typography>}
              <Stack>
                {evCheckins.slice(0, 8).map((c) => {
                  const st = evStations.find((s) => s.id === c.stationId);
                  return (
                    <Stack key={c.id} direction="row" justifyContent="space-between" sx={{ py: 1, borderBottom: `1px solid ${ISU.line}` }}>
                      <Typography fontWeight={700} fontSize={14}>
                        {c.displayName}
                        {c.kind === 'walk_in' ? ' · walk-in' : c.kind === 'guest' ? ' · guest' : ''}
                      </Typography>
                      <Typography fontSize={13} color="text.secondary">
                        Station {st?.code} · {new Date(c.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      </Typography>
                    </Stack>
                  );
                })}
              </Stack>
            </Panel>
          </Stack>

          <Stack spacing={3}>
            <Panel>
              <Typography variant="h2" sx={{ mb: 1 }}>
                Stations
              </Typography>
              <Typography fontSize={13} color="text.secondary" sx={{ mb: 1 }}>
                Uncheck a station to see the numbers for the other stations only.
              </Typography>
              <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ textAlign: 'left', background: ISU.sand }}>
                    <th style={{ padding: 8 }}>Include</th>
                    <th style={{ padding: 8 }}>Station</th>
                    <th style={{ padding: 8 }}>Check-ins</th>
                    <th style={{ padding: 8 }}>Kiosk</th>
                  </tr>
                </thead>
                <tbody>
                  {evStations.map((s) => (
                    <tr key={s.id} style={{ borderTop: `1px solid ${ISU.line}` }}>
                      <td style={{ padding: 4 }}>
                        <Checkbox
                          checked={chosen.includes(s.id)}
                          onChange={(e) => setSelected(e.target.checked ? [...chosen, s.id] : chosen.filter((x) => x !== s.id))}
                          slotProps={{ input: { 'aria-label': `Include station ${s.code}` } }}
                        />
                      </td>
                      <td style={{ padding: 8, fontWeight: 700 }}>
                        {s.code} · {s.name}
                      </td>
                      <td style={{ padding: 8 }}>{checkInStats(evCheckins, [s.id]).total}</td>
                      <td style={{ padding: 8 }}>
                        <MuiLink component={NextLink} href={`/kiosk/${event.id}?station=${s.id}`} fontSize={13}>
                          Open kiosk
                        </MuiLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Box>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <TextField label="New station name" value={newStation} onChange={(e) => setNewStation(e.target.value)} />
                <Button
                  variant="outlined"
                  sx={{ flexShrink: 0 }}
                  disabled={!newStation.trim()}
                  onClick={() => {
                    addStation(event.id, newStation);
                    setNewStation('');
                    setSelected(null);
                  }}
                >
                  + Add station
                </Button>
              </Stack>
            </Panel>
            <Box sx={{ borderLeft: `4px solid ${ISU.darkCardinal}`, bgcolor: ISU.sand, p: 2, fontSize: 14 }}>
              Public kiosks show only the event name, the station, and the check-in box. Counts, names, and these controls stay on staff
              screens. A person counts once toward unique attendees, however many stations they visit.
            </Box>
          </Stack>
        </Box>
      </Box>
    </>
  );
}
