import { expect } from "@playwright/test";

export class ArrowPage
{
    purchaseOderLink = "//a[text()='New Purchase Order']";
    newQuoteLink = "//a[text()='New Quote']";
    newinvoiceLink = "//a[text()='New Invoice']";
    newSalesOrderLink = "//a[text()='New Sales Order']";
    page: any;

    constructor(page: any) {
        this.page = page;
    }
    async selectitem(itemname:string){
        if(itemname==="New Purchase Order"){
            await this.page.locator(this.purchaseOderLink).click();
        }
        else if(itemname==="New Quote"){
            await this.page.locator(this.newQuoteLink).click();
        }
        else if(itemname==="New Invoice"){
            await this.page.locator(this.newinvoiceLink).click();
        }
        else if(itemname==="New Sales Order"){
            await this.page.locator(this.newSalesOrderLink).click();
        }
    }
    async verifyarrowlist(){
     //verify the list of items in the arrow menu
await expect(
    this.page.locator('tr td').getByText('New Vendor', { exact: true })
).toBeVisible();

await expect(
    this.page.locator('tr td').getByText('New PriceBook', { exact: true })
).toBeVisible();

await expect(
    this.page.locator('tr td').getByText('New Sales Order', { exact: true })
).toBeVisible();
await expect(
    this.page.locator('tr td').getByText('New Invoice', { exact: true })
).toBeVisible();
await expect(
    this.page.locator('tr td').getByText('New Quote', { exact: true })
).toBeVisible();

}

}