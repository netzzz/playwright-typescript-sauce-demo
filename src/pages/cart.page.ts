import { test } from '@playwright/test';
import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async getCartItemNames(): Promise<string[]> {
    return await test.step('Get cart item names', async () => {
      return await this.page.locator('[data-test="inventory-item-name"]').allInnerTexts();
    });
  }

  async removeItem(itemName: string) {
    await test.step(`Remove "${itemName}" from cart`, async () => {
      const item = this.cartItems.filter({ hasText: itemName });
      await item.locator('button').click();
    });
  }

  async continueShopping() {
    await test.step('Click continue shopping', async () => {
      await this.continueShoppingButton.click();
    });
  }

  async checkout() {
    await test.step('Click checkout', async () => {
      await this.checkoutButton.click();
    });
  }
}
