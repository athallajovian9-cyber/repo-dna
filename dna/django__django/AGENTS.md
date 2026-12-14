# Django DNA (django/django)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Formatted with black, imports sorted with isort, linted with flake8.
- Follow the coding style document; docs are written alongside code changes.

## Naming
- PEP 8 names. Test methods describe behavior: test_<what>_<condition>.

## Errors
- Raise Django's specific exceptions (ValidationError, ImproperlyConfigured...) with messages that say how to fix the problem.
- Translatable strings use gettext with named %-placeholders.

## Tests
- Run the suite with tests/runtests.py. Every bug fix adds a regression test.

## Commits & PRs
- Commit message: "Fixed #12345 -- Made X do Y." in past tense, ending with a period. Use "Refs #12345 --" for partial work.
- New features include docs, a release note in docs/releases/, and a Trac ticket.

## Never
- Never break backwards compatibility without a deprecation path across releases.
- Never merge a feature without documentation.

## Sources
- `CONTRIBUTING.rst`
- `docs/internals/contributing/writing-code/coding-style.txt`
- `docs/internals/contributing/committing-code.txt`
- `tests/runtests.py`
