import { test, expect } from '@playwright/test';

test('Verify Example Domain homepage', async ({ page }) => {

    // Step 1: Open website
    //await page.goto('https://unsplash.com');
    await page.goto('https://unsplash.com');    
    const actualTitle = await page.title();
    console.log('Title is:', actualTitle);

    //Step 2: Verify page title
    await expect(page).toHaveTitle('Beautiful Free Images & Pictures | Unsplash');

});
