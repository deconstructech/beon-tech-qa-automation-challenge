# ADR 0001 — Use Playwright Test with TypeScript

## Context

The challenge requires automated API tests (Restful-Booker) and UI tests
(SauceDemo), and recommends TypeScript with Playwright or Cypress.
The evaluation focuses on locator strategy, wait handling, architecture,
and clean code.

I want one toolchain for both API and UI tests, reliable synchronization
without hand-written waits, and good debugging evidence when tests fail.

## Decision

I'm using **Playwright Test** (`@playwright/test`) with **TypeScript**.

## Alternatives considered

| Option                     | Why not chosen                                                                                                                                                          |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cypress                    | Strong DX, but API testing and multi-tab/multi-origin flows are more limited; runs inside the browser, which complicates some scenarios.                                |
| Selenium / Selenide (Java) | I have built large suites with it, but it needs a separate runner, assertion library, API client (REST Assured) and grid setup. More plumbing for the same result here. |
| WebdriverIO                | Capable, but Playwright's built-in fixtures, tracing and API client fit this scope better.                                                                              |

## Consequences

**Positive**

- One runner for API (`request` fixture) and UI (`page` fixture).
- Auto-waiting and retrying web-first assertions reduce flakiness.
- Built-in parallelism, HTML reporter, screenshots and Trace Viewer.
- TypeScript catches payload and API misuse at compile time.

**Negative / trade-offs**

- Playwright's WebKit is not real Safari; real-device and real-Safari coverage would need another tool.
- Team members coming from Java/Selenium need a short ramp-up on async/await and fixtures.
