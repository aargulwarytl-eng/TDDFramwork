import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test.beforeEach('Login and navigate to Accounts page.', async ({ pom }) => {
    const loginpage = pom.getLoginPage();
    const homePage = pom.getHomePage();
    await loginpage.navigateToLoginPage();
    await loginpage.login(getExcelData('Userid'), getExcelData('Password'));
    await homePage.navigateToAccountsPage();
});

test('TC11_create_account_all_fields', async ({ pom }) => {
    // 1. Accounts > New Account
    const accountPage = pom.getAccountsPage();
    await accountPage.navigateToNewAccounts();
    // 2. Fill all fields in test data
    await accountPage.setAccountName(getExcelData('Account Name'));
    await accountPage.setWebsite(getExcelData('Website'));
    await accountPage.setTickerSymbol(getExcelData('Ticker Symbol'));
    //await accountPage.setMemberOf('');
    await accountPage.setEmployees(getExcelData('Employees'));
    await accountPage.setOwnership(getExcelData('Ownership'));
    await accountPage.selectIndustry(getExcelData('Industry'));
    await accountPage.selectType(getExcelData('Type'));
    //await accountPage.selectAssignedTo('')
    await accountPage.setPhone(getExcelData('Phone'));
    await accountPage.setFax(getExcelData('Fax'))
    await accountPage.setOtherPhone(getExcelData('Other Phone'));
    await accountPage.setEmail(getExcelData('Email'));
    await accountPage.setOtherEmail(getExcelData('Other Email'));
    await accountPage.setRating(getExcelData('Rating'));
    await accountPage.setSicCode(getExcelData('SIC Code'));
    await accountPage.setRevenue(getExcelData('Annual Revenue'));

    // 3. Click Save    
    await accountPage.saveAccountDetails();
    // 4. Verify detail view
    await accountPage.verifyDetailsPage();
    await accountPage.verifyAccountName(getExcelData('Account Name',));
    await accountPage.verifyWebsite(getExcelData('Website'));
    await accountPage.verifyTickerSymbol(getExcelData('Ticker Symbol'));
    await accountPage.verifyEmployees(getExcelData('Employees'));
    await accountPage.verifyOwnership(getExcelData('Ownership'));
    await accountPage.verifyIndustry(getExcelData('Industry'));
    await accountPage.verifyType(getExcelData('Type'));
    //await accountPage.selectAssignedTo('')
    await accountPage.verifyPhone(getExcelData('Phone'));
    await accountPage.verifyFax(getExcelData('Fax'))
    await accountPage.verifyOtherPhone(getExcelData('Other Phone'));
    await accountPage.verifyEmail(getExcelData('Email'));
    await accountPage.verifyOtherEmail(getExcelData('Other Email'));
    await accountPage.verifyRating(getExcelData('Rating'));
    await accountPage.verifySicCode(getExcelData('SIC Code'));
    await accountPage.verifyRevenue(getExcelData('Annual Revenue'));

});

test('TC12_copy_billing_address_to_shipping_addres', async ({ pom }) => {
     const accountPage = pom.getAccountsPage();
    // 1. Accounts > New Account
    await accountPage.navigateToNewAccounts();
    // 2. Enter Account Name and billing address
    await accountPage.setAccountName(getExcelData('Account Name'));
    await accountPage.setBillingStreet(getExcelData('Billing Street'));
    await accountPage.setBillingCity(getExcelData('Billing City'));
    await accountPage.setBillingState(getExcelData('Billing State'));
    await accountPage.setBillingCode(getExcelData('Billing Code'));
    await accountPage.setBillingCountry(getExcelData('Billing Country'));
    // 3. Click copy-right button (name=copyright)
    await accountPage.clickBillingToShippingAddressButton();
    // 4. Verify shipping fields
    await accountPage.verifyShippingStreet(getExcelData('Billing Street'));
    await accountPage.setBillingCity(getExcelData('Billing City'));
    await accountPage.setBillingState(getExcelData('Billing State'));
    await accountPage.setBillingCode(getExcelData('Billing Code'));
    await accountPage.setBillingCountry(getExcelData('Billing Country'));
    // 5. Save
    await accountPage.saveAccountDetails();

});
test('TC13_parent_child_account', async ({ pom }) => {
       const accountPage = pom.getAccountsPage();
    // 1. Accounts > New Account
      await accountPage.navigateToNewAccounts();
    // 2. Enter Account Name
       await accountPage.setAccountName(getExcelData('Account Name'));
    // 3. Click Member Of lookup button; in popup select Initech Solutions
        await accountPage.setMemberOf(getExcelData('Member Of'));
    // 4. Save
        await accountPage.saveAccountDetails();
    // 5. Open the parent account
        await accountPage.clickParentLink(getExcelData('Member Of'));
});
test('TC14_account_mandatory_field_validation', async ({ pom }) => {
        const accountPage = pom.getAccountsPage();
    // 1. Accounts > New Account
      await accountPage.navigateToNewAccounts();
    // 2. Leave Account Name blank
       await accountPage.setAccountName("");
         // 3. Click Save
         await accountPage.saveAccountDetails();
});