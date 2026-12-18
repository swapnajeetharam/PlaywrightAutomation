import { Locator, Page } from "@playwright/test";

export class DashboardPage{
    products: Locator;
    productsText: Locator;
    cartLink:Locator;
    page:Page;

    constructor(page:Page){
        this.page=page;        
        this.products=page.locator(".card-body");
        this.productsText=page.locator(".card-body b");
        this.cartLink=page.locator("[routerlink*='/dashboard/cart']");
    }

    async searchProductAddCart(product_name: string){
        const titles =await this.productsText.allTextContents();    
        console.log(titles);
        const count_product=await this.products.count();
        const product = this.products.filter({has: this.page.locator('b').filter({ hasText: product_name })});
        await product.locator("text=Add To Cart").click();
      }

    async navigateToCart(){
         await this.cartLink.click(); 
    }

}