import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test('TC01_valid_login', async ({pom,page}) =>{

    //TC19
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
    await pom.getPotentailPage().NavigatePotentialpage();
    await pom.getPotentailPage().verifyTitle();
    await pom.getPotentailPage().fillDetails();
    await pom.getPotentailPage().showname();

    //TC20
    await pom.getPotentailPage().progressSalesStages();

    //TC21
    await pom.getPotentailPage().blankPotentialName();
    await pom.getPotentailPage().blankAccountName();
    //await pom.getPotentailPage().blankExpectedDate();

})