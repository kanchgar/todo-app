import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

const rpConfig = {
  apiKey: process.env.REPORT_PORTAL_API_KEY,
  endpoint: process.env.REPORT_PORTAL_URL, // e.g. http://localhost:8080/api/v2
  project: process.env.REPORT_PORTAL_PROJECT_NAME,
  launch: process.env.REPORT_PORTAL_LAUNCH_NAME || 'Todo App E2E',
  description: 'Playwright tests for the Todo app',
  includeTestSteps: true,
};

// ReportPortal only exists locally on this machine, so only wire in the
// reporter when its env vars are actually set (i.e. running locally) —
// in CI, these will be undefined and the reporter is skipped.
const reporters: any[] = [['list'], ['html', { open: 'never' }]];
if (process.env.REPORT_PORTAL_API_KEY) {
  reporters.push(['@reportportal/agent-js-playwright', rpConfig]);
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  retries: process.env.CI ? 1 : 0,
  expect: {
    timeout: 10_000, // give assertions more headroom under parallel local load
  },
  reporter: reporters,

  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],

  // Reuses an already-running frontend dev server (whether started manually
  // locally, or started as a separate CI step) rather than launching a
  // second, conflicting instance on the same port.
  webServer: {
    command: 'npm run dev --prefix ../frontend',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
