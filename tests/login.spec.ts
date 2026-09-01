import { test, expect, Page } from '@playwright/test';
import { Loginpage } from '../page/LoginPage';
import { DashboardPage } from '../page/dashboardPage';
import {LoginTestData} from '../TestData/LoginData.json'

const env = (globalThis as any).process?.env ?? {};
let page: Page;
let loginPage: Loginpage;
let dashboardPage: DashboardPage;
//let logintestdata:LoginTestData;

test.describe('OrangeHRM login flow', () => {
  //test.slow();
  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();


    loginPage = new Loginpage(page);
    dashboardPage = new DashboardPage(page);

    // await loginPage.gotoOrangeHrms(
    //   'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginPage.gotoOrangeHrms(process.env.baseURL||'');
    //await loginPage.enterUserName('Admin');
    console.log("value of username"+LoginTestData.USERNAME)
    await loginPage.enterUserName(LoginTestData.USERNAME);
    await loginPage.enterPassword(LoginTestData.PASSWORD);
   // await loginPage.enterPassword('admin123');
    await loginPage.ClickOnLoginbutton();
  });

  test('to verify login successfully with valid credentials', async () => {
    await dashboardPage.verifyDashbaordTitle('Dashboard');
    console.log("user lodgged in sucessfully & Dashboard page is loaded sucessfully ....!!")

  });
});
