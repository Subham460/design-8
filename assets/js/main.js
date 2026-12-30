/* Shared behaviour: sticky-header state, mobile menu, print buttons and
   anchor-preserving language links. No dependencies, no storage, no tracking. */
(function () {
  'use strict';

  var doc = document;

  /* Sticky header hairline */
  var header = doc.querySelector('[data-header]');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile menu */
  var toggle = doc.querySelector('[data-menu-toggle]');
  var menu = doc.getElementById('site-menu');
  if (toggle && menu) {
    var labelOpen = toggle.getAttribute('data-label-open') || 'Open menu';
    var labelClose = toggle.getAttribute('data-label-close') || 'Close menu';

    var setOpen = function (open, focusToggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? labelClose : labelOpen);
      menu.hidden = !open;
      doc.body.classList.toggle('menu-open', open);
      if (focusToggle) toggle.focus();
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true', false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false, true);
      }
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) setOpen(false, false);
    });

    var desktop = window.matchMedia('(min-width: 961px)');
    var onBreakpoint = function (event) {
      if (event.matches) setOpen(false, false);
    };
    if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
    else if (desktop.addListener) desktop.addListener(onBreakpoint);

    setOpen(false, false);
  }

  /* Any [data-print] control opens the browser print dialog */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-print]'), function (button) {
    button.addEventListener('click', function () {
      window.print();
    });
  });

  /* Language links keep the visitor on the same page + anchor */
  var langLinks = Array.prototype.slice.call(doc.querySelectorAll('[data-lang-link]'));
  if (langLinks.length) {
    var syncLangLinks = function () {
      var hash = window.location.hash || '';
      langLinks.forEach(function (link) {
        var base = link.getAttribute('data-base');
        if (base) link.setAttribute('href', base + hash);
      });
    };
    syncLangLinks();
    window.addEventListener('hashchange', syncLangLinks);
    langLinks.forEach(function (link) {
      link.addEventListener('click', syncLangLinks);
    });
  }
})();
