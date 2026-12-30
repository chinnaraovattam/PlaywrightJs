class DashboardPage
{
constructor(page)
{
    this.page = page;
    this.products = page.locator(".card-body");
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
}

async searchProductAddCart(productName)
{       
    await this.products.first().waitFor();
    const titles= await this.productsText.allTextContents();
    console.log(titles);
    const count = await this.products.count();
  

    for(let i =0; i < count; ++i)
    {
    const text = await this.products.nth(i).locator("b").textContent();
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
module.exports = {DashboardPage};