import { test, expect } from '../fixtures/test-fixtures';

test.describe('Inventory', () => {
  test('display products after login', async ({ authenticatedPage }) => {
    await test.step('Expect title to be "Products"', async () => {
      await expect(authenticatedPage.title).toHaveText('Products');
    });
    const itemCount = await authenticatedPage.inventoryItems.count();
    await test.step('Expect item count to be 6', async () => {
      expect(itemCount).toBe(6);
    });
  });

  test('add item to cart', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    const count = await authenticatedPage.getCartCount();
    await test.step('Expect cart count to be "1"', async () => {
      expect(count).toBe('1');
    });
  });

  test('add multiple items to cart', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.addItemToCart('Sauce Labs Bike Light');
    const count = await authenticatedPage.getCartCount();
    await test.step('Expect cart count to be "2"', async () => {
      expect(count).toBe('2');
    });
  });

  test('remove item from cart', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.removeItemFromCart('Sauce Labs Backpack');
    await test.step('Expect cart badge to not be visible', async () => {
      await expect(authenticatedPage.shoppingCartBadge).not.toBeVisible();
    });
  });

  test('sort items by name A to Z', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('az');
    const names = await authenticatedPage.getItemNames();
    const sorted = [...names].sort();
    await test.step('Expect items sorted A to Z', async () => {
      expect(names).toEqual(sorted);
    });
  });

  test('sort items by name Z to A', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('za');
    const names = await authenticatedPage.getItemNames();
    const sorted = [...names].sort().reverse();
    await test.step('Expect items sorted Z to A', async () => {
      expect(names).toEqual(sorted);
    });
  });

  test('sort items by price low to high', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('lohi');
    const prices = await authenticatedPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    await test.step('Expect prices sorted low to high', async () => {
      expect(prices).toEqual(sorted);
    });
  });

  test('sort items by price high to low', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('hilo');
    const prices = await authenticatedPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    await test.step('Expect prices sorted high to low', async () => {
      expect(prices).toEqual(sorted);
    });
  });

  test('logout successfully', async ({ authenticatedPage, page }) => {
    await authenticatedPage.logout();
    await test.step('Expect URL to be saucedemo.com', async () => {
      await expect(page).toHaveURL(/saucedemo\.com\/$/);
    });
  });
});
