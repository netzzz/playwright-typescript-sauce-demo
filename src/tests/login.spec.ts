import { test, expect } from '../fixtures/test-fixtures';

test.describe('Login', () => {
  test('login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });

  test('show error for locked out user', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('locked out');
  });

  test('show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login('invalid_user', 'wrong_password');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('show error when username is empty', async ({ loginPage }) => {
    await loginPage.login('', 'secret_sauce');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

  test('show error when password is empty', async ({ loginPage }) => {
    await loginPage.login('standard_user', '');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Password is required');
  });
});
