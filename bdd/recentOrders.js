const { test, expect } = require('@playwright/test');
require('dotenv').config();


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
  verifyProjects // Added the missing function
};
