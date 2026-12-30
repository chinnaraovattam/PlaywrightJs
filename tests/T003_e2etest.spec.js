
const { test, expect } = require("@playwright/test");

test('Client App login', async ({ page }) => {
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
    const text = await products.nth(i).locator("b").textContent();
    if(text.trim() === productName)
    {
    //playwright special locators with text 
     await products.nth(i).locator("text= Add to Cart").click();
     break;
    }
    }
    await page.locator('[routerlink*="cart"]').click();
    // .isVisible();   not has auto wait, so have to make wait
    await page.locator("div li").first().waitFor();
    //playwright special locators with tag text
    const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("input[type='text'][class='input txt text-validated']").fill("4542993192924242")

    const dropdownMonth = page.locator(".ddl").first();
    await dropdownMonth.selectOption("07");
    const dropdownYear = page.locator(".ddl").nth(1);
    await dropdownYear.selectOption("29");
    await page.locator("input[type='text'][class='input txt']").first().fill("234")
    await page.locator("input[type='text'][class='input txt']").nth(1).fill("Chinnarao vattam");

    await page.locator("input[name=coupon]").fill("rahulshettyacademy");
    await page.locator("button:has-text('Apply Coupon')").click();
    //chain css   : ".class [attribute='value']" : eg:  ".user__name [type='text']"    
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    // **********  auto suggest dropdown/serach functionalit   *******
    // PressSequancially() with delay  - auto suggession text box
    //Cant just fill/type/paste the required full text, Have to give letter by letter to get the auto suggessions
    await expect(page.locator("input[placeholder*='Select Country']")).toBeEditable();
    await page.locator("input[placeholder*='Select Country']").click();
    await page.locator("input[placeholder*='Select Country']").pressSequentially("ind",{ delay:150 });
    //chain css   : ".class tag" : eg:  ".ta-results button"    to   > two steps like bellow
    const optionsCountry = page.locator(".ta-results");
    await page.locator(".ta-results").waitFor();
    const optionsCount = await optionsCountry.locator("button").count();
    for(let i=0; i< optionsCount; i++)
    {
      const Country = await optionsCountry.locator("button").nth(i).textContent();
      if(Country.trim() === "India")
      {
         await optionsCountry.locator("button").nth(i).click();
         break;
      }
    }
    await page.locator(".action__submit").click();
    
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    //chain css  : " .css .css"
    const referenceOrderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("The order reference id for the purchase is :",referenceOrderId)
    
    // check the purchased orders   for the current order
    await page.locator('button[routerlink*="myorders"]').click();

    // **** Table : Rows : Colums  ****
    await page.locator("tbody").waitFor();  
    const rows = await page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      console.log(rowOrderId.split(" ")[0])
      if (referenceOrderId.includes(rowOrderId.split(" ")[0])) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(referenceOrderId.includes(orderIdDetails)).toBeTruthy();
   //Assert all other  detils

    //await page.pause();
    
 })