import { test } from '@playwright/test';
import { type Page, type Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;
  readonly summaryTotal: Locator;
  readonly completeHeader: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.summaryTotal = page.locator('[data-test="total-label"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await test.step(`Fill checkout info: "${firstName} ${lastName}", zip="${postalCode}"`, async () => {
      await this.firstNameInput.fill(firstName);
      await this.lastNameInput.fill(lastName);
      await this.postalCodeInput.fill(postalCode);
    });
  }

  async continue() {
    await test.step('Click continue', async () => {
      await this.continueButton.click();
    });
  }

  async finish() {
    await test.step('Click finish', async () => {
      await this.finishButton.click();
    });
  }

  async getTotal(): Promise<string> {
    return await test.step('Get order total', async () => {
      return await this.summaryTotal.innerText();
    });
  }

  async getCompleteHeader(): Promise<string> {
    return await test.step('Get completion header', async () => {
      return await this.completeHeader.innerText();
    });
  }

  async backHome() {
    await test.step('Click back to home', async () => {
      await this.backHomeButton.click();
    });
  }
}
