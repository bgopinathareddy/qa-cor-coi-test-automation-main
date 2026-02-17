const { test } = require('@playwright/test');
const { loginWithValidCredentials } = require('../bdd/authSteps');

test.beforeEach(async ({ page }) => {
  console.log('➡️ Before each test - Starting fresh login');
  await loginWithValidCredentials(page);
});

test.afterEach(async () => {
  console.log('✔️ After each test - Teardown complete.');
});
