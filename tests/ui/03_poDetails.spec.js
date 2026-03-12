import { test } from '@playwright/test';
import { Given, When, Then, And } from '../../bdd/steps.js';
import { verifyTopMenuBarOptionsAndPageHeader, verifyRecentPurchaseOrdersUI, VerifyProjectsTableHeaders, VerifySearchprojectOrdersWithProjectNumber, VerifySearchprojectOrdersWithSupplierName, VerifySearchprojectOrdersResultsTableHeaders, openRecentPurchaseOrders, openProjectFromSearchResult, navigateToHomepage, verifyPaginationForProjectsTable, verifySortAtoZProjectsWithProjectNumberDropdown, verifyPurchaseOrderDetailsPageUI } from '../../bdd/sharedSteps.js';

// Login and storageState are handled globally via global-setup.js
test('verify COI History and Status section in PO details page', async ({ page }) => {

  await Then('On Landing page when user click on Recent Purchase Orders', async () => {
    await openRecentPurchaseOrders(page);
  });
});

//   await And('the user is Navigates to Purchase Order details page', async () => {
//     await verifyPurchaseOrderDetailsPageUI(page);
//   });
// });