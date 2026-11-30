'use client';

// 13 Organizations (FR-8.1): searchable directory filtered by type.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useState } from 'react';

import { FilterPills, OrgBadge, PageBand, Panel, Tag } from '@/components/ui';
import { filterEvents, formatDate, searchOrgs, todayIso } from '@/lib/rules';
import type { OrgType } from '@/lib/types';
import { ORGS } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

type OrgFilter = OrgType | 'all' | 'volunteer';

export default function OrganizationsPage() {
  const hydrated = useHydrated();
  const events = useDemo((s) => s.events);
  const [query, setQuery] = useState('');
  const [type, setType] = useState<OrgFilter>('all');
  const list = searchOrgs(ORGS, query, type);
  const upcoming = hydrated ? filterEvents(events, 'all', todayIso()) : [];

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Organizations' }]}
        title="Organizations"
        subtitle="Student organizations and campus centers that partner with Best Community Service. Open a page to see their events, ways to volunteer, and how to contact them."
      />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <TextField
          label="Search organizations"
          placeholder="Search by name, service, or interest"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ mb: 2 }}
        />
        <FilterPills
          label="Organization type"
          value={type}
          onChange={setType}
          options={[
            { value: 'all', label: 'All' },
            { value: 'student', label: 'Student orgs' },
            { value: 'center', label: 'Campus centers' },
            { value: 'volunteer', label: 'Volunteer partners' },
          ]}
        />
        <Typography fontSize={13} color="text.secondary" sx={{ my: 2 }} aria-live="polite">
          {list.length} {list.length === 1 ? 'organization' : 'organizations'}
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
          {list.map((o) => {
            const next = upcoming.find((e) => e.orgSlug === o.slug);
            return (
              <Panel key={o.slug}>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <OrgBadge short={o.short} />
                  <Box>
                    <Typography variant="h3" component="h2">
                      {o.name}
                    </Typography>
                    <Box sx={{ mt: 0.5 }}>{o.type === 'student' ? <Tag>Student org</Tag> : <Tag tone="neutral">Campus center</Tag>}</Box>
                  </Box>
                </Stack>
                <Typography fontSize={14} color="text.secondary" sx={{ my: 1.5 }}>
                  {o.blurb}
                </Typography>
                <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', rowGap: 0.75, mb: 1.5 }}>
                  {o.awards.map((a) => (
                    <Tag key={a}>★ {a}</Tag>
                  ))}
                </Stack>
                {next && (
                  <Typography fontSize={13} fontWeight={700} sx={{ mb: 1 }}>
                    Next: {next.title} · {formatDate(next.date)}
                  </Typography>
                )}
                <MuiLink component={NextLink} href={`/organizations/${o.slug}`} fontSize={14} aria-label={`View page for ${o.name}`}>
                  View page →
                </MuiLink>
              </Panel>
            );
          })}
          <Box sx={{ border: `2px dashed ${ISU.grey}`, bgcolor: ISU.sand, borderRadius: 2, p: 3 }}>
            <Typography variant="h3" component="h2">
              Your organization here
            </Typography>
            <Typography fontSize={14} color="text.secondary" sx={{ my: 1.5 }}>
              ISU student orgs and campus units can partner with us to host events, teach classes, and volunteer.
            </Typography>
            <Button variant="contained" component={NextLink} href="/get-in-touch">
              Get in touch
            </Button>
          </Box>
        </Box>
        {list.length === 0 && <Typography sx={{ mt: 2 }}>No organizations match “{query}”.</Typography>}
      </Container>
    </>
  );
}
