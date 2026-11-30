(function () {
  const BT = window.BT;
  const $ = (id) => document.getElementById(id);
  const moments = [...BT.moments].sort((a, b) => a.order - b.order);
  const entries = BT.entries;
  const people = BT.people || [];
  const historyItems = BT.history || []; // not named `history`: that is the browser's History API
  const historyById = new Map(historyItems.map((h) => [h.id, h]));
  const peopleById = new Map(people.map((p) => [p.id, p]));
  const entriesById = new Map(entries.map((e) => [e.id, e]));
  const momentById = new Map(moments.map((m) => [m.id, m]));
  const groups = BT.groupByEra(moments, BT.eras);
  // Evidence lens items per event (data/evidence.js); an event with none simply has no Evidence tab.
  const evidenceFor = (id) => ((BT.evidence || []).find((e) => e.momentId === id) || {}).items || [];
  const momentTitles = Object.fromEntries(moments.map((m) => [m.id, m.title]));
  const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

  let otView = null; // the Old Testament Timeline (js/ot-view.js)
  let panelTurn = 0; // counts what the panel was last asked to show, so a slow load cannot replace a newer one
  let popout = null; // the hover preview beside a flag (js/popout.js)
  let opener = null;
  let currentId = null; // the event whose card is open (null = full timeline)
  let lastShownId = null; // the last real event opened, so the line can hand focus back to it
  let seen = [];
  let peopleKey = null; // what the People view is showing: 'list', 'person:ID', or null when it is closed
  let peopleQuery = ''; // the list's search text and era filter live here, not in the hash
  let peopleEra = '';
  let listScroll = null; // where the list was scrolled when a person was opened, so coming back keeps my place
  let lastPersonId = null; // that person's row gets focus when the list returns

  // Just reading window.localStorage throws when the browser blocks storage; treat that as "no storage".
  function store() {
    try { return window.localStorage; } catch (e) { return null; }
  }

  /* ---------- lens tabs ---------- */
  function selectLens(tab) {
    const card = tab.closest('.detail');
    card.querySelectorAll('[role="tab"]').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    card.querySelectorAll('.lens').forEach((p) => { p.hidden = p.dataset.lens !== tab.dataset.lens; });
  }

  function onTabKey(e) {
    const tab = e.target.closest('[role="tab"]');
    if (!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
    const next = tabs[(tabs.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    selectLens(next);
    next.focus();
    e.preventDefault();
  }

  /* ---------- entry panel ---------- */
  const NOT_FOUND = '<article class="entry"><h2 id="entry-title">We couldn’t find that entry</h2>' +
    '<p>That link doesn’t match anything in this timeline. Close this panel and try the search.</p></article>';

  // The side panel shows either a wiki entry or a Bible passage; both share the close button, focus trap and history.
  function showInPanel(html) {
    panelTurn++;
    const panel = $('entry-panel');
    if (panel.hidden) opener = document.activeElement;
    $('entry-body').innerHTML = '<button type="button" class="panel-close" aria-label="Close">×</button>' + html;
    panel.hidden = false;
    $('scrim').hidden = false;
    panel.scrollTop = 0;
    $('entry-body').querySelector('.panel-close').focus();
  }

  // `#entry=ID` names a person or a wiki entry (ids never collide); people are looked up first.
  function openEntry(id) {
    const person = peopleById.get(id);
    if (person) {
      const appears = BT.appearsIn(id, moments).map((m) => ({ id: m.id, title: m.title, ref: m.ref }));
      showInPanel(BT.renderPerson(person, { peopleById, entriesById, historyById, renderHistoryItems: BT.renderHistoryItems, appearsIn: appears, host: 'panel', artFor, allMoments: moments }));
      return;
    }
    const entry = entriesById.get(id);
    showInPanel(entry ? BT.renderEntry(entry, entries, people) : NOT_FOUND);
  }

  // Passages come from data/web-passages.js (World English Bible); an unknown id shows a not-found message.
  function openRead(id) {
    const moment = BT.momentForPassage(id, moments);
    const render = (p) => showInPanel(BT.renderPassage(p, { moment, art: moment ? artFor(moment.id) : '' }));
    const stored = (BT.passages || {})[id];
    if (stored) { render(stored); return; }
    showInPanel(panelNote('Opening the passage…', ''));
    const turn = panelTurn;
    BT.loadPassage(id, BOOK_SLUGS, (r) => {
      if (turn !== panelTurn) return; // the reader has moved on
      if (r.failed) showInPanel(panelNote('The passage didn’t load', '<p>Its text could not be read. Check your connection, then try again.</p>' + RETRY));
      else render(r.passage);
    });
  }

  const BOOK_SLUGS = new Set((BT.bookOverviews || []).map((b) => BT.refSlug(b.name)));
  const RETRY = '<button type="button" class="panel-retry">Try again</button>';
  const panelNote = (title, body) => '<article class="entry"><h2 id="entry-title">' + title + '</h2>' + body + '</article>';

  // One entry of the Old Testament Timeline.
  function openItem(id) {
    showInPanel(panelNote('Opening the entry…', ''));
    const turn = panelTurn;
    otView.item(id, (html) => {
      if (turn !== panelTurn) return;
      showInPanel(html || panelNote('The entry didn’t load', '<p>The timeline’s data could not be read. Check your connection, then try again.</p>' + RETRY));
    });
  }

  // The scene drawn for a moment (data/art-*.js, joined in data/popouts.js), or '' when there is none.
  function artFor(momentId) {
    const pop = (BT.popouts || []).find((p) => p.momentId === momentId);
    return pop && pop.art ? pop.art : '';
  }


  // restoreFocus is false when a new card has just taken focus; the old opener must not steal it back.
  function closePanel(restoreFocus = true) {
    const panel = $('entry-panel');
    if (panel.hidden) return;
    panelTurn++;
    panel.hidden = true;
    $('scrim').hidden = true;
    if (restoreFocus && opener && document.contains(opener)) opener.focus();
    opener = null;
  }

  // How many history entries sit between the card and the entry now shown. It lives in the history state, not a
  // variable, so Back and Forward inside the panel keep it correct.
  function panelDepth() {
    const depth = history.state && history.state.panelDepth;
    return Number.isInteger(depth) && depth > 0 ? depth : 0;
  }

  // How many history entries sit between the People list and the person page now shown (0 when there is no list below
  // it, e.g. a deep link). Like panelDepth it lives in the history state, so "← People" can go back that far.
  function peopleDepth() {
    const depth = history.state && history.state.peopleDepth;
    return Number.isInteger(depth) && depth > 0 ? depth : 0;
  }

  // The peopleDepth the entry about to be pushed should carry, computed before the push (peopleKey still describes the
  // view we are leaving).
  function peopleDepthFor(next) {
    if (!next.personId || peopleKey === null) return 0;
    if (peopleKey === 'person:' + next.personId) return peopleDepth(); // same person: a panel opening over it
    if (peopleKey === 'list') return 1 + panelDepth();
    return peopleDepth() ? peopleDepth() + 1 + panelDepth() : 0; // person to person
  }

  function navigate(state) {
    const depth = state.entryId || state.readId || state.itemId ? ($('entry-panel').hidden ? 1 : panelDepth() + 1) : 0;
    history.pushState({ panelDepth: depth, peopleDepth: peopleDepthFor(state) }, '', location.pathname + location.search + BT.buildHash(state));
    route();
  }

  // Closing the panel goes back to where it was opened from, so Back never reopens it.
  function closeEntryAndUpdateHash() {
    const steps = panelDepth();
    if (steps > 0) {
      history.go(-steps);
      return;
    }
    history.replaceState(null, '', location.pathname + location.search + BT.buildHash({ ...BT.parseHash(location.hash), entryId: null, readId: null, itemId: null }));
    route();
  }

  function trapFocus(e) {
    const panel = $('entry-panel');
    if (e.defaultPrevented || panel.hidden || !$('search-overlay').hidden) return; // search already handled this key
    if (e.key === 'Escape') { e.preventDefault(); closeEntryAndUpdateHash(); return; }
    if (e.key !== 'Tab') return;
    const items = [...panel.querySelectorAll(FOCUSABLE)];
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
  }

  /* ---------- search (Ctrl+K or /) ---------- */
  const esc = BT.escapeHtml;
  let searchIndex = [];
  let results = [];
  let active = -1;
  let searchOpener = null;
  const KIND_LABEL = { moment: 'Moment', entry: 'Entry', person: 'Person' };

  function renderResults() {
    const input = $('search-input');
    const hasQuery = input.value.trim() !== '';
    $('search-results').innerHTML = results.length
      ? results.map((d, i) =>
        '<li role="option" id="result-' + i + '" data-i="' + i + '" aria-selected="' + (i === active) + '">' +
        '<span class="kind">' + KIND_LABEL[d.kind] + '</span>' +
        '<strong>' + esc(d.title) + '</strong><small>' + esc(d.snippet) + '</small></li>').join('')
      : (hasQuery ? '<li class="empty" role="presentation">No matches. Try a shorter word.</li>' : '');
    if (active >= 0) input.setAttribute('aria-activedescendant', 'result-' + active);
    else input.removeAttribute('aria-activedescendant');
  }

  function openSearch() {
    if (!$('search-overlay').hidden) return;
    searchOpener = document.activeElement;
    $('search-overlay').hidden = false;
    $('search-input').value = '';
    results = [];
    active = -1;
    renderResults();
    $('search-input').focus();
  }

  function closeSearch() {
    if ($('search-overlay').hidden) return;
    $('search-overlay').hidden = true;
    if (searchOpener && document.contains(searchOpener)) searchOpener.focus();
    searchOpener = null;
  }

  function chooseResult(i) {
    const doc = results[i];
    if (!doc) return;
    closeSearch();
    // Entries and people open in the side panel on top of whatever view is showing (card, timeline or People).
    navigate(doc.kind === 'moment' ? { momentId: doc.id, entryId: null } : { ...BT.parseHash(location.hash), entryId: doc.id, readId: null });
  }

  function onSearchKey(e) {
    if (e.key === 'Escape') { closeSearch(); e.preventDefault(); return; }
    if (e.key === 'Tab') { e.preventDefault(); return; } // the input is the only stop
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!results.length) return;
      active = (active + (e.key === 'ArrowDown' ? 1 : results.length - 1)) % results.length;
      renderResults();
      const row = $('result-' + active);
      if (row) row.scrollIntoView({ block: 'nearest' });
      e.preventDefault();
    } else if (e.key === 'Enter') {
      chooseResult(active >= 0 ? active : 0);
      e.preventDefault();
    }
  }

  function onGlobalKey(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); openSearch(); }
  }

  /* ---------- the line and the event card ---------- */
  function drawLine() {
    $('line').innerHTML = BT.renderLine(groups, seen, currentId, BT.popouts);
  }

  const SLIDE_MS = 450; // a little longer than the card slide below, so the final measure happens after it settles
  const SLIDE_EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
  const SLIDE_DISTANCE = 64; // px the card travels in from the side of the flag
  const STAGGER_MS = 22; // delay between neighbouring rail titles
  const BAR_OFFSET = 58; // px: the fixed top bar; the card bar sticks just under it (--topbar-h)
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPhone = () => window.matchMedia('(max-width: 768px)').matches;
  // Jump (not glide) to a scroll position. The page has `scroll-behavior: smooth`, and `behavior: 'instant'` is not
  // understood by every browser, so switch smooth scrolling off for the one call instead.
  // Chrome reads the behavior after the call returns, so the style must stay switched off until the scroll has been
  // applied (two frames later), not be put back in the same task.
  let jumpToken = 0;
  let jumpPrevious = '';
  function jumpTo(y) {
    const root = document.documentElement;
    if (!jumpToken) jumpPrevious = root.style.scrollBehavior;
    const token = ++jumpToken;
    root.style.scrollBehavior = 'auto';
    void getComputedStyle(root).scrollBehavior; // flush styles now, so scrollTo sees `auto` and not the stylesheet's `smooth`
    window.scrollTo(0, y);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (token !== jumpToken) return; // a later jump is still in flight and will restore it
      root.style.scrollBehavior = jumpPrevious;
      jumpToken = 0;
    }));
  }

  let pendingPull = null; // which side the clicked flag was on, until showCard uses it
  let headingWatch = null;

  const dotRects = () => [...document.querySelectorAll('#line .dot')].map((d) => d.getBoundingClientRect());

  // FLIP: the dots were laid out somewhere else a moment ago (overview <-> rail); glide each one from there to here.
  function glideDots(before) {
    if (reducedMotion()) return;
    document.querySelectorAll('#line .dot').forEach((dot, i) => {
      const from = before[i];
      const to = dot.getBoundingClientRect();
      if (!from) return;
      dot.animate(
        [{ transform: 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px)' }, { transform: 'none' }],
        { duration: SLIDE_MS, easing: SLIDE_EASE }
      );
    });
  }

  function fadeInEach(selector, delay) {
    if (reducedMotion()) return;
    document.querySelectorAll(selector).forEach((el, i) => {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: delay + i * STAGGER_MS, fill: 'backwards' });
    });
  }

  // The card travels in from the side the flag was on, so the info is "pulled" the same way the callout points.
  function slideCardIn(host, side) {
    if (reducedMotion()) return;
    const from = isPhone() ? 'translateY(24px)' : 'translateX(' + (side === 'left' ? -SLIDE_DISTANCE : SLIDE_DISTANCE) + 'px)';
    host.animate([{ transform: from, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: SLIDE_MS, delay: 120, easing: SLIDE_EASE, fill: 'backwards' });
  }

  // Show the event title in the sticky bar once the big heading has scrolled up under it.
  function watchHeading(host) {
    if (headingWatch) headingWatch.disconnect();
    headingWatch = null;
    const heading = host.querySelector('.scene h2');
    const bar = host.querySelector('.card-bar');
    if (!heading || !bar || !('IntersectionObserver' in window)) return;
    headingWatch = new IntersectionObserver(([entry]) => {
      bar.classList.toggle('is-titled', !entry.isIntersecting && entry.boundingClientRect.top < BAR_OFFSET);
    }, { rootMargin: '-' + BAR_OFFSET + 'px 0px 0px 0px' });
    headingWatch.observe(heading);
  }

  // Keep the open event visible in the rail / phone strip (a no-op if it already is).
  function revealCurrent(id) {
    if (id !== currentId) return;
    const here = document.querySelector('.callout[aria-current]');
    if (here) here.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function showCard(id) {
    const moment = momentById.get(id);
    const host = $('detail-host');
    if (popout) popout.hide(); // the card is opening, so the preview has done its job
    if (BT.miracles) BT.miracles.cancel(); // a miracle opening that is still playing gives way to this one
    const wasOpen = document.body.classList.contains('is-open');
    // A flag for a major miracle opens with that miracle (js/miracles.js): snapshot the overview now, before the page swaps.
    const miracle = !wasOpen && pendingPull && BT.miracles && !reducedMotion() ? BT.miracles.prepare(id, $('line')) : null;
    const dotsBefore = wasOpen ? null : dotRects(); // where the overview dots are, for the glide into the rail
    if (!wasOpen) document.body.dataset.pull = pendingPull || 'right'; // a deep link or search result has no flag: default right
    pendingPull = null;
    host.innerHTML = moment
      ? BT.renderDetail(moment, entries, BT.worldEvents, BT.neighbors(moments, id), evidenceFor(id), momentTitles, people, historyItems)
      : BT.renderNotFound();
    document.body.classList.add('is-open');
    currentId = id;
    if (moment) {
      seen = BT.markSeen(seen, id);
      BT.saveSeen(store(), seen);
      lastShownId = id;
    }
    drawLine();
    revealCurrent(id);
    setTimeout(() => revealCurrent(id), SLIDE_MS); // the line is still sliding into the rail, so measure again afterwards
    jumpTo(0);
    host.querySelector('h2').focus({ preventScroll: true });
    watchHeading(host);
    if (wasOpen) {
      if (!reducedMotion()) host.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
      return;
    }
    if (miracle) {
      // The miracle covers the page and lets the card show through at its own moment; the rail settles in then.
      miracle.start(() => { glideDots(dotsBefore); fadeInEach('#line .callout-title', 0); });
      return;
    }
    glideDots(dotsBefore);
    fadeInEach('#line .callout-title', 150);
    slideCardIn(host, document.body.dataset.pull);
  }

  function closeCard() {
    if (BT.miracles) BT.miracles.cancel();
    const dotsBefore = dotRects(); // where the rail dots are, for the glide back out to the overview
    if (headingWatch) headingWatch.disconnect();
    document.body.classList.remove('is-open');
    $('detail-host').innerHTML = '';
    currentId = null;
    drawLine();
    glideDots(dotsBefore);
    fadeInEach('#line .callout', 100);
    const callout = lastShownId && document.querySelector('.callout[data-moment="' + lastShownId + '"]');
    // A not-found card never set lastShownId, so fall back to the line itself.
    (callout || $('timeline')).focus();
  }

  /* ---------- the People view (Glossary) ---------- */
  const PEOPLE_NAV_OPEN = '<nav class="people-nav"><button type="button" class="back-to-line">← Timeline</button>';

  function personPage(personId) {
    const person = peopleById.get(personId);
    const nav = PEOPLE_NAV_OPEN + '<button type="button" class="back-to-people">← People</button></nav>';
    if (!person) {
      return nav + '<article class="person"><h2 id="person-title" tabindex="-1">We couldn’t find that person</h2>' +
        '<p>That link doesn’t match anyone on this timeline yet. Go back to the list to search.</p></article>';
    }
    const appears = BT.appearsIn(personId, moments).map((m) => ({ id: m.id, title: m.title, ref: m.ref }));
    return nav + BT.renderPerson(person, { peopleById, entriesById, historyById, renderHistoryItems: BT.renderHistoryItems, appearsIn: appears, host: 'page', artFor, allMoments: moments }, 'person-title');
  }

  function peopleList() {
    return PEOPLE_NAV_OPEN + '</nav><header class="people-head"><h2 id="people-title" tabindex="-1">People</h2>' +
      '<p class="people-lede">The people of the Bible’s story, in order. Search by name or role, or filter by era.</p></header>' +
      BT.renderPeopleList(people, BT.eras, { query: peopleQuery, eraId: peopleEra });
  }

  // Shows the list or one person. Returns true when the view changed, so route() knows focus has moved.
  function showPeople(state) {
    const key = state.personId ? 'person:' + state.personId : 'list';
    if (key === peopleKey) return false;
    if (peopleKey === 'list') listScroll = window.scrollY; // leaving the list for a person: remember my place
    if (state.personId) lastPersonId = state.personId;
    peopleKey = key;
    const host = $('people-view');
    host.innerHTML = state.personId ? personPage(state.personId) : peopleList();
    host.hidden = false;
    document.body.classList.add('is-people');
    $('people-open').setAttribute('aria-current', 'page');
    if (!state.personId && listScroll !== null) {
      // Back to the list from a person: same scroll position, focus on the row I came from.
      jumpTo(listScroll);
      const row = lastPersonId && host.querySelector('.person-row[data-person="' + lastPersonId + '"]');
      (row || host.querySelector('h2')).focus({ preventScroll: true });
      return true;
    }
    jumpTo(0);
    host.querySelector('h2').focus({ preventScroll: true });
    return true;
  }

  function hidePeople() {
    peopleKey = null;
    listScroll = null;
    lastPersonId = null;
    $('people-open').removeAttribute('aria-current');    $('people-view').hidden = true;
    $('people-view').innerHTML = '';
    document.body.classList.remove('is-people');
    if (currentId === null && !BT.parseHash(location.hash).ot) $('people-open').focus();
  }

  // Typing in the search box or changing the era refreshes only the rows, so the box keeps focus.
  function onPeopleControl(e) {
    if (e.target.id === 'people-search') peopleQuery = e.target.value;
    else if (e.target.id === 'people-era') peopleEra = e.target.value;
    else return;
    const opts = { query: peopleQuery, eraId: peopleEra };
    $('people-view').querySelector('.people-list').innerHTML = BT.renderPeopleRows(people, opts);
    $('people-status').textContent = BT.peopleCountLabel(BT.filterPeople(people, opts).length); // announced politely
  }

  /* ---------- book colours ---------- */
  // The page wears the colour of the book being read: the open event's book, the person's first appearance, or (on the
  // timeline) whichever era sits across the middle of the screen.
  const READING_LINE = 0.4; // fraction of the viewport height
  // The fade from one book’s colour to the next restyles the whole page on every frame, so it waits until the scrolling
  // pauses. A long scroll without a pause still changes colour, now and then and at once, without the fade.
  const THEME_SETTLE_MS = 140;
  const THEME_MAX_WAIT_MS = 500;
  let themeTimer = 0;
  let themeWaitFrom = 0;

  function themeFromScroll(midScroll = false) {
    clearTimeout(themeTimer);
    themeWaitFrom = 0;
    document.documentElement.classList.toggle('is-scrolling', midScroll);
    const eras = [...document.querySelectorAll('#line .era[data-book]')].map((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom, book: el.dataset.book };
    });
    const book = BT.bookAtLine(eras, window.innerHeight * READING_LINE);
    if (book) BT.applyBookTheme(book);
  }

  function themeForView(state) {
    if (otView.isOpen()) return; // the timeline takes its colour from the chosen book
    if (state.momentId) {
      const m = momentById.get(state.momentId);
      if (m && m.book) BT.applyBookTheme(m.book);
    } else if (state.personId) {
      const first = BT.appearsIn(state.personId, moments)[0];
      const m = first && momentById.get(first.id);
      if (m && m.book) BT.applyBookTheme(m.book);
    } else {
      themeFromScroll();
    }
  }

  function onScrollTheme() {
    clearTimeout(themeTimer);
    if (document.body.classList.contains('is-open') || document.body.classList.contains('is-people') || otView.isOpen()) { themeWaitFrom = 0; return; }
    const now = performance.now();
    if (!themeWaitFrom) themeWaitFrom = now;
    if (now - themeWaitFrom > THEME_MAX_WAIT_MS) themeFromScroll(true);
    themeTimer = setTimeout(() => themeFromScroll(false), THEME_SETTLE_MS);
  }

  /* ---------- routing ---------- */
  function route() {
    const state = BT.parseHash(location.hash);
    const wantOt = Boolean(state.ot) && !state.momentId;
    const wantPeople = !state.momentId && !wantOt && (state.people || Boolean(state.personId));
    let movedFocus = false;
    if (!wantOt && otView.isOpen()) {
      otView.hide();
      $('ot-open').removeAttribute('aria-current');
      if (!state.momentId && !wantPeople) $('ot-open').focus();
      movedFocus = true;
    }
    // Close the People view before a card opens, so the line is visible and measurable for the card's glide.
    if (!wantPeople && peopleKey !== null) { hidePeople(); movedFocus = true; }
    if (state.momentId) { if (state.momentId !== currentId) { showCard(state.momentId); movedFocus = true; } }
    else if (currentId !== null) { closeCard(); movedFocus = true; }
    if (wantPeople && showPeople(state)) movedFocus = true;
    if (wantOt) {
      $('ot-open').setAttribute('aria-current', 'page');
      if (otView.show(state)) movedFocus = true;
    }
    if (state.readId) openRead(state.readId);
    else if (state.entryId) openEntry(state.entryId);
    else if (wantOt && state.itemId) openItem(state.itemId);
    else closePanel(!movedFocus);
    themeForView(state); // last, so the overview is measured after a card has closed and the line has settled
  }

  function onTimelineClick(e) {
    const tab = e.target.closest('[role="tab"]');
    if (tab) { selectLens(tab); return; }
    const figure = e.target.closest('.figure');
    // Safari does not focus a button when it is clicked, so focus it ourselves: the panel returns focus to it on close.
    if (figure) { figure.focus({ preventScroll: true }); navigate({ momentId: currentId, entryId: figure.dataset.person }); return; }
    const row = e.target.closest('.person-row');
    if (row) { navigate({ personId: row.dataset.person }); return; }
    if (e.target.closest('.back-to-people')) {
      // A real Back when the list is below this page in history; otherwise (a deep link) open the list.
      if (peopleDepth() > 0) history.go(-peopleDepth());
      else navigate({ people: true });
      return;
    }
    const go = e.target.closest('.callout, .step, .evi-link');
    if (go) {
      // Remember which side the flag was on: the card slides in from there (only matters when the card is not open yet).
      if (go.classList.contains('callout')) pendingPull = go.closest('.stop').dataset.side;
      navigate({ momentId: go.dataset.moment, entryId: null });
      return;
    }
    if (e.target.closest('.back-to-line')) navigate({ momentId: null, entryId: null });
  }

  // Term and Bible-reference links open the panel on top of the current view (card, timeline or People), so Back and
  // closing the panel return to it. Person and "Appears in" links change the view instead.
  function onEntryLink(e) {
    if (otView.onLink(e)) return;
    const link = e.target.closest('a[href^="#entry="], a[href^="#read="], a[href^="#person="], a.appears');
    if (!link) return;
    e.preventDefault();
    const target = BT.parseHash(link.getAttribute('href'));
    if (target.personId) { navigate({ personId: target.personId }); return; }
    if (target.momentId) { navigate({ momentId: target.momentId }); return; }
    navigate({ ...BT.parseHash(location.hash), entryId: target.entryId, readId: target.readId });
  }

  // Escape closes an open card, or the People view, back to the timeline (the panel and search handle their own Escape).
  function onCardKey(e) {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; // Escape in a field (the People search) is the browser's to handle
    if (!$('entry-panel').hidden || !$('search-overlay').hidden) return;
    if (currentId !== null) navigate({ momentId: null, entryId: null });
    else if (peopleKey !== null || otView.isOpen()) navigate({});
  }

  /* ---------- dating toggle ---------- */
  function initDatingToggle() {
    const button = $('dating-toggle');
    const sync = () => button.setAttribute('aria-pressed', String(document.body.dataset.dating === 'traditional'));
    BT.setDating(BT.getSavedDating());
    sync();
    button.addEventListener('click', () => {
      BT.setDating(document.body.dataset.dating === 'traditional' ? 'biblical' : 'traditional');
      sync();
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    const scrim = document.createElement('div');
    scrim.className = 'scrim';
    scrim.id = 'scrim';
    scrim.hidden = true;
    document.body.appendChild(scrim);

    seen = BT.loadSeen(store(), new Set(moments.map((m) => m.id)));
    drawLine();
    popout = BT.initPopout({ line: $('line'), moments, popouts: BT.popouts || [], isOpen: () => document.body.classList.contains('is-open') });

    // The skip link must not change the hash: that would close an open card.
    document.querySelector('.skip').addEventListener('click', (e) => { e.preventDefault(); $('timeline').focus(); });

    otView = BT.initOtView({ host: $('ot-view'), navigate, jumpTo, current: () => BT.parseHash(location.hash) });
    $('ot-open').addEventListener('click', () => navigate({ ot: true }));
    $('timeline').addEventListener('click', onTimelineClick);
    $('people-open').addEventListener('click', () => navigate({ people: true }));
    $('people-view').addEventListener('input', onPeopleControl);
    $('people-view').addEventListener('change', onPeopleControl);
    $('timeline').addEventListener('keydown', onTabKey);
    $('entry-panel').addEventListener('click', (e) => {
      if (e.target.closest('.panel-close')) closeEntryAndUpdateHash();
      else if (e.target.closest('.panel-retry')) route();
    });
    document.addEventListener('click', onEntryLink);
    scrim.addEventListener('click', closeEntryAndUpdateHash);
    document.addEventListener('keydown', trapFocus);
    document.addEventListener('keydown', onCardKey);

    searchIndex = BT.buildIndex(moments, entries, people, historyItems);
    $('search-open').addEventListener('click', openSearch);
    $('search-input').addEventListener('input', (e) => {
      results = BT.search(searchIndex, e.target.value);
      active = results.length ? 0 : -1;
      renderResults();
    });
    $('search-input').addEventListener('keydown', onSearchKey);
    $('search-results').addEventListener('click', (e) => {
      const row = e.target.closest('li[data-i]');
      if (row) chooseResult(Number(row.dataset.i));
    });
    $('search-overlay').addEventListener('click', (e) => { if (!e.target.closest('.search-box')) closeSearch(); });
    document.addEventListener('keydown', onGlobalKey);
    // popstate fires for Back/Forward and for hand-edited hashes; navigate() uses pushState, which fires neither.
    window.addEventListener('popstate', route);
    window.addEventListener('scroll', onScrollTheme, { passive: true });

    initDatingToggle();
    route();
  }

  boot();
})();
