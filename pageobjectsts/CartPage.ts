import { expect, type Locator, type Page } from '@playwright/test';

interface CartPageLocators {
    cartProducts: Locator;
    productsText: Locator;
    checkoutbtn: Locator;
}

export class CartPage implements CartPageLocators {
    page: Page;
    cartProducts: Locator;
    productsText: Locator;
    checkoutbtn: Locator;
    
constructor(page: Page)
{    
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.checkoutbtn = page.locator("text=Checkout");
    }

async getProductLocator(productName: string): Promise<Locator>
{    //return this.page.locator("h3:has-text('+"productName"+')")
    return  this.page.locator( 'h3', {hasText: productName});
    //or return  this.page.locator(`h3:has-text('${product}')`);
}

async VerifyProductIsDisplayed(productName: string): Promise<void>
{   
    await this.cartProducts.waitFor({ state: 'visible' });
    await expect(this.page.getByText(productName)).toBeVisible(); 
    //const bool =await this.getProductLocator(productName).isVisible();
    // const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    //expect(bool).toBeTruthy();
}


async checkout(): Promise<void>{    
    await this.checkoutbtn.click();
}

}