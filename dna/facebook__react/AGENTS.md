# React DNA (facebook/react)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Prettier: single quotes, no bracket spacing ({a}), bracketSameLine, trailingComma "es5", printWidth 80, arrowParens "avoid".
- Source is typed with Flow. Run yarn flow, yarn lint and yarn test before pushing.

## Naming
- Feature flags are named enableX and live in packages/shared/ReactFeatureFlags.js.
- Internal modules are PascalCase files named after what they export.

## Errors
- Production errors are minified to codes listed in scripts/error-codes/codes.json.
- Dev-only warnings use console.error with %s placeholders and sit behind __DEV__.

## Tests
- Jest tests live in __tests__ folders. Wrap updates in act().
- Gate experimental behavior with feature flags, and test both flag states.

## Commits & PRs
- Prefix PR titles with the area in brackets, e.g. "[Fiber] ..." or "[Compiler] ...".

## Never
- Never edit or reuse an existing entry in codes.json; only append.
- Never ship a dev warning without a __DEV__ guard.

## Sources
- `CONTRIBUTING.md`
- `.prettierrc.js`
- `scripts/error-codes/codes.json`
- `packages/shared/ReactFeatureFlags.js`
