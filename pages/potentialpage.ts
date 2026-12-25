import { expect } from "@playwright/test";

export class PotentailPage
{
    //TC19 related locators 
     newpotentialclick ='(//a[@class="moduleMenu"])[4]';
     potentialtitle = '//td[@class="moduleTitle"]';
     potentialname ='//input[@name="potentialname"]';
     potentialaccname ='//input[@title="Change"]';
     potenstialtype = '//select[@name="opportunity_type"]'
     potentialleadsource = '//select[@name="leadsource"]'
     nextstep = '//input[@name="nextstep"]'
     probability = '//input[@name="probability"]'
     amount = '//input[@name="amount"]';
     calendaricon = '//img[@id="jscal_trigger_closingdate"]';
     date = '//input[@id="jscal_field_closingdate"]';
     salestage ='//select[@name="sales_stage"]';
     save ='(//input[@title="Save [Alt+S]"])[2]';
    // namehead ='(// td[contains(text(),"Manasi")])[1]';
     namehead = '//td[@class="moduleTitle"]';

     //TC20 related locators
     potentialpage = '(//a[contains(text(), "Potentials")])[1]';
     potentialLink = '(//a[contains(text(), " Initech")])[3]';
     editButton = '//input[@title="Edit [Alt+E]"]';
     salesStage = '//select[@name="sales_stage"]';
     saveButton = '(//input[@title="Save [Alt+S]"])[2]';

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
    await this.page.locator(this.potentialname).fill(" Initech ERP Deal");
    await this.selectAccount("vtiger");
    await this.page.locator(this.amount).fill("250000");
    await this.selectExpectedCloseDate();
    await this.page.locator(this.potenstialtype).selectOption({ label: 'New Business'});
    await this.page.locator(this.potentialleadsource).selectOption({ label: 'Partner'})
    await this.page.locator(this.nextstep).fill("Send proposal");
    await this.page.locator(this.probability).fill("10");
    await this.page.locator(this.salestage).selectOption({ label: 'Prospecting' });
    await this.page.locator(this.save).click();
    
}

async showname(){
    await expect(await this.page.locator(this.namehead)).toHaveText("Potential: Initech ERP Deal");
}

async progressSalesStages() {

    const stages = [
        "Qualification",
        "Needs Analysis",
        "Value Proposition",
        "Proposal/Price Quote",
        "Negotiation/Review",
        "Closed Won"
    ];

    for (const stage of stages) {
        await this.page.locator(this.potentialpage).click();
        await this.page.locator(this.potentialLink).click();
        await this.page.locator(this.editButton).click();
        await this.page.locator(this.salesStage).selectOption({ label: stage });
        await this.page.locator(this.saveButton).click();
        await expect(this.page.locator('(//td[contains(text(),"Sales Stage")]/following-sibling::td)[1]')).toContainText(stage);

        // Return to Potentials list before next iteration
        await this.page.locator(this.newpotentialclick).click();
    }

}

async verifyAlert(expectedMessage: string) {

    this.page.once("dialog", async (dialog: any) => {

        expect(dialog.message()).toBe(expectedMessage);

        await dialog.accept();
    });

    //await this.page.locator(this.save).click();
}

async blankPotentialName() {
    // Navigate to Potentials module first
    await this.NavigatePotentialpage();
    await this.page.locator(this.save).click();
    await this.verifyAlert("Potential Name cannot be empty");

}

async blankAccountName() {
    // Navigate to Potentials module first
    await this.NavigatePotentialpage();
    await this.page.locator(this.potentialname).fill(" Initech ERP Deal");
    await this.page.locator(this.save).click();
    await this.verifyAlert("Account Name cannot be none");

}

async blankExpectedDate() {
    // Navigate to Potentials module first
    await this.NavigatePotentialpage();
    await this.page.locator(this.potentialname).fill(" Initech ERP Deal");
    await this.selectAccount("vtiger");
    await this.page.locator(this.date).fill("");
    await this.page.locator(this.save).click();
    await this.verifyAlert("Expected Close Date cannot be empty");

}
}
