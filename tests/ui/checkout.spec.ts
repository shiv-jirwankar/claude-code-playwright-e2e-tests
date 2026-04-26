import { test, expect } from '@utils/test-base';
import { loginAsStandardUser } from '@utils/navigation-helper';
import { CHECKOUT_INFO, CHECKOUT_MESSAGES, PRODUCTS } from '@test-data/products';

test.describe('Checkout Flow', () => {
  test('should complete checkout successfully with valid information', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    await test.step('login and add product to cart', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
    });

    await test.step('navigate to cart and proceed to checkout', async () => {
      await cartPage.navigate();
      await cartPage.proceedToCheckout();
    });

    await test.step('fill personal info and proceed to overview', async () => {
      await checkoutPage.fillPersonalInfo(
        CHECKOUT_INFO.firstName,
        CHECKOUT_INFO.lastName,
        CHECKOUT_INFO.postalCode
      );
      await checkoutPage.continueToOverview();
    });

    await test.step('complete checkout', async () => {
      await checkoutPage.completeCheckout();
    });

    await test.step('verify order confirmation is displayed', async () => {
      await expect(checkoutPage.orderConfirmation, 'order confirmation message should be displayed after completing checkout').toHaveText(CHECKOUT_MESSAGES.orderConfirmation);
    });
  });

  test('should show error when all personal information fields are empty', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    await test.step('login, add product, and reach checkout step one', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
      await cartPage.navigate();
      await cartPage.proceedToCheckout();
    });

    await test.step('submit checkout form without filling any info', async () => {
      await checkoutPage.continueToOverview();
    });

    await test.step('verify first name required error', async () => {
      await expect(checkoutPage.errorMessage, 'error message should indicate first name is required when all fields are empty').toContainText(CHECKOUT_MESSAGES.errorFirstNameRequired);
    });
  });

  test('should show error when first name is missing', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    await test.step('login, add product, and reach checkout step one', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
      await cartPage.navigate();
      await cartPage.proceedToCheckout();
    });

    await test.step('fill info without first name and submit', async () => {
      await checkoutPage.fillPersonalInfo('', CHECKOUT_INFO.lastName, CHECKOUT_INFO.postalCode);
      await checkoutPage.continueToOverview();
    });

    await test.step('verify first name required error', async () => {
      await expect(checkoutPage.errorMessage, 'error message should indicate first name is required when omitted').toContainText(CHECKOUT_MESSAGES.errorFirstNameRequired);
    });
  });

  test('should display item on overview page after proceeding', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    await test.step('login, add product, and reach checkout step one', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
      await cartPage.navigate();
      await cartPage.proceedToCheckout();
    });

    await test.step('fill personal info and proceed to overview', async () => {
      await checkoutPage.fillPersonalInfo(
        CHECKOUT_INFO.firstName,
        CHECKOUT_INFO.lastName,
        CHECKOUT_INFO.postalCode
      );
      await checkoutPage.continueToOverview();
    });

    await test.step('verify subtotal is displayed on overview', async () => {
      await expect(checkoutPage.subtotalPrice, 'subtotal price should be displayed on the overview page').toContainText('$');
    });
  });

  test('should allow cancelling checkout from step one and return to cart', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    await test.step('login, add product, and reach checkout step one', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
      await cartPage.navigate();
      await cartPage.proceedToCheckout();
    });

    await test.step('cancel checkout from step one', async () => {
      await checkoutPage.cancelCheckout();
    });

    await test.step('verify redirect back to cart', async () => {
      await expect(page, 'should redirect back to cart page after cancelling from step one').toHaveURL(/cart\.html/);
    });
  });

  test('should allow cancelling from overview and return to inventory', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    await test.step('login, add product, and reach checkout overview', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
      await cartPage.navigate();
      await cartPage.proceedToCheckout();
      await checkoutPage.fillPersonalInfo(
        CHECKOUT_INFO.firstName,
        CHECKOUT_INFO.lastName,
        CHECKOUT_INFO.postalCode
      );
      await checkoutPage.continueToOverview();
    });

    await test.step('cancel from overview', async () => {
      await checkoutPage.cancelCheckout();
    });

    await test.step('verify redirect back to inventory', async () => {
      await expect(page, 'should redirect back to inventory page after cancelling from overview').toHaveURL(/inventory\.html/);
    });
  });
});
