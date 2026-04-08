import { test } from '@playwright/test';
import { type Page, type Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly shoppingCartBadge: Locator;
  readonly shoppingCartLink: Locator;
  readonly burgerMenuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.burgerMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  async addItemToCart(itemName: string) {
    await test.step(`Add "${itemName}" to cart`, async () => {
      const item = this.page.locator('[data-test="inventory-item"]').filter({ hasText: itemName });
      await item.locator('button').click();
    });
  }

  async removeItemFromCart(itemName: string) {
    await test.step(`Remove "${itemName}" from cart`, async () => {
      const item = this.page.locator('[data-test="inventory-item"]').filter({ hasText: itemName });
      await item.locator('button').click();
    });
  }

  async getCartCount(): Promise<string> {
    return await test.step('Get cart count', async () => {
      return await this.shoppingCartBadge.innerText();
    });
  }

  async goToCart() {
    await test.step('Navigate to cart', async () => {
      await this.shoppingCartLink.click();
    });
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await test.step(`Sort items by "${option}"`, async () => {
      await this.sortDropdown.selectOption(option);
    });
  }

  async getItemNames(): Promise<string[]> {
    return await test.step('Get item names', async () => {
      return await this.page.locator('[data-test="inventory-item-name"]').allInnerTexts();
    });
  }

  async getItemPrices(): Promise<number[]> {
    return await test.step('Get item prices', async () => {
      const priceTexts = await this.page.locator('[data-test="inventory-item-price"]').allInnerTexts();
      return priceTexts.map(p => parseFloat(p.replace('$', '')));
    });
  }

  async logout() {
    await test.step('Logout', async () => {
      await this.burgerMenuButton.click();
      await this.logoutLink.click();
    });
  }
}
