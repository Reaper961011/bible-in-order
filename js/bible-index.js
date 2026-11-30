(function () {
  // The Bible index down the left side: all 66 books in Bible order, a "you are here" marker on the book being read,
  // and a popout overview when you hover (or focus) a book's name.
  const isNode = typeof module !== 'undefined';
  const BT = isNode ? Object.assign({}, require('./util.js'), require('../data/book-overviews.js'), require('../data/books.js')) : window.BT;
  const esc = BT.escapeHtml;

  const POP_GAP = 10; // px between the index and the popout
  const OT_BOOKS = 39; // the first 39 books of the list are the Old Testament
  const POP_EDGE = 12; // px kept clear at the window edge
  const POP_TOP_MIN = 70; // px: just under the fixed top bar

  /** The index list, grouped in Bible order. `built` is the set of books that have moments on the timeline. */
  function renderBookIndex(overviews, groups, built, hues, onOt) {
    const inOt = onOt || new Set();
    return groups.map((group) => {
      const items = overviews.filter((b) => b.group === group).map((b) => {
        const isBuilt = built.has(b.name);
        const opens = isBuilt || inOt.has(b.name); // a book of the Old Testament Timeline can be opened too
        const hue = Object.prototype.hasOwnProperty.call(hues, b.name) ? hues[b.name] : 0;
        return '<li><button type="button" class="bi-book' + (isBuilt ? ' is-built' : '') + (inOt.has(b.name) ? ' in-ot' : '') + '" data-book="' + esc(b.name) + '" style="--bh:' + hue + '"' +
          (opens ? '' : ' aria-disabled="true"') + '><span class="bi-dot" aria-hidden="true"></span>' + esc(b.name) + '</button></li>';
      }).join('');
      return '<section class="bi-group" aria-label="' + esc(group) + '"><h2 class="bi-heading">' + esc(group) + '</h2><ul>' + items + '</ul></section>';
    }).join('');
  }

  /** The popout's contents for one book. */
  function renderBookOverview(book, isBuilt, inOt) {
    const elsewhere = inOt ? 'Not on the timeline yet. Click to open its Old Testament Reference page.' : 'Not on the timeline yet.';
    const chapters = book.chapters + (book.chapters === 1 ? ' chapter' : ' chapters');
    return '<p class="bi-pop-group">' + esc(book.group) + '</p><h3 class="bi-pop-title">' + esc(book.name) + '</h3>' +
      '<p class="bi-pop-meta">' + esc(chapters) + ' · ' + esc(book.author) + ' · ' + esc(book.written) + '</p>' +
      '<p class="bi-pop-summary">' + esc(book.summary) + '</p>' +
      '<p class="bi-pop-theme"><span>Main idea</span> ' + esc(book.theme) + '</p>' +
      '<p class="bi-pop-status">' + (isBuilt ? 'On the timeline. Click to jump there.' : elsewhere) + '</p>';
  }

  /** Where the popout goes: beside the hovered row, clamped so it never leaves the window. Viewport pixels. */
  function placeOverview({ rowTop, rowRight, popHeight, viewportH }) {
    const maxTop = viewportH - popHeight - POP_EDGE;
    const top = Math.max(POP_TOP_MIN, Math.min(rowTop, maxTop));
    return { left: rowRight + POP_GAP, top };
  }

  /** The book names that have at least one era on the timeline. */
  function builtBooks(eraEls) {
    return new Set(eraEls.map((el) => el.dataset.book).filter(Boolean));
  }

  const api = { renderBookIndex, renderBookOverview, placeOverview, builtBooks };
  if (isNode) { module.exports = api; return; }
  window.BT = Object.assign(window.BT || {}, api);

  /* ---------- the page ---------- */
  function init() {
    const nav = document.getElementById('bible-index');
    const pop = document.getElementById('bible-pop');
    const toggle = document.getElementById('index-toggle');
    if (!nav || !pop) return;
    const byName = new Map(BT.bookOverviews.map((b) => [b.name, b]));
    const built = builtBooks([...document.querySelectorAll('#line .era[data-book]')]);
    const otBooks = new Set(BT.bookOverviews.slice(0, OT_BOOKS).map((b) => b.name));
    nav.querySelector('.bi-scroll').innerHTML = renderBookIndex(BT.bookOverviews, BT.bookGroups, built, BT.bookHues, otBooks);

    function showOverview(btn) {
      const book = byName.get(btn.dataset.book);
      if (!book) return;
      pop.innerHTML = renderBookOverview(book, built.has(book.name) && !document.body.classList.contains('is-ot'), otBooks.has(book.name));
      pop.style.setProperty('--bh', btn.style.getPropertyValue('--bh'));
      pop.hidden = false;
      const row = btn.getBoundingClientRect();
      const pos = placeOverview({ rowTop: row.top, rowRight: nav.getBoundingClientRect().right, popHeight: pop.offsetHeight, viewportH: window.innerHeight });
      pop.style.left = pos.left + 'px';
      pop.style.top = pos.top + 'px';
    }
    const hideOverview = () => { pop.hidden = true; };

    nav.addEventListener('mouseover', (e) => { const b = e.target.closest('.bi-book'); if (b) showOverview(b); });
    nav.addEventListener('mouseout', (e) => { if (e.target.closest('.bi-book')) hideOverview(); });
    nav.addEventListener('focusin', (e) => { const b = e.target.closest('.bi-book'); if (b) showOverview(b); });
    nav.addEventListener('focusout', hideOverview);
    nav.addEventListener('scroll', hideOverview, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hideOverview(); document.body.classList.remove('index-open'); } });

    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('.bi-book.is-built, .bi-book.in-ot');
      if (!btn) return;
      // Inside the Old Testament Timeline every one of its books opens there; on the main timeline only the books it lacks do.
      if (otBooks.has(btn.dataset.book) && (document.body.classList.contains('is-ot') || !built.has(btn.dataset.book))) {
        document.body.classList.remove('index-open');
        if (toggle) toggle.setAttribute('aria-pressed', 'false');
        hideOverview();
        location.hash = '#ot&book=' + BT.refSlug(btn.dataset.book);
        return;
      }
      const era = document.querySelector('#line .era[data-book="' + CSS.escape(btn.dataset.book) + '"]');
      if (!era) return;
      document.body.classList.remove('index-open');
      if (location.hash) location.hash = ''; // closes any open card so the whole line is back
      requestAnimationFrame(() => era.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    });

    if (toggle) {
      toggle.addEventListener('click', () => {
        const open = document.body.classList.toggle('index-open');
        toggle.setAttribute('aria-pressed', String(open));
      });
    }

    // The "you are here" marker follows whichever book the page is coloured for (js/theme.js sets data-book on <html>).
    function markCurrent() {
      const name = document.documentElement.dataset.book;
      nav.querySelectorAll('.bi-book[aria-current]').forEach((b) => b.removeAttribute('aria-current'));
      const cur = name && [...nav.querySelectorAll('.bi-book')].find((b) => b.dataset.book === name);
      if (!cur) return;
      cur.setAttribute('aria-current', 'location');
      const scroller = nav.querySelector('.bi-scroll');
      const r = cur.getBoundingClientRect();
      const s = scroller.getBoundingClientRect();
      if (r.top < s.top + 40 || r.bottom > s.bottom - 40) scroller.scrollTop += r.top - s.top - s.height / 2;
    }
    new MutationObserver(markCurrent).observe(document.documentElement, { attributes: true, attributeFilter: ['data-book'] });
    markCurrent();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
