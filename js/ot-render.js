(function () {
  // The browsing views of the Old Testament Timeline as HTML strings: in order, by date, undated and disputed, books. Pure.
  const isNode = typeof module !== 'undefined';
  const util = isNode ? require('./util.js') : window.BT;
  const M = isNode ? require('./ot-model.js') : window.BT.ot;
  const { escapeHtml: esc, refSlug } = util;

  const ROW_REFS = 3;
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');

  /** A reference that opens in the reader panel. */
  const readLink = (ref) => '<a class="read" href="#read=' + esc(refSlug(ref)) + '">' + esc(ref) + '</a>';

  function refList(refs) {
    const more = refs.length - ROW_REFS;
    return '<span class="ot-refs">' + refs.slice(0, ROW_REFS).map(readLink).join(' ') + (more > 0 ? ' <span class="ot-more">+' + more + ' more</span>' : '') + '</span>';
  }

  const itemLink = (id, label, cls) => '<a class="' + (cls || 'ot-open') + '" href="#ot&amp;item=' + esc(id) + '" data-ot-item="' + esc(id) + '">' + esc(label) + '</a>';
  const bookLink = (book, label) => '<a href="#ot&amp;book=' + esc(book.slug) + '" data-ot-book="' + esc(book.slug) + '">' + esc(label || book.name) + '</a>';
  const statusTag = (status) => '<span class="ot-status is-' + esc(status) + '">' + esc(M.STATUS_LABELS[status] || status) + '</span>';

  /** The line under an event's title that says when, and how that is known. */
  function whenLine(ot, e) {
    const w = M.whenOf(ot, e);
    const values = (list) => list.map((d) => '<strong>' + esc(d.value) + '</strong>').join(' <span class="ot-or">or</span> ');
    const parts = [];
    if (w.dated.length) parts.push('<span class="ot-when is-dated"><span class="ot-when-label">' + (w.competing ? 'Outside dates' : 'Outside date') + '</span> ' + values(w.dated) + '</span>');
    if (w.proposed.length) parts.push('<span class="ot-when is-proposed"><span class="ot-when-label">' + (w.proposed.length > 1 ? 'Proposed dates, debated' : 'Proposed date') + '</span> ' + values(w.proposed) + '</span>');
    if (w.near.length) parts.push('<span class="ot-when is-near"><span class="ot-when-label">Connected date</span> ' + w.near.map((d) => '<strong>' + esc(d.value) + '</strong> ' + esc(d.label)).join('; ') + '</span>');
    if (w.text) parts.push('<span class="ot-when is-text"><span class="ot-when-label">In the text</span> “' + esc(w.text.quote) + '” ' + readLink(w.text.ref) + '</span>');
    if (w.none) parts.push('<span class="ot-when is-none"><span class="ot-when-label">No date</span> ' + (w.near.length ? 'for the event itself' : 'in the text or the research') + '</span>');
    return parts.join('');
  }

  function eventRow(ot, e) {
    const lane = e.lane ? '<span class="ot-lane">' + esc(e.lane) + '</span>' : '';
    const evidence = e.claims.length ? '<span class="ot-count">' + plural(e.claims.length, 'finding') + '</span>' : '';
    return '<li class="ot-event is-' + esc(e.kind) + '"' + (e.lane ? ' data-lane="' + esc(e.lane) + '"' : '') + ' id="row-' + esc(e.id) + '"><h4>' + itemLink(e.id, e.title) + '</h4>' +
      '<p class="ot-meta">' + lane + refList(e.refs) + evidence + '</p>' + whenLine(ot, e) +
      (e.caution ? '<span class="ot-caution">' + esc(M.clipText(e.caution, 150)) + '</span>' : '') + '</li>';
  }

  function claimRow(ot, c) {
    const dates = c.dates.map((id) => ot.dates.get(id));
    const when = dates.length
      ? dates.map((d) => '<span class="ot-claim-date"><span>' + esc(M.KIND_LABELS[d.kind]) + '</span> ' + esc(d.value) + '</span>').join('')
      : '<span class="ot-claim-date is-none">No ancient date in the research</span>';
    return '<li class="ot-claim"><h4>' + itemLink(c.id, c.title) + '</h4><p class="ot-meta">' + statusTag(c.status) + refList(c.refs) + '</p><p class="ot-claim-dates">' + when + '</p></li>';
  }

  function lifeRun(ot, run, open) {
    return '<li class="ot-run"><details' + (open ? ' open' : '') + '><summary>' + plural(run.length, 'birth, lifetime or death', 'births, lifetimes and deaths') + '<span>' +
      esc(run[0].refs[0]) + ' onward</span></summary><ol class="ot-events">' + run.map((e) => eventRow(ot, e)).join('') + '</ol></details></li>';
  }

  function eventList(ot, events, open) {
    const twoLanes = events.filter((e) => e.lane).length > 3;
    return '<ol class="ot-events' + (twoLanes ? ' has-lanes' : '') + '">' + (twoLanes ? '<li class="ot-lane-heads" aria-hidden="true"><span>Israel</span><span>Judah</span></li>' : '') +
      (twoLanes ? events.map((e) => eventRow(ot, e)) : M.foldLives(events).map((x) => (x.run ? lifeRun(ot, x.run, open) : eventRow(ot, x.event)))).join('') + '</ol>';
  }

  function findings(ot, claims, open, label) {
    if (!claims.length) return '';
    return '<details class="ot-findings"' + (open ? ' open' : '') + '><summary>' + esc(label || 'Findings tied to these passages') + ' <span>' + claims.length + '</span></summary>' +
      '<p class="ot-note">Archaeology, texts and background connected with the passages. They stand by passage here; “By date” sets out the dates.</p>' +
      '<ul class="ot-claims">' + claims.map((c) => claimRow(ot, c)).join('') + '</ul></details>';
  }

  function emptyState(opts) {
    return '<div class="ot-empty"><p><strong>Nothing matches.</strong> ' + (opts.query ? 'No entry contains “' + esc(opts.query) + '”' + (opts.book ? ' in ' + esc(opts.book) : '') + '.' : 'There is nothing here for this choice.') +
      '</p>' + (opts.query ? '<button type="button" class="ot-clear">Clear the search</button>' : '') + '</div>';
  }

  function renderPeriodNav(ot, opts, current) {
    const groups = M.byPeriod(ot, opts);
    if (groups.length < 2) return '';
    return '<nav class="ot-periods" aria-label="Periods"><ol>' + groups.map((g) => '<li><a href="#ot&amp;period=' + esc(g.period.id) + '" data-ot-period="' + esc(g.period.id) + '"' +
      (g.period.id === current ? ' aria-current="location"' : '') + '>' + esc(g.period.title) + '</a></li>').join('') + '</ol></nav>';
  }

  /** Story order: periods, each with its events and the findings tied to its passages. */
  function renderOrder(ot, opts) {
    const groups = M.byPeriod(ot, opts);
    if (!groups.length) return emptyState(opts);
    const narrow = Boolean(opts.query || opts.book);
    return renderPeriodNav(ot, opts, opts.period) + groups.map((g) => {
      const books = ot.data.books.filter((b) => b.periods.includes(g.period.id));
      return '<section class="ot-period" id="period-' + esc(g.period.id) + '" aria-labelledby="ph-' + esc(g.period.id) + '"><header><p class="ot-eyebrow">' + esc(g.period.scripture) + '</p>' +
        '<h3 id="ph-' + esc(g.period.id) + '" tabindex="-1">' + esc(g.period.title) + '</h3><p class="ot-sum">' + esc(g.period.summary) + '</p>' +
        (opts.book ? '' : '<p class="ot-books-line"><span>Books</span> ' + books.map((b) => bookLink(b)).join(' ') + '</p>') + '</header>' +
        (g.events.length ? eventList(ot, g.events, narrow) : '<p class="ot-note">No events here' + (narrow ? ' for this choice' : '') + '; the findings below belong to these passages.</p>') +
        findings(ot, g.claims, narrow) + '</section>';
    }).join('');
  }

  function dateRow(ot, d, band) {
    const bar = band ? M.barIn(d, band) : null;
    const others = M.rivals(ot, d);
    const refs = ot.claims.get(d.claims[0]).refs;
    const extra = d.claims.slice(1).map((id) => itemLink(id, ot.claims.get(id).title, 'ot-also'));
    return '<li class="ot-date is-' + esc(d.kind) + (d.approx ? ' is-approx' : '') + '"><p class="ot-value">' + esc(d.value) + '</p>' +
      '<div class="ot-date-main"><h4>' + itemLink(d.claims[0], d.label) + '</h4><p class="ot-meta"><span class="ot-kind">' + esc(M.KIND_LABELS[d.kind]) + '</span>' + statusTag(d.status) + refList(refs) + '</p>' +
      (others.length ? '<p class="ot-rivals"><span>Other dates given</span> ' + others.map((o) => esc(o.value) + ' (' + esc(o.label) + ')').join('; ') + '</p>' : '') +
      (extra.length ? '<p class="ot-rivals"><span>Same date, also in</span> ' + extra.join(', ') + '</p>' : '') +
      (d.undatable ? '<p class="ot-rivals">' + esc(d.undatable) + '</p>' : '') + '</div>' +
      (bar ? '<div class="ot-track" aria-hidden="true"><span class="ot-bar' + (bar.open ? ' runs-on' : '') + '" style="left:' + bar.left.toFixed(2) + '%;width:' + bar.width.toFixed(2) + '%"></span></div>' : '') + '</li>';
  }

  /** Calendar order: only dates the research states, with ranges as bars. */
  function renderDates(ot, opts) {
    const { placed, unplaced } = M.filterDates(ot, opts);
    const kinds = ['event', 'reign', 'position', 'object'];
    const chips = '<div class="ot-kinds" role="group" aria-label="Kind of date"><button type="button" data-ot-kind="" aria-pressed="' + String(!opts.kind) + '">All dates</button>' +
      kinds.map((k) => '<button type="button" data-ot-kind="' + k + '" aria-pressed="' + String(opts.kind === k) + '"><i class="ot-swatch is-' + k + '" aria-hidden="true"></i>' + esc(M.KIND_LABELS[k]) + '</button>').join('') + '</div>';
    const lead = '<p class="ot-note">Every date here is one the research records, in the source’s own words. The date of an object is not the date of the event it is connected with, and none of these is the date a book was written. ' +
      'A bar shows the whole span of the words (“8th century BC” fills a century); a hatched bar is approximate.</p>';
    if (!placed.length && !unplaced.length) return lead + chips + emptyState(opts);
    const bands = M.byBand(placed);
    const jump = bands.length > 1 ? '<nav class="ot-periods" aria-label="Centuries"><ol>' + bands.map((g, i) => '<li><a href="#band-' + i + '" data-ot-jump="band-' + i + '">' + esc(g.band.label) + '</a></li>').join('') + '</ol></nav>' : '';
    return lead + chips + jump + bands.map((g, i) => '<section class="ot-band" id="band-' + i + '" aria-labelledby="bh-' + i + '"><h3 id="bh-' + i + '" tabindex="-1">' + esc(g.band.label) + '</h3><ol class="ot-dates">' +
      g.dates.map((d) => dateRow(ot, d, g.band)).join('') + '</ol></section>').join('') +
      (unplaced.length ? '<section class="ot-band"><h3>No years given</h3><ol class="ot-dates">' + unplaced.map((d) => dateRow(ot, d, null)).join('') + '</ol></section>' : '');
  }

  function openSection(id, title, note, rows, cls, open) {
    if (!rows.length) return '';
    return '<details class="ot-open-list" id="open-' + id + '"' + (open ? ' open' : '') + '><summary><h3>' + esc(title) + '</h3> <span>' + rows.length + '</span></summary><p class="ot-note">' + esc(note) + '</p><ul class="' + cls + '">' + rows.join('') + '</ul></details>';
  }

  /** Everything without a place in time, and everything that is not settled. */
  function renderOpen(ot, opts) {
    const L = M.openLists(ot, opts);
    const narrow = Boolean(opts.query || opts.book);
    const ev = (list) => list.map((e) => eventRow(ot, e));
    const cl = (list) => list.map((c) => claimRow(ot, c));
    const html = openSection('unplaced', 'Events not placed in time', 'The text gives these no date, so they are not set among the dated periods.', ev(L.unplaced), 'ot-events', true) +
      openSection('disputed', 'Disputed or unresolved findings', 'Credible sources disagree, or the question is open. Each keeps its competing views.', cl(L.disputed), 'ot-claims', true) +
      openSection('approximate', 'Approximate findings', 'Supported, but only as probable or in part.', cl(L.approximate), 'ot-claims', narrow) +
      openSection('cautions', 'Events with a caution', 'Something in the source data or the passages needs care.', ev(L.cautions), 'ot-events', narrow) +
      openSection('nodate', 'Events in order but with no date', 'The story gives these a place, but neither the text nor the research gives a date or a count of years.', ev(L.noDate), 'ot-events', narrow) +
      openSection('undated', 'Findings with no ancient date', 'Customs, words, places and texts for which the research states no date.', cl(L.undatedClaims), 'ot-claims', narrow) +
      openSection('dateless', 'Dates without years', 'The source names a period and gives no years.', L.dateless.map((d) => dateRow(ot, d, null)), 'ot-dates', narrow);
    return html || emptyState(opts);
  }

  /** All 39 books, in Bible order. */
  function renderBooks(ot, hues) {
    const groups = ot.data.books.reduce((m, b) => m.set(b.group, (m.get(b.group) || []).concat(b)), new Map());
    return Array.from(groups.entries()).map(([group, books]) => '<section class="ot-shelf"><h3>' + esc(group) + '</h3><ul>' + books.map((b) => {
      const n = M.bookCounts(ot, b);
      return '<li style="--bh:' + (hues[b.name] || 0) + '"><a href="#ot&amp;book=' + esc(b.slug) + '" data-ot-book="' + esc(b.slug) + '"><strong>' + esc(b.name) + '</strong><span>' + plural(b.chapters, 'chapter') + '</span><span>' +
        (n.events ? plural(n.events, 'event') : 'No events') + ' · ' + plural(n.claims, 'finding') + '</span></a></li>';
    }).join('') + '</ul></section>').join('');
  }

  function namedList(title, total, list, table) {
    if (!list.length) return '';
    return '<section><h4>' + title + ' <span>' + (total > list.length ? list.length + ' of ' + total + ', most often named' : total) + '</span></h4><ul class="ot-named">' + list.map((x) => {
      const t = table[x.id];
      const name = t.app ? '<a class="term" href="#entry=' + esc(t.app) + '">' + esc(t.name) + '</a>' : '<strong>' + esc(t.name) + '</strong>';
      return '<li>' + name + (t.status ? ' ' + statusTag(t.status) : '') + ' <span class="ot-refs">' + x.refs.slice(0, 2).map(readLink).join(' ') + '</span></li>';
    }).join('') + '</ul></section>';
  }

  /** The top of a book's page: its own time notice, what the research holds, and its passages. Its entries follow below. */
  function renderBookHead(ot, book, moments) {
    const n = M.bookCounts(ot, book);
    const own = (moments || []).filter((m) => m.book === book.name);
    const periods = book.periods.map((id) => ot.periods.get(id));
    const routes = book.routes.map((id) => ot.routes.get(id));
    return '<header class="ot-book"><p class="ot-eyebrow">' + esc(book.group) + ' · ' + plural(book.chapters, 'chapter') + '</p><h3 id="ot-book-title" tabindex="-1">' + esc(book.name) + '</h3>' +
      '<p class="ot-sum">' + esc(book.summary) + '</p>' +
      '<dl class="ot-facts"><div><dt>When it is set</dt><dd>' + book.setting.map((s) => '<q>' + esc(M.clipText(s.text, 220)) + '</q> ' + readLink(s.ref)).join('<br>') + (book.settingNote ? '<br><span>' + esc(book.settingNote) + '</span>' : '') + '</dd></div>' +
      '<div><dt>When it was written</dt><dd>The research gives no date for the writing of any book. Dates on this timeline belong to events, reigns and objects.</dd></div>' +
      '<div><dt>Where it stands</dt><dd>' + periods.map((p) => '<a href="#ot&amp;period=' + esc(p.id) + '" data-ot-period="' + esc(p.id) + '" data-ot-all="1">' + esc(p.title) + '</a>').join(', ') + '</dd></div>' +
      '<div><dt>In the research</dt><dd>' + plural(n.events, 'event') + ', ' + plural(n.claims, 'finding') + '. ' + book.chaptersReviewed + ' of ' + plural(book.chapters, 'chapter') + ' reviewed' +
      (book.chaptersScreened ? ', ' + book.chaptersScreened + ' screened for historical findings' : '') + '.</dd></div></dl>' +
      (n.events ? '' : '<p class="ot-empty-note"><strong>No separate events.</strong> The research records no event of its own for ' + esc(book.name) + ', so nothing is placed on a date. Its people, places and passages' + (n.claims ? ' and the findings tied to them' : '') + ' are below.</p>') +
      '<div class="ot-context">' + namedList('People', book.peopleTotal, book.people, ot.data.people) + namedList('Places', book.placesTotal, book.places, ot.data.places) + '</div><p class="ot-note">People and places as the source dataset tags them, checked against the verses. A name such as Israel, Judah or Edom can stand for the people as well as the person.</p>' +
      (routes.length ? '<section class="ot-routes"><h4>Journeys</h4>' + routes.map((r) => '<details><summary>' + esc(r.title) + ' <span>' + plural(r.stops.length, 'stop') + '</span></summary>' + (r.note ? '<p class="ot-note">' + esc(r.note) + '</p>' : '') +
        '<ol>' + r.stops.map((s) => '<li>' + esc(s.name) + ' ' + statusTag(s.status) + ' <span class="ot-refs">' + readLink(s.ref) + '</span></li>').join('') + '</ol></details>').join('') + '</section>' : '') +
      (own.length ? '<details class="ot-moments"><summary>Moments on the main timeline <span>' + own.length + '</span></summary><ul>' + own.map((m) => '<li><a href="#moment=' + esc(m.id) + '" class="appears">' + esc(m.title) + '</a> <span>' + esc(m.ref) + '</span></li>').join('') + '</ul></details>' : '') +
      '<details class="ot-chapters"><summary>Read ' + esc(book.name) + ' <span>' + plural(book.chapters, 'chapter') + '</span></summary><p>' +
      Array.from({ length: book.chapters }, (_, i) => '<a class="read" href="#read=' + esc(refSlug(book.name + ' ' + (i + 1))) + '" aria-label="' + esc(book.name + ' ' + (i + 1)) + '">' + (i + 1) + '</a>').join(' ') + '</p></details></header>';
  }

  const TABS = [['', 'In order'], ['date', 'By date'], ['open', 'Undated and disputed'], ['books', 'Books']];

  /** The part that stays while views change: title, views, search and book choice. */
  function renderShell(ot, opts) {
    return '<nav class="people-nav"><button type="button" class="back-to-line">← Main timeline</button></nav>' +
      '<header class="ot-head"><h2 id="ot-title" tabindex="-1">Old Testament Reference</h2>' +
      '<p class="ot-secondary">A reference by date, evidence and book. The story itself, with its flags and pictures, is on <a href="#">the main timeline</a>.</p>' +
      '<p class="people-lede">All 39 books in the order the Bible tells the story. Years appear only where a source gives them; everything else keeps the text’s own words about time.</p></header>' +
      '<nav class="ot-tabs" aria-label="Timeline views">' + TABS.map(([id, label]) => '<a href="#ot' + (id ? '&amp;view=' + id : '') + '" data-ot-view="' + id + '"' + (id === (opts.view || '') ? ' aria-current="page"' : '') + '>' + label + '</a>').join('') + '</nav>' +
      '<div class="ot-controls"><label for="ot-search">Find</label><input id="ot-search" type="search" autocomplete="off" placeholder="King, place, object, verse…" value="' + esc(opts.query || '') + '">' +
      '<label for="ot-book">Book</label><select id="ot-book"><option value="">All books</option>' + ot.data.books.map((b) => '<option value="' + esc(b.slug) + '"' + (b.slug === opts.bookSlug ? ' selected' : '') + '>' + esc(b.name) + '</option>').join('') + '</select></div>' +
      '<p id="ot-status" class="sr-only" role="status" aria-live="polite"></p><div class="ot-body"></div>' + credits(ot);
  }

  function credits() {
    return '<footer class="ot-credits"><p>Events, people and passages: Theographic Bible Metadata (CC BY-SA 4.0), checked against the World English Bible. Places: OpenBible Bible Geocoding Data (CC BY 4.0) and Pleiades (CC BY 3.0). ' +
      'The traditional years in the source dataset are left out on purpose.</p></footer>';
  }

  const renderLoading = () => '<div class="ot-state" role="status"><p><strong>Loading the Old Testament Reference…</strong></p></div>';
  const renderError = () => '<div class="ot-state is-error" role="alert"><h2 id="ot-title" tabindex="-1">The timeline didn’t load</h2><p>Its data file could not be read. Check your connection, then try again.</p><button type="button" class="ot-retry">Try again</button></div>';

  function countLabel(ot, opts) {
    if (opts.view === 'books') return '39 books';
    if (opts.view === 'date') { const d = M.filterDates(ot, opts); return plural(d.placed.length + d.unplaced.length, 'date'); }
    return plural(M.filterEvents(ot, opts).length, 'event') + ', ' + plural(M.filterClaims(ot, opts).length, 'finding');
  }

  const api = { readLink, refList, itemLink, bookLink, statusTag, whenLine, eventRow, claimRow, dateRow, renderOrder, renderDates, renderOpen, renderBooks, renderBookHead, renderShell, renderLoading, renderError, countLabel, plural };
  if (isNode) module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { otRender: api });
})();
