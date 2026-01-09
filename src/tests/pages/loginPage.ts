import { Page, expect } from '@playwright/test';
import env from '../config/env.config';

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToLoginPage() {
        await this.page.goto(env.baseURL);
        await this.page.setViewportSize({ width: 1920, height: 1080 });
    }

    async login(username: string, password: string) {
        await this.page.getByPlaceholder('Username').fill(username);
        await this.page.getByPlaceholder('Password').fill(password);

        const loginBtn = this.page.locator('#login-button');
        await expect(loginBtn).toBeVisible({ timeout: 5000 });
        await loginBtn.click();
    }
}
