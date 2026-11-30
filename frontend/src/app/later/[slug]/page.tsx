'use client';

// Placeholder for screens designed in Figma but not built in this prototype.

import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useParams } from 'next/navigation';

import { InfoRows, PageBand, Panel, Tag, TwoColumn } from '@/components/ui';
import { LATER } from '@/lib/navigation';

export default function LaterPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = LATER[slug] ?? { title: 'Coming in a later release', frames: '–', requirements: '–', summary: 'This screen is planned but not part of the prototype.' };

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: page.title }]}
        title={page.title}
        subtitle={
          <>
            <Tag tone="teal">Coming in a later release</Tag>
            <Typography sx={{ mt: 1.5 }}>{page.summary}</Typography>
          </>
        }
      />
      <TwoColumn
        main={
          <Panel>
            <Typography variant="h2" sx={{ mb: 1.5 }}>
              Not built in this prototype
            </Typography>
            <Typography sx={{ mb: 2 }}>
              This screen is designed in Prototype II and specified in the SRS, but the functional prototype (v0.1) builds only the core
              event, room, organization, calendar, and check-in journeys.
            </Typography>
            <InfoRows rows={[['Figma frames', page.frames], ['Requirements', page.requirements]]} />
            <Stack direction="row" spacing={2} sx={{ mt: 3, flexWrap: 'wrap', rowGap: 1 }}>
              {page.related && (
                <Button variant="contained" component={NextLink} href={page.related.href}>
                  {page.related.label}
                </Button>
              )}
              <Button variant={page.related ? 'outlined' : 'contained'} component={NextLink} href="/events">
                Browse events
              </Button>
              <Button variant="outlined" component={NextLink} href="/">
                Home
              </Button>
            </Stack>
          </Panel>
        }
        side={
          <Panel tone="sand">
            <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
              What works now
            </Typography>
            <Typography fontSize={14}>
              Events and registration, Host an Event, room booking, organizations, the calendar, check-in, and Get in touch.
            </Typography>
          </Panel>
        }
      />
    </>
  );
}
