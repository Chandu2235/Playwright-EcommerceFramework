import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import creds from '../data/credentials.json' assert { type: 'json' };

test.describe('Login negative scenarios', () => {
  test('should show error for invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigateToLoginPage();
    await login.login(creds.invalid.username, creds.invalid.password);
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
  });

  test('should show validation when fields are empty', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigateToLoginPage();
    // Try submitting empty form
    await page.locator('#login-button').click();
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
  });

  test('locked out user should see locked message', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigateToLoginPage();
    await login.login(creds.locked.username, creds.locked.password);
    const error = page.locator('[data-test="error"]');
    await expect(error).toContainText('locked', { timeout: 3000 });
  });
});
