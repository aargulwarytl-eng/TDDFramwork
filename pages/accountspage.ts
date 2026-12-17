import { expect } from "@playwright/test";

export class AccountsPage
{

    linkNewAccount = "//a[text()='New Account']";
    tbAccountName='//input[@name="accountname"]';
    btnSave = "//input[title='Save [Alt+S]']";
        editSave = "//input[title='Save [Alt+S]']";
   
    page: any;

    constructor(page: any) {
        this.page = page;
    }

    async navigateToAccountsPage() {
        await this.page.locator(this.linkNewAccount).click();
        await this.page.getByAltText('Account Information').tobevisible();
    }

    async setAccount() {
        await this.page.locator(this.tbAccountName).fill('Test Account');
        await this.page.locator(this.btnSave).first().click();
    }
 

   

}