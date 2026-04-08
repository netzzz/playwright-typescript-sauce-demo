import { test, expect } from '../fixtures/test-fixtures';

test.describe('Checkout', () => {
  test.beforeEach(async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.goToCart();
    await cartPage.checkout();
  });

  test('should complete checkout with valid information', async ({ checkoutPage, page }) => {
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continue();
    await expect(page).toHaveURL(/checkout-step-two/);

    await checkoutPage.finish();
    const header = await checkoutPage.getCompleteHeader();
    expect(header).toContain('Thank you for your order');
  });

  test('should show error when first name is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('', 'Doe', '12345');
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('should show error when last name is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('John', '', '12345');
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('should show error when postal code is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('John', 'Doe', '');
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('should display order total on overview page', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continue();
    const total = await checkoutPage.getTotal();
    expect(total).toContain('Total:');
  });

  test('should navigate back home after completing order', async ({ checkoutPage, page }) => {
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.backHome();
    await expect(page).toHaveURL(/inventory/);
  });
});
