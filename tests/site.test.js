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
  const ids = ['hero', 'about', 'skills', 'projects', 'contact'];
  const positions = ids.map((id) => html.indexOf(`id="${id}"`));
  positions.forEach((p, i) => assert.ok(p >= 0, `missing section ${ids[i]}`));
  assert.deepStrictEqual([...positions].sort((a, b) => a - b), positions);
});

test('hero shows the profile photo with alt text and fixed size', () => {
  const hero = section('hero') || '';
  assert.match(hero, /<img[^>]*src="profile\.jpg"[^>]*alt="[^"]+"[^>]*width="\d+"[^>]*height="\d+"/);
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'profile.jpg')), 'profile.jpg missing');
});

test('hero names Shafin Ahshan Rafi and has two pill buttons to in-page sections', () => {
  const hero = section('hero') || '';
  assert.match(hero, /<h1>Shafin Ahshan Rafi<\/h1>/);
  assert.match(hero, /href="#projects"/);
  assert.match(hero, /href="#contact"/);
});

test('header has a nav menu with all four section links and a theme toggle', () => {
  assert.match(html, /<header>[\s\S]*id="theme"[\s\S]*<\/header>/);
  ['about', 'skills', 'projects', 'contact'].forEach((id) =>
    assert.match(html, new RegExp(`<nav[^>]*id="menu"[\\s\\S]*href="#${id}"[\\s\\S]*</nav>`)));
});

test('page defaults to dark mode', () => {
  assert.match(html, /<html[^>]*data-mode="dark"/);
});

test('about has Experience and Education cards', () => {
  const about = section('about') || '';
  assert.match(about, /Experience/);
  assert.match(about, /Education/);
  assert.match(about, /Chittagong University of Engineering and Technology/);
});

test('skills are grouped in three cards and tell languages from databases', () => {
  const skills = section('skills') || '';
  assert.match(skills, /Languages &amp; Databases/);
  assert.match(skills, /Backend &amp; Infrastructure/);
  assert.match(skills, /Tools &amp; DevOps/);
  assert.match(skills, /<small>Language<\/small>/);
  assert.match(skills, /<small>Database<\/small>/);
  assert.match(skills, /PostgreSQL/);
});

test('projects: BackStack is the only real project; the rest are labelled placeholders', () => {
  const projects = section('projects');
  assert.ok(projects, 'projects section missing');
  assert.match(projects, /<article[^>]*id="backstack"/);
  assert.strictEqual((projects.match(/BackStack/g) || []).length >= 1, true);
  assert.match(projects, /class="card proj ghost"/);
  assert.match(projects, /Placeholder/);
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

test('contact is an icon list with a Dhaka clock row that works without JS', () => {
  const contact = section('contact') || '';
  assert.match(contact, /<time[^>]*data-tz="Asia\/Dhaka"[^>]*>[^<]*Dhaka[^<]*<\/time>/);
  assert.ok((contact.match(/<svg[^>]*aria-hidden="true"/g) || []).length >= 4, 'each row needs a decorative icon');
  assert.match(html, /<script src="clock\.js" defer><\/script>/);
});

test('footer repeats the nav and carries the copyright', () => {
  const f = (html.match(/<footer>([\s\S]*?)<\/footer>/) || [])[1] || '';
  assert.match(f, /href="#about"/);
  assert.match(f, /href="#contact"/);
  assert.match(f, /&copy; 2026 Turvonex\. All rights reserved\./);
});

test('loads Poppins', () => {
  assert.match(html, /fonts\.googleapis\.com\/css2\?family=Poppins/);
});
