import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRepo, draft, fetchFiles } from '../lib/extract.js';

test('parseRepo accepts owner/repo and URLs, rejects anything else', () => {
  assert.equal(parseRepo('https://github.com/vercel/next.js.git'), 'vercel/next.js');
  assert.equal(parseRepo('golang/go/'), 'golang/go');
  for (const bad of ['', 'go', '../etc/passwd', 'a/b/c', 'a/b?x=1']) assert.throws(() => parseRepo(bad), /not a GitHub repo/);
});

test('draft detects tooling and lists only files that exist', () => {
  const out = draft('acme/app', {
    '.prettierrc': '{"semi": false, "singleQuote": true}',
    'package.json': '{"packageManager":"pnpm@9.0.0","devDependencies":{"vitest":"1"},"scripts":{"test":"vitest"}}',
    '.github/commit-convention.md': '# rules',
    'CONTRIBUTING.md': 'Please sign off: git commit -s',
  });
  assert.match(out, /Prettier: no semicolons, single quotes\./);
  assert.match(out, /Package manager: pnpm\./);
  assert.match(out, /Test runner: vitest\./);
  assert.match(out, /Conventional commits/);
  assert.match(out, /DCO/);
  assert.match(out, /- `\.prettierrc`/);
  assert.doesNotMatch(out, /go\.mod/);
});

test('draft survives broken JSON and an empty repo', () => {
  const out = draft('acme/empty', { 'package.json': '{not json' });
  assert.match(out, /## Style\n- TODO/);
  for (const h of ['## Naming', '## Errors', '## Tests', '## Commits & PRs', '## Never', '## Sources']) assert.ok(out.includes(h));
});

test('fetchFiles keeps only files that exist', async () => {
  const fake = async (url) => url.endsWith('/go.mod')
    ? { ok: true, text: async () => 'module x' }
    : { ok: false };
  assert.deepEqual(await fetchFiles('acme/app', fake), { 'go.mod': 'module x' });
});
