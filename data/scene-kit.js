(function () {
  // Shapes shared by the scenes from Judges on, drawn with data/art-kit.js: far hills, crowds, walls, temples, thrones, ships, scrolls, chariots and so on.
  // Every figure is a silhouette. Nothing here registers art by itself; the data/art-<book>.js files do that.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const n = (x) => Math.round(x * 10) / 10;
  const INK = mx(P.ink, P.green, 0.15);

  const far = (a, b) => k.range([[98, [[4, 0.03, 1], [2, 0.09, 0]]], [114, [[3, 0.04, 2], [2, 0.1, 1]]]], a || mx(P.haze, P.gold, 0.3), b || P.green);
  /** A row of `count` standing figures, `gap` apart, from x. `every` gives each nth figure the option `o`. */
  function crowd(x, y, count, gap, h, fill, o, every) {
    let out = '';
    for (let i = 0; i < count; i++) out += k.person(n(x + i * gap), n(y - (i % 3) * h * 0.09), n(h - (i % 2) * h * 0.06), fill || INK, o && i % (every || 1) === 0 ? o : null);
    return out;
  }
  /** A row of upright spears behind a crowd. */
  function spears(x, y, count, gap, len, color) {
    let d = '';
    for (let i = 0; i < count; i++) d += 'M' + n(x + i * gap) + ' ' + y + 'l' + (i % 3) + ' ' + -n(len - (i % 2) * 3);
    return '<path d="' + d + '" stroke="' + (color || P.ink) + '" stroke-width="1" fill="none" stroke-linecap="round"/>';
  }
  const heap = (x, y, s, fill) => [[-12, 0], [0, 0], [12, 0], [-6, -7], [6, -7], [0, -13]]
    .map((d, i) => '<ellipse cx="' + n(x + d[0] * s) + '" cy="' + n(y + d[1] * s) + '" rx="' + n(7.4 * s) + '" ry="' + n(4.6 * s) + '" fill="' + mx(fill, '#ffffff', (i % 3) * 0.07) + '"/>').join('');
  const smoke = (x, y, c, s, op) => {
    const t = s || 1;
    return '<path d="M' + x + ' ' + y + 'q' + n(-14 * t) + ' ' + n(-20 * t) + ' ' + n(4 * t) + ' ' + n(-38 * t) + 'q' + n(18 * t) + ' ' + n(-16 * t) + ' ' + n(2 * t) + ' ' + n(-38 * t) + '" fill="none" stroke="' + c + '" stroke-width="' + n(7 * t) + '" stroke-linecap="round" opacity="' + (op || 0.55) + '"/>';
  };
  const fire = (x, y, s) => k.flame(x - 3 * s, y, 1.1 * s, P.ember) + k.flame(x + 3 * s, y, 1.2 * s, P.ember) + k.flame(x, y, 1.5 * s, P.gold) + k.flame(x, y, 0.8 * s, P.cream);
  /** The ark of the covenant on the ground, with two winged shapes on its lid. */
  const chest = (x, y, s, gold) => '<g fill="' + gold + '"><rect x="' + n(x - 12 * s) + '" y="' + n(y - 13 * s) + '" width="' + n(24 * s) + '" height="' + n(13 * s) + '" rx="' + n(s) + '"/>' +
    '<path d="M' + n(x - 11 * s) + ' ' + n(y - 13 * s) + 'q0 ' + n(-9 * s) + ' ' + n(9 * s) + ' ' + n(-7 * s) + 'l' + n(-2 * s) + ' ' + n(7 * s) + 'z"/><path d="M' + n(x + 11 * s) + ' ' + n(y - 13 * s) + 'q0 ' + n(-9 * s) + ' ' + n(-9 * s) + ' ' + n(-7 * s) + 'l' + n(2 * s) + ' ' + n(7 * s) + 'z"/></g>' +
    '<path d="M' + n(x - 20 * s) + ' ' + n(y - 3 * s) + 'H' + n(x + 20 * s) + '" stroke="' + gold + '" stroke-width="' + n(1.4 * s) + '" stroke-linecap="round"/>';
  /** Solomon's house from the front: a tall porch, two pillars before it, steps. (x, y) is the middle of its foot. */
  function temple(x, y, s, fill, lit) {
    const r = (dx, dy, w, h, f) => '<rect x="' + n(x + dx * s) + '" y="' + n(y + dy * s) + '" width="' + n(w * s) + '" height="' + n(h * s) + '" fill="' + f + '"/>';
    const shade = mx(fill, P.ink, 0.25);
    return r(-44, -52, 88, 52, shade) + r(-30, -78, 60, 78, fill) + r(-34, -82, 68, 5, fill) + r(-11, -46, 22, 46, lit || P.ink) +
      r(-24, -54, 6, 54, mx(fill, P.gold, 0.5)) + r(18, -54, 6, 54, mx(fill, P.gold, 0.5)) + r(-26, -59, 10, 6, P.goldDeep) + r(16, -59, 10, 6, P.goldDeep) +
      r(-50, -4, 100, 4, shade) + r(-56, 0, 112, 4, mx(shade, P.ink, 0.2));
  }
  /** A flat-roofed city on a hill: blocks of houses, with a few lit windows. */
  function city(x, y, s, fill, lit, seed) {
    const rnd = k.rng(seed || 5);
    let out = '';
    let cx = x - 60 * s;
    for (let i = 0; cx < x + 56 * s; i++) {
      const w = (9 + rnd() * 9) * s;
      const h = (14 + rnd() * 26) * s * (1.2 - Math.abs(cx + w / 2 - x) / (90 * s));
      out += '<rect x="' + n(cx) + '" y="' + n(y - h) + '" width="' + n(w + 0.6) + '" height="' + n(h) + '" fill="' + mx(fill, P.ink, (i % 3) * 0.12) + '"/>';
      if (lit && i % 2) out += '<rect x="' + n(cx + w * 0.35) + '" y="' + n(y - h * 0.7) + '" width="' + n(2.4 * s) + '" height="' + n(3.4 * s) + '" fill="' + lit + '"/>';
      cx += w;
    }
    return out;
  }
  /** A king on a throne, seen from the front, on two steps. */
  const throne = (x, y, s, fill, seat) => '<path d="M' + n(x - 15 * s) + ' ' + y + 'V' + n(y - 44 * s) + 'Q' + x + ' ' + n(y - 56 * s) + ' ' + n(x + 15 * s) + ' ' + n(y - 44 * s) + 'V' + y + 'Z" fill="' + seat + '"/>' +
    '<rect x="' + n(x - 24 * s) + '" y="' + n(y - 4 * s) + '" width="' + n(48 * s) + '" height="' + n(5 * s) + '" fill="' + mx(seat, P.ink, 0.3) + '"/><rect x="' + n(x - 32 * s) + '" y="' + n(y + 1 * s) + '" width="' + n(64 * s) + '" height="' + n(5 * s) + '" fill="' + mx(seat, P.ink, 0.45) + '"/>' +
    k.person(x, y - 2 * s, 40 * s, fill) + '<path d="M' + n(x - 5 * s) + ' ' + n(y - 41 * s) + 'l' + n(1 * s) + ' ' + n(-5 * s) + 'l' + n(2.4 * s) + ' ' + n(3 * s) + 'l' + n(1.6 * s) + ' ' + n(-4.4 * s) + 'l' + n(1.6 * s) + ' ' + n(4.4 * s) + 'l' + n(2.4 * s) + ' ' + n(-3 * s) + 'l' + n(1 * s) + ' ' + n(5 * s) + 'Z" fill="' + P.gold + '"/>';
  const crown = (x, y, s) => '<path d="M' + n(x - 8 * s) + ' ' + y + 'l' + n(-2 * s) + ' ' + n(-10 * s) + 'l' + n(5 * s) + ' ' + n(5 * s) + 'l' + n(5 * s) + ' ' + n(-8 * s) + 'l' + n(5 * s) + ' ' + n(8 * s) + 'l' + n(5 * s) + ' ' + n(-5 * s) + 'l' + n(-2 * s) + ' ' + n(10 * s) + 'Z" fill="' + P.gold + '"/>';
  /** An open scroll between two rollers, with ruled lines. */
  function scroll(x, y, s, paper, ink) {
    let lines = '';
    for (let i = 0; i < 6; i++) lines += 'M' + n(x - 22 * s) + ' ' + n(y - 12 * s + i * 5 * s) + 'H' + n(x + (i % 2 ? 14 : 22) * s);
    return '<rect x="' + n(x - 28 * s) + '" y="' + n(y - 18 * s) + '" width="' + n(56 * s) + '" height="' + n(38 * s) + '" fill="' + paper + '"/><path d="' + lines + '" stroke="' + ink + '" stroke-width="' + n(1.1 * s) + '" opacity="0.55" fill="none"/>' +
      [-30, 26].map((dx) => '<rect x="' + n(x + dx * s) + '" y="' + n(y - 23 * s) + '" width="' + n(4.5 * s) + '" height="' + n(48 * s) + '" rx="' + n(2 * s) + '" fill="' + ink + '"/>').join('');
  }
  function chariot(x, y, s, fill) {
    return '<g fill="' + fill + '" stroke="' + fill + '"><path stroke="none" d="M' + n(x - 12 * s) + ' ' + n(y - 6 * s) + 'L' + n(x - 12 * s) + ' ' + n(y - 17 * s) + 'Q' + n(x - 4 * s) + ' ' + n(y - 15 * s) + ' ' + n(x - 2 * s) + ' ' + n(y - 20 * s) + 'L' + n(x) + ' ' + n(y - 6 * s) + 'Z"/>' +
      '<circle cx="' + n(x - 6 * s) + '" cy="' + n(y - 5 * s) + '" r="' + n(5 * s) + '" fill="none" stroke-width="' + n(1.4 * s) + '"/><path fill="none" stroke-width="' + n(1 * s) + '" d="M' + n(x - 6 * s) + ' ' + n(y - 10 * s) + 'v' + n(10 * s) + 'm' + n(-5 * s) + ' ' + n(-5 * s) + 'h' + n(10 * s) + 'M' + x + ' ' + n(y - 8 * s) + 'L' + n(x + 14 * s) + ' ' + n(y - 11 * s) + '"/></g>' +
      horse(x + 18 * s, y, s, fill) + k.person(x - 7 * s, y - 7 * s, 18 * s, fill);
  }
  function horse(x, y, s, fill) {
    return '<g fill="' + fill + '" stroke="' + fill + '" stroke-linecap="round"><ellipse stroke="none" cx="' + n(x) + '" cy="' + n(y - 10 * s) + '" rx="' + n(8 * s) + '" ry="' + n(3.8 * s) + '"/>' +
      '<path stroke="none" d="M' + n(x + 4 * s) + ' ' + n(y - 11 * s) + 'L' + n(x + 9 * s) + ' ' + n(y - 20 * s) + 'L' + n(x + 12 * s) + ' ' + n(y - 21 * s) + 'L' + n(x + 15 * s) + ' ' + n(y - 16 * s) + 'L' + n(x + 11 * s) + ' ' + n(y - 16 * s) + 'L' + n(x + 8 * s) + ' ' + n(y - 8 * s) + 'Z"/>' +
      '<path fill="none" stroke-width="' + n(1.4 * s) + '" d="M' + n(x - 6 * s) + ' ' + n(y - 8 * s) + 'l' + n(-2 * s) + ' ' + n(8 * s) + 'M' + n(x - 3 * s) + ' ' + n(y - 7 * s) + 'l' + n(1 * s) + ' ' + n(7 * s) + 'M' + n(x + 4 * s) + ' ' + n(y - 7 * s) + 'l' + n(3 * s) + ' ' + n(7 * s) + 'M' + n(x + 6 * s) + ' ' + n(y - 8 * s) + 'l' + n(5 * s) + ' ' + n(4 * s) + 'M' + n(x - 8 * s) + ' ' + n(y - 11 * s) + 'q' + n(-5 * s) + ' ' + n(1 * s) + ' ' + n(-5 * s) + ' ' + n(6 * s) + '"/></g>';
  }
  function ship(x, y, s, fill, sail) {
    return '<path d="M' + n(x - 34 * s) + ' ' + n(y - 12 * s) + 'Q' + n(x - 28 * s) + ' ' + y + ' ' + n(x - 18 * s) + ' ' + y + 'H' + n(x + 20 * s) + 'Q' + n(x + 32 * s) + ' ' + n(y - 2 * s) + ' ' + n(x + 36 * s) + ' ' + n(y - 16 * s) + 'L' + n(x + 24 * s) + ' ' + n(y - 9 * s) + 'H' + n(x - 24 * s) + 'Z" fill="' + fill + '"/>' +
      '<path d="M' + n(x) + ' ' + n(y - 9 * s) + 'V' + n(y - 50 * s) + '" stroke="' + fill + '" stroke-width="' + n(1.8 * s) + '"/><path d="M' + n(x - 18 * s) + ' ' + n(y - 46 * s) + 'H' + n(x + 18 * s) + 'Q' + n(x + 26 * s) + ' ' + n(y - 28 * s) + ' ' + n(x + 16 * s) + ' ' + n(y - 15 * s) + 'H' + n(x - 16 * s) + 'Q' + n(x - 8 * s) + ' ' + n(y - 28 * s) + ' ' + n(x - 18 * s) + ' ' + n(y - 46 * s) + 'Z" fill="' + sail + '"/>';
  }
  const water = (y, fill, line) => '<rect x="0" y="' + y + '" width="320" height="' + (180 - y) + '" fill="' + fill + '"/><path d="' +
    [0, 1, 2, 3, 4, 5].map((i) => 'M' + (10 + i * 37) + ' ' + (y + 6 + (i * 13) % 38) + 'q20 -5 44 0').join('') + '" stroke="' + line + '" stroke-width="1.3" fill="none" opacity="0.7"/>';
  /** A lampstand with `count` lamps (seven unless said otherwise). */
  function lamps(x, y, s, gold, count) {
    const c = count || 7;
    let out = '<path d="M' + x + ' ' + y + 'V' + n(y - 40 * s) + 'M' + n(x - 9 * s) + ' ' + y + 'H' + n(x + 9 * s) + '" stroke="' + gold + '" stroke-width="' + n(2.2 * s) + '" fill="none" stroke-linecap="round"/>';
    for (let i = 0; i < c; i++) {
      const dx = (i - (c - 1) / 2) * 9 * s;
      if (dx) out += '<path d="M' + x + ' ' + n(y - 14 * s - Math.abs(dx) * 0.1) + 'Q' + n(x + dx) + ' ' + n(y - 14 * s) + ' ' + n(x + dx) + ' ' + n(y - 40 * s) + '" fill="none" stroke="' + gold + '" stroke-width="' + n(1.7 * s) + '"/>';
      out += k.flame(n(x + dx), n(y - 40 * s), 0.75 * s, P.cream);
    }
    return out;
  }
  /** A vine-covered or bare hill, as a filled ridge across the frame. */
  const mound = (cx, y, w, h, fill) => '<path d="M' + n(cx - w) + ' ' + y + 'Q' + n(cx - w * 0.4) + ' ' + n(y - h * 0.9) + ' ' + cx + ' ' + n(y - h) + 'Q' + n(cx + w * 0.45) + ' ' + n(y - h * 0.85) + ' ' + n(cx + w) + ' ' + y + 'Z" fill="' + fill + '"/>';
  /** A room: back wall, floor, and two dark sides, for scenes indoors. */
  const room = (wall, floor) => '<rect width="320" height="180" fill="' + wall + '"/><path d="M0 180V0H34V132ZM320 180V0H286V132Z" fill="' + mx(wall, P.ink, 0.45) + '"/><path d="M0 180L34 132H286L320 180Z" fill="' + floor + '"/>';
  const scene = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const landmark = (word, o) => k.scene('lm-' + word + '-', o);

  const api = { sceneKit: { k, P, mx, n, INK, L: k.land, far, crowd, spears, heap, smoke, fire, chest, temple, city, throne, crown, scroll, chariot, horse, ship, water, lamps, mound, room, scene, landmark } };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
