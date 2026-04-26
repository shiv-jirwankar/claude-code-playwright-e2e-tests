import { test, expect } from '@utils/test-base';
import { loginAsStandardUser } from '@utils/navigation-helper';
import { PRODUCTS } from '@test-data/products';

test.describe('Shopping Cart', () => {
  test('should show empty cart when no items added', async ({ page, cartPage }) => {
    await test.step('login and navigate to cart', async () => {
      await loginAsStandardUser(page); // login only; navigate directly to cart
      await cartPage.navigate();
    });

    await test.step('verify cart is empty', async () => {
      await expect(cartPage.cartItems, 'cart should contain no items when none were added').toHaveCount(0);
    });
  });

  test('should display added product in cart', async ({ page, cartPage }) => {
    await test.step('login and add product to cart', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
    });

    await test.step('navigate to cart', async () => {
      await cartPage.navigate();
    });

    await test.step('verify backpack is visible in cart', async () => {
      await expect(cartPage.cartItemByName(PRODUCTS.backpack.name), 'backpack should be visible in the cart').toBeVisible();
    });
  });

  test('should remove item from cart', async ({ page, cartPage }) => {
    await test.step('login and add product to cart', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
    });

    await test.step('navigate to cart and remove item', async () => {
      await cartPage.navigate();
      await cartPage.removeItemByName(PRODUCTS.backpack.name);
    });

    await test.step('verify cart is empty', async () => {
      await expect(cartPage.cartItems, 'cart should be empty after removing the only item').toHaveCount(0);
    });
  });

  test('should preserve cart contents after navigating away and returning', async ({
    page,
    cartPage,
  }) => {
    await test.step('login and add product to cart', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
      await inventoryPage.navigate();
    });

    await test.step('navigate back to cart', async () => {
      await cartPage.navigate();
    });

    await test.step('verify backpack is still in cart', async () => {
      await expect(cartPage.cartItemByName(PRODUCTS.backpack.name), 'backpack should still be in cart after navigating away and returning').toBeVisible();
    });
  });

  test('should proceed to checkout from cart', async ({ page, cartPage }) => {
    await test.step('login and add product to cart', async () => {
      const inventoryPage = await loginAsStandardUser(page);
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
    });

    await test.step('navigate to cart and proceed to checkout', async () => {
      await cartPage.navigate();
      await cartPage.proceedToCheckout();
    });

    await test.step('verify redirect to checkout step one', async () => {
      await expect(page, 'should redirect to checkout step one after proceeding from cart').toHaveURL(/checkout-step-one\.html/);
    });
  });
});
