import { Page, Locator, expect } from '@playwright/test';

export class Loginpage {
    static login(Invalid_USERNAME: string, Invalid_PASSWORD: string) {
      throw new Error('Method not implemented.');
    }
    static verifyInvalidLogin() {
      throw new Error('Method not implemented.');
    }
    readonly page: Page;
    readonly UsernameInput: Locator;
    readonly PasswordInput: Locator;
    readonly Loginbutton: Locator;
    readonly InvalidCredErrorMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.UsernameInput = page.getByRole('textbox', { name: 'username' });
        this.PasswordInput = page.getByRole('textbox', { name: 'password' });
        this.Loginbutton = page.getByRole('button', { name: ' Login ' });
        this.InvalidCredErrorMsg = page.getByText('Invalid credentials');
    }
    async gotoOrangeHrms(url: string) {
        await this.page.goto(url);
        
    }
    /**
     * To open the URL to the Browser
     */
    //Login with the valid Username & password 
    async login(username: string, password: string) {
        /**
         * To Login in to the OrangeHRMS
         * @param Username 
         * @param Password 
         */
        await this.UsernameInput.fill(username);
        await this.PasswordInput.fill(password);
        await this.Loginbutton.click();
    }
    async To_check_InValid_Login(Username: string, Password: string, URL: string) {
        await this.page.goto(URL);
        /**
         * not allow to login 
         * @param Invalid_USERNAME
         * @param Invalid_PASSWORD
         */
        await this.UsernameInput.fill(Username);
        await this.PasswordInput.fill(Password);
        await this.Loginbutton.click();
    }
    async verifyInvalidLogin(Username: string, Password: string, URL: string) {
        await expect(this.InvalidCredErrorMsg).toContainText('Invalid credentials')
    }
}
