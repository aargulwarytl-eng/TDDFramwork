import { expect } from "@playwright/test";

export class HomePage
{

    linkNewlead = "//a[text()='New Lead']";
    linkNewContact = "//a[text()='New Contact']";
    arrowhover = "//a[@id='showSubMenu']";
    calculator='//input[@name="answer"]';
   // calculatorequal='//input[@name="equal"]';
    clock="//select[@id='city']";
   // contactpage="//a[text()='Contacts']";
      linkAccounts = "//a[text()='Accounts']";


    page: any;

    constructor(page: any) {
        this.page = page;
    }

    async navigateToNewLeadPage() {
        await this.page.locator(this.linkNewlead).click();
    }

    async verifyLogout() {
        await expect(await this.page.locator("//a[text()='Logout']")).toBeVisible();
    }
    async navigateHoverMenu() {
        await this.page.locator(this.arrowhover).hover();
    
    } 
    //ask
    async navigatecalculator(){
        await this.page.locator(this.calculator).click();
        await this. page.getByRole('button', { name: '4' }).click();
  await this.page.getByRole('button', { name: '5' }).click();
  await this.page.getByRole('button', { name: '+', exact: true }).click();
  await this.page.getByRole('button', { name: '6' }).click();
  await this.page.getByRole('button', { name: '=' }).click();
   await this.page.getByRole('button', { name: '10' }).click();
  await this.page.getByRole('button', { name: '+', exact: true }).click();
  await this.page.getByRole('button', { name: '9' }).click();
  await this.page.getByRole('button', { name: '=' }).click();
  await expect(this.page.locator('input[name="answer"]')).toBeVisible();
  await this.page.getByRole('button', { name: '7' }).click();
  await this.page.getByRole('button', { name: '*', exact: true }).click();
  await this.page.getByRole('button', { name: '3' }).click();
  await this.page.getByRole('button', { name: '=' }).click();
  await expect(this.page.locator('input[name="answer"]')).toBeVisible();


    }
    async navigateclock(satateclock: string){
        //await this.page.locator(this.clock).selectOption("Brazil - East")
        await this.page.locator(this.clock).selectOption(satateclock);
    }

    async verifyLogo(){
        await expect(this.page.getByAltText('vigercrm')).toBeVisible();
    }

   
    async navigatetocontactpage() {
       // await this.page.locator(this.linkNewContact).click();
       await this.page.getByRole('link', { name: 'Contacts' }).click();
    }
    async navigateToContactPage() {
        const linkContact = await this.page.getByRole('link', { name: 'Contacts' });
        await linkContact.tobeVisible();
        await linkContact.click();
    }
 async navigateToAccountsPage() {
        await this.page.locator(this.linkAccounts).click();
        await expect(this.page.getByText(' Accounts: Home')).toBeVisible();
    }
}