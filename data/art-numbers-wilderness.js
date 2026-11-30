(function () {
  // Six illustrations for Numbers 10:11-21:35, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces: people are silhouettes.
  // The spies, Korah and the bronze serpent are landmark scenes and live in data/art-landmarks.js. Nothing in these six shows the dead.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warm = mx(P.haze, P.gold, 0.3);
  const line = (d, w, c, op) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + (op || 1) + '"/>';

  // Numbers 11: fire burning along the edge of the camp on the left, a great flock of quail coming in on the wind, and flakes of manna on the ground
  function fireMannaQuail() {
    const r = k.rng(41);
    let flock = '';
    for (let i = 0; i < 26; i++) flock += k.bird(120 + Math.round(r() * 190), 28 + Math.round(r() * 80), 0.9 + r() * 0.5, P.ink);
    let flakes = '';
    for (let i = 0; i < 40; i++) flakes += '<ellipse cx="' + Math.round(r() * 320) + '" cy="' + (150 + Math.round(r() * 14)) + '" rx="1.2" ry="0.6" fill="' + P.cream + '" opacity="0.8"/>';
    let tents = '';
    for (let i = 0; i < 6; i++) tents += k.tent(110 + i * 34, 146 + (i % 2) * 3, 0.9, P.ink);
    return sc('fire-manna-quail', {
      sky: [[0, P.deep], [0.4, P.green], [0.7, '#c99a4e'], [1, P.ember]],
      light: { x: 40, y: 130, r: 90, c: P.ember },
      back: flock,
      ground: [L(142, mx(P.clay, P.ink, 0.5), 1.5)],
      mid: k.flame(26, 150, 2.6, P.ember) + k.flame(44, 148, 3.2, P.gold) + k.flame(62, 150, 2.4, P.ember) + k.flame(80, 152, 2, P.gold) + tents + flakes,
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Numbers 12: the tent of meeting with the cloud at its door, the camp small behind, and one seated figure on her own outside it in pale light
  function miriamAndAaron() {
    let tents = '';
    for (let i = 0; i < 5; i++) tents += k.tent(30 + i * 22, 136, 0.7, mx(P.green, P.deep, 0.5));
    return sc('miriam-and-aaron', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
      light: { x: 190, y: 70, r: 80, c: P.gold, core: P.cream },
      hills: [[H(108, 3)], warm, P.green],
      ground: [L(140, mx(P.sand, P.clay, 0.4), 1.5)],
      mid: tents + k.tent(174, 150, 2.4, P.ink, P.gold) + k.cloud(174, 100, 3.2, P.haze, 0.8) + k.cloud(150, 112, 2, P.mint, 0.7) +
        '<ellipse cx="262" cy="156" rx="30" ry="6" fill="' + P.paper + '" opacity="0.7"/>' + k.seated(262, 160, 26, P.cream) + k.person(120, 160, 30, P.ink, { lean: 0.04 }),
      fore: [L(172, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  // Numbers 15: a man in a long robe with a row of short fringes hanging at the hem, and a blue cord on each corner, against the camp
  function lawsAndTassels() {
    let hem = '';
    for (let i = 0; i < 9; i++) hem += line('M' + (150 + i * 7) + ' 146v10', 1.4, P.mid);
    let tents = '';
    for (let i = 0; i < 7; i++) tents += k.tent(20 + i * 44, 146 + (i % 2) * 3, 0.9, P.ink);
    return sc('laws-and-tassels', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 250, y: 70, r: 80, c: P.gold, core: P.cream },
      hills: [[H(110, 3)], warm, P.green],
      ground: [L(138, mx(P.sand, P.clay, 0.5), 1.5)],
      mid: tents + k.person(176, 148, 66, P.ink, { staff: true }) + hem + '<circle cx="150" cy="152" r="1.6" fill="' + P.mid + '"/><circle cx="206" cy="152" r="1.6" fill="' + P.mid + '"/>',
      fore: [L(174, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  // Numbers 19: a red heifer standing before a small fire outside the camp, a jar of water, and a sprig of hyssop
  function duesAndRedHeifer() {
    const heifer = k.beast(116, 160, 2.1, P.ember, 'ox');
    const hyssop = line('M216 160Q214 142 220 128', 1.2, P.green) + '<circle cx="219" cy="130" r="2" fill="' + P.green + '"/><circle cx="223" cy="134" r="1.6" fill="' + P.green + '"/><circle cx="215" cy="136" r="1.6" fill="' + P.green + '"/>';
    let tents = '';
    for (let i = 0; i < 4; i++) tents += k.tent(236 + i * 22, 128, 0.7, mx(P.green, P.deep, 0.5));
    return sc('dues-and-red-heifer', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
      light: { x: 70, y: 70, r: 80, c: P.gold, core: P.cream },
      hills: [[H(108, 3)], warm, P.green],
      ground: [L(136, mx(P.sand, P.clay, 0.5), 1.5)],
      mid: tents + k.altar(176, 158, 1.5, P.ink, P.ember) + line('M176 136Q170 124 178 114Q184 106 178 96', 1.6, P.haze, 0.55) + heifer + hyssop + k.pot(250, 164, 1.1, P.ink) + k.person(78, 160, 30, P.ink, { staff: true }),
      fore: [L(174, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  // Numbers 20: water bursting from a rock on the left, and a bare mountain on the right with two small figures near its top
  function meribahAndAaronsDeath() {
    const rock = '<path d="M20 164Q16 118 52 108Q90 104 96 164Z" fill="' + P.ink + '"/>';
    const water = line('M92 130Q114 128 136 148Q146 156 158 160', 3.4, P.cream, 0.85) + line('M94 138Q116 138 134 156', 1.8, P.haze, 0.6);
    const drops = [[104, 120], [116, 126], [126, 138], [138, 148]].map((d) => '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="1.6" fill="' + P.cream + '" opacity="0.8"/>').join('');
    return sc('meribah-and-aarons-death', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 252, y: 54, r: 80, c: P.gold, core: P.cream },
      hills: [[H(112, 4), H(124, 3, 1)], mx(P.haze, P.sand, 0.4), P.clay],
      back: '<path d="M196 150L248 56L274 74L312 150Z" fill="' + mx(P.green, P.deep, 0.5) + '"/><path d="M248 56L274 74L312 150L236 150Z" fill="' + P.ink + '" opacity="0.4"/>',
      ground: [L(146, mx(P.sand, P.clay, 0.5), 1.5)],
      mid: rock + water + drops + k.person(64, 108, 22, P.ink, { armUp: true }) + k.person(238, 70, 9, P.ink) + k.person(246, 72, 8, P.ink),
      fore: [L(172, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  // Numbers 21: a well in open country with people gathered round it, digging with staves, and a walled town on the far hill
  function sihonAndOg() {
    const diggers = [[104, 160], [126, 162], [186, 160], [208, 162]].map((p, i) => k.person(p[0], p[1], 26, P.ink, { staff: true, lean: i < 2 ? 0.08 : -0.08 })).join('');
    return sc('sihon-and-og', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.mint], [1, P.paper]],
      light: { x: 60, y: 60, r: 80, c: P.gold, core: P.cream },
      hills: [[H(104, 4), H(116, 3, 1)], warm, P.green],
      back: k.wall(246, 112, 0.7, mx(P.green, P.deep, 0.45), P.ember),
      ground: [L(134, mx(P.green, P.deep, 0.3), 1.5)],
      mid: k.well(156, 158, 1.5, P.ink) + diggers + line('M146 128Q150 116 156 108', 1.2, P.haze, 0.5),
      fore: [L(172, mx(P.green, P.ink, 0.7), 2, 1)]
    });
  }

  const art = {
    'fire-manna-quail': fireMannaQuail(), 'miriam-and-aaron': miriamAndAaron(), 'laws-and-tassels': lawsAndTassels(),
    'dues-and-red-heifer': duesAndRedHeifer(), 'meribah-and-aarons-death': meribahAndAaronsDeath(), 'sihon-and-og': sihonAndOg()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
