(function () {
  const SEEN_KEY = 'bt-seen';
  const byOrder = (a, b) => a.order - b.order;

  /** Moments grouped under their era, in era order; empty eras and moments with an unknown era are left out. */
  function groupByEra(moments, eras) {
    return eras
      .map((era) => ({ era, moments: moments.filter((m) => m.era === era.id).sort(byOrder) }))
      .filter((g) => g.moments.length > 0);
  }

  /** The moments just before and after `id` by order (null at the ends or for an unknown id). */
  function neighbors(moments, id) {
    const sorted = [...moments].sort(byOrder);
    const i = sorted.findIndex((m) => m.id === id);
    if (i < 0) return { prev: null, next: null };
    return { prev: sorted[i - 1] || null, next: sorted[i + 1] || null };
  }

  /** Never throws: anything that is not a JSON array of strings gives the strings it has, or []. */
  function parseSeen(raw) {
    if (typeof raw !== 'string') return [];
    try {
      const v = JSON.parse(raw);
      return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
    } catch (e) {
      return [];
    }
  }

  function markSeen(seen, id) {
    return seen.includes(id) ? [...seen] : [...seen, id];
  }

  function loadSeen(storage, known) {
    try {
      return parseSeen(storage.getItem(SEEN_KEY)).filter((id) => known.has(id));
    } catch (e) {
      return [];
    }
  }

  function saveSeen(storage, seen) {
    try { storage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch (e) { /* private mode: just not remembered */ }
  }

  const api = { groupByEra, neighbors, parseSeen, markSeen, loadSeen, saveSeen };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
