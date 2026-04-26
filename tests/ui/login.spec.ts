import { test, expect } from '@utils/test-base';
import { ERROR_MESSAGES, USERS } from '@test-data/users';

test.describe('Login Page', () => {
  test('should display login form on page load', async ({ loginPage }) => {
    await test.step('navigate to login page', async () => {
      await loginPage.navigate();
    });

    await test.step('verify login form elements are visible', async () => {
      await expect(loginPage.usernameInput, 'username input should be visible on page load').toBeVisible();
      await expect(loginPage.passwordInput, 'password input should be visible on page load').toBeVisible();
      await expect(loginPage.loginButton, 'login button should be visible on page load').toBeVisible();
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
      await expect(page, 'should redirect to inventory page after successful login').toHaveURL(/inventory\.html/);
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
      await expect(loginPage.errorMessage, 'error message should contain locked out text').toContainText(ERROR_MESSAGES.lockedOutUser);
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
      await expect(loginPage.errorMessage, 'error message should be visible when username is missing').toBeVisible();
      await expect(loginPage.errorMessage, 'error message should indicate username is required').toContainText(ERROR_MESSAGES.missingUsername);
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
      await expect(loginPage.errorMessage, 'error message should be visible when password is missing').toBeVisible();
      await expect(loginPage.errorMessage, 'error message should indicate password is required').toContainText(ERROR_MESSAGES.missingPassword);
    });
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await test.step('navigate to login page', async () => {
      await loginPage.navigate();
    });

    await test.step('login with invalid credentials', async () => {
      await loginPage.login(USERS.invalid);
    });

    await test.step('verify invalid credentials error message', async () => {
      await expect(loginPage.errorMessage, 'error message should be visible for invalid credentials').toBeVisible();
      await expect(loginPage.errorMessage, 'error message should indicate credentials do not match').toContainText(ERROR_MESSAGES.invalidCredentials);
    });
  });

  test('should clear error message when error close button is clicked', async ({
    loginPage,
  }) => {
    await test.step('navigate to login page and trigger error', async () => {
      await loginPage.navigate();
      await loginPage.login(USERS.lockedOut);
      await expect(loginPage.errorMessage, 'error message should be visible before closing').toBeVisible();
    });

    await test.step('close the error message', async () => {
      await loginPage.errorCloseButton.click();
    });

    await test.step('verify error message is dismissed', async () => {
      await expect(loginPage.errorMessage, 'error message should be hidden after clicking close button').toBeHidden();
    });
  });
});
