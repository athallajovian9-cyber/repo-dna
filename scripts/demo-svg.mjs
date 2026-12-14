// Renders assets/demo.svg from the CLI's real output, so the README demo never drifts from the code.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function render(lines, { step = 0.12, hold = 4 } = {}) {
  const lh = 20, pad = 16, width = 1000, height = pad * 2 + 28 + lines.length * lh;
  const total = lines.length * step + hold;
  const rows = lines.map((l, i) => {
    const on = ((i * step) / total * 100).toFixed(2);
    const color = l.startsWith('$ ') ? '#7ee787' : l.startsWith('#') ? '#79c0ff' : '#e6edf3';
    return `<style>.l${i}{animation:k${i} ${total}s infinite}@keyframes k${i}{0%,${on}%{opacity:0}${(+on + 0.01).toFixed(2)}%,100%{opacity:1}}</style>`
      + `<text class="l${i}" x="${pad}" y="${pad + 28 + (i + 1) * lh - 5}" fill="${color}">${esc(l)}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="14" role="img" aria-label="repo-dna demo: npx repo-dna golang/go writes Go's conventions into AGENTS.md">
<rect width="100%" height="100%" rx="8" fill="#0d1117"/>
<circle cx="20" cy="18" r="6" fill="#ff5f56"/><circle cx="40" cy="18" r="6" fill="#ffbd2e"/><circle cx="60" cy="18" r="6" fill="#27c93f"/>
${rows.join('\n')}
</svg>
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const cli = fileURLToPath(new URL('../bin/repo-dna.js', import.meta.url));
  const dir = mkdtempSync(join(tmpdir(), 'repo-dna-demo-'));
  const out = execFileSync(process.execPath, [cli, 'golang/go'], { cwd: dir, encoding: 'utf8' }).trim();
  const agents = readFileSync(join(dir, 'AGENTS.md'), 'utf8').split('\n');
  // Header plus the Errors and Commits sections: the rules that visibly change agent output.
  const pick = (h) => agents.slice(agents.indexOf(h), agents.indexOf('', agents.indexOf(h)));
  const lines = ['$ npx repo-dna golang/go', out, '', '$ cat AGENTS.md', agents[1], '', ...pick('## Errors'), '', ...pick('## Commits & PRs')];
  mkdirSync(new URL('../assets/', import.meta.url), { recursive: true });
  writeFileSync(new URL('../assets/demo.svg', import.meta.url), render(lines));
  console.log(`assets/demo.svg: ${lines.length} lines`);
}
