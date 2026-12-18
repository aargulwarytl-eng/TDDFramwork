import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test('TC01_valid_login', async ({pom,page}) =>{
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
    await pom.getPotentailPage().NavigatePotentialpage();
    await pom.getPotentailPage().verifyTitle();
    await pom.getPotentailPage().fillDetails();
    await pom.getPotentailPage().showname();
})