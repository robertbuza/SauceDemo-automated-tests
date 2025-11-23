import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly loginButton: Locator;
    readonly usernameField: Locator;
    readonly passwordField: Locator;
    readonly error: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginButton = page.getByTestId('login-button');
        this.usernameField = page.getByTestId('username');
        this.passwordField = page.getByTestId('password');
        this.error = page.getByTestId('error');
    }
}