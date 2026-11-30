(function () {
  // Six illustrations for Deuteronomy 1-10, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces and no lettering: people are
  // silhouettes, and the tablets are plain stone. Nobody lies down in any of these six.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const warm = mx(P.haze, P.gold, 0.3);
  const n = (x) => Math.round(x * 10) / 10;

  // Deuteronomy 1-3: a man with a staff on a rise at dusk, looking back along a long road to a far mountain in haze
  function mosesLooksBack() {
    return sc('moses-looks-back', {
      sky: k.S.dusk,
      light: { x: 252, y: 98, r: 84, c: P.gold },
      back: k.range([[92, [[4, 0.03, 1], [2, 0.09, 0]]], [106, [[3, 0.04, 2], [2, 0.1, 1]]]], warm, P.green) +
        '<path d="M236 118L270 62L306 118Z" fill="' + mx(P.deep, P.haze, 0.45) + '"/>',
      ground: [L(130, mx(P.clay, P.ink, 0.5), 2)],
      mid: '<path d="M26 176Q110 152 150 142T252 118" fill="none" stroke="' + mx(P.sand, P.gold, 0.3) + '" stroke-width="5" stroke-linecap="round" opacity="0.85"/>' +
        '<path d="M26 176Q110 152 150 142T252 118" fill="none" stroke="' + P.cream + '" stroke-width="1" stroke-dasharray="3 6" opacity="0.5"/>' +
        k.person(58, 160, 32, P.ink, { staff: true }),
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 4: a mountain wrapped in dark cloud with fire glowing inside it, and a small camp far below; no form is shown
  function keepTheLaw() {
    let tents = '';
    for (let i = 0; i < 10; i++) tents += k.tent(40 + i * 27, 160 + (i % 2) * 3, 0.7, P.ink);
    return sc('keep-the-law', {
      sky: [[0, '#090e18'], [0.5, '#1b2236'], [0.8, '#5a3a30'], [1, '#8a4a30']],
      stars: [4, 30, [0, 0, 320, 50]],
      light: { x: 160, y: 104, r: 96, c: P.ember },
      back: '<path d="M70 156L130 80L160 56L192 74L258 156Z" fill="' + mx(P.deep, P.ink, 0.7) + '"/>' +
        k.glow('sc-keepthelaw-fire', 160, 108, 56, P.ember, null) + k.flame(160, 112, 2.4, P.ember) +
        k.cloud(160, 70, 2.6, '#2a2326', 0.85) + k.cloud(112, 90, 1.7, '#2a2326', 0.75) + k.cloud(208, 92, 1.7, '#2a2326', 0.75),
      ground: [L(150, mx(P.clay, P.ink, 0.65), 1.5)],
      mid: tents,
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 5: two plain tablets standing in gold light before a smoking mountain
  function tenWordsAgain() {
    const tablet = (x) => '<path d="M' + x + ' 152V84A15 15 0 0 1 ' + (x + 30) + ' 84V152Z" fill="' + P.cream + '"/>' +
      '<path d="M' + (x + 5) + ' 148V86A10 10 0 0 1 ' + (x + 25) + ' 86V148Z" fill="none" stroke="' + mx(P.goldDeep, P.cream, 0.4) + '" stroke-width="1"/>';
    return sc('ten-words-again', {
      sky: [[0, '#10141f'], [0.5, '#2a2a3a'], [0.78, '#8a5a44'], [1, P.gold]],
      light: { x: 160, y: 100, r: 96, c: P.gold, rays: [-170, -10, 11, 200, 0.1] },
      back: '<path d="M30 150L120 70L160 48L206 76L296 150Z" fill="' + mx(P.deep, P.ink, 0.6) + '"/>' +
        k.cloud(150, 60, 2.2, '#3a3338', 0.7) + k.cloud(200, 74, 1.6, '#3a3338', 0.55),
      ground: [L(148, mx(P.clay, P.ink, 0.6), 1.5)],
      mid: tablet(128) + tablet(162),
      fore: [L(170, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 7: a dim hill with a toppled pillar, a broken altar and a cut pole lying in rubble; no people
  function nationsAndIdols() {
    const rubble = [[96, 154, 14, 8, -12], [112, 158, 10, 6, 8], [186, 156, 12, 7, 15], [204, 154, 9, 6, -6], [150, 160, 8, 5, 20]]
      .map((r) => '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="' + P.ink + '" transform="rotate(' + r[4] + ' ' + r[0] + ' ' + r[1] + ')"/>').join('');
    return sc('nations-and-idols', {
      sky: [[0, '#1a1318'], [0.5, '#4a2a30'], [0.8, '#8a5a40'], [1, P.ember]],
      light: { x: 70, y: 112, r: 70, c: P.ember },
      back: k.range([[100, [[4, 0.03, 1], [2, 0.09, 0]]]], mx(P.haze, P.clay, 0.4), P.deep) +
        k.columns(236, 130, 1, mx(P.deep, P.ink, 0.5), 2, 26),
      ground: [L(142, mx(P.clay, P.ink, 0.6), 1.5)],
      mid: k.altar(132, 156, 1.5, P.ink, null) + rubble +
        '<rect x="170" y="150" width="46" height="5" fill="' + P.ink + '" transform="rotate(-8 170 150)"/>' +
        '<path d="M262 160L296 150" stroke="' + P.ink + '" stroke-width="3" stroke-linecap="round"/><path d="M270 158L272 152M280 155L282 149M290 152L292 146" stroke="' + P.ink + '" stroke-width="1.4"/>' +
        k.mist('sc-nationsandidols-mist', 118, 50, P.haze, 0.35),
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 8: dry sand with pale flecks of manna on the left, and a green watered land with palms on the right
  function rememberTheWilderness() {
    const rnd = k.rng(8);
    let flecks = '';
    for (let i = 0; i < 26; i++) flecks += '<circle cx="' + n(10 + rnd() * 140) + '" cy="' + n(146 + rnd() * 26) + '" r="' + n(0.8 + rnd() * 0.8) + '" fill="' + P.cream + '" opacity="0.85"/>';
    return sc('remember-the-wilderness', {
      sky: k.S.day,
      light: { x: 272, y: 58, r: 74, c: P.gold, core: P.cream },
      back: k.range([[92, [[4, 0.03, 1], [2, 0.09, 0]]], [106, [[3, 0.04, 2], [2, 0.1, 1]]]], warm, P.green),
      ground: [L(130, mx(P.sand, P.clay, 0.45), 2)],
      mid: '<path d="M170 180V126Q220 114 320 120V180Z" fill="' + mx(P.mid, P.green, 0.4) + '"/>' +
        '<path d="M172 156Q206 150 240 162" fill="none" stroke="' + P.mint + '" stroke-width="3" stroke-linecap="round"/>' +
        k.palm(254, 148, 1, P.deep) + k.palm(286, 150, 0.9, P.deep) + k.grain(206, 140, 1, P.gold) + k.grain(222, 138, 1, P.gold) + flecks +
        k.person(108, 164, 30, P.ink, { staff: true }),
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  // Deuteronomy 9-10: two broken pieces of a tablet on dusty ground beside a small brook, and a plain chest of wood on a rise in gold light
  function calfRecalled() {
    return sc('calf-recalled', {
      sky: k.S.dusk,
      light: { x: 238, y: 96, r: 86, c: P.gold, core: P.cream },
      back: k.range([[96, [[4, 0.03, 1], [2, 0.09, 0]]], [110, [[3, 0.04, 2], [2, 0.1, 1]]]], warm, P.green) +
        '<path d="M150 140L214 90L240 82L270 96L320 140Z" fill="' + mx(P.deep, P.ink, 0.5) + '"/>',
      ground: [L(142, mx(P.clay, P.ink, 0.55), 2)],
      mid: '<path d="M52 162L56 140L72 134L76 144L68 162Z" fill="' + P.cream + '"/>' +
        '<path d="M86 166L98 150L110 156L106 168Z" fill="' + mx(P.cream, P.sand, 0.3) + '"/>' +
        '<path d="M0 170Q60 162 130 170T230 168" fill="none" stroke="' + P.haze + '" stroke-width="3" opacity="0.7"/>' +
        '<circle cx="124" cy="160" r="1.2" fill="' + P.cream + '" opacity="0.7"/><circle cx="134" cy="156" r="1" fill="' + P.cream + '" opacity="0.6"/><circle cx="146" cy="162" r="1.4" fill="' + P.cream + '" opacity="0.5"/>' +
        k.ark(238, 128, 1.3, P.ink, P.goldDeep) + k.glow('sc-calfrecalled-ark', 238, 120, 34, P.gold, null),
      fore: [L(176, P.ink, 2, 1)]
    });
  }

  const art = {
    'moses-looks-back': mosesLooksBack(), 'keep-the-law': keepTheLaw(), 'ten-words-again': tenWordsAgain(),
    'nations-and-idols': nationsAndIdols(), 'remember-the-wilderness': rememberTheWilderness(), 'calf-recalled': calfRecalled()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
