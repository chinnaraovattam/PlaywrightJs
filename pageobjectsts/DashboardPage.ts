import { expect, type Locator, type Page } from '@playwright/test';

interface DashboardPageLocators{
    products : Locator;
    productsText : Locator;
    cart: Locator;
    orders: Locator;

}

export class DashboardPage implements DashboardPageLocators
{
    page : Page
    products : Locator;
    productsText : Locator;
    cart: Locator;
    orders: Locator;
constructor(page: Page)
{
    this.page = page;
    this.products = page.locator(".card-body");
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
}

async searchProductAddCart(productName: string)
{       
    await this.products.first().waitFor();
    const titles= await this.productsText.allTextContents();
    console.log(titles);
    const count = await this.products.count();
  

    for(let i =0; i < count; ++i)
    {
    const text : string = (await this.products.nth(i).locator("b").textContent()) ?? "";
    if(text.trim() === productName)
    {
        //add to cart
        await this.products.nth(i).locator("text= Add To Cart").click();
        break;
     }
    }
    await this.cart.click()
    await this.page.waitForLoadState('networkidle');
}

async navigateToCart()
{
    await this.cart.click();
}

async navigateToOrders()
{
    await this.orders.click();
}


}