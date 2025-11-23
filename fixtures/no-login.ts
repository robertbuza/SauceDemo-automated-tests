import { test as base } from '@playwright/test';
import { LoginPage } from '../page-object/login-page'

type Fixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
    loginPage: async({browser}, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        const loginPage = new LoginPage(page);

        const baseURL = 'https://www.saucedemo.com/'

        try {
            await page.goto(baseURL);
            await use(loginPage);
        } finally {
            await context.close();
        }
    }
})