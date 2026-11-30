'use client';

// 50d Org Admin – Requests (FR-1.25, BR-13): New → Contacted → Converted or Closed.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import { FilterPills, InfoRows, Loading, PageBand, Panel, Tag } from '@/components/ui';
import { canMoveRequest, formatDate, replyBy, requestCounts } from '@/lib/rules';
import type { ContactRequest, RequestStatus } from '@/lib/types';
import { DEMO_USER } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const INTENT = { host: 'Host an event together', collaborate: 'Collaborate on an existing event', partner: 'Partner with us', unsure: 'Not sure yet' } as const;
const STATUS_TONE = { new: 'cardinal', contacted: 'blue', converted: 'olive', closed: 'neutral' } as const;
const STATUS_LABEL = { new: 'New', contacted: 'Contacted', converted: 'Converted', closed: 'Closed' } as const;

function StatusTag({ s }: { s: RequestStatus }) {
  return <Tag tone={STATUS_TONE[s]}>{STATUS_LABEL[s]}</Tag>;
}

export default function RequestsInboxPage() {
  const hydrated = useHydrated();
  const all = useDemo((s) => s.requests);
  const moveRequest = useDemo((s) => s.moveRequest);
  const [filter, setFilter] = useState<RequestStatus | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!hydrated) return <Loading />;

  const mine = all.filter((r) => r.routedTo === DEMO_USER.orgSlug);
  const counts = requestCounts(mine);
  const list = filter === 'all' ? mine : mine.filter((r) => r.status === filter);
  const selected: ContactRequest | undefined = mine.find((r) => r.id === selectedId) ?? list[0];

  const act = (to: RequestStatus, outcome?: string) => selected && moveRequest(selected.id, to, outcome);

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Organization admin' }, { label: 'Events' }, { label: 'Requests' }]}
        title="Requests"
        subtitle="Asian Student Union · people asking to co-host, help, or plan an event with you. Reply within 3 business days."
      />
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, sm: 3 }, py: 4 }}>
        <FilterPills
          label="Filter requests"
          value={filter}
          onChange={setFilter}
          options={(['all', 'new', 'contacted', 'converted', 'closed'] as const).map((v) => ({
            value: v,
            label: `${v === 'all' ? 'All' : STATUS_LABEL[v]} · ${counts[v]}`,
          }))}
        />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' }, gap: 3, mt: 3, alignItems: 'start' }}>
          <Box sx={{ border: `1px solid ${ISU.line}`, borderRadius: 2, overflow: 'hidden' }} role="list" aria-label="Requests">
            {list.length === 0 && (
              <Typography sx={{ p: 3 }} color="text.secondary">
                No requests with this status.
              </Typography>
            )}
            {list.map((r) => {
              const on = selected?.id === r.id;
              return (
                <ButtonBase
                  key={r.id}
                  role="listitem"
                  onClick={() => setSelectedId(r.id)}
                  aria-current={on ? 'true' : undefined}
                  sx={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    p: 2,
                    borderBottom: `1px solid ${ISU.line}`,
                    borderLeft: `4px solid ${on ? ISU.cardinal : 'transparent'}`,
                    bgcolor: on ? ISU.sand : '#fff',
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <StatusTag s={r.status} />
                    <Typography fontSize={13} color="text.secondary">
                      {INTENT[r.intent]}
                    </Typography>
                  </Stack>
                  <Typography fontWeight={700} sx={{ mt: 0.75 }}>
                    {r.name}
                    {r.organization ? ` · ${r.organization}` : ''}
                  </Typography>
                  <Typography fontSize={14}>About: {r.about}</Typography>
                  <Typography fontSize={13} color="text.secondary">
                    {formatDate(r.createdAt)} · prefers {r.prefers === 'text' ? 'text message' : r.prefers}
                    {r.outcome ? ` · ${r.outcome}` : ''}
                  </Typography>
                </ButtonBase>
              );
            })}
          </Box>

          {selected && (
            <Panel>
              <Stack direction="row" spacing={1} alignItems="center">
                <StatusTag s={selected.status} />
                {selected.status === 'new' && (
                  <Typography fontSize={13} fontWeight={700} color="primary">
                    Reply by {formatDate(replyBy(selected.createdAt))}
                  </Typography>
                )}
              </Stack>
              <Typography variant="h2" sx={{ mt: 1 }}>
                {selected.name}
              </Typography>
              <Typography fontSize={14} color="text.secondary" sx={{ mb: 1.5 }}>
                {selected.organization ? `${selected.organization} · ` : ''}
                {INTENT[selected.intent].toLowerCase()} · {selected.about}
              </Typography>
              <Box sx={{ bgcolor: ISU.sand, borderRadius: 1, px: 1.5 }}>
                <InfoRows
                  rows={[
                    ['Email', selected.email],
                    ['Phone', selected.phone ?? '–'],
                    ['Prefers', selected.prefers === 'text' ? 'Text message' : selected.prefers === 'phone' ? 'Phone' : 'Email'],
                  ]}
                />
              </Box>
              <Typography fontWeight={700} fontSize={14} sx={{ mt: 2 }}>
                Message
              </Typography>
              <Typography fontSize={14}>“{selected.message}”</Typography>
              <Typography fontSize={13} color="text.secondary" sx={{ mt: 1 }}>
                Rough timing: {selected.timing}
              </Typography>

              {canMoveRequest(selected.status, 'contacted') && (
                <Button variant="outlined" sx={{ mt: 2 }} onClick={() => act('contacted')}>
                  Mark as contacted
                </Button>
              )}
              {canMoveRequest(selected.status, 'converted') && (
                <>
                  <Typography fontWeight={700} fontSize={13} sx={{ mt: 2, mb: 1 }}>
                    Turn into…
                  </Typography>
                  <Stack spacing={1}>
                    {['Co-host invitation', 'Collaborator invitation', 'Draft event'].map((o) => (
                      <Button key={o} variant="outlined" onClick={() => act('converted', `Became a ${o.toLowerCase()}`)} sx={{ justifyContent: 'space-between' }}>
                        {o} →
                      </Button>
                    ))}
                  </Stack>
                </>
              )}
              {canMoveRequest(selected.status, 'closed') && (
                <Button color="primary" sx={{ mt: 1.5, px: 0 }} onClick={() => act('closed', 'Closed by admin')}>
                  Close request
                </Button>
              )}
              <Typography fontSize={12} color="text.secondary" sx={{ mt: 2 }}>
                Contact details are visible only to your organization’s admins and Best Community Service staff. Closed requests are deleted after
                90 days.
              </Typography>
            </Panel>
          )}
        </Box>
      </Box>
    </>
  );
}
