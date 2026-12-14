# scikit-learn DNA (scikit-learn/scikit-learn)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Estimator API: __init__ only stores parameters, unchanged, with no validation or logic.
- fit() validates input, learns state and returns self. Learned attributes end with an underscore (coef_).
- Docstrings follow numpydoc.

## Naming
- PEP 8. Parameter names reuse existing vocabulary (n_estimators, random_state).

## Errors
- Validate in fit, not __init__. Use sklearn.utils.validation helpers for consistent messages.

## Tests
- pytest. New estimators must pass check_estimator from sklearn.utils.estimator_checks.

## Commits & PRs
- The PR title becomes the commit message: summarize what changes ("Fix #123" is not a good title). Docs-only PRs start with "DOC".
- Fill in the pull request template.
- Add a changelog fragment under doc/whats_new/upcoming_changes/.

## Never
- Never put logic in __init__.
- Never mutate the user's input arrays.

## Sources
- `CONTRIBUTING.md`
- `doc/developers/contributing.rst`
- `doc/developers/develop.rst`
- `sklearn/utils/estimator_checks.py`
