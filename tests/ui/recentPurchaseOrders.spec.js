import { test } from '@playwright/test';
import { Given, When, Then } from '../../bdd/steps.js';
import {navigateToLogin,loginWithValidCredentials,TopMenuBarOptionsAndPageHeader, verifyRecentPurchaseOrdersUI,VerifyProjectsTableHeaders,VerifySearchprojectOrdersWithProjectNumber,VerifySearchprojectOrdersWithSupplierName,VerifySearchprojectOrdersResultsTableHeaders
 } from '../../bdd/sharedSteps.js';

test('[smoke] User logs into COI with valid credentials', async ({ page }) => {
  await Given('the user is on the login page', async () => {
    await navigateToLogin(page);
  });

  await And ('the user logs in with valid credentials', async () => {
    await loginWithValidCredentials(page);
  });

  await When('On Landing page when user click on Recent Purchase Orders', async () => {
    await openRecentPurchaseOrders(page);
  });

  await Then('the user is Navigates to Purchase Order details page', async () => {
    await navigateToPurchaseOrderDetails(page);
  });
});