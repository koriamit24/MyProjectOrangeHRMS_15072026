import { test, Page, expect } from '@playwright/test';
import { Loginpage } from '../page/loginPage';
import { DashboardPage } from '../page/dashboardpage';
import registerAdmin from '../TestData/adminRegistrationdata.json';
import { adminRegistration } from '../page/adminRegistrationPage';
import { adminPage } from '../page/adminPage';
import { LoginTestData } from '../TestData/LoginData.json';
import { registrationData } from '../TestData/adminRegistrationdata.json'

test.describe('verify the admin registration flow', () => {
    //let page: Page;
    let loginPage: Loginpage;
    let dashboardPage: DashboardPage;
    let adminRegistrationPage: adminRegistration;
    let adminpage: adminPage;

    test.beforeEach(async ({ page }, testInfo) => {

        // page = await browser.newPage();
        loginPage = new Loginpage(page);
        dashboardPage = new DashboardPage(page);
        adminRegistrationPage = new adminRegistration(page);
        adminpage = new adminPage(page);
        await loginPage.gotoOrangeHrms(testInfo.project.use.baseURL ?? 'Undefined');
        await loginPage.UsernameInput.fill(LoginTestData.USERNAME);
        await loginPage.PasswordInput.fill(LoginTestData.PASSWORD);
        await loginPage.Loginbutton.click();
    });
    test('to verify the admin registration process', async ({page}) => {
        //const registrationData = registerAdmin.registrationData;
   await dashboardPage.clickonAdminModule();
   await adminpage.clickAdminButton();

        await adminRegistrationPage.adminRegister(
            registrationData.userRole,
            registrationData.employeeName,
            registrationData.status,
            registrationData.userName,
            registrationData.password,
            registrationData.confirmPassword,
        );
       
       // let sucessMessage = await expect(adminRegistrationPage.adminDataSaved).toHaveText('Successfully Saved')
      
      
       const successMessage = await adminRegistrationPage.adminDataSaved.textContent();
   
       console.log('Admin data Saved: ' + successMessage);
        
    });
});