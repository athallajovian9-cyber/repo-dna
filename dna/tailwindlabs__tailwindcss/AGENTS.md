# Tailwind CSS DNA (tailwindlabs/tailwindcss)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- TypeScript plus Rust (the Oxide engine under crates/). pnpm monorepo.
- Formatted with Prettier.

## Naming
- Utility names follow existing families and scales; new utilities must fit the established naming pattern.

## Errors
- Fail with clear messages that name the invalid utility, theme key or config value.

## Tests
- Vitest with inline snapshots (toMatchInlineSnapshot) for generated CSS.

## Commits & PRs
- Open a discussion before any new feature; most feature PRs are declined without one.
- User-visible changes get a changelog entry as a new file in .changelog/, under a heading such as ### Added, ### Fixed or ### Changed.

## Never
- Never add a utility or config option that was not agreed in a discussion.
- Never edit CHANGELOG.md directly; add a file in .changelog/ instead.

## Sources
- `.github/CONTRIBUTING.md`
- `package.json`
