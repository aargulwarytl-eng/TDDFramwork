import { POMManager } from '../pages/pageobjectmanager';
import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

import { test, expect } from '../fixture/MyFixture';

test('TC01_valid_login', async ({pom,page}) =>{


await pom.getLoginPage().navigateToLoginPage();
// below line is to get test data from Json file
//await lp.login(td.TC01_valid_login.username, td.TC01_valid_login.password);
//below line is to get test data from CSV file
await pom.getLoginPage().login(getTestData('Userid'),getTestData('Password'));
//await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
await pom.getHomePage().verifyLogout();

});


test('TC02_invalid_login', async ({pom,page}) =>{
await pom.getLoginPage().navigateToLoginPage(); 
await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
//await expect(await page.locator("//*[contains(text(), 'You must specify a valid username and password.')]")).toBeVisible();

await pom.getLoginPage().verifyErrorMessage();
});

test('TC03_validate_title_and_logo', async ({pom,page}) =>{
await pom.getLoginPage().navigateToLoginPage(); 
await pom.getLoginPage().verifyLogo();
await pom.getLoginPage().verifyTitle();
console.log("");  
});








