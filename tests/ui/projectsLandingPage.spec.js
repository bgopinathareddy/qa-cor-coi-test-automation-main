const { test, expect, chromium } = require('@playwright/test');
const { Given, When, Then, AndThen, And } = require('../../bdd/steps');
const {navigateToLogin,loginWithValidCredentials,verifyProjectsLandingPageUI} = require('../../bdd/sharedSteps');
const { verifyProjects,verifyTableHeaders} = require('../../pages/02_ProjectLandingPage');
test.skip('verify Projects landing page UI elements', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('the COI dashboard should be visible', async () => {
    await verifyProjectsLandingPageUI(page);
  });

  // await And('the user should see the projects page', async () => {
  //   await verifyProjects(page);
  // });
});
test('verify Projects table headers', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('verify Projects table headers are visible', async () => {
    await verifyProjectsLandingPageUI(page);
  });

  // await And('the user should see the projects page', async () => {
  //   await verifyProjects(page);
  // });
});
test.skip('verify search Project with PO Number', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('search Project with PO Number', async () => {
    //await verifyProjectsSearchByPoNumber(page);
  });

  await And('the user should see the projects search results', async () => {
    //await verifyProjectsSearchResults(page);
  });
});
test.skip('verify search Project with supplier name', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('search Project with supplier name', async () => {
    //await verifyProjectsSearchBySupplierName(page);
  });

  await And('the user should see the projects search results', async () => {
    //await verifyProjectsSearchResults(page);
  });
});

