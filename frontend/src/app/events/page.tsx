'use client';

// 06e Community Events (FR-1.7): upcoming public events with filters.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useState } from 'react';

import { EventCard } from '@/components/EventCard';
import { FilterPills, Loading, PackageCards, PageBand, Panel, SectionPills, ServiceTabs, Tag, TwoColumn } from '@/components/ui';
import { type EventFilter, filterEvents, formatDate, todayIso } from '@/lib/rules';
import { isSeedId } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const FILTERS: { value: EventFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'featured', label: 'Featured' },
  { value: 'student', label: 'Student orgs' },
  { value: 'center', label: 'Campus centers' },
  { value: 'volunteer', label: 'Volunteer days' },
  { value: 'no_room', label: 'No room needed' },
];

export default function EventsPage() {
  const hydrated = useHydrated();
  const [filter, setFilter] = useState<EventFilter>('all');
  const events = useDemo((s) => s.events);
  const registrations = useDemo((s) => s.registrations).filter((r) => !isSeedId(r.id));
  const list = filterEvents(events, filter, todayIso());

  return (
    <>
      <ServiceTabs active="Events" />
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }, { label: 'Community Events' }]}
        title={
          <>
            Community Events <Tag>Open to everyone</Tag>
          </>
        }
        subtitle="See what is happening across the community, from Asian Student Union game nights to Pappajohn Center pitch nights. Register, bring guests, and reserve a shuttle seat."
        actions={
          <Button variant="outlined" component={NextLink} href="/events/host" sx={{ bgcolor: '#fff' }}>
            Post an event
          </Button>
        }
      >
        <SectionPills
          active="Overview"
          items={[
            { label: 'Overview', href: '/events' },
            { label: 'Post an event', href: '/events/host' },
            { label: 'Calendar', href: '/calendar?show=events' },
            { label: 'Packages', href: '/events#packages' },
          ]}
        />
      </PageBand>
      {!hydrated ? (
        <Loading />
      ) : (
        <TwoColumn
          main={
            <>
              <Typography variant="h2" sx={{ mb: 2 }}>
                Upcoming events
              </Typography>
              <FilterPills label="Filter events" options={FILTERS} value={filter} onChange={setFilter} />
              <Typography fontSize={13} color="text.secondary" sx={{ my: 2 }} aria-live="polite">
                {list.length} {list.length === 1 ? 'event' : 'events'}
              </Typography>
              <Stack spacing={1.5}>
                {list.map((e) => (
                  <EventCard key={e.id} e={e} />
                ))}
                {list.length === 0 && (
                  <Panel tone="sand">
                    <Typography>No upcoming events match this filter. Try “All”, or post one yourself.</Typography>
                  </Panel>
                )}
              </Stack>
              <Box sx={{ bgcolor: ISU.sand, p: 2, mt: 2, borderRadius: 1 }}>
                <Typography fontSize={14}>
                  Hosting something for the community?{' '}
                  <MuiLink component={NextLink} href="/events/host">
                    Post an event →
                  </MuiLink>
                </Typography>
              </Box>
              <Typography variant="h2" id="packages" sx={{ mt: 5, mb: 2, scrollMarginTop: 16 }}>
                Packages for events
              </Typography>
              <PackageCards keys={['eventRide', 'host']} />
            </>
          }
          side={
            <Panel>
              <Typography variant="h3" component="h2" sx={{ mb: 1.5 }}>
                Your upcoming events
              </Typography>
              {registrations.length === 0 ? (
                <Typography fontSize={14} color="text.secondary">
                  You have not registered for anything yet.
                </Typography>
              ) : (
                <Stack spacing={1.5}>
                  {registrations.map((r) => {
                    const e = events.find((x) => x.id === r.eventId);
                    if (!e) return null;
                    return (
                      <Box key={r.id}>
                        <Typography fontWeight={700} fontSize={14}>
                          {e.title}
                        </Typography>
                        <Typography fontSize={13} color="text.secondary" sx={{ mb: 0.5 }}>
                          {formatDate(e.date)}
                        </Typography>
                        <Stack direction="row" spacing={0.75}>
                          <Tag tone="neutral">Registered</Tag>
                          {r.shuttleSeat && <Tag tone="blue">Shuttle seat</Tag>}
                        </Stack>
                      </Box>
                    );
                  })}
                </Stack>
              )}
              <MuiLink component={NextLink} href="/dashboard" fontSize={13} sx={{ display: 'block', mt: 2 }}>
                My dashboard →
              </MuiLink>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
                Hosting something?
              </Typography>
              <Typography fontSize={13} color="text.secondary" sx={{ mb: 1 }}>
                Organizations post from here. Neighbors can get in touch first to talk it through.
              </Typography>
              <Stack spacing={0.5}>
                <MuiLink component={NextLink} href="/events/host" fontSize={13}>
                  Post an event →
                </MuiLink>
                <MuiLink component={NextLink} href="/get-in-touch" fontSize={13}>
                  Get in touch →
                </MuiLink>
              </Stack>
            </Panel>
          }
        />
      )}
    </>
  );
}
