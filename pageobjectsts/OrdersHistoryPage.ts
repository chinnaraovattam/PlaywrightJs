import { expect, type Locator, type Page } from '@playwright/test';

interface OrdersHistoryPageLocator{
    ordersTable : Locator; 
    rows : Locator;
    orderdIdDetails : Locator;
}

export class OrdersHistoryPage implements OrdersHistoryPageLocator
{
    page : Page;
     ordersTable : Locator; 
    rows : Locator;
    orderdIdDetails : Locator;

constructor(page : Page)
{
this.page = page;
this.ordersTable = page.locator("tbody");
this.rows = page.locator("tbody tr");
this.orderdIdDetails =page.locator(".col-text");
}

async searchOrderAndSelect(orderId : string)
{

    await this.ordersTable.waitFor();
for(let i =0; i<await this.rows.count(); ++i)
 {
    const rowOrderId : string = (await this.rows.nth(i).locator("th").textContent()) ?? "";
    if (orderId.includes(rowOrderId.split(" ")[0]))
    {
        await this.rows.nth(i).locator("button").first().click();
        break;
    }
 }

}

async getOrderId()
{
    return await this.orderdIdDetails.textContent();
}

}

