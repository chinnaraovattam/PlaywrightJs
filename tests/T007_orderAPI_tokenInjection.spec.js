//import loginPayLoad from  '../Testdata/login.json';
//import orderPayLoad from  '../Testdata/orders.json';

const {test, expect, request} = require('@playwright/test');
const loginPayLoad = {userEmail:"anshikaw@gmail.com",userPassword:"Learning@830$3mK3"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

let token;
let orderId;
// test.beforeAll >> once before all   and test.beforeEach  >> once before each test 
//Fixtures & Pageobject
test.beforeAll( async()=>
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
        //script injection  > toke from previous test
        data : orderPayLoad,
        headers:{
                    'Authorization' : token,
                    'Content-Type'  : 'application/json'
                },
    })

    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    const orderId = orderResponseJson.orders[0];
});
 
 
//create order is success
test('@API Place the order', async ({page})=>
{
    page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, token );
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
 
 
    for(let i =0; i<await rows.count(); ++i)
    {
        const rowOrderId =await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails =await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 
//Verify if order created is showing in history page
// Precondition - create order