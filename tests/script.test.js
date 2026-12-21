const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const src = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');

function makeEnv({ reducedMotion = false, observer = true } = {}) {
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
