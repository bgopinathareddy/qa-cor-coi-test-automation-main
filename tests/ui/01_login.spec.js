const { test, expect, chromium } = require('@playwright/test');
const { Given, When, Then } = require('../../bdd/steps');
const {
  navigateToLogin,
  loginWithValidCredentials,
  loginWithInvalidUsername,
  verifyPostLoginUI,
  verifyInvalidUsernameError,
  loginWithInvalidPassword,
  verifyInvalidPasswordError,
  loginWithoutPassword,
  verifyEmptyPasswordError,
} = require('../../bdd/sharedSteps');

// login with valid 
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

//Login with invalid username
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

//Login with invalid password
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

//
//Login without password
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