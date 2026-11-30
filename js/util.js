(function () {
  const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  /** Escape text for safe insertion into HTML (applied exactly once). */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
  }

  /** Build the esv.org link for a reference such as "Genesis 1:1-5". */
  function esvUrl(ref) {
    return 'https://www.esv.org/' + String(ref).trim().replace(/\s+/g, '+') + '/';
  }

  /** Turn a reference such as "1 Corinthians 15:45" into a hash-safe id: "1-corinthians-15-45". */
  function refSlug(ref) {
    return String(ref).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  /** Limit v to the inclusive range [a, b]. */
  function clamp(v, a, b) {
    return Math.min(b, Math.max(a, v));
  }

  /** A reference opens the passage in the reader panel (WEB text); a small second link goes to the ESV on esv.org. */
  function esvAnchor(ref) {
    return '<a class="read" href="#read=' + escapeHtml(refSlug(ref)) + '">' + escapeHtml(ref) + '</a> ' +
      '<a class="esv" href="' + escapeHtml(esvUrl(ref)) + '" target="_blank" rel="noopener" aria-label="' + escapeHtml(ref) + ' in the ESV on esv.org (opens a new tab)">ESV ↗</a>';
  }

  const LONG_SUMMARY_WORDS = 90; // a block longer than this is cut into paragraphs
  const PARAGRAPH_MAX_SENTENCES = 3;
  const PARAGRAPH_MAX_WORDS = 80;
  const countWords = (s) => s.split(/\s+/).filter(Boolean).length;

  /** Text as short paragraphs. Author-written breaks ("\n\n") are kept; a long block is cut at sentence ends (a few sentences each). */
  function summaryParagraphs(text) {
    const t = String(text || '').trim();
    if (/\n\s*\n/.test(t)) return t.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    if (countWords(t) <= LONG_SUMMARY_WORDS) return [t];
    // A sentence ends at . ! or ? (and any closing quote) followed by a space and a capital or opening quote.
    const sentences = t.replace(/([.!?]["”’)]?)\s+(?=[A-Z“"‘])/g, '$1\u0000').split('\u0000');
    const paragraphs = [];
    let current = [];
    for (const s of sentences) {
      const words = countWords(current.join(' ')) + countWords(s);
      if (current.length && (current.length >= PARAGRAPH_MAX_SENTENCES || words > PARAGRAPH_MAX_WORDS)) {
        paragraphs.push(current.join(' '));
        current = [];
      }
      current.push(s);
    }
    if (current.length) paragraphs.push(current.join(' '));
    return paragraphs;
  }

  const api = { escapeHtml, esvUrl, refSlug, clamp, esvAnchor, summaryParagraphs };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
