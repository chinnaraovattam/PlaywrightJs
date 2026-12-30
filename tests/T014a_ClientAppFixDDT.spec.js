
const { test, expect } = require("@playwright/test");
const { POManager } = require("../pageobjects/POManager");
//Json -> String -> js object
const data = JSON.parse(JSON.stringify(require("../Testdata/placeorderTestData.json")));
//fixture
const { customtest } = require("../Testdata/test-base")

 /*test files will trigger paralell
 Individual tests in the files will run in sequence
 if you wish to run indivdual file tests run in parelell >> test.describe.configure({mode: 'parallel'});
*/

test.describe.configure({mode: 'parallel'});
//test.describe.configure({mode: 'serial'});   >> when the test are inter-dependet
//serial mode: if one dependet test fail, it skips the rest of the scripts in the sequence of flow and saves the execution time
for(const dataset of data)
{
test(`@Web Client App login ${dataset.productName}`, async ({ page }) => {
   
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

//tags
customtest("@Web Client App login ", async ({ page, testDataForOrder }) => {
   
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

