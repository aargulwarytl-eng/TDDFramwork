import { test, expect } from '../fixture/MyFixture';

import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';
test.beforeEach('Login and navigate to Accounts page.', async ({ pom }) => {
    await pom.getLoginPage().navigateToLoginPage();
    await pom.getLoginPage().login(getExcelData('Userid'), getExcelData('Password'));
    await pom.getHomePage().navigateToAccountsPage();
});

test('TC11_create_account_all_fields', async ({ pom }) => {
    // 1. Accounts > New Account
    await pom.getAccountsPage().navigateToNewAccounts();
    // 2. Fill all fields in test data
    await pom.getAccountsPage().setAccountName('Account Name');
    await pom.getAccountsPage().setWebsite('Website');
    await pom.getAccountsPage().setTickerSymbol('Ticker Symbol');
    //await pom.getAccountsPage().setMemberOf('');
    await pom.getAccountsPage().setEmployees('Employees');
    await pom.getAccountsPage().setOwnership('Ownership');
    await pom.getAccountsPage().selectIndustry('Industry');
    await pom.getAccountsPage().selectType('Type');
    //await pom.getAccountsPage().selectAssignedTo('')
    await pom.getAccountsPage().setPhone('Phone');
    await pom.getAccountsPage().setFax('Fax')
    await pom.getAccountsPage().setOtherPhone('Other Phone');
    await pom.getAccountsPage().setEmail('Email');
    await pom.getAccountsPage().setOtherEmail('Other Email');
    await pom.getAccountsPage().setRating('Rating');
    await pom.getAccountsPage().setRevenue('Annual Revenue');

    // 3. Click Save
    await pom.getAccountsPage().saveAccountDetails();
    // 4. Verify detail view
});

test('TC12_copy_billing_address_to_shipping_addres', async ({ pom }) => {
    // 1. Accounts > New Account
    // 2. Enter Account Name and billing address
    // 3. Click copy-right button (name=copyright)
    // 4. Verify shipping fields
    // 5. Save
});
test('TC13_parent_child_account', async ({ pom }) => {
    // 1. Accounts > New Account
    // 2. Enter Account Name
    // 3. Click Member Of lookup button; in popup select Initech Solutions
    // 4. Save
    // 5. Open the parent account
});
test('TC14_account_mandatory_field_validation', async ({ pom }) => {
    // 1. Accounts > New Account
    // 2. Leave Account Name blank
    // 3. Click Save
});