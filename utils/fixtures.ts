import {test as base, expect, type Page,request} from '@playwright/test';
const loginPayload = {userEmail: "meerabaimom@gmail.com", userPassword: "Meera@123"};
const orderCreationPayload={orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let orderID: string;
let token: string;

/* another way of extend fixtures  
// Define fixture type
type MyFixtures = {
    loggedInPage: Page;
    createOrder: string;
};
export const custom_test = base.extend<MyFixtures>({*/


//extending original test behviour with fixtures
export const custom_test = base.extend<{ LoggedInPage: Page; createOrder: {orderID:string;token:string}; testDataForOrder: { productName: string; userEmail: string; password: string } }>({
    LoggedInPage: async({ browser }, use)=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await  page.locator("#userEmail").fill("meerabaimom\@gmail.com");
    await  page.locator("#userPassword").fill("Meera@123");
    await page.locator("input#login").click();
    await page.waitForLoadState("networkidle");
    await use(page);

    //tear down- closing all the connections including DB , browser etc
    await context.close();

    },

    createOrder: async( {}, use)=>{
        const apiContext= await request.newContext();
            const loginResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data:loginPayload
            })
        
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
                const orderIDResponse= await orderIDcrtnResponse.json();
                console.log(orderIDResponse);
                orderID=  orderIDResponse.orders[0];
                console.log(orderID);
                await use({orderID,token});
                //tear down
                await apiContext.dispose();
    },

    //data
    testDataForOrder:{
        productName : 'ADIDAS ORIGINAL',
        userEmail:'meerabaimom@gmail.com',
        password:'Meera@123'
    }

}
);

export { expect };
