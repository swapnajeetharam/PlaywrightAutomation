import {test,expect} from '@playwright/test';
let webContext;

test.beforeAll(async({ browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();

    const userEmail=page.locator("#userEmail");
    const signIn=page.locator("input#login");
    await page.goto("https://rahulshettyacademy.com/client");
    await  userEmail.fill("meerabaimom\@gmail.com");
    await  page.locator("#userPassword").fill("Meera@123");
    await signIn.click();
    await page.waitForLoadState('networkidle');

    await context.storageState({path:'state.json'});

    webContext = await browser.newContext({storageState:'state.json'});
});

test("test case 1 - Bypass login with storage state json details", async ()=>{
    const product_name="ZARA COAT 3";
    

    const page= await webContext.newPage(); 
     await page.goto("https://rahulshettyacademy.com/client");
    const products= page.locator(".card-body");    
    //await page.waitForLoadState("networkidle");//waits untill all the service calls are made to ensure page is completly loaded
    //networkidle may not work in somecases, hence waitFor() is choosen, 
    // But waitFor works upon single element , but .card-body b return 8 element hence first() is added

   
    await page.locator(".card-body b").first().waitFor();
    
    const titles =await page.locator(".card-body b").allTextContents();    
    console.log('product titles:',titles);
   
    const count_product=await products.count();
    console.log('number of products:',count_product);  

    for(let i =0;i<count_product;i++){
        if(await products.nth(i).locator("b").textContent()===product_name){
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click(); 
    await page.locator("div li").first().waitFor();
    const bool=await page.locator("h3:has-text('Zara Coat 3')").isVisible();
    console.log('is Zara Coat 3 available is cart',bool);
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    //verify in final payment page  Credit card payment method is selected by default
    const credit_card= page.locator(".payment__type--cc")
    await expect(credit_card).toBeVisible();
    await expect(credit_card).toContainText("Credit Card");
    await expect(credit_card).toHaveClass(/active/);

    //autosuggestive dropdown
    //can use getByPlaceHolder method for element location
    await page.locator("[placeholder*='Country']").pressSequentially('ind',{delay:150});
    const dropdownmatch=page.locator("section.ta-results");
    await dropdownmatch.waitFor();
    const options = dropdownmatch.locator("button.ta-item");
    const optionsCount = await options.count();
    for(let i=0;i<optionsCount;++i){

        const text =await  dropdownmatch.locator("button.ta-item").nth(i).textContent();
        if(text === ' India'){
            await  dropdownmatch.locator("button.ta-item").nth(i).click();
            await expect(page.locator("[placeholder*='Country']")).toHaveValue("India");
            break;
        }
    }
    /*await page.screenshot({
                path: 'screenshots/dropdown.png',
                fullPage: true
            });*/
    //other fields validation in same "place order" page
    const creditcardnum=  page.locator("input[value='4542 9931 9292 2293']");
    await expect( creditcardnum).toHaveValue('4542 9931 9292 2293');
    console.log('Credit card number verified successfully');

    //above 2 step can be replaced as 
    // expect(page.locator('input.input.txt').filter({has: page.locator('[value="4542 9931 9292 2293"]')}));
   
    await page.locator('.field.small').filter({ hasText: 'CVV Code' }).locator('input').fill('666');
       
    await page.locator('select.input.ddl').nth(0).selectOption('12');
    await expect(page.locator('select.input.ddl').nth(0)).toHaveValue('12');
        
    await page.locator('select.input.ddl').nth(1).selectOption({index:30});
    await expect(page.locator('select.input.ddl').nth(1)).toHaveValue('31');

    await page.locator(".field").filter({hasText:'Name on Card '}).locator('input').fill("Swapna");
    await page.locator('.action__submit').click(); 

    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    const orderId=await page.locator('label.ng-star-inserted').textContent();
    console.log("successfully submitted an order",orderId)
    
    await page.locator("label[routerlink='/dashboard/myorders']").click();
     await page.locator("tbody").waitFor();
    await expect(page.locator("h1.ng-star-inserted")).toHaveText("Your Orders");
    console.log("Your Orders title is verified");

    const orderID_extr=orderId?.split(" ");
    const orderID_final=orderID_extr[2];
    console.log('order id  without space and | symbol :',orderID_final);

    /*
    const orderID_row = page.locator("tr").filter({ hasText: orderID_final });
    console.log(await orderID_row.count());
    console.log(await orderID_row.textContent());
    await expect(orderID_row).toContainText(orderID_final);
    await page.pause();*/
    const rows=page.locator("tbody tr");
       
    for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderID_final.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
        }
    }
        
        const orderIdDetails = await page.locator(".col-text").textContent();
        console.log('orderIdDetails:  ',orderIdDetails);
        expect(orderID_final.includes(orderIdDetails)).toBeTruthy();

}
);

test("test case 2- same new browser context--webContext", async ()=>{

    const product_name="ZARA COAT 3";
    const page= await webContext.newPage(); 
     await page.goto("https://rahulshettyacademy.com/client");
    const products= page.locator(".card-body");    
    //await page.waitForLoadState("networkidle");//waits untill all the service calls are made to ensure page is completly loaded
    //networkidle may not work in somecases, hence waitFor() is choosen, 
    // But waitFor works upon single element , but .card-body b return 8 element hence first() is added

   
    await page.locator(".card-body b").first().waitFor();
    
    const titles =await page.locator(".card-body b").allTextContents();    
    console.log('product titles:',titles);
});