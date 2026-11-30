(function () {
  // The thirteen scenes of Judges, three of them landmark pictures, drawn with data/scene-kit.js. Each is 320 x 180, keyed by moment id. No faces and no
  // lettering; violence is shown by implication (an empty tent, a fallen house, smoke) and nobody lies down.
  const { k, P, mx, n, INK, L, far, crowd, spears, heap, smoke, fire, city, mound, scene, landmark } = (typeof module !== 'undefined' ? require('./scene-kit.js') : window.BT).sceneKit;
  const night = { sky: k.S.night, stars: [31, 70, [0, 0, 320, 90]] };

  const notTaken = () => scene('land-not-taken', {
    sky: k.S.dusk, light: { x: 250, y: 86, r: 80, c: P.ember }, back: far() + k.wall(236, 118, 1.1, mx(P.deep, P.haze, 0.25), P.gold) + k.wall(90, 112, 0.7, mx(P.deep, P.haze, 0.4), P.gold),
    ground: [L(122, mx(P.clay, P.green, 0.5), 2)], mid: k.altar(160, 136, 1.2, P.deep) + k.tree(188, 138, 0.9, P.deep) + crowd(40, 160, 8, 13, 24, INK) + k.person(170, 164, 34, P.cream, { armUp: true }),
    fore: [L(172, P.ink, 2, 1)], front: crowd(220, 176, 5, 15, 26, P.ink)
  });
  const ehud = () => scene('othniel-and-ehud', {
    sky: k.S.day, light: { x: 60, y: 60, r: 80, c: P.gold }, back: far(), ground: [L(124, mx(P.mid, P.green, 0.4), 2)],
    mid: '<path d="M60 180Q130 150 190 152T320 138V158Q230 166 180 176Z" fill="' + mx(P.haze, P.mid, 0.3) + '"/>' + k.palm(250, 140, 1.5, P.deep) + k.palm(276, 146, 1.2, P.deep) + k.palm(228, 138, 1, P.deep) + k.wall(270, 122, 0.8, mx(P.deep, P.haze, 0.3), P.gold),
    fore: [L(164, mx(P.clay, P.ink, 0.6), 4, 2)],
    front: k.person(92, 170, 50, P.ink, { armUp: true }) + '<path d="M104 120q12 -3 15 -14q1 -3 5 -3" fill="none" stroke="' + P.cream + '" stroke-width="2.6" stroke-linecap="round"/>' + crowd(20, 176, 4, 14, 26, P.ink) + spears(24, 156, 4, 14, 24, P.ink)
  });
  const deborah = () => landmark('deborah', {
    sky: [[0, '#0d1a1c'], [0.4, '#2c4a4a'], [0.7, '#7d8f78'], [1, P.gold]], light: { x: 160, y: 70, r: 90, c: P.cream, core: P.cream, rays: [-160, -20, 9, 130, 0.12] },
    back: k.cloud(80, 34, 1.8, '#2a3c40', 0.85) + k.cloud(226, 28, 2.1, '#22343a', 0.85) + '<path d="M70 126Q120 66 168 58Q214 70 262 126Z" fill="' + mx(P.mid, P.deep, 0.5) + '"/>' + k.rain(9, 50, P.mint, 0.35),
    ground: [L(124, mx(P.green, P.deep, 0.3), 2)],
    mid: '<path d="M0 150Q80 136 160 148T320 144V164Q220 158 150 168T0 168Z" fill="' + mx(P.haze, P.mid, 0.4) + '"/><path d="M20 152q30 -6 60 0M130 156q34 -6 70 0M230 152q30 -5 60 0" stroke="' + P.mint + '" stroke-width="1.5" fill="none"/>' +
      k.palm(112, 146, 2.6, P.deep) + k.person(128, 148, 36, P.ink, { armUp: true }) + crowd(172, 146, 6, 13, 24, INK) + spears(176, 128, 6, 13, 22, P.ink),
    fore: [L(174, P.ink, 2, 1)],
    front: '<g transform="translate(228 170) rotate(16)"><circle r="9" fill="none" stroke="' + P.deep + '" stroke-width="2.4"/><path d="M-9 0H9M0 -9V9" stroke="' + P.deep + '" stroke-width="1.4"/></g>'
  });
  const rockFire = () => scene('gideon-called', {
    sky: k.S.dusk, light: { x: 176, y: 112, r: 70, c: P.gold, core: P.cream }, back: far(), ground: [L(128, mx(P.clay, P.ink, 0.5), 2)],
    mid: k.tree(74, 148, 3, P.deep) + '<path d="M140 156L148 136L176 130L206 138L214 156Z" fill="' + mx(P.haze, P.ink, 0.55) + '"/>' + fire(176, 134, 3.4) + k.person(232, 158, 46, P.cream, { staff: true }) + k.seated(116, 162, 34, P.ink),
    fore: [L(172, P.ink, 2, 1)], front: k.pot(132, 174, 1, P.deep)
  });
  const fleece = () => {
    let wool = '';
    for (let i = 0; i < 15; i++) wool += '<circle cx="' + n(122 + (i % 5) * 19 + (i > 4 && i < 10 ? 8 : 0)) + '" cy="' + (132 + Math.floor(i / 5) * 9) + '" r="' + (11 - (i % 2)) + '" fill="' + mx(P.paper, P.sand, (i % 3) * 0.14) + '"/>';
    let dew = '';
    for (let i = 0; i < 14; i++) dew += '<circle cx="' + (116 + (i * 31) % 98) + '" cy="' + (126 + (i * 17) % 26) + '" r="1.7" fill="#ffffff"/>';
    return scene('gideons-fleece', {
      sky: k.S.dawn, light: { x: 250, y: 92, r: 80, c: P.gold, core: P.cream, rays: [-170, -10, 9, 120, 0.09] }, back: far(), ground: [L(112, mx(P.sand, P.clay, 0.4), 2)],
      mid: '<ellipse cx="160" cy="146" rx="112" ry="26" fill="' + mx(P.sand, P.cream, 0.4) + '"/>' + wool + dew + k.sheaf(54, 146, 1.6, P.gold) + k.sheaf(268, 144, 1.4, P.gold), fore: [L(172, P.ink, 2, 1)], front: k.person(262, 174, 44, P.ink)
    });
  };
  const threeHundred = () => {
    let ring = '';
    for (let i = 0; i < 15; i++) {
      const a = Math.PI * (1.06 + 0.88 * (i / 14));
      const x = n(160 + Math.cos(a) * 116);
      const y = n(176 + Math.sin(a) * 62);
      ring += k.person(x, y, 22, P.ink, { armUp: true }) + k.flame(n(x + 7), n(y - 23), 1.1, P.ember) + k.flame(n(x + 7), n(y - 23), 0.6, P.cream) + '<circle cx="' + n(x + 7) + '" cy="' + n(y - 27) + '" r="9" fill="' + P.ember + '" opacity="0.22"/>';
    }
    let tents = '';
    for (let i = 0; i < 9; i++) tents += k.tent(n(96 + (i % 5) * 32 + (i > 4 ? 16 : 0)), 152 + (i > 4 ? 14 : 0), 1.2, mx(P.deep, P.clay, 0.35));
    return landmark('threehundred', Object.assign({}, night, { light: { x: 160, y: 168, r: 110, c: P.ember }, back: far(mx(P.deep, P.haze, 0.2), P.deep), ground: [L(124, P.deep, 2), L(140, mx(P.deep, P.ink, 0.4), 2, 1)], mid: ring + tents, fore: [L(177, P.ink, 1, 1)] }));
  };
  const bramble = () => scene('abimelech-king', {
    sky: [[0, '#141414'], [0.5, '#4a4038'], [0.8, '#96683e'], [1, '#c98f3e']], back: far(mx(P.clay, P.ember, 0.3), P.deep) + k.tower(250, 128, 1.9, P.deep, 3) + smoke(250, 74, P.ink, 1.1, 0.6) + smoke(262, 78, '#2a2420', 0.8, 0.5),
    ground: [L(126, mx(P.clay, P.ink, 0.5), 2)],
    mid: k.tree(54, 152, 1.9, P.deep) + k.tree(96, 148, 1.5, P.green) + k.tree(130, 150, 1.2, mx(P.green, P.mid, 0.4)) +
      '<g stroke="' + P.ink + '" stroke-width="2" fill="none" stroke-linecap="round"><path d="M188 168q-16 -14 -10 -30M188 168q2 -22 14 -32M188 168q14 -8 26 -20M188 168q-20 -2 -30 -16M188 168q0 -14 -4 -26"/><path d="M180 148l-6 -3M184 144l7 -5M198 144l6 2M206 154l3 -7M168 156l-3 -7M192 156l8 2"/></g>' + fire(250, 128, 1.6),
    fore: [L(174, P.ink, 2, 1)]
  });
  const jephthah = () => scene('jephthahs-vow', {
    sky: k.S.dusk, light: { x: 160, y: 96, r: 96, c: P.gold, core: P.cream }, back: far(), ground: [L(126, mx(P.clay, P.ink, 0.35), 2)],
    mid: '<path d="M196 162V104H292V162Z" fill="' + P.deep + '"/><path d="M190 106H298V98H190Z" fill="' + P.ink + '"/><path d="M232 162V126Q244 112 256 126V162Z" fill="' + P.gold + '"/>' + k.person(218, 166, 36, P.cream, { armUp: true }) + '<circle cx="231" cy="126" r="5" fill="none" stroke="' + P.goldDeep + '" stroke-width="2"/>',
    fore: [L(166, mx(P.clay, P.ink, 0.65), 3, 2)], front: k.person(84, 172, 52, P.ink, { lean: -0.06 }) + crowd(20, 176, 3, 16, 28, P.ink) + spears(24, 152, 3, 16, 24, P.ink)
  });
  const manoah = () => scene('manoahs-flame', {
    sky: [[0, '#0b1a1c'], [0.5, '#54563c'], [0.8, P.ember], [1, P.gold]], light: { x: 160, y: 96, r: 110, c: P.gold, core: P.cream, rays: [-150, -30, 9, 150, 0.14] }, back: far(), ground: [L(136, mx(P.clay, P.ink, 0.55), 2)],
    mid: '<path d="M122 164L130 142L190 140L200 164Z" fill="' + mx(P.haze, P.ink, 0.6) + '"/><path d="M140 142Q128 96 152 60Q160 34 168 60Q192 98 180 142Z" fill="' + P.ember + '" opacity="0.75"/><path d="M148 142Q142 100 160 66Q178 102 172 142Z" fill="' + P.gold + '"/>' +
      k.person(160, 104, 52, P.cream, { armUp: true }) + k.seated(82, 168, 34, P.ink) + k.seated(234, 168, 34, P.ink), fore: [L(174, P.ink, 2, 1)]
  });
  const lehi = () => scene('samson-at-lehi', {
    sky: k.S.noon, light: { x: 70, y: 42, r: 70, c: P.cream, core: P.cream }, back: far(mx(P.sand, P.haze, 0.4), P.clay), ground: [L(124, mx(P.sand, P.clay, 0.4), 2)],
    mid: '<path d="M176 168L190 96L214 84L244 98L262 168Z" fill="' + mx(P.clay, P.ink, 0.35) + '"/><path d="M210 110Q220 122 216 168H232Q232 126 222 108Z" fill="' + mx(P.mint, P.mid, 0.2) + '"/><path d="M150 168Q220 152 300 168V180H140Z" fill="' + mx(P.haze, P.mid, 0.25) + '"/>' + heap(74, 152, 1.1, mx(P.clay, P.ink, 0.5)),
    fore: [L(172, mx(P.clay, P.ink, 0.6), 2, 1)], front: k.seated(168, 174, 46, P.ink) + '<path d="M96 170q10 -10 26 -6l4 -5l3 8q-14 4 -22 12Z" fill="' + P.paper + '"/>'
  });
  const pillars = () => {
    const col = (x, r) => '<g transform="rotate(' + r + ' ' + x + ' 160)"><rect x="' + (x - 11) + '" y="62" width="22" height="98" fill="' + mx(P.sand, P.clay, 0.35) + '"/><rect x="' + (x - 16) + '" y="54" width="32" height="9" fill="' + mx(P.sand, P.ink, 0.2) + '"/><rect x="' + (x - 15) + '" y="156" width="30" height="7" fill="' + mx(P.sand, P.ink, 0.35) + '"/><path d="M' + (x - 5) + ' 64V156M' + (x + 4) + ' 64V156" stroke="' + mx(P.sand, P.ink, 0.35) + '" stroke-width="1"/></g>';
    let blocks = '';
    [[92, 58, 16], [128, 40, -18], [190, 46, 24], [230, 60, -30], [160, 28, 8], [206, 84, 42], [114, 86, -36], [74, 92, 20], [248, 102, -12]].forEach((b, i) => {
      blocks += '<rect x="' + (b[0] - 11) + '" y="' + (b[1] - 6) + '" width="' + (22 - (i % 3) * 4) + '" height="12" fill="' + mx(P.clay, P.ink, (i % 3) * 0.14) + '" transform="rotate(' + b[2] + ' ' + b[0] + ' ' + b[1] + ')"/>';
    });
    return landmark('pillars', {
      sky: [[0, '#120e0c'], [0.5, '#4a3220'], [1, '#a8702e']], light: { x: 160, y: 108, r: 96, c: P.gold, core: P.cream },
      back: '<path d="M30 34L120 22L118 44L60 54ZM290 34L200 20L204 42L262 56Z" fill="' + mx(P.clay, P.ink, 0.45) + '"/>', ground: [L(158, mx(P.clay, P.ink, 0.5), 1)],
      mid: col(112, -9) + col(208, 9) + blocks + '<g stroke="' + P.ink + '" stroke-width="7" stroke-linecap="round"><path d="M156 116L124 108M164 116L196 108"/></g>' + k.person(160, 162, 62, P.ink), fore: [L(172, P.ink, 2, 1)],
      front: '<g fill="' + P.cream + '" opacity="0.22"><ellipse cx="100" cy="168" rx="40" ry="12"/><ellipse cx="216" cy="168" rx="44" ry="13"/></g>'
    });
  };
  const micah = () => scene('micahs-idol-and-dan', {
    sky: k.S.day, light: { x: 262, y: 50, r: 70, c: P.gold }, back: far() + mound(236, 122, 90, 60, mx(P.haze, P.mid, 0.5)) + city(246, 116, 0.6, mx(P.sand, P.deep, 0.4), P.gold, 8), ground: [L(122, mx(P.mid, P.green, 0.3), 2)],
    mid: '<path d="M30 160V106H112V160Z" fill="' + P.deep + '"/><path d="M24 108H118V100H24Z" fill="' + P.ink + '"/><rect x="60" y="120" width="26" height="40" fill="' + P.gold + '"/><path d="M68 158V138H78V158ZM69 136a4 4 0 1 1 8 0Z" fill="' + P.goldDeep + '"/>' + crowd(140, 158, 9, 13, 26, INK) + spears(144, 138, 9, 13, 22, P.ink),
    fore: [L(170, P.ink, 2, 1)], front: k.person(122, 174, 38, P.ink, { armUp: true })
  });
  const gibeah = () => scene('gibeah-and-benjamin', {
    sky: [[0, '#0e0e10'], [0.5, '#3a322e'], [0.8, '#8a5a34'], [1, '#b8803a']], back: far(mx(P.clay, P.ember, 0.2), P.deep) + mound(216, 130, 120, 58, mx(P.deep, P.ink, 0.3)) + city(216, 96, 0.8, P.ink, null, 14) + smoke(196, 78, '#1a1614', 1, 0.7) + smoke(232, 76, '#2a2420', 1.2, 0.6),
    ground: [L(132, mx(P.clay, P.ink, 0.6), 2)], mid: '<path d="M30 172V124H92V172Z" fill="' + P.ink + '"/><path d="M50 172V142H70V172Z" fill="' + mx(P.ember, P.ink, 0.3) + '"/><path d="M36 172H84" stroke="' + P.clay + '" stroke-width="3"/>',
    fore: [L(172, P.ink, 2, 1)], front: k.seated(150, 174, 30, P.ink) + k.seated(176, 175, 30, P.ink) + k.seated(202, 174, 30, P.ink)
  });

  const art = {
    'land-not-taken': notTaken(), 'othniel-and-ehud': ehud(), 'deborah-and-barak': deborah(), 'gideon-called': rockFire(), 'gideons-fleece': fleece(), 'gideons-three-hundred': threeHundred(),
    'abimelech-king': bramble(), 'jephthahs-vow': jephthah(), 'manoahs-flame': manoah(), 'samson-at-lehi': lehi(), 'samson-and-the-pillars': pillars(), 'micahs-idol-and-dan': micah(), 'gibeah-and-benjamin': gibeah()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
