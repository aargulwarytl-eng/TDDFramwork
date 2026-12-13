import { expect } from "@playwright/test";

export class LeadPage
{

    inputLastname = '//input[@name="lastname123"]';
    inputCompany = '//input[@name="company"]';
    saveButton = '(//input[@name="button"])[1]';
    labelLastnameData = "//td[text()='Last Name:']/following::td[1]";
    labelCompanyData = "//td[text()='Company:']/following::td[1]";
    editbutton="input[name='Edit']";
    leadTitle="//td[starts-with(text(),'Lead:')]"

    page: any;

    constructor(page: any) {
        this.page = page;
    }
  
    async createleadwithmandatoryfields(lastname: string, company: string) {        
        await this.page.locator(this.inputLastname).fill(lastname);
        await this.page.locator(this.inputCompany).fill(company);
        await this.page.locator(this.saveButton).click();
    }

    async verifylastnameData(lastname: string) {
        await expect(await this.page.locator(this.labelLastnameData)).toHaveText(lastname);
    }

    async verifycompanyData(company: string) {
        await expect(await this.page.locator(this.labelCompanyData)).toHaveText(company);
    }
    //ask
    async verifynewleadtitlewithlastname(lastname: string) {
        await expect(await this.page.locator(this.leadTitle)).toHaveText(lastname);
    }
    async editleadwithlastnamefields(editlastname:string){
        await expect(await this.page.locator(this.editbutton)).toBeVisible();
        await this.page.locator(this.editbutton).click();
        await this.page.locator(this.inputLastname).fill(editlastname);
        await this.page.locator(this.saveButton).click();
            await this.page.locator(this.editbutton).click();
        await this.page.locator(this.inputLastname).fill(editlastname);
        await this.page.locator(this.saveButton).click();
        await this.page.locator(this.inputLastname).fill(editlastname);
        await this.page.locator(this.saveButton).click();
        await this.page.locator(this.inputLastname).fill(editlastname);
        await this.page.locator(this.saveButton).click();




    }
    async verifyeditlastnameData(editlastname: string) {
        await expect(await this.page.locator(this.labelLastnameData)).toHaveText(editlastname);
    }

}