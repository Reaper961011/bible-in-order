(function () {
  // Four illustrations for Numbers 1-10:10, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces: people are silhouettes.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const warm = mx(P.haze, P.gold, 0.3);
  const line = (d, w, c, op) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + (op || 1) + '"/>';
  const standard = (x, y, c) => line('M' + x + ' ' + y + 'V' + (y - 26), 1.4, P.ink) + '<path d="M' + x + ' ' + (y - 26) + 'h12v8h-12Z" fill="' + c + '"/>';

  // Numbers 1-4: the tent in the middle, the tribes round it in four groups, a standard at the head of each
  function countingAndCamping() {
    let around = '';
    [[88, 138], [232, 138], [160, 118], [160, 160]].forEach((g, gi) => {
      for (let i = 0; i < 3; i++) around += k.tent(g[0] - 22 + i * 22, g[1] + (gi === 3 ? 0 : (i % 2) * 3), gi >= 2 ? 0.8 : 1.1, P.ink, i === 1 ? P.ember : null);
    });
    return sc('counting-and-camping', {
      sky: [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]],
      light: { x: 160, y: 40, r: 90, c: P.gold, core: P.cream },
      hills: [[H(104, 3), H(114, 3, 1)], warm, P.green],
      ground: [L(122, mx(P.sand, P.clay, 0.45), 1.2)],
      mid: around + k.tent(160, 144, 1.6, mx(P.ink, P.goldDeep, 0.25), P.gold) + standard(56, 126, P.ember) + standard(264, 126, P.green) + standard(160, 100, P.goldDeep) + standard(160, 176, P.mid),
      fore: [L(176, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  // Numbers 5-6: a priest with his hands lifted over the sleeping camp at first light, and a jar and a bowl for the vows
  function campLawsAndBlessing() {
    let tents = '';
    for (let i = 0; i < 9; i++) tents += k.tent(30 + i * 32, 150 + (i % 2) * 3, 0.8, P.ink, i % 4 === 0 ? P.ember : null);
    return sc('camp-laws-and-blessing', {
      sky: [[0, P.green], [0.35, P.mid], [0.6, P.haze], [0.78, P.cream], [1, P.gold]],
      light: { x: 160, y: 118, r: 100, c: P.gold, core: P.cream, rays: [-170, -10, 15, 170, 0.1] },
      hills: [[H(112, 4), H(124, 3, 1)], warm, P.green],
      ground: [L(138, mx(P.green, P.deep, 0.35), 1.5)],
      mid: '<path d="M126 150Q160 110 194 150Z" fill="' + P.ink + '"/>' + k.person(160, 118, 34, P.ink, { armUp: true }) + k.person(150, 119, 34, P.ink) + tents,
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Numbers 7-8: covered wagons and oxen in a line before the tent, and bowls set out on a low table
  function giftsAndLevites() {
    const bowls = [236, 250, 264, 278].map((x) => '<path d="M' + (x - 6) + ' 140Q' + x + ' 150 ' + (x + 6) + ' 140Z" fill="' + P.gold + '"/>').join('');
    return sc('gifts-and-levites', {
      sky: [[0, P.green], [0.4, P.mid], [0.7, P.haze], [0.9, P.cream], [1, P.gold]],
      light: { x: 240, y: 90, r: 80, c: P.gold, core: P.cream },
      hills: [[H(112, 3)], warm, P.green],
      ground: [L(138, mx(P.sand, P.clay, 0.5), 1.5)],
      mid: k.tent(250, 136, 2.2, P.ink, P.ember) + '<rect x="224" y="144" width="62" height="3" fill="' + P.clay + '"/><rect x="230" y="146" width="3" height="14" fill="' + P.clay + '"/><rect x="278" y="146" width="3" height="14" fill="' + P.clay + '"/>' + bowls +
        k.wagon(46, 162, 1.5, P.ink) + k.beast(86, 160, 1.4, P.ink, 'ox') + k.wagon(120, 164, 1.5, P.ink) + k.beast(158, 162, 1.4, P.ink, 'ox') + k.person(196, 160, 30, P.ink, { staff: true }),
      fore: [L(172, mx(P.clay, P.ink, 0.65), 2, 1)]
    });
  }

  // Numbers 9-10: a cloud resting on the tent with fire in it at dusk, the camp spread beneath, and a pair of silver trumpets in the foreground
  function passoverCloudTrumpets() {
    let tents = '';
    for (let i = 0; i < 11; i++) tents += k.tent(20 + i * 28, 150 + (i % 3) * 3, 0.7, P.ink, i % 4 === 1 ? P.ember : null);
    const trumpet = (x, r) => '<g transform="rotate(' + r + ' ' + x + ' 160)"><path d="M' + x + ' 160H' + (x + 40) + '" stroke="' + P.haze + '" stroke-width="2.4" stroke-linecap="round"/><path d="M' + (x + 40) + ' 160L' + (x + 52) + ' 154V166Z" fill="' + P.haze + '"/></g>';
    return sc('passover-cloud-trumpets', {
      sky: [[0, '#0a1620'], [0.45, P.deep], [0.78, '#8a5a3a'], [1, P.ember]],
      stars: [14, 30, [0, 0, 320, 50]],
      light: { x: 160, y: 88, r: 90, c: P.ember },
      back: k.cloud(160, 70, 4.4, P.haze, 0.8) + k.cloud(124, 84, 2.8, P.mint, 0.65) + k.cloud(198, 86, 3, P.haze, 0.7) + k.glow('sc-passovercloudtrumpets-fire', 160, 92, 40, P.gold, null),
      ground: [L(142, mx(P.green, P.deep, 0.6), 1.5)],
      mid: k.tent(160, 146, 2.4, P.ink, P.gold) + tents,
      fore: [L(176, P.ink, 2, 1)],
      front: trumpet(104, -12) + trumpet(150, 8)
    });
  }

  const art = { 'counting-and-camping': countingAndCamping(), 'camp-laws-and-blessing': campLawsAndBlessing(), 'gifts-and-levites': giftsAndLevites(), 'passover-cloud-trumpets': passoverCloudTrumpets() };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
