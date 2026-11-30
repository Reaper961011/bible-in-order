(function () {
  const util = typeof module !== 'undefined' ? require('./util.js') : window.BT;
  const { escapeHtml: esc } = util;

  const MAX_WIDTH = 320; // px: widest the popout ever gets
  const MIN_WIDTH = 200; // px: narrower than this and the illustration is not worth showing
  const GAP = 16; // px between the popout and the text column
  const EDGE = 12; // px kept clear at the window edge
  const TOP_MIN = 70; // px: just under the fixed top bar
  const BOTTOM_MARGIN = 16;
  const FLAG_NUDGE = 4; // px the flag slides outward on hover (css/timeline.css)
  const SHOW_DELAY_MS = 90; // a short pause so sweeping the mouse past flags does not flash popouts

  /**
   * The popout is a banner: a plain ribbon (the flag stretched out across the empty space) and a card
   * hanging from it (illustration, title, brief description). '' if the moment has no popout data.
   */
  function renderPopout(m, p) {
    if (!p) return '';
    return '<div class="popout-ribbon"></div>' +
      '<div class="popout-card"><div class="popout-art">' + p.art + '</div><div class="popout-text">' +
      '<p class="popout-ref">' + esc(m.ref) + '</p><h3 class="popout-title">' + esc(m.title) + '</h3><p class="popout-blurb">' + esc(p.blurb) + '</p></div></div>';
  }

  /**
   * Where the banner goes. The card sits in the empty space outside the text column, on the flag's own side. The ribbon
   * is level with the flag and runs from the card to flagEdge (the flag's inner end). The card hangs below the ribbon,
   * or above it when there is no room below. All numbers are viewport pixels; show is false when that side has too little room.
   */
  function placePopout({ side, viewportW, viewportH, lineLeft, lineRight, flagTop, flagHeight, flagEdge, cardHeight }) {
    const free = side === 'left' ? lineLeft : viewportW - lineRight;
    const width = Math.min(MAX_WIDTH, free - GAP - EDGE);
    if (width < MIN_WIDTH) return { show: false, left: 0, top: 0, width: 0, hang: 'down', ribbonTop: 0, ribbonWidth: 0, cardHeight };
    const left = side === 'left' ? lineLeft - GAP - width : lineRight + GAP;
    const total = cardHeight + flagHeight;
    let hang = 'down';
    let top = flagTop;
    if (top + total > viewportH - BOTTOM_MARGIN) {
      const above = flagTop + flagHeight - total;
      if (above >= TOP_MIN) { hang = 'up'; top = above; }
      else top = Math.max(TOP_MIN, viewportH - total - BOTTOM_MARGIN); // too small a window to line up: keep it on screen
    }
    const ribbonWidth = side === 'left' ? flagEdge - left : left + width - flagEdge;
    return { show: true, left, top, width, hang, ribbonTop: flagTop - top, ribbonWidth, cardHeight };
  }

  /** Browser only: shows the popout while a flag is hovered (or keyboard-focused) in the overview. Returns { hide }. */
  function initPopout({ line, moments, popouts, isOpen }) {
    const momentById = new Map(moments.map((m) => [m.id, m]));
    const popoutById = new Map(popouts.map((p) => [p.momentId, p]));
    const el = document.createElement('aside');
    el.className = 'popout';
    el.setAttribute('aria-hidden', 'true'); // a preview of the card that opens on click; screen readers get the card itself
    document.body.appendChild(el);

    const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let timer = null;
    let shownFor = null;

    function hide() {
      clearTimeout(timer);
      timer = null;
      shownFor = null;
      el.classList.remove('is-on');
    }

    function show(callout) {
      const m = momentById.get(callout.dataset.moment);
      const html = m && renderPopout(m, popoutById.get(m.id));
      if (!html || isOpen()) return;
      if (callout.closest('.stop').classList.contains('is-landmark')) return; // the card already shows the picture and the blurb
      const side = callout.closest('.stop').dataset.side;
      const box = line.getBoundingClientRect();
      const flagEl = callout.querySelector('.callout-ref');
      const flag = flagEl.getBoundingClientRect();
      const co = callout.getBoundingClientRect();
      // The flag nudges outward on hover, so measure where it rests: the ribbon tucks under its inner end by that nudge.
      const flagEdge = side === 'left' ? co.right - flagEl.offsetWidth + FLAG_NUDGE : co.left + flagEl.offsetWidth - FLAG_NUDGE;
      const input = { side, viewportW: window.innerWidth, viewportH: window.innerHeight, lineLeft: box.left, lineRight: box.right, flagTop: flag.top, flagHeight: flag.height, flagEdge, cardHeight: 0 };
      const width = placePopout(input).width;
      if (!width) { hide(); return; }
      el.innerHTML = html;
      el.dataset.side = side;
      el.style.width = width + 'px';
      const spot = placePopout({ ...input, cardHeight: el.querySelector('.popout-card').offsetHeight }); // measured at its real width
      const flagStyle = window.getComputedStyle(flagEl);
      el.dataset.hang = spot.hang;
      el.style.setProperty('--ribbon-h', flag.height + 'px');
      el.style.setProperty('--ribbon-bg', flagStyle.backgroundColor);
      el.style.setProperty('--ribbon-fg', flagStyle.color);
      el.style.setProperty('--ribbon-top', spot.ribbonTop + 'px');
      el.style.setProperty('--ribbon-w', spot.ribbonWidth + 'px');
      el.style.left = spot.left + 'px';
      el.style.top = spot.top + 'px';
      el.classList.add('is-on');
      shownFor = callout;
    }

    line.addEventListener('mouseover', (e) => {
      const callout = e.target.closest('.callout');
      if (!callout || callout === shownFor || !canHover() || isOpen()) return;
      clearTimeout(timer);
      timer = setTimeout(() => show(callout), SHOW_DELAY_MS);
    });
    line.addEventListener('mouseout', (e) => {
      const callout = e.target.closest('.callout');
      if (callout && !callout.contains(e.relatedTarget)) hide();
    });
    line.addEventListener('focusin', (e) => { if (e.target.matches('.callout:focus-visible') && !isOpen()) show(e.target); });
    line.addEventListener('focusout', hide);
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('resize', hide);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
    return { hide };
  }

  const api = { renderPopout, placePopout, initPopout };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
