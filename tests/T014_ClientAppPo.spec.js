
const { expect } = require("@playwright/test");
const { POManager } = require("../pageobjects/POManager");
const { customtest } = require("../Testdata/test-base")


customtest("Client App login ", async ({ page, testDataForOrder }) => {
   
     const poManager = new POManager(page);
     const loginPage = poManager.getLoginPage();
     const dashboardPage = poManager.getDashboardPage();
     const cartPage = poManager.getCartPage();
     const ordersReviewPage = poManager.getOrdersReviewPage();
     const ordersHistoryPage = poManager.getOrdersHistoryPage();


     await loginPage.goTo();
     await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);
     
     await dashboardPage.searchProductAddCart(testDataForOrder.productName);
     await dashboardPage.navigateToCart();

    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.checkout();

    await ordersReviewPage.checkoutProcess(testDataForOrder.card,testDataForOrder.cvv,testDataForOrder.nameOnCard,testDataForOrder.coupon)
    await ordersReviewPage.searchCountryAndSelect(testDataForOrder.username,"ind","India");
   const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);

   await dashboardPage.navigateToOrders();
   
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
     
 });
