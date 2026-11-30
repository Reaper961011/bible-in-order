(function () {
  // The Old Testament Timeline on the page: loads its data the first time, draws the view the hash asks for, and turns clicks
  // into navigation. js/app.js owns the hash, the panel and focus return.
  const BT = window.BT;
  const V = BT.otRender;
  const DATA_FILE = 'data/ot-timeline.js';
  const TYPING_PAUSE = 120;

  /**
   * host: the element to draw in. navigate(state) changes the hash. jumpTo(y) scrolls at once.
   * Returns { show(state), hide(), isOpen(), item(id, done) }.
   */
  BT.initOtView = function ({ host, navigate, jumpTo, current }) {
    let ot = null;
    let open = false;
    let failed = false;
    let query = '';
    let kind = '';
    let drawn = null; // what the body shows now, so the same state is not drawn twice
    let last = {};
    let spy = null;
    let typing = 0;

    const optsFor = (state) => {
      const book = ot && state.otBook ? ot.books.get(state.otBook) : null;
      return { view: state.otView || '', bookSlug: book ? book.slug : '', book: book ? book.name : '', period: state.otPeriod, query, kind };
    };

    function load(done) {
      if (ot) { done(true); return; }
      BT.loadScript(DATA_FILE, (ok) => {
        if (ok && BT.otTimeline) ot = BT.ot.indexOt(BT.otTimeline);
        done(Boolean(ot));
      });
    }

    function bodyHtml(o, state) {
      if (state.otBook && !ot.books.get(state.otBook)) {
        return '<div class="ot-empty"><p><strong>We couldn’t find that book.</strong> Choose one from the list above.</p></div>';
      }
      if (o.view === 'books') return V.renderBooks(ot, BT.bookHues);
      const head = o.book ? V.renderBookHead(ot, ot.books.get(o.bookSlug), BT.moments) : '';
      if (o.view === 'date') return (o.book ? '<h3 class="ot-scope" id="ot-book-title" tabindex="-1">Dates connected with ' + BT.escapeHtml(o.book) + '</h3>' : '') + V.renderDates(ot, o);
      if (o.view === 'open') return V.renderOpen(ot, o);
      if (head && !BT.ot.byPeriod(ot, o).length && !o.query) return head;
      return head + V.renderOrder(ot, o);
    }

    // Marks the period being read in the jump bar, and keeps it in sight there.
    function watchPeriods() {
      if (spy) spy.disconnect();
      spy = null;
      const links = new Map([...host.querySelectorAll('.ot-periods a')].map((a) => [a.dataset.otPeriod ? 'period-' + a.dataset.otPeriod : a.dataset.otJump, a]));
      if (!links.size || !('IntersectionObserver' in window)) return;
      spy = new IntersectionObserver((entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (!hit) return;
        links.forEach((a, id) => { if (id === hit.target.id) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
        const a = links.get(hit.target.id);
        const bar = host.querySelector('.ot-periods ol');
        if (a && bar) bar.scrollLeft = a.offsetLeft - bar.clientWidth / 2 + a.clientWidth / 2;
      }, { rootMargin: '-25% 0px -70% 0px' });
      host.querySelectorAll('.ot-period, .ot-band').forEach((s) => { if (links.has(s.id)) spy.observe(s); });
    }

    function drawBody(state) {
      const o = optsFor(state);
      host.querySelector('.ot-body').innerHTML = bodyHtml(o, state);
      host.querySelectorAll('.ot-tabs a').forEach((a) => {
        if (a.dataset.otView === o.view) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
      host.querySelector('#ot-book').value = o.bookSlug;
      host.querySelector('#ot-status').textContent = V.countLabel(ot, o);
      if (o.book) BT.applyBookTheme(o.book);
      watchPeriods();
    }

    function goTo(id) {
      const section = host.querySelector('#' + CSS.escape(id));
      if (!section) return false;
      const heading = section.querySelector('h3');
      const bar = host.querySelector('.ot-periods');
      const clear = 70 + (bar ? bar.offsetHeight : 0);
      jumpTo(section.getBoundingClientRect().top + window.scrollY - clear);
      if (heading) heading.focus({ preventScroll: true });
      return true;
    }

    const keyOf = (state) => [state.otView || '', state.otBook || '', state.otPeriod || ''].join('|');

    function draw(state, fresh) {
      const key = keyOf(state);
      if (!fresh && key === drawn) return false;
      const changed = !fresh && last.otBook !== state.otBook && state.otBook;
      const sameBody = !fresh && (last.otView || '') === (state.otView || '') && (last.otBook || '') === (state.otBook || '');
      drawn = key;
      last = state;
      if (fresh) host.innerHTML = V.renderShell(ot, optsFor(state));
      if (!sameBody) drawBody(state);
      if (state.otPeriod && goTo('period-' + state.otPeriod)) return true;
      if (fresh) {
        jumpTo(0);
        host.querySelector('#ot-title').focus({ preventScroll: true });
        return true;
      }
      if (changed && document.activeElement !== host.querySelector('#ot-book')) {
        const title = host.querySelector('#ot-book-title');
        if (title) { jumpTo(title.getBoundingClientRect().top + window.scrollY - 110); title.focus({ preventScroll: true }); return true; }
      }
      return true;
    }

    function drawLoaded(ok) {
      if (!open) return;
      failed = !ok;
      if (!ok) {
        host.innerHTML = V.renderError();
        host.querySelector('#ot-title').focus({ preventScroll: true });
        return;
      }
      draw(current(), true);
    }

    function start() {
      drawn = null;
      failed = false;
      if (ot) { draw(current(), true); return; }
      host.innerHTML = V.renderLoading();
      load(drawLoaded);
    }

    function show(state) {
      if (!open) {
        open = true;
        host.hidden = false;
        document.body.classList.add('is-ot');
        start();
        return true;
      }
      return ot && !failed ? draw(state, false) : false;
    }

    function hide() {
      open = false;
      drawn = null;
      if (spy) spy.disconnect();
      host.hidden = true;
      host.innerHTML = '';
      document.body.classList.remove('is-ot');
    }

    const base = () => {
      const s = current();
      return { ot: true, otView: s.otView, otBook: s.otBook, otPeriod: null };
    };

    function onClick(e) {
      if (e.target.closest('.ot-retry')) { start(); return; }
      if (e.target.closest('.ot-clear')) {
        query = '';
        host.querySelector('#ot-search').value = '';
        drawBody(current());
        host.querySelector('#ot-search').focus();
        return;
      }
      const chip = e.target.closest('[data-ot-kind]');
      if (chip) {
        kind = chip.dataset.otKind;
        drawBody(current());
        host.querySelector('[data-ot-kind="' + kind + '"]').focus();
      }
    }

    function onInput(e) {
      if (e.target.id !== 'ot-search') return;
      clearTimeout(typing);
      typing = setTimeout(() => { if (!open || !ot) return; query = e.target.value; drawBody(current()); }, TYPING_PAUSE);
    }

    function onChange(e) {
      if (e.target.id === 'ot-book') navigate({ ...base(), otBook: e.target.value || null, otView: current().otView === 'books' ? null : current().otView });
    }

    // Links inside the view and inside the panel's timeline entries. Returns true when the click was one of ours.
    function onLink(e) {
      const a = e.target.closest('a[data-ot-item], a[data-ot-book], a[data-ot-view], a[data-ot-period], a[data-ot-jump]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button > 0) return false;
      e.preventDefault();
      const d = a.dataset;
      if (d.otItem) navigate({ ...base(), otPeriod: current().otPeriod, itemId: d.otItem });
      else if (d.otBook) navigate({ ot: true, otBook: d.otBook });
      else if (d.otJump) goTo(d.otJump);
      else if (d.otPeriod) {
        const target = { ot: true, otBook: d.otAll ? null : current().otBook, otPeriod: d.otPeriod };
        if (!d.otAll && current().otPeriod === d.otPeriod) goTo('period-' + d.otPeriod); // the same period again: the hash would not change
        else navigate(target);
      } else navigate({ ot: true, otView: d.otView || null, otBook: d.otView === 'books' ? null : current().otBook });
      return true;
    }

    host.addEventListener('click', onClick);
    host.addEventListener('input', onInput);
    host.addEventListener('change', onChange);

    /** The panel html for one entry, when the data is there: done(html) or done(null) on failure. */
    function item(id, done) {
      load((ok) => done(ok ? BT.otDetail.renderItem(ot, id) : null));
    }

    return { show, hide, isOpen: () => open, item, onLink };
  };
})();
