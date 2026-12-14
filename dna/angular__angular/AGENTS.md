# Angular DNA (angular/angular)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- TypeScript, formatted with the repo's Prettier config. Built and tested with Bazel and pnpm.

## Naming
- camelCase members, PascalCase classes, kebab-case file names with type suffixes (foo.service.ts, foo_spec.ts in core).

## Errors
- Runtime errors use RuntimeError with a numeric RuntimeErrorCode and link to an error guide.

## Tests
- Jasmine specs in *_spec.ts files next to the code.

## Commits & PRs
- Commit format: "<type>(<scope>): <summary>", present tense, lowercase, no period, e.g. "fix(core): handle null input".
- The body explains the motivation. Breaking changes are noted in a BREAKING CHANGE: footer.

## Never
- Never commit without a valid type and scope.
- Never throw a plain Error for a user-facing runtime failure.

## Sources
- `CONTRIBUTING.md`
- `contributing-docs/commit-message-guidelines.md`
- `.prettierrc`
