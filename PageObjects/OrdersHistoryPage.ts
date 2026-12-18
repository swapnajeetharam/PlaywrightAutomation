import { Page,Locator,expect } from '@playwright/test';

export class OrdersHistoryPage{
    page:Page;
    myOrdersLink: Locator;
    myOrdersPage:Locator;
    rows:Locator;
    orderDetails:Locator;

    constructor(page:Page){
        this.page=page; 
        this.myOrdersLink = page.locator("label[routerlink='/dashboard/myorders']");
        this.myOrdersPage=page.locator("h1.ng-star-inserted");
        this.rows=page.locator("tbody tr");
        this.orderDetails=page.locator(".col-text");                
    }

    async navigateToMyorders(){
        await this.myOrdersLink.click();
        await this.page.locator("tbody").waitFor();
        await expect(this.myOrdersPage).toHaveText("Your Orders");
        console.log("\"Your Orders\" title is verified");
    }

    async searchOrderAndSelect(orderId:string){
        for (let i = 0; i < await this.rows.count(); ++i) {
            const rowOrderId = await this.rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await this.rows.nth(i).locator("button").first().click();
         break;
        }
    }
}
    async getOrderId(){   
        const orderIdDetails = await this.orderDetails.textContent();
        console.log('orderIdDetails:  ',orderIdDetails);
        return orderIdDetails;
    }
}