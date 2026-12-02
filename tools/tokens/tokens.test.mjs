import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { OUTPUT, flatten, generate, load, resolvedColors } from './tokens.mjs';

const sets = load();
const LIB = 'projects/tessera/src/lib';

test('the stylesheet is in sync with the token files', () => {
  assert.equal(readFileSync(OUTPUT, 'utf8'), generate(sets), 'Run `npm run tokens` and commit the result');
});

test('light and dark define the same semantic tokens', () => {
  const names = (mode) => flatten(sets[mode]).map((t) => t.path.join('.')).sort();
  assert.deepEqual(names('light'), names('dark'));
});

test('components use semantic colour tokens only', () => {
  const primitives = flatten(sets.primitives)
    .filter((t) => t.type === 'color')
    .map((t) => `--tes-${t.path.slice(1).join('-')}`);
  const files = readdirSync(LIB, { recursive: true }).filter((f) => String(f).endsWith('.scss'));
  assert.ok(files.length > 0);
  for (const file of files) {
    const scss = readFileSync(join(LIB, String(file)), 'utf8');
    for (const name of primitives) assert.ok(!scss.includes(`var(${name})`), `${file} uses the primitive ${name}`);
  }
});

// WCAG 2.2 relative luminance and contrast ratio.
function luminance(hex) {
  const [r, g, b] = hex
    .replace('#', '')
    .slice(0, 6)
    .match(/../g)
    .map((h) => parseInt(h, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background, minimum]: 4.5 for text, 3 for outlines and indicators.
const PAIRS = [
  ['text', 'canvas', 4.5],
  ['text', 'surface', 4.5],
  ['text', 'surface-hover', 4.5],
  ['text-muted', 'canvas', 4.5],
  ['text-muted', 'surface', 4.5],
  ['text-on-accent', 'accent', 4.5],
  ['text-on-accent', 'accent-hover', 4.5],
  ['accent', 'surface', 4.5],
  ['accent', 'canvas', 4.5],
  ['text', 'accent-subtle', 4.5],
  ['success', 'success-subtle', 4.5],
  ['warning', 'warning-subtle', 4.5],
  ['danger', 'danger-subtle', 4.5],
  ['danger', 'surface', 4.5],
  ['border-strong', 'surface', 3],
  ['border-strong', 'canvas', 3],
  ['focus', 'canvas', 3],
  ['focus', 'surface', 3],
];

for (const mode of ['light', 'dark']) {
  test(`colour pairs meet WCAG contrast in ${mode} mode`, () => {
    const colors = resolvedColors(sets, mode);
    const failures = PAIRS.filter(([fg, bg, min]) => contrast(colors.get(fg), colors.get(bg)) < min).map(
      ([fg, bg, min]) => `${fg} on ${bg}: ${contrast(colors.get(fg), colors.get(bg)).toFixed(2)} < ${min}`,
    );
    assert.deepEqual(failures, []);
  });
}
