import { Page, Locator, expect } from '@playwright/test';

export class Loginpage {

    readonly page: Page;
    readonly UsernameInput: Locator;
    readonly PasswordInput: Locator;
    readonly Loginbutton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.UsernameInput = page.getByRole('textbox', { name: 'Username' });
        this.PasswordInput = page.getByRole('textbox', { name: 'Password' });
        this.Loginbutton = page.getByRole('button', { name: /login/i })
    }
    /**
     * To open the URL to the Browser
     */
    async gotoOrangeHrms() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }
    /**
     * To Login in to the OrangeHRMS
     * @param Username 
     * @param Password 
     */

    async logintoOrangeHrms(Username: String, Password: String) {
        await this.UsernameInput.fill('Username');
        await this.PasswordInput.fill('Password');
        await this.Loginbutton.click();
    }
}

//     async LoginSucess() {
//         await expect(this.page).toHaveURL(/dashboard/);
//         console.log('logged in Sucessfully ...!!')
//     }
// }

