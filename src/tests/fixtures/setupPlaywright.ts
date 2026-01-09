import { chromium, FullConfig } from '@playwright/test';
import env from '../config/env.config';

export default async function globalSetup(_config: FullConfig) {
	const browser = await chromium.launch({ headless: true });
	const page = await browser.newPage();

	// Navigate to the app and perform login to capture authenticated storage state
	await page.goto(env.baseURL);
	await page.getByPlaceholder('Username').fill(env.credentials.username);
	await page.getByPlaceholder('Password').fill(env.credentials.password);
	await page.locator('#login-button').click();
	await page.waitForURL('**/inventory.html');

	// Save storage state for reuse by tests
	await page.context().storageState({ path: 'src/tests/fixtures/storageState.json' });

	await browser.close();
}

