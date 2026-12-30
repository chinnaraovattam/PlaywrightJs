const { test: base, expect, request } = require('@playwright/test');

const loginPayLoad = {userEmail:"anshikaw@gmail.com",userPassword:"Learning@830$3mK3"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

exports.customtest = base.extend({
 authenticatedPage: async ({ browser }, use) =>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(loginPayLoad.userEmail);
    await page.getByPlaceholder("enter your passsword").fill(loginPayLoad.userPassword);
   await page.getByRole("button",{name:"Login"}).click();
   await page.waitForLoadState('networkidle');
   //memory ingession to page
   await use(page);
   await context.close();
},

createOrder: async({}, use) =>
{
  //Login API
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
      {
          data:loginPayLoad
      })//200,201,
      expect(loginResponse.ok()).toBeTruthy();
  
      const loginResponseJson = await loginResponse.json();
  
      const token = loginResponseJson.token;
      console.log(token);
   
      //Create Order API
      const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
      {
          //script memory ingession to page > toke from previous test
          data : orderPayLoad,
          headers:{
                      'Authorization' : token,
                      'Content-Type'  : 'application/json'
                  },
      })
  
      const orderResponseJson = await orderResponse.json();
      console.log(orderResponseJson);
      const orderId = orderResponseJson.orders[0];

      //memory ingession 
     await use({token,orderId});
      await apiContext.dispose();
},
testDataForOrder :{
   productName : 'zara coat 3',
    userEmail: 'rahulshettyw@gmail.com',
     userPassword: 'Learning@830$3mK3' 
}

})