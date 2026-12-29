import { After, Before, Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { Browser, chromium, Page } from 'playwright';

let browser: Browser;
let page: Page;

Before({ timeout: 30_000 }, async () => {
    browser = await chromium.launch({ headless: true, slowMo: 100 });
    page = await browser.newPage();
});

After(async () => {
    await browser?.close();
});

Given('I open the SauceDemo login page', async () => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
});

When('I read the displayed credentials and log in', async () => {
    const usernames = (await page.locator('#login_credentials').innerText())
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line && line !== 'Accepted usernames are:');
    const passwordLines = (await page.locator('.login_password').innerText())
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line && line !== 'Password for all users:');
    const username = usernames[0];
    const password = passwordLines[0];

    if (!username || !password) {
        throw new Error('Could not read the displayed SauceDemo login credentials.');
    }

    await page.locator('#user-name').fill(username);
    await page.locator('#password').fill(password);
    await page.locator('#login-button').click();
});

Then('I should reach the inventory page', async () => {
    await expect(page).toHaveURL(/inventory/);
});

Then('I should collect the landing page links', async () => {
    const linkUrls = await page.locator('a[href]').evaluateAll((anchors) =>
        anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
    );
    console.log('Landing page link URLs:', linkUrls);
});
