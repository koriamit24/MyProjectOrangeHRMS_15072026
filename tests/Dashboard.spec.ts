import { test, expect } from '@playwright/test';
test.use({ storageState: 'storage/auth.json' });

test('Validate Dashboard after login', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index', 
        {
        waitUntil: 'networkidle'
    });
    // Validate correct dashboard URL after auth reuse
    await expect(page).toHaveURL(/dashboard\/index/);
    // Validate heading (strong locator)
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    // Validate widgets
    await expect(page.getByText('Time at Work')).toBeVisible();
    await expect(page.getByText('My Actions')).toBeVisible();
    await expect(page.getByText('Quick Launch')).toBeVisible();
    console.log('Dashboard module loaded sucessfully ...!!')
});