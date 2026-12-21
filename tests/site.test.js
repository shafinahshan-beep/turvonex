const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function section(id) {
  const m = html.match(new RegExp(`<section[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`));
  return m ? m[1] : null;
}

test('has the five sections in order', () => {
  const ids = ['hero', 'about', 'projects', 'skills', 'contact'];
  const positions = ids.map((id) => html.indexOf(`id="${id}"`));
  positions.forEach((p, i) => assert.ok(p >= 0, `missing section ${ids[i]}`));
  assert.deepStrictEqual([...positions].sort((a, b) => a - b), positions);
});

test('shows exactly one project card, BackStack', () => {
  const projects = section('projects');
  assert.ok(projects, 'projects section missing');
  assert.strictEqual((projects.match(/<article[^>]*class="card"/g) || []).length, 1);
  assert.match(projects, /<article[^>]*id="backstack"/);
  assert.match(projects, /BackStack/);
});

test('BackStack card says "Under development"', () => {
  assert.match(section('projects') || '', /Under development/);
});

test('BackStack card has no dead href="#"', () => {
  assert.doesNotMatch(section('projects') || '', /href="#"/);
});

test('GitHub link points to shafinahshan-beep', () => {
  assert.match(html, /href="https:\/\/github\.com\/shafinahshan-beep"/);
});

test('contact has the real email and LinkedIn, with no empty anchors', () => {
  const contact = section('contact') || '';
  assert.match(contact, /href="mailto:shafinahshan@gmail\.com"/);
  assert.match(contact, /href="https:\/\/www\.linkedin\.com\/in\/shafinahshan\/"/);
  assert.doesNotMatch(html, /<a[^>]*href="[^"]*"[^>]*>\s*<\/a>/);
  assert.doesNotMatch(html, /TODO_/);
});

test('has viewport meta, lang attribute, stylesheet and deferred script', () => {
  assert.match(html, /<html[^>]*lang="en"/);
  assert.match(html, /<meta name="viewport"/);
  assert.match(html, /<link rel="stylesheet" href="styles\.css">/);
  assert.match(html, /<script src="script\.js" defer><\/script>/);
});

test('BackStack copy is framed as in progress, not as a live product', () => {
  const card = (section('projects') || '').replace(/<[^>]+>/g, ' ');
  assert.match(card, /in progress|planned|building/i);
  assert.doesNotMatch(card, /\b(Learn from|solve tasks on the spot|share your work for review)\b/);
});
