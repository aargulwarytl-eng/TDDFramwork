import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test('TC01_verify_account', async ({ pom, page }) => {
    await pom.getLoginPage().navigateToLoginPage();
   // await pom.getLoginPage().login(getExcelData('Userid'), getExcelData('Password'));
   await pom.getLoginPage().login(td.TC01_verify_account.username, td.TC01_verify_account.password);
    await pom.getAccountPage().NavigateToAccountTab();
});



