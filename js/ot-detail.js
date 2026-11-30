(function () {
  // One entry of the Old Testament Timeline in the side panel: an event or a finding, with its passages, people, places,
  // dates, competing views and sources. Pure.
  const isNode = typeof module !== 'undefined';
  const util = isNode ? require('./util.js') : window.BT;
  const M = isNode ? require('./ot-model.js') : window.BT.ot;
  const V = isNode ? require('./ot-render.js') : window.BT.otRender;
  const { escapeHtml: esc, esvAnchor } = util;

  const PLEIADES = 'https://pleiades.stoa.org/places/';
  const CONFIDENCE = { high: 'high', medium: 'medium', low: 'low', disputed: 'disputed', unknown: 'unknown' };
  const VERDICTS = { supported: 'supported', 'partly-supported': 'partly supported', 'date-differs': 'date differs', 'text-only': 'restates the text', 'cut-back': 'not supported' };

  const section = (title, body) => (body ? '<section><h3>' + esc(title) + '</h3>' + body + '</section>' : '');
  const para = (text) => (text ? '<p>' + esc(text) + '</p>' : '');
  const list = (items, cls) => (items.length ? '<ul class="' + cls + '">' + items.join('') + '</ul>' : '');

  const passages = (refs) => list(refs.map((r) => '<li>' + esvAnchor(r) + '</li>'), 'xrefs');

  function peopleList(ot, ids) {
    return list(ids.map((id) => {
      const p = ot.data.people[id];
      const name = p.app ? '<a class="term" href="#entry=' + esc(p.app) + '">' + esc(p.name) + '</a>' : esc(p.name);
      return '<li>' + name + ' <span class="ot-refs">' + p.refs.slice(0, 2).map(V.readLink).join(' ') + (p.total > 2 ? ' <span class="ot-more">' + p.total + ' verses in all</span>' : '') + '</span></li>';
    }), 'ot-named');
  }

  function placeList(ot, ids, unlocated) {
    const rows = ids.map((id) => {
      const p = ot.data.places[id];
      const where = p.site ? esc(p.site) + (p.uncertaintyKm ? ' (within about ' + esc(p.uncertaintyKm) + ' km)' : '') : 'no located identification';
      const rivals = p.others && p.others.length ? '. Also proposed: ' + p.others.map(esc).join('; ') : '';
      const map = p.pleiades ? ' <a class="esv" href="' + PLEIADES + esc(p.pleiades) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name) + ' on the Pleiades map (opens a new tab)">Map ↗</a>' : '';
      return '<li><strong>' + esc(p.name) + '</strong> ' + V.statusTag(p.status) + '<br><span class="ot-where">' + where + rivals + map + '</span></li>';
    });
    const extra = (unlocated || []).map((name) => '<li><strong>' + esc(name) + '</strong> ' + V.statusTag('unknown') + '<br><span class="ot-where">no record in the gazetteer</span></li>');
    return list(rows.concat(extra), 'ot-named');
  }

  function dateItems(ot, ids, lead) {
    return ids.map((id) => {
      const d = ot.dates.get(id);
      const others = M.rivals(ot, d);
      return '<li class="ot-detail-date is-' + esc(d.kind) + '"><strong>' + esc(d.value) + '</strong> <span class="ot-kind">' + esc(M.KIND_LABELS[d.kind]) + '</span>' + (d.approx ? ' <span class="ot-approx">approximate</span>' : '') +
        '<br>' + esc(d.label) + (lead === 'event' ? ' · ' + V.itemLink(d.claims[0], ot.claims.get(d.claims[0]).title, 'ot-also') : '') +
        (others.length ? '<br><span class="ot-where">Other dates given: ' + others.map((o) => esc(o.value) + ' (' + esc(o.label) + ')').join('; ') + '</span>' : '') +
        (d.undatable ? '<br><span class="ot-where">' + esc(d.undatable) + '</span>' : '') + '</li>';
    });
  }

  function sourceItem(ot, id, supports) {
    const s = ot.data.sources[id];
    const meta = [s.author, s.institution, s.publication, s.locator].filter((x) => typeof x === 'string' && x).map(esc).join(' · ');
    return '<li id="source-' + esc(id) + '"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + ' ↗</a>' + (meta ? '<br><span class="ot-where">' + meta + '</span>' : '') +
      (supports ? '<br><span class="ot-where">Used for: ' + esc(supports) + '</span>' : '') + (s.inspected ? '<br><span class="ot-where">Read: ' + esc(s.inspected) + '</span>' : '') +
      '<br><span class="ot-where">Opened ' + esc(s.accessed) + ' · <code>' + esc(id) + '</code></span></li>';
  }

  const bookLine = (ot, books) => '<p class="ot-books-line"><span>' + (books.length > 1 ? 'Books' : 'Book') + '</span> ' + books.map((b) => V.bookLink(ot.bookByName.get(b))).join(' ') + '</p>';

  function claimItems(ot, ids) {
    return list(ids.map((id) => {
      const c = ot.claims.get(id);
      return '<li>' + V.itemLink(id, c.title) + ' ' + V.statusTag(c.status) + ' <span class="ot-refs">' + c.refs.slice(0, 2).map(V.readLink).join(' ') + '</span></li>';
    }), 'ot-named');
  }

  const lineMoments = () => (isNode ? require('../data/moments.js').moments : window.BT.moments) || [];
  const { parsePassageId } = isNode ? require('./passages.js') : window.BT;
  const spanOf = (ref) => parsePassageId(util.refSlug(ref));
  const notAfter = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] <= b[1]);

  const MAX_FLAGS = 8; // flags listed for one event

  /** The flags of the main timeline that tell an event: those that name it (`eventIds`), and those without such a list whose passage shares verses with it. */
  function momentsForEvent(moments, e) {
    const wants = e.refs.map(spanOf).filter(Boolean);
    const shares = (m) => {
      const have = spanOf(m.ref);
      return Boolean(have) && wants.some((w) => have.slug === w.slug && notAfter(have.from, w.to) && notAfter(w.from, have.to));
    };
    return moments.filter((m) => (m.eventIds ? m.eventIds.includes(e.id) : shares(m))).sort((a, b) => a.order - b.order).slice(0, MAX_FLAGS);
  }

  const lineLinks = (moments) => section('On the main timeline', list(moments.map((m) =>
    '<li><a class="appears" href="#moment=' + esc(m.id) + '">' + esc(m.title) + '</a> <span class="ot-where">' + esc(m.ref) + '</span></li>'), 'ot-named ot-online'));

  function renderEvent(ot, e) {
    const period = ot.periods.get(e.period);
    const w = M.whenOf(ot, e);
    return '<article class="entry ot-entry"><p class="eyebrow">Event · ' + esc(period.title) + (e.lane ? ' · ' + esc(e.lane) : '') + '</p><h2 id="entry-title">' + esc(e.title) + '</h2>' + bookLine(ot, e.books) +
      (e.caution ? '<p class="ot-caution">' + esc(e.caution) + '</p>' : '') + lineLinks(momentsForEvent(lineMoments(), e)) +
      section('When', (w.text ? '<p>In the text: “' + esc(e.time.text) + '” ' + V.readLink(e.time.ref) + '</p>' : '') + list(dateItems(ot, e.dates, 'event'), 'ot-detail-dates') +
        (w.none ? '<p>Neither the text nor the research gives this event a date' + (e.links.length ? ' of its own' : '') + '. Its place follows the order of the story.</p>' : '')) +
      section('Dates connected with it', e.links.length ? '<p class="ot-note">These date other things: a record, a reign, an object or a proposal. They are not the date of the event itself.</p>' + list(dateItems(ot, e.links, 'event'), 'ot-detail-dates') : '') +
      section('Passages', passages(e.refs)) + section('People', peopleList(ot, e.people)) + section('Places', placeList(ot, e.places, e.unlocated)) +
      section('Findings', e.claims.length ? '<p class="ot-note">Findings that share a passage with this event or concern the same happening.</p>' + claimItems(ot, e.claims) : '') +
      section('How this is known', '<p>The event is told in the passages above, which were checked in the World English Bible. ' + (e.claims.length ? 'Outside findings are listed separately.' : 'The research links no outside finding to it.') + '</p><ul class="ot-sources">' + e.sources.map((s) => sourceItem(ot, s)).join('') + '</ul><p class="ot-where">Research id <code>' + esc(e.id) + '</code></p>') + '</article>';
  }

  function appItems(items) {
    return list(items.map((i) => '<li><strong>' + esc(i.title || 'Context note') + '</strong> <span class="ot-kind">' + esc(VERDICTS[i.verdict] || i.verdict) + '</span>' + (i.note ? '<br><span class="ot-where">' + esc(i.note) + '</span>' : '') +
      (i.moments.length ? '<br>' + i.moments.map((m) => '<a class="appears" href="#moment=' + esc(m) + '">Open on the main timeline</a>').join(' ') : '') + '</li>'), 'ot-named');
  }

  function renderClaim(ot, c) {
    return '<article class="entry ot-entry"><p class="eyebrow">Finding · ' + esc(c.category) + '</p><h2 id="entry-title">' + esc(c.title) + '</h2>' +
      '<p class="ot-meta">' + V.statusTag(c.status) + '<span class="ot-kind">Confidence: ' + esc(CONFIDENCE[c.confidence] || c.confidence || 'not rated') + '</span></p>' + bookLine(ot, c.books) +
      (c.statusNote ? '<p class="ot-caution">' + esc(c.statusNote) + '</p>' : '') +
      section('What the passage says', para(c.biblical)) + section('What the evidence shows', para(c.external)) + section('What is inferred', para(c.inference)) +
      section('Competing views', c.competing && c.competing.length ? '<ul class="ot-competing">' + c.competing.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
      section('Dates', c.dates.length ? '<p class="ot-note">Dates of events, reigns and objects. None is the date a biblical book was written.</p>' + list(dateItems(ot, c.dates, 'claim'), 'ot-detail-dates') : '<p>' + esc(c.undated || 'The research states no ancient date for this.') + '</p>') +
      section('Passages', passages(c.refs)) + section('People', peopleList(ot, c.people)) + section('Places', placeList(ot, c.places)) +
      section('Events it is connected with', list(c.events.map((id) => { const e = ot.events.get(id); return '<li>' + V.itemLink(id, e.title) + ' <span class="ot-refs">' + e.refs.slice(0, 2).map(V.readLink).join(' ') + '</span></li>'; }), 'ot-named')) +
      section('Still open', c.open || c.trail ? (c.open ? para(c.open) : '') + (c.trail ? '<p class="ot-where">' + esc(c.trail) + '</p>' : '') : '') +
      section('Sources', '<ul class="ot-sources">' + c.sources.map((s) => sourceItem(ot, s.id, s.supports)).join('') + '</ul>' + (c.independence ? '<p class="ot-where">' + esc(c.independence) + '</p>' : '')) +
      section('In this site', appItems(c.appItems)) + '<p class="ot-where">Research id <code>' + esc(c.id) + '</code></p></article>';
  }

  const renderMissing = () => '<article class="entry"><h2 id="entry-title">We couldn’t find that entry</h2><p>That link doesn’t match anything on the Old Testament Timeline. Close this panel and try the search.</p></article>';

  /** The panel for an id: an event, a finding, or a not-found message. */
  function renderItem(ot, id) {
    if (ot.events.has(id)) return renderEvent(ot, ot.events.get(id));
    if (ot.claims.has(id)) return renderClaim(ot, ot.claims.get(id));
    return renderMissing();
  }

  const api = { renderItem, renderEvent, renderClaim, renderMissing, momentsForEvent };
  if (isNode) module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { otDetail: api });
})();
