---
paths:
  - tests/**/*.spec.ts
---

# Test Spec Files Guidelines

## Assertions

- Use Playwright's web-first assertions (`expect(locator).toHaveText(...)`, `toContainText()`, `toHaveCount()`, etc.) directly on locator properties. Never call `textContent()` or `allTextContents()` to read text first.

## Accessing page object locators

- Access locators as direct properties — no method call parentheses:

```ts
// ✅ Correct — property access
await expect(loginPage.errorMessage).toContainText('Epic sadface');
await expect(inventoryPage.productItems).toHaveCount(6);

// ❌ Wrong — wrapper method call
await expect(loginPage.errorMessage()).toContainText('Epic sadface');
```

- Call action methods normally (they are `async` methods, not properties):

```ts
await loginPage.login(USERS.standard);
await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
```

## Fixtures

- Import `{ test, expect }` from `@utils/test-base`, not from `@playwright/test`, so typed page object fixtures are available.
- Exception: API spec files import directly from `@playwright/test` since they don't use page objects.

## Test steps

Every test body must use `test.step()` to group commands into logical phases. This surfaces clearly in the HTML report and trace viewer when a step fails.

Three standard phases — setup, action, assertion:

```ts
await test.step('login and add product to cart', async () => {
  const inventoryPage = await loginAsStandardUser(page);
  await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
});

await test.step('proceed to checkout', async () => {
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
});

await test.step('verify redirect to checkout step one', async () => {
  await expect(page).toHaveURL(/checkout-step-one\.html/);
});
```

- Assertions must always be in their own step so the report pinpoints exactly what failed.
- `test.step()` can return a value for objects needed in later steps:

```ts
const inventoryPage = await test.step('login as standard user', async () => {
  return loginAsStandardUser(page);
});
```

## Test structure

- Tests are atomic and independent — each test sets up its own state via `navigate()` or `loginAsStandardUser()`. No shared `beforeEach` state.
- Never hardcode credentials or product names inline; always import from `@test-data/*`.
