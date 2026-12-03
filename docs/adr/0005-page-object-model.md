# ADR 0005 — Page Object Model for SauceDemo UI tests

## Context

The challenge requires automating a six-screen checkout flow on SauceDemo
(login, inventory, cart, checkout info, checkout overview, checkout complete).
The evaluation rubric weights locator strategy, wait handling, page transitions,
and use of scalable design patterns such as POM, Screenplay, or Action classes.

## Decision

Use the Page Object Model (POM) with one class per screen. Each page object:

- Keeps locators as `private readonly` fields defined in the constructor.
- Exposes intent-named methods (`loginAs`, `addRandomDistinctProducts`, `submit`)
  instead of raw click/fill calls.
- Provides an `expectLoaded()` method that asserts URL and page title, used as
  the synchronization point after every navigation.
- Never asserts business outcomes; only asserts its own state. The test owns
  all business checks so intent stays visible.

Locators follow a priority order:

1. `data-test` attributes via `getByTestId()` (SauceDemo exposes them on most elements).
2. Role + accessible name via `getByRole()` (used for stateful buttons like
   "Add to cart" / "Remove", where the label change is the behavior under test).
3. Exact text.
4. CSS as a last resort.

No XPath.

## Alternatives considered

| Option                                   | Why not chosen                                                                                                                                                                          |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Screenplay pattern (Actor-Task-Question) | Most scalable and SOLID, but heavier to set up. Overkill for a single linear flow with six screens.                                                                                     |
| Action classes on top of page objects    | Useful when flows cross many pages and multiple tests reuse the same journey. For one test with one flow, the indirection adds complexity without benefit. Easy to add later if needed. |
| No abstraction (inline locators in spec) | Violates DRY and ties tests to DOM structure. Any selector change ripples through every test that touches the element.                                                                  |

## Consequences

**Positive**

- Each screen is a self-contained class; a selector change is a one-line fix.
- `expectLoaded()` makes page transitions explicit and handles synchronization
  without hard waits; Playwright's web-first assertions retry until the page settles.
- The spec reads like acceptance criteria: no locators, no raw URLs, no waits.
- Fixtures inject page objects, so tests have no `new Page()` boilerplate.

**Negative / trade-offs**

- Six small files for a single test flow is more structure than a minimal solution needs.
- If the suite grew to many cross-page journeys, an action layer on top of POM
  would reduce duplication across specs.
