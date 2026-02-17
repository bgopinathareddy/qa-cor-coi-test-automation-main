// The first time you execute this test you will receive the following error because there is no reference image to compare with the current screenshot:
// Error: A snapshot doesn't exist at example.spec.ts-snapshots/example-test-1-chromium-darwin.png, writing actual.
// To update your reference images run the following command: npx playwright test --update-snapshots

const { test, expect } = require('@playwright/test');

test.skip('visual test example', async ({ page }, testInfo) => {

    await page.goto('https://saucedemo.com');
    //Note: This is a brittle test because it is taking a screenshot of the entire page.
    await page.waitForTimeout(1500);
    await expect(page).toHaveScreenshot();
});

test.skip('selector visual test', async ({ page, context }, testInfo) => {

    await page.goto('https://weather.com/', { timeout: 180000 });
    await page.waitForTimeout(8000);

    const section = await page.locator('#WxuSavedLocations-header-9aea3e61-fbf8-4da4-9e07-f96abf18cdf1');

    await expect(section).toBeVisible();
    await expect(section).toHaveScreenshot();
//      {(
//       maxDiffPixels: 200,      // allow up to 200 pixel differences
//       threshold: 0.02          // or 2% image difference
// });
});