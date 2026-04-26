import { Locator } from 'playwright/types/test';
import { BasePage } from './base-page';
import { ROUTES } from '@helpers/url-helper';

export class CartPage extends BasePage {
  readonly pageTitle = this.page.locator('.title');
  readonly cartItems = this.page.locator('.cart_item');
  readonly checkoutButton = this.page.locator('[data-test="checkout"]');
  readonly continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');

  async navigate(): Promise<void> {
    await this.page.goto(ROUTES.cart);
  }

  cartItemByName(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }

  async removeItemByName(productName: string): Promise<void> {
    await this.cartItems.filter({ hasText: productName }).locator('[data-test^="remove"]').click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
