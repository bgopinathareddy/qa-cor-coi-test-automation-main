import { chromium } from '@playwright/test';
import { navigateToLogin, loginWithValidCredentials } from './bdd/sharedSteps.js';

export default async function globalSetup() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await navigateToLogin(page);
  await loginWithValidCredentials(page);
  await context.storageState({ path: 'storageState.json' });
  await page.close();
  await context.close();
  await browser.close();
}
