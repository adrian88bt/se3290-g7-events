'use client';

// Site header, prototype banner, and footer, following the Prototype II header
// ("Header / Top bar", "Header / Menu bar") and footer components.

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { useDemo } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const NAV = [
  { href: '/events', label: 'Events' },
  { href: '/rooms', label: 'Rooms' },
  { href: '/organizations', label: 'Organizations' },
  { href: '/events/host', label: 'Host an event' },
  { href: '/get-in-touch', label: 'Get in touch' },
];

const UTILITY = [
  { href: '/dashboard', label: 'My Dashboard' },
  { href: '/admin/requests', label: 'Org admin' },
];

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === '/events' ? path === '/events' || /^\/events\/(?!host)/.test(path) : path.startsWith(href));

  return (
    <Box component="header" sx={{ boxShadow: '0 1px 4px rgba(0,0,0,.08)', position: 'relative', zIndex: 2 }}>
      <Box sx={{ bgcolor: '#F5F5F5' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
          <MuiLink component={NextLink} href="/" underline="none" sx={{ color: ISU.cardinal }}>
            <Typography component="span" sx={{ fontFamily: 'var(--font-serif), Georgia, serif', fontWeight: 700, fontSize: { xs: 18, sm: 24 } }}>
              IOWA STATE UNIVERSITY
            </Typography>
          </MuiLink>
          <Stack direction="row" spacing={2.5} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {UTILITY.map((u) => (
              <MuiLink key={u.href} component={NextLink} href={u.href} sx={{ fontSize: 13, fontWeight: 400 }}>
                {u.label}
              </MuiLink>
            ))}
          </Stack>
        </Container>
      </Box>
      <Box sx={{ bgcolor: '#fff' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
          <MuiLink component={NextLink} href="/" underline="none">
            <Typography component="span" sx={{ color: ISU.cardinal, letterSpacing: 4, fontSize: 11, fontWeight: 700 }}>
              BEST COMMUNITY SERVICE
            </Typography>
          </MuiLink>
          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'block' } }}>
            <Stack direction="row" spacing={3} component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
              {NAV.map((n) => (
                <li key={n.href}>
                  <MuiLink
                    component={NextLink}
                    href={n.href}
                    aria-current={isActive(n.href) ? 'page' : undefined}
                    sx={{
                      fontSize: 15,
                      pb: 0.5,
                      borderBottom: isActive(n.href) ? `3px solid ${ISU.gold}` : '3px solid transparent',
                    }}
                  >
                    {n.label}
                  </MuiLink>
                </li>
              ))}
            </Stack>
          </Box>
          <IconButton
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            sx={{ display: { md: 'none' }, color: ISU.cardinal, fontSize: 22 }}
          >
            ☰
          </IconButton>
        </Container>
      </Box>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box component="nav" aria-label="Mobile" sx={{ width: 260, p: 2 }}>
          <Stack spacing={2}>
            {[...NAV, ...UTILITY].map((n) => (
              <MuiLink key={n.href} component={NextLink} href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </MuiLink>
            ))}
          </Stack>
        </Box>
      </Drawer>
    </Box>
  );
}

export function PrototypeBanner() {
  const reset = useDemo((s) => s.reset);
  return (
    <Box sx={{ bgcolor: ISU.teal, color: '#fff' }} role="note" aria-label="Prototype notice">
      <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 0.75 }}>
        <Typography fontSize={12}>
          Functional prototype · demo data only, saved in this browser · no real sign-in, email, or payments
        </Typography>
        <Button
          size="small"
          onClick={() => {
            reset();
            window.location.assign('/');
          }}
          sx={{ color: '#fff', textDecoration: 'underline', fontSize: 12, py: 0, flexShrink: 0 }}
        >
          Reset demo data
        </Button>
      </Container>
    </Box>
  );
}

const EXPLORE = [
  ['/', 'Home'],
  ['/events', 'Events'],
  ['/rooms', 'Rooms'],
  ['/organizations', 'Organizations'],
  ['/dashboard', 'My Dashboard'],
] as const;

export function SiteFooter() {
  const footLink = { color: '#fff', textDecorationColor: '#fff', fontSize: 14 } as const;
  return (
    <Box component="footer" sx={{ bgcolor: ISU.cardinal, color: '#fff', mt: 6 }}>
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Typography sx={{ fontFamily: 'var(--font-serif), Georgia, serif', fontWeight: 700, fontSize: { xs: 26, md: 34 } }}>
          Best Community Service
        </Typography>
        <Typography fontSize={14} fontWeight={700} sx={{ mb: 4 }}>
          Community Center · in partnership with Iowa State University
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 4 }}>
          <Box>
            <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
              Explore
            </Typography>
            <Stack spacing={0.5}>
              {EXPLORE.map(([href, label]) => (
                <MuiLink key={href} component={NextLink} href={href} underline="always" sx={footLink}>
                  {label}
                </MuiLink>
              ))}
            </Stack>
          </Box>
          <Box>
            <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
              Best Community Service
            </Typography>
            <Typography fontSize={14} fontWeight={700}>
              Community Center
              <br />
              100 Main Street
              <br />
              Ames, Iowa 50010
            </Typography>
          </Box>
          <Box>
            <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
              Contact
            </Typography>
            <Typography fontSize={14} fontWeight={700}>
              Email: help@bestcommunityservice.example
              <br />
              Phone: (515) 555-0100
            </Typography>
          </Box>
        </Box>
      </Container>
      <Box sx={{ bgcolor: ISU.darkCardinal }}>
        <Container maxWidth="lg" sx={{ py: 1.5 }}>
          <Typography fontSize={12}>© 2026 Best Community Service · SE 3290 Group 7 functional prototype</Typography>
        </Container>
      </Box>
    </Box>
  );
}
