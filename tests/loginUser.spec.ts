import { test, expect } from '@playwright/test';
import { ENV } from '../config/env';

// test1 - Valid Login
test('Valid Login test Orange HRMS', async ({ page }) => {
    // Preconditions
    expect(ENV.USERNAME, 'ENV.USERNAME must be set').toBeDefined();
    expect(ENV.PASSWORD, 'ENV.PASSWORD must be set').toBeDefined();

    // step 1 - Navigate to the login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // step 2 - enter username
    await page.getByPlaceholder('username').fill(ENV.USERNAME!);
    // step 3 - enter password
    await page.getByPlaceholder('password').fill(ENV.PASSWORD!);
    // step 4 - click on submit
    await page.getByRole('button', { name: ' Login ' }).click();
    console.log("user logged in with Va;id userName and Password .. ")
});

// Invalid Login - username invalid & password valid should show validation message
test('Invalid Login test Orange HRMS', async ({ page }) => {

   
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByPlaceholder('username').fill(ENV.INVALID_USERNAME!);
    await page.getByPlaceholder('password').fill(ENV.PASSWORD!);
    await page.getByRole('button', { name: ' Login ' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    console.log("Unable to logged in as user enter the wrong UserName..")
});




