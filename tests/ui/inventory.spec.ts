import { test, expect } from '@utils/test-base';
import { loginAsStandardUser } from '@utils/navigation-helper';
import { PRODUCTS, SORT_OPTIONS } from '@test-data/products';

test.describe('Inventory Page', () => {
  test('should display all 6 products after login', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('verify 6 products are displayed', async () => {
      await expect(inventoryPage.productItems).toHaveCount(6);
    });
  });

  test('should display correct page title', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('verify page title is Products', async () => {
      await expect(inventoryPage.title).toHaveText('Products');
    });
  });

  test('should sort products by name Z to A', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('sort products by name Z to A', async () => {
      await inventoryPage.sortProductsBy(SORT_OPTIONS.nameDescending);
    });

    await test.step('verify products are sorted in descending name order', async () => {
      await expect(inventoryPage.productNames).toHaveText([
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Onesie',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Bike Light',
        'Sauce Labs Backpack',
      ]);
    });
  });

  test('should sort products by price low to high', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('sort products by price low to high', async () => {
      await inventoryPage.sortProductsBy(SORT_OPTIONS.priceLowToHigh);
    });

    await test.step('verify products are sorted in ascending price order', async () => {
      await expect(inventoryPage.productPrices).toHaveText([
        '$7.99',
        '$9.99',
        '$15.99',
        '$15.99',
        '$29.99',
        '$49.99',
      ]);
    });
  });

  test('should add a product to cart and update cart badge', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('add backpack to cart', async () => {
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
    });

    await test.step('verify cart badge shows 1', async () => {
      await expect(inventoryPage.cartBadge).toHaveText('1');
    });
  });

  test('should add multiple products and update cart count', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('add two products to cart', async () => {
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
      await inventoryPage.addProductToCartByName(PRODUCTS.bikeLight.name);
    });

    await test.step('verify cart badge shows 2', async () => {
      await expect(inventoryPage.cartBadge).toHaveText('2');
    });
  });

  test('should remove a product from cart via inventory page', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('add backpack to cart', async () => {
      await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
    });

    await test.step('remove backpack from cart', async () => {
      await inventoryPage.removeProductFromCartByName(PRODUCTS.backpack.name);
    });

    await test.step('verify cart badge is hidden', async () => {
      await expect(inventoryPage.cartBadge).toBeHidden();
    });
  });
});
