(function () {
  // The drawing kit for the illustrations (data/art-*.js). Every function returns an SVG fragment as a string.
  // Scenes are 320 x 180. A scene is layered far to near: sky, light, far ridges (hazy), the focal subject, near ridges (dark).
  // Colour rule: viridian greens and warm paper, with gold only for light. Nothing here can run or load anything.
  const r1 = (x) => Math.round(x * 10) / 10;
  const W = 320;

  function svg(body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  function mix(a, b, t) {
    const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
    const c = [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t));
    return '#' + c.map((v) => ('0' + v.toString(16)).slice(-2)).join('');
  }

  // a small deterministic random sequence, so a scene looks the same every time
  function rng(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function sky(id, stops) {
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      stops.map((s) => '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>').join('') +
      '</linearGradient></defs><rect width="320" height="180" fill="url(#' + id + ')"/>';
  }

  // a soft round light (sun, moon, fire): a radial glow with a hard core
  function glow(id, cx, cy, r, color, core) {
    return '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="' + color + '" stop-opacity="0.85"/>' +
      '<stop offset="0.45" stop-color="' + color + '" stop-opacity="0.28"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + id + ')"/>' +
      (core ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.07) + '" fill="' + core + '"/>' : '');
  }

  // a ridge line: base height y plus a few sine waves [amplitude, frequency, phase], filled down to the bottom
  function ridge(y, waves, fill, opacity) {
    let d = '';
    for (let x = 0; x <= W; x += 8) {
      const yy = waves.reduce((acc, w) => acc + w[0] * Math.sin(x * w[1] + w[2]), y);
      d += (x === 0 ? 'M' : 'L') + x + ' ' + r1(yy);
    }
    return '<path d="' + d + 'L320 180L0 180Z" fill="' + fill + '"' + (opacity ? ' opacity="' + opacity + '"' : '') + '/>';
  }

  // a stack of ridges from far to near: colour runs from the haze colour to the dark colour, so distance reads as air
  function range(layers, haze, dark) {
    return layers.map((l, i) => ridge(l[0], l[1], mix(haze, dark, layers.length === 1 ? 1 : i / (layers.length - 1)))).join('');
  }

  function stars(seed, count, box, color) {
    const rnd = rng(seed);
    let out = '';
    for (let i = 0; i < count; i++) {
      const x = box[0] + rnd() * (box[2] - box[0]);
      const y = box[1] + rnd() * (box[3] - box[1]);
      const big = rnd() > 0.86;
      out += '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (big ? 1.2 : 0.6) + '" fill="' + color + '" opacity="' + r1(big ? 0.95 : 0.35 + rnd() * 0.4) + '"/>';
    }
    return out;
  }

  // light rays fanning out from a point (angles in degrees, 0 = right, -90 = up)
  function rays(cx, cy, from, to, count, len, color, opacity) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const a = (from + ((to - from) * i) / Math.max(1, count - 1)) * Math.PI / 180;
      const w = 0.035;
      const p = (ang) => r1(cx + Math.cos(ang) * len) + ' ' + r1(cy + Math.sin(ang) * len);
      out += '<path d="M' + cx + ' ' + cy + 'L' + p(a - w) + 'L' + p(a + w) + 'Z" fill="' + color + '" opacity="' + opacity + '"/>';
    }
    return out;
  }

  function rain(seed, count, color, opacity) {
    const rnd = rng(seed);
    let out = '<g stroke="' + color + '" stroke-width="0.8" opacity="' + opacity + '" stroke-linecap="round">';
    for (let i = 0; i < count; i++) {
      const x = rnd() * 340 - 10;
      const y = rnd() * 150;
      out += '<path d="M' + r1(x) + ' ' + r1(y) + 'l-5 12"/>';
    }
    return out + '</g>';
  }

  // people and animals: all silhouettes, drawn from their feet (x, y)
  function person(x, y, h, fill, o) {
    const opt = o || {};
    const hd = h * 0.1;
    const lean = (opt.lean || 0) * h;
    let out = '<g fill="' + fill + '" stroke="' + fill + '" stroke-linecap="round" stroke-linejoin="round">';
    out += '<path stroke="none" d="M' + r1(x - 0.13 * h + lean) + ' ' + r1(y - 0.78 * h) + 'Q' + r1(x + lean) + ' ' + r1(y - 0.85 * h) + ' ' + r1(x + 0.13 * h + lean) + ' ' + r1(y - 0.78 * h) +
      'L' + r1(x + 0.2 * h) + ' ' + r1(y) + 'L' + r1(x - 0.2 * h) + ' ' + r1(y) + 'Z"/>';
    out += '<circle stroke="none" cx="' + r1(x + lean) + '" cy="' + r1(y - 0.9 * h) + '" r="' + r1(hd) + '"/>';
    if (opt.staff) out += '<path fill="none" stroke-width="' + r1(Math.max(0.8, h * 0.035)) + '" d="M' + r1(x + 0.26 * h + lean * 0.5) + ' ' + r1(y - 1.02 * h) + 'L' + r1(x + 0.24 * h) + ' ' + r1(y) + '"/>';
    if (opt.armUp) out += '<path fill="none" stroke-width="' + r1(Math.max(1, h * 0.07)) + '" d="M' + r1(x + 0.1 * h + lean) + ' ' + r1(y - 0.74 * h) + 'L' + r1(x + 0.28 * h + lean) + ' ' + r1(y - 1.06 * h) + '"/>';
    if (opt.carry) out += '<path stroke="none" d="M' + r1(x - 0.2 * h) + ' ' + r1(y - 0.8 * h) + 'l' + r1(0.34 * h) + ' ' + r1(-0.1 * h) + 'l' + r1(0.02 * h) + ' ' + r1(0.05 * h) + 'l' + r1(-0.34 * h) + ' ' + r1(0.1 * h) + 'Z"/>';
    return out + '</g>';
  }

  function sheep(x, y, s, fill) {
    return '<g fill="' + fill + '"><ellipse cx="' + r1(x) + '" cy="' + r1(y - 4.2 * s) + '" rx="' + r1(4.8 * s) + '" ry="' + r1(3.2 * s) + '"/>' +
      '<ellipse cx="' + r1(x + 5.2 * s) + '" cy="' + r1(y - 5 * s) + '" rx="' + r1(1.8 * s) + '" ry="' + r1(1.4 * s) + '"/>' +
      '<path stroke="' + fill + '" stroke-width="' + r1(0.9 * s) + '" d="M' + r1(x - 2.6 * s) + ' ' + r1(y - 2 * s) + 'v' + r1(2 * s) + 'M' + r1(x - 0.6 * s) + ' ' + r1(y - 2 * s) + 'v' + r1(2 * s) +
      'M' + r1(x + 1.8 * s) + ' ' + r1(y - 2 * s) + 'v' + r1(2 * s) + 'M' + r1(x + 3.6 * s) + ' ' + r1(y - 2 * s) + 'v' + r1(2 * s) + '"/></g>';
  }

  function camel(x, y, s, fill) {
    return '<g fill="' + fill + '" stroke="' + fill + '" stroke-linecap="round">' +
      '<ellipse stroke="none" cx="' + r1(x) + '" cy="' + r1(y - 9 * s) + '" rx="' + r1(8 * s) + '" ry="' + r1(3.6 * s) + '"/>' +
      '<circle stroke="none" cx="' + r1(x - 1 * s) + '" cy="' + r1(y - 12.6 * s) + '" r="' + r1(3 * s) + '"/>' +
      '<path fill="none" stroke-width="' + r1(2.2 * s) + '" d="M' + r1(x + 6 * s) + ' ' + r1(y - 10 * s) + 'Q' + r1(x + 9.5 * s) + ' ' + r1(y - 12 * s) + ' ' + r1(x + 9.6 * s) + ' ' + r1(y - 17 * s) + '"/>' +
      '<ellipse stroke="none" cx="' + r1(x + 11.2 * s) + '" cy="' + r1(y - 17.6 * s) + '" rx="' + r1(2.6 * s) + '" ry="' + r1(1.3 * s) + '"/>' +
      '<path fill="none" stroke-width="' + r1(1.2 * s) + '" d="M' + r1(x - 6 * s) + ' ' + r1(y - 7 * s) + 'V' + y + 'M' + r1(x - 3 * s) + ' ' + r1(y - 6 * s) + 'V' + y +
      'M' + r1(x + 3 * s) + ' ' + r1(y - 6 * s) + 'V' + y + 'M' + r1(x + 6 * s) + ' ' + r1(y - 7 * s) + 'V' + y + 'M' + r1(x - 8 * s) + ' ' + r1(y - 10 * s) + 'l' + r1(-1.4 * s) + ' ' + r1(4 * s) + '"/></g>';
  }

  function tent(x, y, s, fill, door) {
    return '<path d="M' + r1(x - 10 * s) + ' ' + y + 'L' + r1(x - 1 * s) + ' ' + r1(y - 9 * s) + 'L' + r1(x + 1 * s) + ' ' + r1(y - 9 * s) + 'L' + r1(x + 10 * s) + ' ' + y + 'Z" fill="' + fill + '"/>' +
      (door ? '<path d="M' + r1(x - 2.6 * s) + ' ' + y + 'L' + r1(x) + ' ' + r1(y - 5.4 * s) + 'L' + r1(x + 2.6 * s) + ' ' + y + 'Z" fill="' + door + '"/>' : '');
  }

  function tree(x, y, s, fill) {
    return '<g fill="' + fill + '"><path d="M' + r1(x - 1.6 * s) + ' ' + y + 'L' + r1(x - 1 * s) + ' ' + r1(y - 14 * s) + 'L' + r1(x + 1 * s) + ' ' + r1(y - 14 * s) + 'L' + r1(x + 1.6 * s) + ' ' + y + 'Z"/>' +
      '<circle cx="' + r1(x) + '" cy="' + r1(y - 17 * s) + '" r="' + r1(8 * s) + '"/><circle cx="' + r1(x - 6.5 * s) + '" cy="' + r1(y - 13 * s) + '" r="' + r1(5.5 * s) + '"/>' +
      '<circle cx="' + r1(x + 6.5 * s) + '" cy="' + r1(y - 13.5 * s) + '" r="' + r1(5.5 * s) + '"/></g>';
  }

  function palm(x, y, s, fill) {
    let fronds = '';
    [-150, -120, -90, -60, -30].forEach((a) => {
      const rad = a * Math.PI / 180;
      fronds += '<path d="M' + r1(x) + ' ' + r1(y - 20 * s) + 'Q' + r1(x + Math.cos(rad) * 8 * s) + ' ' + r1(y - 20 * s + Math.sin(rad) * 8 * s - 2 * s) + ' ' + r1(x + Math.cos(rad) * 14 * s) + ' ' + r1(y - 20 * s + Math.sin(rad) * 8 * s + 6 * s) + '" fill="none" stroke="' + fill + '" stroke-width="' + r1(1.6 * s) + '" stroke-linecap="round"/>';
    });
    return '<path d="M' + r1(x - 1 * s) + ' ' + y + 'Q' + r1(x + 1 * s) + ' ' + r1(y - 10 * s) + ' ' + r1(x) + ' ' + r1(y - 20 * s) + '" fill="none" stroke="' + fill + '" stroke-width="' + r1(1.8 * s) + '" stroke-linecap="round"/>' + fronds;
  }

  // a rough altar of stacked stones, with an optional flame
  function altar(x, y, s, fill, flame) {
    return '<g fill="' + fill + '"><rect x="' + r1(x - 8 * s) + '" y="' + r1(y - 3.6 * s) + '" width="' + r1(16 * s) + '" height="' + r1(3.6 * s) + '" rx="' + r1(0.6 * s) + '"/>' +
      '<rect x="' + r1(x - 6 * s) + '" y="' + r1(y - 7 * s) + '" width="' + r1(12 * s) + '" height="' + r1(3.5 * s) + '" rx="' + r1(0.6 * s) + '"/>' +
      '<rect x="' + r1(x - 4 * s) + '" y="' + r1(y - 10 * s) + '" width="' + r1(8 * s) + '" height="' + r1(3.2 * s) + '" rx="' + r1(0.6 * s) + '"/></g>' +
      (flame ? '<path d="M' + r1(x - 2.2 * s) + ' ' + r1(y - 10 * s) + 'Q' + r1(x - 3 * s) + ' ' + r1(y - 15 * s) + ' ' + r1(x) + ' ' + r1(y - 20 * s) + 'Q' + r1(x + 3 * s) + ' ' + r1(y - 15 * s) + ' ' + r1(x + 2.2 * s) + ' ' + r1(y - 10 * s) + 'Z" fill="' + flame + '"/>' : '');
  }

  function ark(x, y, s, fill, roof) {
    return '<g fill="' + fill + '"><path d="M' + r1(x - 22 * s) + ' ' + r1(y - 9 * s) + 'L' + r1(x + 22 * s) + ' ' + r1(y - 9 * s) + 'L' + r1(x + 16 * s) + ' ' + y + 'L' + r1(x - 15 * s) + ' ' + y + 'Z"/>' +
      '<rect x="' + r1(x - 14 * s) + '" y="' + r1(y - 19 * s) + '" width="' + r1(28 * s) + '" height="' + r1(10.2 * s) + '"/></g>' +
      '<path d="M' + r1(x - 17 * s) + ' ' + r1(y - 19 * s) + 'L' + r1(x) + ' ' + r1(y - 27 * s) + 'L' + r1(x + 17 * s) + ' ' + r1(y - 19 * s) + 'Z" fill="' + (roof || fill) + '"/>';
  }

  // a stepped tower (ziggurat): `tiers` boxes, each narrower than the one below, with a stair up the front
  function tower(x, y, s, fill, tiers, stair) {
    let out = '';
    for (let i = 0; i < tiers; i++) {
      const w = (34 - i * (28 / tiers)) * s;
      const h = (30 / tiers) * s;
      out += '<rect x="' + r1(x - w / 2) + '" y="' + r1(y - (i + 1) * h) + '" width="' + r1(w) + '" height="' + r1(h + 0.4) + '" fill="' + mix(fill, '#ffffff', i * 0.05) + '"/>';
    }
    if (stair) out += '<path d="M' + r1(x - 2 * s) + ' ' + y + 'L' + r1(x + 2 * s) + ' ' + r1(y - 30 * s) + 'L' + r1(x + 5 * s) + ' ' + r1(y - 30 * s) + 'L' + r1(x + 5 * s) + ' ' + y + 'Z" fill="' + stair + '" opacity="0.55"/>';
    return out;
  }

  function pyramid(x, y, s, fill, shade) {
    return '<path d="M' + r1(x - 22 * s) + ' ' + y + 'L' + x + ' ' + r1(y - 22 * s) + 'L' + r1(x + 22 * s) + ' ' + y + 'Z" fill="' + fill + '"/>' +
      (shade ? '<path d="M' + x + ' ' + r1(y - 22 * s) + 'L' + r1(x + 22 * s) + ' ' + y + 'L' + x + ' ' + y + 'Z" fill="' + shade + '"/>' : '');
  }

  function grain(x, y, s, color) {
    let out = '<path d="M' + x + ' ' + y + 'Q' + r1(x - 1.5 * s) + ' ' + r1(y - 8 * s) + ' ' + r1(x + 1 * s) + ' ' + r1(y - 16 * s) + '" fill="none" stroke="' + color + '" stroke-width="' + r1(0.9 * s) + '" stroke-linecap="round"/>';
    for (let i = 0; i < 4; i++) {
      const yy = y - (9 + i * 2.2) * s;
      const xx = x + (-0.6 + i * 0.5) * s;
      out += '<ellipse cx="' + r1(xx - 1.5 * s) + '" cy="' + r1(yy) + '" rx="' + r1(0.8 * s) + '" ry="' + r1(1.7 * s) + '" transform="rotate(-25 ' + r1(xx - 1.5 * s) + ' ' + r1(yy) + ')" fill="' + color + '"/>' +
        '<ellipse cx="' + r1(xx + 1.5 * s) + '" cy="' + r1(yy - 0.8 * s) + '" rx="' + r1(0.8 * s) + '" ry="' + r1(1.7 * s) + '" transform="rotate(25 ' + r1(xx + 1.5 * s) + ' ' + r1(yy - 0.8 * s) + ')" fill="' + color + '"/>';
    }
    return out;
  }

  function flame(x, y, s, color) {
    return '<path d="M' + r1(x - 2.4 * s) + ' ' + y + 'Q' + r1(x - 3.4 * s) + ' ' + r1(y - 5 * s) + ' ' + x + ' ' + r1(y - 10 * s) + 'Q' + r1(x + 3.4 * s) + ' ' + r1(y - 5 * s) + ' ' + r1(x + 2.4 * s) + ' ' + y + 'Z" fill="' + color + '"/>';
  }

  // a band of mist, to push things back
  function mist(id, y, h, color, opacity) {
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + color + '" stop-opacity="0"/>' +
      '<stop offset="0.6" stop-color="' + color + '" stop-opacity="' + opacity + '"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>' +
      '<rect x="0" y="' + y + '" width="320" height="' + h + '" fill="url(#' + id + ')"/>';
  }

  // the Genesis colour family, so scenes stay inside the app's palette
  const P = {
    deep: '#0f3029', green: '#1d5a50', mid: '#2f7a6c', haze: '#9dc4b9', mint: '#cfe3dc',
    paper: '#f6f3ec', cream: '#fff3d1', gold: '#f0cf85', goldDeep: '#b8892f', ember: '#e9a54b', ink: '#0b1f1b', clay: '#7a5a30', sand: '#d8b977'
  };

  // sky colour presets and ridge shorthands for the scene template below
  const S = {
    dawn: [[0, P.green], [0.35, P.mid], [0.6, P.haze], [0.75, P.cream], [1, P.gold]],
    day: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
    noon: [[0, P.haze], [0.5, P.mint], [0.75, P.cream], [1, P.gold]],
    dusk: [[0, '#0b2a26'], [0.4, P.green], [0.68, '#c99a4e'], [0.8, P.gold], [1, P.gold]],
    night: [[0, '#040f12'], [0.5, '#0b2a26'], [0.85, P.green], [1, P.mid]]
  };
  const hill = (y, a, p) => [y, [[a, 0.035, p || 0], [a * 0.5, 0.1, (p || 0) + 1.3]]];
  const land = (y, fill, a, p) => {
    const amp = a === undefined ? 2 : a;
    return [y, [[amp, 0.05, p || 0], [amp / 2, 0.14, (p || 0) + 1.5]], fill];
  };

  // a whole scene, far to near: sky, stars, light, hazy hills, mist, `back`, ground ridges, `mid` (subjects), `fore` ridges, `front`
  function scene(id, o) {
    const L = o.light;
    const ridges = (list) => (list || []).map((g) => ridge(g[0], g[1], g[2])).join('');
    return svg(
      sky(id + 'sky', o.sky) + (o.stars ? stars(o.stars[0], o.stars[1], o.stars[2], P.cream) : '') +
      (L ? glow(id + 'sun', L.x, L.y, L.r, L.c || P.gold, L.core || null) + (L.rays ? rays(L.x, L.y, L.rays[0], L.rays[1], L.rays[2], L.rays[3], L.c || P.gold, L.rays[4]) : '') : '') +
      (o.hills ? range(o.hills[0], o.hills[1], o.hills[2]) : '') + (o.mist ? mist(id + 'mist', o.mist[0], o.mist[1], o.mist[2], o.mist[3]) : '') +
      (o.back || '') + ridges(o.ground) + (o.mid || '') + ridges(o.fore) + (o.front || '')
    );
  }

  function cloud(x, y, s, fill, op) {
    return '<g fill="' + fill + '" opacity="' + (op || 0.8) + '"><ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(18 * s) + '" ry="' + r1(5 * s) + '"/><ellipse cx="' + r1(x + 10 * s) + '" cy="' + r1(y - 3 * s) + '" rx="' + r1(12 * s) + '" ry="' + r1(5 * s) + '"/><ellipse cx="' + r1(x - 10 * s) + '" cy="' + r1(y - 2.5 * s) + '" rx="' + r1(10 * s) + '" ry="' + r1(4 * s) + '"/></g>';
  }

  function moon(id, x, y, r, color) {
    return glow(id, x, y, r * 4, color, null) + '<path d="M' + x + ' ' + r1(y - r) + 'A' + r + ' ' + r + ' 0 1 0 ' + x + ' ' + r1(y + r) + 'A' + r1(r * 0.7) + ' ' + r + ' 0 1 1 ' + x + ' ' + r1(y - r) + 'Z" fill="' + color + '"/>';
  }

  function bird(x, y, s, color) {
    return '<path d="M' + r1(x - 5 * s) + ' ' + r1(y + 1 * s) + 'Q' + r1(x - 2.5 * s) + ' ' + r1(y - 3 * s) + ' ' + x + ' ' + y + 'Q' + r1(x + 2.5 * s) + ' ' + r1(y - 3 * s) + ' ' + r1(x + 5 * s) + ' ' + r1(y + 1 * s) + '" fill="none" stroke="' + color + '" stroke-width="' + r1(1.1 * s) + '" stroke-linecap="round"/>';
  }

  function fish(x, y, s, fill, rot) {
    return '<g fill="' + fill + '" transform="rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(5.4 * s) + '" ry="' + r1(2.3 * s) + '"/><path d="M' + r1(x - 4 * s) + ' ' + y + 'L' + r1(x - 8.6 * s) + ' ' + r1(y - 3 * s) + 'L' + r1(x - 8.6 * s) + ' ' + r1(y + 3 * s) + 'Z"/></g>';
  }

  // four-legged animals: kind = goat | ox | lion | deer | lamb
  function beast(x, y, s, fill, kind) {
    const t = kind || 'goat';
    const body = t === 'lamb' ? 0.7 : 1;
    let out = '<g fill="' + fill + '" stroke="' + fill + '" stroke-linecap="round">';
    out += '<ellipse stroke="none" cx="' + x + '" cy="' + r1(y - 7 * s * body) + '" rx="' + r1(6.4 * s * body) + '" ry="' + r1(3.2 * s * body) + '"/>';
    out += '<path fill="none" stroke-width="' + r1(2 * s * body) + '" d="M' + r1(x + 5 * s * body) + ' ' + r1(y - 8 * s * body) + 'L' + r1(x + 8 * s * body) + ' ' + r1(y - 11.5 * s * body) + '"/>';
    out += '<ellipse stroke="none" cx="' + r1(x + 9 * s * body) + '" cy="' + r1(y - 12 * s * body) + '" rx="' + r1(2.6 * s * body) + '" ry="' + r1(1.6 * s * body) + '"/>';
    out += '<path fill="none" stroke-width="' + r1(1 * s) + '" d="M' + r1(x - 5 * s * body) + ' ' + r1(y - 5 * s * body) + 'V' + y + 'M' + r1(x - 2.4 * s * body) + ' ' + r1(y - 4.6 * s * body) + 'V' + y + 'M' + r1(x + 2.4 * s * body) + ' ' + r1(y - 4.6 * s * body) + 'V' + y + 'M' + r1(x + 5 * s * body) + ' ' + r1(y - 5 * s * body) + 'V' + y + '"/>';
    if (t === 'goat') out += '<path fill="none" stroke-width="' + r1(0.8 * s) + '" d="M' + r1(x + 9 * s) + ' ' + r1(y - 13.4 * s) + 'q' + r1(-2 * s) + ' ' + r1(-3 * s) + ' ' + r1(-4.4 * s) + ' ' + r1(-2.2 * s) + '"/>';
    if (t === 'ox') out += '<path fill="none" stroke-width="' + r1(0.9 * s) + '" d="M' + r1(x + 8.2 * s) + ' ' + r1(y - 13.4 * s) + 'q' + r1(-1.2 * s) + ' ' + r1(-3 * s) + ' ' + r1(-3.4 * s) + ' ' + r1(-3 * s) + 'M' + r1(x + 10 * s) + ' ' + r1(y - 13.4 * s) + 'q' + r1(1.4 * s) + ' ' + r1(-3 * s) + ' ' + r1(3.4 * s) + ' ' + r1(-2.6 * s) + '"/>';
    if (t === 'lion') out += '<circle stroke="none" cx="' + r1(x + 7.6 * s) + '" cy="' + r1(y - 11 * s) + '" r="' + r1(3.4 * s) + '"/><path fill="none" stroke-width="' + r1(0.9 * s) + '" d="M' + r1(x - 6.4 * s) + ' ' + r1(y - 7 * s) + 'q' + r1(-3 * s) + ' ' + r1(1 * s) + ' ' + r1(-3.4 * s) + ' ' + r1(4 * s) + '"/>';
    if (t === 'deer') out += '<path fill="none" stroke-width="' + r1(0.8 * s) + '" d="M' + r1(x + 8.6 * s) + ' ' + r1(y - 13.4 * s) + 'l' + r1(-1 * s) + ' ' + r1(-5 * s) + 'l' + r1(-2 * s) + ' ' + r1(-1.4 * s) + 'M' + r1(x + 7.6 * s) + ' ' + r1(y - 16.6 * s) + 'l' + r1(2 * s) + ' ' + r1(-1.6 * s) + '"/>';
    return out + '</g>';
  }

  function well(x, y, s, fill) {
    return '<g fill="' + fill + '"><path d="M' + r1(x - 9 * s) + ' ' + y + 'L' + r1(x - 8 * s) + ' ' + r1(y - 8 * s) + 'L' + r1(x + 8 * s) + ' ' + r1(y - 8 * s) + 'L' + r1(x + 9 * s) + ' ' + y + 'Z"/>' +
      '<rect x="' + r1(x - 9.4 * s) + '" y="' + r1(y - 10 * s) + '" width="' + r1(18.8 * s) + '" height="' + r1(2.6 * s) + '" rx="' + r1(1 * s) + '"/>' +
      '<path d="M' + r1(x + 6 * s) + ' ' + r1(y - 10 * s) + 'V' + r1(y - 22 * s) + 'H' + r1(x - 8 * s) + '" fill="none" stroke="' + fill + '" stroke-width="' + r1(1.3 * s) + '"/></g>';
  }

  // Jacob's stairway: steps rising to the right, with small figures of light on it
  function stairway(x, y, s, fill, light) {
    let out = '<path d="M' + x + ' ' + y + 'L' + r1(x + 60 * s) + ' ' + r1(y - 80 * s) + 'M' + r1(x + 13 * s) + ' ' + y + 'L' + r1(x + 73 * s) + ' ' + r1(y - 80 * s) + '" fill="none" stroke="' + fill + '" stroke-width="' + r1(0.8 * s) + '" opacity="0.55"/>';
    for (let i = 0; i < 10; i++) out += '<rect x="' + r1(x + i * 6 * s) + '" y="' + r1(y - i * 8 * s) + '" width="' + r1(13 * s) + '" height="' + r1(2.4 * s) + '" fill="' + fill + '" opacity="' + r1(0.95 - i * 0.04) + '"/>';
    return out + person(x + 24 * s, y - 24 * s, 17, light) + person(x + 42 * s, y - 48 * s, 15, light) + person(x + 54 * s, y - 64 * s, 13, light);
  }

  function wagon(x, y, s, fill) {
    return '<g fill="' + fill + '"><rect x="' + r1(x - 12 * s) + '" y="' + r1(y - 9 * s) + '" width="' + r1(24 * s) + '" height="' + r1(5 * s) + '"/>' +
      '<path d="M' + r1(x - 10 * s) + ' ' + r1(y - 9 * s) + 'Q' + x + ' ' + r1(y - 21 * s) + ' ' + r1(x + 10 * s) + ' ' + r1(y - 9 * s) + 'Z"/>' +
      '<circle cx="' + r1(x - 7 * s) + '" cy="' + r1(y - 3.4 * s) + '" r="' + r1(3.4 * s) + '"/><circle cx="' + r1(x + 7 * s) + '" cy="' + r1(y - 3.4 * s) + '" r="' + r1(3.4 * s) + '"/>' +
      '<rect x="' + r1(x + 12 * s) + '" y="' + r1(y - 7 * s) + '" width="' + r1(9 * s) + '" height="' + r1(1 * s) + '"/></g>';
  }

  // a city wall with two towers and a gate; `lit` is the colour of the gate and windows
  function wall(x, y, s, fill, lit) {
    const w = 70 * s;
    let bat = '';
    for (let i = 0; i < 9; i++) bat += '<rect x="' + r1(x - w / 2 + i * (w / 9)) + '" y="' + r1(y - 23 * s) + '" width="' + r1(w / 18) + '" height="' + r1(3 * s) + '"/>';
    return '<g fill="' + fill + '"><rect x="' + r1(x - w / 2) + '" y="' + r1(y - 20 * s) + '" width="' + r1(w) + '" height="' + r1(20 * s) + '"/>' + bat +
      '<rect x="' + r1(x - w / 2 - 4 * s) + '" y="' + r1(y - 32 * s) + '" width="' + r1(12 * s) + '" height="' + r1(32 * s) + '"/><rect x="' + r1(x + w / 2 - 8 * s) + '" y="' + r1(y - 32 * s) + '" width="' + r1(12 * s) + '" height="' + r1(32 * s) + '"/></g>' +
      '<path d="M' + r1(x - 6 * s) + ' ' + y + 'V' + r1(y - 11 * s) + 'A' + r1(6 * s) + ' ' + r1(6 * s) + ' 0 0 1 ' + r1(x + 6 * s) + ' ' + r1(y - 11 * s) + 'V' + y + 'Z" fill="' + (lit || '#0b1f1b') + '"/>' +
      '<rect x="' + r1(x - w / 2 - 1 * s) + '" y="' + r1(y - 26 * s) + '" width="' + r1(2.6 * s) + '" height="' + r1(4 * s) + '" fill="' + (lit || '#0b1f1b') + '"/><rect x="' + r1(x + w / 2 - 5 * s) + '" y="' + r1(y - 26 * s) + '" width="' + r1(2.6 * s) + '" height="' + r1(4 * s) + '" fill="' + (lit || '#0b1f1b') + '"/>';
  }

  function columns(x, y, s, fill, count, gap) {
    let out = '<g fill="' + fill + '">';
    for (let i = 0; i < count; i++) {
      const cx = x + i * gap * s;
      out += '<rect x="' + r1(cx - 2.6 * s) + '" y="' + r1(y - 46 * s) + '" width="' + r1(5.2 * s) + '" height="' + r1(46 * s) + '"/><rect x="' + r1(cx - 4.6 * s) + '" y="' + r1(y - 49 * s) + '" width="' + r1(9.2 * s) + '" height="' + r1(3.4 * s) + '"/><rect x="' + r1(cx - 4 * s) + '" y="' + r1(y - 2.4 * s) + '" width="' + r1(8 * s) + '" height="' + r1(2.4 * s) + '"/>';
    }
    return out + '</g>';
  }

  function sheaf(x, y, s, color) {
    let out = '<g stroke="' + color + '" stroke-width="' + r1(0.9 * s) + '" stroke-linecap="round" fill="none">';
    for (let i = -3; i <= 3; i++) out += '<path d="M' + x + ' ' + y + 'L' + r1(x + i * 2.2 * s) + ' ' + r1(y - 13 * s) + '"/>';
    return out + '<path d="M' + r1(x - 3 * s) + ' ' + r1(y - 4 * s) + 'H' + r1(x + 3 * s) + '" stroke-width="' + r1(1.5 * s) + '"/></g>';
  }

  function pot(x, y, s, fill) {
    return '<path d="M' + r1(x - 6 * s) + ' ' + r1(y - 8 * s) + 'Q' + r1(x - 7 * s) + ' ' + y + ' ' + x + ' ' + y + 'Q' + r1(x + 7 * s) + ' ' + y + ' ' + r1(x + 6 * s) + ' ' + r1(y - 8 * s) + 'Z" fill="' + fill + '"/>' +
      '<ellipse cx="' + x + '" cy="' + r1(y - 8 * s) + '" rx="' + r1(6.4 * s) + '" ry="' + r1(1.5 * s) + '" fill="' + fill + '"/>';
  }

  // a figure lying on the ground, head to the left
  function lying(x, y, s, fill) {
    return '<g fill="' + fill + '"><ellipse cx="' + x + '" cy="' + r1(y - 3 * s) + '" rx="' + r1(14 * s) + '" ry="' + r1(3.4 * s) + '"/><circle cx="' + r1(x - 17 * s) + '" cy="' + r1(y - 3.6 * s) + '" r="' + r1(3.4 * s) + '"/></g>';
  }

  // a figure seated on the ground, drawn from its seat (x, y)
  function seated(x, y, h, fill) {
    return '<g fill="' + fill + '"><path d="M' + r1(x - 0.24 * h) + ' ' + y + 'L' + r1(x - 0.16 * h) + ' ' + r1(y - 0.5 * h) + 'Q' + x + ' ' + r1(y - 0.62 * h) + ' ' + r1(x + 0.16 * h) + ' ' + r1(y - 0.5 * h) + 'L' + r1(x + 0.26 * h) + ' ' + y + 'Z"/><circle cx="' + x + '" cy="' + r1(y - 0.68 * h) + '" r="' + r1(0.1 * h) + '"/></g>';
  }

  const api = { kit: { svg, mix, rng, sky, glow, ridge, range, stars, rays, rain, person, sheep, camel, tent, tree, palm, altar, ark, tower, pyramid, grain, flame, mist, P, S, hill, land, scene, cloud, moon, bird, fish, beast, well, stairway, wagon, wall, columns, sheaf, pot, lying, seated } };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
