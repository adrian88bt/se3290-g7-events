import { expect, type Page, test } from '@playwright/test';

/** The form error box (Next.js also renders an empty route-announcer alert). */
const formError = (page: Page) => page.getByRole('alert').filter({ hasText: 'Please fix' });

// One end-to-end test per prototype journey (J1–J5). Each test starts with fresh demo data
// because every Playwright test gets a new browser context (empty localStorage).

test('home page and the Figma header: mega menus, Escape, and later pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Find an event');
  await expect(page.getByRole('note', { name: 'Prototype notice' })).toContainText('Functional prototype');

  const main = page.getByRole('navigation', { name: 'Main' });
  await main.getByRole('button', { name: 'Services' }).click();
  await expect(main.getByRole('button', { name: 'Services' })).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('link', { name: 'Upcoming events' })).toHaveCount(0);

  await main.getByRole('button', { name: 'Services' }).click();
  await page.getByRole('link', { name: 'Browse classes' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Classes');
  await expect(page.getByText('Coming in a later release').first()).toBeVisible();
  await expect(page.getByText('04 Classes, 42a–42e Class Enrollment')).toBeVisible();

  await main.getByRole('button', { name: 'Organizations' }).click();
  await page.getByRole('link', { name: 'Japanese Association' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Japanese Association');
});

test('service tabs and section pills on the Events page', async ({ page }) => {
  await page.goto('/events');
  await expect(page.getByRole('navigation', { name: 'Services' }).getByRole('link', { name: 'Events' })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('heading', { name: 'Packages for events' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Services' }).getByRole('link', { name: 'Rooms' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Rooms');
  await expect(page.getByRole('heading', { name: 'Approved caterers' })).toBeVisible();
});

test('J1: find an event and register with a shuttle seat (FR-1.7, FR-1.8)', async ({ page }) => {
  await page.goto('/events');
  await page.getByRole('button', { name: 'No room needed' }).click();
  await expect(page.getByRole('article', { name: 'Board Game and Boba Night' })).toHaveCount(0);
  await page.getByRole('button', { name: 'All', exact: true }).click();

  await page.getByRole('link', { name: 'Register for Winter Harvest Festival' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Winter Harvest Festival');
  await page.getByLabel('Reserve a seat on the event shuttle').check();
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByLabel('Guests coming with you').click();
  await page.getByRole('option', { name: '2' }).click();
  await page.getByRole('button', { name: 'Review' }).click();
  await page.getByRole('button', { name: 'Confirm registration' }).click();
  await expect(page.getByRole('heading', { name: 'You are registered' })).toBeVisible();

  await page.getByRole('link', { name: 'Go to my dashboard' }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole('button', { name: 'Cancel registration for Winter Harvest Festival' })).toBeVisible();

  // Duplicate registrations are refused.
  await page.goto('/events/harvest-festival');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByRole('button', { name: 'Review' }).click();
  await page.getByRole('button', { name: 'Confirm registration' }).click();
  await expect(formError(page)).toContainText('already registered');
});

test('J2: host an event in the hall – Pending room until the coordinator approves (FR-1.3 to FR-1.5)', async ({ page }) => {
  await page.goto('/events/host');
  await page.getByLabel('Event name').fill('Winter concert');
  await page.getByLabel('How many people can come').fill('150');
  await page.getByRole('button', { name: 'Next: When and where' }).click();

  await page.getByLabel('At the center').check();
  await page.getByRole('combobox', { name: 'Room' }).click();
  await page.getByRole('option', { name: /Main Hall/ }).click();
  await page.getByRole('button', { name: 'Next: Catering and shuttle' }).click();
  await page.getByLabel(/Campustown Noodle House/).check();
  await page.getByRole('button', { name: 'Next: Review' }).click();
  await page.getByRole('button', { name: 'Submit event' }).click();
  await expect(page.getByText('Pending room').first()).toBeVisible();

  // Pending events are hidden from the public list.
  await page.goto('/events');
  await expect(page.getByRole('article', { name: 'Winter concert' })).toHaveCount(0);

  await page.goto('/dashboard');
  await page.getByRole('button', { name: /^Approve RM-/ }).click();
  await expect(page.getByText('Published')).toBeVisible();
  await page.goto('/events');
  await expect(page.getByRole('article', { name: 'Winter concert' })).toBeVisible();
});

test('J2: an event with no room publishes at once, and room limits are enforced (FR-1.4, FR-2.10)', async ({ page }) => {
  await page.goto('/events/host');
  await page.getByLabel('Event name').fill('Late study night');
  await page.getByRole('button', { name: 'Next: When and where' }).click();
  await page.getByLabel('Ends').fill('23:00');
  await page.getByRole('button', { name: 'Next: Catering and shuttle' }).click();
  await expect(formError(page)).toContainText('3 hours a day');

  await page.getByLabel('No room needed').check();
  await page.getByLabel('Address or link').fill('Parks Library, room 192');
  await page.getByRole('button', { name: 'Next: Catering and shuttle' }).click();
  await page.getByRole('button', { name: 'Next: Review' }).click();
  await page.getByRole('button', { name: 'Submit event' }).click();
  await expect(page.getByRole('heading', { name: 'Your event is live' })).toBeVisible();
});

test('J3: book a meeting room with catering – books instantly (FR-2.3, FR-2.7, FR-2.9)', async ({ page }) => {
  await page.goto('/rooms');
  await page.getByRole('link', { name: 'Book Community Room' }).click();
  await page.getByLabel('Expected guests').fill('20');
  await page.getByRole('button', { name: 'Choose a time' }).click();
  await page.getByRole('button', { name: 'Next: Add-ons' }).click();
  await expect(formError(page)).toContainText('what the room is for');
  await page.getByLabel('What is it for?').fill('Club officer meeting');
  await page.getByRole('button', { name: 'Next: Add-ons' }).click();
  await expect(page.getByLabel(/Unlisted Food Truck/)).toBeDisabled();
  await page.getByLabel(/Prairie Bakery/).check();
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByRole('heading', { name: 'Community Room is yours' })).toBeVisible();
  await expect(page.getByText('Booking confirmed')).toBeVisible();
});

test('J4: search the directory and open an organization Contact tab (FR-8.1, FR-8.2, FR-8.11)', async ({ page }) => {
  await page.goto('/organizations');
  await page.getByLabel('Search organizations').fill('innovation');
  await expect(page.getByText('1 organization', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'View page for Student Innovation Center' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Student Innovation Center');
  await expect(page.getByRole('article', { name: 'Maker open house' })).toBeVisible();
  await page.getByRole('tab', { name: 'Contact' }).click();
  await expect(page.getByText('outreach.sic@example.edu', { exact: false })).toBeVisible();
  await expect(page.getByText('Personal phone numbers and addresses are never shown.', { exact: false })).toBeVisible();
});

test('J5: get in touch about an event, then work the request in the admin inbox (FR-1.24, FR-1.25)', async ({ page }) => {
  await page.goto('/events/harvest-festival');
  await page.getByRole('link', { name: 'Get in touch →' }).click();
  await page.getByLabel('Your name').fill('Casey Test');
  await page.getByLabel('Email').fill('casey@example.com');
  await page.getByLabel('Message').fill('Our choir would love to sing at the festival.');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(formError(page)).toContainText('Check the box');
  await page.getByLabel('Use my contact information only to reply about this request.').check();
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByRole('heading', { name: /went to the Asian Student Union/ })).toBeVisible();

  await page.goto('/admin/requests');
  await page.getByRole('listitem').filter({ hasText: 'Casey Test' }).click();
  await page.getByRole('button', { name: 'Mark as contacted' }).click();
  await expect(page.getByRole('button', { name: 'Contacted · 2' })).toBeVisible();
  await page.getByRole('button', { name: 'Draft event →' }).click();
  await expect(page.getByRole('button', { name: 'Converted · 1' })).toBeVisible();
});

test('J6: the calendar shows public events and room reservations (FR-2.2)', async ({ page }) => {
  await page.goto('/calendar?view=list');
  await expect(page.getByRole('link', { name: 'Winter Harvest Festival' })).toBeVisible();
  await expect(page.getByText('Room 2 reserved')).toBeVisible();
  await page.getByRole('button', { name: 'Events', exact: true }).click();
  await expect(page.getByText('Room 2 reserved')).toHaveCount(0);
  await page.getByRole('button', { name: 'Month' }).click();
  await expect(page.getByRole('grid')).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Mon' })).toBeVisible();
});

test('J7: staff check-in desk and the public kiosk (FR-1.9 to FR-1.12, FR-1.20)', async ({ page }) => {
  await page.goto('/admin/check-in');
  await expect(page.getByRole('navigation', { name: 'Org admin' }).getByRole('link', { name: 'Check-in and stations' })).toHaveAttribute('aria-current', 'page');
  await page.getByLabel('Find a person').fill('priya.n');
  await page.getByRole('button', { name: 'Check in', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Priya Nair (example) checked in (registered)');

  // Mei Chen checked in twice in the demo data but counts once.
  await expect(page.getByText('Unique people').locator('..')).toContainText('2');

  await page.getByRole('link', { name: 'Open public kiosk' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Board Game and Boba Night');
  await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(0);
  await expect(page.getByText('Unique people')).toHaveCount(0);
  await page.getByLabel('Tap your ISU card, or type your NetID or name').fill('Robin Guest');
  await page.getByRole('button', { name: 'Check in' }).click();
  await expect(page.getByRole('heading', { name: 'Welcome, Robin!' })).toBeVisible();

  await page.getByRole('link', { name: 'Staff: exit kiosk' }).click();
  await expect(page.getByText('Robin Guest · guest')).toBeVisible();
});

test('mobile: the menu opens and the pages fit a phone screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/events');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const mobile = page.getByRole('navigation', { name: 'Mobile' });
  await mobile.getByRole('button', { name: 'Organizations' }).click();
  await mobile.getByRole('link', { name: 'All Organizations' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Organizations');
  for (const url of ['/organizations', '/calendar', '/admin/check-in', '/kiosk/board-game-boba']) {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, url).toBeLessThanOrEqual(0);
  }
});
