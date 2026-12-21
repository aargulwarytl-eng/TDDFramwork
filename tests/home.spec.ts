import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test('TC07_verify_calculator', async ({pom,page}) =>{
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
    await pom.getHomePage().navigateCalculator(); 
})
test('TC09_verify_clock', async ({pom,page}) =>{
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
   // await pom.getHomePage().navigateclock();
   await pom.getHomePage().navigateClock(getExcelData('StateClock'))
})
test ("TC11_navigate_to_contact_page", async ({ pom, page }) => {
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'), getExcelData('Password'));
    await pom.getHomePage().navigateToContactPage();
})