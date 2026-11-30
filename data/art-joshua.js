(function () {
  // Eight illustrations of Joshua, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces and no lettering; battles and judgment
  // are shown by implication (smoke, a heap of stones, an empty road) and nobody lies down.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const warm = mx(P.haze, P.gold, 0.3);
  const far = () => k.range([[98, [[4, 0.03, 1], [2, 0.09, 0]]], [114, [[3, 0.04, 2], [2, 0.1, 1]]]], warm, P.green);
  const heap = (x, y, s, fill) => [[-12, 0], [0, 0], [12, 0], [-6, -7], [6, -7], [0, -13]]
    .map((d, i) => '<ellipse cx="' + (x + d[0] * s) + '" cy="' + (y + d[1] * s) + '" rx="' + (7.4 * s) + '" ry="' + (4.6 * s) + '" fill="' + mx(fill, '#ffffff', (i % 3) * 0.07) + '"/>').join('');
  const smoke = (x, y, c) => '<path d="M' + x + ' ' + y + 'Q' + (x - 14) + ' ' + (y - 20) + ' ' + (x + 4) + ' ' + (y - 38) + 'Q' + (x + 22) + ' ' + (y - 54) + ' ' + (x + 6) + ' ' + (y - 76) + '" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round" opacity="0.55"/>';

  // Joshua 1: Joshua alone on the east bank at first light, the river before him and the land beyond
  function commissioned() {
    return sc('joshua-commissioned', {
      sky: k.S.dawn,
      light: { x: 232, y: 92, r: 92, c: P.gold, core: P.cream, rays: [-165, -15, 11, 140, 0.1] },
      back: far(),
      ground: [L(130, mx(P.mid, P.green, 0.4), 2)],
      mid: '<path d="M0 144Q90 132 170 146T320 140V160Q230 168 150 158T0 166Z" fill="' + mx(P.haze, P.mid, 0.35) + '"/>' +
        '<path d="M20 150Q80 144 130 152M190 150Q240 146 300 148" fill="none" stroke="' + P.mint + '" stroke-width="1.2" opacity="0.8"/>',
      fore: [L(166, mx(P.clay, P.ink, 0.65), 4, 2)],
      front: k.person(86, 170, 48, P.ink, { staff: true }) + k.tent(30, 176, 1.3, P.deep) + k.tent(284, 178, 1.1, P.deep)
    });
  }

  // Joshua 2: the city wall at night, one lit window with a scarlet cord, two men going down it
  function rahab() {
    let courses = '';
    for (let i = 0; i < 7; i++) courses += '<path d="M150 ' + (62 + i * 15) + 'H320" stroke="' + P.green + '" stroke-width="0.8" opacity="0.5"/>';
    return sc('rahab-and-the-spies', {
      sky: k.S.night, stars: [21, 60, [0, 0, 320, 90]],
      light: { x: 216, y: 84, r: 54, c: P.ember },
      back: k.moon('sc-rahabandthespies-moon-', 62, 36, 10, P.paper) + far(),
      ground: [L(142, P.deep, 2)],
      mid: '<path d="M150 166V48H162V40H176V48H190V40H204V48H218V40H232V48H320V166Z" fill="' + mx(P.deep, P.ink, 0.45) + '"/>' + courses +
        '<rect x="206" y="70" width="20" height="26" rx="9" fill="' + P.gold + '"/>' + k.person(218, 96, 20, P.ink) +
        '<path d="M212 94Q206 118 209 142Q210 152 208 160" fill="none" stroke="#b3352f" stroke-width="2.4" stroke-linecap="round"/>' +
        k.person(207, 134, 18, mx(P.haze, P.deep, 0.5), { armUp: true }) + k.person(120, 164, 20, mx(P.haze, P.deep, 0.55), { lean: -0.08 }),
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Joshua 5: tents on the plain of Jericho at evening, bread and roasted grain by a fire, wheat standing in the field
  function gilgal() {
    let wheat = '';
    for (let i = 0; i < 15; i++) wheat += k.grain(196 + i * 8.4, 168 - (i % 3) * 5, 1.15, P.gold);
    return sc('gilgal-passover', {
      sky: k.S.dusk,
      light: { x: 96, y: 150, r: 60, c: P.ember },
      back: far() + k.wall(268, 126, 0.6, mx(P.deep, P.haze, 0.2), P.gold),
      ground: [L(132, mx(P.clay, P.ink, 0.45), 2)],
      mid: k.tent(36, 152, 1.5, P.ink, P.gold) + k.tent(164, 150, 1.2, P.ink, P.gold) + k.flame(96, 166, 1.6, P.ember) + k.flame(100, 166, 1, P.cream) +
        k.seated(70, 168, 28, P.ink) + k.seated(122, 168, 28, P.ink) + k.seated(142, 170, 22, P.ink) +
        '<ellipse cx="84" cy="170" rx="6" ry="2.4" fill="' + P.sand + '"/><ellipse cx="110" cy="171" rx="6" ry="2.4" fill="' + P.sand + '"/>' + wheat,
      fore: [L(177, P.ink, 2, 1)]
    });
  }

  // Joshua 7-8: a heap of stones in a dark valley on the left; far up on the right, smoke over Ai
  function aiAndAchan() {
    return sc('ai-and-achan', {
      sky: [[0, '#0d1416'], [0.55, '#3a3430'], [0.82, '#8a6040'], [1, '#b8892f']],
      light: { x: 244, y: 92, r: 60, c: P.ember },
      back: '<path d="M0 134V62L36 48L74 82L120 118L166 130Z" fill="' + mx(P.deep, P.haze, 0.2) + '"/><path d="M150 134L198 108L222 86L282 84L320 70V134Z" fill="' + mx(P.deep, P.haze, 0.12) + '"/>' +
        smoke(244, 84, '#2a2624') + k.wall(250, 92, 0.55, P.ink, P.ember),
      ground: [L(132, mx(P.clay, P.ink, 0.7), 2)],
      mid: heap(92, 162, 1.7, mx(P.haze, P.ink, 0.5)) + k.person(180, 166, 30, P.ink, { lean: -0.12 }) + k.altar(268, 150, 1.5, mx(P.haze, P.ink, 0.4), P.ember),
      fore: [L(172, P.ink, 3, 1)]
    });
  }

  // Joshua 9: travellers with patched sacks and split wineskins and mouldy bread standing before Israel's tents
  function gibeon() {
    return sc('gibeonite-treaty', {
      sky: k.S.noon,
      light: { x: 252, y: 44, r: 70, c: P.gold, core: P.cream },
      back: far(),
      ground: [L(134, mx(P.sand, P.clay, 0.45), 2)],
      mid: k.beast(46, 162, 1.8, mx(P.ink, P.clay, 0.3), 'goat') + k.person(86, 164, 34, P.ink, { staff: true, lean: 0.07 }) + k.person(110, 166, 32, P.ink, { carry: true }) +
        '<path d="M126 168Q122 156 130 152Q138 156 136 168Z" fill="' + P.clay + '"/><path d="M129 158l4 6" stroke="' + P.cream + '" stroke-width="1"/>' +
        '<ellipse cx="150" cy="167" rx="8" ry="4" fill="' + mx(P.sand, P.green, 0.4) + '"/><circle cx="147" cy="166" r="1.4" fill="' + P.green + '"/><circle cx="153" cy="168" r="1.2" fill="' + P.green + '"/>' +
        k.person(196, 166, 36, P.deep, { armUp: true }) + k.person(218, 167, 34, P.deep) + k.tent(268, 158, 1.8, P.deep, P.ink) + k.tent(300, 148, 1, mx(P.deep, P.haze, 0.3)),
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  // Joshua 11: a burning city on its mound above the waters, abandoned chariot wheels in the foreground
  function northern() {
    const wheel = (x, y, r) => '<g fill="none" stroke="' + P.ink + '" stroke-width="2"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><path d="M' + (x - r) + ' ' + y + 'H' + (x + r) + 'M' + x + ' ' + (y - r) + 'V' + (y + r) + 'M' + (x - r * 0.7) + ' ' + (y - r * 0.7) + 'L' + (x + r * 0.7) + ' ' + (y + r * 0.7) + 'M' + (x + r * 0.7) + ' ' + (y - r * 0.7) + 'L' + (x - r * 0.7) + ' ' + (y + r * 0.7) + '"/></g>';
    return sc('northern-kings', {
      sky: [[0, '#1a2426'], [0.5, '#5a5a4a'], [0.82, '#c09050'], [1, P.gold]],
      light: { x: 214, y: 90, r: 66, c: P.ember },
      back: far() + '<path d="M164 134Q188 100 204 98H248Q268 104 290 134Z" fill="' + mx(P.clay, P.ink, 0.65) + '"/>' + smoke(212, 96, '#26221e') + smoke(240, 98, '#332c26') +
        k.wall(226, 102, 0.8, P.ink, P.ember) + k.flame(206, 80, 1, P.ember) + k.flame(244, 78, 1.2, P.ember),
      ground: [L(134, mx(P.mid, P.haze, 0.35), 1)],
      mid: '<path d="M0 142H160M30 148H120M210 144H320" stroke="' + P.mint + '" stroke-width="1" opacity="0.75"/>',
      fore: [L(156, mx(P.clay, P.ink, 0.7), 3, 2)],
      front: wheel(74, 162, 13) + wheel(104, 170, 9) + '<path d="M74 162L132 150" stroke="' + P.ink + '" stroke-width="2.4" stroke-linecap="round"/>'
    });
  }

  // Joshua 13-19: hills divided into coloured fields by boundary stones, lots being cast beside the Tent of Meeting at Shiloh
  function divided() {
    const field = (d, c) => '<path d="' + d + '" fill="' + c + '"/>';
    let stones = '';
    [[84, 128], [150, 118], [214, 132], [262, 120], [118, 148]].forEach((s) => { stones += '<path d="M' + (s[0] - 3) + ' ' + s[1] + 'v-9q3 -4 6 0v9Z" fill="' + P.paper + '"/>'; });
    return sc('land-divided', {
      sky: k.S.day,
      light: { x: 60, y: 50, r: 70, c: P.gold, core: P.cream },
      back: k.range([[88, [[5, 0.03, 1], [2, 0.09, 0]]]], warm, P.green),
      ground: [L(108, mx(P.mid, P.haze, 0.25), 3)],
      mid: field('M0 118L96 108L130 152L0 160Z', mx(P.green, P.sand, 0.3)) + field('M96 108L190 112L214 142L130 152Z', mx(P.sand, P.gold, 0.35)) +
        field('M190 112L320 108V138L214 142Z', mx(P.mid, P.green, 0.4)) + field('M214 142L320 138V180H190Z', mx(P.sand, P.clay, 0.45)) + stones +
        k.tent(258, 150, 2.2, P.ink, P.gold),
      fore: [L(164, mx(P.clay, P.ink, 0.6), 2, 1)],
      front: k.pot(128, 172, 1.3, P.sand) + k.person(104, 174, 36, P.ink, { armUp: true }) + k.person(152, 175, 34, P.ink) + k.person(172, 177, 32, P.ink)
    });
  }

  // Joshua 22: a great altar on the bank of the Jordan, with two groups meeting beside it
  function witness() {
    return sc('refuge-and-witness-altar', {
      sky: k.S.dusk,
      light: { x: 160, y: 104, r: 78, c: P.gold },
      back: far(),
      ground: [L(130, mx(P.clay, P.ink, 0.5), 2)],
      mid: '<path d="M0 146Q100 136 180 150T320 142V160Q220 170 140 158T0 164Z" fill="' + mx(P.haze, P.green, 0.4) + '"/>' + k.altar(160, 142, 3.4, mx(P.haze, P.ink, 0.45)),
      fore: [L(166, P.deep, 2, 1)],
      front: k.person(60, 175, 34, P.ink, { staff: true }) + k.person(80, 176, 31, P.ink) + k.person(98, 177, 30, P.ink) +
        k.person(214, 175, 34, P.ink, { armUp: true }) + k.person(236, 176, 31, P.ink) + k.person(256, 177, 30, P.ink)
    });
  }

  const art = {
    'joshua-commissioned': commissioned(), 'rahab-and-the-spies': rahab(), 'gilgal-passover': gilgal(), 'ai-and-achan': aiAndAchan(),
    'gibeonite-treaty': gibeon(), 'northern-kings': northern(), 'land-divided': divided(), 'refuge-and-witness-altar': witness()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
