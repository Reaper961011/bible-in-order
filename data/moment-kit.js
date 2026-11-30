(function () {
  // Shorthand for the moments and people from Judges on. `book(name, era)` returns a maker that fills in every field a card needs, so a data file holds
  // only what is its own: moment(id, order, title, ref, quote, bibleDate, { sky, bridge, summary, k, v, c, fig, ev, ... }).
  // k = key words [[term, meaning]], v = views [[name, summary]], c = connections [[ref, why]], fig = key figure ids, ev = research event ids.
  // Optional: lm (landmark), ctx (Context items), hist (History ids), also (the other passages that tell the same events), realm ('Israel' or 'Judah').
  const MOODS = {
    dawn: ['#101a1c', '#a8905e', '#08100e', 0.2, true], day: ['#0e1e26', '#7aa6a8', '#071210', 0.15, true], noon: ['#1a2422', '#c9b478', '#0c1410', 0.1, true],
    dusk: ['#14161a', '#8a6040', '#0a0a0a', 0.3, true], night: ['#0a0e18', '#4a4a66', '#06070c', 0.7, false], storm: ['#0c1216', '#4e5c62', '#070b0c', 0.1, false],
    fire: ['#160c0a', '#8a4a2a', '#0c0606', 0.3, false], gold: ['#181408', '#b8923e', '#0c0a06', 0.2, true], field: ['#0e1a14', '#8aa06a', '#08100a', 0.15, true],
    sea: ['#081820', '#3e7280', '#040c10', 0.25, false], ash: ['#141414', '#6a645c', '#0a0a0a', 0.15, false], stone: ['#12181c', '#8a8676', '#0a0c0e', 0.2, true],
    river: ['#0c1a20', '#6a9690', '#06100e', 0.2, true], lamp: ['#0c0c14', '#6a5436', '#080608', 0.5, false]
  };
  const pairs = (list, a, b) => (list || []).map((x) => ({ [a]: x[0], [b]: x[1] }));
  const mood = (name) => {
    const m = MOODS[name];
    if (!m) throw new Error('unknown mood ' + name);
    return { skyTop: m[0], skyBottom: m[1], hill: m[2], stars: m[3], sun: m[4] };
  };

  function book(name, era) {
    return (id, order, title, ref, quote, bibleDate, o) => Object.assign(
      { id, era: o.era || era, book: name, order, title, ref, quote, bibleDate, approxDate: null, mood: mood(o.sky), bridge: o.bridge, summary: o.summary },
      { understand: { keywords: pairs(o.k, 'term', 'meaning'), views: pairs(o.v, 'name', 'summary') }, connect: pairs(o.c, 'ref', 'why') },
      { context: o.ctx || [], entryIds: o.entries || [], keyFigureIds: o.fig, historyIds: o.hist || [], eventIds: o.ev || [] },
      o.lm ? { landmark: true } : {}, o.also ? { alsoRefs: o.also } : {}, o.realm ? { realm: o.realm } : {}
    );
  }

  const rel = (r) => Object.assign({ parents: [], spouses: [], children: [] }, r);
  /** A short record: person(id, name, era, role, refs, seeAlso, relations). */
  const stub = (id, name, era, role, refs, seeAlso, r) => ({ id, name, era, role, relations: rel(r), refs, seeAlso: seeAlso || [], tier: 'stub' });
  /** A full record: the same, with a sketch, the meaning of the name (or that the text gives none) and what the person did. */
  const full = (id, name, era, role, refs, seeAlso, r, o) => ({
    id, name, nameMeaning: o.name || 'The text does not explain the name.', era, role, sketch: o.sketch, contributions: o.did, relations: rel(r), historyIds: [], refs, seeAlso: seeAlso || [], tier: 'full'
  });

  const api = { momentKit: { book, stub, full, MOODS } };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
