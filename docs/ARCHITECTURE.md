# Architecture

> API layer landed in PR #2. UI pages landed in PR #3.

## Guiding principle

Tests describe **intent**. Page objects and API clients hide **mechanics**.
Fixtures **wire** them together. Factories **own the test data**.

Each layer has one reason to change:

| If this changes…                 | …only this layer changes |
| -------------------------------- | ------------------------ |
| A selector on a page             | That page object         |
| An endpoint path or auth scheme  | The API client           |
| Default test data                | The data factory         |
| How objects are created per test | The fixtures file        |
| A business rule being verified   | The test (spec)          |

## Layers

```text
tests/  (scenarios: what we verify)
   │  uses
   ▼
src/fixtures/  (dependency injection: builds and hands out objects per test)
   │  creates
   ▼
src/pages/   src/api/   (mechanics: how we talk to the UI and the API)
   │  use
   ▼
src/data/   src/types/   src/utils/   (inputs, contracts, shared helpers)
```

### `src/api` — API clients

- Wrap endpoints in domain methods (`create`, `get`, `update`, `delete`).
- Return the raw `APIResponse`; **tests own assertions**, so the same client serves positive and negative tests.
- Auth headers are built in one private method.

### `src/pages` — Page objects ([ADR 0005](adr/0005-page-object-model.md))

- One class per screen: `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutInfoPage`, `CheckoutOverviewPage`, `CheckoutCompletePage`.
- Locators are `private readonly`, defined once in the constructor.
- Methods are named after user intent (`loginAs`, `addRandomDistinctProducts`, `submit`), not clicks.
- Each page exposes `expectLoaded()` (URL + title) to make page transitions explicit.
- Stateful buttons ("Add to cart" / "Remove") use `getByRole` so the label change is verified directly.

### `src/fixtures` — Fixtures _(page fixtures added in PR #3)_

- Extend Playwright's `test` with page objects and API clients.
- Fixtures are lazy: a test only gets what it asks for, so API tests never launch a browser.

### `src/data` — Test data

- Factories return valid defaults that tests override (`buildBooking({ ... })`).
- Values that must be unique on shared public environments include a timestamp.
- `users.ts`: SauceDemo credentials from environment variables with safe demo defaults.
- `customer`: checkout form data kept in one place.

### `src/types` and `src/utils`

- `types`: TypeScript interfaces for API payloads (compile-time contract checks).
- `utils/shuffle.ts`: Fisher-Yates shuffle for unbiased random product selection.
- `utils/locators.ts`: `itemByName` helper reused by inventory, cart, and overview pages.
- `utils/price.ts`: `parsePrice` strips currency symbols from DOM text.

## Test projects

`playwright.config.ts` defines two Playwright projects:

| Project | Folder      | Base URL       | Notes                                          |
| ------- | ----------- | -------------- | ---------------------------------------------- |
| `api`   | `tests/api` | Restful-Booker | Sends `Accept: application/json`; no browser   |
| `ui`    | `tests/ui`  | SauceDemo      | Desktop Chrome; `testIdAttribute: 'data-test'` |

Each project can run alone (`pnpm test:api`, `pnpm test:ui`).

## Conventions

### Locators

Priority order:

1. `data-test` attributes via `getByTestId()`
2. Role + accessible name via `getByRole()` (preferred when the label itself is the behavior under test)
3. Exact text
4. CSS, only as a last resort

No XPath.

### Waiting and synchronization

- Rely on Playwright's auto-waiting for actions and on web-first assertions (`toHaveText`, `toHaveURL`, `toHaveCount`) that retry.
- No hard waits (`waitForTimeout`).
- Explicit synchronization only on real signals: a page-loaded assertion, a URL change, or a network response.

### Assertions

- API clients never assert.
- Page objects may assert their own state (`expectLoaded`).
- Business checks are called from the test so intent stays visible.

### Reporting and debugging

- HTML reporter on every run.
- Screenshots on failure; traces on first retry.

## Quality gate

Every pull request runs in CI:

1. `pnpm lint` — oxlint
2. `pnpm format:check` — oxfmt
3. `pnpm typecheck` — `tsc --noEmit`

Test jobs are added with the API and UI suites.
