import { Page } from '@playwright/test';
import { InventoryPage } from '@pages/inventory-page';
import { LoginPage, User } from '@pages/login-page';
import { USERS } from '@test-data/users';

export async function loginAsStandardUser(page: Page): Promise<InventoryPage> {
  return loginAs(page, USERS.standard);
}

export async function loginAs(page: Page, user: User): Promise<InventoryPage> {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(user);
  return new InventoryPage(page);
}
