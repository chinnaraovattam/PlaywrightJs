const { test, expect } = require("@playwright/test");

test.only(' Hiddn boxes, Web dialogs, Frames and event listeners', async ({page}) =>
{
await page.goto("https://rahulshettyacademy.com/Automationpractice/");
//await page.goto("https://google.com");
//await page.goBack();
//await page.goForward();
await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
await page.locator("#hide-textbox").click();
await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();
//accept or ok for java dialog/popup  //dismiss or close for java dialog/popup
await page.on("dialog", dialog => dialog.accept()); 
//await page.on("dialog", dialog => dialog.dismiss()); 
await page.locator("#confirmbtn").click();
//mouse hover
await page.locator("#mousehover").hover()
//frames
//locator('iframe[name="iframe-name"]').contentFrame().getByRole('link', { name: 'NEW All Access plan' })
const framePage = page.locator("#courses-iframe").contentFrame();
// for hidden locator as below > "path:visible"
await framePage.locator("li a[href*='lifetime-access']:visible").click();
//or 
//await framePage.getByRole('link', { name: 'NEW All Access plan' }).click();
//await framePage.locator("li a[href*='lifetime-access']").click();
//await framePage.getByRole('link', { name: 'NEW All Access plan' }).click();
const numberOfSubscriber =await framePage.locator(".text h2").textContent();
console.log(numberOfSubscriber.split(" ")[1])

});
