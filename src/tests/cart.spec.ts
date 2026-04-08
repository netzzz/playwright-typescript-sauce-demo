import { test, expect } from '../fixtures/test-fixtures';

test.describe('Cart', () => {
  test('display added items in cart', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.addItemToCart('Sauce Labs Bike Light');
    await authenticatedPage.goToCart();

    const items = await cartPage.getCartItemNames();
    await test.step('Expect cart to contain "Sauce Labs Backpack"', async () => {
      expect(items).toContain('Sauce Labs Backpack');
    });
    await test.step('Expect cart to contain "Sauce Labs Bike Light"', async () => {
      expect(items).toContain('Sauce Labs Bike Light');
    });
  });

  test('remove item from cart page', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.addItemToCart('Sauce Labs Bike Light');
    await authenticatedPage.goToCart();

    await cartPage.removeItem('Sauce Labs Backpack');
    const items = await cartPage.getCartItemNames();
    await test.step('Expect cart to not contain "Sauce Labs Backpack"', async () => {
      expect(items).not.toContain('Sauce Labs Backpack');
    });
    await test.step('Expect cart to contain "Sauce Labs Bike Light"', async () => {
      expect(items).toContain('Sauce Labs Bike Light');
    });
  });

  test('continue shopping from cart', async ({ authenticatedPage, cartPage, page }) => {
    await authenticatedPage.goToCart();
    await cartPage.continueShopping();
    await test.step('Expect URL to contain "inventory"', async () => {
      await expect(page).toHaveURL(/inventory/);
    });
  });

  test('proceed to checkout', async ({ authenticatedPage, cartPage, page }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.goToCart();
    await cartPage.checkout();
    await test.step('Expect URL to contain "checkout-step-one"', async () => {
      await expect(page).toHaveURL(/checkout-step-one/);
    });
  });
});
