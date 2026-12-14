# Flask DNA (pallets/flask)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Formatted and linted with ruff via pre-commit. Fully type-annotated, checked by mypy and pyright.
- Small core: new behavior usually belongs in an extension, not in Flask.

## Naming
- PEP 8 names. Public API names are short and stable.

## Errors
- Raise clear errors that point at the misconfiguration; HTTP errors use werkzeug exceptions.

## Tests
- pytest. Use the app and client fixtures from tests/conftest.py.

## Commits & PRs
- Every user-facing change adds an entry to CHANGES.rst.
- Discuss features in an issue first.

## Never
- Never add a required dependency.
- Never grow the core for something an extension can do.

## Sources
- `pyproject.toml`
- `.pre-commit-config.yaml`
- `CHANGES.rst`
- `tests/conftest.py`
