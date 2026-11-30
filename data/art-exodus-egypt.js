(function () {
  // Seven illustrations for Exodus 1-15, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces: people are
  // silhouettes. The tenth plague and the Egyptians' end are shown only by implication (and live in the landmark scenes).
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warm = mx(P.haze, P.gold, 0.3);
  const line = (d, w, c, op) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + (op || 1) + '"/>';

  // Exodus 1: store cities rise, and the people carry the weight of the work
  function newKing() {
    const carriers = [58, 80, 102, 124, 146].map((x, i) => k.person(x, 152 + (i % 2) * 2, 22 + (i % 3) * 2, P.ink, { carry: true })).join('');
    return sc('new-king', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 262, y: 66, r: 74, c: P.gold, core: P.cream },
      hills: [[H(108, 3), H(118, 2, 1)], warm, P.green],
      back: k.pyramid(52, 118, 1.2, mx(P.haze, P.green, 0.5), mx(P.haze, P.green, 0.7)),
      ground: [L(138, mx(P.green, P.deep, 0.4), 2)],
      mid: k.wall(228, 140, 1.1, P.deep, P.ember) + carriers + k.person(186, 152, 34, P.ink, { staff: true }),
      fore: [L(162, P.ink, 2, 1)]
    });
  }

  // Exodus 2: a papyrus basket among the reeds, and a sister watching from the far bank
  function mosesBorn() {
    const r = k.rng(11);
    let reeds = '';
    for (let i = 0; i < 30; i++) {
      const x = Math.round(r() * 320);
      const top = 146 - Math.round(r() * 24);
      if (x > 128 && x < 192) continue;
      reeds += line('M' + x + ' 172L' + (x + Math.round(r() * 8 - 4)) + ' ' + top, 1.4, P.ink);
    }
    const ripples = [0, 1, 2].map((i) => '<ellipse cx="160" cy="' + (132 + i * 4) + '" rx="' + (14 + i * 7) + '" ry="1.2" fill="' + P.cream + '" opacity="' + (0.5 - i * 0.14) + '"/>').join('');
    const basket = '<path d="M148 124Q160 136 172 124Z" fill="' + P.clay + '"/>' + line('M146 124H174', 1.6, P.ink);
    return sc('moses-born', {
      sky: [[0, P.green], [0.4, P.mid], [0.7, P.haze], [0.88, P.cream], [1, P.gold]],
      light: { x: 74, y: 98, r: 76, c: P.gold, core: P.cream },
      hills: [[H(100, 3)], warm, P.green],
      ground: [L(118, mx(P.mid, P.haze, 0.35), 1.2), L(146, mx(P.green, P.deep, 0.55), 1.5, 2)],
      mid: ripples + basket + k.person(268, 148, 20, P.ink),
      fore: [L(166, P.ink, 1.5, 1)],
      front: reeds
    });
  }

  // Exodus 2: a well in Midian, a shepherd's flock, and a man far from home
  function mosesMidian() {
    return sc('moses-midian', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
      light: { x: 58, y: 44, r: 70, c: P.gold, core: P.cream },
      hills: [[H(112, 4), H(124, 3, 1)], mx(P.haze, P.sand, 0.5), P.clay],
      ground: [L(142, mx(P.sand, P.clay, 0.45), 1.5)],
      mid: k.well(200, 150, 1.5, P.ink) + k.palm(250, 148, 1.2, P.ink) + k.palm(270, 150, 0.9, P.ink) +
        k.sheep(92, 156, 1.1, P.ink) + k.sheep(112, 158, 1, P.ink) + k.sheep(132, 155, 1.1, P.ink) + k.person(160, 156, 36, P.ink, { staff: true }),
      fore: [L(166, mx(P.clay, P.ink, 0.6), 2, 1)]
    });
  }

  // Exodus 5: two men with staffs before a columned hall, and a figure on a dais lit from behind
  function beforePharaoh() {
    return sc('before-pharaoh', {
      sky: [[0, '#0b1a17'], [0.6, '#173a33'], [1, '#2b2a1c']],
      light: { x: 160, y: 96, r: 120, c: P.ember, core: P.cream, rays: [-170, -10, 11, 200, 0.1] },
      back: '<rect x="40" y="118" width="240" height="8" fill="' + mx(P.deep, P.ember, 0.25) + '"/>',
      ground: [L(150, mx(P.deep, P.clay, 0.5), 1)],
      mid: k.columns(60, 152, 1.3, P.ink, 5, 44) + '<rect x="172" y="136" width="42" height="5" fill="' + P.ink + '"/>' + k.seated(194, 136, 24, P.ink) +
        k.person(90, 166, 36, P.ink, { staff: true }) + k.person(144, 168, 34, P.ink, { staff: true }),
      fore: [L(172, P.ink, 1.5, 1)]
    });
  }

  // Exodus 6: two men on a rise under a great light that fans out from above, a night sky behind them, and the people far below
  function iAmTheLord() {
    const people = [22, 36, 50, 64, 78, 92].map((x, i) => k.person(x, 160 + (i % 2) * 2, 15 + (i % 3), P.ink, { carry: i % 2 === 1 })).join('');
    return sc('i-am-the-lord', {
      sky: [[0, '#0a0f1c'], [0.45, '#1b2a3a'], [0.8, mx(P.clay, P.deep, 0.5)], [1, mx(P.ember, P.gold, 0.4)]],
      stars: [14, 60, [0, 0, 320, 86]],
      light: { x: 200, y: 22, r: 120, c: P.gold, core: P.cream, rays: [28, 152, 11, 190, 0.12] },
      hills: [[H(118, 3), H(130, 2, 1)], mx(P.deep, P.clay, 0.45), P.deep],
      ground: [L(142, mx(P.deep, P.clay, 0.5), 1.5)],
      mid: '<path d="M150 150Q196 118 242 150Z" fill="' + P.ink + '"/>' + k.person(190, 130, 34, P.ink, { staff: true }) + k.person(212, 132, 33, P.ink, { staff: true }) + people,
      fore: [L(168, P.ink, 2, 1)]
    });
  }

  // Exodus 7-10: a swarm darkens the sky over the standing grain, and the sun is low and red
  function ninePlagues() {
    const r = k.rng(31);
    let swarm = '';
    for (let i = 0; i < 48; i++) {
      const x = Math.round(r() * 320);
      const y = 44 + Math.round(r() * 84);
      swarm += '<ellipse cx="' + x + '" cy="' + y + '" rx="2.6" ry="0.9" transform="rotate(' + Math.round(r() * 60 - 30) + ' ' + x + ' ' + y + ')" fill="' + P.ink + '" opacity="0.8"/>';
    }
    const grain = [40, 74, 108, 142, 176, 210, 244, 278].map((x, i) => k.sheaf(x, 150 + (i % 2) * 3, 0.9, P.ink)).join('');
    return sc('nine-plagues', {
      sky: [[0, P.ink], [0.45, '#2e2a1f'], [0.8, mx(P.ember, P.clay, 0.4)], [1, P.gold]],
      light: { x: 252, y: 118, r: 66, c: P.ember },
      hills: [[H(112, 3)], mx(P.clay, P.ember, 0.3), P.deep],
      back: k.pyramid(60, 122, 1.1, mx(P.deep, P.clay, 0.5), P.deep) + k.stars(5, 110, [0, 50, 320, 124], P.ink) + swarm,
      ground: [L(140, mx(P.clay, P.deep, 0.55), 1.5)],
      mid: grain + k.palm(30, 150, 1.2, P.ink) + k.palm(296, 152, 1.3, P.ink),
      fore: [L(166, P.ink, 2, 1)]
    });
  }

  // Exodus 12-13: a people on the move at dawn, led by a column of light
  function leavingEgypt() {
    const column = '<defs><linearGradient id="sc-leavingegypt-pillar" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + P.cream + '" stop-opacity="0.85"/>' +
      '<stop offset="1" stop-color="' + P.cream + '" stop-opacity="0"/></linearGradient></defs><rect x="254" y="16" width="14" height="112" fill="url(#sc-leavingegypt-pillar)"/>';
    const walkers = [24, 46, 68, 90, 112, 134, 156, 178].map((x, i) => k.person(x, 150 + (i % 3) * 3, 24 + (i % 3) * 3, P.ink, { carry: i % 2 === 0, staff: i === 7 })).join('');
    return sc('leaving-egypt', {
      sky: [[0, P.deep], [0.4, P.green], [0.7, P.haze], [0.9, P.cream], [1, P.gold]],
      light: { x: 261, y: 124, r: 84, c: P.gold, core: P.cream },
      hills: [[H(112, 4), H(124, 3, 1)], warm, P.green],
      back: column,
      ground: [L(138, mx(P.green, P.deep, 0.45), 2)],
      mid: walkers + k.beast(208, 150, 1, P.ink, 'ox') + k.sheep(226, 154, 1, P.ink) + k.sheep(240, 152, 0.9, P.ink),
      fore: [L(164, P.ink, 2, 1)]
    });
  }

  // Exodus 15: a shore at sunrise, a few people singing with their arms raised, and wreckage drifting far out on the calm sea
  function songAtSea() {
    const planks = [[196, 130, 12], [226, 126, -18], [250, 132, 8]].map((p) => '<rect x="' + p[0] + '" y="' + p[1] + '" width="14" height="2.4" fill="' + P.ink + '" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"/>').join('');
    const streaks = [0, 1, 2, 3].map((i) => '<ellipse cx="160" cy="' + (118 + i * 6) + '" rx="' + (8 + i * 9) + '" ry="1.2" fill="' + P.cream + '" opacity="' + (0.55 - i * 0.1) + '"/>').join('');
    const choir = [34, 52, 70, 90, 108].map((x, i) => k.person(x, 158 + (i % 2) * 2, 26 + (i % 2) * 3, P.ink, { armUp: i === 1 || i === 3, lean: i === 2 ? 0.05 : 0 })).join('');
    return sc('song-at-the-sea', {
      sky: [[0, P.green], [0.4, P.mid], [0.7, P.haze], [0.88, P.cream], [1, P.gold]],
      light: { x: 160, y: 104, r: 90, c: P.gold, core: P.cream, rays: [-160, -20, 9, 170, 0.1] },
      hills: [[H(110, 3)], warm, P.green],
      ground: [L(114, mx(P.mid, P.haze, 0.3), 1), L(148, mx(P.green, P.deep, 0.5), 1.5)],
      mid: streaks + planks + choir,
      fore: [L(170, P.ink, 1.5, 1)]
    });
  }

  const art = {
    'new-king': newKing(), 'moses-born': mosesBorn(), 'moses-midian': mosesMidian(), 'before-pharaoh': beforePharaoh(),
    'i-am-the-lord': iAmTheLord(), 'nine-plagues': ninePlagues(), 'leaving-egypt': leavingEgypt(), 'song-at-the-sea': songAtSea()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
