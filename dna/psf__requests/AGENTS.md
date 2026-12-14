# Requests DNA (psf/requests)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Linted and formatted with ruff via pre-commit. Code lives in src/requests.
- The project is in feature freeze: bug fixes and docs are welcome, new features are not.

## Naming
- PEP 8 names. Keep the simple, human-friendly public API.

## Errors
- All library exceptions subclass RequestException, defined in exceptions.py.

## Tests
- pytest under tests/. Every bug fix adds a regression test.

## Commits & PRs
- Record user-facing changes in HISTORY.md. Link the issue.

## Never
- Never propose new features or API surface.
- Never raise an exception that does not subclass RequestException.

## Sources
- `docs/dev/contributing.rst`
- `src/requests/exceptions.py`
- `HISTORY.md`
- `.pre-commit-config.yaml`
