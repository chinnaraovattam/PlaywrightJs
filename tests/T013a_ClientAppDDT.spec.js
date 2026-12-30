
const { test, expect } = require("@playwright/test");
const { POManager } = require("../pageobjects/POManager");
//Json -> String -> js object
const data = JSON.parse(JSON.stringify(require("../Testdata/placeorderTestData.json")));

for(const dataset of data)
{
test(`Client App login ${dataset.productName}`, async ({ page }) => {
   
     const poManager = new POManager(page);
     const loginPage = poManager.getLoginPage();
     const dashboardPage = poManager.getDashboardPage();
     const cartPage = poManager.getCartPage();
     const ordersReviewPage = poManager.getOrdersReviewPage();
     const ordersHistoryPage = poManager.getOrdersHistoryPage();


     await loginPage.goTo();
     await loginPage.validLogin(dataset.username, dataset.password);
     
     await dashboardPage.searchProductAddCart(dataset.productName);
     await dashboardPage.navigateToCart();

    await cartPage.VerifyProductIsDisplayed(dataset.productName);
    await cartPage.checkout();

    await ordersReviewPage.checkoutProcess(dataset.card,dataset.cvv,dataset.nameOnCard,dataset.coupon)
    await ordersReviewPage.searchCountryAndSelect(dataset.username,"ind","India");
   const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);

   await dashboardPage.navigateToOrders();
   
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
     
 });
}