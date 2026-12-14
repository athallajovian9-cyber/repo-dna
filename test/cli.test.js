import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { install } from '../bin/repo-dna.js';

const tmp = () => mkdtempSync(join(tmpdir(), 'repo-dna-'));

test('creates AGENTS.md when missing', () => {
  const dir = tmp();
  assert.equal(install('torvalds/linux', dir), 'created');
  assert.match(readFileSync(join(dir, 'AGENTS.md'), 'utf8'), /repo-dna:torvalds__linux/);
});

test('appends without destroying existing content, and is idempotent', () => {
  const dir = tmp();
  writeFileSync(join(dir, 'AGENTS.md'), '# My rules\nKeep me.\n');
  assert.equal(install('https://github.com/golang/go', dir), 'appended');
  assert.equal(install('GOLANG/GO', dir), 'already-present');
  const out = readFileSync(join(dir, 'AGENTS.md'), 'utf8');
  assert.match(out, /^# My rules\nKeep me\./);
  assert.equal(out.match(/<!-- repo-dna:golang__go -->/g).length, 1);
});

test('unknown repo throws a helpful error', () => {
  assert.throws(() => install('nobody/nothing', tmp()), /No DNA for "nobody\/nothing"/);
});

test('every DNA file follows the template', () => {
  const dnaDir = new URL('../dna/', import.meta.url);
  for (const d of readdirSync(dnaDir)) {
    const text = readFileSync(new URL(`${d}/AGENTS.md`, dnaDir), 'utf8');
    for (const h of ['## Style', '## Naming', '## Errors', '## Tests', '## Commits & PRs', '## Never', '## Sources']) {
      assert.ok(text.includes(h), `${d} missing ${h}`);
    }
    assert.match(text, /Not affiliated with or endorsed by/, `${d} missing disclaimer`);
    assert.ok(!text.includes('\r'), `${d} has CRLF line endings`);
  }
});
