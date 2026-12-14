# VS Code DNA (microsoft/vscode)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Indent with tabs. TypeScript throughout, linted by eslint.config.js.
- Code is layered: src/vs/base, platform, editor, workbench. Inside each, common/, browser/, node/ and electron-* folders say where code may run.

## Naming
- PascalCase types and enums, camelCase functions and properties. Services are injected via decorators named IFooService.

## Errors
- Use the shared error helpers in src/vs/base/common/errors.ts; unexpected errors go through onUnexpectedError.

## Tests
- Mocha tests in *.test.ts. Call ensureNoDisposablesAreLeakedInTestSuite() in new suites.

## Commits & PRs
- Link the issue. Keep PRs small and scoped to one area.

## Never
- Never import from a higher layer (base cannot import platform; common cannot import node).
- Never leak disposables: register them with this._register() or a DisposableStore.

## Sources
- `CONTRIBUTING.md`
- `eslint.config.js`
- `src/vs/base/common/lifecycle.ts`
- `src/vs/base/common/errors.ts`
