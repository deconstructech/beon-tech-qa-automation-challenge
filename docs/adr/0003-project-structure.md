# ADR 0003 — Project structure: framework code in `src/`, scenarios in `tests/`, two Playwright projects

## Context

The challenge covers two different systems (a REST API and a web app)
and is evaluated on architecture, DRY code and the use of patterns such as POM
or action classes. The structure should make it obvious where each kind of code
lives, and let API and UI tests run independently.

## Decision

1. **Separate framework code from test code.**
   - `src/` holds reusable code: API clients, page objects, fixtures, test data, types and helpers.
   - `tests/` holds scenarios only. Specs contain no locators, raw URLs or hand-written waits.
2. **Split `src/` by responsibility**, so each folder has one reason to change:
   - `api/` — API clients
   - `pages/` — page objects
   - `fixtures/` — Playwright fixtures that create and inject the objects above
   - `data/` — factories and test data
   - `types/` — TypeScript contracts
   - `utils/` — small shared helpers
3. **Define two Playwright projects** in `playwright.config.ts`:
   - `api` → `tests/api`, Restful-Booker base URL, JSON headers, no browser
   - `ui` → `tests/ui`, SauceDemo base URL, Desktop Chrome, `testIdAttribute: 'data-test'`

## Alternatives considered

| Option                                           | Why not chosen                                                                        |
| ------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Everything in `tests/` (helpers next to specs)   | Mixes reusable code with scenarios; harder to see the architecture and to reuse code. |
| Two separate repos or packages (API and UI)      | Too heavy for this scope; duplicates config and tooling.                              |
| One Playwright project with tags (`@api`, `@ui`) | Works, but cannot give each suite its own base URL and browser settings as cleanly.   |

## Consequences

**Positive**

- Clear layering: a selector change touches one page object, an auth change touches one client.
- API and UI suites run alone (`pnpm test:api`, `pnpm test:ui`) and can be separate CI jobs.
- API tests never launch a browser, because they only use the `request` fixture.
- New pages or endpoints have an obvious home.

**Negative / trade-offs**

- More folders than a minimal solution needs at this size.
- Imports between `tests/` and `src/` use relative paths; path aliases can be added later if they become long.
