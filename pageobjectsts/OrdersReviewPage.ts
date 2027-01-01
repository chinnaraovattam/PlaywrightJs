import { expect, type Locator, type Page } from '@playwright/test';

interface OrdersReviewPageLocator{
card : Locator ;
Expiry : Locator ;
nameAndCvv : Locator ;
coupon  : Locator ;
applyCoupon : Locator ;
userName : Locator ;
country : Locator ;
dropdown : Locator ;
placeOrder : Locator ;
orderConfirmationText : Locator ;
orderId : Locator ;

}

export class OrdersReviewPage implements OrdersReviewPageLocator {
page : Page;
card : Locator ;
Expiry : Locator ;
nameAndCvv : Locator ;
coupon  : Locator ;
applyCoupon : Locator ;
userName : Locator ;
country : Locator ;
dropdown : Locator ;
placeOrder : Locator ;
orderConfirmationText : Locator ;
orderId : Locator ;

constructor(page : Page)
{
    this.page = page;
    this.card = page.locator("input[type='text'][class='input txt text-validated']");
    this.Expiry = page.locator(".ddl");
    this.nameAndCvv = page.locator("input[type='text'][class='input txt']");
    this.coupon = page.locator("input[name=coupon]");
    this.applyCoupon = page.locator("button:has-text('Apply Coupon')");

    this.userName = page.locator(".user__name [type='text']").first();
    this.country = page.locator("[placeholder*='Country']");
    this.dropdown = page.locator(".ta-results");
    this.placeOrder = page.locator(".action__submit");
    this.orderConfirmationText = page.locator(".hero-primary");
    this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");

}

async checkoutProcess(card : string ,cvv: string, nameOnCard : string,coupon: string){
    await this.card.fill(card)
    await this.Expiry.first().selectOption("07");
    await this.Expiry.nth(1).selectOption("29");
    await this.nameAndCvv.first().fill(cvv);
    await this.nameAndCvv.nth(1).fill(nameOnCard);
    await this.coupon.fill(coupon);
    await this.applyCoupon.click(); 
    //await expect(this.country).toBeEditable();  

}

async searchCountryAndSelect(username: string,countryCode: string,countryName : string)
{
    await expect(this.userName).toHaveText(username);
    await this.country.click();
    await this.country.pressSequentially(countryCode,{delay:150});
    await this.dropdown.waitFor();
    const optionsCount = await this.dropdown.locator("button").count();
    for(let i =0;i< optionsCount; ++i)
    {
      const  text: string =  (await this.dropdown.locator("button").nth(i).textContent()) ?? "";
        if(text.trim() === countryName)
        {
           await this.dropdown.locator("button").nth(i).click();
           break;
        }
    }

}


async SubmitAndGetOrderId()
{
 await this.placeOrder.click();
 await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
 return await this.orderId.textContent();
}

}

   