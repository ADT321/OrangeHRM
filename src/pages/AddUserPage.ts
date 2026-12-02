import { Page, Locator, expect } from '@playwright/test';
import logger from '../utils/LoggerUtil';
import SystemUsersPage from './SystemUsersPage';

export default class AddUserPage {
  private readonly page: Page;
  private readonly selectFields: Record<'User Role' | 'Status', Locator>;
  private readonly employeeName: Locator;
  private readonly employeeSuggestions: Locator;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly confirmPassword: Locator;
  private readonly saveButton: Locator;
  private readonly toast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.selectFields = {
      'User Role': this.field('User Role').locator('.oxd-select-text'),
      Status: this.field('Status').locator('.oxd-select-text'),
    };
    this.employeeName = this.field('Employee Name').getByRole('textbox');
    this.employeeSuggestions = this.page.getByRole('listbox');
    this.username = this.field('Username').getByRole('textbox');
    this.password = this.field('Password').locator('input[type="password"]');
    this.confirmPassword = this.field('Confirm Password').locator('input[type="password"]');
    this.saveButton = this.page.getByRole('button', { name: 'Save' });
    this.toast = this.page.locator('.oxd-toast');
  }

  private field(label: string): Locator {
    return this.page.locator('.oxd-input-group').filter({
      has: this.page.locator('label', { hasText: new RegExp(`^${label}\\*?$`) }),
    });
  }

  private async selectOption(
    label: 'User Role' | 'Status',
    option: string,
  ): Promise<void> {
    await this.selectFields[label].click();
    logger.info(`${label} dropdown opened`);
    await this.page.getByRole('option', { name: option, exact: true }).click();
    logger.info(`${label} selected: ${option}`);
  }

  async addUser(
    role: string,
    employeeName: string,
    status: string,
    username: string,
    password: string,
  ): Promise<SystemUsersPage> {
    await this.selectOption('User Role', role);

    const employeeNameQuery = employeeName.trim().split(/\s+/)[0];
    await this.employeeName.fill(employeeNameQuery);
    logger.info(`Employee name search entered: ${employeeNameQuery}`);
    await this.employeeSuggestions
  .getByRole('option', { name: employeeName, exact: true })
  .first()
  .click();
    logger.info(`Employee selected: ${employeeName}`);

    await this.selectOption('Status', status);

    await this.username.fill(username);
    logger.info(`Username entered: ${username}`);
    await this.password.fill(password);
    logger.info('Password entered');
    await this.confirmPassword.fill(password);
    logger.info('Confirm password entered');

    await this.saveButton.click();
    logger.info('Save button clicked');
    await expect(this.toast).toContainText('Successfully Saved', { timeout: 15000 });

    // After Save, OrangeHRM returns to the System Users list
    await this.page.waitForURL('**/admin/viewSystemUsers');
    logger.info('User created successfully');
    return new SystemUsersPage(this.page);
  }
}