import { expect } from "@playwright/test";


export class DashboardPage
{
   linkaccountcontact="//a[text()='Account and Contact Reports']";
    


    page: any;

    constructor(page: any) {
        this.page = page;
    }
   
    async verifyFourCharts() {


     //Verify four chart panels render
await expect(
    this.page.locator('tr td').getByText('Pipeline By Sales Stage', { exact: true })
).toBeVisible();
await this.page.locator("(//a[text()='Refresh'])[1]").click();


await expect(
    this.page.locator('tr td').getByText('Pipeline By Month By Outcome', { exact: true })
).toBeVisible();
//await this.page.locator("(//a[text()='Refresh'])[1]").click();
await expect(
    this.page.locator('tr td').getByText('All Opportunities By Lead Source By Outcome', { exact: true })
).toBeVisible();
await expect(
    this.page.locator('tr td').getByText('All Opportunities By Lead Source', { exact: true })
).toBeVisible();

}
}