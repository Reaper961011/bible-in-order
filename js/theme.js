(function () {
  // Each book has its own colour. Inside a book the hue never changes; moving to another book swaps it (and the CSS
  // in css/tokens.css glides the change). Lightness and chroma stay fixed, so every book keeps the same contrast.
  const isNode = typeof module !== 'undefined';
  const hues = (isNode ? require('../data/books.js') : window.BT).bookHues;
  const VARS = ['--book', '--book-deep', '--book-tint', '--focus', '--paper', '--card', '--hair'];

  /** The four colour variables for a book, or null when the book is unknown (the page then keeps its colours). */
  function bookTheme(name) {
    const hue = Object.prototype.hasOwnProperty.call(hues, name) ? hues[name] : null;
    if (hue === null) return null;
    const main = 'oklch(41% 0.075 ' + hue + ')';
    return {
      '--book': main, '--book-deep': 'oklch(28% 0.055 ' + hue + ')', '--book-tint': 'oklch(93.5% 0.03 ' + hue + ')', '--focus': main,
      // The neutrals keep the lightness of the original warm paper (96.5%, 87%) and only borrow the hue. The card is
      // 99% (the original was 99.4%) so it stays inside sRGB for every hue.
      '--paper': 'oklch(96.5% 0.012 ' + hue + ')', '--card': 'oklch(99% 0.005 ' + hue + ')', '--hair': 'oklch(87% 0.018 ' + hue + ')'
    };
  }

  const supportsOklch = () => typeof CSS !== 'undefined' && CSS.supports && CSS.supports('color', 'oklch(50% 0.1 100)');

  /** Colours the page for a book. Sets data-book too so CSS and tests can see which one is active. Returns true if applied. */
  function applyBookTheme(name, root = document.documentElement) {
    const theme = bookTheme(name);
    if (!theme || root.dataset.book === name) return false;
    root.dataset.book = name;
    if (isNode || supportsOklch()) VARS.forEach((v) => root.style.setProperty(v, theme[v]));
    return true;
  }

  /** The book of whichever era sits across the reading line, given the eras' top/bottom edges. Pure, for testing. */
  function bookAtLine(eraEdges, lineY) {
    const hit = eraEdges.find((e) => e.top <= lineY && lineY < e.bottom);
    if (hit) return hit.book;
    // Between eras (or above the first): the nearest one above, else the first.
    const above = eraEdges.filter((e) => e.top <= lineY);
    return above.length ? above[above.length - 1].book : eraEdges.length ? eraEdges[0].book : null;
  }

  const api = { bookTheme, applyBookTheme, bookAtLine };
  if (isNode) module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
