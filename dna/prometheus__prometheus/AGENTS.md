# Prometheus DNA (prometheus/prometheus)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- gofmt plus the repo's golangci-lint config. Keep hot paths allocation-free.
- Metric and label names follow Prometheus naming: snake_case, base units, _total for counters.

## Naming
- Metrics: <namespace>_<subsystem>_<name>_<unit>, e.g. prometheus_tsdb_head_series.
- Standard Go naming for code.

## Errors
- Wrap with %w and context. Log with structured key-value pairs (log/slog).

## Tests
- Run make test. PromQL behavior is tested with .test script files in the promql test data.
- Benchmarks are expected for performance-sensitive changes to TSDB and PromQL.

## Commits & PRs
- Sign off every commit (DCO): git commit -s.
- Prefix the title with the area, e.g. "tsdb: ..." or "promql: ...".
- Include a release-notes block in the PR description for user-facing changes.

## Never
- Never add a metric without HELP text and correct units.
- Never introduce unbounded label cardinality.

## Sources
- `CONTRIBUTING.md`
- `AGENTS.md`
- `.golangci.yml`
- `Makefile.common`
- `CHANGELOG.md`
