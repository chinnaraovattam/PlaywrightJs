const { test, expect } = require("@playwright/test");

test('Login negetive test', async ({page}) =>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator('#username').fill("shettyacademy");
await page.locator("[type='password']").fill("Learning@830$3mK2");
await page.locator("#signInBtn").click();
page.locator("[style*='block']").textContent();
await expect(page.locator("[style*='block']")).toContainText('Incorrect');
});

test('Login positive test', async ({page}) =>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator('#username').fill("rahulshettyacademy");
await page.locator("[type='password']").fill("Learning@830$3mK2");
await page.locator("#signInBtn").click();
 });


test('Login test', async ({page}) =>
{
const userName = page.locator('#username');
const userPswd = page.locator("[type='password']");
const signIn = page.locator("#signInBtn");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await userName.fill("shettyacademy");
await userPswd.fill("Learning@830$3mK2");
await signIn.click();
//wait until this locator shown up page
page.locator("[style*='block']").textContent();
await expect(page.locator("[style*='block']")).toContainText('Incorrect');
//claer text   with fill
await userName.fill("");
await userName.fill("rahulshettyacademy");
await signIn.click();
//first from list   class and number of links (a) in it
const cardTitiles = page.locator(".card-body a");
//arry of list
const allTitles = await cardTitiles.allTextContents();
console.log(allTitles);
await cardTitiles.first().textContent();
//second from list
await cardTitiles.nth(1).textContent();
});