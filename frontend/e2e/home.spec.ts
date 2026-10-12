import { expect, test } from '@playwright/test';

test('home page renders the platform heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ISU Organization Events & Recognition Platform');
});
