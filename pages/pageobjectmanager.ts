import { Page } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { LeadPage } from '../pages/leadpage';
import { HomePage } from '../pages/homepage';
import { OderPage } from '../pages/oderpage';
import { ArrowPage } from '../pages/arrowpage';
import { contactPage } from './contactpage';
import { accountsPage } from './accountspage';
export class POMManager {

    private page: Page;

    private loginPage: LoginPage | null = null;
    private homePage: HomePage | null = null;
    private leadPage: LeadPage | null = null;
    private arrowPage: ArrowPage | null = null;
    private oderPage: OderPage | null = null;
    private contactPage: contactPage | null = null;
    private accountsPage: accountsPage | null = null;
    constructor(page: Page) {
        this.page = page;
    }

    getLoginPage(): LoginPage {

        if (this.loginPage === null) {
            this.loginPage = new LoginPage(this.page);
        }

        return this.loginPage;
    }

    getHomePage(): HomePage {

        if (this.homePage === null) {
            this.homePage = new HomePage(this.page);
        }

        return this.homePage;
    }

    getLeadPage(): LeadPage {

        if (this.leadPage === null) {
            this.leadPage = new LeadPage(this.page);
        }

        return this.leadPage;
    }
    getArrowPage(): ArrowPage{
        if (this.arrowPage === null) {
            this.arrowPage = new ArrowPage(this.page);
        }
        return this.arrowPage;
    }
    getOderPage(): OderPage {
        if(this.oderPage === null) {
            this.oderPage = new OderPage(this.page);
        }   
        return this.oderPage;

    }   
    getContactPage(): contactPage {
        if(this.contactPage === null) {
            this.contactPage = new contactPage(this.page);
        }   
        return this.contactPage;
    }   
     getAccountsPage(): accountsPage {
        if(this.accountsPage === null) {
            this.accountsPage = new accountsPage(this.page);
        }   
        return this.accountsPage;
    }   

}
