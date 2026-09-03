import { test, expect, Locator, Page } from '@playwright/test';

export class adminRegistration {
    readonly page: Page;
    readonly userRole: Locator;
    //readonly userRoleVal: Locator;
    readonly employeeName: Locator;
    readonly status: Locator;
    readonly userName: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly saveButton: Locator;
    readonly adminDataSaved: Locator;
    readonly statusvalue: Locator;
    readonly selectValue: Locator;

    constructor(page: Page) {
        this.page = page;
        // this.userRole = page.locator('.oxd-select-text-input');
        this.userRole = page.getByText('User Role').locator('//following::div').nth(1);
        // this.userRoleVal = page.getByRole('option', { name: 'Admin', exact: true });
        this.employeeName = page.getByPlaceholder('Type for hints...');
        this.statusvalue = page.getByRole('option', { name: 'Enabled', exact: true });
        this.status = page.getByText('-- Select --');

        // this.userName =page.getByLabel('Username'); 
        // this.password = page.getByLabel('Password');
        // this.confirmPassword = page.getByLabel('Confirm Password');

        this.userName = page.getByRole('textbox').nth(2);
        this.password = page.getByRole('textbox').nth(3);
        this.confirmPassword = page.getByRole('textbox').nth(4);

       
        this.saveButton = page.getByRole('button', { name: ' Save ' });
        this.adminDataSaved = page.getByText('Successfully Saved');

        this.selectValue = page.getByText('A8DCo 4Ys 010Z');

    }

    selectOption(val: string) {
        return this.page.getByRole('option', { name: `${val}` });
    }

    //function for the admin registration Process. 
    async adminRegister
        (
            userRole: string,
            employeeName: string,
            status: string,
            userName: string,
            password: string,
            confirmPassword: string
        ) {
        await this.userRole.click();
        // await this.page.getByRole('option', { name: 'Admin', exact: true }).click()
        await this.selectOption(userRole).click();
        await this.employeeName.fill('at')
        // await this.selectValue.click()
        await this.selectOption(employeeName).click();
        await this.status.click();
        // await this.statusvalue.click()
        await this.selectOption(status).click();

        console.log('username is entered');
        await this.userName.fill(userName);
        console.log('username is entered');
        await this.password.fill(password);
        await this.confirmPassword.fill(confirmPassword);
        await this.saveButton.click();
        await this.adminDataSaved.isVisible();

    }
    async ValidataMsg(expected: string) {
        await expect(this.adminDataSaved).toContainText(expected);
    }

}



