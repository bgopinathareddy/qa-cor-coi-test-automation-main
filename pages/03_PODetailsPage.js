import { test, expect } from '@playwright/test';

export class PODetailsPage {
  constructor(page) {
    this.page = page;

    // Prefer stable locators (data-testid). Fallbacks shown below:
    this.cardHeading = page.getByRole('heading', { name: 'Recent Purchase Orders' });
    this.readyBadge = page.getByText('Recent Purchase Orders Ready');

    // Navigation and links
    this.coiLink = page.locator("//a[normalize-space()='Certificate of Insurance (COI)']");
    this.ViewCompanyCOIComplianceReportLink = page.getByRole('link', { name: 'View Company COI Compliance Report' });
    this.ReportBugsSuggestChangesLink = page.locator("//a[normalize-space()='Report Bugs & Suggest Changes']")
    this.backToAllLink = page.getByRole('link', { name: 'Back to all Purchase Orders' });

    // User profile elements
    this.userNameButton = page.getByRole('button', { name: 'BMI Service Account' }); // Update with actual user name
    this.userAvatar = page.getByRole('img').nth(1);
    // Dark mode toggle
    this.darkModeToggle = page.getByTitle('Toggle Theme Switch')

    // Example row/link for the first PO card:
    this.firstOpenLink = page.getByRole('link', { name: /Open$/ }); // or a data-testid
    this.backToAll = page.getByRole('link', { name: 'Back to all Purchase Orders' });
  }

  async verifyRecentPurchaseOrdersCard() {
    await test.step('Verify Recent Purchase Orders card UI', async () => {
      await expect(this.cardHeading).toBeVisible();
      await expect(this.readyBadge).toBeVisible();

      // Keep snapshots minimal and resilient
      await expect(this.page.locator('body')).toMatchAriaSnapshot(`- text: Ready For Review`);
      await expect(this.page.locator('body')).toMatchAriaSnapshot(`- paragraph: PO Number`);
      await expect(this.page.locator('body')).toMatchAriaSnapshot(`- paragraph: /\\d+/`);
      await expect(this.page.locator('body')).toMatchAriaSnapshot(`
        - paragraph:
        - text: "Project Number:"
        - strong: /\\d+/
      `);
      await expect(this.page.locator('body')).toMatchAriaSnapshot(`
        - paragraph:
        - text: "Supplier:"
        - strong: LOCKTON
      `);
      await expect(this.page.locator('body')).toMatchAriaSnapshot(`- paragraph: Open`);
    });
  }

  async openRecentPurchaseOrders() {
    await test.step('Open a Recent Purchase Order', async () => {
      // Prefer a targeted locator. Example patterns:
      // 1) If each PO row has a container test id:
      // await this.page.getByTestId('po-row').first().getByRole('link', { name: 'Open' }).click();
      //
      // 2) If the entire row is the link with a long accessible name, match by key terms:
      // await this.page.getByRole('link', { name: /Ready For Review .* Open$/ }).first().click();

      // Simple fallback (least stable): click the first "Open" link.
      await expect(this.firstOpenLink.first()).toBeVisible();
      await this.firstOpenLink.first().click();
    });
  }

  async navigateToPurchaseOrderDetails() {
    await test.step('Validate Purchase Order Details page', async () => {
      await expect(this.backToAll).toBeVisible();
      await expect(this.page.getByText('1 PO Details 2 Upload documents & select contacts 3 Review AI Results')).toBeVisible();
      await expect(this.page.getByText('1 PO Details')).toBeVisible();
      await expect(this.page.getByText('2 Upload documents & select')).toBeVisible();
      await expect(this.page.getByText('3 Review AI Results')).toBeVisible();

      // Avoid brittle hard-coding of PO numbers; use regex if needed:
      // await expect(this.page.getByRole('heading', { name: /Details for \d+ \(LOCKTON\)/ })).toBeVisible();

      await expect(this.page.locator("//div//button[@class='btn btn-sm btn-secondary rounded-full']")).toBeVisible();
      await expect(this.page.getByRole('heading', { name: 'COI History and Status' })).toBeVisible();
      await expect(this.page.getByRole('cell', { name: 'Last Modified' })).toBeVisible();
      await expect(this.page.getByRole('cell', { name: 'Created' })).toBeVisible();
      await expect(this.page.getByRole('cell', { name: 'Status' })).toBeVisible();
      await expect(this.page.getByRole('cell', { name: 'Action' })).toBeVisible();
    });
  }
}







// import 'dotenv/config';
// import { test, expect } from '@playwright/test';

// export class RecentPurchaseOrders {
//     constructor(page) {
//         this.page = page;
//         this.openRecentPurchaseOrders = page.locator ('.<p class="text-secondary mt-2 text-right text-xs">Open</p>')
//     }

//     async verifyRecentPurchaseOrderscard(page) {
//         await test.step('Verify Recent Purchase Orders', async () => {
//         await expect(page.getByRole('heading', { name: 'Recent Purchase Orders' })).toBeVisible();
//         await expect(page.getByText('Recent Purchase Orders Ready')).toBeVisible();
//         await expect(page.locator('body')).toMatchAriaSnapshot(`- text: Ready For Review`);
//         await expect(page.locator('body')).toMatchAriaSnapshot(`- paragraph: PO Number`);
//         await expect(page.locator('body')).toMatchAriaSnapshot(`- paragraph: /\\d+/`);
//         await expect(page.locator('body')).toMatchAriaSnapshot(`
//             - paragraph:
//             - text: "Project Number:"
//             - strong: /\\d+/
//             `);
//         await expect(page.locator('body')).toMatchAriaSnapshot(`
//             - paragraph:
//             - text: "Supplier:"
//             - strong: LOCKTON
//             `);
//         await expect(page.locator('body')).toMatchAriaSnapshot(`- paragraph: Open`);
//    })
// }

//     async openRecentPurchaseOrders(page) {    
//         await test.step('Verify when clicked on Recent Purchase Orders to open it', async () => {
//         await expect(page.getByRole('link', { name: 'Ready For Review PO Number 170600 Project Number: 112818 Supplier: LOCKTON Open' })).toBeVisible();
//         await page.getByRole('link', { name: 'Ready For Review PO Number 170600 Project Number: 112818 Supplier: LOCKTON Open' }).click();
//     })
// }

//     async navigateToPurchaseOrderDetails(page) {
//         await test.step('User is Navigated to Purchase Order Details page', async () => {
//         await expect(page.getByRole('link', { name: 'Back to all Purchase Orders' })).toBeVisible();
//         await expect(page.getByText('1 PO Details 2 Upload documents & select contacts 3 Review AI Results')).toBeVisible();
//         await expect(page.getByText('1 PO Details')).toBeVisible();
//         await expect(page.getByText('2 Upload documents & select')).toBeVisible();
//         await expect(page.getByText('3 Review AI Results')).toBeVisible();
//         await page.getByRole('heading', { name: 'Details for 170600 (LOCKTON)' }).click();
//         await page.getByText('Assign Points of Contact Update or assign additional contacts. All assignees').click();
//         await expect(page.getByRole('button', { name: 'Upload new certificate for' })).toBeVisible();
//         await expect(page.getByRole('heading', { name: 'COI History and Status' })).toBeVisible();
//         await expect(page.getByRole('cell', { name: 'Last Modified' })).toBeVisible();
//         await expect(page.getByRole('cell', { name: 'Created' })).toBeVisible();
//         await expect(page.getByRole('cell', { name: 'Status' })).toBeVisible();
//         await expect(page.getByRole('cell', { name: 'Action' })).toBeVisible();
    
//         })
//     }
// }