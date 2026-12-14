# Next.js DNA (vercel/next.js)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Prettier: no semicolons, single quotes, trailingComma "es5".
- TypeScript throughout. pnpm workspaces; packages live under packages/.

## Naming
- camelCase functions and variables, PascalCase components and types, kebab-case file names.

## Errors
- User-facing errors link to a docs page that explains the cause and the fix (see the errors/ folder).
- Error messages say what happened, why, and what to do next.

## Tests
- Tests live under test/ (e2e, development, production, unit). Scaffold new ones with pnpm new-test.
- Use the shared helpers in test/lib (for example nextTestSetup) instead of hand-rolled servers.

## Commits & PRs
- Descriptive PR titles. Link issues with "Fixes #12345". Fill in the PR template.

## Never
- Never add a user-facing error without a docs link.
- Never commit a test that depends on timing without retry helpers.

## Sources
- `contributing.md`
- `.prettierrc.json`
- `test/lib/e2e-utils/index.ts`
