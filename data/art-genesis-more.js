(function () {
  // The scenes of data/moments-genesis-more.js, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces and no lettering.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const warm = mx(P.haze, P.gold, 0.3);
  const far = () => k.range([[98, [[4, 0.03, 1], [2, 0.09, 0]]], [114, [[3, 0.04, 2], [2, 0.1, 1]]]], warm, P.green);
  const road = (d, w) => '<path d="' + d + '" fill="none" stroke="' + mx(P.sand, P.gold, 0.35) + '" stroke-width="' + w + '" stroke-linecap="round" opacity="0.8"/>';
  const cave = (x, y, s) => '<path d="M' + (x - 14 * s) + ' ' + y + 'V' + (y - 12 * s) + 'Q' + x + ' ' + (y - 30 * s) + ' ' + (x + 14 * s) + ' ' + (y - 12 * s) + 'V' + y + 'Z" fill="' + P.ink + '"/>';

  // Genesis 9-10: a vineyard in front, and three roads leaving it for three different horizons, with a small family on each
  function sonsOfNoah() {
    let vines = '';
    for (let i = 0; i < 9; i++) {
      const x = 24 + i * 34;
      vines += '<path d="M' + x + ' 178V164Q' + (x + 8) + ' 154 ' + (x + 18) + ' 162" fill="none" stroke="' + P.deep + '" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="' + (x + 6) + '" cy="166" r="2.4" fill="' + P.goldDeep + '"/><circle cx="' + (x + 10) + '" cy="169" r="2.4" fill="' + P.goldDeep + '"/><circle cx="' + (x + 7) + '" cy="171" r="2.2" fill="' + P.goldDeep + '"/>';
    }
    return sc('sons-of-noah', {
      sky: k.S.dawn,
      light: { x: 160, y: 86, r: 94, c: P.gold, core: P.cream },
      back: far(),
      ground: [L(124, mx(P.mid, P.green, 0.35), 3)],
      mid: road('M160 160Q110 146 70 132Q40 124 14 118', 4) + road('M160 160Q158 142 162 122', 4) + road('M160 160Q212 146 252 132Q284 124 308 116', 4) +
        k.person(78, 138, 20, P.ink, { staff: true }) + k.person(90, 140, 17, P.ink) + k.person(60, 134, 13, P.ink) +
        k.person(160, 138, 18, P.ink, { staff: true }) + k.person(170, 138, 16, P.ink) +
        k.person(244, 138, 20, P.ink, { staff: true }) + k.person(232, 140, 17, P.ink) + k.person(260, 134, 13, P.ink),
      fore: [L(160, mx(P.clay, P.ink, 0.55), 2, 1)],
      front: vines
    });
  }

  // Genesis 11: a line of tents goes back into the night, one for each generation, under a broad sky of stars
  function shemToAbram() {
    let camp = '';
    for (let i = 0; i < 9; i++) {
      const s = 1.7 - i * 0.17;
      camp += k.tent(52 + i * 26, 160 - i * 6.2, s, mx(P.ink, P.green, i * 0.07), i === 0 ? P.gold : mx(P.ember, P.deep, i * 0.1));
    }
    return sc('shem-to-abram', {
      sky: k.S.night, stars: [44, 90, [0, 0, 320, 100]],
      light: { x: 52, y: 154, r: 40, c: P.ember },
      back: k.moon('sc-shemtoabram-moon-', 262, 34, 9, P.paper) + far(),
      ground: [L(118, mx(P.deep, P.green, 0.3), 2), L(146, P.deep, 2, 1)],
      mid: road('M28 176Q130 150 284 112', 3) + camp + k.person(86, 168, 28, P.ink, { staff: true }) + k.person(100, 169, 25, P.ink),
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Genesis 12: travellers and a camel come down to the Nile under a hard sun, with a palace front and pyramids beyond
  function abramInEgypt() {
    return sc('abram-in-egypt', {
      sky: k.S.noon,
      light: { x: 76, y: 46, r: 76, c: P.gold, core: P.cream },
      back: k.pyramid(150, 120, 1.5, mx(P.sand, P.haze, 0.4), mx(P.sand, P.clay, 0.4)) + k.pyramid(188, 122, 1, mx(P.sand, P.haze, 0.45), mx(P.sand, P.clay, 0.35)),
      ground: [L(120, mx(P.sand, P.gold, 0.4), 1.5)],
      mid: '<path d="M0 132Q90 126 170 134T320 130V146Q210 150 120 144T0 148Z" fill="' + mx(P.mid, P.haze, 0.4) + '"/>' +
        '<path d="M232 130V72H312V130Z" fill="' + mx(P.clay, P.sand, 0.45) + '"/><rect x="226" y="66" width="92" height="8" fill="' + mx(P.clay, P.ink, 0.3) + '"/>' +
        k.columns(242, 130, 1.1, mx(P.clay, P.ink, 0.35), 4, 18) + k.palm(214, 132, 1.5, P.deep) + k.palm(20, 130, 1.2, P.deep),
      fore: [L(158, mx(P.sand, P.clay, 0.5), 2, 1)],
      front: k.camel(60, 170, 1.7, P.ink) + k.person(104, 171, 36, P.ink, { staff: true }) + k.person(124, 172, 33, P.deep) + k.person(144, 174, 26, P.ink)
    });
  }

  // Genesis 25: two brothers stand apart before the cave of Machpelah at sunset, with trees on the field in front of it
  function abrahamDies() {
    return sc('abraham-dies', {
      sky: k.S.dusk,
      light: { x: 246, y: 96, r: 92, c: P.gold, rays: [-165, -15, 11, 140, 0.08] },
      back: far() + '<path d="M0 148V84L34 66L84 60L128 82L162 120L184 148Z" fill="' + mx(P.clay, P.ink, 0.5) + '"/>' + cave(92, 146, 1.5),
      ground: [L(144, mx(P.clay, P.green, 0.45), 2)],
      mid: k.tree(206, 154, 1.4, P.deep) + k.tree(286, 152, 1.1, P.deep) + k.person(70, 166, 36, P.ink) + k.person(138, 167, 36, P.ink, { staff: true }),
      fore: [L(170, P.ink, 2, 1)]
    });
  }

  // Genesis 35: a pillar of stone beside the road to Ephrath in the evening, with one figure standing at it and the household going on ahead
  function bethelAgain() {
    return sc('bethel-again', {
      sky: [[0, '#0f1a22'], [0.5, '#3a3f48'], [0.8, '#b08050'], [1, P.gold]],
      stars: [9, 24, [0, 0, 320, 56]],
      light: { x: 250, y: 108, r: 76, c: P.ember },
      back: far() + k.wall(276, 118, 0.45, mx(P.deep, P.haze, 0.2), P.gold),
      ground: [L(132, mx(P.clay, P.ink, 0.45), 2)],
      mid: road('M20 178Q120 156 190 138Q240 126 280 118', 5) +
        '<path d="M86 166L90 112Q98 102 106 112L110 166Z" fill="' + mx(P.haze, P.paper, 0.2) + '"/><path d="M98 105Q103 107 106 112L110 166H98Z" fill="' + mx(P.haze, P.ink, 0.4) + '"/>' +
        k.person(130, 167, 36, P.ink, { staff: true, lean: -0.05 }) + k.person(198, 142, 16, P.ink) + k.person(208, 141, 15, P.ink) + k.beast(224, 138, 0.8, P.ink, 'ox') + k.person(240, 134, 12, P.ink) + k.sheep(252, 132, 0.8, mx(P.paper, P.clay, 0.5)),
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  const art = {
    'sons-of-noah': sonsOfNoah(), 'shem-to-abram': shemToAbram(), 'abram-in-egypt': abramInEgypt(), 'abraham-dies': abrahamDies(), 'bethel-again': bethelAgain()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
