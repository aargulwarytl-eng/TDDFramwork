import { expect } from "@playwright/test";


export class DashboardPage
{
   linkaccountcontact="//a[text()='Account and Contact Reports']";
    


    page: any;

    constructor(page: any) {
        this.page = page;
    }
   
    async verifyFourCharts() {
       // const chart=this.page.locator(".body").nth(1).click();
    //     await expect(chart).toHaveCount(4);
    //     // Verify all charts are visible
    // for (let i = 0; i < 4; i++) {
    //     await expect(chart.nth(i)).toBeVisible();
    // }


     //verify the list of items in the arrow menu
await expect(
    this.page.locator('tr td').getByText('Pipeline By Sales Stage', { exact: true })
).toBeVisible();

await expect(
    this.page.locator('tr td').getByText('Pipeline By Month By Outcome', { exact: true })
).toBeVisible();

await expect(
    this.page.locator('tr td').getByText('All Opportunities By Lead Source By Outcome', { exact: true })
).toBeVisible();
await expect(
    this.page.locator('tr td').getByText('All Opportunities By Lead Source', { exact: true })
).toBeVisible();

}
}