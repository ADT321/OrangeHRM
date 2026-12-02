import { test } from '../fixtures/baseTest';

// Must be an employee that currently exists on the demo site.
// Check PIM > Employee List and copy the full name exactly as the suggestion shows it.
const EMPLOYEE_NAME = 'Charles  Carter';

test('Add a new ESS user and find it in search', async ({ homePage }) => {
  const username = `auto_${Date.now()}`;   // unique on every run

  const systemUsersPage = await homePage.navigateToSystemUsers();
  const addUserPage = await systemUsersPage.clickAdd();
  const usersPage = await addUserPage.addUser('ESS', EMPLOYEE_NAME, 'Enabled', username, 'Test@12345');

  await usersPage.searchUser(username, 'ESS', 'Enabled');
  await usersPage.expectUserInResults(username);
});