---
paths:
  - tests/**/*.spec.ts
---

# Test Spec Files Guidelines

## Assertions

- Use Playwright's web-first assertions (`expect(locator).toHaveText(...)`, `toContainText()`, `toHaveCount()`, etc.) directly on locator properties. Never call `textContent()` or `allTextContents()` to read text first.
- Never hardcode expected UI strings inline — always use named constants from `@test-data/*` (e.g. `CHECKOUT_MESSAGES.orderConfirmation`, `ERROR_MESSAGES.lockedOutUser`).

### Assertion messages

Every `expect()` call must include an assertion message as the second argument. The message appears in the HTML report and failure output, so it must describe what the UI *should* show from the user's perspective — not what the code is doing.

**Format**: `'<subject> should <expected state or value>'`

```ts
// ✅ Correct — describes the expected UI state from the user's perspective
await expect(loginPage.errorMessage, 'error message should be visible after failed login').toBeVisible();
await expect(inventoryPage.cartBadge, 'cart badge should show 1 after adding one product').toHaveText('1');
await expect(page, 'should redirect to inventory page after successful login').toHaveURL(/inventory\.html/);

// ❌ Wrong — repeats the locator name, adds no context
await expect(loginPage.errorMessage, 'loginPage.errorMessage').toBeVisible();

// ❌ Wrong — describes the code, not the expected UI state
await expect(loginPage.errorMessage, 'expect error message to contain text').toBeVisible();
```

Rules for writing messages:
- Do not include the locator or variable name — it is already visible in the stack trace
- Do not parrot the assertion type (`'expect X to be visible'`)
- When two assertions share a step, give each a distinct message so failure output is unambiguous

## Accessing page object locators

- Always go through the page object — never use raw `page.locator()` calls in a spec when the locator is already defined as a page object property.
- Access locators as direct properties — no method call parentheses:

```ts
// ✅ Correct — via page object property
await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.lockedOutUser);
await expect(inventoryPage.productItems).toHaveCount(6);

// ❌ Wrong — raw page.locator() bypasses the POM
await expect(page.locator('[data-test="error"]')).toContainText('...');

// ❌ Wrong — wrapper method call
await expect(loginPage.errorMessage()).toContainText('...');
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
- Never hardcode credentials, product names, or expected UI strings inline — always import from `@test-data/*`.
- Only destructure fixture parameters you actually use in the test body. Remove unused ones (e.g. drop `page` if the test never references it directly).

## Test data entries

Use `satisfies` (not `as`) when typing entries in const objects so TypeScript validates the shape without suppressing errors:

```ts
// ✅ Correct
invalid: { username: 'invalid_user', password: 'wrong_password' } satisfies User,

// ❌ Wrong — as cast bypasses shape checking
invalid: { username: 'invalid_user', password: 'wrong_password' } as User,
```
