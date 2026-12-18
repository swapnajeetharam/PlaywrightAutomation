import type { Page } from '@playwright/test';
import {LoginPage} from './LoginPage';
import {DashboardPage}  from './DashboardPage';
import {CartPage} from './CartPage';
import {OrdersHistoryPage}  from './OrdersHistoryPage';
import {OrderReviewPage} from './OrderReviewPage';

export class POManager
{
page: Page;
loginPage: LoginPage;
dashboardPage:DashboardPage;
cartPage:CartPage;
ordersHistoryPage:OrdersHistoryPage
ordersReviewPage:OrderReviewPage;

constructor(page: Page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.ordersReviewPage = new OrderReviewPage(this.page);
    this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    
}

getLoginPage()
{
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashboardPage()
{
    return this.dashboardPage;
}

getOrdersHistoryPage()
{
    return this.ordersHistoryPage;
}

getOrdersReviewPage()
{
    return this.ordersReviewPage;
}
}
