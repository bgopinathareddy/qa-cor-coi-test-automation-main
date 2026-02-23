const { test, expect } = require('@playwright/test');
require('dotenv').config();
import LoginPage from '../pages/01_LoginPage';
import ProjectLandingPage from '../pages/02_ProjectLandingPage';

async function navigateToLogin(page) {
  await test.step('Navigate to COI login page', async () => {
    await page.goto(process.env.Test_URL || 'https://coi.test.burnsmcd.app/');
  });
}

async function loginWithValidCredentials(page) {
  await test.step('Fill in username and click Next', async () => {
    console.log('Loaded USERNAME:', process.env.USERNAME);
    await page.getByPlaceholder('Email, phone, or Skype').fill(process.env.COI_USERNAME);
    await page.getByRole('button', { name: 'Next' }).click();
  });

  await test.step('Fill in password and click Sign in', async () => {
    await page.getByPlaceholder('Password').fill(process.env.COI_PASSWORD);
    await page.getByRole('button', { name: 'Sign in' }).click();
  });

  await test.step('Handle "Don’t show this again" and click Yes', async () => {
    await page.getByLabel("Don't show this again").check();
    await page.getByRole('button', { name: 'Yes' }).click();
  });

  await test.step('Wait for dashboard to load and click Login', async () => {
    await page.waitForTimeout(10000);
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await page.getByRole('button', { name: 'Login' }).click();
  });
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


async function verifyProjectsLandingPageUI(page) {
  const landingPage = new ProjectLandingPage(page);
  await test.step('Verify top menu options and page header', async () => {
    //top menu options
    await page.waitForLoadState('load');
    await expect(landingPage.coiLink).toBeVisible();
    await expect(landingPage.userNameButton).toBeVisible();
    await expect(landingPage.ViewCompanyCOIComplianceReportLink).toBeVisible();
    await expect(landingPage.ReportBugsSuggestChangesLink).toBeVisible();
    await expect(landingPage.userAvatar).toBeVisible();
    await expect(landingPage.pageHeading).toBeVisible();
  });
  
    //page heading and badges
    //await expect(landingPage.recentPurchaseOrdersBadge).toBeVisible();
  //Projects table headers and search inputs
  async function verifyProjectsTableHeaders(page) {
    await test.step('Verify projects table headers are visible', async () => {
    const landingPage = new ProjectLandingPage(page);
    await expect(landingPage.recentPurchaseOrdersBadge).toBeVisible();
    await expect(landingPage.projectsButton).toBeVisible();
    await expect(landingPage.purchaseOrdersBreadcrumb).toBeVisible();
    await expect(landingPage.projectNumberHeader).toBeVisible();
    await expect(landingPage.departmentHeader).toBeVisible();
    await expect(landingPage.companyHeader).toBeVisible();
    await expect(landingPage.locationHeader).toBeVisible();
    await expect(landingPage.globalPracticeHeader).toBeVisible();
    await expect(landingPage.searchPoNumberInput).toBeVisible();
    await expect(landingPage.searchSupplierNameInput).toBeVisible();
    //pagination
    await expect(landingPage.rowsPerPageText).toBeVisible();
    await expect(landingPage.rowsPerPageDropdown).toBeVisible();
    await expect(landingPage.pageInfo).toBeVisible();
  });
  
}

  // await test.step('Verify Recent Purchase Orders', async () => {
  //   await expect(page.getByRole('heading', { name: 'Recent Purchase Orders' })).toBeVisible();
  //   //await expect(page.getByText('Recent Purchase Orders Ready')).toBeVisible();
  //  });

  // await test.step('Verify breadcrumbs and search inputs are visible', async () => {
  //   await expect(page.locator('.breadcrumbs')).toBeVisible();
  //   await expect(page.getByRole('button', { name: 'Projects' })).toBeVisible();
  //   await expect(page.getByRole('listitem').filter({ hasText: 'Purchase Orders' })).toBeVisible();
  
  // });

  // await test.step('Verify "Projects" button is visible', async () => {
  //   await expect(page.getByRole('button', { name: 'Projects' })).toBeVisible();
  //   await page.getByRole('button', { name: 'Projects' }).click();
  // });

  // 

  // await test.step('Verify project cell values', async () => {
  //   await expect(page.getByRole('cell', { name: '112818' })).toBeVisible();
  //   await expect(page.getByRole('cell', { name: 'Architecture' }).first()).toBeVisible();
  //   await expect(page.getByRole('cell', { name: 'BMC' }).first()).toBeVisible();
  //   await expect(page.getByRole('cell', { name: 'KCM' }).first()).toBeVisible();
  //   await expect(page.getByRole('cell', { name: 'GFS' }).first()).toBeVisible();
  // });

  // await test.step('Verify "Select" action button is visible', async () => {
  //   await expect(page.getByRole('row', { name: '112818 Architecture BMC KCM GFS Select' }).getByRole('button')).toBeVisible();
  // });

  // await test.step('Verify Pagination on Project Landing page', async () => {
  //   await page.pause();
  //   await expect(page.getByText('Rows per page:')).toBeVisible();
  //   await expect(page.getByRole('spinbutton', { name: 'Rows per page:' })).toHaveValue('20');
  //   await expect(page.getByText('Page 1 of')).toBeVisible();
  //   await expect(page.getByText('Rows per page: Page 1 of')).toBeVisible();
  //  });

//}

 async function verifyProjects(page) {
    await test.step('Verify key project column headers', async () => {
    await expect(page.getByRole('button', { name: 'Search PO Number' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Search Supplier Name' })).toBeVisible();
    await expect(page.getByText('Project Number', { exact: true })).toBeVisible();
    await expect(page.getByText('Department')).toBeVisible();
    await expect(page.getByText('Company')).toBeVisible();
    await expect(page.getByText('Location')).toBeVisible();
    await expect(page.getByText('Global Practice')).toBeVisible();
  });

  await test.step('Verify project cell values', async () => {
    await expect(page.getByRole('cell', { name: '112818' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Architecture' }).first()).toBeVisible();
    await expect(page.getByRole('cell', { name: 'BMC' }).first()).toBeVisible();
    await expect(page.getByRole('cell', { name: 'KCM' }).first()).toBeVisible();
    await expect(page.getByRole('cell', { name: 'GFS' }).first()).toBeVisible();
  });

  await test.step('Verify "Select" action button is visible', async () => {
    await expect(page.getByRole('row', { name: '112818 Architecture BMC KCM GFS Select' }).getByRole('button')).toBeVisible();
  });

  await test.step('Verify Pagination on Project Landing page', async () => {
    await page.pause();
    await expect(page.getByText('Rows per page:')).toBeVisible();
    await expect(page.getByRole('spinbutton', { name: 'Rows per page:' })).toHaveValue('20');
    await expect(page.getByText('Page 1 of')).toBeVisible();
    await expect(page.getByText('Rows per page: Page 1 of')).toBeVisible();
   });
}

module.exports = {
  navigateToLogin,
  loginWithValidCredentials,
  verifyPostLoginUI,
  verifyProjectsLandingPageUI,
  verifyProjects,
  loginWithInvalidUsername,
  loginWithInvalidPassword,
  verifyInvalidUsernameError,
  verifyInvalidPasswordError, 
  loginWithoutPassword,
  verifyEmptyPasswordError,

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