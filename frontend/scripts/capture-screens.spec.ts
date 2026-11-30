import path from 'node:path';

import { type Page, test } from '@playwright/test';

// Walks the five journeys and saves full-page screenshots for the deliverable document.
const OUT = process.env.SHOTS_DIR ?? path.join(__dirname, '..', 'screens');
const shot = (page: Page, name: string, fullPage = true) => page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage });

test.describe.configure({ mode: 'serial' });

test('desktop screens', async ({ page }) => {
  await page.goto('/');
  await page.getByText('See all events').waitFor();
  await shot(page, '01_home');

  // J1 events and registration
  await page.goto('/events');
  await page.getByRole('article').first().waitFor();
  await shot(page, '02_events');
  await page.goto('/events/harvest-festival');
  await page.getByRole('heading', { name: 'About this event' }).waitFor();
  await shot(page, '03_event_details');
  await page.getByLabel('Reserve a seat on the event shuttle').check();
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByRole('button', { name: 'Review' }).click();
  await page.getByRole('button', { name: 'Confirm registration' }).click();
  await page.getByRole('heading', { name: 'You are registered' }).waitFor();
  await shot(page, '04_registered');

  // J2 host an event in the hall
  await page.goto('/events/host');
  await page.getByLabel('Event name').fill('Winter concert');
  await page.getByLabel('How many people can come').fill('150');
  await page.getByRole('button', { name: 'Next: When and where' }).click();
  await page.getByRole('combobox', { name: 'Room' }).click();
  await page.getByRole('option', { name: /Main Hall/ }).click();
  await page.getByRole('listbox').waitFor({ state: 'hidden' });
  await shot(page, '05_host_where');
  await page.getByRole('button', { name: 'Next: Catering and shuttle' }).click();
  await page.getByRole('button', { name: 'Next: Review' }).click();
  await page.getByRole('button', { name: 'Submit event' }).click();
  await page.getByText('Room requested').waitFor();
  await shot(page, '06_host_pending');
  await page.goto('/dashboard');
  await page.getByRole('heading', { name: 'Rooms Coordinator' }).waitFor();
  await shot(page, '07_dashboard_pending');
  await page.getByRole('button', { name: /^Approve RM-/ }).click();
  await page.getByText('Published').waitFor();
  await shot(page, '08_dashboard_published');

  // J3 rooms
  await page.goto('/rooms');
  await page.getByRole('heading', { name: 'Our rooms' }).waitFor();
  await shot(page, '09_rooms');
  await page.goto('/rooms/book');
  await page.getByLabel('Expected guests').fill('20');
  await page.getByLabel('Community Room').check();
  await shot(page, '10_book_find');
  await page.getByRole('button', { name: 'Choose a time' }).click();
  await page.getByRole('button', { name: 'Next: Add-ons' }).click();
  await shot(page, '11_book_error');
  await page.getByLabel('What is it for?').fill('Club officer meeting');
  await page.getByRole('button', { name: 'Next: Add-ons' }).click();
  await page.getByLabel(/Prairie Bakery/).check();
  await shot(page, '12_book_addons');
  await page.getByRole('button', { name: 'Send request' }).click();
  await page.getByText('Booking confirmed').waitFor();
  await shot(page, '13_book_confirmed');

  // J4 organizations
  await page.goto('/organizations');
  await page.getByRole('link', { name: 'View page for Asian Student Union' }).waitFor();
  await shot(page, '14_organizations');
  await page.goto('/organizations/asu');
  await page.getByRole('heading', { name: 'Upcoming events' }).waitFor();
  await shot(page, '15_org_asu');
  await page.getByRole('tab', { name: 'Contact' }).click();
  await shot(page, '16_org_contact');

  // J5 get in touch and the requests inbox
  await page.goto('/get-in-touch?event=harvest-festival');
  await page.getByLabel('Your name').fill('Casey Test (example)');
  await page.getByLabel('Email').fill('casey@example.com');
  await page.getByLabel('Message').fill('Our choir would love to sing at the festival.');
  await page.getByLabel('Use my contact information only to reply about this request.').check();
  await shot(page, '17_get_in_touch');
  await page.getByRole('button', { name: 'Send request' }).click();
  await page.getByRole('heading', { name: /went to the Asian Student Union/ }).waitFor();
  await shot(page, '18_request_sent');
  await page.goto('/admin/requests');
  await page.getByRole('listitem').filter({ hasText: 'Casey Test' }).click();
  await shot(page, '19_requests_inbox');
});

test('navigation, calendar, and check-in screens', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Services' }).click();
  await shot(page, '22_menu_services', false);
  await page.getByRole('link', { name: 'Browse classes' }).click();
  await page.getByText('Not built in this prototype').waitFor();
  await shot(page, '23_later_classes');

  await page.goto('/calendar');
  await page.getByRole('grid').waitFor();
  // Show December 2026, the month with the demo events.
  for (let i = 0; i < 3 && !(await page.getByRole('heading', { name: 'December 2026' }).count()); i++) {
    await page.getByRole('button', { name: 'Next month' }).click();
  }
  await shot(page, '24_calendar_month');
  await page.goto('/calendar?view=list');
  await shot(page, '25_calendar_list');

  await page.goto('/admin/check-in');
  await page.getByLabel('Find a person').fill('priya.n');
  await page.getByRole('button', { name: 'Check in', exact: true }).click();
  await page.getByRole('status').waitFor();
  await shot(page, '26_checkin_desk');
  await page.goto('/kiosk/board-game-boba?station=st-bg-a');
  await page.getByRole('heading', { level: 1 }).waitFor();
  await shot(page, '27_kiosk', false);
  await page.getByLabel('Tap your ISU card, or type your NetID or name').fill('Robin Guest');
  await page.getByRole('button', { name: 'Check in' }).click();
  await page.getByRole('heading', { name: 'Welcome, Robin!' }).waitFor();
  await shot(page, '28_kiosk_done', false);
});

test('mobile screens', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/events');
  await page.getByRole('article').first().waitFor();
  await shot(page, '20_mobile_events', false);
  await page.goto('/organizations/asu');
  await page.getByRole('heading', { name: 'Upcoming events' }).waitFor();
  await shot(page, '21_mobile_org', false);
});
