# repo-dna

**Make your coding agent write code like the Linux kernel, Go, Django or the Next.js team.**

One `AGENTS.md` per famous repo: its style, naming, error handling, tests, commit rules and the things it never does. Drop it into your project and Claude Code, Codex, Cursor, Copilot or any agent that reads `AGENTS.md` follows it.

```bash
npx repo-dna golang/go
```

<img src="assets/demo.svg" alt="Running npx repo-dna golang/go creates AGENTS.md containing Go's error-handling and commit rules" width="100%">

- **Zero config.** No API key, no dependencies, works offline.
- **Safe.** Appends to your existing `AGENTS.md`, never overwrites, never duplicates.
- **Sourced.** Every rule file lists the repo files it was distilled from, and CI checks those files still exist.

## Commands

```bash
npx repo-dna <owner/repo>        # add that repo's DNA to ./AGENTS.md
npx repo-dna list                # show every available repo
npx repo-dna show <owner/repo>   # print the DNA without writing anything
npx repo-dna extract <owner/repo> > draft.md   # draft DNA for ANY GitHub repo
```

`extract` reads the repo's real config files (Prettier, rustfmt, ruff, golangci-lint, package.json, CONTRIBUTING…) and writes a draft with every detected rule and its source. Fill in the TODOs and open a PR to add it here.

Mix them: `npx repo-dna golang/go && npx repo-dna BurntSushi/ripgrep`.

## Available DNA (31 repos)

| Project | Repo | Install |
|---|---|---|
| Angular | [`angular/angular`](https://github.com/angular/angular) | `npx repo-dna angular/angular` |
| Ruff | [`astral-sh/ruff`](https://github.com/astral-sh/ruff) | `npx repo-dna astral-sh/ruff` |
| ripgrep | [`BurntSushi/ripgrep`](https://github.com/BurntSushi/ripgrep) | `npx repo-dna BurntSushi/ripgrep` |
| GitHub CLI | [`cli/cli`](https://github.com/cli/cli) | `npx repo-dna cli/cli` |
| Django | [`django/django`](https://github.com/django/django) | `npx repo-dna django/django` |
| React | [`facebook/react`](https://github.com/facebook/react) | `npx repo-dna facebook/react` |
| FastAPI | [`fastapi/fastapi`](https://github.com/fastapi/fastapi) | `npx repo-dna fastapi/fastapi` |
| Hugo | [`gohugoio/hugo`](https://github.com/gohugoio/hugo) | `npx repo-dna gohugoio/hugo` |
| Go | [`golang/go`](https://github.com/golang/go) | `npx repo-dna golang/go` |
| Transformers | [`huggingface/transformers`](https://github.com/huggingface/transformers) | `npx repo-dna huggingface/transformers` |
| Kubernetes | [`kubernetes/kubernetes`](https://github.com/kubernetes/kubernetes) | `npx repo-dna kubernetes/kubernetes` |
| TypeScript | [`microsoft/TypeScript`](https://github.com/microsoft/TypeScript) | `npx repo-dna microsoft/TypeScript` |
| VS Code | [`microsoft/vscode`](https://github.com/microsoft/vscode) | `npx repo-dna microsoft/vscode` |
| Node.js | [`nodejs/node`](https://github.com/nodejs/node) | `npx repo-dna nodejs/node` |
| NumPy | [`numpy/numpy`](https://github.com/numpy/numpy) | `npx repo-dna numpy/numpy` |
| Flask | [`pallets/flask`](https://github.com/pallets/flask) | `npx repo-dna pallets/flask` |
| pandas | [`pandas-dev/pandas`](https://github.com/pandas-dev/pandas) | `npx repo-dna pandas-dev/pandas` |
| Prometheus | [`prometheus/prometheus`](https://github.com/prometheus/prometheus) | `npx repo-dna prometheus/prometheus` |
| Requests | [`psf/requests`](https://github.com/psf/requests) | `npx repo-dna psf/requests` |
| CPython | [`python/cpython`](https://github.com/python/cpython) | `npx repo-dna python/cpython` |
| PyTorch | [`pytorch/pytorch`](https://github.com/pytorch/pytorch) | `npx repo-dna pytorch/pytorch` |
| Rust compiler | [`rust-lang/rust`](https://github.com/rust-lang/rust) | `npx repo-dna rust-lang/rust` |
| scikit-learn | [`scikit-learn/scikit-learn`](https://github.com/scikit-learn/scikit-learn) | `npx repo-dna scikit-learn/scikit-learn` |
| Serde | [`serde-rs/serde`](https://github.com/serde-rs/serde) | `npx repo-dna serde-rs/serde` |
| Svelte | [`sveltejs/svelte`](https://github.com/sveltejs/svelte) | `npx repo-dna sveltejs/svelte` |
| Tailwind CSS | [`tailwindlabs/tailwindcss`](https://github.com/tailwindlabs/tailwindcss) | `npx repo-dna tailwindlabs/tailwindcss` |
| Tokio | [`tokio-rs/tokio`](https://github.com/tokio-rs/tokio) | `npx repo-dna tokio-rs/tokio` |
| Linux kernel | [`torvalds/linux`](https://github.com/torvalds/linux) | `npx repo-dna torvalds/linux` |
| Next.js | [`vercel/next.js`](https://github.com/vercel/next.js) | `npx repo-dna vercel/next.js` |
| Vite | [`vitejs/vite`](https://github.com/vitejs/vite) | `npx repo-dna vitejs/vite` |
| Vue | [`vuejs/core`](https://github.com/vuejs/core) | `npx repo-dna vuejs/core` |

Missing one? [Request it](../../issues/new?template=request-dna.yml).

## Why not copy the repo's own AGENTS.md?

Many of these repos ship one, but it is written for contributing to *that* repo: its build commands, its folders, its bots. repo-dna keeps only the conventions that travel to your project, and cites where each came from.

## Contributing

1. Copy [TEMPLATE.md](TEMPLATE.md) to `dna/<owner>__<repo>/AGENTS.md`.
2. Every rule must come from a file in that repo. List those files under `## Sources`.
3. Run `npm test` and `npm run verify`.

Found a rule that is wrong or out of date? Open a PR with the source that proves it. Accuracy beats coverage.

## Disclaimer

repo-dna is not affiliated with or endorsed by any project listed. Each file is a summary of public conventions, written by contributors, and may be out of date. Project names belong to their owners.

## License

MIT
