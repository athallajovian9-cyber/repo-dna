# Vue DNA (vuejs/core)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Prettier: no semicolons, single quotes, arrowParens "avoid".
- TypeScript monorepo under packages/ (reactivity, runtime-core, compiler-core...). pnpm.
- Keep code tree-shakable: no side effects at module top level.

## Naming
- camelCase functions; exported compiler and runtime helpers use clear verb names (createApp, defineComponent).

## Errors
- Dev-only warnings go through warn() and are guarded by __DEV__ so production builds drop them.

## Tests
- Vitest. Tests live in packages/*/__tests__. Run pnpm test.

## Commits & PRs
- Conventional commits, enforced: "fix(runtime-core): ...", "feat(compiler-sfc): ...".

## Never
- Never add a dev warning without a __DEV__ guard.
- Never add top-level side effects that break tree-shaking.

## Sources
- `.github/contributing.md`
- `.github/commit-convention.md`
- `.prettierrc`
