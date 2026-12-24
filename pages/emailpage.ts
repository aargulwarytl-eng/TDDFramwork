import { expect } from "@playwright/test";

export class Email
{
     Date="//input[@name='date_start']"
     Subject="//input[@name='subject']"
     linkenewemil="//*[contains(text(),'New Email')]";
     emailsavebutton="xpath=/html/body/table[2]/tbody/tr[1]/td[2]/form/table[3]/tbody/tr/td/div/input[3]"
     emailcheckbox="xpath=/html/body/table[2]/tbody/tr[1]/td[2]/table[7]/tbody/tr[5]/td[2]/input"
     deletebutton="//input[@value='Delete']"
     subjectsearch="//input[@name='subject']"
     searchbutton="xpath=/html/body/table[2]/tbody/tr[1]/td[2]/table[4]/tbody/tr/td/table/tbody/tr[1]/td[5]/input[5]"
     page: any;

    constructor(page: any) {
        this.page = page;
    }
    
async navigatenewemail(){
        await this.page .locator(this.linkenewemil).click();
       // await this.page.locator(this.Date).fill
       // await this.page .locator(this.Subject).fill
    }
async setDateForEmail(date:string){
    await this.page.locator(this.Date).fill(date);
    
}
async setsubject(subject:string){
    await this.page.locator(this.Subject).fill(subject);
}
async savebutton(){
    await this.page.locator(this.emailsavebutton).click();
}
async checkbox(){
    await this.page.locator(this.emailcheckbox).click();
}
async Deletebutton(){
   // await this.page.locator(this.deletebutton).click();
}
async subject(subject:string){
    await this.page.locator(this.subjectsearch).fill(subject);
}
async Searchbutton(){
     await this.page.locator(this.searchbutton).click()
}

}