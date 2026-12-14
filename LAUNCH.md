# Launch kit

Post everything within the same 2 hours, Tuesday or Wednesday, around 8am PT. Avoid Dec 21 – Jan 3.

## Before posting
- [ ] Record the demo GIF: same prompt ("add a function that reads a config file and handles errors"), left without DNA, right after `npx repo-dna torvalds/linux`. Put it where the README TODO is.
- [ ] Read every DNA file once. Fix anything that looks out of date (rules drift; paths are checked by CI, wording is not).
- [ ] Push to GitHub, add topics: agents-md, claude-code, codex, cursor, ai-coding.
- [ ] `npm publish` and test `npx repo-dna list` from a clean folder.

## Show HN
Title: Show HN: repo-dna – make your coding agent follow the Linux kernel's (or Go's) conventions

Body:
I kept getting agent code that worked but looked nothing like the codebase it lived in. repo-dna is a collection of AGENTS.md files, one per well-known repo (Linux, Go, Django, React, Rust, Kubernetes…), each listing that project's style, error handling, test and commit rules, with the source files they came from. `npx repo-dna golang/go` appends it to your AGENTS.md. No API key, no dependencies. 31 repos today; requests and corrections welcome.

## X thread
1/ Your AI agent writes code that works but doesn't look like *anyone's* code.
I made repo-dna: one command and it codes like the Linux kernel, Go, Django or React teams. [GIF]
2/ `npx repo-dna golang/go` → adds Go's real conventions to AGENTS.md. Works with Claude Code, Codex, Cursor.
3/ Every rule cites the repo files it came from. CI checks they still exist.
4/ 31 repos today. Which one next? Reply and I'll add it.
(Tag the maintainers whose repos you added, one or two per reply — not all at once.)

## Reddit (r/ClaudeAI, r/ChatGPTCoding, r/programming)
Title: I made a one-command way to make coding agents follow a famous repo's conventions (Linux, Go, Django, React…)
Body: short version of the HN text + GIF + "what repo should I add next?"

## China (V2EX, 掘金)
Use README.zh-CN.md + the GIF. Title: 一行命令，让 AI 编程助手按 Linux / Go / React 的规范写代码

## First week
- Answer every issue within 24 hours.
- Add 2 requested repos a day; announce each with the maintainer tagged.
- `extract` already ships at launch: in every reply asking for a repo, show `npx repo-dna extract owner/repo` and invite a PR.
