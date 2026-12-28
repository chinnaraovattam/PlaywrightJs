const { expect } = require("@playwright/test");
const { customtest } = require("../Utils/fixtures.spec.js");

// 1.Storage state  2.Script injection  3.Custom fixtures
customtest('Fixtures demo', async ({ authenticatedPage, createOrder ,testDataForOrder}) => 
    {
     // Login and verify order
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.waitForLoadState("networkidle");
    await expect(authenticatedPage.getByText(createOrder.orderId).first()).toBeVisible();
    console.log(testDataForOrder.productName);

 })

 customtest('Fixtures 1', async ({ authenticatedPage, createOrder }) => 
    {
     // Login and verify order
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.waitForLoadState("networkidle");
    await expect(authenticatedPage.getByText(createOrder.orderId).first()).toBeVisible();
    const orderIdDetails =await authenticatedPage.getByText(createOrder.orderId).first().textContent();
    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();

 })