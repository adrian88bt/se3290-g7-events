'use client';

// 66 Get in touch about an event and 66b Request sent (FR-1.24, BR-13).

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

import { ErrorList, FilterPills, Loading, PageBand, Panel, Tag, TwoColumn } from '@/components/ui';
import { formatDate, isPublic, replyBy } from '@/lib/rules';
import type { ContactMethod, ContactRequest, RequestIntent } from '@/lib/types';
import { orgBySlug } from '@/mocks/data';
import { useDemo, useHydrated } from '@/stores/demoStore';
import { ISU } from '@/theme/theme';

const INTENTS: { value: RequestIntent; label: string }[] = [
  { value: 'host', label: 'Host an event' },
  { value: 'collaborate', label: 'Collaborate on an existing event' },
  { value: 'partner', label: 'Partner with Best Community Service' },
  { value: 'unsure', label: 'Not sure yet' },
];

function GetInTouchForm() {
  const params = useSearchParams();
  const hydrated = useHydrated();
  const events = useDemo((s) => s.events);
  const sendRequest = useDemo((s) => s.sendRequest);

  const presetEvent = params.get('event') ?? '';
  const presetOrg = orgBySlug(params.get('org'));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [prefers, setPrefers] = useState<ContactMethod>('email');
  const [intent, setIntent] = useState<RequestIntent>(presetEvent ? 'collaborate' : 'host');
  const [eventId, setEventId] = useState(presetEvent);
  const [timing, setTiming] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState<ContactRequest | null>(null);

  if (!hydrated) return <Loading />;

  const publicEvents = events.filter(isPublic);
  const event = events.find((e) => e.id === eventId);
  const target = event ? orgBySlug(event.orgSlug)?.name : presetOrg?.name;

  const submit = () => {
    const e: string[] = [];
    if (!name.trim()) e.push('Enter your name.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) e.push('Enter a valid email address.');
    if (prefers !== 'email' && !phone.trim()) e.push('Add a phone number, or choose email as the best way to reach you.');
    if (message.trim().length < 10) e.push('Tell us a little more in the message (at least 10 characters).');
    if (!consent) e.push('Check the box to let us use your contact information to reply.');
    if (e.length) return setErrors(e);
    const req = sendRequest({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      prefers,
      organization: organization.trim() || undefined,
      intent,
      about: event?.title ?? presetOrg?.name ?? 'Best Community Service',
      timing: timing.trim() || 'Flexible',
      message: message.trim(),
      eventId: eventId || undefined,
      orgSlug: presetOrg?.slug,
    });
    setSent(req);
    window.scrollTo({ top: 0 });
  };

  if (sent) {
    const who = sent.routedTo === 'coordinator' ? 'our Events Coordinator' : `the ${orgBySlug(sent.routedTo)?.name ?? 'organization'}`;
    return (
      <>
        <PageBand crumbs={[{ label: 'Home', href: '/' }, { label: 'Get in touch' }]} title="Request sent" />
        <TwoColumn
          main={
            <Panel>
              <Box role="status">
                <Tag tone="olive">Sent</Tag>
                <Typography variant="h2" sx={{ my: 1.5 }}>
                  Thanks, {sent.name.split(' ')[0]}. Your request went to {who}.
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  They will reply by {sent.prefers === 'email' ? 'email' : sent.prefers === 'phone' ? 'phone' : 'text message'} by{' '}
                  <strong>{formatDate(replyBy(sent.createdAt), { weekday: 'long', month: 'long', day: 'numeric' })}</strong> (within 3 business
                  days). Nothing is scheduled until you both agree on a plan.
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Button variant="contained" component={NextLink} href="/events">
                    Browse events
                  </Button>
                  <Button variant="outlined" component={NextLink} href="/">
                    Home
                  </Button>
                </Stack>
              </Box>
            </Panel>
          }
          side={
            <Panel tone="sand">
              <Typography fontSize={13}>
                Your contact details are seen only by the people who reply. They are never shown on the site, and they are deleted 90 days after the
                request is closed.
              </Typography>
            </Panel>
          }
        />
      </>
    );
  }

  return (
    <>
      <PageBand
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Get in touch' }]}
        title="Get in touch about an event"
        subtitle="Have an idea, want to co-host, or want to help with an event? Tell us a little and we will contact you. Nothing is scheduled until we agree on a plan."
      />
      <TwoColumn
        main={
          <Panel>
            <Box component="form" noValidate onSubmit={(e) => (e.preventDefault(), submit())}>
              <Typography variant="h2" sx={{ mb: 2 }}>
                Your contact information
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                <TextField label="Your name" required value={name} onChange={(e) => setName(e.target.value)} />
                <TextField label="Organization (optional)" value={organization} onChange={(e) => setOrganization(e.target.value)} />
                <TextField label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                <TextField label="Phone (optional)" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </Box>
              <Typography fontWeight={700} fontSize={14} sx={{ mt: 2, mb: 1 }}>
                Best way to reach you
              </Typography>
              <FilterPills
                label="Best way to reach you"
                value={prefers}
                onChange={setPrefers}
                options={[
                  { value: 'email', label: 'Email' },
                  { value: 'phone', label: 'Phone' },
                  { value: 'text', label: 'Text message' },
                ]}
              />
              <Divider sx={{ my: 3 }} />
              <Typography variant="h2" sx={{ mb: 2 }}>
                What are you thinking?
              </Typography>
              <Typography fontWeight={700} fontSize={14} sx={{ mb: 1 }}>
                I would like to
              </Typography>
              <FilterPills label="I would like to" value={intent} onChange={setIntent} options={INTENTS} />
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mt: 2 }}>
                <TextField select label="Which event (optional)" value={eventId} onChange={(e) => setEventId(e.target.value)}>
                  <MenuItem value="">{presetOrg ? `No specific event (${presetOrg.short})` : 'No specific event'}</MenuItem>
                  {publicEvents.map((e) => (
                    <MenuItem key={e.id} value={e.id}>
                      {e.title} · {e.host}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField label="Rough timing" placeholder="Spring 2027, or flexible" value={timing} onChange={(e) => setTiming(e.target.value)} />
              </Box>
              <TextField label="Message" required multiline minRows={4} value={message} onChange={(e) => setMessage(e.target.value)} sx={{ mt: 2 }} />
              <FormControlLabel
                sx={{ mt: 1 }}
                control={<Checkbox checked={consent} onChange={(e) => setConsent(e.target.checked)} />}
                label="Use my contact information only to reply about this request."
              />
              {target && (
                <Typography fontSize={13} color="text.secondary">
                  This request will go to the {target}.
                </Typography>
              )}
              <ErrorList errors={errors} />
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button variant="outlined" component={NextLink} href="/">
                  Back
                </Button>
                <Button variant="contained" type="submit">
                  Send request
                </Button>
              </Stack>
            </Box>
          </Panel>
        }
        side={
          <Panel tone="sand">
            <Typography variant="h3" component="h2" sx={{ mb: 1.5 }}>
              What happens next
            </Typography>
            {[
              ['We route it', 'Requests about an event go to that event’s hosts; new ideas go to our Events Coordinator.'],
              ['We reply within 3 business days', 'By the contact method you chose.'],
              ['We plan together', 'If it is a fit, your request becomes a draft event, a co-host invitation, or a partnership.'],
            ].map(([t, d], i) => (
              <Stack key={t} direction="row" spacing={1.5} sx={{ mb: 1.5 }}>
                <Box sx={{ width: 24, height: 24, borderRadius: '50%', bgcolor: ISU.cardinal, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                  {i + 1}
                </Box>
                <Box>
                  <Typography fontWeight={700} fontSize={14}>
                    {t}
                  </Typography>
                  <Typography fontSize={13} color="text.secondary">
                    {d}
                  </Typography>
                </Box>
              </Stack>
            ))}
            <Typography fontSize={12} color="text.secondary">
              Your contact details are seen only by the people who reply. They are never shown on the site.
            </Typography>
          </Panel>
        }
      />
    </>
  );
}

export default function GetInTouchPage() {
  return (
    <Suspense fallback={<Loading />}>
      <GetInTouchForm />
    </Suspense>
  );
}
