import { test, expect } from '@playwright/test';

export default class ReviewAIResultsPage {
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

		// Review section headings and main content
		this.reviewHeading = page.getByRole('heading', { name: /Review Results|Review AI Results|Insurance Details/i });
		this.certificateDetailsSection = page.getByRole('heading', { name: /Certificate Details|Insurance Information/i });
		this.inferenceResultsSection = page.getByRole('heading', { name: /Inferences|Results|Analysis Results/i });
		this.complianceStatusSection = page.getByRole('heading', { name: /Compliance Status|Overall Status/i });

		// Certificate information locators
		this.certificateNumberField = page.getByLabel(/Certificate Number|Policy Number/i);
		this.certificateHolderField = page.getByLabel(/Certificate Holder|Company Name/i);
		this.effectiveDateField = page.getByLabel(/Effective Date|Valid From/i);
		this.expirationDateField = page.getByLabel(/Expiration Date|Valid Until|Expires/i);
		this.issueingCarrierField = page.getByLabel(/Issuing Carrier|Insurance Company|Carrier/i);
		this.policyNumberField = page.getByLabel(/Policy Number|Certificate Number/i);

		// Coverage details
		this.generalLiabilityCoverageField = page.getByLabel(/General Liability|GL Coverage|Liability Limit/i);
		this.autoLiabilityCoverageField = page.getByLabel(/Auto Liability|AL Coverage|Auto Limit/i);
		this.workerCompensationField = page.getByLabel(/Workers? Comp|Workers? Compensation|WC Coverage/i);
		this.umbrallaCoverageField = page.getByLabel(/Umbrella|Additional Insured/i);

		// Inference results and risk assessment
		this.riskLevelIndicator = page.getByText(/Risk Level|Risk Assessment|Risk: (Low|Medium|High)/i);
		this.inferenceResultsTable = page.getByRole('table').nth(0);
		this.inferenceRowsLocator = page.getByRole('row').filter({ hasText: /inference|check|requirement|standard/ });
		this.statusBadges = page.getByRole('status');
		this.compliedBadge = page.getByText(/Complied|Passed|Approved|Valid/i);
		this.notCompliedBadge = page.getByText(/Not Complied|Failed|Missing|Invalid|Expired/i);

		// Action buttons
		this.approveButton = page.getByRole('button', { name: /Approve|Accept|Confirm|Submit/i });
		this.rejectButton = page.getByRole('button', { name: /Reject|Deny|Decline|Not Approved/i });
		this.flagForReviewButton = page.getByRole('button', { name: /Flag|Review|Request More Info|Clarification/i });
		this.editButton = page.getByRole('button', { name: /Edit|Modify|Change/i });
		this.downloadReportButton = page.getByRole('button', { name: /Download|Export|PDF|Report/i });

		// Compliance checklist
		this.complianceChecklistHeading = page.getByRole('heading', { name: /Compliance Checklist|Requirements|Standards/i });
		this.checklistItems = page.getByRole('checkbox');
		this.checklistLabels = page.getByText(/Required Coverage|Additional Insured|Waiver of Subrogation|Primary Insurance|Certificate Holder/i);

		// Tabs and sections
		this.overviewTab = page.getByRole('tab', { name: /Overview|Summary/i });
		this.detailsTab = page.getByRole('tab', { name: /Details|Information/i });
		this.inferencesTab = page.getByRole('tab', { name: /Inferences|Results|AI Results/i });
		this.attachmentsTab = page.getByRole('tab', { name: /Attachments|Documents|Files/i });

		// Document attachment area
		this.attachmentSection = page.getByRole('heading', { name: /Attachments|Documents|Uploaded Files/i });
		this.uploadedDocuments = page.getByRole('list').locator('li');
		this.downloadAttachmentLinks = page.getByRole('link', { name: /Download|View|Open/i });

		// Notes and comments section
		this.notesSection = page.getByRole('heading', { name: /Notes|Comments|Remarks/i });
		this.notesTextarea = page.getByRole('textbox', { name: /Notes|Comments|Remarks/i });
		this.addNoteButton = page.getByRole('button', { name: /Add Note|Comment|Save Notes/i });

		// Summary and footer
		this.summaryText = page.getByText('COI - - Summary', { exact: false });
		this.complianceSummary = page.getByText(/Certificate is|COI Status|Compliance Summary|Overall Status/i);
		this.nextStepButton = page.getByRole('button', { name: /Next|Continue|Proceed|ContinueProcess/i });
		this.backButton = page.getByRole('button', { name: /Back|Previous|Go Back/i });
		this.closeButton = page.getByRole('button', { name: /Close|Exit|Done/i });
	}

	async navigateToReviewAIResultsPage(analysisId, jobId) {
		await test.step('Navigate to Review AI Results page', async () => {
			await this.page.goto(`/analysis/${analysisId}/job/${jobId}/review`);
			await this.page.waitForLoadState('domcontentloaded');
		});
	}

	async verifyReviewAIResultsPageUI() {
		await test.step('Verify Review AI Results page UI', async () => {
			await expect(this.backToAllPurchaseOrdersLink).toBeVisible();
			await expect(this.poStepper).toBeVisible();
			await expect(this.reviewAIResultsStep).toBeVisible();
			await expect(this.detailsHeading).toBeVisible();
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

	async verifyReviewStepInStepper() {
		await test.step('Verify Review AI Results step is active in stepper', async () => {
			await expect(this.reviewAIResultsStep).toBeVisible();
			const stepElement = this.reviewAIResultsStep;
			await expect(stepElement).toHaveClass(/active|current|selected/);
		});
	}

	async verifyCertificateDetailsSection() {
		await test.step('Verify Certificate Details section', async () => {
			await expect(this.certificateDetailsSection).toBeVisible();
			const detailsContainer = this.page.locator('section, div').filter({ hasText: /Certificate Details|Insurance Information/ }).first();
			await expect(detailsContainer).toBeVisible();
		});
	}

	async verifyInferenceResultsSection() {
		await test.step('Verify Inference Results section', async () => {
			await expect(this.inferenceResultsSection).toBeVisible();
			const inferenceContainer = this.page.locator('section, div').filter({ hasText: /Inferences|Results|Analysis Results/ }).first();
			await expect(inferenceContainer).toBeVisible();
		});
	}

	async verifyComplianceStatus() {
		await test.step('Verify Compliance Status section', async () => {
			await expect(this.complianceStatusSection).toBeVisible();
			const statusContainer = this.page.locator('section, div').filter({ hasText: /Compliance Status|Overall Status/ }).first();
			await expect(statusContainer).toBeVisible();
		});
	}

	async verifyCertificateInformation() {
		await test.step('Verify Certificate Information is displayed', async () => {
			// Check if certificate holder info is visible
			const certInfo = this.page.locator('div, section').filter({ hasText: /Certificate Holder|Insurance Company|Policy/ }).first();
			await expect(certInfo).toBeVisible();
		});
	}

	async verifyInferenceResultsTable() {
		await test.step('Verify Inference Results table', async () => {
			// Check for table structure with inferences
			const table = this.page.locator('table').first();
			await expect(table).toBeVisible().catch(async () => {
				// Fallback: table might be in a div-based structure
				const tableAlternative = this.page.locator('[role="table"]').first();
				await expect(tableAlternative).toBeVisible();
			});
		});
	}

	async getComplianceStatus() {
		await test.step('Get overall compliance status', async () => {
			const status = await this.page.locator('text=/Complied|Not Complied|Partial Compliance|Status: /i').first().textContent();
			return status;
		});
	}

	async clickApproveButton() {
		await test.step('Click Approve button', async () => {
			const approveBtn = this.page.getByRole('button').filter({ hasText: /Approve|Accept|Confirm/i }).first();
			await expect(approveBtn).toBeVisible();
			await approveBtn.click();
		});
	}

	async clickRejectButton() {
		await test.step('Click Reject button', async () => {
			const rejectBtn = this.page.getByRole('button').filter({ hasText: /Reject|Deny|Decline/i }).first();
			await expect(rejectBtn).toBeVisible();
			await rejectBtn.click();
		});
	}

	async clickFlagForReviewButton() {
		await test.step('Click Flag for Review button', async () => {
			const flagBtn = this.page.getByRole('button').filter({ hasText: /Flag|Review|Clarification/i }).first();
			await expect(flagBtn).toBeVisible();
			await flagBtn.click();
		});
	}

	async clickDownloadReportButton() {
		await test.step('Click Download Report button', async () => {
			const downloadBtn = this.page.getByRole('button').filter({ hasText: /Download|Export|PDF|Report/i }).first();
			await expect(downloadBtn).toBeVisible();
			await downloadBtn.click();
		});
	}

	async switchToTab(tabName) {
		await test.step(`Switch to ${tabName} tab`, async () => {
			const tab = this.page.getByRole('tab', { name: new RegExp(tabName, 'i') });
			await expect(tab).toBeVisible();
			await tab.click();
			await this.page.waitForTimeout(500);
		});
	}

	async verifyComplianceChecklistItems() {
		await test.step('Verify Compliance Checklist items', async () => {
			const checklistSection = this.page.locator('section, div').filter({ hasText: /Compliance Checklist|Requirements/i }).first();
			await expect(checklistSection).toBeVisible().catch(async () => {
				// If checklist is in a different structure, verify items exist
				const items = this.page.locator('input[type="checkbox"]');
				await expect(items.first()).toBeVisible();
			});
		});
	}

	async verifyAttachmentSection() {
		await test.step('Verify Attachments section', async () => {
			const attachmentSection = this.page.locator('section, div').filter({ hasText: /Attachments|Documents|Uploaded Files/i }).first();
			await expect(attachmentSection).toBeVisible();
		});
	}

	async downloadCertificateDocument() {
		await test.step('Download Certificate Document', async () => {
			const downloadLinks = this.page.getByRole('link').filter({ hasText: /Download|PDF|Certificate/i });
			const firstLink = downloadLinks.first();
			await expect(firstLink).toBeVisible();
			await firstLink.click();
		});
	}

	async addNoteToReview(noteText) {
		await test.step('Add note to review', async () => {
			const textarea = this.page.getByRole('textbox').filter({ hasText: /Notes|Comments/i }).first();
			if (await textarea.isVisible().catch(() => false)) {
				await textarea.fill(noteText);
				const saveBtn = this.page.getByRole('button').filter({ hasText: /Save|Add|Submit/i }).first();
				await saveBtn.click();
			}
		});
	}

	async clickBackToAllPurchaseOrders() {
		await test.step('Navigate back to all Purchase Orders', async () => {
			await this.backToAllPurchaseOrdersLink.click();
		});
	}

	async clickNextStep() {
		await test.step('Proceed to next step', async () => {
			const nextBtn = this.page.getByRole('button').filter({ hasText: /Next|Continue|Proceed/i }).first();
			await expect(nextBtn).toBeVisible();
			await nextBtn.click();
		});
	}

	async verifyReviewPageHeadings() {
		await test.step('Verify main page headings', async () => {
			// Verify at least one of the expected review-related headings exists
			const reviewHeading = this.page.getByRole('heading').filter({ hasText: /Review|Results|Details/i }).first();
			await expect(reviewHeading).toBeVisible();
		});
	}

	async verifyCertificateExpirationIsVisible() {
		await test.step('Verify Certificate Expiration date is visible', async () => {
			const expirationText = this.page.getByText(/Expiration Date|Expires|Valid Until|Expir/i).first();
			await expect(expirationText).toBeVisible().catch(async () => {
				// Fallback: check for date format in page
				const datePattern = this.page.locator('text=/\\d{1,2}\/\\d{1,2}\/\\d{4}|\\d{4}-\\d{2}-\\d{2}/');
				await expect(datePattern.first()).toBeVisible();
			});
		});
	}

	async getAllInferenceResults() {
		await test.step('Get all inference results from table', async () => {
			const results = await this.page.locator('table tbody tr, [role="row"]').all();
			return results;
		});
	}

	async getComplianceBadgeStatus() {
		await test.step('Get compliance badge status', async () => {
			const badge = await this.page.locator('text=/Complied|Partial Compliance|Not Complied|Approved|Failed/i').first().textContent();
			return badge;
		});
	}
}
