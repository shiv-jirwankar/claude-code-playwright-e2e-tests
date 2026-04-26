import { Locator, Page } from '@playwright/test';

export async function waitForPageLoad(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
}

export async function waitForElementVisible(locator: Locator): Promise<void> {
  await locator.waitFor({ state: 'visible' });
}

export async function waitForElementHidden(locator: Locator): Promise<void> {
  await locator.waitFor({ state: 'hidden' });
}

export async function waitForNavigation(page: Page, url: string | RegExp): Promise<void> {
  await page.waitForURL(url);
}
