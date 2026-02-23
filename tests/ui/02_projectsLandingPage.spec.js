import { test, expect, chromium } from '@playwright/test';
import { Given, When, Then, AndThen, And } from '../../bdd/steps';
import {navigateToLogin,loginWithValidCredentials,topMenuBarOptionsAndPageHeader, verifyRecentPurchaseOrdersUI,VerifyProjectsTableHeaders,VerifySearchprojectOrdersWithProjectNumber,VerifySearchprojectOrdersWithSupplierName,VerifySearchprojectOrdersResultsTableHeaders
} from '../../bdd/sharedSteps';
//const { } = require('../../pages/02_ProjectLandingPage');

test('verify Projects landing page UI elements', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('the COI dashboard should be visible', async () => {
    await topMenuBarOptionsAndPageHeader(page);
  });

  await And('the user should see the recent purchase orders', async () => {
    await verifyRecentPurchaseOrdersUI(page);
  });
});

test('verify Projects table header', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('verify Projects table headers and projects details', async () => {
    await verifyProjectsTableHeaders(page);

  });

  // await And('the user should see the projects page', async () => {
  //   await verifyProjectsDetails(page);
  // });
});
test('verify search Project with PO Number', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('search Project with PO Number', async () => {
    await verifyProjectsSearchByPoNumber(page);
  });

  await And('the user should see the projects search results', async () => {
    await VerifySearchprojectOrdersResultsTableHeaders(page);
  });
});
test('verify search Project with supplier name', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('search Project with supplier name', async () => {
    await VerifySearchprojectOrdersWithSupplierName(page);
  });

  await And('the user should see the projects search results', async () => {
    await VerifySearchprojectOrdersResultsTableHeaders(page);
  });
});