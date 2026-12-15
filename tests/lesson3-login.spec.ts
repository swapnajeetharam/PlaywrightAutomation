import { test, expect } from '@playwright/test';

test('Successful login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').pressSequentially('standard_user',{delay: 200});
    //pressSequentially('standard_user',{ delay: 200 });
    //fill('standard_user');
    //pressSequentially('standard_user',{delay: 200})This gives approximately 200 milliseconds between keystrokes.
    //press() is for keyboard keys and key combinations, not entering a complete username or password.
    await page.locator('#password').pressSequentially('secret_sauce',{ delay: 200 });
    //fill('secret_sauce');
  
    await page.locator('#login-button').click();
    
    //positive usecase: successful login
    //await expect(page).toHaveURL(/inventory/);

    await page.screenshot({
        path: 'tests/screenshots/lesson3-login-error.png',
        fullPage: true});

    /*negative usecase---for debug
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('.inventory_list')).toBeVisible();*/
});