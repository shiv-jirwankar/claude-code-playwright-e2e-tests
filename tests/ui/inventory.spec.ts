import { test, expect } from '@utils/test-base';
import { loginAsStandardUser } from '@utils/navigation-helper';
import { ALL_PRODUCT_NAMES_AZ, ALL_PRODUCT_PRICES_LOW_TO_HIGH, PRODUCTS, SORT_OPTIONS } from '@test-data/products';

test.describe('Inventory Page', () => {
  test('should display all 6 products after login', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('verify 6 products are displayed', async () => {
      await expect(inventoryPage.productItems, 'inventory should display all 6 products').toHaveCount(6);
    });
  });

  test('should display correct page title', async ({ page }) => {
    const inventoryPage = await test.step('login as standard user', async () => {
      return loginAsStandardUser(page);
    });

    await test.step('verify page title is Products', async () => {
      await expect(inventoryPage.title, 'page title should display Products').toHaveText('Products');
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
      await expect(inventoryPage.productNames, 'products should be sorted by name Z to A').toHaveText([...ALL_PRODUCT_NAMES_AZ].reverse());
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
      await expect(inventoryPage.productPrices, 'products should be sorted by price low to high').toHaveText([...ALL_PRODUCT_PRICES_LOW_TO_HIGH]);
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
      await expect(inventoryPage.cartBadge, 'cart badge should show 1 after adding one product').toHaveText('1');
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
      await expect(inventoryPage.cartBadge, 'cart badge should show 2 after adding two products').toHaveText('2');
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
      await expect(inventoryPage.cartBadge, 'cart badge should be hidden after removing all products').toBeHidden();
    });
  });
});
