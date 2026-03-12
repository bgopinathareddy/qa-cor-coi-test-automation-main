import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
dotenv.config();
const date = new Date();
const dateString = new Date().toISOString().split('T')[0];
const reportDir = path.join('reports', dateString);
//const allureReportDir = path.join('allure-results', dateString);

if (!fs.existsSync(reportDir)) {
  fs.mkdirSync(reportDir, { recursive: true });
}
// if (!fs.existsSync(allureReportDir)) {
//   fs.mkdirSync(allureReportDir, { recursive: true });
// }


// Hardcoded Teams Webhook URL - Commented out until you have a valid Teams Webhook URL. Replace below example with your actual Teams Webhook URL
// const TEAMS_WEBHOOK_URL = 'https://burnsmcd.webhook.office.com/webhookb2/...';


export default defineConfig({
  testDir: './tests',
  timeout: 100 * 1000,
  expect: { timeout: 50000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: path.join(reportDir, 'playwright-report'), open: 'never' }],
    ['allure-playwright']
  ],
  globalSetup: './global-setup.js',
  use: {
    baseURL: process.env.TEST_URL,
    screenshot: 'off',
    video: 'off',
    trace: 'retain-on-failure',
    userAgent: 'Mozilla/5.0 (iPad; CPU OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1',
    navigationTimeout: 50000,
    ignoreHTTPSErrors: true,
    storageState: 'storageState.json',
  },
  outputDir: path.join(reportDir, 'test-results'),
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.45 Safari/537.36',
        storageState: 'storageState.json',
      },
    },
    // ...existing code...
    //  {
    //   name: 'iPhone13',
    //   use: { ...devices['iPhone 13'] }
    // },
  ],
});

