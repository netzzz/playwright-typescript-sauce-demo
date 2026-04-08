import { test, expect } from '../fixtures/test-fixtures';

test.describe('Inventory', () => {
  test('display products after login', async ({ authenticatedPage }) => {
    await expect(authenticatedPage.title).toHaveText('Products');
    const itemCount = await authenticatedPage.inventoryItems.count();
    expect(itemCount).toBe(6);
  });

  test('add item to cart', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    const count = await authenticatedPage.getCartCount();
    expect(count).toBe('1');
  });

  test('add multiple items to cart', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.addItemToCart('Sauce Labs Bike Light');
    const count = await authenticatedPage.getCartCount();
    expect(count).toBe('2');
  });

  test('remove item from cart', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.removeItemFromCart('Sauce Labs Backpack');
    await expect(authenticatedPage.shoppingCartBadge).not.toBeVisible();
  });

  test('sort items by name A to Z', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('az');
    const names = await authenticatedPage.getItemNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('sort items by name Z to A', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('za');
    const names = await authenticatedPage.getItemNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('sort items by price low to high', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('lohi');
    const prices = await authenticatedPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sort items by price high to low', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('hilo');
    const prices = await authenticatedPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test('logout successfully', async ({ authenticatedPage, page }) => {
    await authenticatedPage.logout();
    await expect(page).toHaveURL(/saucedemo\.com\/$/);
  });
});
