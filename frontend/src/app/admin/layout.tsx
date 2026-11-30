'use client';

// Org admin shell with the side menu from "Admin / Sidenav" (50–57 frames).

import Box from '@mui/material/Box';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import { later } from '@/lib/navigation';
import { ISU } from '@/theme/theme';

type Item = { label: string; href: string; pinned?: boolean };
const PINNED: Item[] = [
  { label: 'Create event', href: '/events/host' },
  { label: 'Organization page', href: '/organizations/asu' },
  { label: 'Event stats', href: '/admin/check-in' },
];
const EVENTS: Item[] = [
  { label: 'All events', href: later('admin-events') },
  { label: 'Create event', href: '/events/host', pinned: true },
  { label: 'Registrations', href: later('admin-events') },
  { label: 'Requests', href: '/admin/requests' },
  { label: 'Check-in and stations', href: '/admin/check-in' },
];
const SECTIONS: Item[] = [
  { label: 'Organization', href: later('admin-org') },
  { label: 'Volunteering', href: later('admin-volunteering') },
  { label: 'Money', href: later('admin-money') },
  { label: 'Reports', href: later('admin-reports') },
];
const BOTTOM: Item[] = [
  { label: 'My profile', href: later('profile') },
  { label: 'Preferences', href: later('profile') },
  { label: 'Help', href: '/get-in-touch' },
];

function NavItem({ item, active, indent, bold }: { item: Item; active: boolean; indent?: boolean; bold?: boolean }) {
  return (
    <MuiLink
      component={NextLink}
      href={item.href}
      underline="none"
      aria-current={active ? 'page' : undefined}
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        px: 1.5,
        py: 0.9,
        pl: indent ? 3 : 1.5,
        borderRadius: 1,
        fontSize: 14,
        fontWeight: bold || active ? 700 : 400,
        color: active ? ISU.cardinal : ISU.ink,
        bgcolor: active ? ISU.sand : 'transparent',
        borderLeft: active ? `3px solid ${ISU.cardinal}` : '3px solid transparent',
        '&:hover': { bgcolor: ISU.sand },
      }}
    >
      <span>{item.label}</span>
      {item.pinned && <span style={{ color: ISU.cardinal }}>★</span>}
    </MuiLink>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const path = usePathname();
  const side = (
    <Box component="nav" aria-label="Org admin" sx={{ p: 2 }}>
      <Typography fontSize={12} color="text.secondary">
        Viewing as
      </Typography>
      <Box sx={{ border: `1px solid ${ISU.grey}`, borderRadius: 1, px: 1.5, py: 0.75, fontSize: 14, fontWeight: 700, mb: 2 }}>Events officer · ASU</Box>
      <Typography fontSize={11} fontWeight={700} color="text.secondary" sx={{ px: 1.5, letterSpacing: 1 }}>
        ☆ PINNED
      </Typography>
      <Stack>
        {PINNED.map((i) => (
          <NavItem key={i.label} item={{ ...i, pinned: true }} active={false} />
        ))}
      </Stack>
      <Box sx={{ borderTop: `1px solid ${ISU.line}`, my: 1 }} />
      <NavItem item={{ label: 'Overview', href: later('admin-overview') }} active={false} bold />
      <NavItem item={{ label: 'Events', href: '/admin/requests' }} active={false} bold />
      <Stack>
        {EVENTS.map((i) => (
          <NavItem key={i.label} item={i} active={path === i.href} indent />
        ))}
      </Stack>
      {SECTIONS.map((i) => (
        <NavItem key={i.label} item={i} active={false} bold />
      ))}
      <Box sx={{ borderTop: `1px solid ${ISU.line}`, my: 2 }} />
      {BOTTOM.map((i) => (
        <NavItem key={i.label} item={i} active={false} />
      ))}
    </Box>
  );

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '250px 1fr' }, minHeight: '70vh' }}>
      <Box sx={{ borderRight: { md: `1px solid ${ISU.line}` }, borderBottom: { xs: `1px solid ${ISU.line}`, md: 'none' }, display: { xs: 'none', md: 'block' } }}>{side}</Box>
      <Stack direction="row" spacing={2} sx={{ display: { xs: 'flex', md: 'none' }, px: 2, py: 1, borderBottom: `1px solid ${ISU.line}`, overflowX: 'auto' }}>
        {EVENTS.filter((i) => i.href.startsWith('/admin')).map((i) => (
          <MuiLink key={i.label} component={NextLink} href={i.href} sx={{ fontSize: 14, whiteSpace: 'nowrap' }} aria-current={path === i.href ? 'page' : undefined}>
            {i.label}
          </MuiLink>
        ))}
      </Stack>
      <Box sx={{ minWidth: 0 }}>{children}</Box>
    </Box>
  );
}
