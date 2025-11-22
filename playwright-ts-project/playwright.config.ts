import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests',
  retries: 0,
  timeout: 60000,
  expect: {
    timeout: 10000
  },
  reporter: [['html'],['json', { outputFile: './playwright-report/json-report/report.json' }]],
  outputDir: './traces',
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    headless: true,
    baseURL: 'https://www.amazon.in',
    ...devices['Desktop Chrome'],
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});