(function () {
  // The Old Testament Timeline's data (data/ot-timeline.js) as lists the page can show. Pure functions; nothing here touches the page.
  const LIFE_RUN = 4; // this many births, lifetimes and deaths in a row fold into one line
  const QUOTE_LENGTH = 130;

  // Bands of the "By date" view. A date belongs to the band its earliest year falls in.
  const BANDS = [
    { from: -4000, to: -2001, label: 'Before 2000 BC' },
    { from: -2000, to: -1501, label: '2000–1500 BC' },
    { from: -1500, to: -1201, label: '1500–1200 BC' },
    { from: -1200, to: -1001, label: '1200–1000 BC' },
    { from: -1000, to: -901, label: '10th century BC' },
    { from: -900, to: -801, label: '9th century BC' },
    { from: -800, to: -701, label: '8th century BC' },
    { from: -700, to: -601, label: '7th century BC' },
    { from: -600, to: -501, label: '6th century BC' },
    { from: -500, to: -301, label: '5th–4th centuries BC' },
    { from: -300, to: -1, label: '3rd–1st centuries BC' },
    { from: 1, to: 600, label: 'After the Old Testament (AD)' }
  ];

  const KIND_LABELS = { event: 'Event', reign: 'Reign', position: 'Proposed date', object: 'Object or find' };
  const STATUS_LABELS = { verified: 'Verified', approximate: 'Approximate', disputed: 'Disputed', unknown: 'Unresolved', 'attested-in-text': 'In the text' };

  /** Lookups over the raw data. */
  function indexOt(data) {
    const byId = (list) => new Map(list.map((x) => [x.id, x]));
    return {
      data, events: byId(data.events), claims: byId(data.claims), dates: byId(data.dates), periods: byId(data.periods),
      books: new Map(data.books.map((b) => [b.slug, b])), bookByName: new Map(data.books.map((b) => [b.name, b])),
      routes: byId(data.routes)
    };
  }

  function words(query) {
    return String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
  }

  /** True when every word of the query is somewhere in the text (plain substring, never a pattern). */
  function matches(text, query) {
    const hay = text.toLowerCase();
    return words(query).every((w) => hay.includes(w));
  }

  function names(ids, table) {
    return ids.map((id) => (table[id] ? table[id].name : '')).join(' ');
  }

  function eventText(e, data) {
    return [e.title, e.refs.join(' '), e.time ? e.time.text : '', names(e.people, data.people), names(e.places, data.places), e.caution || ''].join(' ');
  }

  function claimText(c, data) {
    return [c.title, c.refs.join(' '), c.biblical, c.external, c.inference, names(c.people, data.people), names(c.places, data.places)].join(' ');
  }

  /** Events for the chosen book (a book's name) and search words, in timeline order. */
  function filterEvents(ot, opts) {
    const o = opts || {};
    return ot.data.events.filter((e) => (!o.book || e.books.includes(o.book)) && matches(eventText(e, ot.data), o.query));
  }

  function filterClaims(ot, opts) {
    const o = opts || {};
    return ot.data.claims.filter((c) => (!o.book || c.books.includes(o.book)) && matches(claimText(c, ot.data), o.query));
  }

  /** [{ period, events, claims }] for the periods that have anything left, in story order. */
  function byPeriod(ot, opts) {
    const events = filterEvents(ot, opts);
    const claims = filterClaims(ot, opts);
    return ot.data.periods.map((period) => ({
      period, events: events.filter((e) => e.period === period.id), claims: claims.filter((c) => c.period === period.id)
    })).filter((g) => g.events.length || g.claims.length);
  }

  /** Runs of births, lifetimes and deaths become one { run: [...] }; everything else stays { event }. Order is kept. */
  function foldLives(events) {
    const out = [];
    events.forEach((e) => {
      const last = out[out.length - 1];
      if (e.kind === 'life' && last && last.run) out[out.length - 1] = { run: [...last.run, e] };
      else out.push(e.kind === 'life' ? { run: [e] } : { event: e });
    });
    return out.flatMap((x) => (x.run && x.run.length < LIFE_RUN ? x.run.map((event) => ({ event })) : [x]));
  }

  const byYear = (a, b) => a.from - b.from || a.to - b.to || a.label.localeCompare(b.label);

  /** Every date for the book and words, in calendar order (BC years count down to the present), with those that have no place last. */
  function filterDates(ot, opts) {
    const o = opts || {};
    const hit = (d) => {
      const claims = d.claims.map((id) => ot.claims.get(id));
      const inBook = !o.book || claims.some((c) => c.books.includes(o.book)) || d.dates.concat(d.links).some((id) => ot.events.get(id).books.includes(o.book));
      return inBook && (!o.kind || d.kind === o.kind) && matches([d.label, d.value].concat(claims.map((c) => claimText(c, ot.data))).join(' '), o.query);
    };
    const found = ot.data.dates.filter(hit);
    return { placed: found.filter((d) => !d.undatable).sort(byYear), unplaced: found.filter((d) => d.undatable) };
  }

  const bandOf = (d) => BANDS.find((b) => d.from >= b.from && d.from <= b.to) || (d.from < BANDS[0].from ? BANDS[0] : BANDS[BANDS.length - 1]);

  function byBand(dates) {
    return BANDS.map((band) => ({ band, dates: dates.filter((d) => bandOf(d) === band) })).filter((g) => g.dates.length);
  }

  /** Where a date's bar sits in its band, in percent. `open` means it runs past the band's end. */
  function barIn(d, band) {
    const size = band.to - band.from + 1;
    const left = Math.max(0, ((d.from - band.from) / size) * 100);
    const end = Math.min(100, ((d.to - band.from + 1) / size) * 100);
    return { left, width: Math.max(end - left, 0.6), open: d.to > band.to };
  }

  /** The other dates proposed for the same thing. */
  function rivals(ot, d) {
    return d.group ? ot.data.dates.filter((x) => x.group === d.group && x.id !== d.id) : [];
  }

  function clip(text, max) {
    if (text.length <= max) return text;
    const cut = text.slice(0, max);
    return cut.slice(0, cut.lastIndexOf(' ')) + ' …';
  }

  /**
   * What the browsing view says about when an event happened: a date an outside source gives to the event itself, else dates
   * people propose, else a date connected with it, and always the text's own time notice. Never a computed year.
   */
  function whenOf(ot, e) {
    const get = (ids) => ids.map((id) => ot.dates.get(id));
    const of = get(e.dates);
    const linked = get(e.links);
    const proposed = linked.filter((d) => d.kind === 'position');
    const near = linked.filter((d) => d.kind === 'event' || d.kind === 'reign');
    return {
      dated: of, competing: of.length > 1 || of.some((d) => d.group), proposed, near,
      text: e.time ? { ref: e.time.ref, quote: clip(e.time.text, QUOTE_LENGTH) } : null,
      none: !of.length && !proposed.length && !e.time
    };
  }

  /** The "Undated and disputed" view: what cannot be placed, and what is not settled. */
  function openLists(ot, opts) {
    const events = filterEvents(ot, opts);
    const claims = filterClaims(ot, opts);
    return {
      unplaced: events.filter((e) => e.period === 'unplaced'),
      cautions: events.filter((e) => e.caution && e.period !== 'unplaced'),
      noDate: events.filter((e) => e.period !== 'unplaced' && whenOf(ot, e).none),
      disputed: claims.filter((c) => c.status === 'disputed' || c.status === 'unknown'),
      approximate: claims.filter((c) => c.status === 'approximate'),
      undatedClaims: claims.filter((c) => !c.dates.length),
      dateless: filterDates(ot, opts).unplaced
    };
  }

  /** Counts shown on a book's tile. */
  function bookCounts(ot, book) {
    return {
      events: ot.data.events.filter((e) => e.books.includes(book.name)).length,
      claims: ot.data.claims.filter((c) => c.books.includes(book.name)).length
    };
  }

  const api = { BANDS, KIND_LABELS, STATUS_LABELS, indexOt, filterEvents, filterClaims, byPeriod, foldLives, filterDates, bandOf, byBand, barIn, rivals, whenOf, openLists, bookCounts, clipText: clip };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { ot: api });
})();
