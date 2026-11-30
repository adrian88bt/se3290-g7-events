'use client';

// Small shared building blocks that match the Prototype II components
// (page band, step row, filter pills, tags, label/value rows).

import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import type { ReactNode } from 'react';

import { ISU } from '@/theme/theme';

export function PageBand({
  crumbs,
  title,
  subtitle,
  actions,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Box sx={{ bgcolor: ISU.sand, py: { xs: 3, md: 4 } }}>
      <Container maxWidth="lg">
        <Breadcrumbs aria-label="Breadcrumb" sx={{ fontSize: 13, mb: 1 }}>
          {crumbs.map((c) =>
            c.href ? (
              <MuiLink key={c.label} component={NextLink} href={c.href} color="inherit" sx={{ fontWeight: 400 }}>
                {c.label}
              </MuiLink>
            ) : (
              <Typography key={c.label} fontSize={13} color="text.primary">
                {c.label}
              </Typography>
            ),
          )}
        </Breadcrumbs>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ sm: 'flex-start' }}>
          <Box sx={{ maxWidth: 760 }}>
            <Typography variant="h1">{title}</Typography>
            {subtitle && (
              <Typography component="div" sx={{ mt: 1.5, fontSize: 16, lineHeight: 1.6 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {actions && <Box sx={{ flexShrink: 0 }}>{actions}</Box>}
        </Stack>
        {children}
      </Container>
    </Box>
  );
}

export function StepRow({ steps, current }: { steps: string[]; current: number }) {
  return (
    <Box sx={{ borderBottom: `1px solid ${ISU.line}`, py: 2 }}>
      <Container maxWidth="lg">
        <Stack
          component="ol"
          direction="row"
          spacing={{ xs: 1, sm: 2 }}
          alignItems="center"
          aria-label={`Step ${current + 1} of ${steps.length}`}
          sx={{ listStyle: 'none', m: 0, p: 0, flexWrap: 'wrap', rowGap: 1 }}
        >
          <Typography component="li" fontSize={13} fontWeight={700}>
            Step {current + 1} of {steps.length}:
          </Typography>
          {steps.map((s, i) => {
            const done = i < current;
            const active = i === current;
            return (
              <Stack component="li" key={s} direction="row" spacing={1} alignItems="center" aria-current={active ? 'step' : undefined}>
                <Box
                  sx={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                    bgcolor: active || done ? ISU.cardinal : '#fff',
                    color: active || done ? '#fff' : ISU.muted,
                    border: `2px solid ${active || done ? ISU.cardinal : ISU.grey}`,
                  }}
                >
                  {done ? '✓' : i + 1}
                </Box>
                <Typography fontSize={13} fontWeight={active ? 700 : 400} color={active ? 'text.primary' : 'text.secondary'}>
                  {s}
                </Typography>
              </Stack>
            );
          })}
        </Stack>
      </Container>
    </Box>
  );
}

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <Stack direction="row" spacing={1} role="group" aria-label={label} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Chip
            key={o.value}
            label={o.label}
            clickable
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            color={on ? 'primary' : 'default'}
            variant={on ? 'filled' : 'outlined'}
            sx={{ fontWeight: on ? 700 : 400, borderColor: ISU.grey }}
          />
        );
      })}
    </Stack>
  );
}

type TagTone = 'cardinal' | 'dark' | 'blue' | 'teal' | 'olive' | 'neutral';
const TONES: Record<TagTone, { bg: string; fg: string }> = {
  cardinal: { bg: ISU.cardinal, fg: '#fff' },
  dark: { bg: ISU.darkCardinal, fg: '#fff' },
  blue: { bg: ISU.blue, fg: '#fff' },
  teal: { bg: ISU.teal, fg: '#fff' },
  olive: { bg: ISU.olive, fg: '#fff' },
  neutral: { bg: ISU.sand, fg: ISU.ink },
};

export function Tag({ children, tone = 'dark' }: { children: ReactNode; tone?: TagTone }) {
  const t = TONES[tone];
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        bgcolor: t.bg,
        color: t.fg,
        fontSize: 12,
        fontWeight: 700,
        px: 1,
        py: 0.25,
        borderRadius: 10,
        lineHeight: 1.6,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </Box>
  );
}

export function InfoRows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <Box component="dl" sx={{ m: 0 }}>
      {rows.map(([k, v]) => (
        <Box
          key={k}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '140px 1fr' },
            gap: 0.5,
            py: 1.25,
            borderBottom: `1px solid ${ISU.line}`,
          }}
        >
          <Typography component="dt" fontSize={13} color="text.secondary">
            {k}
          </Typography>
          <Typography component="dd" fontSize={14} fontWeight={700} sx={{ m: 0 }}>
            {v}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export function Panel({ children, tone = 'white', sx }: { children: ReactNode; tone?: 'white' | 'sand'; sx?: object }) {
  return (
    <Box
      sx={{
        border: tone === 'white' ? `1px solid ${ISU.line}` : 'none',
        bgcolor: tone === 'white' ? '#fff' : ISU.sand,
        borderRadius: 2,
        p: { xs: 2, md: 3 },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

export function TwoColumn({ main, side }: { main: ReactNode; side: ReactNode }) {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 4, alignItems: 'start' }}>
        <Box sx={{ minWidth: 0 }}>{main}</Box>
        <Box sx={{ minWidth: 0 }}>{side}</Box>
      </Box>
    </Container>
  );
}

export function ErrorList({ errors }: { errors: string[] }) {
  if (!errors.length) return null;
  return (
    <Box role="alert" sx={{ borderLeft: `4px solid ${ISU.cardinal}`, bgcolor: '#FCEFF1', p: 2, my: 2 }}>
      <Typography fontWeight={700} fontSize={14}>
        Please fix the following:
      </Typography>
      <Box component="ul" sx={{ m: 0, pl: 3 }}>
        {errors.map((e) => (
          <Typography component="li" fontSize={14} key={e}>
            {e}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}

export function Loading() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography color="text.secondary">Loading…</Typography>
    </Container>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Typography variant="h2" sx={{ mb: 2 }}>
      {children}
    </Typography>
  );
}

export function OrgBadge({ short }: { short: string }) {
  return (
    <Box
      aria-hidden
      sx={{ width: 52, height: 52, borderRadius: '50%', bgcolor: ISU.cardinal, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 14, flexShrink: 0 }}
    >
      {short}
    </Box>
  );
}
