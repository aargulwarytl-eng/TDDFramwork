import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';
 

test('TC08_edit_last_name', async ({pom,page}) =>{
await pom.getLoginPage().navigateToLoginPage();
await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
await page.locator("(//*[contains(text(),'Emails')])[1]").click();
await page.locator("//*[contains(text(),'New Email')]").click();
await page.fill("//input[@name='date_start']","1999-10-1");
await page.fill("//input[@name='date_start']","reportS");


});