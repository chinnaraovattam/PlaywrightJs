
const { test, expect } = require("@playwright/test");

test.only('Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "chinnarao.vattam@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Lohit@5412");
   await page.locator("[value='Login']").click();
  // wait for cats to load
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();

   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
   // [ 'ADIDAS ORIGINAL', 'ZARA COAT 3', 'iphone 13 pro' ]
   const conut =await products.count();

   for(let i=0; i<conut; i++)
   {
    if(await products.nth(i).locator("b").textContent() === productName)
    {
     await products.nth(i).locator("text= Add to Cart").click();
     break;
    }
    }

    await page.pause();
 })