(function () {
  // Fifteen illustrations: Jacob and Esau, Jacob's years away and his return, Joseph, and the family's move to Egypt (Genesis 25-50),
  // drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No violence is shown, and no faces: people are silhouettes.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warmHaze = mx(P.haze, P.gold, 0.3);
  const dune = mx(P.sand, P.clay, 0.4);
  // a pale canvas cover over a wagon, so it reads as a wagon and not a car
  const cover = (x, y, s) => '<path d="M' + (x - 10 * s) + ' ' + (y - 9 * s) + 'Q' + x + ' ' + (y - 22 * s) + ' ' + (x + 10 * s) + ' ' + (y - 9 * s) + 'Z" fill="' + mx(P.sand, P.cream, 0.45) + '" opacity="0.85"/>';

  // Genesis 25: Esau, back hungry from the hunt, and Jacob with the stew
  function jacobEsau() {
    return sc('jacob-esau', {
      sky: k.S.dusk,
      light: { x: 262, y: 110, r: 80, c: P.ember, core: P.cream },
      hills: [[H(108, 4), H(120, 3, 1)], warmHaze, P.green],
      ground: [L(138, mx(P.green, P.deep, 0.4), 2)],
      mid: k.tent(58, 144, 1.7, mx(P.sand, P.clay, 0.5), P.ember) + k.flame(138, 154, 1.3, P.ember) + k.flame(162, 154, 1.3, P.ember) + k.pot(150, 146, 1.6, P.ink) +
        k.seated(112, 156, 36, P.ink) + k.person(206, 156, 48, P.ink, { lean: 0.08 }) +
        '<path d="M222 114Q236 134 222 154M222 114L222 154" fill="none" stroke="' + P.ink + '" stroke-width="1.3"/>',
      fore: [L(168, P.ink, 2, 1)]
    });
  }

  // Genesis 26: Isaac sows in a famine and the harvest is huge. He re-digs his father's wells.
  function isaacGerar() {
    let sheaves = '';
    [36, 62, 168, 192, 216].forEach((x, i) => { sheaves += k.sheaf(x, 154 + (i % 2) * 2, 1.5, mx(P.clay, P.deep, 0.3)); });
    return sc('isaac-gerar', {
      sky: k.S.noon,
      light: { x: 252, y: 30, r: 85, c: P.cream },
      hills: [[H(100, 3), H(110, 3, 1)], P.haze, mx(P.sand, P.green, 0.5)],
      ground: [L(122, mx(P.sand, P.gold, 0.4), 2), L(140, dune, 2, 1)],
      mid: sheaves + k.well(262, 150, 1.3, P.clay) + k.person(112, 156, 50, P.ink, { staff: true }),
      fore: [L(168, mx(P.clay, P.deep, 0.5), 2, 2)]
    });
  }

  // Genesis 27: the blessing taken by a trick. A glowing tent at night, a figure at the door, and Esau still far off on the hill.
  function stolenBlessing() {
    return sc('stolen-blessing', {
      sky: [[0, '#07121a'], [0.5, P.deep], [0.85, P.green], [1, '#c99a4e']],
      stars: [13, 40, [0, 0, 320, 70]],
      light: { x: 172, y: 138, r: 70, c: P.ember },
      hills: [[H(112, 4), H(122, 3, 1)], mx(P.haze, P.green, 0.5), P.deep],
      ground: [L(140, mx(P.green, P.deep, 0.6), 2)],
      mid: k.tent(172, 152, 4.4, mx(P.deep, P.green, 0.25), P.ember) + k.person(172, 156, 26, P.ink) + k.person(38, 126, 12, P.ink, { staff: true }),
      fore: [L(168, P.ink, 2, 1)]
    });
  }

  // Genesis 28: Jacob asleep on the ground with a stone for a pillow, and the stairway of light above him
  function bethel() {
    return sc('bethel', {
      sky: k.S.night,
      stars: [11, 60, [0, 0, 320, 100]],
      light: { x: 224, y: 76, r: 110, core: null, rays: [-150, -25, 8, 200, 0.1] },
      hills: [[H(114, 4), H(124, 3, 1)], mx(P.haze, P.green, 0.5), P.deep],
      ground: [L(148, P.deep, 2)],
      mid: k.stairway(150, 152, 1, mx(P.cream, P.gold, 0.4), P.paper) + '<ellipse cx="44" cy="158" rx="6" ry="3.4" fill="' + mx(P.sand, P.clay, 0.5) + '"/>' + k.lying(72, 158, 1.4, P.ink),
      fore: [L(168, P.ink, 2, 1)]
    });
  }

  // Genesis 29: at the well. Jacob meets Rachel with her father's flock, and Leah is her sister.
  function twoWives() {
    return sc('two-wives', {
      sky: k.S.dawn,
      light: { x: 240, y: 92, r: 90, core: P.cream },
      hills: [[H(100, 4), H(112, 3, 1)], warmHaze, P.green],
      ground: [L(126, mx(P.mid, P.green, 0.5), 3), L(144, P.green, 2, 1)],
      mid: k.sheep(38, 152, 1.3, P.deep) + k.sheep(64, 158, 1.2, P.deep) + k.sheep(90, 152, 1.3, P.deep) + k.sheep(114, 159, 1.1, P.deep) + k.well(160, 152, 1.5, P.deep) +
        k.person(204, 156, 48, P.ink, { staff: true }) + k.person(232, 156, 38, P.ink) + k.person(254, 156, 36, P.ink),
      fore: [L(168, P.ink, 2, 2)]
    });
  }

  // Genesis 31: Jacob slips away at dawn with his wives, children and flocks. A heap of stones marks the parting behind.
  function leavingLaban() {
    return sc('leaving-laban', {
      sky: k.S.dawn,
      light: { x: 262, y: 98, r: 100, core: P.cream },
      hills: [[H(104, 5), H(116, 4, 1)], warmHaze, P.green],
      ground: [L(132, mx(P.mid, P.green, 0.5), 3), L(150, mx(P.green, P.deep, 0.4), 2, 1)],
      mid: '<g fill="' + P.deep + '"><path d="M16 152L30 130L44 152Z"/><ellipse cx="26" cy="150" rx="6" ry="3"/><ellipse cx="39" cy="150" rx="5" ry="2.8"/></g>' +
        k.camel(78, 154, 1.5, P.ink) + k.camel(130, 152, 1.4, P.ink) + k.person(130, 133, 20, P.ink) + k.camel(182, 154, 1.5, P.ink) +
        k.sheep(222, 156, 1.3, P.deep) + k.sheep(242, 160, 1.2, P.deep) + k.sheep(262, 155, 1.3, P.deep) + k.sheep(284, 160, 1.1, P.deep),
      fore: [L(170, P.ink, 2, 2)]
    });
  }

  // Genesis 33: Esau runs to meet his brother and embraces him. Jacob's family waits behind, bowing.
  function esauMeets() {
    const bowed = [58, 78, 98, 118].map((x, i) => k.person(x, 154, 28 - i, P.ink, { lean: 0.2 })).join('');
    const host = [262, 274, 286, 298, 268, 280, 292].map((x, i) => k.person(x, 150 + (i > 3 ? 4 : 0), 15, mx(P.ink, P.green, 0.2))).join('');
    return sc('esau-meets', {
      sky: k.S.dawn,
      light: { x: 214, y: 94, r: 95, core: P.cream },
      hills: [[H(100, 4), H(112, 3, 1)], warmHaze, P.green],
      ground: [L(128, mx(P.mid, P.green, 0.5), 3), L(146, P.green, 2, 1)],
      mid: bowed + host + k.person(205, 156, 48, P.ink, { lean: 0.16 }) + k.person(228, 156, 50, P.ink, { lean: -0.16 }),
      fore: [L(168, P.ink, 2, 1)]
    });
  }

  // Genesis 34: a city gate at dusk, and one small figure outside it. Nothing else is shown.
  function dinahShechem() {
    return sc('dinah-shechem', {
      sky: k.S.dusk,
      light: { x: 40, y: 108, r: 90, core: P.cream },
      hills: [[H(108, 4), H(120, 3, 1)], warmHaze, P.deep],
      ground: [L(136, mx(P.green, P.deep, 0.45), 2)],
      mid: '<path d="M150 180L204 140L226 140L200 180Z" fill="' + P.gold + '" opacity="0.18"/>' + k.wall(216, 140, 1.6, P.ink, P.ember) + k.person(150, 160, 20, P.ink),
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Genesis 37: the brothers by an empty pit, and a caravan going by on the road to Egypt
  function josephSold() {
    return sc('joseph-sold', {
      sky: k.S.noon,
      light: { x: 262, y: 36, r: 80, c: P.cream },
      hills: [[H(104, 3), H(114, 3, 1)], P.haze, mx(P.sand, P.green, 0.5)],
      ground: [L(128, mx(P.sand, P.gold, 0.3), 2), L(146, dune, 2, 1)],
      mid: '<ellipse cx="92" cy="152" rx="20" ry="5" fill="' + P.ink + '"/><ellipse cx="92" cy="150.6" rx="20" ry="4.6" fill="none" stroke="' + P.clay + '" stroke-width="1.6"/>' +
        k.person(34, 156, 36, P.ink, { lean: 0.06 }) + k.seated(58, 158, 28, P.ink) + k.seated(132, 158, 30, P.ink) + k.seated(152, 160, 26, P.ink) +
        k.person(184, 154, 32, P.ink, { staff: true }) + k.camel(218, 152, 1.4, P.ink) + k.camel(262, 154, 1.5, P.ink) + k.camel(304, 152, 1.3, P.ink),
      fore: [L(170, mx(P.clay, P.deep, 0.5), 2, 2)]
    });
  }

  // Genesis 38: Tamar waits by the road to Timnah, veiled. Judah walks by.
  function judahAndTamar() {
    return sc('judah-and-tamar', {
      sky: k.S.dusk,
      light: { x: 268, y: 108, r: 80, c: P.ember, core: P.cream },
      hills: [[H(106, 4), H(118, 3, 1)], warmHaze, P.green],
      back: k.wall(62, 132, 0.55, mx(P.haze, P.deep, 0.4), P.ember),
      ground: [L(132, mx(P.green, P.deep, 0.3), 2)],
      mid: '<path d="M0 176C90 164 150 150 230 140L250 140C170 156 110 174 60 180Z" fill="' + P.sand + '" opacity="0.35"/>' +
        k.tree(290, 146, 1.2, P.deep) + k.seated(116, 160, 34, P.ink) + k.person(212, 152, 46, P.ink, { staff: true }),
      fore: [L(170, P.ink, 2, 1)]
    });
  }

  // Genesis 42: ten brothers walk down toward Egypt and its grain, the pyramids ahead
  function brothersToEgypt() {
    const walkers = [];
    for (let i = 0; i < 10; i++) walkers.push(k.person(22 + i * 20, 152 + (i % 2) * 3, 24 + (i % 3), P.ink, { staff: i % 4 === 0 }));
    return sc('brothers-to-egypt', {
      sky: k.S.noon,
      light: { x: 250, y: 80, r: 95, c: P.gold, core: P.cream },
      hills: [[H(112, 2), H(120, 2, 1)], P.haze, mx(P.sand, P.haze, 0.3)],
      back: k.pyramid(240, 118, 1.1, mx(P.haze, P.sand, 0.5), mx(P.haze, P.sand, 0.3)) + k.pyramid(282, 120, 0.8, mx(P.haze, P.sand, 0.5), mx(P.haze, P.sand, 0.3)),
      mist: [100, 34, P.paper, 0.45],
      ground: [L(126, mx(P.sand, P.haze, 0.4), 1.5), L(142, P.sand, 2, 1)],
      mid: walkers.join(''),
      fore: [L(164, mx(P.clay, P.deep, 0.5), 2, 2)]
    });
  }

  // Genesis 45: in the hall, Joseph tells his brothers who he is and embraces them. They bow before him.
  function reunion() {
    const bowed = [64, 86, 108, 130].map((x, i) => k.person(x, 154, 34 - i, P.ink, { lean: 0.2 })).join('');
    return sc('reunion', {
      sky: [[0, '#0b2a26'], [0.5, P.green], [0.85, P.gold], [1, P.cream]],
      light: { x: 214, y: 100, r: 105, c: P.gold, core: null },
      back: k.columns(36, 146, 1.2, mx(P.deep, P.mid, 0.35), 6, 48),
      ground: [L(142, mx(P.sand, P.clay, 0.5), 1)],
      mid: bowed + k.glow('sc-reunion-pair', 214, 120, 34, P.cream, null) + k.person(204, 156, 52, P.ink, { lean: 0.15 }) + k.person(228, 156, 50, P.ink, { lean: -0.16 }),
      fore: [L(170, mx(P.clay, P.deep, 0.55), 1, 1)]
    });
  }

  // Genesis 46: the whole family goes down to Egypt in wagons, with their flocks, under a night sky
  function jacobToEgypt() {
    return sc('jacob-to-egypt', {
      sky: k.S.night,
      stars: [17, 50, [0, 0, 320, 90]],
      back: k.moon('sc-jacobtoegypt-moon', 252, 34, 9, P.cream),
      hills: [[H(114, 3), H(124, 3, 1)], mx(P.haze, P.green, 0.5), P.deep],
      ground: [L(140, mx(P.green, P.deep, 0.55), 2)],
      mid: k.pyramid(290, 126, 0.8, mx(P.mid, P.deep, 0.3), null) + k.wagon(84, 154, 1.7, P.ink) + cover(84, 154, 1.7) + k.wagon(158, 156, 1.6, P.ink) + cover(158, 156, 1.6) + k.camel(222, 154, 1.5, P.ink) +
        k.person(112, 156, 32, P.ink, { staff: true }) + k.person(190, 158, 30, P.ink) + k.sheep(256, 158, 1.2, P.ink) + k.sheep(276, 160, 1.1, P.ink),
      fore: [L(170, P.ink, 2, 1)]
    });
  }

  // Genesis 48-49: old Jacob in his tent, blessing his sons, who stand around him in the lamplight
  function jacobBlessing() {
    const sons = [36, 62, 88, 118, 204, 230, 256, 282].map((x, i) => k.person(x, 156, 36 - (i % 3), P.ink, { lean: x < 160 ? 0.1 : -0.1 })).join('');
    return sc('jacob-blessing', {
      sky: [[0, '#2a1a0e'], [0.5, '#6a3a1a'], [1, P.ember]],
      light: { x: 160, y: 104, r: 95, c: P.gold, core: P.cream },
      ground: [L(150, '#3b2418', 2)],
      mid: '<path d="M0 0L96 0L0 118Z" fill="#150b06" opacity="0.92"/><path d="M320 0L224 0L320 118Z" fill="#150b06" opacity="0.92"/>' +
        k.lying(160, 152, 1.9, P.ink) + sons,
      fore: [L(170, '#150b06', 2, 1)]
    });
  }

  // Genesis 50: Joseph dies in Egypt. He is laid to rest, and his people are told they will go home one day.
  function josephDies() {
    return sc('joseph-dies', {
      sky: k.S.dusk,
      light: { x: 252, y: 104, r: 90, c: P.gold, core: P.cream },
      hills: [[H(116, 2), H(124, 2, 1)], warmHaze, P.green],
      back: k.pyramid(250, 122, 1.3, mx(P.haze, P.sand, 0.5), mx(P.haze, P.sand, 0.3)) + k.palm(302, 134, 1.2, P.deep) + k.palm(204, 136, 1, P.deep),
      ground: [L(134, mx(P.mid, P.haze, 0.3), 1), L(148, dune, 2, 1)],
      mid: '<g fill="' + P.ink + '"><rect x="82" y="140" width="46" height="6"/><rect x="86" y="146" width="3" height="9"/><rect x="121" y="146" width="3" height="9"/></g>' +
        '<path d="M88 140L88 128Q105 120 122 128L122 140Z" fill="' + mx(P.clay, P.ink, 0.5) + '"/><rect x="103" y="124" width="4" height="16" fill="' + P.gold + '" opacity="0.8"/>' +
        k.person(48, 156, 38, P.ink, { lean: 0.1 }) + k.person(66, 156, 34, P.ink, { lean: 0.1 }) + k.person(146, 156, 40, P.ink, { lean: -0.1 }) + k.person(166, 156, 36, P.ink, { lean: -0.1 }),
      fore: [L(170, mx(P.clay, P.deep, 0.55), 2, 2)]
    });
  }

  const art = {
    'jacob-esau': jacobEsau(), 'isaac-gerar': isaacGerar(), 'stolen-blessing': stolenBlessing(), bethel: bethel(), 'two-wives': twoWives(),
    'leaving-laban': leavingLaban(), 'esau-meets': esauMeets(), 'dinah-shechem': dinahShechem(), 'joseph-sold': josephSold(),
    'judah-and-tamar': judahAndTamar(), 'brothers-to-egypt': brothersToEgypt(), reunion: reunion(), 'jacob-to-egypt': jacobToEgypt(),
    'jacob-blessing': jacobBlessing(), 'joseph-dies': josephDies()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
