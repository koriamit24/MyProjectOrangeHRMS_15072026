import { test, expect } from '@playwright/test';
test.use({ storageState: 'storage/auth.json' });

test('to test add admin functionality', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers')
    await page.getByText(' Add ').click();
    



})