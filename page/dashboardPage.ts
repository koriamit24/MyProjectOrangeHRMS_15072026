import { expect, Locator, Page } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly dashboardTitleText: Locator;
    readonly adminMenuItem: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardTitleText = page.getByRole('heading', { name: 'Dashboard' });
        this.adminMenuItem = page.getByRole('link', { name: 'Admin' }).first();

    }

    async verifyDashbaordTitle(expected: string) {
        await expect(this.dashboardTitleText).toContainText(expected);
    }
    async clickonAdminModule() {
        await this.adminMenuItem.click();
    }
}