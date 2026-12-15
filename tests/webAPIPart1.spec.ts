import {test ,expect,request} from '@playwright/test';
const loginPayload = {userEmail: "meerabaimom@gmail.com", userPassword: "Meera@123"};
//Payload=Javascript object , payload is in JSON format
const orderCreationPayload={orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

let token: string; //define token as global variable
let orderID:string;

test.beforeAll(async()=>{
    const apiContext= await request.newContext();
    const loginResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:loginPayload
    })

    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJSON = await loginResponse.json(); //playwright method is called,hence await is required
    token=loginResponseJSON.token;//object.token..its just parsing value so no await
    console.log(token);

    //order creation --its a prerequisite for searching ordering in order hist page

    const orderIDcrtnResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data:orderCreationPayload,
        headers:{
            'Authorization':token,
            'Content-Type': 'application/json'
        }
    })
        
        expect(orderIDcrtnResponse.ok()).toBeTruthy();
        const orderIDResponse= await orderIDcrtnResponse.json();
        console.log(orderIDResponse);
        orderID=  orderIDResponse.orders[0];
        console.log(orderID);
});

// test.beforeEach(async()=>{

// });

test("login", async ({ page })=>{

    //insert token by executing Javascript, as playwright do not have ability to inject into localstorage- under application in devtool--session storage
    page.addInitScript(value => { 
        window.localStorage.setItem('token',value);
        //it could be sessionstorage or cookies..Basically we need to get information stored in browser after logging in  to bypass.here token is stored in LocalStorage hence localStorage.setItem is used
    }, token );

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
       
    for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderID.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
        }
    }
        
        const orderIdDetails = await page.locator(".col-text").textContent();
        await page.pause();
        console.log('orderIdDetails:  ',orderIdDetails);
        expect(orderID.includes(orderIdDetails)).toBeTruthy();

}
);
