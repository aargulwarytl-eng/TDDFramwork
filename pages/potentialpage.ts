import { expect } from "@playwright/test";

export class PotentailPage
{
     newpotentialclick ='(//a[@class="moduleMenu"])[4]';
     potentialtitle = '//td[@class="moduleTitle"]';
     potentialname ='//input[@name="potentialname"]';
     potentialaccname ='//input[@title="Change"]';
     amount = '//input[@name="amount"]';
     calendaricon = '//img[@id="jscal_trigger_closingdate"]';
     salestage ='//select[@name="sales_stage"]';
     save ='(//input[@title="Save [Alt+S]"])[2]';
    // namehead ='(// td[contains(text(),"Manasi")])[1]';
     namehead = '//td[@class="moduleTitle"]';

page:any;
constructor(page:any){
    this.page=page;
}

 async NavigatePotentialpage(){
    await this.page.locator(this.newpotentialclick).click();
}

 async verifyTitle(){
   await expect(await this.page.locator(this.potentialtitle)).toContainText("Potential:");
}

async selectAccount(accountName: string) {

        // Wait for popup window
        const popupWindow = this.page.waitForEvent('popup');

        // Click Change button
        await this.page.locator(this.potentialaccname).click();

        // Store popup page
        const popuppage = await popupWindow;

        // Wait for popup to load
        await popuppage.waitForLoadState();

        // Select account
        await popuppage.locator('//a[text()="vtiger"]').click();
    }


    async selectExpectedCloseDate() {

    // Click calendar icon
    await this.page.locator(this.calendaricon).click();

    // Select date 18 from the calendar
    await this.page.locator('//td[contains(@class,"day") and text()="31"]').click();

}


async fillDetails(){
    await this.page.locator(this.potentialname).fill("Manasi");
    await this.selectAccount("vtiger");
    await this.page.locator(this.amount).fill("10000");
    await this.selectExpectedCloseDate();
    await this.page.locator(this.salestage).selectOption({ label: 'Qualification' });
    await this.page.locator(this.save).click();
    
}

async showname(){
    await expect(await this.page.locator(this.namehead)).toHaveText("Potential:  Manasi");
}


     












}
