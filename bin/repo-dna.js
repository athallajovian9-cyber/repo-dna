#!/usr/bin/env node
// repo-dna: drop a famous repo's coding conventions into your AGENTS.md.
import { readFileSync, writeFileSync, existsSync, readdirSync, realpathSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseRepo, draft, fetchFiles } from '../lib/extract.js';

const DNA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'dna');

function find(repo) {
  const key = String(repo).trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\/+$/, '').toLowerCase().replace('/', '__');
  return readdirSync(DNA_DIR).find((d) => d.toLowerCase() === key);
}

function read(repo) {
  const match = find(repo);
  if (!match) throw new Error(`No DNA for "${repo}". Run "npx repo-dna list" to see what exists, or open a "Request DNA" issue.`);
  return { match, dna: readFileSync(join(DNA_DIR, match, 'AGENTS.md'), 'utf8') };
}

export function install(repo, cwd = process.cwd()) {
  const { match, dna } = read(repo);
  const marker = `<!-- repo-dna:${match} -->`;
  const block = `${marker}\n${dna.trim()}\n<!-- /repo-dna:${match} -->\n`;
  const target = join(cwd, 'AGENTS.md');
  if (!existsSync(target)) { writeFileSync(target, block); return 'created'; }
  const current = readFileSync(target, 'utf8');
  if (current.includes(marker)) return 'already-present';
  // Append, never overwrite: the user's own AGENTS.md content must survive.
  writeFileSync(target, `${current.trimEnd()}\n\n${block}`);
  return 'appended';
}

async function main([cmd, arg]) {
  if (!cmd || cmd === '-h' || cmd === '--help') {
    console.log('Usage:\n  npx repo-dna <owner/repo>          add that repo\'s DNA to ./AGENTS.md\n  npx repo-dna list                  show available repos\n  npx repo-dna show <owner/repo>     print the DNA without writing\n  npx repo-dna extract <owner/repo>  print a draft DNA for any GitHub repo');
    return 0;
  }
  if (cmd === 'list') { console.log(readdirSync(DNA_DIR).sort().map((d) => d.replace('__', '/')).join('\n')); return 0; }
  try {
    if (cmd === 'show') { process.stdout.write(read(arg ?? '').dna); return 0; }
    if (cmd === 'extract') {
      const repo = parseRepo(arg);
      process.stdout.write(draft(repo, await fetchFiles(repo)));
      return 0;
    }
    const msg = { created: 'Created AGENTS.md', appended: 'Appended to AGENTS.md', 'already-present': 'Already in AGENTS.md, nothing changed' }[install(cmd)];
    console.log(`${msg} with ${cmd} DNA.`);
    return 0;
  } catch (e) {
    console.error(e.message);
    return 1;
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv.slice(2));
}
