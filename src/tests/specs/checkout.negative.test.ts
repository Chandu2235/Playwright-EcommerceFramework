import { test, expect } from '@playwright/test';
import { addToCartPage } from '../pages/addToCartPage.ts';
import { checkoutPage } from '../pages/checkoutPage.ts';
import { baseURL } from '../config/env.config';

test('Checkout validation: cannot continue with empty required fields', async ({ page }) => {
  // Navigate to inventory (assumes storageState available)
  await page.goto(new URL('/inventory.html', baseURL).toString());

  const cart = new addToCartPage(page);
  await cart.addBackpackBtn();
  await cart.openCart();
  await cart.verifyItemCount(1);

  const checkout = new checkoutPage(page);
  await checkout.proceedToCheckout();
  // submit with empty fields
  await checkout.enterCheckoutInformation('', '', '');
  // Expect not to proceed to next step; check for visible validation or remain on same URL
  await expect(page).toHaveURL(/checkout-step-one/);
});
