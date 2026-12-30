const { test, expect } = require("@playwright/test");
const {customtest} = require('../Utils/fixtures.js');
const fakePayLoadOrders = { data: [], message: "No Orders" };
 
 //1. Intercepting request
test('Security/Intercepting request', async ({ page }) => {
  
     //Browser send request->{}-> API gives response ->-> Response renders on browser 
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("anshikaw@gmail.com");
    await page.locator("#userPassword").fill("Learning@830$3mK3");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
 
    await page.locator("button[routerlink*='myorders']").click();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    //Intercepting request level by override
    route=> route.continue({url : "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"}) );
    await page.locator("button:has-text('View')").first().click();
    await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
 
})


customtest("@API 2. Network Response Intercept", async({authenticatedPage})=>
{
     //Browser send request-> API gives response ->{}-> Response renders on browser
     await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
 
         const response = await route.fetch();
         await route.fulfill({response, json : fakePayLoadOrders });
        }
     );
      await authenticatedPage.locator("button[routerlink*='myorders']").click();
 
     await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
      console.log(await authenticatedPage.locator(".mt-4").textContent());
  
});

