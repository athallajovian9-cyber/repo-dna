# Go DNA (golang/go)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- gofmt decides formatting. No exceptions, no debate.
- Keep the happy path at the left margin: handle errors first and return early.
- Doc comments are full sentences that start with the name they describe.

## Naming
- MixedCaps, never underscores. Initialisms keep one case: URL, ID, HTTPServer.
- Package names are short, lowercase, single words. Avoid stutter: http.Server, not http.HTTPServer.
- Getters have no Get prefix: Owner(), not GetOwner(). Receiver names are one or two letters.

## Errors
- error is the last return value. Check it immediately.
- Error strings are lowercase with no trailing punctuation.
- Wrap with fmt.Errorf("...: %w", err) when callers need the cause. Do not panic for ordinary errors.

## Tests
- Table-driven tests with t.Run subtests.
- Failure messages read like: Foo(%q) = %v, want %v.
- Run go test and go vet for every package you touch.

## Commits & PRs
- Subject: "pkg/path: lowercase summary", completing "This change modifies Go to ___". No trailing period.
- Body explains why. Reference issues with "Fixes #12345" or "Updates #12345".
- Code review happens on Gerrit; GitHub pull requests are mirrored there.

## Never
- Never add a dependency to the standard library.
- Never change exported API without an accepted proposal.
- Never use naked returns in long functions.

## Sources
See also https://go.dev/doc/contribute for the full contribution process.
- `CONTRIBUTING.md`
- `codereview.cfg`
- `README.md`
- `src/cmd/gofmt/gofmt.go`
