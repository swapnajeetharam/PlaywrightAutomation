import {test,expect} from '@playwright/test';
import { POManager } from '../PageObjects/POManager';

test("Browser context - login", async ({ browser })=>{

    const context=await browser.newContext();
    const page=await context.newPage();
    const product_name="ZARA COAT 3";
    const cvv='666';
    const nameOnCard='Swapna';
    const products= page.locator(".card-body");
    const username='meerabaimom\@gmail.com';
    const password='Meera@123';
    
    const poManager=new POManager(page);

    const login_Page=poManager.getLoginPage();
    await login_Page.goTo();
    await login_Page.validLogin(username,password);

    const dashboardPage= poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(product_name);
    await dashboardPage.navigateToCart();
    
    const cartPage= poManager.getCartPage();
    cartPage.getProductLocator(product_name);
    await cartPage.VerifyProductIsDisplayed(product_name);
    await cartPage.Checkout();

    const ordersReviewPage=poManager.getOrdersReviewPage();
    await ordersReviewPage.addCreditCardDetail(cvv,nameOnCard);
    await ordersReviewPage.VerifyEmailId(username);
    await ordersReviewPage.searchCountryAndSelect();
    const orderId=await ordersReviewPage.SubmitAndGetOrderId();
    console.log('orderId:',orderId);

    const ordersHistoryPage=poManager.getOrdersHistoryPage();
    await ordersHistoryPage.navigateToMyorders();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    await ordersHistoryPage.getOrderId();
}
);