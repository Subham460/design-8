/* Public record tools: weekly stock search + status filters, and price-list
   search. Progressive enhancement over lists that are already in the HTML. */
(function () {
  'use strict';

  var doc = document;

  var norm = function (value) {
    return String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();
  };

  var fill = function (template, vars) {
    return String(template || '').replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match;
    });
  };

  /* ---------- Weekly stock ------------------------------------------------ */
  var stockTable = doc.querySelector('[data-stock-table]');
  if (stockTable) {
    var rows = Array.prototype.slice.call(stockTable.querySelectorAll('tbody tr'));
    var total = rows.length;
    var search = doc.querySelector('[data-stock-search]');
    var filters = Array.prototype.slice.call(doc.querySelectorAll('[data-stock-filter]'));
    var countEl = doc.querySelector('[data-stock-count]');
    var empty = doc.querySelector('[data-stock-empty]');
    var resetButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-stock-reset]'));
    var active = 'all';

    var applyStock = function () {
      var query = norm(search ? search.value : '');
      var shown = 0;

      rows.forEach(function (row) {
        var haystack = row.getAttribute('data-search') || '';
        var status = row.getAttribute('data-status') || '';
        var matches = (active === 'all' || status === active) && (!query || haystack.indexOf(query) !== -1);
        row.hidden = !matches;
        if (matches) shown += 1;
      });

      if (countEl) {
        var template = shown === total
          ? countEl.getAttribute('data-all') || '{total}'
          : countEl.getAttribute('data-template') || '{shown} / {total}';
        countEl.textContent = fill(template, { shown: shown, total: total });
      }

      if (empty) {
        empty.hidden = shown !== 0;
        var emptyText = empty.querySelector('[data-empty-text]');
        if (emptyText) {
          emptyText.textContent = fill(emptyText.getAttribute('data-template') || '', { total: total });
        }
      }

      filters.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.getAttribute('data-stock-filter') === active));
      });
    };

    if (search) search.addEventListener('input', applyStock);

    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        active = button.getAttribute('data-stock-filter') || 'all';
        applyStock();
      });
    });

    resetButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        if (search) {
          search.value = '';
          search.focus();
        }
        active = 'all';
        applyStock();
      });
    });

    applyStock();
  }

  /* ---------- Hospital price list ---------------------------------------- */
  var priceTable = doc.querySelector('[data-price-table]');
  if (priceTable) {
    var priceRows = Array.prototype.slice.call(priceTable.querySelectorAll('tbody tr'));
    var priceTotal = priceRows.length;
    var priceSearch = doc.querySelector('[data-price-search]');
    var priceCount = doc.querySelector('[data-price-count]');
    var priceEmpty = doc.querySelector('[data-price-empty]');
    var priceReset = Array.prototype.slice.call(doc.querySelectorAll('[data-price-reset]'));

    var applyPrices = function () {
      var query = norm(priceSearch ? priceSearch.value : '');
      var shown = 0;

      priceRows.forEach(function (row) {
        var haystack = row.getAttribute('data-search') || '';
        var matches = !query || haystack.indexOf(query) !== -1;
        row.hidden = !matches;
        if (matches) shown += 1;
      });

      if (priceCount) {
        var template = shown === priceTotal
          ? priceCount.getAttribute('data-all') || '{total}'
          : priceCount.getAttribute('data-template') || '{shown} / {total}';
        priceCount.textContent = fill(template, { shown: shown, total: priceTotal });
      }

      if (priceEmpty) {
        priceEmpty.hidden = shown !== 0;
        var priceEmptyText = priceEmpty.querySelector('[data-empty-text]');
        if (priceEmptyText) {
          priceEmptyText.textContent = fill(priceEmptyText.getAttribute('data-template') || '', { total: priceTotal });
        }
      }
    };

    if (priceSearch) priceSearch.addEventListener('input', applyPrices);

    priceReset.forEach(function (button) {
      button.addEventListener('click', function () {
        if (priceSearch) {
          priceSearch.value = '';
          priceSearch.focus();
        }
        applyPrices();
      });
    });

    applyPrices();
  }
})();
