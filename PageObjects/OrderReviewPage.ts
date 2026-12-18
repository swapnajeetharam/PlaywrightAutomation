import { Page,expect,Locator } from "@playwright/test";

export class OrderReviewPage{
    country:Locator;
    creditcardnum:Locator;
    cvv:Locator;
    nameoncard:Locator;
    expirymonth:Locator;
    expirydate:Locator;
    ordersubmitbtn:Locator;
    dropdownmatch:Locator;
    successOrdConrm:Locator;
    orderId:Locator;
    emailId:Locator;
  
    constructor(page:Page){
        this.country=page.locator("[placeholder*='Country']");
        this.creditcardnum=page.locator("input[value='4542 9931 9292 2293']");
        this.cvv=page.locator('.field.small').filter({ hasText: 'CVV Code' }).locator('input');
        this.nameoncard=page.locator(".field").filter({hasText:'Name on Card '}).locator('input');
        this.expirymonth=page.locator('select.input.ddl').nth(0); 
        this.expirydate= page.locator('select.input.ddl').nth(1); 
        this.ordersubmitbtn=page.locator('.action__submit');
        this.dropdownmatch=page.locator("section.ta-results");
        this.successOrdConrm=page.locator('.hero-primary');
        this.orderId=page.locator('label.ng-star-inserted');
        this.emailId = page.locator(".user__name [type='text']").first();
  }

    async addCreditCardDetail(cvv:string,nameoncard:string){
        await expect( this.creditcardnum).toHaveValue('4542 9931 9292 2293');
        console.log('Credit card number verified successfully');
        await this.cvv.fill(cvv);
        await this.expirymonth.selectOption('12');         
        await this.expirydate.selectOption({index:30});
        await this.nameoncard.fill(nameoncard);
    }

    async VerifyEmailId(username: string)
    {
    await expect(this.emailId).toHaveText(username);
    }   

    async searchCountryAndSelect(){
        await this.country.pressSequentially('ind',{delay:150});
        await this.dropdownmatch.waitFor();
        const optionsCount = await this.dropdownmatch.locator("button").count();
        for(let i=0;i<optionsCount;++i){

            const text =await  this.dropdownmatch.locator("button.ta-item").nth(i).textContent();
            if(text === ' India'){
                await  this.dropdownmatch.locator("button.ta-item").nth(i).click();
                break;
            }
        }
    }
   
    async SubmitAndGetOrderId(){
        await this.ordersubmitbtn.click(); 
        await expect(this.successOrdConrm).toHaveText(" Thankyou for the order. ");
        const orderID = (await this.orderId.textContent())?.split(" ")[2];
        console.log("Order ID:", orderID);
        return orderID;
    }
}