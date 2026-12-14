# ripgrep DNA (BurntSushi/ripgrep)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- rustfmt with max_width = 79 and use_small_heuristics = "max".
- Long, careful doc comments that explain why, including performance reasoning.
- Split work into focused crates under crates/ (searcher, printer, matcher, ignore...).

## Naming
- Standard Rust naming. Prefer explicit names over abbreviations.

## Errors
- Return errors with enough context to act on. Avoid unwrap() except where an invariant is documented next to it.

## Tests
- Integration tests use the rgtest! macro in tests/.
- Every bug fix adds a regression test named after the issue.

## Commits & PRs
- Discuss features in an issue before writing code. Read the FAQ first.
- AI-assisted code is allowed, but you must be able to explain every change yourself.

## Never
- Never add a dependency casually; each one must justify its cost.
- Never regress search performance without measurements and a reason.
- Never use AI to write issue or review comments; comments must be written by a human.

## Sources
- `rustfmt.toml`
- `AI_POLICY.md`
- `CONTRIBUTING.md`
- `GUIDE.md`
- `FAQ.md`
- `tests/macros.rs`
