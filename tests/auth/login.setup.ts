// import { test as setup, expect } from '@playwright/test';
// import { ENV } from '../../config/env';

// const authFile = 'storage/auth.json';
// setup('authenticate', async ({ page }) => {
//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//   await page.getByPlaceholder('Username').fill(ENV.USERNAME!);
//   await page.getByPlaceholder('Password').fill(ENV.PASSWORD!);
//   await Promise.all([
//     page.waitForURL(/\/dashboard/),
//     page.getByRole('button', { name: /login/i }).click(),
//   ]);
//   await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
//   console.log('logged in Sucessfully !!');
//   await page.context().storageState({ path: authFile });
// });