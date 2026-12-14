# pandas DNA (pandas-dev/pandas)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- pre-commit runs ruff and the other checks. Docstrings follow numpydoc.

## Naming
- PEP 8 names. Tests are named test_<behavior> and grouped by the method under test.

## Errors
- Raise specific exceptions with actionable messages; deprecations use FutureWarning or DeprecationWarning per policy.

## Tests
- pytest with pandas._testing helpers (tm.assert_frame_equal, tm.assert_series_equal).
- Reference the issue in the test with a comment like "# GH 12345".

## Commits & PRs
- PR titles start with a type: BUG, ENH, DOC, TST, PERF, CLN.
- Add a whatsnew entry under doc/source/whatsnew/ for user-facing changes.

## Never
- Never compare frames with == in tests; use tm.assert_frame_equal.
- Never change behavior without a deprecation and whatsnew entry.

## Sources
- `doc/source/development/contributing_codebase.rst`
- `.pre-commit-config.yaml`
- `pandas/_testing/__init__.py`
