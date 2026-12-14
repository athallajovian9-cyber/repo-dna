# Vite DNA (vitejs/vite)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- TypeScript, pnpm monorepo (version pinned in package.json packageManager).
- Linted with oxlint and formatted with oxfmt.
- Vite stays lightweight: most dependencies are pre-bundled with Rolldown, so add them to devDependencies by default.

## Naming
- camelCase functions. Internal plugins use the vite: prefix.

## Errors
- Errors include the file and position when known, so the overlay can point at the source.

## Tests
- Vitest unit tests next to the code; end-to-end behavior is tested in playground/ projects.
- Check bundled types with pnpm --filter vite run build-types.

## Commits & PRs
- Conventional commits: "fix(css): ...", "feat(ssr): ...". Link the issue.

## Never
- Never add a dependency with heavy transitive dependencies when a few lines of code would do.
- Never use a plain require() for a lazily loaded dependency; it will not be bundled.

## Sources
- `CONTRIBUTING.md`
- `.github/commit-convention.md`
- `oxlint.config.ts`
- `.oxfmtrc.json`
