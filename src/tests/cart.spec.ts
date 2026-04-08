import { test, expect } from '../fixtures/test-fixtures';

test.describe('Cart', () => {
  test('should display added items in cart', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.addItemToCart('Sauce Labs Bike Light');
    await authenticatedPage.goToCart();

    const items = await cartPage.getCartItemNames();
    expect(items).toContain('Sauce Labs Backpack');
    expect(items).toContain('Sauce Labs Bike Light');
  });

  test('should remove item from cart page', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.addItemToCart('Sauce Labs Bike Light');
    await authenticatedPage.goToCart();

    await cartPage.removeItem('Sauce Labs Backpack');
    const items = await cartPage.getCartItemNames();
    expect(items).not.toContain('Sauce Labs Backpack');
    expect(items).toContain('Sauce Labs Bike Light');
  });

  test('should continue shopping from cart', async ({ authenticatedPage, cartPage, page }) => {
    await authenticatedPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory/);
  });

  test('should proceed to checkout', async ({ authenticatedPage, cartPage, page }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.goToCart();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });
});
