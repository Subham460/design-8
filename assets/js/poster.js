/* Scale the A4 poster sheet to fit the screen. Print CSS ignores this and
   always prints the sheet at its true 210 × 297 mm size. */
(function () {
  'use strict';

  var stage = document.querySelector('[data-poster-stage]');
  var frame = document.querySelector('[data-poster-frame]');
  var sheet = document.querySelector('[data-poster-sheet]');
  if (!stage || !frame || !sheet) return;

  var MM = 96 / 25.4;
  var WIDTH = 210 * MM;
  var HEIGHT = 297 * MM;

  var fit = function () {
    var styles = window.getComputedStyle(stage);
    var gutters = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
    var available = Math.max(160, stage.clientWidth - gutters);
    var scale = Math.min(1, available / WIDTH);
    frame.style.width = WIDTH * scale + 'px';
    frame.style.height = HEIGHT * scale + 'px';
    sheet.style.transform = 'scale(' + scale + ')';
  };

  fit();
  window.addEventListener('resize', fit, { passive: true });
  if (window.ResizeObserver) {
    new ResizeObserver(fit).observe(stage);
  }
})();
