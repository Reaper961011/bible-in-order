(function () {
  // Ids are slugs. Anything else (markup, quotes, dots) is rejected so a hash can never inject into the page.
  const ID = /^[A-Za-z0-9-]+$/;
  const clean = (v) => (typeof v === 'string' && ID.test(v) ? v : null);

  // Views of the Old Testament Timeline that a hash may name.
  const OT_VIEWS = ['date', 'open', 'books'];

  /** The timeline's part of a hash (`#ot&view=…&book=…&period=…&item=ID`); {} when the hash has no `ot`, so other states are unchanged. */
  function otPart(params) {
    if (!params.has('ot')) return {};
    const view = params.get('view');
    return {
      ot: true, otView: OT_VIEWS.includes(view) ? view : null, otBook: clean(params.get('book')),
      otPeriod: clean(params.get('period')), itemId: clean(params.get('item'))
    };
  }

  /**
   * Read `#moment=ID`, `#entry=ID`, `#read=PASSAGE-ID`, `#person=ID` and a bare `#people` from a location hash.
   * `#ot` is the Old Testament Timeline (see otPart). `entry=`/`read=` open the side panel on top of whichever view is showing. Never throws.
   */
  function parseHash(hash) {
    const none = { momentId: null, entryId: null, readId: null, personId: null, people: false };
    if (typeof hash !== 'string') return none;
    try {
      const params = new URLSearchParams(hash.replace(/^#/, ''));
      return {
        momentId: clean(params.get('moment')), entryId: clean(params.get('entry')), readId: clean(params.get('read')),
        personId: clean(params.get('person')), people: params.has('people'), ...otPart(params)
      };
    } catch (e) {
      return none;
    }
  }

  /** Inverse of parseHash: '' when there is nothing to show. */
  function buildHash(state) {
    const parts = [];
    if (state && state.momentId) parts.push('moment=' + encodeURIComponent(state.momentId));
    if (state && state.ot) {
      parts.push('ot');
      if (state.otView) parts.push('view=' + encodeURIComponent(state.otView));
      if (state.otBook) parts.push('book=' + encodeURIComponent(state.otBook));
      if (state.otPeriod) parts.push('period=' + encodeURIComponent(state.otPeriod));
      if (state.itemId) parts.push('item=' + encodeURIComponent(state.itemId));
    }
    if (state && state.people) parts.push('people');
    if (state && state.personId) parts.push('person=' + encodeURIComponent(state.personId));
    if (state && state.entryId) parts.push('entry=' + encodeURIComponent(state.entryId));
    if (state && state.readId) parts.push('read=' + encodeURIComponent(state.readId));
    return parts.length ? '#' + parts.join('&') : '';
  }

  const api = { parseHash, buildHash };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
