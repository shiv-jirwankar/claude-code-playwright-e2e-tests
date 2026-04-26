import { Page } from '@playwright/test';

export abstract class BasePage {
  readonly cartBadge = this.page.locator('.shopping_cart_badge');
  readonly burgerMenuButton = this.page.locator('#react-burger-menu-btn');
  readonly cartLink = this.page.locator('.shopping_cart_link');

  constructor(readonly page: Page) {}

  async navigateToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async openMenu(): Promise<void> {
    await this.burgerMenuButton.click();
  }

  abstract navigate(): Promise<void>;
}
