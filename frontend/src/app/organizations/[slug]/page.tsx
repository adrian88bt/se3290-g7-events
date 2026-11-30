'use client';

// 27–31 Org Site with Overview and Contact tabs (FR-8.2, FR-8.11, FR-8.12).

import Button from '@mui/material/Button';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';

import { EventCard } from '@/components/EventCard';
import { InfoRows, Loading, OrgBadge, PageBand, Panel, Tag, TwoColumn } from '@/components/ui';
import { filterEvents, todayIso } from '@/lib/rules';
import { DEMO_USER, ORGS, orgBySlug } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';

export default function OrgPage() {
  const { slug } = useParams<{ slug: string }>();
  const hydrated = useHydrated();
  const events = useDemo((s) => s.events);
  const [tab, setTab] = useState<'overview' | 'contact'>('overview');
  const org = orgBySlug(slug);

  if (!org) {
    return (
      <PageBand crumbs={[{ label: 'Home', href: '/' }, { label: 'Organizations', href: '/organizations' }]} title="Organization not found">
        <Button variant="contained" component={NextLink} href="/organizations" sx={{ mt: 2 }}>
          All organizations
        </Button>
      </PageBand>
    );
  }

  const isMember = org.slug === DEMO_USER.orgSlug;
  const upcoming = hydrated ? filterEvents(events, 'all', todayIso()).filter((e) => e.orgSlug === org.slug) : [];
  const related = ORGS.filter((o) => o.slug !== org.slug).slice(0, 3);

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Organizations', href: '/organizations' }, { label: org.name }]}
        title={
          <Stack direction="row" spacing={2} alignItems="center" component="span">
            <OrgBadge short={org.short} />
            <span>{org.name}</span>
          </Stack>
        }
        subtitle={
          <>
            <Stack direction="row" spacing={0.75} sx={{ mb: 1, flexWrap: 'wrap', rowGap: 0.75 }}>
              {org.type === 'student' ? <Tag>ISU student organization</Tag> : <Tag tone="neutral">Campus center</Tag>}
              {org.volunteerPartner && <Tag tone="olive">Volunteer partner</Tag>}
            </Stack>
            {org.about}
          </>
        }
      >
        <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="Organization sections" sx={{ mt: 2 }}>
          <Tab value="overview" label="Overview" />
          <Tab value="contact" label="Contact" />
        </Tabs>
      </PageBand>

      <TwoColumn
        main={
          tab === 'overview' ? (
            <>
              <Typography variant="h2" sx={{ mb: 2 }}>
                Upcoming events
              </Typography>
              {!hydrated ? (
                <Loading />
              ) : upcoming.length ? (
                <Stack spacing={1.5}>
                  {upcoming.map((e) => (
                    <EventCard key={e.id} e={e} />
                  ))}
                </Stack>
              ) : (
                <Panel tone="sand">
                  <Typography>No upcoming events right now.</Typography>
                </Panel>
              )}
              <Typography variant="h2" sx={{ mt: 4, mb: 2 }}>
                Awards and recognition
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
                {org.awards.map((a) => (
                  <Tag key={a}>★ {a} · Fall 2026</Tag>
                ))}
              </Stack>
            </>
          ) : (
            <Panel>
              <Typography variant="h2" sx={{ mb: 2 }}>
                Contact {org.short}
              </Typography>
              <InfoRows
                rows={[
                  ['Club email', org.email],
                  ['Meetings', org.meets],
                  ['Office hours', org.officeHours],
                  ['Social', org.socials.join(' · ')],
                  ...org.officers.map((o) => [o.role, `${o.name} · ${o.inbox}`] as [string, string]),
                ]}
              />
              <Typography fontSize={12} color="text.secondary" sx={{ my: 2 }}>
                Officers are reached through role inboxes. Personal phone numbers and addresses are never shown.
              </Typography>
              <Button variant="contained" component={NextLink} href={`/get-in-touch?org=${org.slug}`}>
                Get in touch
              </Button>
            </Panel>
          )
        }
        side={
          <Stack spacing={2}>
            {isMember && (
              <Panel>
                <Typography fontSize={11} fontWeight={700} color="primary" sx={{ letterSpacing: 1 }}>
                  YOUR MEMBERSHIP
                </Typography>
                <Typography fontWeight={700} sx={{ mt: 0.5 }}>
                  {DEMO_USER.name}
                </Typography>
                <Typography fontSize={13} color="text.secondary" sx={{ mb: 1 }}>
                  {DEMO_USER.role}
                </Typography>
                <InfoRows rows={[['Dues', 'Paid · Fall 2026'], ['Hours with ASU', '7.5 verified this semester']]} />
                <Stack direction="row" spacing={2} sx={{ mt: 1.5 }}>
                  <MuiLink component={NextLink} href="/dashboard" fontSize={13}>
                    My dashboard →
                  </MuiLink>
                  <MuiLink component={NextLink} href="/admin/requests" fontSize={13}>
                    Admin portal →
                  </MuiLink>
                </Stack>
                <Typography fontSize={11} color="text.secondary" sx={{ mt: 1 }}>
                  Only you can see this card.
                </Typography>
              </Panel>
            )}
            <Panel tone="sand">
              <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
                About
              </Typography>
              <InfoRows rows={[['Meets', org.meets], ['Contact', org.email]]} />
            </Panel>
            <Panel tone="sand">
              <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
                Related
              </Typography>
              <Stack spacing={0.5}>
                {related.map((o) => (
                  <MuiLink key={o.slug} component={NextLink} href={`/organizations/${o.slug}`} fontSize={13}>
                    {o.name} →
                  </MuiLink>
                ))}
                <MuiLink component={NextLink} href="/organizations" fontSize={13}>
                  All organizations →
                </MuiLink>
              </Stack>
            </Panel>
          </Stack>
        }
      />
    </>
  );
}
