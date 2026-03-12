import { test } from '@playwright/test';
import { LoginPage } from '../pages/01_LoginPage';

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login();
});