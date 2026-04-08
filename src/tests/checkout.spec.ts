import { test, expect } from '../fixtures/test-fixtures';

test.describe('Checkout', () => {
  test.beforeEach(async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.goToCart();
    await cartPage.checkout();
  });

  test('complete checkout with valid information', async ({ checkoutPage, page }) => {
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continue();
    await test.step('Expect URL to contain "checkout-step-two"', async () => {
      await expect(page).toHaveURL(/checkout-step-two/);
    });

    await checkoutPage.finish();
    const header = await checkoutPage.getCompleteHeader();
    await test.step('Expect header to contain "Thank you for your order"', async () => {
      expect(header).toContain('Thank you for your order');
    });
  });

  test('show error when first name is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('', 'Doe', '12345');
    await checkoutPage.continue();
    await test.step('Expect error to contain "First Name is required"', async () => {
      await expect(checkoutPage.errorMessage).toContainText('First Name is required');
    });
  });

  test('show error when last name is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('John', '', '12345');
    await checkoutPage.continue();
    await test.step('Expect error to contain "Last Name is required"', async () => {
      await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
    });
  });

  test('show error when postal code is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('John', 'Doe', '');
    await checkoutPage.continue();
    await test.step('Expect error to contain "Postal Code is required"', async () => {
      await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
    });
  });

  test('display order total on overview page', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continue();
    const total = await checkoutPage.getTotal();
    await test.step('Expect total to contain "Total:"', async () => {
      expect(total).toContain('Total:');
    });
  });

  test('navigate back home after completing order', async ({ checkoutPage, page }) => {
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.backHome();
    await test.step('Expect URL to contain "inventory"', async () => {
      await expect(page).toHaveURL(/inventory/);
    });
  });
});
