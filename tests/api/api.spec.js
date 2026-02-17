// NOTE: This is a mock API example. This test will mock the API call to /api/v1/fruits and return a list of fruits.

const { test, expect, request } = require('@playwright/test');

test('[smoke] GET API status check', async () => {
  const apiContext = await request.newContext();
  const response = await apiContext.get('https://andi.burnsmcd.ai/');
  expect(response.status()).toBe(200);
});

test('[smoke] gets the json from api and adds a new fruit', async ({ page }) => {
    await page.route('*/**/api/v1/fruits', async route => {
      const response = await route.fetch();
      const json = await response.json();
      json.push({ name: 'Loquat', id: 100 });
      await route.fulfill({ response, json });
    });
    await page.goto('https://demo.playwright.dev/api-mocking');
    await expect(page.getByText('Loquat', { exact: true })).toBeVisible();
  });