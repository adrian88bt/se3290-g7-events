'use client';

// 03a Calendar – Month and 03d Calendar – List (FR-2.2, WBS 11.1): public events as cardinal chips and
// room bookings as neutral "reserved" chips. Pending events stay hidden (FR-1.5).

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

import { FilterPills, Loading, PageBand, Panel } from '@/components/ui';
import { calendarItems, formatDate, formatTime, monthGrid, todayIso } from '@/lib/rules';
import { later } from '@/lib/navigation';
import { roomById } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

type Show = 'all' | 'events' | 'rooms';
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function CalendarView() {
  const params = useSearchParams();
  const router = useRouter();
  const hydrated = useHydrated();
  const events = useDemo((s) => s.events);
  const bookings = useDemo((s) => s.bookings);
  const today = todayIso();
  const [cursor, setCursor] = useState(() => ({ y: Number(today.slice(0, 4)), m: Number(today.slice(5, 7)) - 1 }));

  const show = (['all', 'events', 'rooms'].includes(params.get('show') ?? '') ? params.get('show') : 'all') as Show;
  const view = params.get('view') === 'list' ? 'list' : 'month';
  const setParam = (k: string, v: string) => {
    const p = new URLSearchParams(params.toString());
    p.set(k, v);
    router.replace(`/calendar?${p.toString()}`, { scroll: false });
  };

  if (!hydrated) return <Loading />;

  const items = calendarItems(events, bookings, show, (id) => roomById(id)?.name ?? 'Room');
  const weeks = monthGrid(cursor.y, cursor.m);
  const monthLabel = new Date(cursor.y, cursor.m, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const move = (n: number) => setCursor(({ y, m }) => ({ y: m + n < 0 ? y - 1 : m + n > 11 ? y + 1 : y, m: (m + n + 12) % 12 }));
  const upcoming = items.filter((i) => i.date >= today);

  const chip = (i: (typeof items)[number]) => {
    const style = i.kind === 'event' ? { bgcolor: ISU.cardinal, color: '#fff' } : { bgcolor: ISU.sand, color: ISU.ink, border: `1px solid ${ISU.grey}` };
    const inner = (
      <Box sx={{ ...style, fontSize: 11, borderRadius: 0.5, px: 0.75, py: 0.25, mt: 0.5, lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.label}</Box>
    );
    return i.href ? (
      <MuiLink key={i.id} component={NextLink} href={i.href} underline="none" sx={{ display: 'block' }}>
        {inner}
      </MuiLink>
    ) : (
      <Box key={i.id}>{inner}</Box>
    );
  };

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Calendar' }]}
        title="Calendar"
        subtitle="Everything happening at the center – community events and room bookings. Switch views or filter by service. Classes, rides, and home-care jobs join the calendar in a later release."
      />
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, sm: 3 }, py: 4 }}>
        <Panel>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} sx={{ mb: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap', rowGap: 1 }}>
              {view === 'month' && (
                <>
                  <Button variant="outlined" onClick={() => move(-1)} aria-label="Previous month" sx={{ minWidth: 44 }}>
                    ‹
                  </Button>
                  <Typography variant="h2" component="h2" sx={{ minWidth: { xs: 0, sm: 200 }, textAlign: 'center', fontSize: { xs: '1.2rem', sm: '1.6rem' } }} aria-live="polite">
                    {monthLabel}
                  </Typography>
                  <Button variant="outlined" onClick={() => move(1)} aria-label="Next month" sx={{ minWidth: 44 }}>
                    ›
                  </Button>
                  <Button variant="outlined" onClick={() => setCursor({ y: Number(today.slice(0, 4)), m: Number(today.slice(5, 7)) - 1 })}>
                    Today
                  </Button>
                </>
              )}
              {view === 'list' && <Typography variant="h2">Upcoming</Typography>}
            </Stack>
            <ButtonGroup aria-label="Calendar view" size="small" sx={{ alignSelf: { xs: 'flex-start', md: 'center' } }}>
              <Button variant={view === 'month' ? 'contained' : 'outlined'} aria-pressed={view === 'month'} onClick={() => setParam('view', 'month')}>
                Month
              </Button>
              <Button variant="outlined" component={NextLink} href={later('calendar-week')}>
                Week
              </Button>
              <Button variant="outlined" component={NextLink} href="/rooms#availability">
                Day
              </Button>
              <Button variant={view === 'list' ? 'contained' : 'outlined'} aria-pressed={view === 'list'} onClick={() => setParam('view', 'list')}>
                List
              </Button>
            </ButtonGroup>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2, flexWrap: 'wrap', rowGap: 1 }}>
            <Typography fontSize={13} fontWeight={700}>
              Show:
            </Typography>
            <FilterPills
              label="Show"
              value={show}
              onChange={(v) => setParam('show', v)}
              options={[
                { value: 'all', label: 'All' },
                { value: 'rooms', label: 'Rooms' },
                { value: 'events', label: 'Events' },
              ]}
            />
          </Stack>

          {view === 'month' ? (
            <Box sx={{ overflowX: 'auto' }}>
              <Box role="grid" aria-label={monthLabel} sx={{ minWidth: 720 }}>
                <Box role="row" sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1, mb: 1 }}>
                  {DAYS.map((d) => (
                    <Typography role="columnheader" key={d} fontSize={13} fontWeight={700} color="text.secondary">
                      {d}
                    </Typography>
                  ))}
                </Box>
                {weeks.map((w) => (
                  <Box role="row" key={w[0]} sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1, mb: 1 }}>
                    {w.map((d) => {
                      const inMonth = Number(d.slice(5, 7)) - 1 === cursor.m;
                      const isToday = d === today;
                      const dayItems = items.filter((i) => i.date === d);
                      return (
                        <Box
                          role="gridcell"
                          key={d}
                          aria-label={`${formatDate(d, { weekday: 'long', month: 'long', day: 'numeric' })}: ${dayItems.length} items`}
                          sx={{
                            minHeight: 96,
                            p: 0.75,
                            borderRadius: 1,
                            border: `${isToday ? 2 : 1}px solid ${isToday ? ISU.cardinal : ISU.line}`,
                            bgcolor: inMonth ? '#fff' : ISU.sand,
                          }}
                        >
                          <Typography fontSize={12} fontWeight={700} color={isToday ? 'primary' : inMonth ? 'text.primary' : 'text.secondary'}>
                            {Number(d.slice(8))}
                            {isToday ? ' · Today' : ''}
                          </Typography>
                          {dayItems.map(chip)}
                        </Box>
                      );
                    })}
                  </Box>
                ))}
              </Box>
            </Box>
          ) : (
            <Stack>
              {upcoming.length === 0 && <Typography color="text.secondary">Nothing coming up.</Typography>}
              {upcoming.map((i) => (
                <Stack key={i.id} direction="row" spacing={2} sx={{ py: 1.25, borderBottom: `1px solid ${ISU.line}` }}>
                  <Typography fontSize={14} fontWeight={700} sx={{ width: 130, flexShrink: 0 }}>
                    {formatDate(i.date)}
                  </Typography>
                  <Typography fontSize={14} sx={{ width: 80, flexShrink: 0 }}>
                    {formatTime(i.start)}
                  </Typography>
                  {i.href ? (
                    <MuiLink component={NextLink} href={i.href} fontSize={14}>
                      {i.label.replace(/^\S+ (AM|PM) /, '')}
                    </MuiLink>
                  ) : (
                    <Typography fontSize={14}>{i.label}</Typography>
                  )}
                </Stack>
              ))}
            </Stack>
          )}

          <Stack direction="row" spacing={3} sx={{ mt: 2, flexWrap: 'wrap' }} aria-label="Legend">
            <Stack direction="row" spacing={0.75} alignItems="center">
              <Box sx={{ width: 12, height: 12, bgcolor: ISU.sand, border: `1px solid ${ISU.grey}` }} />
              <Typography fontSize={12}>Rooms (reserved)</Typography>
            </Stack>
            <Stack direction="row" spacing={0.75} alignItems="center">
              <Box sx={{ width: 12, height: 12, bgcolor: ISU.cardinal }} />
              <Typography fontSize={12}>Community events</Typography>
            </Stack>
          </Stack>
        </Panel>
      </Box>
    </>
  );
}

export default function CalendarPage() {
  return (
    <Suspense fallback={<Loading />}>
      <CalendarView />
    </Suspense>
  );
}
