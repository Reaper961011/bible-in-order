(function () {
  // Every passage the reader opens (data/web-passages.js is only for the tests and tools): any range or chapter, cut from that
  // book's file (data/web-books/<book>.js), which is loaded the first time it is needed. Scripts, not fetch, so file:// works too.
  const isNode = typeof module !== 'undefined';
  const isNum = (s) => /^\d+$/.test(s);
  const BOOK_ALIASES = { psalm: 'psalms', 'song-of-songs': 'song-of-solomon' };

  /** "1-kings-15-1-8" -> { slug: '1-kings', from: [15, 1], to: [15, 8] }; a lone chapter has no verse bounds. Null when it is not a passage. */
  function parsePassageId(id) {
    const t = String(id).split('-');
    let i = isNum(t[0]) ? 1 : 0;
    while (i < t.length && !isNum(t[i])) i++;
    const book = t.slice(0, i).join('-');
    const n = t.slice(i);
    if (!book || !n.length || n.length > 4 || !n.every(isNum)) return null;
    const v = n.map(Number);
    const slug = BOOK_ALIASES[book] || book;
    if (v.length === 1) return { slug, from: [v[0], 1], to: [v[0], Infinity] };
    if (v.length === 2) return { slug, from: [v[0], v[1]], to: [v[0], v[1]] };
    if (v.length === 3) return { slug, from: [v[0], v[1]], to: [v[0], v[2]] };
    return { slug, from: [v[0], v[1]], to: [v[2], v[3]] };
  }

  function refOf(bookName, p) {
    const book = bookName === 'Psalms' ? 'Psalm' : bookName; // one psalm is “Psalm 23”, not “Psalms 23”
    if (p.to[1] === Infinity) return book + ' ' + p.from[0];
    const start = book + ' ' + p.from[0] + ':' + p.from[1];
    if (p.from[0] === p.to[0]) return p.from[1] === p.to[1] ? start : start + '-' + p.to[1];
    return start + '-' + p.to[0] + ':' + p.to[1];
  }

  /** The passage { ref, verses } cut from a loaded book, or null when the verses do not exist. */
  function cutPassage(book, p) {
    const inRange = (c, v) => (c > p.from[0] || (c === p.from[0] && v >= p.from[1])) && (c < p.to[0] || (c === p.to[0] && v <= p.to[1]));
    const verses = book.chapters.flatMap((chapter, ci) => chapter.map((t, vi) => ({ c: ci + 1, v: vi + 1, t })).filter((x) => x.t && inRange(x.c, x.v)));
    const last = verses[verses.length - 1];
    const whole = p.to[1] === Infinity ? verses.length > 0 : last && last.c === p.to[0] && last.v === p.to[1] && verses[0].c === p.from[0] && verses[0].v === p.from[1];
    return whole ? { ref: refOf(book.book, p), verses } : null;
  }

  const api = { parsePassageId, cutPassage };
  if (isNode) { module.exports = api; return; }

  const pending = {};

  /** Adds a script once; calls back with true when it ran, false when it could not be loaded (a later call tries again). */
  function loadScript(src, done) {
    if (pending[src]) { pending[src].push(done); return; }
    pending[src] = [done];
    const el = document.createElement('script');
    const finish = (ok) => {
      const waiting = pending[src];
      delete pending[src];
      if (!ok) el.remove();
      waiting.forEach((fn) => fn(ok));
    };
    el.onload = () => finish(true);
    el.onerror = () => finish(false);
    el.src = src;
    document.head.appendChild(el);
  }

  /** Calls back with { passage }, { missing: true } or { failed: true }. */
  function loadPassage(id, knownBooks, done) {
    const p = parsePassageId(id);
    if (!p || !knownBooks.has(p.slug)) { done({ missing: true }); return; }
    const finish = (ok) => {
      const book = (window.BT.webBooks || {})[p.slug];
      if (!ok || !book) { done({ failed: true }); return; }
      const passage = cutPassage(book, p);
      done(passage ? { passage } : { missing: true });
    };
    if ((window.BT.webBooks || {})[p.slug]) finish(true);
    else loadScript('data/web-books/' + p.slug + '.js', finish);
  }

  window.BT = Object.assign(window.BT || {}, api, { loadScript, loadPassage });
})();
