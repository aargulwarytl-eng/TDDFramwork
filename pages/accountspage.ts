import { expect } from "@playwright/test";

export class accountsPage {

    linkNewAccount = "//a[text()='New Account']";
    formHeaderAccountInfo = "//th[contains(text(),'Account Information')]";
    btnSave = "//input[@title='Save [Alt+S]']";
    btnEdit = "//input[@name='Edit']";
    tbAccountName = '//input[@name="accountname"]';
    tbWebsite = '//input[@name="website"]';
    tbTickerSymbol = "//input[@name='tickersymbol']";
    tbMemberOf = "//input[@name='account_name']";
    btnLkpMemberOf = "//input[@value='Change']";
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
    taBillingStreet = "//textarea[@name='bill_street']"
    tbBillingCity = "//input[@name='bill_city']";
    tbBillingState = "//input[@name='bill_state']";
    tbBillingCode = "//input[@name='bill_code']";
    tbBillingCountry = "//input[@name='bill_country']";
    btnCopyAddress = "//input[@name='copyright']";
    taShippingStreet = "//textarea[@name='ship_street']";
    tbShippingCity = "//input[@name='ship_city']";
    tbShippingState = "//input[@name='ship_state']";
    tbShippingCode = "//input[@name='ship_code']";
    tbShippingCountry = "//input[@name='ship_country']";

    dfAccountName = "//td[text()='Account Name:']/following-sibling::td[1]";
    dfWebsite = "//td[text()='Website:']/following-sibling::td[1]";
    dfTickerSymbol = "//td[text()='Ticker Symbol:']/following-sibling::td[1]";
    dfMemberOf = "//input[@name='account_name']";
    dfEmployees = "//td[text()='Employees:']/following-sibling::td[1]";
    dfOwnership = "//td[text()='Ownership:']/following-sibling::td[1]";
    dfIndustry = "//td[text()='industry:']/following-sibling::td[1]";
    dfType = "//td[text()='Type:']/following-sibling::td[1]";
    dfAssignedTo = "//td[text()='Assigned To:']/following-sibling::td[1]";
    dfPhone = "//td[text()='Phone:']/following-sibling::td[1]";
    dfFax = "//td[text()='Fax:']/following-sibling::td[1]";
    dfOtherPhone = "//td[text()='Other Phone:']/following-sibling::td[1]";
    dfEmail = "//td[text()='Email:']/following-sibling::td[1]";
    dfOtherEmail = "//td[text()='Other Email:']/following-sibling::td[1]/a";
    dfRating = "//td[text()='Rating:']/following-sibling::td[1]";
    dfSicCode = "//td[text()='SIC Code:']/following-sibling::td[1]";
    dfRevenue = "//td[text()='Annual Revenue:']/following-sibling::td[1]";
    dfParent = "//td[text()='Member Of:']/following-sibling::td/a";







    page: any;

    constructor(page: any) {
        this.page = page;
    }

    // async set(para: string) {
    //     await this.page.locator().fill(para);
    // }
    async navigateToNewAccounts() {
        await this.page.locator(this.linkNewAccount).click();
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
         const page1Promise = this.page.waitForEvent('popup');
             await this.page.locator(this.btnLkpMemberOf).click();
            const page1 = await page1Promise;
            await page1.locator('input[name="name"]').click();
            await page1.locator('input[name="name"]').fill(memberOF);
            await page1.getByRole('button', { name: 'Search' }).click();
            await page1.getByRole('link', { name: memberOF }).click();
            await expect(this.page.locator(this.dfMemberOf)).toHaveValue(memberOF);
       // await this.page.locator(this.tbMemberOf).fill(memberOF);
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
    async setBillingStreet(street: string) {
        await this.page.locator(this.taBillingStreet).fill(street);
    }
    async setBillingCity(city: string) {
        await this.page.locator(this.tbBillingCity).fill(city);
    }
    async setBillingState(state: string) {
        await this.page.locator(this.tbBillingState).fill(state);
    }
    async setBillingCode(code: string) {
        await this.page.locator(this.tbBillingCode).fill(code);
    }
    async setBillingCountry(country: string) {
        await this.page.locator(this.tbBillingCountry).fill(country);
    }
    async clickBillingToShippingAddressButton() {
        await this.page.locator(this.btnCopyAddress).click();
    }
    async saveAccountDetails() {
        await this.page.locator(this.btnSave).first().click();

    }
    async verifyDetailsPage() {
        await expect(this.page.locator(this.btnEdit)).toBeVisible();
    }
    async verifyAccountName(accountName: string) {
        await expect(this.page.locator(this.dfAccountName)).toContainText(accountName);
    }
    async verifyWebsite(website: string) {
        await expect(this.page.locator(this.dfWebsite)).toContainText(website);
    }
    async verifyTickerSymbol(tickerSymbol: string) {
        expect(this.page.locator(this.dfTickerSymbol)).toContainText(tickerSymbol);
    }
     async verifyMemberOF(memberOF: string) {
        expect(this.page.locator(this.dfMemberOf)).toContainText(memberOF);
    }
    async verifyEmployees(employees: string) {
        await expect(await this.page.locator(this.dfEmployees)).toContainText(employees);
    }
    async verifyOwnership(ownership: string) {
        expect(this.page.locator(this.dfOwnership)).toContainText(ownership);
    }
    async verifyIndustry(industry: string) {
        await expect(this.page.locator(this.dfIndustry)).toContainText(industry);
    }
    async verifyType(type: string) {
        await expect(this.page.locator(this.dfType)).toContainText(type);
    }
    async verifyAssignedTo(assignee: string) {
        await expect(this.page.locator(this.dfAssignedTo)).toContainText(assignee);
    }
    async verifyPhone(phone: string) {
        await expect(this.page.locator(this.dfPhone)).toContainText(phone);
    }
    async verifyFax(fax: string) {
        await expect(this.page.locator(this.dfFax)).toContainText(fax);
    }
    async verifyOtherPhone(otherPhone: string) {
        await expect(this.page.locator(this.dfOtherPhone)).toContainText(otherPhone);
    }
    async verifyEmail(email: string) {
        await expect(this.page.locator(this.dfEmail)).toContainText(email);
    }
    async verifyOtherEmail(otherEmail: string) {
        await expect(this.page.locator(this.dfOtherEmail)).toContainText(otherEmail);
    }
    async verifyRating(rating: string) {
        await expect(this.page.locator(this.dfRating)).toContainText(rating);
    }
    async verifySicCode(sicCode: string) {
        await expect(this.page.locator(this.dfSicCode)).toContainText(sicCode);
    }
    async verifyRevenue(revenue: string) {
        await expect(this.page.locator(this.dfRevenue)).toContainText(revenue);
    }
     async verifyShippingStreet(street: string) {
        await expect(this.page.locator(this.taShippingStreet)).toHaveValue(street);
    }
    async verifyShippingCity(city: string) {
        await expect( this.page.locator(this.tbShippingCity)).toHaveValue(city);
    }
      async verifyShippingState(state: string) {
        await expect( this.page.locator(this.tbShippingState)).toHaveValue(state);
    }
      async verifyShippingCode(code: string) {
        await expect( this.page.locator(this.tbShippingCode)).toHaveValue(code);
    }
      async verifyShippingCountry(country: string) {
        await expect (this.page.locator(this.tbShippingCountry)).toHaveValue(country);
    }
    async clickParentLink(accountName:string){
        await this.page.locator(this.dfParent).first().click();
        await this.verifyAccountName(accountName);
    }
}