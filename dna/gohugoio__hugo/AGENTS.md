# Hugo DNA (gohugoio/hugo)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- gofmt. Small, focused packages that each own one concern.
- Prefer integration tests that build a small site over deep mocking.

## Naming
- Standard Go naming. Template functions live in tpl/<namespace> and keep short, lowercase names.

## Errors
- Return errors with file and position context so users see where their site broke.

## Tests
- Use quicktest (qt) assertions.
- Write integration tests as small in-memory sites described with txtar-style file lists (see existing *_integration_test.go files).

## Commits & PRs
- Subject: lowercase package prefix, then a capitalized imperative summary with no period, e.g. "media: Add text/calendar".
- Shorten long package paths from the left (js, not resources/resource_transformers/js). Use all: for repo-wide changes and docs: for docs.
- Reference issues in the body with "Fixes #1234". Open an issue before large changes.

## Never
- Never add a dependency or configuration option without discussing it in an issue first.
- Never break existing site output without a migration note.

## Sources
- `CONTRIBUTING.md`
- `magefile.go`
- `go.mod`
