(function () {
  // Small pieces shared by the three side panes (a person, a wiki entry, a Bible passage): a scene picture with a caption,
  // and the "life strip", a row of dots, one per moment, that shows where a person turns up.
  const util = typeof module !== 'undefined' ? require('./util.js') : window.BT;
  const { escapeHtml: esc } = util;

  /** A picture (already-safe SVG from data/art-*.js) with a caption that links to its moment. '' when there is no picture. */
  function renderPaneArt(art, opts) {
    if (!art) return '';
    const o = opts || {};
    const caption = o.caption ? (o.href ? '<a href="' + esc(o.href) + '">' + esc(o.caption) + '</a>' : esc(o.caption)) : '';
    return '<figure class="pane-art">' + art + (caption ? '<figcaption>' + caption + '</figcaption>' : '') + '</figure>';
  }

  /** One dot per moment, in order; filled where the person is a key figure. '' when they are in none (or there are no moments). */
  function renderLifeStrip(personId, moments) {
    const list = moments || [];
    const here = (m) => Array.isArray(m.keyFigureIds) && m.keyFigureIds.includes(personId);
    if (!list.some(here)) return '';
    const dots = list.map((m) => {
      const label = m.title + (m.ref ? ' (' + m.ref + ')' : '') + (here(m) ? ' — appears here' : '');
      return '<li><a class="life-dot' + (here(m) ? ' is-here' : '') + '" href="#moment=' + esc(m.id) + '" aria-label="' + esc(label) +
        '" title="' + esc(m.title) + '"></a></li>';
    });
    return '<ol class="life-strip" aria-label="All moments in order; the filled ones are where this person appears">' + dots.join('') + '</ol>';
  }

  const isNum = (s) => /^\d+$/.test(s);
  const before = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]); // a [chapter, verse] pair comes strictly before another

  // "genesis-37-3-28" -> { book: 'genesis', from: [37, 3], to: [37, 28] }. The numbers after the book read as
  // chapter, verse, then optionally an end chapter and an end verse; a lone number is a whole chapter.
  function parseSlug(slug) {
    const t = String(slug).split('-');
    let i = isNum(t[0]) ? 2 : 1; // "1-corinthians" starts with a number that is part of the book
    while (i < t.length && !isNum(t[i])) i++;
    if (i >= t.length) return null;
    const n = t.slice(i).map(Number);
    const book = t.slice(0, i).join('-');
    if (n.length === 1) return { book, from: [n[0], 0], to: [n[0], Infinity] };
    if (n.length === 2) return { book, from: [n[0], n[1]], to: [n[0], n[1]] };
    if (n.length === 3) return { book, from: [n[0], n[1]], to: [n[0], n[2]] };
    return { book, from: [n[0], n[1]], to: [n[2], n[3]] };
  }

  /**
   * The moment a passage belongs to: its own reading, then a connected reading, then the moment whose verses hold it,
   * then one that covers the same chapter. Undefined when none.
   */
  function momentForPassage(id, moments) {
    const list = moments || [];
    const exact = list.find((m) => util.refSlug(m.ref) === id) ||
      list.find((m) => (m.connect || []).some((c) => util.refSlug(c.ref) === id));
    if (exact) return exact;
    const at = parseSlug(id);
    if (!at) return undefined;
    const spans = list.map((m) => ({ m, s: parseSlug(util.refSlug(m.ref)) })).filter((x) => x.s && x.s.book === at.book);
    const holds = spans.find((x) => !before(at.from, x.s.from) && !before(x.s.to, at.from));
    const sameChapter = spans.find((x) => at.from[0] >= x.s.from[0] && at.from[0] <= x.s.to[0]);
    return (holds || sameChapter || {}).m;
  }

  /** The moment most of these references fall in (ties go to the one cited first); undefined when none of them land in a moment. */
  function momentForRefs(refs, moments) {
    const votes = new Map();
    (refs || []).forEach((ref, i) => {
      const m = momentForPassage(util.refSlug(ref), moments);
      if (!m) return;
      const v = votes.get(m.id) || { m, count: 0, first: i };
      votes.set(m.id, { m, count: v.count + 1, first: v.first });
    });
    const ranked = [...votes.values()].sort((a, b) => b.count - a.count || a.first - b.first);
    return ranked.length ? ranked[0].m : undefined;
  }

  const api = { renderPaneArt, renderLifeStrip, momentForPassage, momentForRefs };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
