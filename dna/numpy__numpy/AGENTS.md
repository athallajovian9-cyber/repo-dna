# NumPy DNA (numpy/numpy)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Docstrings follow the numpydoc format (Parameters, Returns, Examples).
- Build and test with spin (spin build, spin test).

## Naming
- PEP 8 names. Public functions match existing NumPy vocabulary.

## Errors
- Raise standard exceptions (ValueError, TypeError) with clear messages. Deprecations warn with DeprecationWarning and name the version.

## Tests
- pytest with numpy.testing helpers (assert_equal, assert_allclose).

## Commits & PRs
- Prefix commit subjects with a type: BUG, ENH, DOC, MAINT, TST, API, DEP, BLD, REL, STY, BENCH. Example: "BUG: fix overflow in sum".
- User-facing changes add a release-note fragment in doc/release/upcoming_changes/.

## Never
- Never change public API without a deprecation period.
- Never compare floats with == in tests; use assert_allclose.

## Sources
- `CONTRIBUTING.rst`
- `doc/source/dev/development_workflow.rst`
- `doc/release/upcoming_changes/README.rst`
