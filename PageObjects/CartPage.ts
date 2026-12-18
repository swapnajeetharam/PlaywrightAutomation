import { Locator, Page ,expect} from "@playwright/test";
export class CartPage{
    page: Page;
    cartProducts:Locator;
    checkout:Locator;

    constructor(page:Page){
        this.page=page;
        this.cartProducts=page.locator("div li").first();
        this.checkout=page.locator("text=Checkout");
    }

    getProductLocator(product_name: string)
     {
    return  this.page.locator("h3:has-text('"+product_name+"')");
    }

    async VerifyProductIsDisplayed(product_name:string){
        await this.cartProducts.waitFor();
        const bool =await this.getProductLocator(product_name).isVisible();
        expect(bool).toBeTruthy();
    }

    async Checkout(){
        await this.checkout.click();
    }
}