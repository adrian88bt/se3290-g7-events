'use client';

// Site header, prototype banner, and footer, following the Prototype II components
// "Header / Top bar" (utility links and Info For menu) and "Header / Menu bar" (four mega menus).

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Collapse from '@mui/material/Collapse';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { INFO_FOR, MENUS, type MegaMenu, later } from '@/lib/navigation';
import { DEMO_USER } from '@/mocks/data';
import { useDemo } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const serif = 'var(--font-serif), Georgia, serif';
const bare = (path: string) => path.startsWith('/kiosk');

function Chevron({ up }: { up: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden style={{ marginLeft: 4, transform: up ? 'rotate(180deg)' : undefined }}>
      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2.4" fill="none" />
      <path d="M15.5 15.5L22 22" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

function MegaPanel({ menu, onNavigate }: { menu: MegaMenu; onNavigate: () => void }) {
  const cols = menu.groups.length;
  return (
    <Box
      id={`menu-${menu.id}`}
      sx={{ position: 'absolute', left: 0, right: 0, top: '100%', bgcolor: '#fff', boxShadow: '0 8px 16px rgba(0,0,0,.12)', borderTop: `1px solid ${ISU.line}`, zIndex: 20 }}
    >
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <MuiLink component={NextLink} href={menu.heading.href} onClick={onNavigate} underline="hover" sx={{ color: ISU.darkCardinal, fontSize: 18 }}>
          {menu.heading.label} →
        </MuiLink>
        <Box sx={{ borderTop: `2px solid ${ISU.gold}`, my: 2 }} />
        <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 3 }}>
          {menu.groups.map((g, i) => (
            <Stack key={g.title ?? i} spacing={1}>
              {g.title && (
                <Typography fontWeight={700} fontSize={14}>
                  {g.title}
                </Typography>
              )}
              {g.links.map((l) => (
                <MuiLink key={l.label} component={NextLink} href={l.href} onClick={onNavigate} underline="always" sx={{ color: ISU.darkCardinal, fontSize: 14 }}>
                  {l.label}
                </MuiLink>
              ))}
            </Stack>
          ))}
        </Box>
        {menu.footer && (
          <>
            <Box sx={{ borderTop: `2px solid ${ISU.gold}`, my: 2 }} />
            <Stack direction="row" spacing={2.5} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
              <Typography fontWeight={700} fontSize={14}>
                {menu.footer.label}:
              </Typography>
              {menu.footer.links.map((l) => (
                <MuiLink key={l.label} component={NextLink} href={l.href} onClick={onNavigate} underline="always" sx={{ color: ISU.darkCardinal, fontSize: 14 }}>
                  {l.label}
                </MuiLink>
              ))}
            </Stack>
          </>
        )}
      </Container>
    </Box>
  );
}

function MenuButton({ menu, open, onToggle, small }: { menu: MegaMenu; open: boolean; onToggle: () => void; small?: boolean }) {
  return (
    <ButtonBase
      aria-expanded={open}
      aria-controls={`menu-${menu.id}`}
      onClick={onToggle}
      sx={{
        color: ISU.cardinal,
        fontWeight: small ? 400 : 700,
        fontSize: small ? 13 : 15,
        py: 0.5,
        borderBottom: open ? `3px solid ${ISU.cardinal}` : '3px solid transparent',
        fontFamily: 'inherit',
      }}
    >
      {menu.label}
      <Chevron up={open} />
    </ButtonBase>
  );
}

function AdminTopBar() {
  return (
    <Box sx={{ bgcolor: '#fff', borderBottom: `1px solid ${ISU.line}` }}>
      <Box sx={{ px: { xs: 2, md: 3 }, py: 1.25, display: 'flex', alignItems: 'center', gap: 2 }}>
        <MuiLink component={NextLink} href="/" underline="none" sx={{ color: ISU.cardinal, fontFamily: serif, fontWeight: 700, fontSize: { xs: 16, sm: 20 } }}>
          Best Community Service
        </MuiLink>
        <Box component="span" sx={{ bgcolor: ISU.sand, borderRadius: 10, px: 1, fontSize: 12, fontWeight: 700 }}>
          Org admin
        </Box>
        <Box sx={{ border: `1px solid ${ISU.grey}`, borderRadius: 1, px: 1.5, py: 0.5, fontSize: 14, fontWeight: 700, display: { xs: 'none', sm: 'block' } }}>
          Asian Student Union
        </Box>
        <Box sx={{ flex: 1 }} />
        <Button variant="contained" size="small" component={NextLink} href="/events/host">
          + Create
        </Button>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
          <Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: ISU.darkCardinal, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 700 }} aria-hidden>
            JL
          </Box>
          <Box>
            <Typography fontSize={13} fontWeight={700} lineHeight={1.2}>
              {DEMO_USER.name}
            </Typography>
            <Typography fontSize={12} color="text.secondary" lineHeight={1.2}>
              Events officer
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  // Close menus on navigation, on Escape, and on a click outside the header.
  useEffect(() => setOpen(null), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(null);
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  if (bare(path)) return null;
  if (path.startsWith('/admin')) return <AdminTopBar />;

  const toggle = (id: string) => setOpen((o) => (o === id ? null : id));
  const active = [...MENUS, INFO_FOR].find((m) => m.id === open);

  return (
    <Box component="header" ref={ref} sx={{ boxShadow: '0 1px 4px rgba(0,0,0,.08)', position: 'relative', zIndex: 10 }}>
      <Box sx={{ bgcolor: '#F5F5F5' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
          <MuiLink component={NextLink} href="/" underline="none" sx={{ color: ISU.cardinal }}>
            <Typography component="span" sx={{ fontFamily: serif, fontWeight: 700, fontSize: { xs: 18, sm: 24 } }}>
              IOWA STATE UNIVERSITY
            </Typography>
          </MuiLink>
          <Stack direction="row" spacing={2.5} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
            <MuiLink component={NextLink} href="/dashboard" sx={{ fontSize: 13, fontWeight: 400 }}>
              My Dashboard
            </MuiLink>
            <MuiLink component={NextLink} href={later('give')} sx={{ fontSize: 13, fontWeight: 400 }}>
              Give
            </MuiLink>
            <MenuButton menu={INFO_FOR} open={open === 'info'} onToggle={() => toggle('info')} small />
            <MuiLink component={NextLink} href={later('sign-ons')} sx={{ fontSize: 13, fontWeight: 400 }}>
              Sign Ons
            </MuiLink>
            <IconButton component={NextLink} href={later('search')} aria-label="Search" sx={{ color: ISU.cardinal }}>
              <SearchIcon />
            </IconButton>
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
              {MENUS.map((m) => (
                <li key={m.id}>
                  <MenuButton menu={m} open={open === m.id} onToggle={() => toggle(m.id)} />
                </li>
              ))}
            </Stack>
          </Box>
          <IconButton aria-label="Open menu" onClick={() => setDrawer(true)} sx={{ display: { md: 'none' }, color: ISU.cardinal, fontSize: 22 }}>
            ☰
          </IconButton>
        </Container>
      </Box>
      {active && <MegaPanel menu={active} onNavigate={() => setOpen(null)} />}

      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)}>
        <Box component="nav" aria-label="Mobile" sx={{ width: 290, p: 2 }}>
          <Stack spacing={1}>
            <MuiLink component={NextLink} href="/" onClick={() => setDrawer(false)}>
              Home
            </MuiLink>
            {[...MENUS, INFO_FOR].map((m) => (
              <Box key={m.id}>
                <ButtonBase
                  aria-expanded={mobileOpen === m.id}
                  onClick={() => setMobileOpen((o) => (o === m.id ? null : m.id))}
                  sx={{ color: ISU.cardinal, fontWeight: 700, fontSize: 15, py: 0.5, fontFamily: 'inherit' }}
                >
                  {m.label}
                  <Chevron up={mobileOpen === m.id} />
                </ButtonBase>
                <Collapse in={mobileOpen === m.id}>
                  <Stack spacing={0.75} sx={{ pl: 2, py: 1 }}>
                    {m.groups.flatMap((g) => g.links).map((l) => (
                      <MuiLink key={m.id + l.label} component={NextLink} href={l.href} onClick={() => setDrawer(false)} sx={{ fontWeight: 400, fontSize: 14 }}>
                        {l.label}
                      </MuiLink>
                    ))}
                  </Stack>
                </Collapse>
              </Box>
            ))}
            <MuiLink component={NextLink} href="/dashboard" onClick={() => setDrawer(false)}>
              My Dashboard
            </MuiLink>
          </Stack>
        </Box>
      </Drawer>
    </Box>
  );
}

export function PrototypeBanner() {
  const path = usePathname();
  const reset = useDemo((s) => s.reset);
  if (bare(path)) return null;
  return (
    <Box sx={{ bgcolor: ISU.teal, color: '#fff' }} role="note" aria-label="Prototype notice">
      <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 0.75 }}>
        <Typography fontSize={12}>Functional prototype · demo data only, saved in this browser · no real sign-in, email, or payments</Typography>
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

const EXPLORE: [string, string][] = [
  ['/', 'Home'],
  ['/events', 'Events'],
  ['/rooms', 'Rooms'],
  [later('classes'), 'Classes'],
  [later('transportation'), 'Transportation'],
  [later('home-care'), 'Home Care'],
  ['/calendar', 'Calendar'],
  ['/organizations', 'Organizations'],
  ['/dashboard', 'My Dashboard'],
];

export function SiteFooter() {
  const path = usePathname();
  if (bare(path)) return null;
  const footLink = { color: '#fff', textDecorationColor: '#fff', fontSize: 14 } as const;
  return (
    <Box component="footer" sx={{ bgcolor: ISU.cardinal, color: '#fff', mt: 6 }}>
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Typography sx={{ fontFamily: serif, fontWeight: 700, fontSize: { xs: 26, md: 34 } }}>Best Community Service</Typography>
        <Typography fontSize={14} fontWeight={700} sx={{ mb: 3 }}>
          Community Center · in partnership with Iowa State University
        </Typography>
        <Stack direction="row" spacing={3} justifyContent="flex-end" sx={{ borderBottom: `2px solid ${ISU.gold}`, pb: 1, mb: 4, flexWrap: 'wrap' }}>
          {[
            ['/get-in-touch', 'Request a Service'],
            [later('volunteering'), 'Volunteer'],
            [later('give'), 'Donate'],
            ['/get-in-touch', 'Contact Us'],
          ].map(([href, label]) => (
            <MuiLink key={label} component={NextLink} href={href} sx={{ ...footLink, fontWeight: 700 }}>
              {label}
            </MuiLink>
          ))}
        </Stack>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 4 }}>
          <Box>
            <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
              Explore
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.5 }}>
              {EXPLORE.map(([href, label]) => (
                <MuiLink key={label} component={NextLink} href={href} underline="always" sx={footLink}>
                  {label}
                </MuiLink>
              ))}
            </Box>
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
