import { expect, Locator, Page } from '@playwright/test';

export class adminPage {
    readonly addAminButton: Locator;
    constructor(page: Page) {
    this.addAminButton = page.getByRole('button', { name: ' Add ' });
    }
    async clickAdminButton() {
    await this.addAminButton.click();
    }
}