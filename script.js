(function () {
  var openBtn = document.getElementById('diagram-open');
  var dialog = document.getElementById('diagram-dialog');
  var closeBtn = document.getElementById('diagram-close');
  if (!openBtn || !dialog || typeof dialog.showModal !== 'function') return;

  openBtn.addEventListener('click', function () { dialog.showModal(); });
  if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
})();


(function () {
  var root = document.documentElement;
  var theme = document.getElementById('theme');
  var label = document.getElementById('theme-label');
  var icon = document.getElementById('theme-icon');
  var MOON = 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z';
  var SUN = 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4';

  function apply(mode) {
    root.setAttribute('data-mode', mode);
    if (label) label.textContent = mode === 'dark' ? 'Dark' : 'Light';
    if (icon && icon.firstElementChild) icon.firstElementChild.setAttribute('d', mode === 'dark' ? MOON : SUN);
  }
  try {
    var saved = window.localStorage.getItem('tvx-mode');
    if (saved === 'light' || saved === 'dark') apply(saved);
  } catch (e) { /* storage blocked: keep the default */ }

  if (theme) {
    theme.addEventListener('click', function () {
      var next = root.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { window.localStorage.setItem('tvx-mode', next); } catch (e) { /* ignore */ }
    });
  }

  var menu = document.getElementById('menu');
  var burger = document.getElementById('burger');
  if (menu && burger) {
    burger.addEventListener('click', function () {
      burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
    });
    menu.addEventListener('click', function () {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  }
})();

(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('section').forEach(function (section) {
    observer.observe(section);
  });
})();
