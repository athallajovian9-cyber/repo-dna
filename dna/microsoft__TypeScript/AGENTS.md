# TypeScript DNA (microsoft/TypeScript)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- The compiler is now written in Go: most work happens in tsc/internal. The npm package sources live in packages/typescript.
- Build, test, format and lint through hereby: npx hereby build, test, format, lint.
- Generated sources (diagnostics, localization) are owned by Herebyfile.mjs; regenerate with npx hereby generate.

## Naming
- Standard Go naming in tsc/internal. Test case files are named after the behavior they cover.

## Errors
- Diagnostics are generated, not hand-written: change the source data and run the diagnostics generator.

## Tests
- Add a minimal compiler test first: a .ts/.tsx file in tsc/testdata/tests/cases/compiler/ using // @option: and // @filename: headers.
- Run one test with: go -C ./tsc test -run='TestLocal/<test name>' ./internal/testrunner.
- New output lands in tsc/testdata/baselines/local/; accepted baselines live in tsc/testdata/baselines/reference/.
- Concurrency tests use testing/synctest instead of sleeps and polling.

## Commits & PRs
- PRs describe the problem, the implementation and the tests.
- Only issues with an assigned milestone accept PRs.

## Never
- Never send unsolicited or "issue-shopped" agent PRs; the repo closes them. Agents follow the "for Agents" section of CONTRIBUTING.md.
- Never hand-edit accepted baselines or generated files.

## Sources
- `CONTRIBUTING.md`
- `AGENTS.md`
- `Herebyfile.mjs`
- `.dprint.jsonc`
