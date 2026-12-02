# ADR 0002 — Use the Oxc toolchain (oxfmt + oxlint) for formatting and linting

## Context

Every pull request should follow one consistent code style and catch common
mistakes before review. Style debates and manual formatting waste review time.

The usual choice in TypeScript projects is Prettier + ESLint. Both work,
but they are slower on large codebases and ESLint in particular needs several
packages and a larger config to get started.

## Decision

Use **oxfmt** as the formatter and **oxlint** as the linter,
both from the Rust-based [Oxc](https://oxc.rs/) project.

Formatter settings (`.oxfmtrc.json`):

- `singleQuote: true`
- `semi: false`
- `printWidth: 100`
- `trailingComma: "all"`

Linter settings (`.oxlintrc.json`): `correctness` rules as errors,
`suspicious` rules as warnings, with the `typescript`, `unicorn`,
and `oxc` plugins.

Both run in CI on every pull request, together with `tsc --noEmit`.

## Alternatives considered

| Option                | Why not chosen                                                                                                                                  |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Prettier + ESLint     | Mature and widely known, but slower and needs more setup. The extra plugin ecosystem is not needed for this scope.                              |
| Biome                 | Also fast and all-in-one. A valid option; I chose Oxc to keep formatter options Prettier-compatible and because oxlint covers the rules I need. |
| No formatter / linter | Inconsistent style and avoidable mistakes would reach review.                                                                                   |

## Consequences

**Positive**

- Very fast local runs and CI checks.
- Small, readable configuration.
- Prettier-compatible formatting options, so the style is familiar to most TypeScript developers.
- Style is enforced automatically; reviews focus on logic and design.

**Negative / trade-offs**

- Younger ecosystem than ESLint: fewer plugins. For example, there is no equivalent of `eslint-plugin-playwright` rules here.
- Some type-aware rules (such as catching a missing `await`) are not covered by default. Mitigation: `tsc --noEmit` in CI, strict TypeScript settings, and code review.
- If a needed rule is missing later, ESLint can be added for that rule only, alongside oxlint.
