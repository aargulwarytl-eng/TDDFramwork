import { expect } from "@playwright/test";

export class AccountPage
{
    accountTab ='(//a[contains(text(),"Accounts")])[1]';
    accountslabel ='//td[@class="moduleTitle"]';
    accountname ='(//input[@size="10"])[1]';
    city ='//input[@name="bill_city"]';
    search ='(//input[@type="submit"])[2]';

    page:any;
    constructor(page:any){
        this.page=page;
    }

    async NavigateToAccountTab(){
        await this.page.locator(this.accountTab).click();
    }

    async VerifyAccountsLabel(){
        await expect(await this.page.locator(this.accountslabel)).toBeVisible();
    }

    async AccountName(){
        await this.page.locator(this.accountname).fill();
    }






























}