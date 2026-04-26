# test-automation-claude-code

End-to-end test automation framework using Playwright and TypeScript, targeting [SauceDemo](https://www.saucedemo.com/). Built to practise Claude Code concepts in a real project.

---

## Tech stack

| Tool | Version |
|---|---|
| [Playwright](https://playwright.dev/) | ^1.49 |
| TypeScript | ^5.7 |
| Node.js | >=18 |
| ESLint | ^9 (flat config) |

---

## Getting started

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run all tests
npm test
```

---

## Running tests

```bash
npm test                  # all tests (UI + API)
npm run test:ui           # UI tests only  (tests/ui/)
npm run test:api          # API tests only (tests/api/)
npm run test:headed       # run with a visible browser window
npm run test:debug        # open Playwright Inspector
npm run test:report       # open the HTML report from the last run

# Run a single spec file
npx playwright test tests/ui/login.spec.ts

# Run a single test by name
npx playwright test --grep "should login successfully"
```

---

## Project structure

```
├── src/
│   ├── pages/            # Page Object Model classes
│   │   ├── base-page.ts
│   │   ├── login-page.ts
│   │   ├── inventory-page.ts
│   │   ├── cart-page.ts
│   │   └── checkout-page.ts
│   └── helpers/          # Shared helpers (e.g. URL constants)
│
├── tests/
│   ├── ui/               # UI spec files
│   │   ├── login.spec.ts
│   │   ├── inventory.spec.ts
│   │   ├── cart.spec.ts
│   │   └── checkout.spec.ts
│   ├── api/              # API spec files
│   ├── test-data/        # Test data constants (users, products)
│   └── utils/            # Custom fixtures and navigation helpers
│
├── playwright.config.ts
├── tsconfig.json
└── eslint.config.js
```

---

## Architecture

### Page Object Model

All page objects extend `BasePage` (`src/pages/base-page.ts`), which holds shared locators (`cartBadge`, `burgerMenuButton`, `cartLink`) and requires each subclass to implement `navigate()`.

Locators are declared as `public readonly` class properties initialized inline using `this.page`. Child classes inherit `page` from `BasePage` — no constructor or `page` declaration is needed in them:

```ts
export class LoginPage extends BasePage {
  readonly usernameInput = this.page.locator('[data-test="username"]');
  readonly errorMessage  = this.page.locator('[data-test="error"]');

  async navigate(): Promise<void> {
    await this.page.goto(ROUTES.login);
  }
}
```

### Custom test fixture

Tests import `{ test, expect }` from `@utils/test-base` instead of `@playwright/test`. This provides typed page object fixtures with zero boilerplate:

```ts
import { test, expect } from '@utils/test-base';

test('example', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
  // all page objects are ready to use
});
```

### Navigation helper

`loginAsStandardUser(page)` logs in and returns an `InventoryPage`. Used in tests that start after the login step so the test body stays focused on the scenario under test.

### Test steps

Every test groups its commands into `test.step()` calls for clear reporting and easier debugging:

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

### Path aliases

All imports use aliases — no relative `../../` paths:

| Alias | Resolves to |
|---|---|
| `@pages/*` | `src/pages/*` |
| `@helpers/*` | `src/helpers/*` |
| `@test-data/*` | `tests/test-data/*` |
| `@utils/*` | `tests/utils/*` |

### Test data

- `tests/test-data/users.ts` — `USERS` (standard, lockedOut, problem, performanceGlitch) and `ERROR_MESSAGES`
- `tests/test-data/products.ts` — `PRODUCTS`, `SORT_OPTIONS`, `CHECKOUT_INFO`

Never hardcode credentials or product names inline in tests.

---

## Linting

```bash
npm run lint          # TypeScript type-check + ESLint
npm run lint:ts       # TypeScript only
npm run lint:eslint   # ESLint only
```

ESLint uses the flat config format (`eslint.config.js`):
- `eslint-plugin-playwright` on `tests/**/*.spec.ts`
- `@typescript-eslint` rules on all `.ts` files

---

## Playwright config highlights

| Setting | Value |
|---|---|
| Base URL | `https://www.saucedemo.com` (overridable via `BASE_URL` env var) |
| Browser | Chromium (Firefox and WebKit commented out) |
| Retries | 2 in CI, 0 locally |
| Workers | 2 in CI, auto locally |
| On failure | Screenshot + trace (on first retry) + video (on first retry) |
| Report | HTML → `playwright-report/` |
