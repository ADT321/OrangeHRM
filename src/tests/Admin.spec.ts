import { test } from '../fixtures/baseTest';

test('Open Admin with saved login', async ({ homePage }) => {
  await homePage.expectAdminLinkVisible();
  await homePage.navigateToSystemUsers();
});

test('Search non-existing user shows No Records Found', async ({ homePage }) => {
  const systemUsersPage = await homePage.navigateToSystemUsers();
  await systemUsersPage.searchUser('ZZtest999', 'Admin', 'Enabled');
  await systemUsersPage.expectNoRecordsFound();
});