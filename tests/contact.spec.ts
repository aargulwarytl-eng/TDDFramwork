import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test ("TC15_create_new_contact", async ({ pom, page }) => {
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'), getExcelData('Password'));
    await pom.getHomePage().navigateToContactPage();
    await pom.getContactPage().createContact(getExcelData('ContactLastName'));  
})
test ("TC16_edit_contact", async ({ pom, page }) => {
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'), getExcelData('Password'));
    await pom.getHomePage().navigateToContactPage();
    //await pom.getContactPage().contactsearch(getExcelData('ContactLastName'));
    await pom.getContactPage().createContact(getExcelData('ContactLastName'));
    await pom.getContactPage().editContact();  
})
test ("TC18_mandatory_field_blank", async ({ pom, page }) => {
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'), getExcelData('Password'));
    await pom.getHomePage().navigateToContactPage();
    await pom.getContactPage().mandatoryFieldBlank();
})