import { test as base } from '@playwright/test';
import logger from '../utils/LoggerUtil';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';

type MyFixtures = {
  failureLogger: void;
  loginPage: LoginPage;
  homePage: HomePage;
};

export const test = base.extend<MyFixtures>({
  // Runs for every test: logs failures to Winston
  failureLogger: [async ({}, use, testInfo) => {
    await use();
    if (testInfo.status !== testInfo.expectedStatus) {
      logger.error(`${testInfo.title} failed: ${testInfo.error?.message}`);
    }
  }, { auto: true }],

  // Entry point for logged-out tests
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Entry point for logged-in tests (needs storageState)
  homePage: async ({ page }, use) => {
    await page.goto('/web/index.php/dashboard/index');
    await use(new HomePage(page));
  },
});

export { expect } from '@playwright/test';