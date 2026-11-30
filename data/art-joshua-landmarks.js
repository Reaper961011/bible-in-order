(function () {
  // The four landmark scenes of Joshua, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. The card shows them large and cropped a
  // little at the sides, so each subject sits inside the middle of the frame. Silhouettes only: no faces, no lettering, nobody lying down.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const L = k.land;
  const n = (x) => Math.round(x * 10) / 10;
  const sc = (word, o) => k.scene('lm-' + word + '-', o);

  // the ark of the covenant on its two poles, carried between two bearers; (x, y) is the ground under its middle
  const chest = (x, y, s, fill, gold) => k.person(x - 18 * s, y, 22 * s, fill) + k.person(x + 18 * s, y, 22 * s, fill) +
    '<path d="M' + n(x - 22 * s) + ' ' + n(y - 17 * s) + 'H' + n(x + 22 * s) + '" stroke="' + gold + '" stroke-width="' + n(1.4 * s) + '" stroke-linecap="round"/>' +
    '<rect x="' + n(x - 9 * s) + '" y="' + n(y - 26 * s) + '" width="' + n(18 * s) + '" height="' + n(10 * s) + '" rx="' + n(s) + '" fill="' + gold + '"/>' +
    '<path d="M' + n(x - 8 * s) + ' ' + n(y - 26 * s) + 'Q' + n(x - 8 * s) + ' ' + n(y - 33 * s) + ' ' + n(x - 1 * s) + ' ' + n(y - 31 * s) + 'L' + n(x - 3 * s) + ' ' + n(y - 26 * s) + 'Z' +
    'M' + n(x + 8 * s) + ' ' + n(y - 26 * s) + 'Q' + n(x + 8 * s) + ' ' + n(y - 33 * s) + ' ' + n(x + 1 * s) + ' ' + n(y - 31 * s) + 'L' + n(x + 3 * s) + ' ' + n(y - 26 * s) + 'Z" fill="' + gold + '"/>';

  // Joshua 3-4: the water stands in a heap on the left; the ark waits on the dry riverbed while the people cross; twelve stones on the near bank
  function jordanCrossing() {
    const water = mx(P.mid, P.haze, 0.45);
    let curls = '';
    for (let i = 0; i < 6; i++) curls += '<path d="M0 ' + (62 + i * 15) + 'Q' + (34 + i * 3) + ' ' + (52 + i * 15) + ' ' + (64 + i * 5) + ' ' + (66 + i * 15) + '" fill="none" stroke="' + P.mint + '" stroke-width="1.6" opacity="' + n(0.75 - i * 0.07) + '" stroke-linecap="round"/>';
    let crowd = '';
    for (let i = 0; i < 9; i++) crowd += k.person(182 + i * 13, 148 - (i % 3) * 4 - i, 17 - i * 0.7, mx(P.ink, P.green, 0.25), i % 3 === 0 ? { staff: true } : null);
    let stones = '';
    for (let i = 0; i < 12; i++) {
      const row = i < 5 ? 0 : i < 9 ? 1 : 2;
      const col = i - (row === 0 ? 0 : row === 1 ? 5 : 9);
      stones += '<ellipse cx="' + n(224 + col * 11 + row * 6) + '" cy="' + n(170 - row * 7) + '" rx="6" ry="4.2" fill="' + mx(P.haze, P.ink, 0.35 - row * 0.08) + '"/>';
    }
    return sc('jordan', {
      sky: k.S.dawn,
      light: { x: 206, y: 84, r: 96, c: P.gold, core: P.cream, rays: [-170, -10, 11, 150, 0.09] },
      hills: [[[100, [[5, 0.03, 1], [2, 0.08, 0]]], [114, [[4, 0.04, 2], [2, 0.1, 1]]]], mx(P.haze, P.gold, 0.35), P.green],
      ground: [L(126, mx(P.sand, P.clay, 0.35), 2)],
      mid: '<path d="M96 180Q150 128 208 126L262 126Q214 150 226 180Z" fill="' + mx(P.sand, P.cream, 0.4) + '"/>' +
        '<path d="M0 180V50Q20 34 44 46Q70 40 80 66Q104 84 98 110Q122 134 112 180Z" fill="' + water + '"/>' +
        '<path d="M0 180V86Q26 70 48 84Q74 88 72 116Q94 140 82 180Z" fill="' + mx(P.green, P.mid, 0.5) + '"/>' + curls +
        '<path d="M44 46Q70 40 80 66Q104 84 98 110Q122 134 112 180" fill="none" stroke="' + P.cream + '" stroke-width="2.4" opacity="0.85"/>' +
        crowd + chest(142, 160, 1.15, P.ink, P.gold) + stones,
      fore: [L(177, P.ink, 2, 1)]
    });
  }

  // Joshua 6: the wall breaks and topples outward in dust, and the seven priests raise their rams' horns before the ark
  function jerichoFalls() {
    const brick = mx(P.sand, P.clay, 0.45);
    let blocks = '';
    const falling = [[176, 112, -14], [192, 96, 22], [207, 120, -31], [166, 132, 40], [222, 101, 9], [186, 138, -52], [212, 142, 63], [156, 146, -24], [238, 128, -38], [173, 156, 12], [200, 158, -70], [146, 158, 33], [228, 150, 27]];
    falling.forEach((f, i) => {
      blocks += '<rect x="' + (f[0] - 8) + '" y="' + (f[1] - 4.5) + '" width="' + (16 - (i % 3) * 2) + '" height="' + (9 - (i % 2) * 2) + '" fill="' + mx(brick, P.ink, (i % 4) * 0.12) + '" transform="rotate(' + f[2] + ' ' + f[0] + ' ' + f[1] + ')"/>';
    });
    let courses = '';
    for (let i = 0; i < 6; i++) courses += '<path d="M236 ' + (82 + i * 12) + 'H300" stroke="' + mx(brick, P.ink, 0.35) + '" stroke-width="0.9"/>';
    let dust = '';
    [[170, 152, 26], [204, 146, 34], [238, 154, 22], [150, 162, 18], [190, 120, 18], [222, 134, 20]].forEach((d) => {
      dust += '<ellipse cx="' + d[0] + '" cy="' + d[1] + '" rx="' + d[2] + '" ry="' + n(d[2] * 0.55) + '" fill="' + P.cream + '" opacity="0.3"/>';
    });
    let priests = '';
    for (let i = 0; i < 7; i++) {
      const x = 52 + i * 11.5;
      priests += k.person(x, 164 - (i % 2) * 3, 26, P.ink) + '<path d="M' + (x + 3) + ' ' + (142 - (i % 2) * 3) + 'q10 -2 13 -11q1 -3 4 -3" fill="none" stroke="' + P.cream + '" stroke-width="2.2" stroke-linecap="round"/>';
    }
    let blasts = '';
    for (let i = 1; i <= 3; i++) blasts += '<path d="M' + (114 + i * 11) + ' ' + (130 - i * 8) + 'Q' + (128 + i * 15) + ' 132 ' + (114 + i * 11) + ' ' + (142 + i * 8) + '" fill="none" stroke="' + P.cream + '" stroke-width="1.6" opacity="' + n(0.8 - i * 0.18) + '" stroke-linecap="round"/>';
    return sc('jericho', {
      sky: k.S.dusk,
      light: { x: 252, y: 86, r: 90, c: P.ember },
      hills: [[[102, [[5, 0.03, 1], [2, 0.08, 0]]], [118, [[3, 0.04, 2], [2, 0.1, 1]]]], mx(P.gold, P.haze, 0.5), P.green],
      ground: [L(148, mx(P.clay, P.ink, 0.55), 2)],
      mid: '<path d="M236 154V74H248V66H258V74H270V66H280V74H292V66H300V154Z" fill="' + brick + '"/>' + courses +
        '<path d="M236 154V74L244 96L232 108L242 126L228 154Z" fill="' + mx(brick, P.ink, 0.4) + '"/>' +
        '<path d="M126 154V104H136V96H146V104H152L160 120L150 132L162 154Z" fill="' + mx(brick, P.ink, 0.3) + '"/>' +
        blocks + dust + blasts + priests,
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Joshua 10: a great sun held high over the hills, the moon over the far valley, hail falling on the road down, and two small figures looking up
  function sunStandsStill() {
    let hail = '';
    const r = k.rng(31);
    for (let i = 0; i < 40; i++) {
      const x = 182 + r() * 128;
      const y = 42 + r() * 96;
      hail += '<path d="M' + n(x) + ' ' + n(y) + 'l-4 -11" stroke="' + P.paper + '" stroke-width="0.9" opacity="0.5"/><circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(1 + r() * 1.8) + '" fill="' + P.paper + '"/>';
    }
    let spears = '';
    for (let i = 0; i < 7; i++) {
      const x = 52 + i * 11;
      spears += k.person(x, 152 + (i % 3) * 4, 18, P.ink) + '<path d="M' + (x + 4) + ' ' + (152 + (i % 3) * 4) + 'l5 -27" stroke="' + P.ink + '" stroke-width="1"/>';
    }
    return sc('sun', {
      sky: [[0, '#3a3a2a'], [0.35, '#a8803a'], [0.65, P.gold], [0.85, P.cream], [1, P.gold]],
      light: { x: 112, y: 54, r: 118, c: P.gold, rays: [0, 345, 24, 130, 0.12] },
      back: '<circle cx="112" cy="54" r="25" fill="' + P.cream + '"/><circle cx="112" cy="54" r="31" fill="none" stroke="' + P.cream + '" stroke-width="1.4" opacity="0.6"/>' +
        '<path d="M262 26A11 11 0 1 0 262 48A8 11 0 1 1 262 26Z" fill="' + P.paper + '" opacity="0.92"/>' + k.cloud(232, 40, 1.5, '#3d3626', 0.8) + k.cloud(288, 56, 1.3, '#3d3626', 0.75),
      hills: [[[108, [[7, 0.028, 2.2], [3, 0.08, 0]]], [126, [[5, 0.036, 0.6], [2, 0.1, 1]]]], mx(P.gold, P.clay, 0.45), mx(P.clay, P.ink, 0.45)],
      mid: hail + '<path d="M150 146Q196 130 230 142T320 146" fill="none" stroke="' + mx(P.sand, P.gold, 0.4) + '" stroke-width="4" opacity="0.7" stroke-linecap="round"/>' +
        spears + k.person(136, 166, 34, P.ink, { armUp: true, staff: false }),
      fore: [L(168, mx(P.ink, P.clay, 0.2), 3, 1), L(177, P.ink, 2, 0)]
    });
  }

  // Joshua 24: the great stone under the oak at Shechem between two mountains, Joshua speaking beside it and the tribes gathered to hear
  function chooseToday() {
    let crowd = '';
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 9; i++) crowd += k.person(166 + i * 15 + (row % 2) * 7, 146 + row * 12, 16 + row * 3, mx(P.ink, P.green, 0.35 - row * 0.15));
    }
    return sc('choosetoday', {
      sky: k.S.dawn,
      light: { x: 160, y: 92, r: 104, c: P.gold, core: P.cream, rays: [-165, -15, 13, 170, 0.1] },
      back: '<path d="M0 134L22 92L52 62L84 80L118 114L150 134Z" fill="' + mx(P.mid, P.haze, 0.35) + '"/><path d="M170 134L206 104L236 70L272 66L304 96L320 108V134Z" fill="' + mx(P.green, P.haze, 0.3) + '"/>',
      mist: [104, 44, P.cream, 0.4],
      ground: [L(134, mx(P.sand, P.green, 0.45), 2)],
      mid: k.tree(74, 154, 2.9, P.deep) + k.tree(96, 150, 1.6, mx(P.deep, P.green, 0.35)) +
        '<path d="M104 166L108 126Q114 114 125 118Q134 122 133 134L136 166Z" fill="' + mx(P.haze, P.paper, 0.25) + '"/><path d="M125 118Q134 122 133 134L136 166H124Z" fill="' + mx(P.haze, P.ink, 0.35) + '"/>' +
        crowd + k.person(148, 168, 38, P.ink, { armUp: true }),
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  const art = { 'jordan-crossing': jordanCrossing(), 'jericho-falls': jerichoFalls(), 'sun-stands-still': sunStandsStill(), 'choose-today': chooseToday() };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
