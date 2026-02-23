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
  expect: { timeout: 30000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: path.join(reportDir, 'playwright-report'), open: 'never' }],
    ['junit', { outputFile: path.join(reportDir, 'results.xml') }],
    ['allure-playwright']
    // ['html', { outputFolder: 'results/html-report', open: 'never' }],
    // ['junit', { outputFile: 'results/results.xml' }],
    // ['allure-playwright'] // Allure integration
    
    // Absolute path to custom Teams Reporter. Uncomment the line below once you have a valid Teams Webhook URL
    // [path.resolve(__dirname, 'teams-reporter.js'), { webhookUrl: TEAMS_WEBHOOK_URL }],
  ],
   use: {
    baseURL: process.env.TEST_URL,
    screenshot: 'off',
    video: 'off',
    trace: 'retain-on-failure',
    userAgent: 'Mozilla/5.0 (iPad; CPU OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1',
    navigationTimeout: 30000, // Set the navigation timeout to 30 seconds
    ignoreHTTPSErrors: true,  // Ignore HTTPS errors (useful for debugging TLS handshake issues)
  },
 outputDir: path.join(reportDir, 'test-results'),
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.45 Safari/537.36',
      },
    },
    // {
    //   name: 'firefox',
    //   use: { 
    //     ...devices['Desktop Firefox'],
    //     userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:94.0) Gecko/20100101 Firefox/94.0',
    //   },
    // },
    // {
    //   name: 'webkit',
    //   use: { 
    //     ...devices['Desktop Safari'],
    //     userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Safari/605.1.15',
    //   },
    // },
    // {
    //   name: 'ipad',
    //   use: {
    //     ...devices['iPad Pro 11'],
    //     userAgent: 'Mozilla/5.0 (iPad; CPU OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1',
    //   },
    // },
    //  {
    //   name: 'iPhone13',
    //   use: { ...devices['iPhone 13'] }
    // },
  ],
});

