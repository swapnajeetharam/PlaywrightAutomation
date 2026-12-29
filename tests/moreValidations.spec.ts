import {test,expect} from '@playwright/test'

test("pop-up validations",async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto("https://google.com");

    // //navgation
    // await page.goBack();
    // await page.goForward();

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    page.on('dialog', dialog => 
        dialog.accept());
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();

    //iframe
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator("h2").textContent();
    console.log(textCheck.split(" ")[1]);
});
//pending
test("assingment",async({page})=>{
await page.goto('https://eventhub.rahulshettyacademy.com/events');
});

test("Screenshots and Visual comparision", async({ page })=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:'locator level screenshot.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path:'page level screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();
})
