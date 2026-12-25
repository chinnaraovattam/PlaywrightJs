// https://rahulshettyacademy.com/client/#/auth/login    


const { test, expect } = require("@playwright/test");

test('Login ecommerce tests 1 waitForLoadState()', async ({page}) =>
{
const userName = page.locator('#userEmail');
const userPswd = page.locator("#userPassword");
const signIn = page.locator("#login");
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await userName.fill("chinnarao.vattam@gmail.com");
await userPswd.fill("Lohit@5412");
await signIn.click();
//first from list   class and number of links (a) in it
const cardTitiles = page.locator(".card-body b");
//arry of list
const allTitles = await cardTitiles.allTextContents();
console.log(allTitles);
//above results are >>   ✓  1 [chromium] › tests\T002_ecommerce.spec.js:6:6 › Login ecommerce tests (6.7s)
// []         1 passed (9.3s)
//to handle it use waitForLoadState('networkidle') method, it amy fail in Mac 
await page.waitForLoadState('networkidle')
//   or waitFor()  >> it only work if it return only one eliment, so use .first(),  .last()  etc
const titles = await cardTitiles.allTextContents();
console.log(titles);
// [ 'ADIDAS ORIGINAL', 'ZARA COAT 3', 'iphone 13 pro' ]
await cardTitiles.first().textContent();
//second from list
await cardTitiles.nth(1).textContent();
});


test('Login ecommerce tests 2 waitFor()', async ({page}) =>
{
const userName = page.locator('#userEmail');
const userPswd = page.locator("#userPassword");
const signIn = page.locator("#login");
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await userName.fill("chinnarao.vattam@gmail.com");
await userPswd.fill("Lohit@5412");
await signIn.click();
//  waitForLoadState('networkidle')  or waitFor()  >> it only work if it return only one eliment, so use .first(),  .last()  etc
await page.locator(".card-body b").first().waitFor();
const titles = await page.locator(".card-body b").allTextContents();
console.log(titles);
// [ 'ADIDAS ORIGINAL', 'ZARA COAT 3', 'iphone 13 pro' ]
});


test('Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "chinnarao.vattam@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Lohit@5412");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
 })

 test('Static dropdowns -> Select, Radio button, Check box and blinking text', async ({ page }) => {
   const email = "chinnarao.vattam@gmail.com";
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const userName = page.locator('#username');
   const userPswd = page.locator("[type='password']");
   const signIn = page.locator("#signInBtn");
   await userName.fill(email);
   await userPswd.fill("Lohit@5412");


   //Static dropdowns -> Select 
   const dropdown = page.locator("select.form-control");
   await dropdown.selectOption("stud");
   //await dropdowm.selectOption("consult");
   await page.pause()


   //Radio button with validation
   await page.locator(".radiotextsty").last().click();
   await page.locator("#okayBtn").click();
   // assertion for radio button checked > toBeChecked() 
   await expect(page.locator(".radiotextsty").last()).toBeChecked()
   //or isChecked() > boolen    >> usefull for waiting for next action or for log
   console.log(await page.locator(".radiotextsty").last().isChecked());
   
   
   //Check box with validation
   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeChecked();
   await page.locator("#terms").uncheck();
   expect(await page.locator("#terms").isChecked()).toBeFalsy();
  

   //Blinking text > expect(locator).toHaveAttribute('type', 'text');
   const documentLink = page.locator("[href*='documents-request']");
   await expect(documentLink).toHaveAttribute('class', 'blinkingText');
   await signIn.click();
  })

  //using here the browser context concept to define the browser for number of windows
   test.only('Child window handle, moving b/n windows', async ({ browser }) => {
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   //Blinking text > expect(locator).toHaveAttribute('type', 'text');
   const documentLink = page.locator("[href*='documents-request']");

   // context for window 2  (asynchronus call making here synchronous )
   //dont put await for waitForEvent() such that it is ON until the link clicked and open new page
   const [newPage]= await Promise.all([
    context.waitForEvent('page'), //******Listen for any new page pending, rejected, fulfilled
    documentLink.click(),// new page is opened
   ]) //once all promises are fulfilled , the cursor move out of arry to execute next step  on new page
   const text = await newPage.locator("[href*='mentor@rahulshettyacademy.com']").textContent();
   console.log(text);
   const arryText = text.split("@")
   const domain = arryText[1].split(" ")[0];
   console.log(domain);

   //Move cursor back to the first window
   const userName = page.locator('#username');
   const userPswd = page.locator("[type='password']");
   const signIn = page.locator("#signInBtn");
   await userName.fill(domain);
   await userPswd.fill("Lohit@5412");
   await signIn.click();
  //wait until this locator shown up page
  //textContent()  can get/grab text content only when the text attached to the DOM
  page.locator("[style*='block']").textContent();
  await expect(page.locator("[style*='block']")).toContainText('Incorrect');
  //To get the text entered/altered after the DOM loaded like text in text box enterd by user or programatically
  //textContent() wont work, so we have to use valueInput()
  console.log("The entered value is >>"+ await userName.inputValue());
  })