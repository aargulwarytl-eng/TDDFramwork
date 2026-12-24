import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';
 

test('TC32_verify_email', async ({pom,page}) =>{
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
    await pom.getHomePage().navigateEmail();
    await pom.getemailpage().navigatenewemail();
    await pom.getemailpage().setDateForEmail(getExcelData('date'));
    await pom.getemailpage().setsubject(getExcelData('Subject'));
    await pom.getemailpage().savebutton();
    await pom.getHomePage().navigateEmail(); 
    await pom.getemailpage().checkbox();
    //await pom.getemailpage().Deletebutton()
    await pom.getemailpage().subject(getExcelData('Subject'));
    await pom.getemailpage().Searchbutton();
    
}); 