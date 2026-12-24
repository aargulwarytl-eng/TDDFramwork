import { expect } from "@playwright/test";
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
export class ReportPage
{
   linkaccountcontact="//a[text()='Account and Contact Reports']";
   dashboardlink="(//a[text()='Dashboard'])";
    buttomleadlink="(//a[contains(text(), 'Leads')])[2]";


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
    async exportAllLeadsReport() {
        //await this.page.locator("//a[text()='Export All Leads']").click();
        await expect(await this.page.locator(this.buttomleadlink)).toBeVisible();
        await this.page.locator(this.buttomleadlink).click();

        //total number of leads
        const showingText = await this.page.locator("//td[contains(text(), 'Showing')]").innerText();
        const totalCount = Number(showingText.split('of')[1].trim());
        console.log('Total Leads:', totalCount);

         // Click Export All Leads and capture download
        const downloadPromise = this.page.waitForEvent('download');

        const link=this.page.getByRole('link', { name: 'Export All Leads' });
        await expect(link).toBeVisible();
        await link.click();

        const download = await downloadPromise;
        // Step 3: Save downloaded CSV file
        const filePath = path.join(
        process.cwd(),
        'downloads',
        download.suggestedFilename()
     );

    fs.mkdirSync(path.dirname(filePath), {
        recursive: true
    });

    await download.saveAs(filePath);

    // Step 4: Read CSV file
    const fileContent = fs.readFileSync(filePath, 'utf-8');

    const csvData: Record<string, string>[] = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    });
    //Display Records in CSV file
    //console.log('Download File Name:', csvData);

    // Step 5: Compare UI and CSV record counts
    const csvCount = csvData.length;

    //console.log('UI Lead Count:', totalCount);
    console.log('CSV Lead Count:', csvCount);

    expect(csvCount).toBe(totalCount);

    }
}