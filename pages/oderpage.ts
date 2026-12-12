import { expect } from "@playwright/test";

export class OderPage
{

    purchaseOrderPageTitle = "//td[text()='Purchase Order:  ']";
    
    page: any;

    constructor(page: any) {
        this.page = page;
    }
  
    async verifypurchaseorderpage(){
    
        await expect(this.page.locator(this.purchaseOrderPageTitle)).toBeVisible();
    }
    
}