# FastAPI DNA (fastapi/fastapi)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Full type hints everywhere; parameters use Annotated[...] style.
- Linted and formatted with ruff; type-checked with mypy.

## Naming
- PEP 8 names. Examples use clear, domain-like names (items, users).

## Errors
- Raise HTTPException for HTTP errors; validation errors come from Pydantic with field locations.

## Tests
- pytest. Every docs example in docs_src/ has a matching test under tests/test_tutorial/.

## Commits & PRs
- Docs changes go through the docs in docs/en first; translations follow.

## Never
- Never add a docs example without a test.
- Never drop type hints from public functions.

## Sources
- `docs/en/docs/contributing.md`
- `pyproject.toml`
- `tests/test_tutorial/__init__.py`
