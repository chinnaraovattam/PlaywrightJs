//test browser-> .json , cart-,order, orderdetails,orderhistory
const { test, expect } = require('@playwright/test');
let webContext;
 
/* StorageState >> execute a set of functions and store all those executional properties  like created session, 
 cookies, context data etc(like 30 plus various settings data) into a json. 
 Inject the json into browser when we perform next time for the further functionality like 
cart order, order details or oder history */

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("rahulshettyw@gmail.com");
    await page.locator("#userPassword").fill("Learning@830$3mK3");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');

    //storageState
    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
  
});

 
test('@Client App login 1', async () => {    
    const productName = 'ZARA COAT 3';

    const page = await webContext.newPage();

    await page.goto("https://rahulshettyacademy.com/client");

    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    
    });

    test('@Smoke login 2', async () => {    
    const productName = 'ZARA COAT 3';

    const page = await webContext.newPage();

    await page.goto("https://rahulshettyacademy.com/client");

    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    
    });



 
  
 
