# Turvonex Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a one-page dark, minimal portfolio for Rafi under the Turvonex name, showing only BackStack as an in-development project.

**Architecture:** Static site, no build step: `index.html`, `styles.css`, `script.js`. Tests are dependency-free Node (`node --test`) checks that read the HTML/CSS as text.

**Tech Stack:** HTML, CSS, vanilla JS, Node 18+ built-in `node:test`, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-21-turvonex-portfolio-design.md`

## Global Constraints

- Single page with sections in this order: Hero, About, Projects, Skills, Contact (ids `hero`, `about`, `projects`, `skills`, `contact`).
- Projects contains exactly ONE project card: BackStack, with badge text `Under development`.
- No build step, no frameworks, no runtime dependencies.
- No invented metrics, internships, titles, or links. Unknown values are the literal placeholders `TODO_EMAIL` and `TODO_LINKEDIN` (LinkedIn element omitted until supplied).
- GitHub link: `https://github.com/shafinahshan-beep`.
- Dark, minimal, mobile-friendly. Do not copy irfansadik.runs-on.dev text or design.

## Review Focus

- Very narrow screen (320px): no horizontal scroll. Test: CSS has a `max-width` media query and `img, .card { max-width: 100% }`.
- JS disabled: all content still visible (no content hidden until JS runs). Test: no `display:none`/`opacity:0` on sections without a `.js` class gate.
- BackStack has no link yet: card must not contain a dead `href="#"`.
- Missing LinkedIn: no empty or broken LinkedIn anchor rendered.
- Keyboard users: nav links reachable and focus is visible. Test: CSS contains `:focus-visible`.

---

### Task 1: Page structure and content

**Files:**
- Create: `index.html`, `package.json` (`"scripts": {"test": "node --test tests/"}`)
- Test: `tests/site.test.js`

**Interfaces:**
- Produces: `index.html` with `<link rel="stylesheet" href="styles.css">` and `<script src="script.js" defer>`; section ids per Global Constraints; project card `<article class="card" id="backstack">`; contact anchors with class `contact-link`.

- [ ] **Step 1: Write failing tests** in `tests/site.test.js`: `has the five sections in order`, `shows exactly one project card, BackStack`, `BackStack card says "Under development"`, `BackStack card has no href="#"`, `GitHub link points to shafinahshan-beep`, `no empty LinkedIn anchor`, `has viewport meta and lang attribute`.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL (index.html missing).
- [ ] **Step 3: Create `index.html`** with the structure above. Hero: "Turvonex" + one-line pitch + buttons to `#projects` and `#contact`. About: short bio (CSE at CUET, backend focus on Node.js/Express), marked in a code comment as draft copy for Rafi to confirm. BackStack card text from the spec's Design section. Skills grouped languages / backend / tools using only what Rafi stated (JavaScript, Node.js, Express); mark the list as to-confirm in a comment. Contact: `TODO_EMAIL` mailto and the GitHub link.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git add index.html package.json tests && git commit -m "add page structure and content"`.

### Task 2: Dark minimal styling and responsiveness

**Files:**
- Create: `styles.css`
- Test: `tests/styles.test.js`

**Interfaces:**
- Consumes: Task 1 section ids and `.card`, `.contact-link` classes.

- [ ] **Step 1: Write failing tests**: `defines dark background via CSS variable --bg`, `has a max-width media query`, `has :focus-visible styles`, `images and cards never exceed container width`, `no section hidden by default (no display:none or opacity:0 on section selectors)`.
- [ ] **Step 2: Run** `npm test`. Expected: new tests FAIL.
- [ ] **Step 3: Implement `styles.css`**: CSS variables for palette (near-black background, one accent), system font stack, centered max-width container, card with subtle border, badge style for `Under development`, `@media (max-width: 600px)` stacking layout, visible `:focus-visible` outline.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git add styles.css tests && git commit -m "add dark minimal styling"`.

### Task 3: Light motion and deploy

**Files:**
- Create: `script.js`, `README.md`
- Test: `tests/script.test.js`

- [ ] **Step 1: Write failing test** `script.js does not hide content: it only adds a class to elements and respects prefers-reduced-motion`.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement `script.js`**: IntersectionObserver adds `.visible` for a subtle fade-in; skip entirely when `prefers-reduced-motion: reduce`. CSS from Task 2 must only animate when `.js` is on `<html>`, so content shows without JS. README: how to run tests and deploy on GitHub Pages (repo `shafinahshan-beep/<repo>`, Settings → Pages → main branch root).
- [ ] **Step 4: Run** `npm test` and open `index.html` in a browser at 320px and desktop widths. Expected: tests PASS, no horizontal scroll, all sections visible with JS disabled.
- [ ] **Step 5: Commit** `git add script.js README.md tests && git commit -m "add fade-in motion and deploy notes"`.

---

Self-review: every spec section maps to a task (content, look, motion, hosting); placeholders are explicit; signatures and class names are consistent across tasks.
