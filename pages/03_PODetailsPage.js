import { test, expect } from '@playwright/test';

export class PODetailsPage {
  constructor(page) {
    this.page = page;
    
    // Top banner and navigation
		this.coiLink = page.getByRole('link', { name: 'Certificate of Insurance (COI)' });
		this.betaBadge = page.getByText('BETA', { exact: true });
		this.viewCompanyCOIComplianceReportLink = page.getByRole('link', { name: 'View Company COI Compliance Report' });
		this.reportBugsSuggestChangesLink = page.getByRole('link', { name: 'Report Bugs & Suggest Changes' });
		this.userNameButton = page.getByRole('button', { name: 'BMI Service Account' });
		this.backToAllPurchaseOrdersLink = page.getByRole('link', { name: 'Back to all Purchase Orders' });

		// Stepper and details
		this.poStepper = page.getByText('1 PO Details 2 Upload documents & select contacts 3 Review AI Results');
    this.poDetailsStep = page.getByText('1 PO Details', { exact: false });
		this.uploadDocumentsStep = page.getByText('2 Upload documents & select contacts', { exact: false });
		this.reviewAIResultsStep = page.getByText('3 Review AI Results', { exact: false });
		this.detailsHeading = page.getByRole('heading', { name: /Details for/i });

		// Assign contacts section
		this.assignPointsOfContactHeading = page.getByRole('heading', { name: 'Assign Points of Contact' });
		this.assignPointsDescription = page.getByText('Update or assign additional contacts. All assignees will be notified by email. Minimum one contact required.');
		this.addMoreContactsButton = page.getByRole('button', { name: '+ Add more contacts' });
		this.removeContactButtons = page.getByRole('button', { name: 'Remove contact' });

		// Assign contacts modal
		this.assignContactsModalHeading = page.getByRole('heading', { name: /Assign Points of Contact for/i });
		this.assignContactsModalCloseButton = page.getByRole('button', { name: 'Close modal' }).first();
		this.assignContactsModalSearchbox = page.getByRole('searchbox');

		// Certificate and history section
		this.uploadNewCertificateForReviewButton = page.getByRole('button', { name: 'Upload new certificate for review' });
		this.coiHistoryAndStatusHeading = page.getByRole('heading', { name: 'COI History and Status' });
		this.lastModifiedHeader = page.getByRole('cell', { name: 'Last Modified' });
		this.createdHeader = page.getByRole('cell', { name: 'Created' });
		this.statusHeader = page.getByRole('cell', { name: 'Status' });
		this.actionHeader = page.getByRole('cell', { name: 'Action' });
		this.viewLinks = page.getByRole('link', { name: 'View' });

		// Existing job modal (triggered on upload)
		this.existingJobNotFinalizedHeading = page.getByRole('heading', { name: 'Existing job not finalized' });
		this.activeJobButton = page.getByRole('button', { name: 'active job' });
		this.keepActiveJobButton = page.getByRole('button', { name: 'Keep Active Job' });
		this.cancelActiveJobAndUploadNewCertificateButton = page.getByRole('button', { name: 'Cancel Active Job and Upload New Certificate' });
		this.existingJobModalCloseButton = page.getByRole('button', { name: 'Close modal' }).last();

		// Footer/summary area
		this.summaryText = page.getByText('COI - - Summary', { exact: false });
    
    }

//   async verifyRecentPurchaseOrdersCard() {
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

//   async openRecentPurchaseOrders() {
//     await test.step('Open a Recent Purchase Order', async () => {
//       // Prefer a targeted locator. Example patterns:
//       // 1) If each PO row has a container test id:
//       // await this.page.getByTestId('po-row').first().getByRole('link', { name: 'Open' }).click();
//       //
//       // 2) If the entire row is the link with a long accessible name, match by key terms:
//       // await this.page.getByRole('link', { name: /Ready For Review .* Open$/ }).first().click();

//       // Simple fallback (least stable): click the first "Open" link.
//       await expect(this.firstOpenLink.first()).toBeVisible();
//       await this.firstOpenLink.first().click();
//     });
//   }

//   async navigateToPurchaseOrderDetails() {
//     await test.step('Validate Purchase Order Details page', async () => {
//       await expect(this.backToAll).toBeVisible();
//       await expect(this.page.getByText('1 PO Details 2 Upload documents & select contacts 3 Review AI Results')).toBeVisible();
//       await expect(this.page.getByText('1 PO Details')).toBeVisible();
//       await expect(this.page.getByText('2 Upload documents & select')).toBeVisible();
//       await expect(this.page.getByText('3 Review AI Results')).toBeVisible();

//       // Avoid brittle hard-coding of PO numbers; use regex if needed:
//       // await expect(this.page.getByRole('heading', { name: /Details for \d+ \(LOCKTON\)/ })).toBeVisible();

//       await expect(this.page.locator("//div//button[@class='btn btn-sm btn-secondary rounded-full']")).toBeVisible();
//       await expect(this.page.getByRole('heading', { name: 'COI History and Status' })).toBeVisible();
//       await expect(this.page.getByRole('cell', { name: 'Last Modified' })).toBeVisible();
//       await expect(this.page.getByRole('cell', { name: 'Created' })).toBeVisible();
//       await expect(this.page.getByRole('cell', { name: 'Status' })).toBeVisible();
//       await expect(this.page.getByRole('cell', { name: 'Action' })).toBeVisible();
//     });
//   }
async PurchaseOrderDetailsPageUI() {
    await test.step('Validate Purchase Order Details page', async () => {
      await expect(this.backToAllPurchaseOrdersLink).toBeVisible();
      await expect(this.poStepper).toBeVisible();
      await expect(this.poDetailsStep).toBeVisible();
      await expect(this.uploadDocumentsStep).toBeVisible();
      await expect(this.reviewAIResultsStep).toBeVisible();
      await expect(this.uploadCertificateButton).toBeVisible();
      await expect(this.coiHistoryHeading).toBeVisible();
      await expect(this.lastModifiedCell).toBeVisible();
      await expect(this.createdCell).toBeVisible();
      await expect(this.statusCell).toBeVisible();
      await expect(this.actionCell).toBeVisible();
    });
  }

async clickBackToAllPurchaseOrders() {
    await test.step('Click on Recent Purchase Orders heading', async () => {
      await this.backToAllPurchaseOrdersLink.click();
    });
  }

async navigateToAnalysisPage(analysisId = '74a18cf5-918a-476f-a5ee-2c8f67166f1b') {
		await test.step('Navigate to analysis page', async () => {
			await this.page.goto(`/analysis/${analysisId}`);
		});
	}

	async verifyTopNavigationUI() {
		await test.step('Verify top navigation elements', async () => {
			await expect(this.coiLink).toBeVisible();
			await expect(this.betaBadge).toBeVisible();
			await expect(this.viewCompanyCOIComplianceReportLink).toBeVisible();
			await expect(this.reportBugsSuggestChangesLink).toBeVisible();
			await expect(this.userNameButton).toBeVisible();
		});
	}

	async verifyStepperAndDetailsUI() {
		await test.step('Verify stepper and details section', async () => {
			await expect(this.poStepper).toBeVisible();
			await expect(this.poDetailsStep).toBeVisible();
			await expect(this.uploadDocumentsStep).toBeVisible();
			await expect(this.reviewAIResultsStep).toBeVisible();
			await expect(this.detailsHeading).toBeVisible();
		});
	}

  
	async verifyAssignPointsOfContactSection() {
		await test.step('Verify Assign Points of Contact section', async () => {
			await expect(this.assignPointsOfContactHeading).toBeVisible();
			await expect(this.assignPointsDescription).toBeVisible();
			await expect(this.addMoreContactsButton).toBeVisible();
			await expect(this.removeContactButtons.first()).toBeVisible();
		});
	}

	async openAddMoreContactsModal() {
		await test.step('Open Add more contacts modal', async () => {
			await this.addMoreContactsButton.click();
			await expect(this.assignContactsModalHeading).toBeVisible();
			await expect(this.assignContactsModalSearchbox).toBeVisible();
		});
	}

	async closeAssignContactsModal() {
		await test.step('Close Assign Points of Contact modal', async () => {
			await this.assignContactsModalCloseButton.click();
		});
	}

	async removeContactByIndex(index = 0) {
		await test.step(`Remove contact at index ${index}`, async () => {
			await expect(this.removeContactButtons.nth(index)).toBeVisible();
			await this.removeContactButtons.nth(index).click();
		});
	}

	async verifyCOIHistoryAndStatusTable() {
		await test.step('Verify COI History and Status table UI', async () => {
			await expect(this.coiHistoryAndStatusHeading).toBeVisible();
			await expect(this.lastModifiedHeader).toBeVisible();
			await expect(this.createdHeader).toBeVisible();
			await expect(this.statusHeader).toBeVisible();
			await expect(this.actionHeader).toBeVisible();
			await expect(this.viewLinks.first()).toBeVisible();
		});
	}

	async openHistoryViewByIndex(index = 0) {
		await test.step(`Open COI history View link at index ${index}`, async () => {
			await expect(this.viewLinks.nth(index)).toBeVisible();
			await this.viewLinks.nth(index).click();
		});
	}

	async clickUploadNewCertificateForReview() {
		await test.step('Click Upload new certificate for review', async () => {
			await expect(this.uploadNewCertificateForReviewButton).toBeVisible();
			await this.uploadNewCertificateForReviewButton.click();
		});
	}

	async verifyExistingJobNotFinalizedModal() {
		await test.step('Verify Existing job not finalized modal', async () => {
			await expect(this.existingJobNotFinalizedHeading).toBeVisible();
			await expect(this.activeJobButton).toBeVisible();
			await expect(this.keepActiveJobButton).toBeVisible();
			await expect(this.cancelActiveJobAndUploadNewCertificateButton).toBeVisible();
		});
	}

	async clickKeepActiveJob() {
		await test.step('Keep existing active job', async () => {
			await this.keepActiveJobButton.click();
		});
	}

	async clickCancelActiveJobAndUploadNewCertificate() {
		await test.step('Cancel active job and upload new certificate', async () => {
			await this.cancelActiveJobAndUploadNewCertificateButton.click();
		});
	}

	async closeExistingJobModal() {
		await test.step('Close Existing job modal', async () => {
			await this.existingJobModalCloseButton.click();
		});
	}

	async clickCOILogo() {
		await test.step('Click COI logo to navigate home', async () => {
			await this.coiLogoLink.click();
		});
	}

	async verifySummaryText() {
		await test.step('Verify summary text area', async () => {
			await expect(this.summaryText).toBeVisible();
		});
	}

 }







