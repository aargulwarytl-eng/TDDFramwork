import { expect } from "@playwright/test";

export class accountsPage {

    linkNewAccount = "//a[text()='New Account']";
    formHeaderAccountInfo = "//th[contains(text(),'Account Information')]";
    btnSave = "//input[title='Save [Alt+S]']";
    editSave = "//input[title='Save [Alt+S]']";
    tbAccountName = '//input[@name="accountname"]';
    tbWebsite = '//input[@name="website"]';
    tbTickerSymbol = "//input[@name='tickersymbol']";
    tbMemberOf = "//input[@name='account_name']";
    tbEmployees = "//input[@name='employees']";
    tbOwnership = "//input[@name='ownership']";
    selIndustry = "//select[@name='industry']";
    selType = "//select[@name='accounttype']";
    selAssignedTo = "//select[@name='assigned_user_id']";
    tbPhone = "//input[@name='phone']";
    tbFax = "//input[@name='fax']";
    tbOtherPhone = "//input[@name='otherphone']";
    tbEmail = "//input[@name='email1']";
    tbOtherEmail = "//input[@name='email2']";
    tbRating = "//input[@name='rating']";
    tbSicCode = "//input[@name='siccode']";
    tbRevenue = "//input[@name='annual_revenue']";

    page: any;

    constructor(page: any) {
        this.page = page;
    }

    async set(para: string) {
        await this.page.locator().fill(para);
    }
    async navigateToNewAccounts() {
        await this.page.locator(this.linkNewAccount).first().click();
        await expect(this.page.locator(this.formHeaderAccountInfo)).toBeVisible();
    }

    async setAccountName(accountName: string) {
        await this.page.locator(this.tbAccountName).fill(accountName);
        //await this.page.locator(this.btnSave).first().click();
    }
    async setWebsite(website: string) {
        await this.page.locator(this.tbWebsite).fill(website);
    }
    async setTickerSymbol(tickerSymbol: string) {
        await this.page.locator(this.tbTickerSymbol).fill(tickerSymbol);
    }
    async setMemberOf(memberOF: string) {
        await this.page.locator(this.tbMemberOf).fill(memberOF);
    }
    async setEmployees(employees: string) {
        await this.page.locator(this.tbEmployees).fill(employees);
    }
    async setOwnership(ownership: string) {
        await this.page.locator(this.tbOwnership).fill(ownership);
    }
    async selectIndustry(industry: string) {
        await this.page.locator(this.selIndustry).selectOption(industry);
    }
    async selectType(type: string) {
        await this.page.locator(this.selType).selectOption(type);
    }
    async selectAssignedTo(assignee: string) {
        await this.page.locator(this.selAssignedTo).selectOption(assignee);
    }
    async setPhone(phone: string) {
        await this.page.locator(this.tbPhone).fill(phone);
    } 
    async setFax(fax: string) {
        await this.page.locator(this.tbFax).fill(fax);
    } 
    async setOtherPhone(otherPhone: string) {
        await this.page.locator(this.tbOtherPhone).fill(otherPhone);
    }
     async setEmail(email: string) {
        await this.page.locator(this.tbEmail).fill(email);
    } 
    async setOtherEmail(otherEmail: string) {
        await this.page.locator(this.tbOtherEmail).fill(otherEmail);
    }
     async setRating(rating: string) {
        await this.page.locator(this.tbRating).fill(rating);
    }
      async setSicCode(sicCode: string) {
        await this.page.locator(this.tbSicCode).fill(sicCode);
    }
      async setRevenue(revenue: string) {
        await this.page.locator(this.tbRevenue).fill(revenue);
    } 
    async saveAccountDetails(){
        await this.page.locator(this.btnSave).click();
    }
}