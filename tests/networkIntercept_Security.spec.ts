import { test ,expect } from '@playwright/test';

test("security test network intercept",async({ page })=>{

    //login
    const userEmail=page.locator("#userEmail");
    const signIn=page.locator("input#login");
    
    await page.goto("https://rahulshettyacademy.com/client");
    await  userEmail.fill("meerabaimom\@gmail.com");
    await  page.locator("#userPassword").fill("Meera@123");
    await signIn.click();

    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

     await page.locator("button[routerlink*='myorders']").click();

    //network intercept--mocking request 
    //browser sends request-->{}--> API gives response  response renders on browser
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route=>
        {
          route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"})  
        }
    );    
    await page.getByRole("button",{name:'View'}).first().click();
    await expect(page.getByText('You are not authorize to view this order')).toBeVisible();
}
);