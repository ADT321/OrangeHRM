import { Page, Locator, expect } from '@playwright/test';
import AdminPage from './AdminPage';
import logger from '../utils/LoggerUtil';
import SystemUsersPage from './SystemUsersPage';

export default class HomePage {
    private readonly page: Page;
    private readonly AdminTitleLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        //this.dashboardTitleLocator = page.getByRole('heading', { name: 'Dashboard' });
        this.AdminTitleLocator = page.getByRole('link', { name: 'Admin' });
    }

        async expectAdminLinkVisible(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await expect(this.AdminTitleLocator).toBeVisible();
    logger.info('Admin link is visible on the Home page');
}

async navigateToSystemUsers(): Promise<SystemUsersPage> {
    await this.AdminTitleLocator.click();
    await this.page.waitForURL('**/admin/viewSystemUsers');
    await expect(this.page.getByRole('heading', { name: 'System Users' })).toBeVisible();
    logger.info('Navigated to System Users page');
    return new SystemUsersPage(this.page);
}
}