import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test('TC04_create_lead_with_mandatory_fields', async ({pom,page}) =>{

await pom.getLoginPage().navigateToLoginPage();
await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
await pom.getHomePage().navigateToNewLeadPage();
await pom.getLeadPage().createleadwithmandatoryfields(getExcelData('LastName'),getExcelData('Company'));
await pom.getLeadPage().verifylastnameData(getExcelData('LastName'));
await pom.getLeadPage().verifycompanyData(getExcelData('Company'));

});
//ask
// test('TC06_verify_lead_title', async ({pom,page}) =>{
// await pom.getLoginPage().navigateToLoginPage();
// await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
// await pom.getHomePage().navigateToNewLeadPage();
// await pom.getLeadPage().createleadwithmandatoryfields(getExcelData('LastName'),getExcelData('Company'));
// await pom.getLeadPage().verifynewleadtitlewithlastname(getExcelData('LastName'));
// })

test('TC08_edit_last_name', async ({pom,page}) =>{
await pom.getLoginPage().navigateToLoginPage();
await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
await pom.getHomePage().navigateToNewLeadPage();
await pom.getLeadPage().createleadwithmandatoryfields(getExcelData('LastName'),getExcelData('Company'));
await pom.getLeadPage().editleadwithlastnamefields(getExcelData('EditLastName'));
await pom.getLeadPage().verifyeditlastnameData(getExcelData('EditLastName'));
})