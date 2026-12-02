import { test } from '../fixtures/baseTest';
import logger from '../utils/LoggerUtil';
//import cdata from '../testdata/contact.json';
test.use({ storageState: { cookies: [], origins: [] } });

test('Login Test', async ({ loginPage }) => {
  await loginPage.navigateToLoginPage();

  const homePage = await loginPage.login(process.env.Ausername!, process.env.Apassword!);
  await homePage.expectAdminLinkVisible();
  logger.info('Login successful');   // logged only after it's verified

  await homePage.navigateToSystemUsers();
});


