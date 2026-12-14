# GitHub CLI DNA (cli/cli)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- One command per package: pkg/cmd/<group>/<command>/<command>.go with an Options struct and a run function.
- Commands take a runF hook so tests can run the logic without Cobra.
- All output goes through iostreams (IOStreams, ColorScheme) so TTY and non-TTY behave correctly.

## Naming
- Standard Go naming. Flags are kebab-case and match gh's existing vocabulary.

## Errors
- Usage errors use cmdutil.FlagErrorf. Errors already shown to the user return cmdutil.SilentError.
- Messages are lowercase and actionable.

## Tests
- Stub HTTP with pkg/httpmock registries; never hit the network.
- Assert with testify (assert, require). Test both TTY and non-TTY output.

## Commits & PRs
- Work on issues labeled "help wanted" and link the issue in the PR.
- Keep PRs focused on one command or behavior.

## Never
- Never print directly to os.Stdout; use IOStreams.
- Never add a command or flag that was not agreed in an issue.

## Sources
- `.github/CONTRIBUTING.md`
- `pkg/httpmock/registry.go`
- `pkg/iostreams/iostreams.go`
- `pkg/cmdutil/errors.go`
