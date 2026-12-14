# Rust compiler DNA (rust-lang/rust)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Format with ./x fmt. Run ./x test tidy before pushing: it enforces repo-wide style rules.

## Naming
- Standard Rust naming: snake_case items, CamelCase types, SCREAMING_SNAKE consts.
- Compiler crates are named rustc_<area>.

## Errors
- User-facing diagnostics are structured (derive(Diagnostic) with translatable messages), not ad-hoc strings.
- New error codes need a written explanation in rustc_error_codes.

## Tests
- UI tests live in tests/ui. Update expected output with ./x test tests/ui --bless and review the diff.
- Every bug fix adds a regression test.

## Commits & PRs
- No merge commits in PRs: rebase on the default branch.
- Request a reviewer with "r? @name". Merges go through the bors queue.

## Never
- Never commit blessed output you did not read.
- Never add a new error code without its explanation.

## Sources
See also https://rustc-dev-guide.rust-lang.org for the full contribution process.
- `CONTRIBUTING.md`
- `rustfmt.toml`
- `x.py`
- `tests/ui/README.md`
- `src/tools/tidy/src/main.rs`
