# Ruff DNA (astral-sh/ruff)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- cargo fmt and clippy (pedantic) clean. Code is organized as crates under crates/.
- Rules live in crates/ruff_linter/src/rules/<linter>/ with one file per rule.

## Naming
- Rule names are kebab-case and describe what is flagged.
- Rule codes follow the origin linter's prefix (F, E, B, UP...).

## Errors
- Diagnostics give a short message and, when safe, a fix. Mark fixes unsafe when they can change behavior.

## Tests
- Snapshot tests with insta. Review changes with cargo insta review.
- Test fixtures are Python files under crates/ruff_linter/resources/test/fixtures.

## Commits & PRs
- PRs state the rule's category, rule name and rule code, e.g. "[flake8-bugbear] Fix false positive (B008)".
- New rules start in preview.

## Never
- Never ship an autofix that changes program behavior as safe.
- Never accept snapshot changes you have not read.

## Sources
- `CONTRIBUTING.md`
- `Cargo.toml`
- `pyproject.toml`
