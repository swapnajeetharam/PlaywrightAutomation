import { custom_test } from "../utils/fixtures";
const fakePayLoadOrder={data:[],message:"No Orders"};

//browser sends request--> API gives response --->{}---> response renders on browser
custom_test("Network response Intercept", async ({ LoggedInPage }) =>
    {
        await LoggedInPage.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
             async route => {
                const response = await route.fetch();
                await route.fulfill({ json: fakePayLoadOrder });
        }
    );
    await LoggedInPage.locator("button[routerlink*='myorders']").click();
    await LoggedInPage.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*');
    console.log(await LoggedInPage.locator(".mt-4").textContent());

    }
);