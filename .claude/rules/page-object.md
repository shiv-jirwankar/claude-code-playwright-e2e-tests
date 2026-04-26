---
paths:
  - src/pages/**/*.ts
---

# Page Object Model (POM) Guidelines

## Locator declarations

- Locators are declared as `public readonly` class properties and initialized inline using `this.page.locator(...)`. Never initialize locators in a constructor body.
- Child classes do not declare or inject `page`. They inherit it from `BasePage` via its `constructor(readonly page: Page) {}`. No explicit constructor is needed in child classes.
- Do not use an `_` prefix on locator properties. Since they are public, no wrapper method is needed and there is no name collision to avoid.
- Do not create wrapper methods that simply return a locator property. The spec accesses the property directly.

```ts
// ✅ Correct
export class LoginPage extends BasePage {
  readonly errorMessage = this.page.locator('[data-test="error"]');
}

// ❌ Wrong — constructor initialization
export class LoginPage extends BasePage {
  readonly errorMessage: Locator;
  constructor(page: Page) {
    super(page);
    this.errorMessage = page.locator('[data-test="error"]');
  }
}

// ❌ Wrong — private field + wrapper method
export class LoginPage extends BasePage {
  private readonly _errorMessage = this.page.locator('[data-test="error"]');
  errorMessage(): Locator {
    return this._errorMessage;
  }
}
```

## Action methods

- Action methods (those that `await` something) remain as regular `async` methods.
- Methods should be named for user intent (`addProductToCartByName`, not `clickAddButton`).
- Methods must be atomic — one action per method.
- Methods must not contain test data.
