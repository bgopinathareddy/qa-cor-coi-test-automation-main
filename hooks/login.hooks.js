import { test } from '@playwright/test';
import { LoginPage } from '../pages/login';

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login();
});