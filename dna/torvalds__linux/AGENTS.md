# Linux kernel DNA (torvalds/linux)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Indent with tabs, 8 columns wide. Deep nesting is a sign the function needs splitting.
- Keep lines short (80 columns preferred); never break user-visible strings to fit.
- K&R braces: opening brace on the same line for statements, on its own line for function definitions.
- Omit braces for a single-statement branch, unless another branch of the same if needs them.
- Space after keywords (if, for, while, switch), none after function names or inside parentheses.

## Naming
- lowercase_with_underscores everywhere. Short locals (i, tmp); descriptive global names.
- No Hungarian notation. Do not typedef structs or pointers: write struct foo explicitly.

## Errors
- Return 0 on success and a negative errno (-ENOMEM, -EINVAL) on failure.
- Centralize cleanup with goto labels named for what they undo (err_free_buf:), unwinding in reverse order.
- Do not add new BUG() or BUG_ON() for conditions the code can recover from; warn and fail gracefully.

## Tests
- Run scripts/checkpatch.pl on every patch and fix what it reports.
- Build with W=1 for extra warnings. Prefer KUnit for unit tests.

## Commits & PRs
- Subject: "subsystem: imperative summary", e.g. "mm: fix off-by-one in page walk".
- Body says why, not only what. Wrap around 75 columns.
- Every patch carries Signed-off-by: (Developer Certificate of Origin). Use Fixes: <12-char sha> ("subject") for regressions.
- One logical change per patch. Patches go to the subsystem mailing list, not GitHub pull requests.

## Never
- Never open GitHub pull requests against this repo.
- Never mix unrelated changes or whitespace cleanups into a functional patch.
- Never hide a struct behind a typedef.

## Sources
- `Documentation/process/coding-style.rst`
- `Documentation/process/submitting-patches.rst`
- `scripts/checkpatch.pl`
- `.clang-format`
