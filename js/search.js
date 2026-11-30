(function () {
  const SNIPPET_LENGTH = 140;
  const TITLE_HIT = 10;
  const BODY_HIT = 1;
  const WHOLE_WORD_TITLE = 5; // a title word that equals the query word beats one that merely contains it ("Eve" before "Evening")

  function snippet(text) {
    return text.length > SNIPPET_LENGTH ? text.slice(0, SNIPPET_LENGTH).trimEnd() + '…' : text;
  }

  function momentDoc(m, historyById) {
    const historyParts = (m.historyIds || []).flatMap((id) => {
      const h = historyById.get(id);
      return h ? [h.title, h.text] : [];
    });
    const parts = [
      m.title, m.ref, m.quote, m.bibleDate, m.summary, ...historyParts,
      ...m.understand.keywords.flatMap((k) => [k.term, k.meaning]),
      ...m.understand.views.flatMap((v) => [v.name, v.summary]),
      ...m.connect.flatMap((c) => [c.ref, c.why]),
      ...m.context.map((c) => c.text)
    ];
    return { kind: 'moment', id: m.id, title: m.title, snippet: snippet(m.summary), text: parts.join(' ').toLowerCase() };
  }

  function entryDoc(e) {
    return {
      kind: 'entry', id: e.id, title: e.name, snippet: snippet(e.summary),
      text: [e.name, e.summary, ...e.refs].join(' ').toLowerCase()
    };
  }

  function personDoc(p, historyById) {
    // The History attached to a person counts as the person's text, so "cubit" finds Noah.
    const historyParts = (p.historyIds || []).flatMap((id) => {
      const h = historyById.get(id);
      return h ? [h.title, h.text] : [];
    });
    return {
      kind: 'person', id: p.id, title: p.name, snippet: snippet([p.role, p.sketch].filter(Boolean).join(' — ')),
      text: [p.name, p.role, p.nameMeaning, p.sketch, ...(p.refs || []), ...historyParts].filter(Boolean).join(' ').toLowerCase()
    };
  }

  /** One searchable document per moment (its history items' text counts as the moment's), per entry and per person. */
  function buildIndex(moments, entries, people = [], history = []) {
    const historyById = new Map(history.map((h) => [h.id, h]));
    return [...moments.map((m) => momentDoc(m, historyById)), ...entries.map(entryDoc), ...people.map((p) => personDoc(p, historyById))];
  }

  // On equal scores entries and people come before moments (the sort is stable, so entries stay ahead of people).
  const tieRank = (doc) => (doc.kind === 'moment' ? 1 : 0);

  /**
   * Case-insensitive search where every word must appear. Plain substring checks only: the
   * query is never turned into a pattern. Title hits rank first; on a tie entries and people beat moments.
   */
  function search(index, query, limit = 8) {
    const words = String(query == null ? '' : query).toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index
      .map((doc) => ({ doc, title: doc.title.toLowerCase() }))
      .filter(({ doc }) => words.every((w) => doc.text.includes(w)))
      .map(({ doc, title }) => {
        const titleWords = title.split(/[^\p{L}\p{N}]+/u);
        const wordScore = (w) => (title.includes(w) ? TITLE_HIT + (titleWords.includes(w) ? WHOLE_WORD_TITLE : 0) : BODY_HIT);
        return { doc, score: words.reduce((sum, w) => sum + wordScore(w), 0) };
      })
      .sort((a, b) => b.score - a.score || tieRank(a.doc) - tieRank(b.doc))
      .slice(0, limit)
      .map(({ doc }) => doc);
  }

  const api = { buildIndex, search };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
