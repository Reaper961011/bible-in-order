(function () {
  // The dating mode only. (This file once also held ambient sound; that was removed in Session 7 and is not planned.)
  const DATING_KEY = 'bt-dating';
  const DATING_MODES = ['biblical', 'traditional'];
  const DEFAULT_DATING = 'traditional';

  function safeStorage() {
    try { return typeof window !== 'undefined' ? window.localStorage : null; } catch (e) { return null; }
  }

  /** The remembered dating mode, else the default. Never throws. */
  function getSavedDating(storage = safeStorage()) {
    try {
      const saved = storage ? storage.getItem(DATING_KEY) : null;
      return DATING_MODES.includes(saved) ? saved : DEFAULT_DATING;
    } catch (e) {
      return DEFAULT_DATING;
    }
  }

  /** 'biblical' hides approximate calendar dates; 'traditional' shows them (labelled approximate). */
  function setDating(mode, root = document.body, storage = safeStorage()) {
    const next = DATING_MODES.includes(mode) ? mode : DEFAULT_DATING;
    root.dataset.dating = next;
    try { if (storage) storage.setItem(DATING_KEY, next); } catch (e) { /* private mode: the choice just isn't remembered */ }
  }

  const api = { setDating, getSavedDating };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
