(function () {
  // Six illustrations for Numbers 22-36, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces: people are silhouettes.
  // Balaam is a landmark scene and lives in data/art-landmarks.js. The hard chapters (Peor and Midian) are shown by implication only: a mountain, a mist,
  // a column marching away and smoke far off. No figure lies down in any of these six.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warm = mx(P.haze, P.gold, 0.3);
  const line = (d, w, c, op) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + (op || 1) + '"/>';

  // Numbers 25: a dark hill with a standing stone and a small fire on it, a red sky, and the camp below under a low pale mist
  function baalOfPeor() {
    let tents = '';
    for (let i = 0; i < 9; i++) tents += k.tent(26 + i * 33, 152 + (i % 2) * 3, 0.8, P.ink);
    return sc('baal-of-peor', {
      sky: [[0, '#140e14'], [0.45, '#4a2630'], [0.78, '#8a3a3a'], [1, P.ember]],
      light: { x: 224, y: 96, r: 80, c: P.ember },
      back: '<path d="M150 150L206 60L250 76L312 150Z" fill="' + mx(P.deep, P.ink, 0.5) + '"/>' +
        '<rect x="226" y="52" width="6" height="18" fill="' + P.ink + '"/>' + k.flame(252, 76, 1.2, P.ember) + line('M252 62Q248 52 254 44', 1.2, P.haze, 0.5),
      ground: [L(142, mx(P.clay, P.ink, 0.6), 1.5)],
      mid: tents + k.mist('sc-baalofpeor-mist', 128, 44, P.haze, 0.45),
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Numbers 26-27: a row of men standing to be counted before a priest at a table, and five women standing together to one side with a scroll before them
  function secondCensus() {
    const row = [40, 62, 84, 106, 128, 150].map((x, i) => k.person(x, 158 + (i % 2) * 2, 28, P.ink)).join('');
    const women = [226, 240, 254, 268, 282].map((x, i) => k.person(x, 160, 24 + (i % 2) * 2, P.ink)).join('');
    return sc('second-census', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 190, y: 66, r: 80, c: P.gold, core: P.cream },
      hills: [[H(110, 3)], warm, P.green],
      ground: [L(140, mx(P.sand, P.clay, 0.5), 1.5)],
      mid: row + k.person(180, 154, 34, P.ink, { staff: true }) + '<rect x="192" y="144" width="22" height="3" fill="' + P.clay + '"/><rect x="195" y="146" width="3" height="14" fill="' + P.clay + '"/><rect x="209" y="146" width="3" height="14" fill="' + P.clay + '"/><rect x="196" y="140" width="12" height="4" fill="' + P.cream + '"/>' + women,
      fore: [L(172, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  // Numbers 28-30: an altar with a flame between a moon and a sun, a lamb and a sheaf either side: the year's offerings
  function offeringsAndVows() {
    return sc('offerings-and-vows', {
      sky: [[0, '#0b1a1c'], [0.45, P.deep], [0.75, P.green], [1, P.gold]],
      stars: [17, 26, [0, 0, 320, 56]],
      light: { x: 252, y: 92, r: 70, c: P.gold, core: P.cream },
      back: k.moon('sc-offeringsandvows-moon', 62, 50, 11, P.cream),
      ground: [L(142, mx(P.green, P.deep, 0.5), 1.5)],
      mid: k.altar(160, 156, 2.4, P.ink, P.ember) + line('M160 124Q154 112 162 102Q168 92 160 80', 1.8, P.haze, 0.55) + k.sheep(100, 160, 1.5, P.ink) + k.sheaf(224, 162, 1.4, P.ink) + k.person(270, 160, 30, P.ink, { armUp: true }),
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Numbers 31: a column of small figures walking away at dusk with two silver trumpets, and thin smoke standing far off on the horizon
  function warOnMidian() {
    const column = [30, 46, 62, 78, 94, 110, 126, 142, 158].map((x, i) => k.person(x, 158 + (i % 2) * 2, 20, P.ink, { staff: i % 3 === 0 })).join('');
    const trumpet = (x) => line('M' + x + ' 124H' + (x + 22), 2, P.haze) + '<path d="M' + (x + 22) + ' 124L' + (x + 29) + ' 120V128Z" fill="' + P.haze + '"/>';
    const smoke = [228, 244, 262, 280].map((x, i) => line('M' + x + ' 118Q' + (x - 5) + ' ' + (96 - i * 3) + ' ' + (x + 2) + ' ' + (72 - i * 4), 2.4, P.haze, 0.35)).join('');
    return sc('war-on-midian', {
      sky: [[0, '#0b1a1c'], [0.4, P.deep], [0.7, '#7a4a3a'], [1, P.ember]],
      light: { x: 260, y: 118, r: 70, c: P.ember },
      hills: [[H(114, 3), H(124, 3, 1)], mx(P.haze, P.ember, 0.3), P.deep],
      ground: [L(142, mx(P.clay, P.ink, 0.6), 1.5)],
      mid: smoke + column + trumpet(170) + trumpet(176 + 28),
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Numbers 32: wide green country with a dark wooden pen, flocks spread over it, and the river showing as a silver thread in the distance
  function eastOfTheJordan() {
    let flock = '';
    for (let i = 0; i < 9; i++) flock += k.sheep(30 + i * 28 + (i % 2) * 8, 150 + (i % 3) * 7, 1.1 + (i % 2) * 0.2, P.ink);
    let pen = '';
    for (let i = 0; i < 6; i++) pen += '<rect x="' + (246 + i * 10) + '" y="132" width="1.8" height="14" fill="' + P.ink + '"/>';
    return sc('east-of-the-jordan', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
      light: { x: 250, y: 56, r: 76, c: P.gold, core: P.cream },
      hills: [[H(100, 4), H(112, 3, 1)], mx(P.haze, P.mid, 0.4), P.green],
      back: line('M0 118Q60 110 110 118T220 116T320 112', 2, P.haze, 0.8),
      ground: [L(130, mx(P.green, P.mid, 0.3), 2)],
      mid: flock + pen + '<rect x="244" y="138" width="52" height="1.6" fill="' + P.ink + '"/>' + k.person(226, 150, 30, P.ink, { staff: true }),
      fore: [L(172, mx(P.green, P.ink, 0.7), 2, 1)]
    });
  }

  // Numbers 33-36: a long road winding to a walled town with its gate open and lit, and one runner on the road heading for it
  function stagesBordersRefuge() {
    return sc('stages-borders-refuge', {
      sky: [[0, P.green], [0.4, P.mid], [0.7, P.haze], [0.9, P.cream], [1, P.gold]],
      light: { x: 100, y: 80, r: 80, c: P.gold, core: P.cream },
      hills: [[H(108, 4), H(120, 3, 1)], warm, P.green],
      back: k.wall(232, 126, 1.1, mx(P.green, P.deep, 0.5), P.gold) + k.glow('sc-stagesbordersrefuge-gate', 232, 122, 30, P.gold, null),
      ground: [L(138, mx(P.sand, P.clay, 0.45), 1.5)],
      mid: '<path d="M0 176Q80 166 130 154Q190 142 226 128L238 128Q206 148 150 160Q90 172 40 180Z" fill="' + mx(P.sand, P.gold, 0.35) + '"/>' +
        k.person(138, 156, 26, P.ink, { lean: 0.22 }) + [60, 96, 168].map((x, i) => '<rect x="' + x + '" y="' + (164 - i * 4) + '" width="3" height="8" fill="' + P.ink + '"/>').join(''),
      fore: [L(176, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  const art = {
    'baal-of-peor': baalOfPeor(), 'second-census': secondCensus(), 'offerings-and-vows': offeringsAndVows(),
    'war-on-midian': warOnMidian(), 'east-of-the-jordan': eastOfTheJordan(), 'stages-borders-refuge': stagesBordersRefuge()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
