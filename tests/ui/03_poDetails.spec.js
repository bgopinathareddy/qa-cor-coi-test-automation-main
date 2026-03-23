import { test } from '@playwright/test';
import { Given, When, Then, And } from '../../bdd/steps.js';
import { verifyTopMenuBarOptionsAndPageHeader, verifyRecentPurchaseOrdersUI, VerifyProjectsTableHeaders, VerifySearchprojectOrdersWithProjectNumber, VerifySearchprojectOrdersWithSupplierName, VerifySearchprojectOrdersResultsTableHeaders, openRecentPurchaseOrders, openProjectFromSearchResult, navigateToHomepage, verifyPaginationForProjectsTable, verifySortAtoZProjectsWithProjectNumberDropdown, verifyPurchaseOrderDetailsPageUI } from '../../bdd/sharedSteps.js';
// Login and storageState are handled globally via global-setup.js

//TC_01 Open recent purchase orders and verify PO details page
test('Open recent purchase orders and verify PO details page', async ({ page }) => {

  await Then('On Landing page when user click on Recent Purchase Orders', async () => {
    await openRecentPurchaseOrders(page);
  });
  await Then('the user should see the purchase order details page', async () => {
    await verifyPurchaseOrderDetailsPageUI(page);
  });
});
//TC_02 Open project from search result and verify PO details page
test('Open project from search result and verify PO details page', async ({ page }) => {

  await Then('search Project with PO Number', async () => {
    await VerifySearchprojectOrdersWithProjectNumber(page);
  });

  await Then('the user should see the projects search results', async () => {
    await VerifySearchprojectOrdersResultsTableHeaders(page);
  });

  await Then('when user click on project from search result', async () => {
    await openProjectFromSearchResult(page);
  });

  await Then('the user should see the purchase order details page', async () => {
    await verifyPurchaseOrderDetailsPageUI(page);
  });
});
//TC_03 Open project from search result with supplier name and verify PO details page
test('Open project from search result with supplier name and verify PO details page', async ({ page }) => {

  await Then('search Project with supplier name', async () => {
    await VerifySearchprojectOrdersWithSupplierName(page);
  });

  await Then('the user should see the projects search results', async () => {
    await VerifySearchprojectOrdersResultsTableHeaders(page);
  });

  await Then('when user click on project from search result', async () => {
    await openProjectFromSearchResult(page);
  });

  await Then('the user should see the purchase order details page', async () => {
    await verifyPurchaseOrderDetailsPageUI(page);
  });
});
//TC_04 Verify user can navigate to homepage from PO details page
test('Verify user can navigate to homepage from PO details page', async ({ page }) => {

  await Then('On Landing page when user click on Recent Purchase Orders', async () => {
    await openRecentPurchaseOrders(page);
  });
  await Then('the user should see the purchase order details page', async () => {
    await verifyPurchaseOrderDetailsPageUI(page);
  });

  await Then('when user click on COI logo from PO details page', async () => {
    await navigateToHomepage(page);
  });

  await Then('the user should see the COI dashboard page', async () => {
    await verifyTopMenuBarOptionsAndPageHeader(page);
  });
});
//TC_05 verify pagination on projects search results table
test('verify pagination on projects search results table', async ({ page }) => {

  await Then('search Project with supplier name', async () => {
    await VerifySearchprojectOrdersWithSupplierName(page);
  });

  await Then('the user should see the projects search results', async () => {
    await VerifySearchprojectOrdersResultsTableHeaders(page);
  });

  await Then('verify pagination on projects search results table', async () => {
    await verifyPaginationForProjectsTable(page);
  });
});
//TC_06 navigate to Projects

