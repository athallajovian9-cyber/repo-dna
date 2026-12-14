# Tokio DNA (tokio-rs/tokio)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- cargo fmt and clippy clean. Every public item has docs, usually with a runnable example.
- Explain every unsafe block with a // SAFETY: comment.

## Naming
- Standard Rust naming. Async functions do not carry an _async suffix.

## Errors
- Return io::Result or a dedicated error type. Never panic on user input; document every panic in a # Panics section.

## Tests
- Concurrency-sensitive code is tested with loom (RUSTFLAGS="--cfg loom").
- Every public API should have at least one documentation test (cargo test --doc).
- Integration tests live in tokio/tests.

## Commits & PRs
- Commit as "module: describe your change", e.g. "sync: ...", "rt: ...", "io: ...".
- Respect the MSRV; do not use newer language features without bumping it deliberately.

## Never
- Never block inside async code.
- Never add a public API without docs and an example.

## Sources
- `CONTRIBUTING.md`
- `docs/contributing/pull-requests.md`
- `tokio/Cargo.toml`
