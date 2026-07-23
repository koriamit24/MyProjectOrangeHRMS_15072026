import { test as baseTest } from '@playwright/test';
import { Loginpage } from '../page/loginPage';


type pomfixturetype = {
    loginPage: Loginpage;
}
export const test = baseTest.extend<pomfixturetype>
    ({
        loginPage: async ({ page }, use) => {
         await use(new Loginpage(page));
        }
    })