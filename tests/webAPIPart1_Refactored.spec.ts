import {test ,expect,request} from '@playwright/test';
import { custom_test } from "../utils/fixtures.ts";

let token: string; //define token as global variable
let orderID:string;

custom_test("login", async ({ page,createOrder })=>{

    //insert token by executing Javascript, as playwright do not have ability to inject into localstorage- under application in devtool--session storage
    page.addInitScript(value => { 
        window.localStorage.setItem('token',value);
        //it could be sessionstorage or cookies..Basically we need to get information stored in browser after logging in  to bypass.here token is stored in LocalStorage hence localStorage.setItem is used
    }, createOrder.token );

     await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    await expect(page.locator("h1.ng-star-inserted")).toHaveText("Your Orders");
    console.log("Your Orders title is verified");

    /*
    const orderID_row = page.locator("tr").filter({ hasText: orderID_final });
    console.log(await orderID_row.count());
    console.log(await orderID_row.textContent());
    await expect(orderID_row).toContainText(orderID_final);
    await page.pause();*/
    const rows=page.locator("tbody tr");
     /*  
    for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (createOrder.orderID.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
        }
    }*/

        await page.locator("tr").filter({ hasText: createOrder.orderID }).getByRole("button",{name:'view'}).click();
        
        const orderIdDetails = await page.locator(".col-text").textContent();
        await page.pause();
        console.log('orderIdDetails:  ',orderIdDetails);
        expect(createOrder.orderID.includes(orderIdDetails)).toBeTruthy();

}
);
