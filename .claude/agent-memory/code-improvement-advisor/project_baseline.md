---
name: Project Baseline — Initial Review (2026-04-26)
description: Quality baseline and known issues found during the first full review of all page objects, specs, and infrastructure files
type: project
---

Reviewed all page objects, spec files, test-data, utils, and config on 2026-04-26.

**Overall quality: Good.** The architecture, POM structure, fixture design, step grouping, and test-data separation are solid. Issues found are non-blocking but worth fixing.

**Known issues discovered:**

1. `cart-page.ts` line 1: imports `Locator` from `'playwright/types/test'` — should be `'@playwright/test'`. This is the only bad import path in page objects.

2. `users.ts`: `User` interface is duplicated — defined in both `tests/test-data/users.ts` AND `src/pages/login-page.ts`. `navigation-helper.ts` imports `User` from `@pages/login-page`. The canonical home should be `@test-data/users`; `login-page.ts` should import it from there.

3. `login.spec.ts` lines 11–13: locators are re-declared inline via `page.locator(...)` instead of using `loginPage.usernameInput`, `loginPage.passwordInput`, `loginPage.loginButton` properties. This defeats the POM abstraction.

4. `login.spec.ts` line 85: hardcoded invalid credentials `{ username: 'invalid_user', password: 'wrong_password' }` inline instead of importing from `@test-data/users`.

5. `login.spec.ts` line 105: `page.locator('.error-button')` used inline instead of adding an `errorCloseButton` locator property to `LoginPage`.

6. `checkout.spec.ts` line 33: order confirmation text `'Thank you for your order!'` is hardcoded inline — should be in a `MESSAGES` or similar const in `@test-data/*`.

7. `checkout.spec.ts` lines 53, 75: `'First Name is required'` hardcoded inline — should be in `@test-data/users` `ERROR_MESSAGES` or a checkout-specific const.

8. `inventory.spec.ts` lines 36–44 and 57–65: full product name arrays and price arrays hardcoded inline in sort assertions. These should live in `@test-data/products`.

9. `checkout.spec.ts` lines 30–33: assertion is inside the same `test.step()` as the final action (`completeCheckout()`). The assertion step should be separate.

10. `CheckoutPage`: no `checkoutItems` locator for the overview page — specs verify the overview indirectly via `subtotalPrice`. A `cartItems` or `overviewItems` locator would improve coverage expressiveness.

11. `eslint.config.js` uses CommonJS `require()` syntax — project is pure TypeScript/ESM by convention; config can use `import` with `"type": "module"` or stay as `.cjs` extension for clarity. Minor inconsistency.

**Intentional patterns confirmed as correct (do not flag):**
- No constructor in child page object classes — inherits from BasePage.
- Locators as inline `public readonly` properties.
- `test`/`expect` from `@utils/test-base` in all UI specs.
- `loginAsStandardUser` returns `InventoryPage` and is used correctly.
- API tests (not in scope here) would correctly import from `@playwright/test`.
