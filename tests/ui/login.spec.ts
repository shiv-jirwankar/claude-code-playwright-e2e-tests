import { test, expect } from '@utils/test-base';
import { ERROR_MESSAGES, USERS } from '@test-data/users';

test.describe('Login Page', () => {
  test('should display login form on page load', async ({ loginPage, page }) => {
    await test.step('navigate to login page', async () => {
      await loginPage.navigate();
    });

    await test.step('verify login form elements are visible', async () => {
      await expect(page.locator('[data-test="username"]')).toBeVisible();
      await expect(page.locator('[data-test="password"]')).toBeVisible();
      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    });
  });

  test('should login successfully with valid standard user credentials', async ({
    loginPage,
    page,
  }) => {
    await test.step('navigate to login page', async () => {
      await loginPage.navigate();
    });

    await test.step('login with standard user credentials', async () => {
      await loginPage.login(USERS.standard);
    });

    await test.step('verify redirect to inventory page', async () => {
      await expect(page).toHaveURL(/inventory\.html/);
    });
  });

  test('should show error message for locked out user', async ({ loginPage }) => {
    await test.step('navigate to login page', async () => {
      await loginPage.navigate();
    });

    await test.step('login with locked out user credentials', async () => {
      await loginPage.login(USERS.lockedOut);
    });

    await test.step('verify locked out error message', async () => {
      await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.lockedOutUser);
    });
  });

  test('should show error when username is missing', async ({ loginPage }) => {
    await test.step('navigate to login page', async () => {
      await loginPage.navigate();
    });

    await test.step('submit login form without entering credentials', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('verify missing username error message', async () => {
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.missingUsername);
    });
  });

  test('should show error when password is missing', async ({ loginPage }) => {
    await test.step('navigate to login page', async () => {
      await loginPage.navigate();
    });

    await test.step('enter username and submit without password', async () => {
      await loginPage.enterUsername(USERS.standard.username);
      await loginPage.clickLoginButton();
    });

    await test.step('verify missing password error message', async () => {
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.missingPassword);
    });
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await test.step('navigate to login page', async () => {
      await loginPage.navigate();
    });

    await test.step('login with invalid credentials', async () => {
      await loginPage.login({ username: 'invalid_user', password: 'wrong_password' });
    });

    await test.step('verify invalid credentials error message', async () => {
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.invalidCredentials);
    });
  });

  test('should clear error message when error close button is clicked', async ({
    loginPage,
    page,
  }) => {
    await test.step('navigate to login page and trigger error', async () => {
      await loginPage.navigate();
      await loginPage.login(USERS.lockedOut);
      await expect(loginPage.errorMessage).toBeVisible();
    });

    await test.step('close the error message', async () => {
      await page.locator('.error-button').click();
    });

    await test.step('verify error message is dismissed', async () => {
      await expect(loginPage.errorMessage).toBeHidden();
    });
  });
});
