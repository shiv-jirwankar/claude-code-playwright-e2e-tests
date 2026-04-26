import { BasePage } from './base-page';
import { ROUTES } from '@helpers/url-helper';

export class CheckoutPage extends BasePage {
  readonly firstNameInput = this.page.locator('[data-test="firstName"]');
  readonly lastNameInput = this.page.locator('[data-test="lastName"]');
  readonly postalCodeInput = this.page.locator('[data-test="postalCode"]');
  readonly continueButton = this.page.locator('[data-test="continue"]');
  readonly errorMessage = this.page.locator('[data-test="error"]');
  readonly subtotalPrice = this.page.locator('.summary_subtotal_label');
  readonly taxAmount = this.page.locator('.summary_tax_label');
  readonly totalPrice = this.page.locator('.summary_total_label');
  readonly finishButton = this.page.locator('[data-test="finish"]');
  readonly cancelButton = this.page.locator('[data-test="cancel"]');
  readonly orderConfirmation = this.page.locator('.complete-header');

  async navigate(): Promise<void> {
    await this.page.goto(ROUTES.checkoutStepOne);
  }

  async fillPersonalInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async completeCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  async cancelCheckout(): Promise<void> {
    await this.cancelButton.click();
  }
}
