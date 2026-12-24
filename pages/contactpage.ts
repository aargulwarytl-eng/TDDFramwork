import { expect } from "@playwright/test";


export class contactPage
{

    contactsearchinput = "(//input[@name='lastname'])[2]";
    contactsearchbutton = "(//input[@name='button'])[2]";
    //contactlastname="//td[text()='Last Name:']/following::td[1]"
    contactselectedid="//input[@name='selected_id']"
    contactlastname="//input[@name='lastname']";
    //contactaccountname="//input[@name='account_name']";
    contactsave="(//input[@type='submit'])[1]";
    emailoptout="(//input[@name='emailoptout'])";
    donotcall="(//input[@name='donotcall'])";
    editcontactbutton="//input[@name='Edit']";
     

    page: any;


    constructor(page: any) {
        this.page = page;
    }
    async createContact(lastnamecontact: string){
       await this.page.locator(this.contactlastname).fill(lastnamecontact);
       //ask...
       //await this.page.locator(this.contactaccountname).fill(accountname);
       await this.page.locator(this.contactsave).click();
    }
  
    // async contactSearch(lastnamecontact: string) {
    //     await this.page.locator(this.contactsearchinput).fill(lastnamecontact);
    //     await this.page.locator(this.contactsearchbutton).click();
    //     await this.page.locator(this.contactselectedid).click();
    //    // await expect(await this.page.locator(this.contactlastname)).toContainText(lastnamecontact);
    // }
    async editContact(){
        await this.page.locator(this.editcontactbutton).click();
        await this.page.locator(this.emailoptout).check();
        await this.page.locator(this.donotcall).check();
        await this.page.locator(this.contactsave).click();
    }
    //for alert box handling....
    async mandatoryFieldBlank(){
        let alertMessage = '';
        this.page.once('dialog', async (dialog) => {

        console.log('Dialog Type:', dialog.type());

        alertMessage = dialog.message();

        console.log('Alert Message:', alertMessage);

        // Accept the alert immediately
        await dialog.accept();

    });
    await this.page.locator(this.contactsave).click();
        
}
}