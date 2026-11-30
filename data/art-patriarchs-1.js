(function () {
  // Eight illustrations: the world before the flood, Cain and Abel, and the first stories of Abraham's family (Genesis 4-24),
  // drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No violence is shown, and no faces: people are silhouettes.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warmHaze = mx(P.haze, P.gold, 0.3);
  const smoke = (d, w, op) => '<path d="' + d + '" fill="none" stroke="' + P.cream + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + op + '"/>';

  // Genesis 5-6: a settled, busy world under a darkening sky, and one man who stands apart
  function beforeFlood() {
    return sc('before-flood', {
      sky: [[0, '#071d1a'], [0.45, P.green], [0.75, '#6a8a7a'], [1, P.gold]],
      light: { x: 252, y: 114, r: 72, c: P.ember },
      back: k.cloud(60, 30, 2.4, P.deep, 0.7) + k.cloud(170, 20, 2, P.deep, 0.6) + k.cloud(280, 40, 1.8, P.deep, 0.55),
      hills: [[H(106, 4), H(118, 3, 1)], mx(P.haze, P.ember, 0.2), P.green],
      ground: [L(134, mx(P.green, P.deep, 0.5), 2)],
      mid: k.wall(122, 134, 1, P.deep, P.ember) + k.tent(52, 136, 1, P.deep, P.ember) + k.tent(206, 136, 0.9, P.deep, P.ember),
      fore: [L(158, P.ink, 2, 1)],
      front: k.person(268, 160, 38, P.ink, { staff: true })
    });
  }

  // Genesis 4: two altars. One smoke rises; the other stays low. Nothing else is shown.
  function cainAbel() {
    return sc('cain-abel', {
      sky: [[0, P.deep], [0.5, P.green], [0.8, P.haze], [1, P.cream]],
      light: { x: 276, y: 106, r: 80, c: P.ember, core: P.cream },
      hills: [[H(108, 4), H(120, 3, 1)], warmHaze, P.green],
      ground: [L(148, mx(P.green, P.deep, 0.4), 2)],
      mid: smoke('M104 128C96 106 114 90 102 66C96 52 104 40 100 28', 3.4, 0.75) + smoke('M104 128C100 110 108 98 102 84', 1.6, 0.45) +
        smoke('M214 128C222 122 232 126 244 120C254 116 262 118 270 114', 3.2, 0.4) +
        k.altar(104, 150, 1.7, P.ink, P.ember) + k.altar(214, 150, 1.7, P.ink, null) +
        k.person(66, 152, 26, P.ink, { armUp: true }) + k.person(252, 152, 26, P.ink, { lean: -0.16 }),
      fore: [L(164, P.ink, 2, 1)]
    });
  }

  // Genesis 14: Melchizedek, the king of Salem, meets Abram with bread and wine. Lot is home again.
  function lotMelchizedek() {
    return sc('lot-melchizedek', {
      sky: k.S.dawn,
      light: { x: 236, y: 76, r: 95, core: P.cream },
      hills: [[H(100, 4), H(112, 3, 1)], warmHaze, P.green],
      back: k.wall(244, 118, 0.8, mx(P.haze, P.deep, 0.35), P.gold),
      ground: [L(126, mx(P.mid, P.green, 0.5), 3)],
      mid: k.camel(34, 130, 0.5, P.deep) + k.camel(56, 132, 0.55, P.deep) +
        '<g fill="' + P.ink + '"><rect x="146" y="141" width="34" height="3"/><rect x="149" y="144" width="3" height="8"/><rect x="174" y="144" width="3" height="8"/></g>' +
        '<ellipse cx="156" cy="139.6" rx="5" ry="2.2" fill="' + P.gold + '"/><rect x="169" y="134.6" width="4" height="6" rx="1" fill="' + P.gold + '"/>' +
        k.person(108, 154, 46, P.ink, { staff: true }) + k.person(212, 154, 50, P.ink, { armUp: true }),
      fore: [L(166, P.ink, 2, 1)]
    });
  }

  // Genesis 16 and 21: Hagar and her son in the desert, and the light on the well God shows her
  function hagarIshmael() {
    return sc('hagar-ishmael', {
      sky: [[0, P.mid], [0.4, P.haze], [0.7, P.cream], [1, P.sand]],
      light: { x: 206, y: -12, r: 130, c: P.cream, rays: [64, 116, 9, 190, 0.12] },
      ground: [L(118, mx(P.sand, P.haze, 0.4), 4), L(136, P.sand, 3, 1), L(154, mx(P.sand, P.clay, 0.5), 3, 2)],
      mid: '<path d="M200 0L212 0L236 140L186 140Z" fill="' + P.cream + '" opacity="0.2"/>' + k.well(210, 148, 1.5, P.clay) +
        k.seated(112, 156, 42, P.ink) + k.seated(144, 158, 24, P.ink),
      fore: [L(168, mx(P.clay, P.deep, 0.5), 2, 3)]
    });
  }

  // Genesis 18: three visitors at Abraham's tent under the great trees, in the heat of the day
  function promiseOfIsaac() {
    return sc('promise-of-isaac', {
      sky: k.S.noon,
      light: { x: 58, y: 28, r: 90, c: P.cream },
      hills: [[H(104, 4), H(116, 3, 1)], P.haze, P.green],
      ground: [L(126, mx(P.mid, P.sand, 0.4), 3), L(144, mx(P.sand, P.green, 0.5), 2, 1)],
      mid: k.tent(66, 148, 1.7, mx(P.sand, P.clay, 0.4), P.deep) + k.seated(112, 152, 28, P.ink) +
        k.tree(226, 142, 2.3, mx(P.green, P.deep, 0.5)) + k.glow('sc-promiseofisaac-vis', 216, 124, 30, P.gold, null) +
        k.person(190, 154, 44, P.ink) + k.person(216, 154, 50, P.ink) + k.person(242, 154, 44, P.ink),
      fore: [L(168, P.ink, 2, 2)]
    });
  }

  // Genesis 19: the cities on the plain burn behind, and a few small figures walk away toward the hills
  function sodomDestroyed() {
    const fires = [[168, 124], [182, 122], [236, 126], [250, 124], [206, 120]].map((f) => k.flame(f[0], f[1], 1.6, P.ember)).join('');
    return sc('sodom-destroyed', {
      sky: [[0, '#1a0f0a'], [0.35, '#5a2a1a'], [0.65, '#c4622a'], [0.85, P.ember], [1, P.gold]],
      light: { x: 210, y: 118, r: 100, c: P.ember },
      back: k.cloud(180, 46, 3.2, '#2a1410', 0.85) + k.cloud(262, 28, 2.6, '#2a1410', 0.8) + k.cloud(96, 36, 2.4, '#2a1410', 0.7),
      hills: [[H(112, 3), H(122, 3, 1)], mx(P.ember, P.deep, 0.5), P.deep],
      ground: [L(130, mx(P.deep, P.ink, 0.5), 1.5)],
      mid: k.wall(192, 130, 0.9, P.ink, P.ember) + k.wall(258, 132, 0.6, P.ink, P.ember) + fires +
        k.person(52, 152, 32, P.ink, { lean: -0.06 }) + k.person(76, 152, 28, P.ink, { lean: -0.06 }) + k.person(96, 154, 22, P.ink, { lean: -0.06 }),
      fore: [L(166, P.ink, 2, 1)]
    });
  }

  // Genesis 21: Isaac is born. A tent at sunrise, a mother seated with her child, a father standing by.
  function isaacBorn() {
    let ears = '';
    for (let i = 0; i < 8; i++) ears += k.grain(20 + i * 42, 178, 1.1, P.gold);
    return sc('isaac-born', {
      sky: k.S.dawn,
      light: { x: 70, y: 100, r: 95, core: P.cream },
      hills: [[H(102, 4), H(114, 3, 1)], warmHaze, P.green],
      ground: [L(128, mx(P.mid, P.green, 0.5), 2), L(146, P.green, 2, 1)],
      mid: k.tent(232, 150, 2, mx(P.sand, P.clay, 0.5), P.ember) + k.person(112, 154, 46, P.ink, { staff: true }) +
        k.seated(158, 156, 34, P.ink) + '<circle cx="150" cy="144" r="3.2" fill="' + P.gold + '"/>' + k.beast(284, 156, 1.2, P.deep, 'lamb'),
      fore: [L(168, P.ink, 2, 2)],
      front: ears
    });
  }

  // Genesis 24: Rebekah rides in at evening on a camel. Isaac, out in the field, looks up.
  function sarahRebekah() {
    return sc('sarah-rebekah', {
      sky: k.S.dusk,
      light: { x: 52, y: 108, r: 100, core: P.cream },
      hills: [[H(104, 5), H(116, 4, 1)], warmHaze, P.deep],
      ground: [L(132, mx(P.green, P.deep, 0.4), 3)],
      mid: k.camel(292, 146, 1.3, mx(P.ink, P.mid, 0.25)) + k.camel(244, 152, 1.9, P.ink) + k.person(243, 134, 26, P.ink) + k.person(120, 154, 46, P.ink),
      fore: [L(168, P.ink, 2, 1)]
    });
  }

  const art = {
    'before-flood': beforeFlood(), 'cain-abel': cainAbel(), 'lot-melchizedek': lotMelchizedek(), 'hagar-ishmael': hagarIshmael(),
    'promise-of-isaac': promiseOfIsaac(), 'sodom-destroyed': sodomDestroyed(), 'isaac-born': isaacBorn(), 'sarah-rebekah': sarahRebekah()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
