import {test,expect} from '@playwright/test';

test('Two Contexts',async ({ browser })=>{
const context1 = await browser.newContext();
const page1 = await context1.newPage();

const context2 = await browser.newContext();
const page2 = await context2.newPage();

await page1.goto('https://www.saucedemo.com/');
await page1.locator('#user-name').fill('standard_user');
await page1.locator('#password').pressSequentially('secret_sauce',{delay: 50});
await page1.locator('#login-button').click();
await expect(page1).toHaveURL(/inventory/);
await expect(page1.locator('.inventory_list')).toBeVisible();

});
