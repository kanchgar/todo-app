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

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['@reportportal/agent-js-playwright', rpConfig],
  ],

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

  // Automatically starts the frontend dev server before tests run, and
  // reuses it if it's already running locally (handy for local dev).
  // NOTE: this assumes the backend + Postgres are already running separately.
  webServer: {
    command: 'npm run dev --prefix ../todo-app/frontend',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
