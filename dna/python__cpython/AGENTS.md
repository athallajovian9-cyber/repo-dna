# CPython DNA (python/cpython)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- C code follows PEP 7, Python code follows PEP 8.
- Changes are discussed in an issue first; non-trivial changes go through review by a core developer.

## Naming
- C API: Py prefixes for public API, _Py for private. Python: PEP 8.

## Errors
- C functions set an exception and return NULL or -1. Never leave an exception set on success.

## Tests
- Tests live in Lib/test. Run them with ./python -m test test_name.

## Commits & PRs
- PR titles start with the issue number: "gh-12345: Summary".
- User-facing changes add a NEWS entry with blurb (blurb add).

## Never
- Never return an error value from C without setting an exception.
- Never skip the NEWS entry for a user-facing change.

## Sources
See also https://devguide.python.org for the full contribution process.
- `README.rst`
- `.github/CONTRIBUTING.rst`
- `Lib/test/libregrtest/main.py`
