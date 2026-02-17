const { test, expect } = require('@playwright/test');
require('dotenv').config();

async function navigateToLogin(page) {
  await test.step('Navigate to COI login page', async () => {
    await page.goto(process.env.COI_Test_URL || 'https://coi.test.burnsmcd.app/');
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

  // await test.step('Fill in password and click Sign in', async () => {
  //   await page.getByPlaceholder('Password').fill(process.env.COI_PASSWORD);
  //   await page.getByRole('button', { name: 'Sign in' }).click();
  // });

  // await test.step('Handle "Don’t show this again" and click Yes', async () => {
  //   await page.getByLabel("Don't show this again").check();
  //   await page.getByRole('button', { name: 'Yes' }).click();
  // });

  // await test.step('Wait for dashboard to load and click Login', async () => {
  //   await page.waitForTimeout(10000);
  //   await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  //   await page.getByRole('button', { name: 'Login' }).click();
  // });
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
  // await expect(
  //   page.getByText(
  //     'This username may be incorrect. Make sure you typed it correctly. Otherwise, contact your admin.'
  //   )
  // ).toBeVisible();

  // await test.step('Handle "Don’t show this again" and click Yes', async () => {
  //   await page.getByLabel("Don't show this again").check();
  //   await page.getByRole('button', { name: 'Yes' }).click();
  // });

  // await test.step('Wait for dashboard to load and click Login', async () => {
  //   await page.waitForTimeout(10000);
  //   await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  //   await page.getByRole('button', { name: 'Login' }).click();
  // });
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

async function verifyInvalidPasswordError(page) {
  await test.step('Verify login error message', async () => {
    await expect(
      page.getByText("Your account or password is incorrect. If you don't remember your password, reset it now.")
    ).toBeVisible();
  });
}

async function verifyProjectsLandingPage(page) {
  await test.step('Verify top menu options', async () => {
    await page.getByRole('link', { name: 'Certificate of Insurance (COI)' }).click();
    await page.getByRole('heading', { name: 'Recent Purchase Orders' }).click();
    await expect(page.getByRole('button', { name: 'Leena Kate' })).toBeVisible();
    await page.getByRole('button', { name: 'Leena Kate'}).click();
    await expect(page.getByRole('img').nth(1)).toBeVisible();
  });

  await test.step('Press Escape to close overlay', async () => {
    await page.locator('body').press('Escape');
  });

  await test.step('Verify Recent Purchase Orders', async () => {
    await expect(page.getByRole('heading', { name: 'Recent Purchase Orders' })).toBeVisible();
    await expect(page.getByText('Recent Purchase Orders Ready')).toBeVisible();
   });

  await test.step('Verify breadcrumbs and search inputs are visible', async () => {
    await expect(page.locator('.breadcrumbs')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Projects' })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Purchase Orders' })).toBeVisible();
    await expect(page.getByPlaceholder('Search PO Number')).toBeVisible();
    await expect(page.getByPlaceholder('Search Supplier Name')).toBeVisible();
  });

  await test.step('Verify "Projects" button is visible', async () => {
    await expect(page.getByRole('button', { name: 'Projects' })).toBeVisible();
    await page.getByRole('button', { name: 'Projects' }).click();
  });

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
  verifyProjectsLandingPage,
  verifyProjects,
  loginWithInvalidUsername,
  loginWithInvalidPassword,
  verifyInvalidUsernameError,
  verifyInvalidPasswordError 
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