const { test, expect } = require("@playwright/test");

test(' Wait s : Default, Ovverride (Locally, Globally(in config file)) ', async ({page}) =>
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
// isVisible  retrun boolen value , didnt fail the execution
await page.getByText("Success! The Form has been submitted successfully!").isVisible();
//toBeVisible is assertion an dfail the flow if the assertion fail,defalut 5 sec for expect assertions
//you can override if it didt work for step level > toBeVisible({timeout: 10_000})
//you can Override Globally in config file  as expect: { timeout: 5000},
expect(page.getByText("Success! The Form has been submitted successfully!")).toBeVisible();
expect(page.getByText("Success! The Form has been submitted successfully!")).toBeVisible({timeout: 10_000});
await page.getByRole("link",{name : 'Shop'}).click()
//Filter   & Chaining 
await locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
});

//30 seconds -  Default test timeout (from config)
test('@Smoke Default, Global timeout ,customized > test level timeout and customize expect timeout ', async ({page}) =>
{
//config has 30 sec timeout, if it is not sufficiant, cutomized at test level timeout 60 sec, 
//once any page eliment takes beyond 60 sec/1 minues, test will fail
test.setTimeout(60000);
//config has 7 sec for expect , if it is not sufficiant, cutomized at test level expect timeout 9 sec, 
// where we call the below expect varaibale, it waist for 9 sec,
const slowExperct = expect.configure({timeout: 9000})
// Test level default timeout , will override the global default timeout
// it overrides all the action timeouts from config default wait except step level timeout defintions if any
page.setDefaultTimeout(9000);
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
// isVisible  retrun boolen value , didnt fail the execution
await page.getByText("Success! The Form has been submitted successfully!").isVisible();
//toBeVisible is assertion an dfail the flow if the assertion fail,defalut 5 sec for expect assertions
//you can override if it didt work for step level > toBeVisible({timeout: 10_000})
//you can Override Globally in config file  as expect: { timeout: 5000},
expect(page.getByText("Success! The Form has been submitted successfully!")).toBeVisible();
slowExperct(page.getByText("Success! The Form has been submitted successfully!")).toBeVisible();
// step level
expect(page.getByText("Success! The Form has been submitted successfully!")).toBeVisible({timeout: 10_000});
await page.getByRole("link",{name : 'Shop'}).click()
await expect(page.locator(".my-4").first()).toHaveText("Shop");
//or test level
await slowExperctexpect(page.locator(".my-4").first()).toHaveText("Shop");
//Filter   & Chaining 
await locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

});
