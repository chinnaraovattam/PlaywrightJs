const { test, expect } = require("@playwright/test");

/* 
getByPlaceholder (and other "getBy" locators like getByRole, getByText) are Playwright's 
text-based locators. These locators are generally more robust and less prone to breaking 
when underlying HTML structure or specific attributes (like id or class) change, 
as they rely on user-facing attributes like placeholder text, visible text, or ARIA roles.

 these are more resilient to changes in the id attribute
*/
test('PW Locators : getByLabel,getByPlaceholder, getByRole, getByText, Chain-filter ', async ({page}) =>
{
await page.goto("https://rahulshettyacademy.com/angularpractice/");
//check box   by label > getByLabel
await page.getByLabel("Check me out if you Love IceCreams!").check();
//Radio buttion    by label > getByLabel
await page.getByLabel("Student").check();
//select   by label  > getByLabel
await page.getByLabel("Gender").selectOption("Male");
// by getByPlaceholder
await page.getByPlaceholder("Password").fill("Lohit@5412");
// by getByRole
await page.getByRole("button",{name : 'Submit'}).click()
// by getByText
await page.getByText("Success! The Form has been submitted successfully!").isVisible();
await page.getByRole("link",{name : 'Shop'}).click()
//Filter   & Chaining 
await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
          //getByRole('link', { name: 'Nokia Edge' })

// locator (css)
});

test.skip('PW Locators :  ', async ({page}) =>
{
await page.goto("https://rahulshettyacademy.com/angularpractice/");
//check box   by label > getByLabel
await page.getByLabel("Check me out if you Love IceCreams!").check();
//Radio buttion    by label > getByLabel
await page.getByLabel("Student").check();
//select   by label  > getByLabel
await page.getByLabel("Gender").selectOption("Male");
// by getByPlaceholder
await page.getByPlaceholder("Password").fill("Lohit@5412");
// by getByRole
await page.getByRole("button",{name : 'Submit'}).click()
// by getByText
await page.getByText("Success! The Form has been submitted successfully!").isVisible();
await page.getByRole("link",{name : 'Shop'}).click()
//Filter   & Chaining 
await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
          //getByRole('link', { name: 'Nokia Edge' })

// locator (css)
});

test('Client App login : PW Locators', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "chinnarao.vattam@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Lohit@5412");
   await page.getByRole("button",{name:"Login"}).click();
  // wait for cats to load
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   //Chaining with filter 
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add to Cart"}).click();
   
    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();
    // .isVisible();   not has auto wait, so have to make wait
    await page.locator("div li").first().waitFor();
    //playwright special locators with tag text
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();   
    await page.getByRole("button",{name:"Checkout"}).click();

    await page.locator("input[type='text'][class='input txt text-validated']").fill("4542993192924242")
    //const creditCardInput = page.locator('.field').filter({ has: page.locator('.title', { hasText: 'Credit Card Number' }) }).locator('input');
    //await creditCardInput.fill('4542 9931 9292 2293');
    await page.locator(".ddl").first().selectOption("07");
    await page.locator(".ddl").nth(1).selectOption("29");
   /* const cvvInput = page.locator('.field')
    .filter({ has: page.locator('.title', { hasText: 'CVV Code' }) }).locator('input');
    await cvvInput.fill('123');*/
    await page.locator("input[type='text'][class='input txt']").first().fill("234")
    await page.locator("input[type='text'][class='input txt']").nth(1).fill("Chinnarao vattam");

    await page.locator("input[name=coupon]").fill("rahulshettyacademy");
    await page.getByRole('button', { name: 'Apply Coupon' }).click();
    //chain css   : ".class [attribute='value']" : eg:  ".user__name [type='text']"    
    await expect(page.getByText("chinnarao.vattam@gmail.com").first()).toHaveText(email);

    // **********  auto suggest dropdown/serach functionalit   *******
    // PressSequancially() with delay  - auto suggession text box
    //Cant just fill/type/paste the required full text, Have to give letter by letter to get the auto suggessions
    await expect(page.getByPlaceholder("Select Country")).toBeEditable();
    await page.getByPlaceholder("Select Country").click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind",{ delay:150 });
    await page.locator(".ta-results").waitFor();
    await page.getByRole('button',{name:"India"}).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    // Order confirmation page
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
    //chain css  : " .css .css"
    const referenceOrderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("The order reference id for the purchase is :",referenceOrderId.split(" ")[2])
    
    //check the purchased orders   for the current order
    //await page.locator('button[routerlink*="myorders"]').click();
    await page.getByRole("listitem").getByRole("button",{name:"ORDERS"}).click();

    // **** Table : Rows : Colums  ****
    await page.locator("tbody").waitFor();  
    const rowsText = await page.locator("tbody tr th").first().textContent();
    expect(referenceOrderId.split(" ")[2]).toEqual(rowsText);
    //await expect(rows.textContent()).toBeVisible();
    await page.locator("tbody tr").first().getByRole("button").first().click(); 
    //await rows.nth(i).locator("button").first().click();

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(referenceOrderId.includes(orderIdDetails)).toBeTruthy();
   //Assert all other  detils

    //await page.pause();
    
 })


 

 