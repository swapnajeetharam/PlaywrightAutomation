import {test ,expect,request} from '@playwright/test';
import { custom_test } from "../utils/fixtures.ts";

custom_test("Fixture demo:",async({LoggedInPage,createOrder,testDataForOrder})=>{
    await LoggedInPage.goto("https://rahulshettyacademy.com/client");
    await LoggedInPage.locator("button[routerlink='/dashboard/myorders']").click();
    await LoggedInPage.locator("tbody").waitFor();
    await expect(LoggedInPage.getByText(createOrder.orderID)).toBeVisible();
     //data
    console.log(testDataForOrder.productName);


});