import { test } from '../fixtures/no-login';
import { expect } from '@playwright/test';
import { testCredentials } from '../test-credentials'

test('check if login button present', async ({ loginPage }) => {
    await loginPage.usernameField.fill(testCredentials.invalidLogin.username);
    await loginPage.passwordField.fill(testCredentials.invalidLogin.password);
    await loginPage.loginButton.click();

    await expect (loginPage.error).toBeVisible();
});