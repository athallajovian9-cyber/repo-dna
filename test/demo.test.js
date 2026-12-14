import { test } from 'node:test';
import assert from 'node:assert/strict';
import { render } from '../scripts/demo-svg.mjs';

test('render escapes output and animates every line', () => {
  const svg = render(['$ npx repo-dna golang/go', 'fmt.Errorf("...: %w", err) <b>&</b>']);
  assert.match(svg, /&lt;b&gt;&amp;&lt;\/b&gt;/);
  assert.doesNotMatch(svg, /<b>/);
  assert.equal(svg.match(/<text class="l\d+"/g).length, 2);
  assert.match(svg, /role="img"/);
});
