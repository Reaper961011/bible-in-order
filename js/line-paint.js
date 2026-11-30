// Keeps scrolling smooth on the long line: the browser skips the parts that are off screen (css/era-landmark.css, .is-sized).
// Each part's real height is measured first and kept, so the scrollbar and the jumps to a part stay exact.
(function () {
  const SETTLE_MS = 250;
  const SPINE_FADE = 0.06; // the spine fades in and out over this share of the line (css/timeline.css, .line::before)
  const line = document.getElementById('line');
  let timer = 0;

  const isOpen = () => document.body.classList.contains('is-open') || document.body.classList.contains('is-ot');

  /** Measures every part at its natural height, then lets the browser skip those off screen. */
  function sizeEras() {
    line.classList.remove('is-sized');
    if (isOpen()) return; // an open card narrows the line; the parts are measured again after the next resize
    line.classList.add('is-apart'); // lays each part out on its own, as it will be when the browser may skip it
    const eras = Array.from(line.querySelectorAll('.era'));
    const heights = eras.map((era) => {
      const css = getComputedStyle(era); // the size given to the browser is that of the content, inside padding and border
      return era.getBoundingClientRect().height - ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((sum, key) => sum + parseFloat(css[key]), 0);
    });
    if (!heights.length || heights.some((h) => !(h > 0))) return;
    // In a style sheet and not on the parts themselves, because opening or closing a card draws the line anew.
    const whole = eras[0].parentNode.getBoundingClientRect();
    const fade = (y) => Math.max(0, Math.min(1, Math.min(y - whole.top, whole.bottom - y) / (whole.height * SPINE_FADE))).toFixed(3);
    sheet.textContent = heights.map((h, i) => {
      const box = eras[i].querySelector('.stops').getBoundingClientRect();
      return '#line .era:nth-child(' + (i + 1) + ') { --era-h: ' + h + 'px; --spine-from: ' + fade(box.top) + '; --spine-to: ' + fade(box.bottom) + '; }';
    }).join('\n');
    line.classList.add('is-sized');
  }

  function schedule() {
    line.classList.remove('is-sized');
    clearTimeout(timer);
    timer = setTimeout(sizeEras, SETTLE_MS);
  }

  if (!line) return;
  const sheet = document.head.appendChild(document.createElement('style'));
  window.addEventListener('resize', schedule);
  // A page opened straight on a card is measured once the card is closed.
  new MutationObserver(() => { if (!isOpen() && !line.classList.contains('is-sized')) schedule(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  else schedule();
})();
