// Checks every path listed under "## Sources" in each DNA file still exists on the repo's default branch.
import { readdirSync, readFileSync } from 'node:fs';

const dnaDir = new URL('../dna/', import.meta.url);
const checks = [];
for (const d of readdirSync(dnaDir)) {
  const repo = d.replace('__', '/');
  const text = readFileSync(new URL(`${d}/AGENTS.md`, dnaDir), 'utf8');
  const sources = text.split('## Sources')[1] ?? '';
  for (const [, path] of sources.matchAll(/^- `([^`]+)`/gm)) checks.push({ repo, path });
}

const results = await Promise.all(checks.map(async ({ repo, path }) => {
  const res = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/${path}`, { method: 'HEAD' });
  return { repo, path, ok: res.ok, status: res.status };
}));

const bad = results.filter((r) => !r.ok);
for (const r of bad) console.log(`MISSING ${r.status} ${r.repo}: ${r.path}`);
console.log(`${results.length - bad.length}/${results.length} sources found`);
process.exitCode = bad.length ? 1 : 0;
