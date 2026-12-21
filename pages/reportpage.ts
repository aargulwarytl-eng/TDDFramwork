import { expect } from "@playwright/test";


export class ReportPage
{
   linkaccountcontact="//a[text()='Account and Contact Reports']";
   dashboardlink="//a[text()='Dashboard']";
    


    page: any;

    constructor(page: any) {
        this.page = page;
    }
    async navigateToAccountContactReportsPage() {
        await this.page.locator(this.linkaccountcontact).click();
        const link=this.page.getByRole('link', { name: 'Contacts by Accounts' });
        await expect(link).toBeVisible();
        await link.click();
    }
     // Dashboard navigation
    async openDashboard() {

       // await this.page.locator(this.dashboardlink).click();
      await this.page.getByRole('link', { name: 'Dashboard' }).nth(1).click();
        

    }
}