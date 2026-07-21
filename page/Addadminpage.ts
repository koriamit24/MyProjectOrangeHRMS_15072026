import { Page, expect } from '@playwright/test';

export class AddUserPage {

    readonly page: Page;

    //Locators 
    readonly userRoleDropdown;
    readonly employeeName;
    readonly status;
    readonly userName;
    readonly passwoords;
    readonly confirmPassword;
    readonly SaveButton;
    readonly CancelBUtton;

    constructor(page: Page) {
        this.page = page;
        this.userRoleDropdown = page.getByRole('option', { name: 'Admin' }).click();
        this.employeeName = page.getByPlaceholder('Type for hints...').click();
        this.status = page.getByText('-- Select --', { exact: true }).click();
        this.userName = page.getByLabel('Username').click();
        this.passwoords = page.getByLabel('Password').click();
        this.confirmPassword = page.getByLabel('Confirm Password').click();
        this.SaveButton = page.getByRole('button', { name: 'Save' }).click();
        this.CancelBUtton = page.getByRole('button',{ name: ' Cancel ' }).click()

    }
}
