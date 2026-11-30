'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';

import { Tag } from '@/components/ui';
import { formatDate, formatTime, spotsLeft } from '@/lib/rules';
import type { CommunityEvent } from '@/lib/types';
import { roomById } from '@/mocks/data';
import { ISU } from '@/theme/theme';

export function whereLabel(e: CommunityEvent): string {
  return e.where.kind === 'room' ? (roomById(e.where.roomId)?.name ?? 'At the center') : e.where.address;
}

const CATEGORY = { student: 'Student org', center: 'Campus center', volunteer: 'Volunteer day' } as const;

export function EventCard({ e }: { e: CommunityEvent }) {
  const left = spotsLeft(e);
  return (
    <Box
      component="article"
      aria-label={e.title}
      sx={{ border: `1px solid ${ISU.line}`, borderRadius: 2, p: 2, display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="h3" component="h3" sx={{ fontSize: '1.15rem' }}>
          {e.title} · {formatDate(e.date)}
        </Typography>
        <Typography fontSize={13} color="text.secondary" sx={{ my: 0.75 }}>
          {formatTime(e.start)} · {whereLabel(e)} · hosted by the {e.host}
        </Typography>
        <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', rowGap: 0.75 }}>
          <Tag>Free</Tag>
          <Tag>{CATEGORY[e.category]}</Tag>
          {e.where.kind === 'none' && <Tag>No room needed</Tag>}
          {e.shuttle && <Tag tone="teal">Shuttle available</Tag>}
          {left === 0 ? <Tag tone="neutral">Full</Tag> : left <= 10 && <Tag tone="neutral">{left} spots left</Tag>}
        </Stack>
      </Box>
      <Button variant="outlined" component={NextLink} href={`/events/${e.id}`} sx={{ flexShrink: 0 }} aria-label={`Register for ${e.title}`}>
        Register
      </Button>
    </Box>
  );
}
