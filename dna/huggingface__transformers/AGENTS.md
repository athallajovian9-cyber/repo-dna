# Transformers DNA (huggingface/transformers)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- One model, one file: modeling code is deliberately self-contained, even when that means duplication.
- Shared code is kept in sync with "Copied from" markers or modular_*.py files.
- Run make style and make check-repo before pushing; make fix-repo repairs generated and copied code.

## Naming
- Classes are <Model><Task>, e.g. BertForSequenceClassification. Files are modeling_<model>.py.

## Errors
- Raise ValueError with a message that names the bad argument and the allowed values.

## Tests
- Tests live in tests/models/<model>/test_modeling_<model>.py. Slow tests are marked @slow and run with RUN_SLOW=1.

## Commits & PRs
- Fill in the PR template and tag the reviewers it lists for the area.

## Never
- Never add a cross-model abstraction to modeling files.
- Never edit a "Copied from" block without updating its source.

## Sources
- `CONTRIBUTING.md`
- `Makefile`
- `docs/source/en/testing.md`
- `utils/check_copies.py`
