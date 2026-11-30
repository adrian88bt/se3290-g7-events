'use client';

// 01 Home (Prototype II): hero with quick actions, the five core services, and ways to get involved.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';

import { Panel, SectionTitle, Tag } from '@/components/ui';
import { formatDate, formatTime, filterEvents, todayIso } from '@/lib/rules';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const CORES = [
  { title: 'Community Events', text: 'Find and post events from student orgs, campus centers, and neighbors. Add a room only if you need one.', href: '/events', live: true },
  { title: 'Rooms', text: 'Rent our hall and rooms for events, meetings, and celebrations. Add approved outside catering.', href: '/rooms', live: true },
  { title: 'Classes', text: 'Spanish, arts and crafts, and painting – taught by volunteers.', href: '/later/classes', live: false },
  { title: 'Transportation', text: 'Free rides from volunteer drivers – to classes, appointments, errands, and events.', href: '/later/transportation', live: false },
  { title: 'Home Care', text: 'Volunteers help with yard work like raking leaves, light chores, and errands.', href: '/later/home-care', live: false },
];

export default function HomePage() {
  const hydrated = useHydrated();
  const events = useDemo((s) => s.events);
  const next = hydrated ? filterEvents(events, 'all', todayIso()).slice(0, 3) : [];

  return (
    <>
      <Box sx={{ bgcolor: ISU.sand, py: { xs: 4, md: 6 } }}>
        <Container maxWidth="lg" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' }, gap: 4 }}>
          <Box>
            <Typography variant="h1" sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' } }}>
              Find an event, book a room, or meet the clubs that serve Ames.
            </Typography>
            <Typography sx={{ mt: 2, fontSize: 16, lineHeight: 1.6 }}>
              Best Community Service brings our neighbors together with Iowa State partners like the Asian Student
              Union, the Japanese Association, and the Pappajohn Center for Entrepreneurship.
            </Typography>
            <Stack direction="row" spacing={1.5} sx={{ mt: 3, flexWrap: 'wrap', rowGap: 1.5 }}>
              <Button variant="contained" component={NextLink} href="/events">
                Find an event
              </Button>
              <Button variant="outlined" component={NextLink} href="/rooms/book">
                Book a room
              </Button>
              <Button variant="outlined" component={NextLink} href="/events/host">
                Host an event
              </Button>
              <Button variant="outlined" component={NextLink} href="/organizations">
                Explore organizations
              </Button>
            </Stack>
          </Box>
          <Panel>
            <Typography variant="h3" component="h2" sx={{ mb: 1.5 }}>
              Coming up
            </Typography>
            {!hydrated && <Typography color="text.secondary">Loading…</Typography>}
            <Stack spacing={1.5}>
              {next.map((e) => (
                <Stack key={e.id} direction="row" spacing={1.5} alignItems="center">
                  <Tag tone="cardinal">{formatDate(e.date, { month: 'short', day: 'numeric' })}</Tag>
                  <MuiLink component={NextLink} href={`/events/${e.id}`} sx={{ fontSize: 14 }}>
                    {e.title}
                  </MuiLink>
                  <Typography fontSize={13} color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                    {formatTime(e.start)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
            <Button variant="contained" fullWidth component={NextLink} href="/events" sx={{ mt: 2 }}>
              See all events
            </Button>
          </Panel>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }} id="services">
        <SectionTitle>Our five core services</SectionTitle>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          This prototype builds Community Events and Rooms; the other services are shown for context.
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(5, 1fr)' }, gap: 2 }}>
          {CORES.map((c) => (
            <Panel key={c.title} sx={{ p: 2 }}>
              <Typography variant="h4" component="h3" sx={{ mb: 1 }}>
                {c.title}
              </Typography>
              <Typography fontSize={13} color="text.secondary" sx={{ mb: 1.5 }}>
                {c.text}
              </Typography>
              {c.live ? (
                <MuiLink component={NextLink} href={c.href!} fontSize={13}>
                  Open {c.title} →
                </MuiLink>
              ) : (
                <MuiLink component={NextLink} href={c.href!} fontSize={13}>
                  Coming in a later release →
                </MuiLink>
              )}
            </Panel>
          ))}
        </Box>
      </Container>

      <Box sx={{ bgcolor: ISU.sand, py: 6 }} id="get-involved">
        <Container maxWidth="lg">
          <SectionTitle>Get involved</SectionTitle>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
            <Panel>
              <Typography variant="h3">Host an event at the center</Typography>
              <Typography fontSize={14} color="text.secondary" sx={{ my: 1.5 }}>
                Book the room and post the event together. Your event goes on the calendar once the room is confirmed.
              </Typography>
              <Button variant="contained" component={NextLink} href="/events/host">
                Host an event
              </Button>
            </Panel>
            <Panel>
              <Typography variant="h3">Explore organizations</Typography>
              <Typography fontSize={14} color="text.secondary" sx={{ my: 1.5 }}>
                See the student orgs and campus centers we work with, from the Asian Student Union to the Student
                Innovation Center.
              </Typography>
              <Button variant="contained" component={NextLink} href="/organizations">
                View organizations
              </Button>
            </Panel>
            <Panel>
              <Typography variant="h3">Partner with us</Typography>
              <Typography fontSize={14} color="text.secondary" sx={{ my: 1.5 }}>
                Have an idea or want to help with an event? Tell us a little and we will reply within 3 business days.
              </Typography>
              <Button variant="outlined" component={NextLink} href="/get-in-touch">
                Get in touch
              </Button>
            </Panel>
          </Box>
        </Container>
      </Box>
    </>
  );
}
