import { expect } from "@playwright/test";

export class contactPage
{

    contactsearchinput = "(//input[@name='lastname'])[2]";
    contactsearchbutton = "(//input[@name='button'])[2]";
    contactlastname="//td[text()='Last Name:']/following::td[1]"
    //contactselectedid="//input[@name='selected_id']"

    page: any;

    constructor(page: any) {
        this.page = page;
    }
  
    async contactsearch(lastnamecontact: string) {
        await this.page.locator(this.contactsearchinput).fill(lastnamecontact);
        await this.page.locator(this.contactsearchbutton).click();
        await this.page.locator(this.contactselectedid).click();
       // await expect(await this.page.locator(this.contactlastname)).toContainText(lastnamecontact);
    }
}