# Node.js DNA (nodejs/node)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Code in lib/ uses primordials (ArrayPrototypePush, ObjectKeys...) so user code cannot tamper with built-ins.
- Follow the repo's ESLint config; C++ follows the repo's C++ style guide.

## Naming
- camelCase in JavaScript. Tests are named test-<subsystem>-<description>.js.

## Errors
- Internal errors use coded errors from internal/errors (ERR_INVALID_ARG_TYPE...). Every new code is documented in doc/api/errors.md.

## Tests
- Tests live in test/parallel unless they must run alone (test/sequential).
- Use common.mustCall() so callbacks that never run fail the test.

## Commits & PRs
- Subject: "subsystem: lowercase imperative summary", at most 72 characters, e.g. "fs: fix race in readdir".
- Body wrapped at 72 columns. Add Fixes:/Refs: metadata lines.

## Never
- Never call raw prototype methods in lib/; use primordials.
- Never throw a plain Error from lib/; use a coded error.

## Sources
- `CONTRIBUTING.md`
- `doc/contributing/pull-requests.md`
- `doc/contributing/primordials.md`
- `doc/contributing/writing-tests.md`
- `doc/api/errors.md`
