
const { test, expect } = require("@playwright/test");
const { POManager } = require("../pageobjects/POManager");


test.only('Client App login', async ({ page }) => {
   
   //test data
   const username = "chinnarao.vattam@gmail.com";
   const password = 'Lohit@5412';
   const productName = 'ZARA COAT 3';
   const card = "4542993192924242";
   const cvv = "234";
   const nameOnCard = "Chinnarao vattam";
   const coupon = "rahulshettyacademy";

     const poManager = new POManager(page);
     const loginPage = poManager.getLoginPage();
     const dashboardPage = poManager.getDashboardPage();
     const cartPage = poManager.getCartPage();
     const ordersReviewPage = poManager.getOrdersReviewPage();
     const ordersHistoryPage = poManager.getOrdersHistoryPage();


     await loginPage.goTo();
     await loginPage.validLogin(username,password);
     
     await dashboardPage.searchProductAddCart(productName);
     await dashboardPage.navigateToCart();

    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.checkout();

    await ordersReviewPage.checkoutProcess(card,cvv,nameOnCard,coupon)
    await ordersReviewPage.searchCountryAndSelect(username,"ind","India");
   const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);

   await dashboardPage.navigateToOrders();
   
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
    
 })