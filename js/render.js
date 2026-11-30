(function () {
  const util = typeof module !== 'undefined' ? require('./util.js') : window.BT;
  const { escapeHtml: esc, esvUrl, refSlug, esvAnchor } = util;
  const { renderKeyFigures } = typeof module !== 'undefined' ? require('./people.js') : window.BT;
  const { icons } = typeof module !== 'undefined' ? require('./icons.js') : window.BT;
  const { historyIcon } = typeof module !== 'undefined' ? require('./history-icons.js') : window.BT;
  const { renderPaneArt } = typeof module !== 'undefined' ? require('./pane.js') : window.BT;

  const MIN_TERM_LENGTH = 4;
  const MIN_FIGURE_TERM_LENGTH = 2; // a key figure's name is linked even when short ("God", "Eve")
  const LENSES = [
    { id: 'understand', label: 'Understand' },
    { id: 'connect', label: 'Connect' },
    { id: 'context', label: 'Context' }
  ];
  const KIND_LABELS = { ane: 'Ancient Near East', world: 'World history' };

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /** The text an entry is matched by: its name without a trailing "(…)" or quote marks. */
  function matchTerm(entry) {
    const base = String(entry.name).replace(/\s*\([^)]*\)\s*$/, '').replace(/[“”"‘’]/g, '').trim();
    return base.length >= (entry.exact ? MIN_FIGURE_TERM_LENGTH : MIN_TERM_LENGTH) ? base : null;
  }

  /**
   * Escape `text` and wrap the first whole-word occurrence of each entry's match term in a link to that entry. Wiki
   * entries match case-insensitively (and need four letters); an entry marked `exact` (a key figure) matches
   * case-sensitively, so "God" is linked but "god" is not. Text is escaped exactly once.
   */
  function linkifyTerms(text, entries) {
    const src = String(text == null ? '' : text);
    if (!src) return '';
    const found = [];
    for (const entry of entries) {
      const term = matchTerm(entry);
      if (!term) continue;
      // No lookbehind (Safari before 16.4 cannot parse it): capture the character before the term and skip past it.
      const re = new RegExp('(^|[^\\p{L}\\p{N}])(' + escapeRegExp(term) + ')(?![\\p{L}\\p{N}])', entry.exact ? 'u' : 'iu');
      const m = re.exec(src);
      if (m) {
        const start = m.index + m[1].length;
        found.push({ start, end: start + m[2].length, id: entry.id, len: term.length });
      }
    }
    found.sort((a, b) => a.start - b.start || b.len - a.len);
    let out = '';
    let pos = 0;
    for (const f of found) {
      if (f.start < pos) continue; // overlaps a link already placed
      out += esc(src.slice(pos, f.start));
      out += '<a href="#entry=' + esc(f.id) + '" class="term">' + esc(src.slice(f.start, f.end)) + '</a>';
      pos = f.end;
    }
    return out + esc(src.slice(pos));
  }

  /** The picture of the moment a passage belongs to, captioned with a link to it. '' when the pane was given no moment or art. */
  function sceneFor(ctx) {
    const c = ctx || {};
    return c.moment ? renderPaneArt(c.art, { caption: 'Scene from “' + c.moment.title + '”', href: '#moment=' + c.moment.id }) : '';
  }

  /** The reader panel: one passage of the World English Bible, or a not-found message when the id is unknown. */
  function renderPassage(p, ctx) {
    if (!p) {
      return '<article class="entry reader"><h2 id="entry-title">We couldn’t find that passage</h2>' +
        '<p>That link doesn’t match a passage on this timeline. Close this panel and try again.</p></article>';
    }
    // A passage that runs into a new chapter marks it ("2:1"); within a chapter the number alone is enough.
    const verses = p.verses.map((v, i) => {
      const label = i > 0 && v.c !== p.verses[i - 1].c ? v.c + ':' + v.v : v.v;
      return '<p class="verse"><sup class="vnum">' + esc(label) + '</sup>' + esc(v.t) + '</p>';
    }).join('');
    return '<article class="entry reader" data-read="' + esc(refSlug(p.ref)) + '"><p class="eyebrow">World English Bible</p>' +
      '<h2 id="entry-title">' + esc(p.ref) + '</h2>' + sceneFor(ctx) + '<div class="passage">' + verses + '</div>' +
      '<p class="reader-foot"><a class="esv" href="' + esc(esvUrl(p.ref)) + '" target="_blank" rel="noopener">Read this passage in the ESV ↗</a></p></article>';
  }

  function renderKeywords(keywords, entryIds) {
    if (!keywords.length) return '';
    const items = keywords.map((k) => {
      const label = k.entryId && entryIds.has(k.entryId)
        ? '<a class="term" href="#entry=' + esc(k.entryId) + '">' + esc(k.term) + '</a>'
        : '<dfn>' + esc(k.term) + '</dfn>';
      return '<li>' + label + ' — ' + esc(k.meaning) + '</li>';
    });
    return '<h4>Key words</h4><ul class="keywords">' + items.join('') + '</ul>';
  }

  function renderViews(views) {
    if (!views.length) return '';
    const items = views.map((v) => '<article class="view"><h5>' + esc(v.name) + '</h5><p>' + esc(v.summary) + '</p></article>');
    return '<h4>How it is read</h4><p class="note">Interpreters differ here. Each view below is stated as a view, not as the Bible’s own claim.</p>' + items.join('');
  }

  function renderConnect(connect) {
    // Reference on the left, the sentence about it on the right (stacked on narrow screens); see .connect-list in css/wiki.css.
    const items = connect.map((c) => '<li><span class="connect-ref">' + esvAnchor(c.ref) + '</span><span class="connect-why">' + esc(c.why) + '</span></li>');
    return '<h4>Where else the Bible speaks of this</h4><ul class="connect-list">' + items.join('') + '</ul>';
  }

  function renderContext(context, events) {
    const items = context.map((c) => {
      const date = c.dateLabel ? ' <span class="approx">(' + esc(c.dateLabel) + ')</span>' : '';
      return '<li class="ctx ctx-' + esc(c.kind) + '"><span class="tag">Outside the text · ' + esc(KIND_LABELS[c.kind] || c.kind) +
        ' · confidence: ' + esc(c.confidence) + '</span> ' + esc(c.text) + date + '</li>';
    });
    // Dated world events live here, in the Context lens (there is no side lane).
    const inLens = events.map((w) =>
      '<li class="ctx ctx-world world-in-lens"><span class="tag">Outside the text · World history · confidence: ' + esc(w.confidence) +
      '</span> ' + esc(w.text) + ' <span class="approx">(' + esc(w.dateLabel) + ')</span></li>');
    return '<h4>The world around it</h4><ul class="context">' + items.join('') + inLens.join('') + '</ul>';
  }

  const HISTORY_LENS = { id: 'history', label: 'History' };
  const CONFIDENCE_PIPS = { high: 3, medium: 2, low: 1 };
  const HISTORY_KIND_LABELS = { political: 'Politics and power', 'religious-practice': 'Religious practice', social: 'Daily life and society', geographic: 'Land and geography' };

  /** The History lens: the world the first readers lived in, each item tagged with its kind and how sure we are. */
  function renderHistory(items) {
    return '<h4>The world they lived in</h4>' + renderHistoryItems(items);
  }

  /** Just the list of History items (a person's Background section supplies its own heading). */
  function renderHistoryItems(items) {
    const lis = items.map((h) => {
      const date = h.dateLabel ? ' <span class="approx">(' + esc(h.dateLabel) + ')</span>' : '';
      const refs = (h.refs || []).length ? ' <span class="hist-refs">' + h.refs.map((r) => esvAnchor(r)).join(' · ') + '</span>' : '';
      // The tag reads "Outside the text · Kind · confidence: x"; the pieces are spans so the kind can stand out, and the
      // three pips repeat the confidence at a glance (decorative: the words carry it). See css/people.css.
      const pips = '<span class="conf" aria-hidden="true">' + [1, 2, 3].map((n) => '<i' + (n <= (CONFIDENCE_PIPS[h.confidence] || 0) ? ' class="on"' : '') + '></i>').join('') + '</span>';
      return '<li class="hist hist-' + esc(h.kind) + '"><span class="hist-badge">' + historyIcon(h.kind) + '</span><div class="hist-body">' +
        '<span class="tag"><span class="tag-out">Outside the text · </span><span class="tag-kind">' +
        esc(HISTORY_KIND_LABELS[h.kind] || h.kind) + '</span><span class="tag-conf"> · confidence: ' + esc(h.confidence) + '</span>' + pips + '</span>' +
        '<strong class="hist-title">' + esc(h.title) + '</strong> <span class="hist-text">' + esc(h.text) + date + '</span>' + refs + '</div></li>';
    });
    return '<ul class="history">' + lis.join('') + '</ul>';
  }

  function renderApprox(approx) {
    if (!approx) return '';
    return '<p class="approx"><span class="label">' + esc(approx.label) + '</span> <span class="note">' + esc(approx.note || '') + '</span></p>';
  }

  const BACK_BUTTON = '<button type="button" class="back-to-line">← Timeline</button>';

  const PART_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const partLabel = (n) => (PART_WORDS[n] ? 'Part ' + PART_WORDS[n] : 'Part ' + n);
  const moreMoments = (n) => '+' + n + ' more moment' + (n === 1 ? '' : 's');

  /** The opener at the top of an era: a part label, the title, a one-paragraph summary and a roadmap of its landmarks. */
  function renderEraHead(era, moments) {
    const label = era.number && era.chapters ? partLabel(era.number) + ' · ' + era.chapters : era.number ? partLabel(era.number) : era.chapters || '';
    const landmarks = moments.filter((m) => m.landmark);
    const more = moments.length - landmarks.length;
    const items = landmarks.map((m) => '<li class="road-lm">' + icons.seal + '<span>' + esc(m.title) + '</span></li>');
    if (more > 0 && landmarks.length) items.push('<li class="road-more">' + icons.marker + '<span>' + moreMoments(more) + '</span></li>');
    return '<header class="era-head">' + (label ? '<p class="era-part">' + esc(label) + '</p>' : '') +
      '<h2 class="era-title">' + esc(era.title) + '</h2>' +
      (era.summary ? '<p class="era-summary">' + esc(era.summary) + '</p>' : '') +
      (items.length ? '<ul class="era-road" aria-label="Landmarks in this part">' + items.join('') + '</ul>' : '') + '</header>';
  }

  const REALMS = { Israel: 'Israel · north', Judah: 'Judah · south' };
  /** In the divided kingdom, which of the two a moment belongs to: a small mark under its flag ('' elsewhere). */
  const renderRealm = (m) => (REALMS[m.realm] ? '<span class="realm realm-' + esc(m.realm.toLowerCase()) + '">' + esc(REALMS[m.realm]) + '</span>' : '');

  /** A landmark is a wide card that spans the line: the picture on one half; flag, title, quote and blurb on the other. */
  function renderLandmarkInner(m, pop) {
    const art = pop.art.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
    return '<span class="lm-art">' + art + '</span><span class="lm-body">' +
      '<span class="lm-top"><span class="callout-ref">' + esc(m.ref) + '</span><span class="lm-tag">' + icons.seal + 'Landmark</span>' + renderRealm(m) + '</span>' +
      '<span class="callout-title">' + esc(m.title) + '</span>' +
      (m.quote ? '<span class="callout-quote">' + icons.quote + '<span class="lm-quote-text">' + esc(m.quote) + '</span></span>' : '') +
      (pop.blurb ? '<span class="lm-blurb">' + esc(pop.blurb) + '</span>' : '') + '</span>';
  }

  function renderStopInner(m, pop) {
    if (m.landmark && pop && pop.art) return renderLandmarkInner(m, pop);
    return '<span class="callout-ref">' + esc(m.ref) + '</span>' + renderRealm(m) + '<span class="callout-title">' + esc(m.title) + '</span>' +
      (m.quote ? '<span class="callout-quote">“' + esc(m.quote) + '”</span>' : '');
  }

  /** The timeline line: eras (each with an opener), then a stop (dot + callout button) per moment, alternating sides.
   *  `popouts` (optional) supplies the art and blurb that landmark cards show. */
  function renderLine(groups, seen, currentId, popouts) {
    const popById = new Map((popouts || []).map((p) => [p.momentId, p]));
    let n = 0;
    const eras = groups.map((g) => {
      const stops = g.moments.map((m) => {
        const side = n++ % 2 === 0 ? 'left' : 'right';
        const isSeen = seen.includes(m.id);
        const current = m.id === currentId ? ' aria-current="true"' : '';
        const pop = popById.get(m.id);
        const isLandmark = !!(m.landmark && pop && pop.art);
        return '<li class="stop' + (isLandmark ? ' is-landmark' : '') + (isSeen ? ' is-seen' : '') + '" data-side="' + side + '"><span class="dot" aria-hidden="true"></span>' +
          '<button type="button" class="callout" data-moment="' + esc(m.id) + '"' + current + '>' + renderStopInner(m, pop) + '</button></li>';
      });
      // An era takes the colour of the book its first moment belongs to; the page re-tints as it scrolls past.
      const book = g.moments[0].book ? ' data-book="' + esc(g.moments[0].book) + '"' : '';
      return '<li class="era"' + book + '>' + renderEraHead(g.era, g.moments) + '<ol class="stops">' + stops.join('') + '</ol></li>';
    });
    return '<ol class="line">' + eras.join('') + '</ol>';
  }

  function stepButton(dir, target) {
    if (!target) return '';
    return '<button type="button" class="step" data-dir="' + dir + '" data-moment="' + esc(target.id) + '">' +
      (dir === 'prev' ? '← ' : '') + esc(target.title) + (dir === 'next' ? ' →' : '') + '</button>';
  }

  const EVIDENCE_LENS = { id: 'evidence', label: 'Evidence' };
  const EVIDENCE_PARTS = [['argument', 'Argument'], ['evidence', 'Evidence'], ['caveat', 'Caveat'], ['matters', 'Why it matters']];

  /** The Evidence lens: per item the argument, the evidence, the strongest caveat and why it matters, then links onward. */
  function renderEvidence(items, titles) {
    const lis = items.map((item) => {
      const parts = EVIDENCE_PARTS.map(([key, label]) =>
        '<dt class="evi-' + key + '">' + label + '</dt><dd>' + esc(item[key]) + '</dd>').join('');
      const links = (item.connectsTo || []).map((id) =>
        '<button type="button" class="evi-link" data-moment="' + esc(id) + '">' + esc((titles && titles[id]) || id) + '</button>').join(' ');
      return '<li class="evi"><h4 class="evi-title">' + esc(item.title) + '</h4>' +
        '<span class="tag">confidence: ' + esc(item.confidence) + '</span><dl class="evi-body">' + parts + '</dl>' +
        (links ? '<p class="evi-links"><span>Connects to:</span> ' + links + '</p>' : '') + '</li>';
    });
    return '<ul class="evidence">' + lis.join('') + '</ul>';
  }

  const { summaryParagraphs } = util; // (lives in util.js so people.js can use it too)

  /** The card's way into the secondary reference (#ot): the first research entry the moment covers, else its book's page. */
  function referenceLink(m) {
    if (!m.book) return '';
    const target = (m.eventIds || [])[0] ? 'item=' + m.eventIds[0] : 'book=' + refSlug(m.book);
    return '<p class="ref-view"><a href="#ot&amp;' + esc(target) + '">Dates and sources in the Old Testament Reference</a></p>';
  }

  /** The other passages that tell the same events (Kings beside Chronicles, Isaiah or Jeremiah), each a way into the reader. */
  const renderParallels = (m) => ((m.alsoRefs || []).length ? '<p class="also-told"><span class="label">Also told in</span> ' + m.alsoRefs.map((r) => esvAnchor(r)).join(' · ') + '</p>' : '');

  /** One event's card: heading, quote, dates, summary, the lenses (Evidence only when there are items), and Prev / Next controls. */
  function renderDetail(m, entries, worldEvents, nav, evidenceItems, titles, people, history) {
    const hasEvidence = Array.isArray(evidenceItems) && evidenceItems.length > 0;
    const historyItems = (m.historyIds || []).map((hid) => (history || []).find((h) => h.id === hid)).filter(Boolean);
    const events = (worldEvents || []).filter((w) => w.anchorMomentId === m.id);
    const hasContext = (m.context || []).length > 0 || events.length > 0;
    // History sits after Context and before Evidence; Context, History and Evidence only appear when there is something to show.
    const lenses = LENSES.filter((l) => l.id !== 'context' || hasContext)
      .concat(historyItems.length ? [HISTORY_LENS] : [], hasEvidence ? [EVIDENCE_LENS] : []);
    const figures = (people || []).filter((p) => (m.keyFigureIds || []).includes(p.id));
    // Wiki entries and this moment's key figures are both linkable in its text; both open in the panel as #entry=ID.
    const own = entries.filter((e) => m.entryIds.includes(e.id)).concat(figures.map((p) => ({ id: p.id, name: p.name, exact: true })));
    const ownIds = new Set(own.map((e) => e.id));
    const id = esc(m.id);
    const tabs = lenses.map((l, i) =>
      '<button type="button" role="tab" id="tab-' + id + '-' + l.id + '" aria-controls="panel-' + id + '-' + l.id +
      '" aria-selected="' + (i === 0) + '" data-lens="' + l.id + '" data-moment="' + id + '">' + l.label + '</button>').join('');
    const panels = {
      understand: renderKeywords(m.understand.keywords, ownIds) + renderViews(m.understand.views),
      connect: renderConnect(m.connect),
      context: hasContext ? renderContext(m.context || [], events) : '',
      history: historyItems.length ? renderHistory(historyItems) : '',
      evidence: hasEvidence ? renderEvidence(evidenceItems, titles) : ''
    };
    const panelHtml = lenses.map((l, i) =>
      '<div class="lens" role="tabpanel" id="panel-' + id + '-' + l.id + '" aria-labelledby="tab-' + id + '-' + l.id +
      '" data-lens="' + l.id + '"' + (i === 0 ? '' : ' hidden') + '>' + panels[l.id] + '</div>').join('');
    // The bar sticks under the top bar; its title fades in once the big heading scrolls out of view (js/app.js).
    const bar = '<div class="card-bar">' + BACK_BUTTON + '<span class="card-bar-title" aria-hidden="true">' + esc(m.title) + '</span></div>';
    return '<article class="detail" id="detail-' + id + '" aria-labelledby="heading-' + id + '">' + bar +
      '<header class="scene"><p class="eyebrow">' + esc(m.ref) + (REALMS[m.realm] ? ' · ' + esc(REALMS[m.realm]) : '') + '</p>' +
      '<h2 id="heading-' + id + '" tabindex="-1">' + esc(m.title) + '</h2>' +
      '<p class="quote">“' + esc(m.quote) + '”</p>' +
      '<p class="bibledate">' + esc(m.bibleDate) + '</p>' + renderApprox(m.approxDate) +
      '<p>' + esvAnchor(m.ref) + '</p>' + renderParallels(m) + referenceLink(m) + '</header>' +
      '<div class="wiki">' + (m.bridge ? '<p class="bridge"><strong>Since the last moment:</strong> ' + esc(m.bridge) + '</p>' : '') +
      summaryParagraphs(m.summary).map((p, i) => '<p class="summary' + (i ? ' more' : '') + '">' + linkifyTerms(p, own) + '</p>').join('') +
      renderKeyFigures(m.keyFigureIds, new Map((people || []).map((p) => [p.id, p]))) +
      '<div class="lens-tabs" role="tablist" aria-label="Ways to read this moment">' + tabs + '</div>' + panelHtml + '</div>' +
      '<nav class="steps" aria-label="Move along the timeline">' + stepButton('prev', nav && nav.prev) + stepButton('next', nav && nav.next) + '</nav>' +
      '</article>';
  }

  function renderNotFound() {
    return '<article class="detail"><header class="scene"><h2 id="heading-missing" tabindex="-1">We couldn’t find that event</h2>' +
      '<p>That link doesn’t match anything on this timeline.</p></header><nav class="steps">' + BACK_BUTTON + '</nav></article>';
  }

  function renderEntry(e, entries, people) {
    const byId = new Map(entries.concat(people || []).map((x) => [x.id, x]));
    const others = entries.filter((x) => x.id !== e.id);
    const refs = e.refs.map((r) => '<li>' + esvAnchor(r) + '</li>').join('');
    const also = e.seeAlso.filter((id) => byId.has(id))
      .map((id) => '<li><a class="term" href="#entry=' + esc(id) + '">' + esc(byId.get(id).name) + '</a></li>').join('');
    return '<article class="entry" data-entry="' + esc(e.id) + '"><p class="eyebrow">' + esc(e.type) + '</p>' +
      '<h2 id="entry-title">' + esc(e.name) + '</h2>' + summaryParagraphs(e.summary).map((t) => '<p class="entry-text">' + linkifyTerms(t, others) + '</p>').join('') +
      (refs ? '<h3>In the Bible</h3><ul class="xrefs">' + refs + '</ul>' : '') +
      (also ? '<h3>See also</h3><ul class="also">' + also + '</ul>' : '') + '</article>';
  }

  const api = { linkifyTerms, summaryParagraphs, renderLine, renderDetail, renderNotFound, renderEntry, renderPassage, renderHistory, renderHistoryItems };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
