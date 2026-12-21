import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test('TC05_verify_arrow_menu_items', async ({pom,page}) =>{
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
    await pom.getHomePage().navigateHoverMenu();
    await pom.getArrowPage().selectitem("New Purchase Order");
    await pom.getOderPage().verifypurchaseorderpage();
})
test('TC10_verify_arrow_menu_items', async ({pom,page}) =>{
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
    await pom.getHomePage().navigateHoverMenu();
    await pom.getArrowPage().verifyarrowlist();
    
})