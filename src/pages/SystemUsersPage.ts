import { Page, Locator, expect } from '@playwright/test';
import logger from '../utils/LoggerUtil';
import AddUserPage from './AddUserPage';

export default class SystemUsersPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly searchButton: Locator;
  private readonly addButton: Locator;
  private readonly toast: Locator;
  private readonly resultRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = this.field('Username').getByRole('textbox');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.addButton = page.getByRole('button', { name: 'Add'});
    this.toast = page.locator('.oxd-toast');
    this.resultRows = page.locator('.oxd-table-card');
  }

  // Same exact-label version as AddUserPage, for consistency
  private field(label: string): Locator {
    return this.page.locator('.oxd-input-group').filter({
      has: this.page.locator('label', { hasText: new RegExp(`^${label}\\*?$`) }),
    });
  }

  private async selectOption(label: string, option: string): Promise<void> {
    await this.field(label).locator('.oxd-select-text').click();
    await this.page.getByRole('option', { name: option, exact: true }).click();
  }

  async clickAdd(): Promise<AddUserPage> {
    await this.addButton.click();
    await this.page.waitForURL('**/admin/saveSystemUser');
    await expect(this.page.getByRole('heading', { name: 'Add User' })).toBeVisible();
    logger.info('Navigated to Add User page');
    return new AddUserPage(this.page);
  }

  async searchUser(username: string, role: string, status: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.selectOption('User Role', role);
    await this.selectOption('Status', status);
    await this.searchButton.click();
    logger.info(`Searched user: ${username}, ${role}, ${status}`);
  }

  async expectNoRecordsFound(): Promise<void> {
    await expect(this.toast).toContainText('No Records Found');
    logger.info('No Records Found message displayed');
  }

  async expectUserInResults(username: string): Promise<void> {
    await expect(this.resultRows.filter({ hasText: username })).toHaveCount(1);
    logger.info(`User found in results: ${username}`);
  }
}