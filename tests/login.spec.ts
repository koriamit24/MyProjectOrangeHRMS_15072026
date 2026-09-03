import { test, expect, Page} from '@playwright/test';
import { Loginpage } from '../page/loginPage';
import { DashboardPage } from '../page/dashboardpage';
import { LoginTestData } from '../TestData/LoginData.json';

//let page: Page;
let loginPage: Loginpage;
let dashboardPage: DashboardPage;
const logintestData = LoginTestData;

test.describe('OrangeHRM login flow', () => {
  test.beforeEach(async ({page},testInfo) => {

    //page = await browser.newPage();
    loginPage = new Loginpage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.gotoOrangeHrms(testInfo.project.use.baseURL ?? 'Undefined');

    // await loginPage.gotoOrangeHrms('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginPage.UsernameInput.fill(LoginTestData.USERNAME);
    await loginPage.PasswordInput.fill(LoginTestData.PASSWORD);
    await loginPage.Loginbutton.click();
  });
  test('to verify login successfully with valid credentials', async () => {
    await dashboardPage.verifyDashbaordTitle('Dashboard');
    console.log('user lodgged in sucessfully & Dashboard page is loaded sucessfully ....!!');
  });

  test('user should not allow to login with the invalid username and password', async () => {
    await loginPage.UsernameInput.fill(LoginTestData.Invalid_USERNAME);
    await loginPage.PasswordInput.fill(LoginTestData.Invalid_PASSWORD);
    await loginPage.Loginbutton.click();
    await expect(loginPage.InvalidCredErrorMsg).toBeVisible();
    console.log('user is not able to login with the invalid Credentials...!! thats correct ...')
  });
});


