import { defineConfig, devices } from '@playwright/test'

// Start from this and delete what the project does not need.
const baseURL = process.env.BASE_URL ?? 'http://localhost:3000'

export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  fullyParallel: true, // false when tests share one database or one app
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0, // a pass on retry is reported as flaky, not as passed
  reporter: [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'test-results/results.json' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] }, grep: /@critical/ },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] }, grep: /@critical/ },
    // { name: 'phone', use: { ...devices['Pixel 7'] }, grep: /@critical/ },
  ],
  webServer: {
    command: 'npm run dev', // the project's real start command
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
})
