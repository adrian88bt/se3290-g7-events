import { defineConfig, devices } from '@playwright/test';

// Captures the screenshots used in the System Code Generation deliverable.
// Run: npm run build && npm run screens  (images go to SHOTS_DIR, default ./screens)
export default defineConfig({
  testDir: './scripts',
  testMatch: 'capture-screens.spec.ts',
  reporter: 'list',
  use: { baseURL: 'http://localhost:3000', ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
  webServer: { command: 'npm run start', url: 'http://localhost:3000', reuseExistingServer: true },
});
