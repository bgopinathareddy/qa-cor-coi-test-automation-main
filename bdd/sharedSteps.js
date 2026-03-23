import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();
import LoginPage from '../pages/01_LoginPage.js';
import ProjectLandingPage from '../pages/02_LandingPage.js';
import PODetailsPage from '../pages/03_PODetailsPage.js';
//Login page methods
async function navigateToLogin(page) {
  await page.goto(process.env.TEST_URL || 'https://coi.test.burnsmcd.app/');
}

async function loginWithValidCredentials(page) {
  console.log('Loaded USERNAME:', process.env.USERNAME);
  await page.getByPlaceholder('Email, phone, or Skype').fill(process.env.COI_USERNAME);
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByPlaceholder('Password').fill(process.env.COI_PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByLabel("Don't show this again").check();
  await page.getByRole('button', { name: 'Yes' }).click();

  await page.waitForTimeout(10000);
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await page.getByRole('button', { name: 'Login' }).click();
}
//Login with invalid username
async function loginWithInvalidUsername(page) {
  await test.step('Fill in username and click Next', async () => {
    console.log('Loaded USERNAME:', process.env.USERNAME);
    await page.getByPlaceholder('Email, phone, or Skype').fill(process.env.COI_INVALID_USERNAME);
    await page.getByRole('button', { name: 'Next' }).click();
  });

  await expect(
    page.getByText(
      'This username may be incorrect. Make sure you typed it correctly. Otherwise, contact your admin.'
    )
  ).toBeVisible();
}

//Verify with invalid password
async function loginWithInvalidPassword(page) {
  await test.step('Fill in username and click Next', async () => {
    console.log('Loaded USERNAME:', process.env.USERNAME);
    await page.getByPlaceholder('Email, phone, or Skype').fill(process.env.COI_USERNAME);
    await page.getByRole('button', { name: 'Next' }).click();
  });

  await test.step('Fill in password and click Sign in', async () => {
    await page.getByPlaceholder('Password').fill(process.env.COI_INVALID_PASSWORD);
    await page.getByRole('button', { name: 'Sign in' }).click();
  });
}
//login without password
async function loginWithoutPassword(page) {
  await test.step('Fill in username and click Next', async () => {
    console.log('Loaded USERNAME:', process.env.USERNAME);
    await page.getByPlaceholder('Email, phone, or Skype').fill(process.env.COI_USERNAME);
    await page.getByRole('button', { name: 'Next' }).click();
  });

  await test.step('Click Sign in without entering password', async () => {
    await page.getByRole('button', { name: 'Sign in' }).click();
  });
}

async function verifyPostLoginUI(page) {
  await test.step('Verify post-login UI elements', async () => {
    await page.waitForTimeout(10000);
  await expect(page.getByRole('link', { name: 'Certificate of Insurance (COI)' })).toBeVisible();
  });
  await test.step('Confirm login success message', async () => {
    console.log('Login successful');
  });
}

async function verifyInvalidUsernameError(page) {
  await test.step('Verify login error message', async () => {
    await expect(
      page.getByText('This username may be incorrect. Make sure you typed it correctly. Otherwise, contact your admin.')
    ).toBeVisible();
  });
}

const ERROR_MESSAGE = "Your account or password is incorrect. If you don't remember your password, reset it now.";

async function verifyInvalidPasswordError(page) {
  await test.step('Verify error message without password', async () => {
    const errorMessage = await page.locator('text=' + ERROR_MESSAGE); 

    await expect(errorMessage).toBeVisible();
  });
}
async function verifyEmptyPasswordError(page) {
  await test.step('Verify login error message', async () => {
    await expect(
      page.getByText("Please enter your password.")
    ).toBeVisible();
  });
}

//Project landing page methods
async function verifyTopMenuBarOptionsAndPageHeader(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify top menu bar options and page header', async () => {
    await page.waitForTimeout(10000);
    await landingPage.topMenuBarAndPageHeader();
  });
}
async function verifyRecentPurchaseOrdersUI(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify Recent purchase orders UI elements', async () => {
    await page.waitForTimeout(10000);
    await landingPage.verifyRecentPurchaseOrdersCard();
  });
}
  
async function VerifyProjectsTableHeaders(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify projects table headers', async () => {
    await page.waitForTimeout(10000);
    await landingPage.verifyProjectsTableColumnHeaders()
  });
}

async function VerifySearchprojectOrdersWithProjectNumber(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify search purchase orders with project number', async () => {
    await page.waitForTimeout(10000);
    await landingPage.searchByPoNumber("247485")
  });
}

async function VerifySearchprojectOrdersWithSupplierName(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify search purchase orders with supplier name', async () => {
    await page.waitForTimeout(10000);
    await landingPage.searchBySupplierName("cmr")
  });
}
async function VerifySearchprojectOrdersResultsTableHeaders(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify search results projects table headers', async () => {
    await page.waitForTimeout(10000);
    await landingPage.ProjectsOrdersSearchResultsTableHeaders()
  });
}
async function openRecentPurchaseOrders(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Click on Recent Purchase Orders to open it', async () => {
    // Wait for the Recent Purchase Orders element to be visible before clicking
    await landingPage.recentPurchaseOrdersBadge.waitFor({ state: 'visible', timeout: 20000 });
    await landingPage.openRecentPurchaseOrdersInHomepage();
  });
} 
async function openProjectFromSearchResult(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Click on project from search results to open it', async () => {
    await page.waitForTimeout(50000);
    await landingPage.openProjectFromSearchResultInHomepage();
  });
} 
async function navigateToHomepage(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Navigate to homepage', async () => {
    await page.waitForTimeout(10000);
    await landingPage.navigateToCOI();
  });
}

async function verifyPaginationForProjectsTable(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify pagination for projects table', async () => {
    await page.waitForTimeout(10000);
    await landingPage.verifyPagination();
  });
}

async function verifySortAtoZProjectsWithProjectNumberDropdown(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify Sort A to Z projects with project number dropdown', async () => {
    await page.waitForTimeout(10000);
    await landingPage.compareProjectNumberSortAToZ();
  });
}

// PODetails page methods
async function navigateBackToPurchaseOrders(page) { 
  const poDetailsPage = new PODetailsPage(page);
  await test.step('Navigate back to purchase orders from PO details page', async () => {
    await page.waitForTimeout(10000);
    await poDetailsPage.clickBackToAllPurchaseOrders();
  });
}
async function verifyPurchaseOrderDetailsPageUI(page) {
  const poDetailsPage = new PODetailsPage(page);
  await test.step('User should be able to see COI History and Status section in PO details page', async () => {
    await page.waitForLoadState('networkidle');
    await poDetailsPage.PurchaseOrderDetailsPageUI();
  });
}




export {
  //Login page methods
  navigateToLogin,
  loginWithValidCredentials,
  verifyPostLoginUI,
  loginWithInvalidUsername,
  loginWithInvalidPassword,
  verifyInvalidUsernameError,
  verifyInvalidPasswordError, 
  loginWithoutPassword,
  verifyEmptyPasswordError,
  //Project landing page methods
  verifyTopMenuBarOptionsAndPageHeader,
  verifyRecentPurchaseOrdersUI,
  VerifyProjectsTableHeaders,
  VerifySearchprojectOrdersWithProjectNumber,
  VerifySearchprojectOrdersWithSupplierName,
  VerifySearchprojectOrdersResultsTableHeaders,
  openRecentPurchaseOrders,
  openProjectFromSearchResult,
  navigateToHomepage,
  verifyPaginationForProjectsTable,
  verifySortAtoZProjectsWithProjectNumberDropdown,

  //PODetails page methods
  verifyPurchaseOrderDetailsPageUI,
  navigateBackToPurchaseOrders
};

 




//POM

// async function navigateToLogin(page) {
//   const loginPage = new LoginPage(page);
//   await loginPage.goto();
// }

// async function loginWithValidCredentials(page) {
//   const loginPage = new LoginPage(page);
//   await loginPage.goto();
//   await loginPage.login(process.env.USERNAME, process.env.PASSWORD);
// }

// async function verifyPostLoginUI(page) {
//   await page.getByText('Certificate of Insurance (COI)').isVisible();
//   console.log('Login successful');
// }

