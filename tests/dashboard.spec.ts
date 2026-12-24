import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test('TC48_Dashboard', async ({pom,page}) =>{
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
    await pom.getHomePage().navigateToReportsPage();
    await pom.getReportPage().openDashboard();
    await pom.getDashboardPage().verifyFourCharts();
})