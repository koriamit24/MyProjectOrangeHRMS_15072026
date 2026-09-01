import { test as baseTest } from '@playwright/test';
import { Loginpage } from '../page/loginPage';
import { DashboardPage } from '../page/dashboardpage';
import { userProfile } from '../page/userProfile';


type pomfixturetype = {
    loginPage: Loginpage;
    dashboardPage: DashboardPage;
    userprofile: userProfile;
}
export const test = baseTest.extend<pomfixturetype>
    ({
        loginPage: async ({ page }, use) => {
            await use(new Loginpage(page));

        },
        dashboardPage: async ({ page }, use) => {
            await use(new DashboardPage(page))
        },
        userprofile: async ({ page }, use) => {
            await use(new userProfile(page));

        }
    })
    