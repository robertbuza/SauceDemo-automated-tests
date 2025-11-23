import { test } from '../fixtures/no-login';
import { expect } from '@playwright/test';

test('check if login button present', async ({ loginPage }) => {
    await expect (loginPage.loginButton).toBeVisible();
});