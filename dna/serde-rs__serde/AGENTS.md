# Serde DNA (serde-rs/serde)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- cargo fmt and clippy clean. Keep the core crate no_std-compatible behind std/alloc features.
- Minimal dependencies and a conservative MSRV.

## Naming
- Standard Rust naming. Attribute names follow the existing #[serde(...)] vocabulary.

## Errors
- Use the Error trait methods (custom, invalid_type, missing_field) so formats can report precise messages.

## Tests
- Behavior tests live in test_suite and use serde_test token assertions (assert_tokens, assert_de_tokens).

## Commits & PRs
- Small, focused PRs. Open an issue before proposing new attributes.

## Never
- Never break no_std builds.
- Never add a dependency to serde or serde_derive without strong justification.

## Sources
- `serde/Cargo.toml`
- `test_suite/Cargo.toml`
- `README.md`
