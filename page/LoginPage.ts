import { Page, Locator, expect } from '@playwright/test';

export class Loginpage {

    readonly page: Page;
    readonly UsernameInput: Locator;
    readonly PasswordInput: Locator;
    readonly Loginbutton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.UsernameInput = page.getByRole('textbox', { name: 'username' });
        this.PasswordInput = page.getByRole('textbox', { name: 'password' });
        this.Loginbutton = page.getByRole('button', { name:' Login '})
    }
    /**
     * To open the URL to the Browser
     */
    async gotoOrangeHrms(URL: string) {
        await this.page.goto(URL);
    }
    /**
     * To Login in to the OrangeHRMS
     * @param Username 
     * @param Password 
     */

    async enterUserName(Username: string) {
        await this.UsernameInput.fill(Username);

    }
    async enterPassword(Password: string) {
        await this.PasswordInput.fill(Password);

    }

    async ClickOnLoginbutton() {
        await this.Loginbutton.click()
    }


}

// async logintoOrangeHrms(Username: string, Password: string) {
//     await this.UsernameInput.fill(Username);
//     await this.PasswordInput.fill(Password);
//     await this.Loginbutton.click();
// }

//     async LoginSucess() {
//         await expect(this.page).toHaveURL(/dashboard/);
//         console.log('logged in Sucessfully ...!!')
//     }
// }

