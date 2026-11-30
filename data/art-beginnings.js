(function () {
  // The ten illustrations for Genesis 1-2 (the six days, the rest, the man, the garden, the woman), drawn with data/art-kit.js.
  // Each is 320 x 180, keyed by moment id. One light source, the subject on a third, ridges fading from haze to dark. No faces: people are silhouettes.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warmHaze = mx(P.haze, P.gold, 0.3);

  // Day 1: light breaks in from the right, over dark water
  function day1() {
    let streaks = '';
    for (let i = 0; i < 6; i++) streaks += '<ellipse cx="238" cy="' + (120 + i * 6) + '" rx="' + (6 + i * 7) + '" ry="1.3" fill="' + P.cream + '" opacity="' + (0.6 - i * 0.08).toFixed(2) + '"/>';
    return sc('day1', {
      sky: [[0, '#040f12'], [0.45, P.deep], [0.7, P.green], [0.88, P.haze], [1, P.gold]],
      stars: [3, 28, [0, 0, 190, 70]],
      light: { x: 238, y: 112, r: 105, core: P.cream, rays: [-165, -15, 11, 200, 0.1] },
      ground: [L(113, mx(P.gold, P.mid, 0.5), 1), L(127, mx(P.mid, P.deep, 0.3), 1.6, 2)],
      mid: streaks,
      fore: [L(146, mx(P.green, P.deep, 0.6), 2, 1), L(164, P.deep, 2, 0.5)]
    });
  }

  // Day 2: the sky lifted over the waters, with a band of cloud between
  function day2() {
    return sc('day2', {
      sky: k.S.day,
      light: { x: 82, y: 48, r: 85, c: P.cream, rays: [-70, 30, 7, 210, 0.08] },
      back: k.cloud(236, 34, 1.4, P.paper, 0.85) + k.cloud(150, 22, 1, P.paper, 0.8) + k.cloud(284, 66, 1.1, P.paper, 0.75) + k.cloud(40, 74, 0.9, P.mint, 0.7),
      mist: [86, 36, P.paper, 0.55],
      ground: [L(112, mx(P.haze, P.mid, 0.5), 0.8), L(128, mx(P.mid, P.green, 0.5), 1.5, 1), L(150, P.green, 2, 2)],
      fore: [L(168, P.deep, 2, 3)]
    });
  }

  // Day 3: the dry land rises, and the first plants and trees
  function day3() {
    let ears = '';
    for (let i = 0; i < 9; i++) ears += k.grain(14 + i * 38, 178, 1.2, P.gold);
    return sc('day3', {
      sky: k.S.dawn,
      light: { x: 62, y: 94, r: 90 },
      hills: [[H(98, 5), H(110, 4, 1)], warmHaze, P.green],
      mist: [104, 30, P.gold, 0.25],
      ground: [L(128, mx(P.mid, P.green, 0.4), 3), L(150, P.green, 3, 2)],
      mid: k.tree(196, 138, 1.2, P.deep) + k.tree(238, 140, 0.9, mx(P.deep, P.green, 0.4)) + k.tree(280, 142, 1.5, P.deep),
      fore: [L(166, P.ink, 2, 1)],
      front: ears
    });
  }

  // Day 4: sun by day, moon and stars by night, together in one sky
  function day4() {
    return sc('day4', {
      sky: k.S.dusk,
      stars: [5, 40, [0, 0, 320, 62]],
      light: { x: 238, y: 100, r: 90, core: P.cream },
      back: k.moon('sc-day4-moon', 70, 40, 11, P.cream),
      hills: [[H(106, 4), H(118, 3, 1)], warmHaze, P.deep],
      ground: [L(142, P.deep, 2)],
      fore: [L(160, P.ink, 2, 1)]
    });
  }

  // Day 5: birds in the air, fish in the sea
  function day5() {
    return sc('day5', {
      sky: k.S.day,
      light: { x: 252, y: 30, r: 75, c: P.cream },
      back: k.bird(70, 42, 1.7, P.deep) + k.bird(104, 30, 1.2, P.deep) + k.bird(138, 52, 1.5, P.deep) + k.bird(196, 66, 1, P.green) + k.bird(40, 70, 1, P.green),
      ground: [L(100, mx(P.haze, P.mid, 0.5), 0.8), L(112, mx(P.mid, P.green, 0.4), 1, 1), L(132, mx(P.green, P.deep, 0.4), 1.5, 2)],
      mid: k.fish(92, 124, 1.8, P.mint, -4) + k.fish(150, 140, 1.4, P.haze, 3) + k.fish(210, 122, 1.6, P.mint, 2) + k.fish(258, 146, 1.2, P.haze, -3) + k.fish(180, 152, 1, P.mint, 0),
      fore: [L(164, P.deep, 2, 3)]
    });
  }

  // Day 6: the beasts of the land, and the first two people on a rise against the light
  function day6() {
    return sc('day6', {
      sky: k.S.dawn,
      light: { x: 70, y: 98, r: 90, core: P.cream, rays: [-120, -30, 6, 200, 0.08] },
      hills: [[H(100, 5), H(112, 4, 1)], warmHaze, P.green],
      ground: [L(126, mx(P.mid, P.green, 0.5), 3), L(142, P.green, 3, 1)],
      mid: k.person(56, 138, 30, P.ink) + k.person(76, 138, 32, P.ink) + k.beast(142, 148, 1.5, P.deep, 'lion') + k.beast(184, 148, 1.6, P.deep, 'ox') +
        k.beast(232, 146, 1.5, P.deep, 'deer') + k.beast(112, 152, 1.3, P.deep, 'lamb') + k.beast(278, 150, 1.4, P.deep, 'goat'),
      fore: [L(162, P.ink, 2, 1)]
    });
  }

  // Day 7: rest. Still water, a low evening light, one tree, nobody working
  function day7() {
    let glints = '';
    for (let i = 0; i < 6; i++) glints += '<ellipse cx="213" cy="' + (118 + i * 6) + '" rx="' + (5 + i * 6) + '" ry="1.2" fill="' + P.cream + '" opacity="' + (0.65 - i * 0.09).toFixed(2) + '"/>';
    return sc('day7', {
      sky: [[0, P.green], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 213, y: 98, r: 95, core: P.cream },
      hills: [[H(100, 4), H(110, 3, 1)], warmHaze, P.green],
      ground: [L(112, mx(P.mint, P.mid, 0.45), 0.6)],
      mid: glints,
      fore: [L(158, P.ink, 2, 1)],
      front: k.tree(62, 156, 1.5, P.ink)
    });
  }

  // Genesis 2:7: the man formed from the ground, with a mist rising off the earth
  function manformed() {
    return sc('manformed', {
      sky: k.S.dawn,
      light: { x: 252, y: 98, r: 90, core: P.cream },
      hills: [[H(104, 4), H(116, 3, 1)], warmHaze, P.green],
      mist: [96, 50, P.mint, 0.5],
      ground: [L(128, mx(P.sand, P.clay, 0.5), 2), L(146, mx(P.clay, P.deep, 0.35), 2, 1)],
      mid: k.lying(146, 156, 1.6, P.ink) + '<g fill="' + P.mint + '" opacity="0.35"><ellipse cx="100" cy="132" rx="40" ry="3"/><ellipse cx="200" cy="128" rx="46" ry="3"/></g>',
      fore: [L(170, P.deep, 2, 2)]
    });
  }

  // Genesis 2: Eden. A river from the light, two trees at the centre, fruit that gleams
  function garden() {
    const fruit = [[148, 116], [158, 112], [165, 120], [140, 123], [154, 126]]
      .map((f) => '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="1.8" fill="' + P.gold + '"/><circle cx="' + f[0] + '" cy="' + f[1] + '" r="4" fill="' + P.gold + '" opacity="0.22"/>').join('');
    return sc('garden', {
      sky: k.S.dawn,
      light: { x: 214, y: 84, r: 100, core: P.cream, rays: [-140, -40, 8, 190, 0.09] },
      hills: [[H(98, 5), H(110, 4, 1)], warmHaze, P.green],
      mist: [104, 34, P.gold, 0.28],
      ground: [L(122, P.mid, 3, 1)],
      mid: '<path d="M207 122C201 138 238 146 226 160C219 170 196 172 186 180L246 180C256 170 236 164 241 152C246 140 215 136 213 122Z" fill="' + mx(P.haze, P.gold, 0.5) + '" opacity="0.92"/>' +
        '<path d="M209 124C205 138 232 146 224 158" fill="none" stroke="' + P.cream + '" stroke-width="1.4" opacity="0.7"/>' +
        k.tree(34, 138, 1.3, P.green) + k.tree(78, 134, 1.1, P.deep) + k.tree(292, 140, 1.4, P.green) + k.tree(256, 130, 1, P.deep) +
        k.tree(152, 146, 1.7, P.deep) + fruit + k.tree(112, 142, 1.2, mx(P.deep, P.green, 0.4)),
      fore: [L(166, P.ink, 2, 1)]
    });
  }

  // Genesis 2:21-23: the man asleep, the woman standing beside him at dawn
  function woman() {
    return sc('woman', {
      sky: [[0, '#0b2a26'], [0.5, P.green], [0.8, P.haze], [1, P.cream]],
      stars: [9, 30, [0, 0, 320, 58]],
      light: { x: 262, y: 100, r: 85, core: P.cream },
      hills: [[H(104, 4), H(116, 3, 1)], warmHaze, P.deep],
      ground: [L(132, mx(P.green, P.deep, 0.4), 2)],
      mid: k.tree(34, 144, 1.5, P.deep) + k.lying(104, 154, 1.5, P.ink) + k.person(196, 154, 50, P.ink),
      fore: [L(170, P.deep, 2, 2)]
    });
  }

  const art = { day1: day1(), day2: day2(), day3: day3(), day4: day4(), day5: day5(), day6: day6(), day7: day7(), manformed: manformed(), garden: garden(), woman: woman() };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
