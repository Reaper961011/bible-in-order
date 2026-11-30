(function () {
  // Small tools shared by the miracle openings from Judges on (js/miracles-<book>.js). They only drive the ctx that js/miracles.js hands to each effect,
  // so the any-click skip and the reduced-motion bypass stay the same for all. Loaded before the effect files; no sound, no faces.
  const rnd = (a, b) => a + Math.random() * (b - a);
  const FULL = { left: '0', top: '0', width: '100%', height: '100%' };
  const SETTLE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
  const SWING = 'cubic-bezier(0.65, 0, 0.35, 1)';
  const FALL = 'cubic-bezier(0.55, 0, 1, 0.7)';

  /** A shape at (x, y), w x h pixels, filled with any CSS background. */
  const box = (c, x, y, w, h, background, more) => c.fx('m-shape', Object.assign({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', background }, more));
  /** A sheet over the whole page, hidden until shown. */
  const sheet = (c, background, more) => c.fx('m-shape', Object.assign({}, FULL, { background, opacity: '0' }, more));
  const show = (c, el, ms, delay, to) => c.run(el, [{ opacity: 0 }, { opacity: to === undefined ? 1 : to }], { duration: ms || 400, delay: delay || 0 });
  const hide = (c, el, ms, delay) => c.run(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms || 400, delay: delay || 0 });
  /** Moves an element from one transform to another; `o` may give from/to opacities, a delay and an easing. */
  const go = (c, el, a, b, ms, o) => {
    const t = o || {};
    return c.run(el, [{ transform: a, opacity: t.from === undefined ? 1 : t.from }, { transform: b, opacity: t.to === undefined ? 1 : t.to }], { duration: ms, delay: t.delay || 0, easing: t.easing || SETTLE });
  };
  /** A drawing (constant SVG markup) at (x, y), w x h pixels. */
  function draw(c, x, y, w, h, viewBox, markup, more) {
    const el = c.fx('m-shape', Object.assign({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }, more));
    el.innerHTML = '<svg width="100%" height="100%" viewBox="' + viewBox + '" preserveAspectRatio="xMidYMax meet">' + markup + '</svg>';
    return el;
  }
  /** Runs make(i) n times; resolves when all are done. Safe to leave unawaited. */
  function many(n, make) {
    const all = [];
    for (let i = 0; i < n; i++) all.push(make(i));
    const p = Promise.all(all);
    p.catch(() => {});
    return p;
  }
  /** A ring of light that grows and fades. */
  function ring(c, x, y, r, color, ms, grow, delay) {
    const el = box(c, x - r, y - r, r * 2, r * 2, 'transparent', { borderRadius: '50%', border: '4px solid ' + color, boxShadow: '0 0 20px 4px ' + color, opacity: '0' });
    return c.run(el, [{ opacity: 1, transform: 'scale(0.2)' }, { opacity: 0, transform: 'scale(' + (grow || 3) + ')' }], { duration: ms || 800, delay: delay || 0, easing: 'ease-out' });
  }
  const FLAME = 'radial-gradient(ellipse at 50% 82%, #fff 0, #fff3d1 18%, #f0cf85 38%, #e9a54b 60%, rgba(214, 90, 40, 0.75) 78%, rgba(160, 40, 20, 0) 100%)';
  const GLOW = 'radial-gradient(circle, #fff 0, rgba(255, 243, 209, 0.95) 22%, rgba(240, 207, 133, 0.55) 48%, rgba(240, 207, 133, 0) 72%)';
  /** Flickering tongues of fire standing on the line y, spread over width w from x. Resolves when they have risen. */
  function flames(c, x, y, w, h, n, o) {
    const t = o || {};
    return many(n, (i) => {
      const fw = (w / n) * rnd(1.5, 2.4);
      const fh = h * rnd(0.65, 1.1);
      const el = box(c, x + (w / n) * (i + 0.5) - fw / 2, y - fh, fw, fh, t.background || FLAME, { borderRadius: '50% 50% 46% 46% / 72% 72% 28% 28%', transformOrigin: '50% 100%', opacity: '0' });
      const rise = c.run(el, [{ transform: 'scale(0.6,0)', opacity: 0 }, { transform: 'scale(1,1)', opacity: 0.95 }], { duration: rnd(260, 460), delay: (t.delay || 0) + i * (t.gap === undefined ? 22 : t.gap), easing: SETTLE });
      c.run(el, [{ transform: 'scale(1,1)' }, { transform: 'scale(' + rnd(0.8, 0.94) + ',' + rnd(1.05, 1.2) + ') skewX(' + rnd(-6, 6) + 'deg)' }], { duration: rnd(170, 290), delay: (t.delay || 0) + 520 + i * 22, iterations: 14, direction: 'alternate', easing: 'ease-in-out', fill: 'none' });
      return rise;
    });
  }
  /** Bits thrown out from (x, y): sparks, shards, dust or drops. */
  const burst = (c, x, y, n, background, o) => many(n, () => {
    const t = Object.assign({ size: [4, 9], reach: 180, lift: 0, ms: [600, 1100], delay: 0, round: true }, o);
    const s = rnd(t.size[0], t.size[1]);
    const a = rnd(0, Math.PI * 2);
    const d = rnd(0.35, 1) * t.reach;
    const el = box(c, x - s / 2, y - s / 2, s, s, background, { borderRadius: t.round ? '50%' : '2px', opacity: '0' });
    return c.run(el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d - t.lift) + 'px) rotate(' + rnd(-200, 200) + 'deg)' }], { duration: rnd(t.ms[0], t.ms[1]), delay: t.delay, easing: 'ease-out' });
  });
  const shake = (c, ms, px) => {
    const d = px || 5;
    return c.run(c.stage, [{ transform: 'none' }, { transform: 'translate(' + -d + 'px,2px)' }, { transform: 'translate(' + d + 'px,-2px)' }, { transform: 'translate(' + -d + 'px,-1px)' }, { transform: 'translate(' + d + 'px,2px)' }, { transform: 'none' }], { duration: ms || 500 });
  };
  /** Lets the card through: the snapshot goes and the page behind shows. */
  const open = (c) => { c.hideSnap(); c.reveal(); };
  /** Registers a file's effects. */
  function register(effects) {
    if (typeof module === 'undefined') window.BT = Object.assign(window.BT || {}, { moreMiracles: Object.assign({}, (window.BT || {}).moreMiracles, effects) });
    return { effects };
  }

  const api = { miracleKit: { rnd, FULL, SETTLE, SWING, FALL, FLAME, GLOW, box, sheet, show, hide, go, draw, many, ring, flames, burst, shake, open, register } };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
