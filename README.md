# BEON QA Automation Challenge

Playwright + TypeScript test automation framework covering:

- **API**: booking lifecycle on [Restful-Booker](https://restful-booker.herokuapp.com/)
- **UI**: end-to-end checkout on [SauceDemo](https://www.saucedemo.com/)

Formatting and linting run on the [Oxc](https://oxc.rs/) toolchain
(oxfmt + oxlint) and are enforced in CI.

## Tech stack

| Tool                                               | Purpose                                                |
| -------------------------------------------------- | ------------------------------------------------------ |
| [Playwright Test](https://playwright.dev/)         | Test runner, browser automation, API client, reporting |
| TypeScript                                         | Typed test code and API contracts                      |
| [oxfmt](https://oxc.rs/docs/guide/usage/formatter) | Formatter (single quotes, no semicolons)               |
| [oxlint](https://oxc.rs/docs/guide/usage/linter)   | Linter                                                 |
| pnpm                                               | Package manager                                        |
| GitHub Actions                                     | CI quality gate on every pull request                  |

## Prerequisites

- Node.js 22 LTS
- pnpm (version pinned in `package.json` → `packageManager`; run `corepack enable` to use it)
- Git

## Installation

```bash
git clone https://github.com/deconstructech/beon-tech-qa-automation-challenge.git
cd beon-tech-qa-automation-challenge
pnpm install
pnpm exec playwright install --with-deps chromium
cp .env.example .env
```

`.env` holds the demo credentials used by the tests. Defaults are provided
in code for these public demo apps; in a real project there would be no defaults
and secrets would come from the CI secret store.

## Scripts

| Command               | What it does                                    | Status            |
| --------------------- | ----------------------------------------------- | ----------------- |
| `pnpm test`           | Run all tests (API + UI), headless              | Available from #2 |
| `pnpm test:api`       | Run API tests only                              | Available from #2 |
| `pnpm test:ui`        | Run UI tests, headless                          | Available from #3 |
| `pnpm test:ui:headed` | Run UI tests with a visible browser             | Available from #3 |
| `pnpm test:debug`     | Open Playwright UI mode (interactive debugging) | Available         |
| `pnpm report`         | Open the last HTML report                       | Available         |
| `pnpm lint`           | Lint with oxlint                                | Available         |
| `pnpm lint:fix`       | Lint and auto-fix                               | Available         |
| `pnpm format`         | Format all files with oxfmt                     | Available         |
| `pnpm format:check`   | Check formatting without writing (used in CI)   | Available         |
| `pnpm typecheck`      | Type-check with `tsc --noEmit`                  | Available         |

## Project structure

```text
├── .github/
│   ├── workflows/ci.yml          # lint, format check, typecheck on every PR
│   └── pull_request_template.md
├── docs/
│   ├── ARCHITECTURE.md           # layers, data flow, conventions
│   └── adr/                      # architecture decision records
├── src/                          # framework code (reusable)
│   ├── api/                      # API clients
│   ├── pages/                    # page objects
│   ├── fixtures/                 # Playwright fixtures (dependency injection)
│   ├── data/                     # test data and factories
│   ├── utils/                    # small shared helpers
│   └── types/                    # TypeScript contracts
├── tests/                        # test scenarios
│   ├── api/
│   └── ui/
├── playwright.config.ts          # two projects: api, ui
├── .oxfmtrc.json
└── .oxlintrc.json
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for how the layers fit together.

## Code style

- Formatted with **oxfmt**: single quotes, no semicolons, 100-character lines, trailing commas.
- Linted with **oxlint** (correctness rules as errors, suspicious rules as warnings).
- Type-checked with `tsc --noEmit`.
- All three run in CI; a pull request cannot go green if any of them fail.

## Design decisions

Key decisions are recorded as ADRs (Architecture Decision Records):

- [ADR 0001 — Playwright with TypeScript](docs/adr/0001-playwright-typescript.md)
- [ADR 0002 — Oxc toolchain (oxfmt + oxlint)](docs/adr/0002-oxc-tooling.md)
- [ADR 0003 — Project structure](docs/adr/0003-project-structure.md)

## Development history

The solution is built in reviewable pull requests, one per part of the challenge:

1. **#1 Project scaffold**: Playwright setup, API/UI projects, oxfmt, oxlint, CI, docs
2. **#2 API automation**: Restful-Booker booking lifecycle _(coming next)_
3. **#3 UI automation**: SauceDemo checkout flow _(planned)_
4. **#4 Bug report and final docs**: `problem_user` exploratory findings _(planned)_

## Bug report

_Added in #4._
