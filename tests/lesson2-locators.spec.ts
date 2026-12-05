
import { test, expect } from '@playwright/test';

test('Verify login page elements', async ({ page }) => {

    // Open the demo website
    await page.goto('https://www.saucedemo.com/');

    // Verify username field is visible
    await expect(page.locator('#user-name')).toBeVisible();
    // Verify password field is visible
    await expect(page.locator('#password')).toBeVisible();
    // Verify login button is visible
    await expect(page.locator('#login-button')).toBeVisible();

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory/);

});
