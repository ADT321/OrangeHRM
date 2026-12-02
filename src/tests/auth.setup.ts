import { test as setup } from '@playwright/test';
import LoginPage from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('Admin', 'admin123');

    // Confirm login actually succeeded before saving state
    await page.waitForURL('**/dashboard/index');

    await page.context().storageState({ path: authFile });
});