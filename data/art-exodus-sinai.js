(function () {
  // Six illustrations for Exodus 15-24, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces: people are
  // silhouettes, and nothing violent is shown (the battle with Amalek is a haze of dust in the distance).
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warm = mx(P.haze, P.gold, 0.3);
  const line = (d, w, c, op) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + (op || 1) + '"/>';

  // Exodus 15-16: white flakes on the ground at dawn, people stooping to gather, and birds low in the sky
  function bitterWaterManna() {
    const r = k.rng(21);
    let flakes = '';
    for (let i = 0; i < 70; i++) flakes += '<ellipse cx="' + Math.round(r() * 320) + '" cy="' + (142 + Math.round(r() * 22)) + '" rx="1.3" ry="0.7" fill="' + P.cream + '" opacity="0.85"/>';
    const quail = [[40, 40], [66, 52], [92, 34], [120, 58], [148, 44], [178, 30]].map((p) => k.bird(p[0], p[1], 1.1, P.ink)).join('');
    return sc('bitter-water-manna', {
      sky: [[0, P.green], [0.4, P.mid], [0.7, P.haze], [0.9, P.cream], [1, P.gold]],
      light: { x: 250, y: 100, r: 80, c: P.gold, core: P.cream },
      hills: [[H(110, 4), H(122, 3, 1)], warm, P.green],
      back: quail,
      ground: [L(138, mx(P.sand, P.clay, 0.35), 1.5)],
      mid: flakes + k.tent(60, 146, 1.2, P.ink) + k.pot(150, 160, 1, P.ink) +
        k.person(106, 154, 28, P.ink, { lean: 0.14 }) + k.person(190, 156, 26, P.ink, { lean: 0.16 }) + k.person(224, 154, 28, P.ink, { lean: 0.12 }),
      fore: [L(170, mx(P.clay, P.ink, 0.6), 2, 1)]
    });
  }

  // Exodus 17: water from a rock, and a man on a hill whose arms are held up while the fight is a cloud of dust far off
  function rockAndAmalek() {
    const hill = '<path d="M176 162Q232 84 296 162Z" fill="' + P.ink + '"/>';
    const rock = '<path d="M30 162Q26 128 56 122Q86 120 92 162Z" fill="' + P.ink + '"/>';
    const water = line('M90 152Q110 156 132 154Q150 152 168 160', 3, P.cream, 0.8) + line('M92 158Q112 161 136 160', 1.6, P.cream, 0.5);
    const far = [108, 122, 138, 152].map((x, i) => k.person(x, 142 + (i % 2) * 2, 9, P.ink)).join('');
    return sc('rock-and-amalek', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 60, y: 56, r: 72, c: P.gold, core: P.cream },
      hills: [[H(112, 4), H(124, 3, 1)], mx(P.haze, P.sand, 0.4), P.clay],
      ground: [L(144, mx(P.sand, P.clay, 0.5), 1.5)],
      mid: k.cloud(130, 124, 2.6, P.haze, 0.55) + far + rock + water + hill +
        k.person(236, 124, 28, P.ink, { armUp: true }) + k.seated(212, 138, 20, P.ink) + k.seated(260, 138, 20, P.ink),
      fore: [L(170, mx(P.clay, P.ink, 0.6), 2, 1)]
    });
  }

  // Exodus 18: a tent at the foot of the mountain, a man seated, and a line of people waiting their turn
  function jethrosAdvice() {
    const queue = [186, 204, 222, 240].map((x, i) => k.person(x, 154 + (i % 2) * 2, 24, P.ink, { staff: i === 3 })).join('');
    return sc('jethros-advice', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
      light: { x: 268, y: 70, r: 70, c: P.gold, core: P.cream },
      hills: [[H(112, 3)], warm, P.green],
      back: '<path d="M70 132L130 60L170 84L210 56L260 132Z" fill="' + mx(P.haze, P.green, 0.5) + '"/>',
      ground: [L(142, mx(P.green, P.deep, 0.35), 1.5)],
      mid: k.tent(84, 152, 2.2, P.ink, P.ember) + k.seated(150, 154, 26, P.ink) + k.person(126, 156, 30, P.ink, { staff: true }) + queue,
      fore: [L(168, P.ink, 2, 1)]
    });
  }

  // Exodus 19: a camp spread across the plain under a mountain that has a cloud and a glow at its top
  function arrivalAtSinai() {
    let tents = '';
    for (let i = 0; i < 14; i++) tents += k.tent(24 + i * 21 + (i % 2) * 6, 152 + (i % 3) * 4, 0.6 + (i % 3) * 0.12, P.ink, i % 3 === 0 ? P.ember : null);
    return sc('arrival-at-sinai', {
      sky: [[0, '#06161a'], [0.5, P.deep], [0.85, P.green], [1, P.mid]],
      stars: [3, 40, [0, 0, 320, 70]],
      light: { x: 206, y: 52, r: 86, c: P.ember },
      back: '<path d="M120 144L190 40L222 58L262 144Z" fill="' + P.deep + '"/><path d="M190 40L222 58L262 144L206 144Z" fill="' + P.ink + '" opacity="0.5"/>',
      ground: [L(144, mx(P.green, P.deep, 0.6), 1.5)],
      mid: k.cloud(206, 48, 2.6, P.cream, 0.7) + tents,
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Exodus 21-23: an altar of plain earth with a scroll resting on it, among an ox, a goat and a sheaf of grain
  function covenantLaws() {
    const scroll = '<rect x="146" y="119" width="30" height="10" rx="5" fill="' + P.cream + '"/>' + line('M152 123H170M152 126H166', 1, P.goldDeep);
    return sc('covenant-laws', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 270, y: 56, r: 70, c: P.gold, core: P.cream },
      hills: [[H(114, 3), H(124, 3, 1)], warm, P.green],
      ground: [L(140, mx(P.green, P.deep, 0.35), 1.5)],
      mid: k.altar(161, 152, 2.2, P.ink, null) + scroll + k.beast(76, 158, 1.3, P.ink, 'ox') + k.beast(246, 158, 1.2, P.ink, 'goat') + k.sheaf(290, 158, 1.1, P.ink),
      fore: [L(170, P.ink, 2, 1)]
    });
  }

  // Exodus 24: an altar ringed by twelve pillars below the mountain, smoke rising, a glow at the summit
  function covenantSealed() {
    let pillars = '';
    for (let i = 0; i < 6; i++) {
      const h = 18 + (i % 3) * 3;
      pillars += '<rect x="' + (60 + i * 14) + '" y="' + (152 - h) + '" width="6" height="' + h + '" fill="' + mx(P.haze, P.ink, 0.5) + '"/>' +
        '<rect x="' + (190 + i * 14) + '" y="' + (152 - h) + '" width="6" height="' + h + '" fill="' + mx(P.haze, P.ink, 0.5) + '"/>';
    }
    const watchers = [30, 44, 284, 298].map((x, i) => k.person(x, 156 + (i % 2) * 2, 24 - (i % 2) * 2, P.ink)).join('');
    return sc('covenant-sealed', {
      sky: [[0, '#06161a'], [0.5, P.deep], [0.85, P.green], [1, P.mid]],
      stars: [8, 36, [0, 0, 320, 60]],
      light: { x: 172, y: 44, r: 80, c: P.ember },
      back: '<path d="M70 134L150 30L196 48L270 134Z" fill="' + P.deep + '"/>',
      ground: [L(142, mx(P.green, P.deep, 0.6), 1.5)],
      mid: k.cloud(172, 40, 2.6, P.cream, 0.65) + line('M160 124C152 106 170 94 160 72', 3, P.cream, 0.55) + pillars + k.altar(160, 152, 1.9, P.ink, P.ember) + watchers,
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  const art = {
    'bitter-water-manna': bitterWaterManna(), 'rock-and-amalek': rockAndAmalek(), 'jethros-advice': jethrosAdvice(),
    'arrival-at-sinai': arrivalAtSinai(), 'covenant-laws': covenantLaws(), 'covenant-sealed': covenantSealed()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
