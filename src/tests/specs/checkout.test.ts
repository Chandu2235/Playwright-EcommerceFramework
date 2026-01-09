import { test } from '@playwright/test';
import { checkoutPage } from '../pages/checkoutPage.ts';
import { addToCartPage } from '../pages/addToCartPage.ts';
import { LoginPage } from '../pages/loginPage.ts';
import { baseURL } from '../config/env.config';

test('Checkout end to end process using POM', async ({ page }) => {

 // Navigate to inventory (uses storageState produced by globalSetup)
  await page.goto(new URL('/inventory.html', baseURL).toString());

  // Add to Cart flow
  const cart = new addToCartPage(page);
  await cart.addBackpackBtn();
  await cart.addBikeLightToCart();
  await cart.addJacketProduct();
  await cart.verifyCartIconVisible();
  await cart.openCart();
  await cart.verifyItemCount(3);

  // end to end Checkout flow
  const checkout = new checkoutPage(page);
  await checkout.proceedToCheckout();
  await checkout.enterCheckoutInformation('John', 'Doe', '411001');
  await checkout.finishCheckout();
  await checkout.verifyOrderConfirmation('Thank you for your order!');

});
export { checkoutPage as CheckoutProcess };
