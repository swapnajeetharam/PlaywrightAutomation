import { test, expect } from '@playwright/test';

test.use({ launchOptions: { slowMo: 100 } });

test('Log in to SauceDemo and collect landing page links', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveURL('https://www.saucedemo.com/');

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

    await expect(page).toHaveURL(/inventory/);
    const linkUrls = await page.locator('a[href]').evaluateAll((anchors) =>
        anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
    );
    console.log('Landing page link URLs:', linkUrls);
    await page.pause();
});
