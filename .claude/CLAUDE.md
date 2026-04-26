# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

E2E test automation framework using Playwright (UI + API) targeting [SauceDemo](https://www.saucedemo.com/). Built for learning Claude Code concepts in practice.

## Commands

```bash
# Install dependencies (first time)
npm install
npx playwright install          # install browsers

# Run tests
npm test                        # all tests
npm run test:ui                 # UI tests only (tests/ui/)
npm run test:api                # API tests only (tests/api/)
npm run test:headed             # headed mode (visible browser)
npm run test:debug              # Playwright inspector

# Run a single spec file
npx playwright test tests/ui/login.spec.ts

# Run a single test by name
npx playwright test --grep "should login successfully"

# Linting
npm run lint                    # tsc + eslint (run both)
npm run lint:ts                 # TypeScript type-check only
npm run lint:eslint             # ESLint only

# View HTML report from last run
npm run test:report
```

## Architecture

### Path Aliases (tsconfig.json)

All imports use aliases — never use relative `../../` paths:

| Alias | Resolves to |
|---|---|
| `@pages/*` | `src/pages/*` |
| `@helpers/*` | `src/helpers/*` |
| `@test-data/*` | `tests/test-data/*` |
| `@utils/*` | `tests/utils/*` |

### Page Object Model

`BasePage` (`src/pages/base-page.ts`) is the abstract base class all page objects extend. It exposes shared UI elements (cart badge, burger menu) and requires each subclass to implement `navigate()`.

**Locators are `public readonly` class properties, initialized inline using `this.page`.** Child classes do not declare or inject `page` — they inherit it from `BasePage` via `constructor(readonly page: Page) {}`. No explicit constructor is needed in child classes.

**Spec files access locators directly as properties, not via wrapper methods.** Use Playwright's web-first assertions directly on the locator property:

```ts
// ✅ Correct — direct property access, web-first assertion
await expect(loginPage.errorMessage).toContainText('Epic sadface');
await expect(inventoryPage.productItems).toHaveCount(6);

// ❌ Wrong — wrapper method call
await expect(loginPage.errorMessage()).toContainText('Epic sadface');

// ❌ Wrong — page object returning text forces sync assertions
expect(await loginPage.getErrorMessage()).toContain('Epic sadface');
```

Locator properties use the clean public name directly (e.g., `readonly errorMessage = this.page.locator(...)`). No `_` prefix, no wrapper methods. Action methods (those that `await` something) remain as regular `async` methods.

### Custom Test Fixture (`tests/utils/test-base.ts`)

Tests import `{ test, expect }` from `@utils/test-base`, **not** from `@playwright/test`. This gives every test typed page objects as fixture parameters with zero boilerplate:

```ts
import { test, expect } from '@utils/test-base';

test('example', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => { ... });
```

Available fixtures: `loginPage`, `inventoryPage`, `cartPage`, `checkoutPage` (plus all built-in Playwright fixtures like `page`, `request`).

### Navigation Helper (`tests/utils/navigation-helper.ts`)

`loginAsStandardUser(page)` and `loginAs(page, user)` perform a full login and return an `InventoryPage`. Used in tests that start after login — keeps test bodies focused on the scenario being tested.

### Test Data (`tests/test-data/`)

- `users.ts` — `USERS` const (standard, lockedOut, problem, performanceGlitch, invalid) and `ERROR_MESSAGES` const. The `User` interface lives in `login-page.ts` (single source of truth) and is re-exported from `users.ts` for convenience.
- `products.ts` — `PRODUCTS` const (all 6 SauceDemo products), `SORT_OPTIONS`, `CHECKOUT_INFO`, `ALL_PRODUCT_NAMES_AZ`, `ALL_PRODUCT_PRICES_LOW_TO_HIGH`, `CHECKOUT_MESSAGES`

Never hardcode credentials, product names, or expected UI strings inline in tests — always import from `@test-data/*`.

Const entries use `satisfies` instead of `as` to get shape-checking without widening the type:

```ts
// ✅ Correct — shape-checked at definition, literal types preserved
standard: { username: 'standard_user', password: 'secret_sauce' } satisfies User,

// ❌ Wrong — suppresses type errors, treats incomplete objects as valid
standard: { username: 'standard_user', password: 'secret_sauce' } as User,
```

### API Tests

`tests/api/public-api.spec.ts` uses `test.use({ baseURL: 'https://reqres.in' })` to override the SauceDemo base URL and tests pure HTTP with the `request` fixture. Import `test` and `expect` directly from `@playwright/test` (not test-base) since no page objects are needed.

## Code Style

- All file names in **kebab-case** (`login-page.ts`, `cart-page.ts`)
- TypeScript only — no JavaScript
- Tests are atomic and independent: each test calls `navigate()` or `loginAsStandardUser()` in its own body; no shared `beforeEach` state
- Page object methods perform one action and are named for user intent (`addProductToCartByName`, not `clickAddButton`)
- Page object methods must not contain test data

### Test Steps

Every test body must be wrapped in `test.step()` calls to group related actions into logical phases. This makes the HTML report and trace viewer clearly show which step failed.

Three standard phases:

```ts
// 1. Setup — preconditions (login, add to cart, navigate)
await test.step('login and add product to cart', async () => {
  const inventoryPage = await loginAsStandardUser(page);
  await inventoryPage.addProductToCartByName(PRODUCTS.backpack.name);
});

// 2. Action — the behaviour under test
await test.step('proceed to checkout', async () => {
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
});

// 3. Assertion — always its own step so failures are pinpointed
await test.step('verify redirect to checkout step one', async () => {
  await expect(page).toHaveURL(/checkout-step-one\.html/);
});
```

`test.step()` can return a value — use this when a step produces an object needed later:

```ts
const inventoryPage = await test.step('login as standard user', async () => {
  return loginAsStandardUser(page);
});
```

## Linting

ESLint 9 flat config (`eslint.config.cjs`):
- `eslint-plugin-playwright` (`flat/recommended`) on `tests/**/*.spec.ts`
- `@typescript-eslint` rules on all `.ts` files

Key enforced rule: **no `allTextContents()` / `textContent()` in specs** — use `toHaveText()`, `toContainText()`, `toHaveCount()` etc. instead.

## Playwright Config

- `baseURL`: `https://www.saucedemo.com` (overridable via `BASE_URL` env var)
- Runs **chromium only** locally; firefox and webkit are commented out
- `retries: 2` in CI, `0` locally
- Artifacts on failure: trace (`on-first-retry`), screenshot, video
- HTML report written to `playwright-report/`
