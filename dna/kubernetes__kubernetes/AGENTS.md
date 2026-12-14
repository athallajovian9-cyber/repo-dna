# Kubernetes DNA (kubernetes/kubernetes)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- gofmt and goimports. Follow the repo's golangci-lint config.
- Staging is the source of truth for k8s.io/* libraries (staging/src/k8s.io/). Never import k8s.io/kubernetes from staging.

## Naming
- Standard Go naming. API field names are camelCase in JSON and must follow the API conventions.
- Feature gates are PascalCase and documented with their stage (Alpha, Beta, GA).

## Errors
- Return errors; wrap with %w for context. Use apimachinery's field.ErrorList for validation errors.
- Never swallow errors from API calls; surface them in status or events.

## Tests
- Table-driven unit tests next to the code. Integration tests under test/integration, end-to-end under test/e2e.
- Regenerate code with make update; run make verify before pushing. Unit tests: make test WHAT=./pkg/<pkg>.
- Do not add trivial unit tests just to raise coverage.

## Commits & PRs
- Fill in the PR template, including the release-note block (or NONE).
- New features need an approved KEP and a feature gate.
- Review runs through Prow commands such as /assign, /lgtm and /approve, owned by OWNERS files.
- No @mentions, "fixes #" keywords or Co-authored-by: lines in commit messages.
- Squash review fixes into the commits they fix; never push fixup commits on top.
- Say in the PR whether AI was used, and how.

## Never
- Never hand-edit generated files such as zz_generated.*.go.
- Never add or bump a dependency outside hack/pin-dependency.sh and hack/update-vendor.sh, and never run go mod tidy.
- Never change API behavior without a feature gate.

## Sources
- `CONTRIBUTING.md`
- `AGENTS.md`
- `.github/PULL_REQUEST_TEMPLATE.md`
- `hack/update-codegen.sh`
- `hack/pin-dependency.sh`
- `hack/update-vendor.sh`
