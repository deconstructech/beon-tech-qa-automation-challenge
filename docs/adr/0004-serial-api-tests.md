# ADR 0004 — Serial mode with shared state for the API lifecycle spec

## Context

The challenge asks for five API tests that chain data: authenticate,
create a booking, read it, update it, delete it. Each step depends on
output from the previous one (token, booking id, expected payload).

The tests need to share state, and the execution order matters.

## Decision

Use `test.describe.configure({ mode: 'serial' })` with shared variables
(`token`, `bookingId`, `expected`) in the describe scope. If any test
fails, later tests in the group are skipped.

## Alternatives considered

| Option                                                         | Why not chosen                                                                                                                                                                                                              |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One test with `test.step()` per stage                          | Valid and even simpler. But produces one pass/fail in the report instead of five, making it harder to see which stage broke.                                                                                                |
| Independent tests, each creating its own preconditions via API | The gold standard for real suites (no coupling, parallel-safe). Overkill here: it would call create + auth in every test just to exercise one verb, adding noise and latency for no isolation benefit on a five-step chain. |
| Shared state via `beforeAll` / `beforeEach`                    | `beforeAll` can set up the token and booking, but update and delete still depend on order. Splitting setup across hooks and tests obscures the flow.                                                                        |

## Consequences

**Positive**

- Each CRUD verb is a separate report entry with its own pass/fail.
- Failure in an early step skips the rest instead of producing five confusing errors.
- The spec reads top-to-bottom like the lifecycle it tests.

**Negative / trade-offs**

- Tests are coupled by design: they cannot run in isolation or in parallel.
- If the shared public API resets or another user mutates the booking mid-run, later tests may fail for external reasons.
- In a production suite this pattern should be replaced with independent tests that set up their own preconditions via API calls in `beforeEach`.
