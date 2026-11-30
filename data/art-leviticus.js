(function () {
  // Eight illustrations for Leviticus, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces: people are silhouettes.
  // Nothing violent is shown: the fire that falls on Nadab and Abihu is only a burst of light over an empty altar and two small censers.
  // The Day of Atonement is a landmark scene and lives in data/art-landmarks.js.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warm = mx(P.haze, P.gold, 0.3);
  const line = (d, w, c, op) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + (op || 1) + '"/>';
  const fence = (x0, x1, y, c) => { let o = ''; for (let x = x0; x <= x1; x += 14) o += '<rect x="' + x + '" y="' + (y - 12) + '" width="1.8" height="12" fill="' + c + '"/>'; return o + '<rect x="' + x0 + '" y="' + (y - 8) + '" width="' + (x1 - x0) + '" height="1.2" fill="' + c + '"/>'; };

  // Leviticus 1-7: an altar with a small flame and a thread of smoke, a lamb waiting, a sheaf of grain, a man standing back
  function offerings() {
    return sc('offerings', {
      sky: [[0, P.green], [0.4, P.mid], [0.7, P.haze], [0.9, P.cream], [1, P.gold]],
      light: { x: 238, y: 92, r: 80, c: P.gold, core: P.cream },
      hills: [[H(112, 4), H(124, 3, 1)], warm, P.green],
      ground: [L(142, mx(P.sand, P.clay, 0.5), 1.5)],
      mid: fence(26, 150, 152, P.ink) + line('M178 130Q170 116 180 104Q190 92 180 76', 2, P.haze, 0.55) + k.altar(178, 154, 2.2, P.ink, P.ember) +
        k.sheep(108, 158, 1.5, P.ink) + k.sheaf(70, 160, 1.3, P.ink) + k.person(236, 158, 32, P.ink, { lean: -0.04 }),
      fore: [L(170, mx(P.clay, P.ink, 0.6), 2, 1)]
    });
  }

  // Leviticus 8-9: a shaft of fire comes down on the altar before the tent, and the people bow low
  function priestsOrdained() {
    return sc('priests-ordained', {
      sky: [[0, '#06161a'], [0.5, P.deep], [0.85, P.green], [1, P.mid]],
      stars: [11, 36, [0, 0, 320, 60]],
      light: { x: 160, y: 138, r: 96, c: P.ember },
      back: '<path d="M140 0L150 128H170L180 0Z" fill="' + P.gold + '" opacity="0.28"/><path d="M152 0L156 128H164L168 0Z" fill="' + P.cream + '" opacity="0.5"/>' + k.tent(60, 148, 2.2, P.ink) + k.tent(262, 148, 2, P.ink),
      ground: [L(148, mx(P.green, P.deep, 0.6), 1.5)],
      mid: k.altar(160, 156, 2.4, P.ink, P.gold) + k.person(104, 160, 26, P.ink, { lean: 0.32 }) + k.person(126, 162, 24, P.ink, { lean: 0.34 }) +
        k.person(196, 162, 24, P.ink, { lean: -0.34 }) + k.person(218, 160, 26, P.ink, { lean: -0.32 }),
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Leviticus 10: an altar flashes with light, two small censers stand empty on the ground, and one man stands apart with his head bowed
  function nadabAndAbihu() {
    const censer = (x) => k.pot(x, 160, 0.9, P.ink) + line('M' + x + ' 150Q' + (x - 4) + ' 140 ' + x + ' 132Q' + (x + 4) + ' 124 ' + x + ' 116', 1.2, P.haze, 0.5);
    return sc('nadab-and-abihu', {
      sky: [[0, '#140e14'], [0.45, '#3a2030'], [0.78, '#8a4a3a'], [1, P.ember]],
      light: { x: 150, y: 128, r: 90, c: P.cream, core: P.cream },
      hills: [[H(114, 4), H(126, 3, 1)], mx(P.haze, P.ember, 0.3), P.deep],
      ground: [L(146, mx(P.clay, P.ink, 0.55), 1.5)],
      mid: k.tent(60, 154, 2.4, P.ink) + k.altar(150, 154, 2, P.ink, P.cream) + k.rays(150, 130, -150, -30, 9, 66, P.cream, 0.2) + censer(106) + censer(124) +
        k.person(250, 160, 34, P.ink, { lean: 0.07 }),
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Leviticus 11-15: tents behind, an ox, a fish in a pool and a bird, and one person washing at the pool apart from the camp
  function cleanAndUnclean() {
    const pool = '<ellipse cx="226" cy="154" rx="46" ry="9" fill="' + P.mid + '" opacity="0.85"/><ellipse cx="226" cy="154" rx="30" ry="5" fill="' + P.haze + '" opacity="0.5"/>';
    let tents = '';
    for (let i = 0; i < 5; i++) tents += k.tent(26 + i * 24, 132, 0.8, P.ink, i === 2 ? P.ember : null);
    return sc('clean-and-unclean', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
      light: { x: 268, y: 60, r: 70, c: P.gold, core: P.cream },
      hills: [[H(108, 3)], warm, P.green],
      ground: [L(138, mx(P.green, P.deep, 0.35), 1.5)],
      mid: tents + pool + k.fish(214, 154, 1.1, P.ink) + k.bird(250, 70, 1.4, P.ink) + k.beast(86, 160, 1.6, P.ink, 'ox') + k.person(262, 152, 26, P.ink, { lean: 0.16 }),
      fore: [L(170, mx(P.green, P.ink, 0.7), 2, 1)]
    });
  }

  // Leviticus 17-20: a field of grain with its corner left standing, and two people gathering what was left for them
  function holyLiving() {
    const r = k.rng(31);
    let stalks = '';
    for (let i = 0; i < 26; i++) stalks += k.grain(24 + i * 8 + Math.round(r() * 3), 156 + Math.round(r() * 4), 0.9, P.goldDeep);
    let corner = '';
    for (let i = 0; i < 7; i++) corner += k.grain(256 + i * 7, 150 + (i % 2) * 3, 1.1, P.goldDeep);
    return sc('holy-living', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 70, y: 70, r: 80, c: P.gold, core: P.cream },
      hills: [[H(112, 4), H(124, 3, 1)], warm, P.green],
      ground: [L(140, mx(P.sand, P.clay, 0.45), 1.5)],
      mid: stalks + corner + k.person(120, 160, 30, P.ink, { lean: 0.3 }) + k.person(196, 162, 26, P.ink, { lean: 0.32 }),
      fore: [L(172, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  // Leviticus 21-24: a lampstand of seven flames beside a table of bread, in the warm dark inside the tent
  function priestsFeastsLamp() {
    let arms = '';
    for (let i = 1; i <= 3; i++) {
      const w = i * 13;
      arms += line('M160 140Q' + (160 - w) + ' 140 ' + (160 - w) + ' ' + (104 - i * 0) + '', 2.2, P.goldDeep) + line('M160 140Q' + (160 + w) + ' 140 ' + (160 + w) + ' 104', 2.2, P.goldDeep);
    }
    let flames = k.flame(160, 100, 1.1, P.cream);
    for (let i = 1; i <= 3; i++) flames += k.flame(160 - i * 13, 102, 1.1, P.cream) + k.flame(160 + i * 13, 102, 1.1, P.cream);
    let loaves = '';
    for (let i = 0; i < 6; i++) loaves += '<rect x="' + (232 + (i % 2) * 12) + '" y="' + (142 - Math.floor(i / 2) * 5) + '" width="20" height="4.4" rx="1.6" fill="' + P.gold + '"/>';
    return sc('priests-feasts-lamp', {
      sky: [[0, '#120d08'], [0.6, '#2a1c0e'], [1, '#6a4a22']],
      light: { x: 160, y: 108, r: 110, c: P.gold },
      back: '<rect x="0" y="150" width="320" height="30" fill="' + P.ink + '"/>',
      mid: line('M160 142V104', 2.6, P.goldDeep) + '<rect x="146" y="140" width="28" height="5" fill="' + P.goldDeep + '"/>' + arms + flames +
        '<rect x="226" y="146" width="40" height="3" fill="' + P.clay + '"/><rect x="232" y="148" width="3" height="20" fill="' + P.clay + '"/><rect x="257" y="148" width="3" height="20" fill="' + P.clay + '"/>' + loaves
    });
  }

  // Leviticus 25: a ram's horn raised on a hill at first light, and families walking home across the fields
  function jubileeAndBlessings() {
    const horn = '<path d="M196 70Q214 60 220 78Q222 94 208 100" fill="none" stroke="' + P.ink + '" stroke-width="4.2" stroke-linecap="round"/><path d="M196 70Q188 68 184 74" fill="none" stroke="' + P.ink + '" stroke-width="2.2" stroke-linecap="round"/>';
    const home = [[60, 154, 24], [80, 156, 20], [100, 153, 26]].map((p) => k.person(p[0], p[1], p[2], P.ink, { carry: true })).join('');
    return sc('jubilee-and-blessings', {
      sky: [[0, P.green], [0.35, P.mid], [0.6, P.haze], [0.78, P.cream], [1, P.gold]],
      light: { x: 112, y: 112, r: 100, c: P.gold, core: P.cream, rays: [-170, -10, 13, 150, 0.1] },
      hills: [[H(114, 4), H(126, 3, 1)], warm, P.green],
      ground: [L(142, mx(P.green, P.deep, 0.3), 1.5)],
      mid: '<path d="M170 150Q196 92 244 96Q262 120 270 150Z" fill="' + P.ink + '"/>' + k.person(210, 106, 26, P.ink, { armUp: true }) + horn + home + k.sheaf(140, 160, 1.2, P.ink),
      fore: [L(170, mx(P.green, P.ink, 0.7), 2, 1)]
    });
  }

  // Leviticus 27: sheep passing one by one under a man's staff, every tenth one marked, and a pot of oil beside them
  function vowsAndTithes() {
    let flock = '';
    for (let i = 0; i < 8; i++) flock += k.sheep(40 + i * 24, 158 + (i % 2) * 2, 1.2, i === 5 ? P.goldDeep : P.ink);
    return sc('vows-and-tithes', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
      light: { x: 256, y: 66, r: 70, c: P.gold, core: P.cream },
      hills: [[H(110, 4), H(122, 3, 1)], warm, P.green],
      ground: [L(142, mx(P.sand, P.clay, 0.5), 1.5)],
      mid: flock + k.person(250, 156, 34, P.ink, { staff: true }) + line('M232 122L232 160', 1.6, P.ink) + k.pot(284, 160, 1.2, P.ink) + k.sheaf(20, 160, 1, P.ink),
      fore: [L(172, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  const art = {
    offerings: offerings(), 'priests-ordained': priestsOrdained(), 'nadab-and-abihu': nadabAndAbihu(), 'clean-and-unclean': cleanAndUnclean(),
    'holy-living': holyLiving(), 'priests-feasts-lamp': priestsFeastsLamp(), 'jubilee-and-blessings': jubileeAndBlessings(), 'vows-and-tithes': vowsAndTithes()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
