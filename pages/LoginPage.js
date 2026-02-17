
import { expect } from '@playwright/test';

class LoginPage {
  constructor(page) {
    this.page = page;

    // Login elements
    this.emailTextbox = page.getByRole('textbox', { name: 'Enter your email, phone, or' });
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.passTextbox = page.getByText('Enter password');
    this.passwordTextbox = page.getByPlaceholder('Password');
    this.signInButton = page.getByRole('button', { name: 'Sign in' });

    // Post-login options
    this.popupLabel = page.getByLabel("Don't show this again");
    this.popupYesButton = page.getByRole('button', { name: 'Yes' });
  }

  async assertNavigateToLogin() {
    await this.page.goto(process.env.TEST_URL);
    await expect(this.page.getByText('Sign in', { exact: true })).toBeVisible();
  }
  async assertEmailTextbox() {
    await expect(this.emailTextbox).toBeVisible();
    await expect(this.emailTextbox).toHaveAttribute('placeholder', 'Email, phone, or Skype');
    await this.emailTextbox.fill(process.env.COI_USERNAME || '');
    await expect(this.emailTextbox).toHaveValue(process.env.COI_USERNAME || '');
  }

  async assertNextButton() {
    await expect(this.nextButton).toBeVisible();
    await this.nextButton.click();
  }

  async assertPasswordTextbox() {
    await expect(this.passTextbox).toBeVisible();
    await expect(this.passwordTextbox).toBeVisible();
    await expect(this.passwordTextbox).toHaveAttribute('placeholder', 'Password');
    await this.passwordTextbox.fill(process.env.COI_PASSWORD || '');
    await expect(this.passwordTextbox).toHaveValue(process.env.COI_PASSWORD || '');
  }

  async assertSignInButton() {
    await expect(this.signInButton).toBeVisible();
    await this.signInButton.click();
  }
}

export default LoginPage;