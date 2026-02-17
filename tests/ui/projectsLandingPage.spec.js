const { test, expect, chromium } = require('@playwright/test');
const { Given, When, Then, AndThen, And } = require('../../bdd/steps');
const {
  navigateToLogin,
  loginWithValidCredentials,
  verifyProjectsLandingPage,
  verifyProjects
} = require('../../bdd/sharedSteps');

test('[smoke] User logs into COI with valid credentials', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('the COI dashboard should be visible', async () => {
    await verifyProjectsLandingPage(page);
  });

  await And('the user should see the projects page', async () => {
    await verifyProjects(page);
  });
});
