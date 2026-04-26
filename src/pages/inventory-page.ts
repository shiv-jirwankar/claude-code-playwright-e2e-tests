import { BasePage } from './base-page';
import { ROUTES } from '@helpers/url-helper';

export class InventoryPage extends BasePage {
  readonly title = this.page.locator('.title');
  readonly inventoryList = this.page.locator('.inventory_list');
  readonly productItems = this.page.locator('.inventory_item');
  readonly sortDropdown = this.page.locator('[data-test="product-sort-container"]');
  readonly productNames = this.productItems.locator('.inventory_item_name');
  readonly productPrices = this.productItems.locator('.inventory_item_price');

  async navigate(): Promise<void> {
    await this.page.goto(ROUTES.inventory);
  }

  async addProductToCartByName(productName: string): Promise<void> {
    const item = this.getProductItemByName(productName);
    await item.locator('[data-test^="add-to-cart"]').click();
  }

  async removeProductFromCartByName(productName: string): Promise<void> {
    const item = this.getProductItemByName(productName);
    await item.locator('[data-test^="remove"]').click();
  }

  async sortProductsBy(sortOption: string): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
  }

  async openProductByName(productName: string): Promise<void> {
    await this.inventoryList.getByText(productName, { exact: true }).click();
  }

  private getProductItemByName(name: string) {
    return this.productItems.filter({ hasText: name });
  }
}
