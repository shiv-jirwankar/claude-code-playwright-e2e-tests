import { BasePage } from './base-page';
import { ROUTES } from '@helpers/url-helper';

export interface User {
  username: string;
  password: string;
}

export class LoginPage extends BasePage {
  readonly usernameInput = this.page.locator('[data-test="username"]');
  readonly passwordInput = this.page.locator('[data-test="password"]');
  readonly loginButton = this.page.locator('[data-test="login-button"]');
  readonly errorMessage = this.page.locator('[data-test="error"]');
  readonly errorCloseButton = this.page.locator('[data-test="error-button"]');

  async navigate(): Promise<void> {
    await this.page.goto(ROUTES.login);
  }

  async login(user: User): Promise<void> {
    await this.enterUsername(user.username);
    await this.enterPassword(user.password);
    await this.clickLoginButton();
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }
}
