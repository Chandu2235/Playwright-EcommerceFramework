import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.ts';
import { baseURL } from '../config/env.config';

test('User should be logged in via stored session', async ({ page }) => {
	// With the global setup storage state, user should already be authenticated
	await page.goto(new URL('/inventory.html', baseURL).toString());
	await expect(page).toHaveURL(new URL('/inventory.html', baseURL).toString());
});

export { LoginPage as LoggedInfo };

