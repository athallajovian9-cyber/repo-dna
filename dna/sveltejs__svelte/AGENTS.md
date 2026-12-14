# Svelte DNA (sveltejs/svelte)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Source is JavaScript typed with JSDoc comments, not .ts files.
- pnpm monorepo; the compiler and runtime live in packages/svelte.

## Naming
- snake_case for internal functions and variables, matching the existing compiler code.

## Errors
- Compiler errors and warnings are defined as messages in the messages folder and generated into code; do not inline new message strings.

## Tests
- Vitest. Most tests are sample folders: add a folder under the right suite in packages/svelte/tests/<suite>/samples/.

## Commits & PRs
- Every user-facing change includes a changeset (pnpm changeset).
- Conventional PR titles: "fix: ...", "feat: ...".

## Never
- Never merge a user-facing change without a changeset.
- Never add .ts source files to the runtime.

## Sources
- `CONTRIBUTING.md`
- `.changeset/config.json`
- `packages/svelte/package.json`
