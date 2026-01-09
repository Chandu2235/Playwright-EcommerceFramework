import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.ts';
import { addToCartPage } from '../pages/addToCartPage.ts';
import { baseURL } from '../config/env.config';

test('Add product to cart using POM', async ({ page }) => {
    // Navigate to inventory (uses storageState produced by globalSetup)
    await page.goto(new URL('/inventory.html', baseURL).toString());
    // Maximize the browser window
    await page.setViewportSize({ width: 1920, height: 1080 });

    const inventoryPage = new addToCartPage(page);
    await inventoryPage.addBackpackBtn();
    await inventoryPage.addBikeLightToCart();
    await inventoryPage.addJacketProduct();
    await inventoryPage.verifyCartIconVisible();

    await page.click('[data-test="shopping-cart-link"]');
    await inventoryPage.verifyItemCount(3);
});
export { addToCartPage as AddedToCartItems };