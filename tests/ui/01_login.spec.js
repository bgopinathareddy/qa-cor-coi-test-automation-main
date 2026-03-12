import { test, expect, chromium } from '@playwright/test';
import { Given, When, Then } from '../../bdd/steps';
import {
  navigateToLogin,
  loginWithValidCredentials,
  loginWithInvalidUsername,
  verifyPostLoginUI,
  verifyInvalidUsernameError,
  loginWithInvalidPassword,
  verifyInvalidPasswordError,
  loginWithoutPassword,
  verifyEmptyPasswordError,
} from '../../bdd/sharedSteps.js';

// TC_01 login with valid credentials
test('[smoke] User logs into COI with valid credentials', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    //await page.pause();
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('the COI dashboard should be visible', async () => {
    await verifyPostLoginUI(page);
  });
});

//TC_02 Login with invalid username
test.skip('[smoke] User logs into COI with invalid username', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    //await page.pause();
    await navigateToLogin(page);
  });

  await When('the user logs in with invalid username', async () => {
    await loginWithInvalidUsername(page);
  });

  await Then('the error should be visible', async () => {
    await verifyInvalidUsernameError(page);
  });
});

//TC_03 Login with invalid password
test.skip('[smoke] User logs into COI with invalid password', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    //await page.pause();
    await navigateToLogin(page);
  });

  await When('the user logs in with invalid password', async () => {
    await loginWithInvalidPassword(page);
  });

  await Then('the error should be visible', async () => {
    await verifyInvalidPasswordError(page);
  });
});

//TC_04 Login without password
test.skip('[smoke] User logs into COI without password', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    //await page.pause();
    await navigateToLogin(page);
  });

  await When('the user logs in without password', async () => {
    await loginWithoutPassword(page);
  });

  await Then('the error should be visible', async () => {
    await verifyEmptyPasswordError(page);
  });
});