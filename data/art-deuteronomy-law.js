(function () {
  // Eight illustrations for Deuteronomy 11-33, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces and no lettering. The hard
  // laws (13, 20 and 21-25) are not drawn as events: the scenes show the gate, the road, the harvest and the household around them. Nobody lies down.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const warm = mx(P.haze, P.gold, 0.3);
  const n = (x) => Math.round(x * 10) / 10;

  // Deuteronomy 11: rain on green fields on the left and dry cracked ground in the sun on the right, with one small figure standing between them
  function blessingAndCurseSet() {
    const cracks = '<path d="M200 150L216 160L208 172M240 148L252 158L262 156M274 160L286 168M226 166L240 172" fill="none" stroke="' + P.ink + '" stroke-width="1.1" opacity="0.6"/>';
    return sc('blessing-and-curse-set', {
      sky: k.S.day,
      light: { x: 262, y: 56, r: 80, c: P.gold, core: P.cream },
      back: '<clipPath id="sc-blessingandcurseset-clip"><rect x="0" y="0" width="160" height="180"/></clipPath>' +
        '<g clip-path="url(#sc-blessingandcurseset-clip)">' + k.cloud(70, 40, 2.4, '#30403f', 0.8) + k.cloud(120, 56, 1.6, '#30403f', 0.7) + k.rain(11, 46, P.haze, 0.55) + '</g>' +
        k.range([[96, [[4, 0.03, 1], [2, 0.09, 0]]]], warm, P.green),
      ground: [L(130, mx(P.mid, P.green, 0.4), 2)],
      mid: '<path d="M160 180V128Q230 122 320 128V180Z" fill="' + mx(P.sand, P.clay, 0.5) + '"/>' + cracks +
        k.grain(30, 150, 1.2, P.gold) + k.grain(48, 152, 1.2, P.gold) + k.grain(66, 150, 1.2, P.gold) + k.grain(86, 152, 1.2, P.gold) + k.grain(106, 150, 1.2, P.gold) +
        k.person(160, 164, 26, P.ink),
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 12: many small standing stones on dim far hills, and one bright altar with smoke under a column of light
  function onePlace() {
    let stones = '';
    for (let i = 0; i < 9; i++) stones += '<rect x="' + (20 + i * 22) + '" y="' + (112 - (i % 3) * 5) + '" width="4" height="9" fill="' + mx(P.deep, P.haze, 0.35) + '"/>';
    return sc('one-place', {
      sky: [[0, '#10161f'], [0.5, '#2a3040'], [0.8, '#8a6a4a'], [1, P.gold]],
      light: { x: 226, y: 100, r: 84, c: P.gold },
      back: k.range([[104, [[4, 0.03, 1], [2, 0.09, 0]]], [118, [[3, 0.04, 2], [2, 0.1, 1]]]], mx(P.haze, P.deep, 0.4), P.deep) + stones +
        '<path d="M214 0H238L252 150H200Z" fill="' + P.gold + '" opacity="0.2"/>',
      ground: [L(142, mx(P.clay, P.ink, 0.6), 1.5)],
      mid: k.altar(226, 152, 2, P.ink, P.ember) + '<path d="M226 120Q214 104 228 90Q240 76 226 60" fill="none" stroke="' + P.haze + '" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>' +
        k.tent(66, 160, 0.9, P.ink) + k.tent(284, 160, 0.9, P.ink),
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 13-15: a town gate in evening light, with the tithe at its foot: sheaves, jars and a lamb
  function prophetsFoodTithes() {
    return sc('prophets-food-tithes', {
      sky: k.S.dusk,
      light: { x: 258, y: 98, r: 80, c: P.gold },
      back: k.range([[96, [[4, 0.03, 1], [2, 0.09, 0]]]], warm, P.green) + k.wall(212, 142, 1.4, P.ink, P.gold),
      ground: [L(142, mx(P.clay, P.ink, 0.55), 2)],
      mid: k.sheaf(64, 164, 1.5, P.gold) + k.sheaf(82, 166, 1.5, P.gold) + k.sheaf(100, 164, 1.5, P.gold) +
        k.pot(130, 168, 1.1, P.clay) + k.pot(146, 169, 0.9, P.clay) + k.beast(172, 170, 1, P.ink, 'lamb'),
      fore: [L(178, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 16-18: elders seated at a city gate with a scroll, and a leafy booth beside it
  function feastsJudgesKing() {
    return sc('feasts-judges-king', {
      sky: k.S.dawn,
      light: { x: 66, y: 96, r: 84, c: P.gold },
      back: k.range([[96, [[4, 0.03, 1], [2, 0.09, 0]]]], warm, P.green) + k.wall(166, 140, 1.5, P.ink, P.cream),
      ground: [L(142, mx(P.sand, P.clay, 0.5), 2)],
      mid: k.seated(128, 164, 26, P.ink) + k.seated(152, 165, 26, P.ink) + k.seated(176, 164, 26, P.ink) +
        '<rect x="196" y="150" width="9" height="5" rx="2" fill="' + P.cream + '"/>' +
        k.tree(262, 160, 1.2, P.deep) + '<path d="M240 164L252 138L276 138L288 164Z" fill="' + mx(P.mid, P.green, 0.5) + '" opacity="0.85"/>',
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 19-21: a walled town on a hill in first light, an open gate, and a single figure hurrying toward it along the road
  function refugeWitnessesWar() {
    return sc('refuge-witnesses-war', {
      sky: k.S.dawn,
      light: { x: 246, y: 80, r: 90, c: P.gold, core: P.cream },
      back: k.range([[100, [[4, 0.03, 1], [2, 0.09, 0]]]], warm, P.green) +
        '<path d="M170 140L210 104L282 104L320 140Z" fill="' + mx(P.clay, P.ink, 0.6) + '"/>' + k.wall(246, 106, 1.1, P.ink, P.gold),
      ground: [L(142, mx(P.clay, P.ink, 0.5), 2)],
      mid: '<path d="M30 178Q120 156 190 140Q230 128 246 108" fill="none" stroke="' + mx(P.sand, P.gold, 0.3) + '" stroke-width="5" stroke-linecap="round" opacity="0.85"/>' +
        k.person(110, 156, 28, P.ink, { lean: 0.18 }),
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 21-25: a flat-roofed house with a low wall on its roof, an ox on the threshing floor and sheaves left standing at the field's edge
  function familyAndDailyLife() {
    let parapet = '';
    for (let i = 0; i < 8; i++) parapet += '<rect x="' + (38 + i * 11) + '" y="98" width="6" height="7" fill="' + mx(P.clay, P.ink, 0.4) + '"/>';
    return sc('family-and-daily-life', {
      sky: k.S.day,
      light: { x: 270, y: 56, r: 76, c: P.gold, core: P.cream },
      back: k.range([[96, [[4, 0.03, 1], [2, 0.09, 0]]]], warm, P.green),
      ground: [L(132, mx(P.sand, P.clay, 0.45), 2)],
      mid: '<path d="M36 150V104H128V150Z" fill="' + mx(P.sand, P.clay, 0.5) + '"/><rect x="34" y="104" width="96" height="3" fill="' + mx(P.clay, P.ink, 0.5) + '"/>' + parapet +
        '<path d="M76 150V124A8 8 0 0 1 92 124V150Z" fill="' + P.ink + '"/>' + k.beast(170, 156, 1.3, P.ink, 'ox') +
        k.sheaf(214, 160, 1.3, P.gold) + k.sheaf(232, 162, 1.3, P.gold) + k.sheaf(250, 160, 1.3, P.gold) + k.sheaf(268, 162, 1.3, P.gold),
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 26: a basket of firstfruits and a sheaf set down before an altar with a thread of smoke, over wide fields at dawn
  function firstfruitsAndCreed() {
    let fruit = '';
    [[142, 126], [152, 123], [162, 125], [172, 123], [180, 127], [157, 118], [168, 118]].forEach((f, i) => { fruit += '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="5" fill="' + (i % 2 ? P.ember : P.goldDeep) + '"/>'; });
    return sc('firstfruits-and-creed', {
      sky: k.S.dawn,
      light: { x: 252, y: 92, r: 88, c: P.gold, core: P.cream },
      back: k.range([[96, [[4, 0.03, 1], [2, 0.09, 0]]], [108, [[3, 0.04, 2], [2, 0.1, 1]]]], warm, P.green) + k.altar(250, 126, 1.2, P.ink, P.ember) +
        '<path d="M250 100Q242 88 252 78" fill="none" stroke="' + P.haze + '" stroke-width="2" stroke-linecap="round" opacity="0.6"/>',
      ground: [L(132, mx(P.mid, P.green, 0.4), 2)],
      mid: fruit + '<path d="M132 160L138 130H186L192 160Z" fill="' + mx(P.clay, P.goldDeep, 0.4) + '"/>' +
        '<path d="M136 140H188M135 150H190" stroke="' + mx(P.clay, P.ink, 0.5) + '" stroke-width="1"/>' + k.sheaf(100, 166, 1.6, P.gold) + k.sheaf(220, 166, 1.6, P.gold),
      fore: [L(178, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 31: a tent at night under a pillar of cloud that glows from within, with two figures standing at its door under many stars
  function joshuaSongBlessing() {
    return sc('joshua-song-blessing', {
      sky: [[0, '#050913'], [0.5, '#101a2e'], [0.85, '#1d3a3a'], [1, P.mid]],
      stars: [31, 70, [0, 0, 320, 90]],
      light: { x: 160, y: 80, r: 90, c: P.haze },
      back: '<path d="M148 118L172 118L182 10L138 10Z" fill="' + P.haze + '" opacity="0.4"/>' + k.glow('sc-joshuasongblessing-cloud', 160, 70, 60, P.cream, null) +
        k.range([[118, [[3, 0.03, 1], [2, 0.08, 0]]]], mx(P.deep, P.haze, 0.3), P.deep),
      ground: [L(146, mx(P.deep, P.ink, 0.6), 1.5)],
      mid: k.tent(160, 156, 2.6, P.ink, P.gold) + k.person(118, 162, 36, P.ink) + k.person(136, 164, 36, P.ink) +
        k.tent(44, 158, 0.9, P.ink) + k.tent(76, 160, 0.9, P.ink) + k.tent(256, 158, 0.9, P.ink) + k.tent(290, 160, 0.9, P.ink),
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  const art = {
    'blessing-and-curse-set': blessingAndCurseSet(), 'one-place': onePlace(), 'prophets-food-tithes': prophetsFoodTithes(),
    'feasts-judges-king': feastsJudgesKing(), 'refuge-witnesses-war': refugeWitnessesWar(), 'family-and-daily-life': familyAndDailyLife(),
    'firstfruits-and-creed': firstfruitsAndCreed(), 'joshua-song-blessing': joshuaSongBlessing()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
