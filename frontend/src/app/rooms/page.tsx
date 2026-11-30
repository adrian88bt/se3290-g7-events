'use client';

// 06 Rooms (FR-2.1, FR-2.2 day view): rooms with capacity, fee, accessibility, booking tier,
// and what is already booked on a chosen day.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useState } from 'react';

import { Loading, PageBand, Panel, SectionTitle, Tag } from '@/components/ui';
import { formatDate, formatTime, todayIso } from '@/lib/rules';
import { ROOMS } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

export default function RoomsPage() {
  const hydrated = useHydrated();
  const bookings = useDemo((s) => s.bookings);
  const [day, setDay] = useState('2026-12-12');

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Rooms' }]}
        title="Rooms"
        subtitle="Rent our hall and rooms for events, meetings, and celebrations. Meeting rooms book instantly; the hall and the pavilion are reviewed by the Rooms Coordinator."
        actions={
          <Button variant="contained" component={NextLink} href="/rooms/book">
            Book a room
          </Button>
        }
      />
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, sm: 3 }, py: 5 }}>
        <SectionTitle>Our rooms</SectionTitle>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
          {ROOMS.map((r) => (
            <Panel key={r.id} sx={{ p: 2 }}>
              <Box sx={{ height: 90, bgcolor: '#CFCBB4', borderRadius: 1, mb: 1.5 }} aria-hidden />
              <Typography variant="h3">{r.name}</Typography>
              <Stack direction="row" spacing={0.75} sx={{ my: 1, flexWrap: 'wrap', rowGap: 0.75 }}>
                <Tag tone="neutral">Up to {r.capacity}</Tag>
                {r.tier === 'instant' ? <Tag tone="blue">Books instantly</Tag> : <Tag tone="neutral">Needs review</Tag>}
              </Stack>
              <Typography fontSize={13} color="text.secondary">
                {r.description} {r.fee ? `$${r.fee} per booking.` : 'Free for members.'}
              </Typography>
              <Typography fontSize={12} sx={{ mt: 1 }}>
                <strong>Accessibility:</strong> {r.accessibility}
              </Typography>
              <Button variant="outlined" size="small" component={NextLink} href={`/rooms/book?room=${r.id}`} sx={{ mt: 1.5 }}>
                Book {r.name}
              </Button>
            </Panel>
          ))}
        </Box>

        <Box sx={{ mt: 6 }}>
          <SectionTitle>Availability by day</SectionTitle>
          <TextField
            label="Day"
            type="date"
            value={day}
            onChange={(e) => setDay(e.target.value || todayIso())}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ maxWidth: 220, mb: 2 }}
          />
          {!hydrated ? (
            <Loading />
          ) : (
            <Box sx={{ border: `1px solid ${ISU.line}`, borderRadius: 2, overflowX: 'auto' }}>
              <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, minWidth: 520 }}>
                <caption style={{ textAlign: 'left', padding: 12, fontWeight: 700 }}>{formatDate(day, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</caption>
                <thead>
                  <tr style={{ background: ISU.sand, textAlign: 'left' }}>
                    <th style={{ padding: 10 }}>Room</th>
                    <th style={{ padding: 10 }}>Booked</th>
                  </tr>
                </thead>
                <tbody>
                  {ROOMS.map((r) => {
                    const taken = bookings
                      .filter((b) => b.roomId === r.id && b.date === day && b.status !== 'declined')
                      .sort((a, b) => a.start.localeCompare(b.start));
                    return (
                      <tr key={r.id} style={{ borderTop: `1px solid ${ISU.line}` }}>
                        <td style={{ padding: 10, fontWeight: 700 }}>{r.name}</td>
                        <td style={{ padding: 10 }}>
                          {taken.length === 0 ? (
                            <span style={{ color: ISU.olive, fontWeight: 700 }}>Open all day</span>
                          ) : (
                            taken.map((b) => (
                              <Box key={b.id} component="span" sx={{ mr: 1, display: 'inline-flex', gap: 0.5, alignItems: 'center' }}>
                                <Tag tone={b.status === 'confirmed' ? 'neutral' : 'teal'}>
                                  {formatTime(b.start)}–{formatTime(b.end)} · {b.status === 'confirmed' ? 'Reserved' : 'Pending'}
                                </Tag>
                              </Box>
                            ))
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </>
  );
}
