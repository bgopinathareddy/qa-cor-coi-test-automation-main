import { test, expect } from '@playwright/test';

export default class UploadDocumentsPage {
	constructor(page) {
		this.page = page;

		// Top banner and navigation
		this.coiLink = page.getByRole('link', { name: 'Certificate of Insurance (COI)' });
		this.betaBadge = page.getByText('BETA', { exact: true });
		this.viewCompanyCOIComplianceReportLink = page.getByRole('link', { name: 'View Company COI Compliance Report' });
		this.reportBugsSuggestChangesLink = page.getByRole('link', { name: 'Report Bugs & Suggest Changes' });
		this.userNameButton = page.getByRole('button', { name: 'BMI Service Account' });
		this.backToAllPurchaseOrdersLink = page.getByRole('link', { name: 'Back to all Purchase Orders' });

		// Stepper and page heading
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
		this.assignContactsModal = page.getByRole('dialog').locator('article');
		this.assignContactsModalHeading = page.getByRole('heading', { name: /Assign Points of Contact for/i });
		this.assignContactsModalCloseButton = page.getByRole('button', { name: 'Close modal' }).first();
		this.assignContactsModalDescription = page.getByText('Update or assign additional contacts (minimum one contact required).');
		this.assignContactsModalSearchbox = page.getByRole('searchbox');
		
        //Document upload page sections
        this.uploadRequiredCertificateHeading = page.getByRole('heading', { name: 'Upload Required Certificate' });
        this.uploadDocumentsSeparatelyText = page.getByText('Upload documents separately.');
        this.fileFormatAndSizeAcceptedText = page.getByText('File formats accepted: PDF.');
        this.selectContractTypeText = page.getByText('Select Contract Type');
        this.contractTypeDropdownbutton = page.getByRole('button', { name: 'Select' });
        this.contractTypeDropdownValue = page.getByRole('button', { name: 'Subcontract Agreements' });
        this.contractHeader = page.getByText('2. Contract');
        this.uploadContractDocument = page.getByTestId('upload-contract').getByRole('button', { name: 'Drop file here or browse to' })
        this.certificateOfInsuranceHeader = page.getByTestId('upload-certificate').getByText('Certificate of insurance');
        this.uploadCOIDocument = page.getByTestId('upload-certificate').getByRole('button', { name: 'Drop file here or browse to' });
        this.overviewText = page.getByText('Overview');
        this.Overviewtab = page.locator('form div').filter({ hasText: 'Overview Purchase Order' }).nth(3)
        // Footer/summary area
		this.summaryText = page.getByText('COI - - Summary', { exact: false });
	}

	async navigateToUploadDocumentsPage(analysisId, jobId = 'new') {
		await test.step('Navigate to Upload Documents page', async () => {
			await this.page.goto(`/analysis/${analysisId}/job/${jobId}`);
			await this.page.waitForLoadState('domcontentloaded');
		});
	}

	async verifyUploadDocumentsPageUI() {
		await test.step('Verify Upload Documents page UI', async () => {
			await expect(this.backToAllPurchaseOrdersLink).toBeVisible();
			await expect(this.poStepper).toBeVisible();
			await expect(this.poDetailsStep).toBeVisible();
			await expect(this.uploadDocumentsStep).toBeVisible();
			await expect(this.reviewAIResultsStep).toBeVisible();
			await expect(this.detailsHeading).toBeVisible();
			await expect(this.assignPointsOfContactHeading).toBeVisible();
			await expect(this.addMoreContactsButton).toBeVisible();
			await expect(this.uploadNewCertificateForReviewButton).toBeVisible();
			await expect(this.coiHistoryAndStatusHeading).toBeVisible();
			await expect(this.summaryText).toBeVisible();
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

	async verifyAssignPointsOfContactSection() {
		await test.step('Verify Assign Points of Contact section', async () => {
			await expect(this.assignPointsOfContactHeading).toBeVisible();
			await expect(this.assignPointsDescription).toBeVisible();
			await expect(this.addMoreContactsButton).toBeVisible();
			await expect(this.removeContactButtons.first()).toBeVisible();
		});
	}

	async openAddMoreContactsModal() {
		await test.step('Open Assign Points of Contact modal', async () => {
			await this.addMoreContactsButton.click();
			await expect(this.assignContactsModalHeading).toBeVisible();
			await expect(this.assignContactsModalDescription).toBeVisible();
			await expect(this.assignContactsModalSearchbox).toBeVisible();
		});
	}

	async searchContactInModal(contactName) {
		await test.step('Search contact in Assign Points of Contact modal', async () => {
			await expect(this.assignContactsModalSearchbox).toBeVisible();
			await this.assignContactsModalSearchbox.fill(contactName);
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

	async verifyExistingJobNotFinalizedDialog() {
		await test.step('Verify Existing job not finalized dialog', async () => {
			await expect(this.existingJobNotFinalizedHeading).toBeVisible();
			await expect(this.activeJobButton).toBeVisible();
			await expect(this.keepActiveJobButton).toBeVisible();
			await expect(this.cancelActiveJobAndUploadNewCertificateButton).toBeVisible();
		});
	}

	async clickKeepActiveJob() {
		await test.step('Keep current active job', async () => {
			await this.keepActiveJobButton.click();
		});
	}

	async clickCancelActiveJobAndUploadNewCertificate() {
		await test.step('Cancel active job and upload new certificate', async () => {
			await this.cancelActiveJobAndUploadNewCertificateButton.click();
		});
	}

	async closeExistingJobDialog() {
		await test.step('Close Existing job dialog', async () => {
			await this.existingJobModalCloseButton.click();
		});
	}

	async clickBackToAllPurchaseOrders() {
		await test.step('Navigate back to all Purchase Orders', async () => {
			await this.backToAllPurchaseOrdersLink.click();
		});
	}
}
