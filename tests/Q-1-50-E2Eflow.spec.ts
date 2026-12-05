import {test,expect} from '@playwright/test';

test('Open a login page & verify its title,Navigation and assertions',async ({ page })=>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').pressSequentially('secret_sauce',{delay: 50});
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.inventory_list')).toBeVisible();
    // when link are available use getByRole 
    await page.pause();
    await expect(page.getByText('Sauce Labs Onesie')).toBeVisible();
    await page.pause();
    await page.getByText('Sauce Labs Onesie').click();
    await expect(page).toHaveURL(/inventory-item/);
    /*this is also correct
    await page.getByText('Sauce Labs Onesie').click();    
    await expect(page.locator('.inventory_details_container')).toBeVisible();*/

    //verify product details
    await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Onesie');
    await expect(page.locator('.inventory_details_desc')).toHaveText('Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel.');
    await expect(page.locator('.inventory_details_img')).toBeVisible();
    
    //option1 - page.locator('.inventory_details_price').toHaveText('$7.99');
    //below one is option 2
    /*1. Square brackets [] tell CSS to find an element using an attribute.
    2. data-test is the attribute name.
    3. inventory-item-price is the attribute value.
    The complete Playwright locator becomes:*/
       
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$7.99');
    await expect(page.getByRole('button',{name:'Add to cart'})).toBeEnabled();
    await page.pause();
    
    /* some code 
    const search_product= await page.locator('div.inventory_item_name').allTextContents();
    if(search_product=='Sauce Labs Onesie')
    console.log('search_product:',search_product);*/
}
)
