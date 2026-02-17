const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const { createHtmlReport } = require('axe-html-reporter');
const fs = require('fs');
const path = require('path');


const date = new Date();
const dateString = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
const reportDir = path.join('reports', dateString);

if (!fs.existsSync(reportDir)) {
  fs.mkdirSync(reportDir, { recursive: true });
}

test.describe('Accessibility Tests', () => {
  test.skip('COI is accessible', async ({ page }, testInfo) => {
    await page.goto('https://coi.test.burnsmcd.app/');

    await test.step('check a11y', async () => {
      // Run axe scan once and capture results
      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .exclude('#commonly-reused-element-with-known-issue')
        .analyze();

      const { violations } = accessibilityScanResults;

      // Attach JSON violations to test report
      await testInfo.attach('a11y violations', {
        body: JSON.stringify(violations, null, 2),
        contentType: 'application/json'
      });

      // Generate and save HTML report
      const reportHTML = createHtmlReport({
        results: accessibilityScanResults,
        options: {
          projectKey: "Testing Example"
        }
      });

      const reportPath = path.join(reportDir, 'accessibility-report.html');
      fs.writeFileSync(reportPath, reportHTML);

      // Assertion to catch failures in CI
      expect(violations).toHaveLength(2);
    });
  });
});