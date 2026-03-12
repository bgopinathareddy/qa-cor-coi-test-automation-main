import { test, expect } from '@playwright/test';

export default class ProjectLandingPage {
  constructor(page) {
    this.page = page;

    // Page heading and badges
    this.pageHeading = page.locator("//h4[contains(text(),'Purchase Orders')]")
    this.recentPurchaseOrdersBadge = page.locator("//h5[contains(text(),'Purchase Orders')]")

    // Navigation and links
    this.coiLink = page.locator("//a[normalize-space()='Certificate of Insurance (COI)']");
    this.ViewCompanyCOIComplianceReportLink = page.getByRole('link', { name: 'View Company COI Compliance Report' });
    this.ReportBugsSuggestChangesLink = page.locator("//a[normalize-space()='Report Bugs & Suggest Changes']")
    this.backToAllLink = page.locator("//span[contains(text(), 'Back to all Purchase Orders')]");

    // User profile elements
    this.userNameButton = page.getByRole('button', { name: 'BMI Service Account' }); // Update with actual user name
    this.userAvatar = page.getByRole('img').nth(1);
    // Dark mode toggle
    this.darkModeToggle = page.getByTitle('Toggle Theme Switch')

    // Search inputs
    this.searchPoNumberInput = page.getByPlaceholder('Search PO Number');
    this.searchSupplierNameInput = page.getByPlaceholder('Search Supplier Name');
     
    //recent purchase orders table
    this.recentPurchaseOrdermenu = page.locator("//p[text()='PO Number']/ancestor::a//p[text()='Open']")

    // Table headers
    this.projectNumberHeader = page.locator("//span[contains(text(), 'Project Number')]");
    this.departmentHeader = page.locator("//span[contains(text(), 'Department')]");
    this.companyHeader = page.locator("//span[contains(text(), 'Company')]");
    this.locationHeader = page.locator("//span[contains(text(), 'Location')]");
    this.globalPracticeHeader = page.locator("//span[contains(text(), 'Global Practice')]");

    // Table data (example values - these may vary)
    this.projectNumberCell = page.getByRole('cell', { name: '112818' });
    this.departmentCell = page.getByRole('cell', { name: 'Architecture' });
    this.companyCell = page.getByRole('cell', { name: 'BMC' });
    this.locationCell = page.getByRole('cell', { name: 'KCM' });
    this.globalPracticeCell = page.getByRole('cell', { name: 'GFS' });

    // Action buttons
    this.selectButton = page.getByRole('row', { name: '112818 Architecture BMC KCM GFS Select' }).getByRole('button');
    this.projectsButton = page.getByRole('button', { name: 'Projects' });
    this.purchaseOrdersButton = page.getByRole('button', { name: 'Purchase Orders' });

    // Purchase Order links
    this.firstOpenLink = page.getByRole('link', { name: /Open$/ });
    this.specificPoLink = page.getByRole('link', { name: 'Ready For Review PO Number 170600 Project Number: 112818 Supplier: LOCKTON Open' });

    // Purchase Order Details page elements
    this.poDetailsSteps = page.getByText('1 PO Details 2 Upload documents & select contacts 3 Review AI Results');
    this.poDetailsStep1 = page.getByText('1 PO Details');
    this.poDetailsStep2 = page.getByText('2 Upload documents & select');
    this.poDetailsStep3 = page.getByText('3 Review AI Results');
    this.poDetailsHeading = page.getByRole('heading', { name: 'Details for 170600 (LOCKTON)' });
    this.uploadCertificateButton = page.getByRole('button', { name: /Upload new certificate/i });
    this.coiHistoryHeading = page.getByRole('heading', { name: 'COI History and Status' });

    // Table headers in PO details
    this.lastModifiedCell = page.getByRole('cell', { name: 'Last Modified' });
    this.createdCell = page.getByRole('cell', { name: 'Created' });
    this.statusCell = page.getByRole('cell', { name: 'Status' });
    this.actionCell = page.getByRole('cell', { name: 'Action' });

    // Breadcrumbs
    this.breadcrumbs = page.locator('.breadcrumbs');
    this.purchaseOrdersBreadcrumb = page.getByRole('listitem').filter({ hasText: 'Purchase Orders' });

    // Pagination
    this.rowsPerPageText = page.getByText('Rows per page:');
    this.rowsPerPageInput = page.getByRole('spinbutton', { name: 'Rows per page:' });
    this.pageIndicator = page.getByText('Page 1 of');

    // Search buttons
    this.searchPoNumberButton = page.getByRole('button', { name: 'Search PO Number' });
    this.searchSupplierNameButton = page.getByRole('button', { name: 'Search Supplier Name' });

    // Points of contact section
    this.assignContactsText = page.getByText('Assign Points of Contact Update or assign additional contacts. All assignees');

    //search results Purchase orders table column headers 
    this.srtPONumberHeader = page.locator("//span[contains(text(), 'PO Number')]");
    this.srtProjectNumberHeader = page.locator("//span[contains(text(), 'Project Number')]");
    this.srtSupplierNameHeader = page.locator("//span[contains(text(), 'Supplier Name')]");
    this.srtContractTypeHeader = page.locator("//span[contains(text(), 'Contract Type')]");
    this.srtProjectManagerHeader = page.locator("//span[contains(text(), 'Project Manager')]");
    this.srtPOStatusHeader = page.locator("//span[contains(text(), 'PO Status')]");
    this.srtCOIExpirationDateHeader = page.locator("//span[contains(text(), 'COI Expiration Date')]");
    this.srtLastCOICheckDateHeader = page.locator("//span[contains(text(), 'Last COI check')]");
    this.srtOpenButton = page.getByRole('button', { name: /Open/i }).nth(0);
    this.srtOpenButtonText = page.getByText('Open', { exact: true });
    
    //search results Purchase orders table column headers dropdown buttons
  this.PONumberDropdownButton = page.getByRole('button', { name: 'Open PO Number filter menu' });
  this.ProjectNumberDropdownButton = page.getByRole('button', { name: 'Open Project Number filter' });
  this.SupplierNameDropdownButton = page.getByRole('button', { name: 'Open Supplier Name filter menu' });
  this.ContractTypeDropdownButton = page.getByRole('button', { name: 'Open Contract Type filter menu' });
  this.ProjectManagerDropdownButton = page.getByRole('button', { name: 'Open Project Manager filter' });
  this.POStatusDropdownButton = page.getByRole('button', { name: 'Open PO Status filter menu' });
  this.COIExpirationDropdownButton = page.getByRole('button', { name: 'Open COI Expiration filter' });
  this.COIStatusDropdownButton = page.getByRole('button', { name: 'Open COI Status filter menu' });
  this.OpenDropdownButton = page.getByRole('button', { name: 'Open', exact: true });
  this.BackToAllPurchaseOrdersLink = page.getByRole('link', { name: 'Back to all Purchase Orders' });
  this.LastCOICheckDropdownButton = page.getByRole('button', { name: 'Open Last COI check filter' });

//Poject number dropdown window
this.ProjectdropdownWindow = page.locator("//form[@id='projectNumber']");

// Project Number dropdown elements (scoped)
this.projectNumberDropdownForm = page.locator("//form[@id='projectNumber']");
this.projectNumberSearchField = page.getByPlaceholder('Search');
this.projectNumberSortAToZ = page.getByRole('button', { name: 'Sort A to Z' });
this.projectNumberSortZToA = page.getByRole('button', { name: 'Sort Z to A' });
this.projectNumberSelectAll = page.getByRole('checkbox', { name: 'Select All' });
this.projectNumberCheckboxes = page.getByRole('checkbox'); // For all project number checkboxes
this.projectNumberResetFilters = page.getByRole('button', { name: 'Reset filters' });
this.projectNumberApplyButton = page.getByRole('button', { name: 'Apply' });

  }



  // Navigation methods
  async navigateToCOI() {
    await test.step('Navigate to Certificate of Insurance (COI)', async () => {
      await this.coiLink.click();
    });
  }

  async clickBackToAllPurchaseOrders() {
    await test.step('Click on Recent Purchase Orders heading', async () => {
      await this.backToAllLink.click();
    });
  }

  async clickProjectsButton() {
    await test.step('Click Projects button', async () => {
      await this.projectsButton.click();
    });
  }

  // User profile methods
  async openUserProfile() {
    await test.step('Open user profile menu', async () => {
      await expect(this.userButton).toBeVisible();
      await this.userButton.click();
    });
  }

  async closeUserProfileOverlay() {
    await test.step('Close user profile overlay', async () => {
      await this.page.locator('body').press('Escape');
    });
  }

  //need to check

  async verifySelectButton() {
    await test.step('Verify Select action button is visible', async () => {
      await expect(this.selectButton).toBeVisible();
    });
  }

  async verifyPagination() {
    await test.step('Verify pagination elements', async () => {
      await expect(this.rowsPerPageText).toBeVisible();
      await expect(this.rowsPerPageInput).toHaveValue('20');
      await expect(this.pageIndicator).toBeVisible();
    });
  }

  // Purchase Order interaction methods
  async openRecentPurchaseOrder() {
    await test.step('Open a Recent Purchase Order', async () => {
      await expect(this.firstOpenLink.first()).toBeVisible();
      await this.firstOpenLink.first().click();
    });
  }

  async openSpecificPurchaseOrder() {
    await test.step('Open specific Purchase Order', async () => {
      await expect(this.specificPoLink).toBeVisible();
      await this.specificPoLink.click();
    });
  }

  // Purchase Order Details page methods
  async PurchaseOrderDetailsPageUI() {
    await test.step('Validate Purchase Order Details page', async () => {
      await expect(this.backToAllLink).toBeVisible();
      await expect(this.poDetailsSteps).toBeVisible();
      await expect(this.poDetailsStep1).toBeVisible();
      await expect(this.poDetailsStep2).toBeVisible();
      await expect(this.poDetailsStep3).toBeVisible();
      await expect(this.uploadCertificateButton).toBeVisible();
      await expect(this.coiHistoryHeading).toBeVisible();
      await expect(this.lastModifiedCell).toBeVisible();
      await expect(this.createdCell).toBeVisible();
      await expect(this.statusCell).toBeVisible();
      await expect(this.actionCell).toBeVisible();
    });
  }

  async clickPoDetailsHeading() {
    await test.step('Click PO Details heading', async () => {
      await this.poDetailsHeading.click();
    });
  }

  async clickAssignContacts() {
    await test.step('Click Assign Points of Contact section', async () => {
      await this.assignContactsText.click();
    });
  }



// Verification methods
async topMenuBarAndPageHeader() {
    await test.step('Verify Recent Purchase Orders page elements', async () => {
      await expect(this.coiLink).toBeVisible();
      await expect(this.userNameButton).toBeVisible();
      await expect(this.userAvatar).toBeVisible();
      await expect(this.ViewCompanyCOIComplianceReportLink).toBeVisible();
      await expect(this.ReportBugsSuggestChangesLink).toBeVisible();
      await expect(this.pageHeading).toBeVisible();
      await expect(this.darkModeToggle).toBeVisible();
    });
  }

// ...existing code...
async verifyRecentPurchaseOrdersCard() {
    await test.step('Verify Recent Purchase Orders card UI', async () => {
      await expect(this.recentPurchaseOrdersBadge).toBeVisible();
      await expect(this.recentPurchaseOrdermenu.first()).toBeVisible();
    });
  }
      //   - paragraph:
      //   - text: "Project Number:"
      //   - strong: /\\d+/
      // `);
      // await expect(this.page.locator('body')).toMatchAriaSnapshot(`
      //   - paragraph:
      //   - text: "Supplier:"
      //   - strong: LOCKTON
      // `);
      // await expect(this.page.locator('body')).toMatchAriaSnapshot(`- paragraph: Open`);
    

async verifyProjectsTableColumnHeaders() {
    await test.step('Verify projects table column headers', async () => {
      //await expect(this.searchPoNumberButton).toBeVisible();
      await expect(this.projectNumberHeader).toBeVisible();
      //await expect(this.searchSupplierNameButton).toBeVisible();
      await expect(this.departmentHeader).toBeVisible();
      await expect(this.companyHeader).toBeVisible();
      await expect(this.locationHeader).toBeVisible();
      await expect(this.globalPracticeHeader).toBeVisible();
    });
  }
  
  async searchByPoNumber(poNumber) {
    await test.step('Search by PO Number', async () => {
      //await expect(this.searchPoNumberInput).toBeVisible();
      await this.searchPoNumberInput.fill(poNumber);
      await this.searchPoNumberInput.press('Enter');
    });
  }
  async searchBySupplierName(supplierName) {
    await test.step('Search by Supplier Name', async () => {
      //await expect(this.searchSupplierNameInput).toBeVisible();
      await this.searchSupplierNameInput.fill(supplierName);
      await this.searchSupplierNameInput.press('Enter');
    });
  }
  async ProjectsOrdersSearchResultsTableHeaders() {
    await test.step('Verify search results table header for Projects', async () => {
      await expect(this.srtPONumberHeader).toBeVisible();
      await expect(this.srtProjectNumberHeader).toBeVisible();
      await expect(this.srtSupplierNameHeader).toBeVisible();
      await expect(this.srtContractTypeHeader).toBeVisible();
      await expect(this.srtProjectManagerHeader).toBeVisible();
      await expect(this.srtPOStatusHeader).toBeVisible();
      await expect(this.srtCOIExpirationDateHeader).toBeVisible();
      await expect(this.srtLastCOICheckDateHeader).toBeVisible();
      await expect(this.srtOpenButtonText).toBeVisible();
    });
  }

async paginationUI() {
  await test.step('Verify pagination elements', async () => { 
    await expect(this.rowsPerPageText).toBeVisible();
    await expect(this.rowsPerPageDropdown).toBeVisible();
    await expect(this.pageInfo).toBeVisible();
});
}
// async verifyRecentPurchaseOrdersCard() {
//     await test.step('Verify Recent Purchase Orders card UI', async () => {
//       await expect(this.cardHeading).toBeVisible();
//       await expect(this.readyBadge).toBeVisible();

//       // Keep snapshots minimal and resilient
//       await expect(this.page.locator('body')).toMatchAriaSnapshot(`- text: Ready For Review`);
//       await expect(this.page.locator('body')).toMatchAriaSnapshot(`- paragraph: PO Number`);
//       await expect(this.page.locator('body')).toMatchAriaSnapshot(`- paragraph: /\\d+/`);
//       await expect(this.page.locator('body')).toMatchAriaSnapshot(`
//         - paragraph:
//         - text: "Project Number:"
//         - strong: /\\d+/
//       `);
//       await expect(this.page.locator('body')).toMatchAriaSnapshot(`
//         - paragraph:
//         - text: "Supplier:"
//         - strong: LOCKTON
//       `);
//       await expect(this.page.locator('body')).toMatchAriaSnapshot(`- paragraph: Open`);
//     });
//   }
async openRecentPurchaseOrdersInHomepage() {
    await test.step('Open a Recent Purchase Order', async () => {
      // // Prefer a targeted locator. Example patterns:
      // //1) If each PO row has a container test id:
      // await this.page.getByTestId('po-row').first().getByRole('link', { name: 'Open' }).click();
      // //
      // // 2) If the entire row is the link with a long accessible name, match by key terms:
      await this.page.getByRole('link', { name: /Ready For Review .* Open$/ }).first().click();

      // // Simple fallback (least stable): click the first "Open" link.
      // await expect(this.firstOpenLink.first()).toBeVisible();
      // await this.firstOpenLink.first().click();
      
      // const firstCarouselElement = this.page.locator("//div[@class='carousel space-x-3']").first();
      // await expect(firstCarouselElement).toBeVisible();
      // await firstCarouselElement.click();
    });
  }
async openProjectFromSearchResultInHomepage() {
    await test.step('open project from search results', async () => {
         await this.ProjectsOrdersSearchResultsTableHeaders()
         await this.srtOpenButton.first().click();
    });
  }
async projectNumberDropdown() {
    await test.step('Click Project Number dropdown button', async () => {
      await this.ProjectNumberDropdownButton.click();
    });
}
async supplierNameDropdown() {
    await test.step('Click Supplier Name dropdown button', async () => {
      await this.SupplierNameDropdownButton.click();
    });
}
async contractTypeDropdown() {
    await test.step('Click Contract Type dropdown button', async () => {
      await this.ContractTypeDropdownButton.click();
    });
  }
async projectManagerDropdown() {
    await test.step('Click Project Manager dropdown button', async () => {
      await this.ProjectManagerDropdownButton.click();
    });
  }
async poStatusDropdown() {
    await test.step('Click PO Status dropdown button', async () => {
      await this.POStatusDropdownButton.click();
    });
  }
async coiExpirationDropdown() {
    await test.step('Click COI Expiration dropdown button', async () => {
      await this.COIExpirationDropdownButton.click();
    });
  }
async coiStatusDropdown() {
    await test.step('Click COI Status dropdown button', async () => {
      await this.COIStatusDropdownButton.click();
    }); 
  }
  async handleProjectNumberDropdown() {
    await test.step('Handle Project Number dropdown', async () => {
      await this.ProjectdropdownWindow.waitFor({ state: 'visible' });
      // Add interactions with the dropdown here, e.g. selecting an option
      // Example: await this.ProjectdropdownWindow.getByRole('option', { name: 'Option Name' }).click();
    });
  }
  
    // Compare project number values before and after Sort A to Z
    async compareProjectNumberSortAToZ() {
      await test.step('Compare Project Number values before and after Sort A to Z', async () => {
        // Get all project number values before sorting
        const beforeValues = await this.projectNumberDropdownForm.locator("input[type='checkbox']").evaluateAll(inputs => inputs.map(input => input.nextSibling?.textContent?.trim() || ''));
        // Click Sort A to Z
        await this.projectNumberSortAToZ.click();
        // Get all project number values after sorting
        const afterValues = await this.projectNumberDropdownForm.locator("input[type='checkbox']").evaluateAll(inputs => inputs.map(input => input.nextSibling?.textContent?.trim() || ''));
        // Log or return the values for comparison
        console.log('Before Sort A to Z:', beforeValues);
        console.log('After Sort A to Z:', afterValues);
        // Optionally, return the values
        return { beforeValues, afterValues };
      });
    }
}
