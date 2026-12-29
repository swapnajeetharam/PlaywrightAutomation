import {test,expect} from '@playwright/test';
import { POManager } from '../PageObjects/POManager';
import testdata from '../utils/ClientAppPO_TestData.json';
import { customTest } from '../utils/TestBase_Testdata_Fixture';

for(const data of testdata)
{
test(`Browser context - login ${data.product_name}`, async ({ browser })=>{

    const context=await browser.newContext();
    const page=await context.newPage();
     const products= page.locator(".card-body");
        
    const poManager=new POManager(page);

    const login_Page=poManager.getLoginPage();
    await login_Page.goTo();
    await login_Page.validLogin(data.username,data.password);

    const dashboardPage= poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.product_name);
    await dashboardPage.navigateToCart();
    
    const cartPage= poManager.getCartPage();
    cartPage.getProductLocator(data.product_name);
    await cartPage.VerifyProductIsDisplayed(data.product_name);
    await cartPage.Checkout();

    const ordersReviewPage=poManager.getOrdersReviewPage();
    await ordersReviewPage.addCreditCardDetail(data.cvv,data.nameOnCard);
    await ordersReviewPage.VerifyEmailId(data.username);
    await ordersReviewPage.searchCountryAndSelect();
    const orderId=await ordersReviewPage.SubmitAndGetOrderId();
    console.log('orderId:',orderId);
    if (!orderId) {
        throw new Error('Order submission did not return an order ID.');
    }

    const ordersHistoryPage=poManager.getOrdersHistoryPage();
    await ordersHistoryPage.navigateToMyorders();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    await ordersHistoryPage.getOrderId();
}
);}

customTest('Login and verify dashboard through testdata fixture',async({page,TestDataforOrder})=>
    {
    const poManager=new POManager(page);

    const login_Page=poManager.getLoginPage();
    await login_Page.goTo();
    await login_Page.validLogin(TestDataforOrder.username,TestDataforOrder.password);
    const dashboardPage= poManager.getDashboardPage();
})