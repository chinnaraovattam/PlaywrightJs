const {expect} = require('@playwright/test');
const { customtest } = require("../Utils/fixtures.spec.js");

 
//create order is success
customtest('@API Place the order', async ({ page, createOrder}) =>
{
    page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, createOrder.token );
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
   
        // **** Table : Rows : Colums  ****
        await page.locator("tbody").waitFor();  
    await page.locator("tbody tr").filter({hasText : createOrder.orderId}).getByRole("button",{name: "View"}).click();
      
       const orderIdDetails = await page.locator(".col-text").textContent();
    //const orderIdDetails = await Page.getByText(createOrder.orderId).first().textContent();
    await expect(page.getByText(createOrder.orderId).first()).toBeVisible();
    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
  
       

});
 
