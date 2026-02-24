import { test, expect, chromium } from '@playwright/test';
import { Given, When, Then, And } from '../../bdd/steps.js';
import {navigateToLogin,loginWithValidCredentials,verifyTopMenuBarOptionsAndPageHeader, verifyRecentPurchaseOrdersUI,VerifyProjectsTableHeaders,VerifySearchprojectOrdersWithProjectNumber,VerifySearchprojectOrdersWithSupplierName,VerifySearchprojectOrdersResultsTableHeaders,openRecentPurchaseOrders
} from '../../bdd/sharedSteps.js';
//const { } = require('../../pages/02_ProjectLandingPage');

//verify Recent Purchase Orders card UI elements
test.skip('verify Projects landing page UI elements', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('the COI dashboard should be visible', async () => {
    await verifyTopMenuBarOptionsAndPageHeader(page);
  });

  await Then('the user should see the recent purchase orders', async () => {
    await verifyRecentPurchaseOrdersUI(page);
  });
});
//verify Projects table headers
test.skip('verify Projects table header', async ({ page }) => {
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
//verify search project orders with project number
test.skip('verify search Project with PO Number', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('search Project with PO Number', async () => {
    await VerifySearchprojectOrdersWithProjectNumber(page);
  });

  await Then('the user should see the projects search results', async () => {
    await VerifySearchprojectOrdersResultsTableHeaders(page);
  });
});
//verify search project orders with supplier name
test.skip('verify search Project with supplier name', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('search Project with supplier name', async () => {
    await VerifySearchprojectOrdersWithSupplierName(page);
  });

  await Then('the user should see the projects search results', async () => {
    await VerifySearchprojectOrdersResultsTableHeaders(page);
  });
});
//verify when user click on Recent Purchase Orders to open it
test('verify when user click on Recent Purchase Orders to open it', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await When('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await Then('On Landing page when user click on Recent Purchase Orders', async () => {
    await openRecentPurchaseOrders(page);
  });
});
