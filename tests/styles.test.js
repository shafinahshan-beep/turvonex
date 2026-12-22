const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');

test('defines a dark background via CSS variable --bg', () => {
  const m = css.match(/--bg:\s*#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/);
  assert.ok(m, '--bg not defined as a hex color');
  const hex = m[1].length === 3 ? m[1].split('').map((c) => c + c).join('') : m[1];
  const lum = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).reduce((a, b) => a + b, 0) / 3;
  assert.ok(lum < 40, `--bg is not dark (avg channel ${lum})`);
});

test('has a max-width media query for small screens', () => {
  assert.match(css, /@media\s*\(max-width:\s*\d+px\)/);
});

test('has :focus-visible styles', () => {
  assert.match(css, /:focus-visible/);
});

test('images and cards never exceed container width', () => {
  assert.match(css, /img[^{]*\{[^}]*max-width:\s*100%/);
  assert.match(css, /\.card[^{]*\{[^}]*max-width:\s*100%/);
});

test('no section is hidden by default', () => {
  const sectionRules = css.match(/(^|\})\s*(section|#hero|#about|#projects|#skills|#contact)[^{]*\{[^}]*\}/g) || [];
  sectionRules.forEach((rule) => {
    assert.doesNotMatch(rule, /display:\s*none|opacity:\s*0\b/, `hidden by default: ${rule}`);
  });
});

test('fade-in only applies when JS has added the .js class', () => {
  const fadeRules = css.match(/[^{}]*\{[^}]*opacity:\s*0\b[^}]*\}/g) || [];
  fadeRules.forEach((rule) => {
    assert.match(rule, /\.js\b/, `opacity:0 without .js gate: ${rule}`);
  });
});

test('sections have scroll-margin-top so anchor jumps clear the sticky header', () => {
  assert.match(css, /section[^{]*\{[^}]*scroll-margin-top:\s*\d/);
});

test('has a light theme through [data-mode="light"] variables', () => {
  assert.match(css, /\[data-mode="light"\]\s*\{[^}]*--bg:\s*#/);
});

test('uses Poppins', () => {
  assert.match(css, /--font:\s*"Poppins"/);
});

test('profile photo is a circle', () => {
  assert.match(css, /\.photo\s*\{[^}]*border-radius:\s*50%/);
});
