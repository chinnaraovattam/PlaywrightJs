
const { expect } = require('@playwright/test');

class CartPage{
    
constructor(page)
{    
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.checkoutbtn = page.locator("text=Checkout");
    }

 async getProductLocator(productName)
{    //return this.page.locator("h3:has-text('+"productName"+')")
    return  this.page.locator( 'h3', {hasText: productName});
    //or return  this.page.locator(`h3:has-text('${product}')`);
}

async VerifyProductIsDisplayed(productName)
{   
    await this.cartProducts.waitFor({ state: 'visible' });
    await expect(this.page.getByText(productName)).toBeVisible(); 
    //const bool =await this.getProductLocator(productName).isVisible();
    // const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    //expect(bool).toBeTruthy();
}


async checkout(){    
    await this.checkoutbtn.click();
}

}
module.exports = {CartPage};