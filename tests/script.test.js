const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const src = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');

function makeEnv({ reducedMotion = false, observer = true, menu = true } = {}) {
  const classes = new Set();
  const sections = [0, 1, 2].map(() => {
    const s = new Set();
    return { classList: { add: (c) => s.add(c), has: (c) => s.has(c) }, _s: s };
  });
  const observed = [];
  const window = {
    matchMedia: () => ({ matches: reducedMotion }),
  };
  if (observer) {
    window.IntersectionObserver = function (cb) {
      this.observe = (el) => observed.push({ el, cb });
      this.unobserve = () => {};
    };
  }
  const document = {
    documentElement: { classList: { add: (c) => classes.add(c), has: (c) => classes.has(c) } },
    querySelectorAll: () => sections,
    getElementById: () => null,
  };
  vm.runInNewContext(src, { window, document, IntersectionObserver: window.IntersectionObserver });
  return { classes, sections, observed };
}

test('adds the js class and observes sections for fade-in', () => {
  const { classes, observed } = makeEnv();
  assert.ok(classes.has('js'));
  assert.strictEqual(observed.length, 3);
});

test('only adds classes; never hides content itself', () => {
  assert.doesNotMatch(src, /style\.(display|opacity|visibility)|hidden/);
});

test('reduced motion: no js gate, no observer, content untouched', () => {
  const { classes, observed } = makeEnv({ reducedMotion: true });
  assert.ok(!classes.has('js'));
  assert.strictEqual(observed.length, 0);
});

test('without IntersectionObserver: content stays visible (no js gate)', () => {
  const { classes } = makeEnv({ observer: false });
  assert.ok(!classes.has('js'));
});

function makeUiEnv({ stored = null, storageBroken = false, reducedMotion = true } = {}) {
  const attrs = { 'data-mode': 'dark' };
  const handlers = {};
  const mk = (id) => ({
    id, textContent: '', _attrs: {}, _cls: new Set(),
    addEventListener: (ev, fn) => { handlers[id + ':' + ev] = fn; },
    setAttribute(k, v) { this._attrs[k] = v; },
    firstElementChild: { setAttribute() {} },
    classList: { toggle: (c) => { const had = this_cls(id).has(c); had ? this_cls(id).delete(c) : this_cls(id).add(c); return !had; }, remove: (c) => this_cls(id).delete(c), has: (c) => this_cls(id).has(c) },
  });
  const sets = {};
  const this_cls = (id) => (sets[id] = sets[id] || new Set());
  const els = { theme: mk('theme'), 'theme-label': mk('theme-label'), 'theme-icon': mk('theme-icon'), burger: mk('burger'), menu: mk('menu') };
  const store = {};
  if (stored) store['tvx-mode'] = stored;
  const window = {
    matchMedia: () => ({ matches: reducedMotion }),
    localStorage: storageBroken
      ? { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } }
      : { getItem: (k) => store[k] || null, setItem: (k, v) => { store[k] = v; } },
  };
  const document = {
    documentElement: { setAttribute: (k, v) => { attrs[k] = v; }, getAttribute: (k) => attrs[k], classList: { add() {} } },
    getElementById: (id) => els[id] || null,
    querySelectorAll: () => [],
  };
  vm.runInNewContext(src, { window, document, localStorage: window.localStorage });
  return { attrs, handlers, els, store, sets };
}

test('theme toggle flips dark to light and back, and remembers the choice', () => {
  const { attrs, handlers, store, els } = makeUiEnv();
  handlers['theme:click']();
  assert.strictEqual(attrs['data-mode'], 'light');
  assert.strictEqual(els['theme-label'].textContent, 'Light');
  assert.strictEqual(store['tvx-mode'], 'light');
  handlers['theme:click']();
  assert.strictEqual(attrs['data-mode'], 'dark');
});

test('a saved light choice is applied on load', () => {
  const { attrs } = makeUiEnv({ stored: 'light' });
  assert.strictEqual(attrs['data-mode'], 'light');
});

test('theme toggle still works when storage is blocked', () => {
  const { attrs, handlers } = makeUiEnv({ storageBroken: true });
  handlers['theme:click']();
  assert.strictEqual(attrs['data-mode'], 'light');
});

test('burger opens the menu and choosing a link closes it', () => {
  const { handlers, els, sets } = makeUiEnv();
  handlers['burger:click']();
  assert.ok(sets.menu.has('open'));
  assert.strictEqual(els.burger._attrs['aria-expanded'], true);
  handlers['menu:click']();
  assert.ok(!sets.menu.has('open'));
  assert.strictEqual(els.burger._attrs['aria-expanded'], 'false');
});
