(function () {
  // The landmark illustrations (nine of Genesis, five of Exodus, five of Leviticus and Numbers), drawn with the kit in data/art-kit.js. Each is 320 x 180, keyed by moment id.
  // The card shows them large (cropped a little at the sides), the popout never does, so keep the subject inside the middle 90%.
  // Composition: the subject sits on a third of the frame, light comes from one place, and ridges fade from haze to dark.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const n = (x) => Math.round(x * 10) / 10;
  const dome = (x, y, s, fill) => '<path d="M' + n(x - 8 * s) + ' ' + y + 'A' + n(8 * s) + ' ' + n(9 * s) + ' 0 0 1 ' + n(x + 8 * s) + ' ' + y + 'Z" fill="' + fill + '"/>';
  const hazeWarm = k.mix(P.haze, P.gold, 0.35);

  // Genesis 1: the first light over the deep
  function beginning() {
    const id = 'lm-beginning-';
    let streaks = '';
    for (let i = 0; i < 7; i++) streaks += '<ellipse cx="107" cy="' + (118 + i * 5) + '" rx="' + (5 + i * 5) + '" ry="1.3" fill="' + P.cream + '" opacity="' + n(0.6 - i * 0.07) + '"/>';
    return k.svg(
      k.sky(id + 'sky', [[0, '#06161a'], [0.3, P.deep], [0.5, P.green], [0.62, P.haze], [0.7, P.gold], [1, P.gold]]) +
      k.stars(7, 45, [0, 0, 320, 62], P.cream) +
      k.glow(id + 'sun', 107, 112, 110, P.gold, null) +
      k.rays(107, 112, -168, -12, 15, 190, P.gold, 0.11) +
      '<circle cx="107" cy="112" r="11" fill="' + P.cream + '"/>' +
      k.ridge(113, [[1.2, 0.09, 0], [0.8, 0.23, 1.3]], k.mix(P.gold, P.mid, 0.45)) +
      k.ridge(127, [[1.6, 0.07, 2], [1, 0.19, 0]], k.mix(P.mid, P.deep, 0.3)) +
      streaks +
      k.ridge(146, [[2, 0.06, 1], [1.2, 0.17, 3]], k.mix(P.green, P.deep, 0.6)) +
      k.ridge(163, [[2, 0.05, 0.5], [1, 0.14, 2]], P.deep)
    );
  }

  // Genesis 3: the tree, the serpent, and the first two people reaching
  function fall() {
    const id = 'lm-fall-';
    const fruit = [[216, 110], [233, 106], [226, 121], [211, 123], [239, 119], [221, 100]]
      .map((f) => '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="2" fill="' + P.gold + '"/><circle cx="' + f[0] + '" cy="' + f[1] + '" r="4.5" fill="' + P.gold + '" opacity="0.22"/>').join('');
    return k.svg(
      k.sky(id + 'sky', [[0, '#0b2a26'], [0.4, P.green], [0.68, '#c99a4e'], [0.8, P.gold], [1, P.gold]]) +
      k.glow(id + 'sun', 60, 112, 90, P.ember, null) +
      k.range([[104, [[5, 0.03, 1], [3, 0.07, 0]]], [116, [[4, 0.04, 2], [2, 0.1, 1]]], [130, [[3, 0.05, 0], [2, 0.12, 2]]]], k.mix(P.haze, P.gold, 0.3), P.green) +
      k.tree(40, 122, 0.7, k.mix(P.haze, P.green, 0.55)) + k.tree(78, 118, 0.55, k.mix(P.haze, P.green, 0.5)) +
      k.mist(id + 'mist', 112, 40, P.gold, 0.28) +
      k.ridge(150, [[2, 0.04, 0], [1.2, 0.1, 1]], P.deep) +
      k.tree(224, 152, 2, P.deep) + fruit +
      '<path d="M219 152C233 147 215 141 229 135C238 131 232 125 226 127" fill="none" stroke="#7fae8b" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="226" cy="126" r="2.3" fill="#7fae8b"/><circle cx="226.8" cy="125.6" r="0.55" fill="' + P.gold + '"/>' +
      k.person(168, 154, 34, P.ink) + k.person(186, 154, 36, P.ink, { armUp: true }) +
      k.ridge(166, [[2, 0.05, 2], [1, 0.14, 0]], P.ink)
    );
  }

  // Genesis 6-8: the ark on a rising sea, a break of light, a dove
  function flood() {
    const id = 'lm-flood-';
    const sea = (y, a, b, t) => k.ridge(y, [[a, 0.07, t], [b, 0.2, t + 1.5]], k.mix('#7fb3a3', P.deep, (y - 108) / 70));
    return k.svg(
      k.sky(id + 'sky', [[0, '#07191a'], [0.45, P.deep], [0.7, '#2f6e63'], [1, '#7fb3a3']]) +
      k.glow(id + 'light', 48, 100, 95, P.gold, null) +
      k.rays(48, 100, -150, -20, 9, 170, P.gold, 0.12) +
      '<g fill="#0b2a26" opacity="0.88"><ellipse cx="40" cy="18" rx="80" ry="26"/><ellipse cx="150" cy="12" rx="70" ry="22"/><ellipse cx="260" cy="20" rx="82" ry="28"/><ellipse cx="200" cy="52" rx="70" ry="15"/></g>' +
      k.rain(11, 70, P.mint, 0.3) +
      sea(110, 1.5, 1, 0) + sea(126, 2, 1.2, 1) +
      k.ark(214, 144, 1.15, P.ink, P.deep) + '<rect x="206" y="123" width="3.6" height="4.2" fill="' + P.gold + '"/><rect x="216" y="123" width="3.6" height="4.2" fill="' + P.gold + '"/>' +
      sea(142, 2.4, 1.4, 2) + sea(160, 2.6, 1.2, 3) +
      '<g><ellipse cx="150" cy="57" rx="4.6" ry="2.2" fill="' + P.paper + '"/><path d="M148 56Q152 46 159 50Q155 56 148 56Z" fill="' + P.paper + '"/><circle cx="155" cy="55" r="1.7" fill="' + P.paper + '"/><path d="M146 58Q141 60 138 59" stroke="' + P.gold + '" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>'
    );
  }

  // Genesis 11: the tower in the plain of Shinar, reaching into the cloud
  function babel() {
    const id = 'lm-babel-';
    const rnd = k.rng(5);
    let city = '';
    for (let x = 18; x < 150; x += 11) city += '<rect x="' + x + '" y="' + n(116 - 6 - rnd() * 12) + '" width="' + n(7 + rnd() * 6) + '" height="26" fill="' + k.mix(P.haze, P.green, 0.28) + '"/>';
    const brick = k.mix(P.sand, P.clay, 0.35);
    return k.svg(
      k.sky(id + 'sky', [[0, P.mid], [0.5, P.haze], [0.82, P.mint], [1, P.paper]]) +
      k.glow(id + 'sun', 64, 56, 90, P.gold, null) +
      k.ridge(118, [[3, 0.04, 1], [1.5, 0.11, 0]], k.mix(P.haze, P.paper, 0.2)) + city +
      k.mist(id + 'mist', 100, 40, P.paper, 0.5) +
      k.ridge(142, [[1.4, 0.05, 0], [0.8, 0.14, 2]], k.mix(P.sand, P.clay, 0.45)) +
      '<g stroke="' + P.clay + '" stroke-width="0.8" fill="none" opacity="0.75"><path d="M176 142L192 96M250 142L234 96M184 120L242 120M190 104L236 104"/></g>' +
      k.tower(213, 142, 2.2, brick, 6, P.clay) +
      k.rays(213, 80, -135, -45, 5, 64, P.gold, 0.22) +
      '<g fill="' + P.paper + '" opacity="0.8"><ellipse cx="190" cy="76" rx="26" ry="6"/><ellipse cx="240" cy="70" rx="24" ry="5.5"/><ellipse cx="214" cy="60" rx="30" ry="6"/></g>' +
      k.person(142, 150, 11, P.ink, { carry: true }) + k.person(158, 151, 11, P.ink, { carry: true }) + k.person(172, 151, 10, P.ink, { carry: true }) +
      '<g fill="' + P.clay + '"><rect x="84" y="148" width="9" height="4"/><rect x="95" y="148" width="9" height="4"/><rect x="89" y="144" width="9" height="4"/></g>' +
      k.ridge(160, [[1.6, 0.05, 1], [1, 0.15, 2]], k.mix(P.clay, P.ink, 0.45))
    );
  }

  // Genesis 12: Abram sets out at sunrise with his family and flocks
  function callOfAbram() {
    const id = 'lm-call-';
    return k.svg(
      k.sky(id + 'sky', [[0, P.green], [0.35, P.mid], [0.6, P.haze], [0.75, P.cream], [1, P.gold]]) +
      k.glow(id + 'sun', 236, 100, 120, P.gold, P.cream) +
      k.rays(236, 100, -175, -5, 15, 210, P.gold, 0.12) +
      k.range([[104, [[5, 0.03, 0], [3, 0.08, 2]]], [118, [[4, 0.04, 1], [2, 0.1, 0]]], [132, [[3, 0.05, 2], [2, 0.12, 1]]]], hazeWarm, P.green) +
      '<path d="M16 180C70 160 112 152 152 142S214 118 236 108" fill="none" stroke="' + P.sand + '" stroke-width="6" stroke-linecap="round" opacity="0.55"/>' +
      k.ridge(147, [[1.5, 0.05, 0]], P.deep) +
      k.camel(34, 150, 1, P.ink) + k.person(62, 150, 27, P.ink) + k.person(80, 150, 32, P.ink, { carry: true }) +
      k.person(106, 150, 40, P.ink, { staff: true, lean: 0.04 }) +
      k.sheep(140, 151, 1, P.ink) + k.sheep(156, 152, 0.9, P.ink) + k.sheep(172, 151, 1, P.ink) + k.sheep(188, 152, 0.8, P.ink) +
      k.ridge(164, [[2, 0.05, 2], [1, 0.14, 0]], P.ink)
    );
  }

  // Genesis 15: night, countless stars, and the fire passing between the pieces
  function abramCovenant() {
    const id = 'lm-abram-';
    const piece = (x) => '<ellipse cx="' + x + '" cy="149" rx="5.4" ry="2.4" fill="' + k.mix(P.clay, P.ink, 0.6) + '"/>';
    return k.svg(
      k.sky(id + 'sky', [[0, '#040f12'], [0.5, '#0b2a26'], [0.82, P.green], [1, P.mid]]) +
      '<ellipse cx="160" cy="62" rx="190" ry="17" transform="rotate(-22 160 62)" fill="' + P.mint + '" opacity="0.09"/>' +
      k.stars(21, 150, [0, 0, 320, 120], P.cream) + k.stars(33, 14, [90, 20, 190, 90], P.gold) +
      k.range([[134, [[4, 0.04, 0], [2, 0.1, 2]]], [142, [[3, 0.05, 1], [1.5, 0.13, 0]]]], k.mix(P.green, P.deep, 0.3), '#0b2a26') +
      k.glow(id + 'fire', 228, 140, 55, P.ember, null) +
      k.ridge(148, [[1.2, 0.05, 0]], P.ink) +
      [180, 192, 204, 246, 258, 270].map(piece).join('') +
      '<path d="M219 150Q219 142 225 142Q231 142 231 150Z" fill="' + P.ink + '"/>' + k.flame(225, 142, 1.3, P.ember) +
      '<path d="M225 138C218 128 232 120 224 106" fill="none" stroke="' + P.mint + '" stroke-width="3" stroke-linecap="round" opacity="0.3"/>' +
      '<path d="M234 150V128" stroke="' + P.clay + '" stroke-width="1.6"/>' + k.flame(234, 129, 1.7, P.gold) +
      k.person(106, 152, 42, P.ink, { armUp: true, lean: 0.03 }) +
      k.ridge(166, [[1.5, 0.05, 1]], P.ink)
    );
  }

  // Genesis 22: the mountain at dawn, the altar on the peak, a father and son climbing
  function moriah() {
    const id = 'lm-moriah-';
    return k.svg(
      k.sky(id + 'sky', [[0, P.green], [0.38, P.haze], [0.62, P.cream], [0.8, P.gold], [1, P.gold]]) +
      k.glow(id + 'sun', 212, 66, 115, P.gold, null) +
      k.rays(212, 64, -170, -10, 15, 200, P.gold, 0.13) +
      k.range([[98, [[6, 0.03, 0], [3, 0.09, 2]]], [114, [[5, 0.04, 1], [2, 0.1, 0]]]], hazeWarm, P.mid) +
      '<path d="M40 180L120 128L168 96Q196 70 212 64Q232 72 252 100L300 140L340 180Z" fill="' + P.green + '"/>' +
      '<path d="M212 64Q232 72 252 100L300 140L340 180L230 180Z" fill="' + P.deep + '" opacity="0.55"/>' +
      '<path d="M120 128L168 96Q196 70 212 64" fill="none" stroke="' + P.gold + '" stroke-width="1.2" opacity="0.6"/>' +
      '<path d="M130 152L160 136L148 126L180 114L172 102L196 90" fill="none" stroke="' + P.cream + '" stroke-width="1.6" stroke-linejoin="round" opacity="0.55"/>' +
      k.altar(212, 67, 0.85, P.ink, P.gold) +
      k.person(172, 103, 15, P.ink, { staff: true }) + k.person(150, 125, 11, P.ink, { carry: true }) +
      '<circle cx="262" cy="146" r="7" fill="' + P.deep + '"/><circle cx="270" cy="148" r="6" fill="' + P.deep + '"/>' + k.sheep(266, 152, 0.9, P.ink) +
      k.ridge(156, [[2, 0.05, 1], [1, 0.13, 0]], P.deep) + k.ridge(170, [[1.5, 0.06, 2]], P.ink)
    );
  }

  // Genesis 32: a figure of light and a figure of shadow lock together at the river, as the day breaks
  function peniel() {
    const id = 'lm-peniel-';
    let ripples = '';
    for (let i = 0; i < 9; i++) ripples += '<rect x="' + (20 + i * 31) + '" y="' + (152 + (i % 3) * 5) + '" width="' + (14 + (i % 4) * 5) + '" height="1.2" rx="0.6" fill="' + P.cream + '" opacity="0.4"/>';
    return k.svg(
      k.sky(id + 'sky', [[0, '#0b2a26'], [0.4, P.green], [0.62, k.mix(P.haze, P.ember, 0.5)], [0.78, P.gold], [1, P.gold]]) +
      k.glow(id + 'sun', 90, 114, 105, P.gold, null) +
      k.rays(90, 114, -170, -10, 13, 190, P.gold, 0.11) +
      k.range([[110, [[5, 0.03, 1], [3, 0.08, 0]]], [124, [[4, 0.04, 2], [2, 0.1, 1]]]], hazeWarm, P.mid) +
      k.ridge(142, [[1.5, 0.05, 0]], P.deep) +
      k.ridge(150, [[1.2, 0.06, 1], [0.8, 0.16, 2]], k.mix(P.gold, P.mid, 0.5)) + ripples +
      k.ridge(162, [[1.6, 0.05, 2]], P.deep) +
      k.glow(id + 'aura', 224, 138, 46, P.gold, null) +
      k.person(206, 166, 54, P.ink, { lean: 0.12 }) + k.person(224, 166, 54, P.cream, { lean: -0.12 }) +
      '<path d="M212 126L226 127" stroke="' + P.ink + '" stroke-width="4.2" stroke-linecap="round"/><path d="M222 139L208 140" stroke="' + P.cream + '" stroke-width="4" stroke-linecap="round"/>' +
      k.ridge(174, [[1.2, 0.06, 0]], P.ink)
    );
  }

  // Genesis 41: Joseph beside the granaries, beside the Nile, in the year the grain is gathered
  function josephInEgypt() {
    const id = 'lm-joseph-';
    const door = (x) => '<rect x="' + (x - 2) + '" y="140" width="4" height="6" fill="' + P.clay + '"/>';
    let reeds = '';
    for (let i = 0; i < 14; i++) reeds += k.grain(12 + i * 23, 176, 1.1, P.gold);
    return k.svg(
      k.sky(id + 'sky', [[0, P.haze], [0.5, P.mint], [0.75, P.cream], [1, P.gold]]) +
      k.glow(id + 'sun', 258, 50, 75, P.gold, P.cream) +
      k.ridge(114, [[2, 0.04, 1], [1, 0.12, 0]], k.mix(P.haze, P.sand, 0.4)) +
      k.pyramid(62, 114, 1.15, k.mix(P.haze, P.sand, 0.55), k.mix(P.haze, P.sand, 0.3)) + k.pyramid(112, 114, 0.75, k.mix(P.haze, P.sand, 0.55), k.mix(P.haze, P.sand, 0.3)) +
      k.mist(id + 'mist', 100, 34, P.paper, 0.55) +
      '<rect x="0" y="124" width="320" height="26" fill="' + k.mix(P.mid, P.haze, 0.45) + '"/>' +
      '<g fill="' + P.gold + '" opacity="0.5"><rect x="190" y="128" width="40" height="1.4"/><rect x="236" y="134" width="30" height="1.4"/><rect x="40" y="132" width="34" height="1.4"/></g>' +
      k.palm(22, 130, 1, P.deep) + k.palm(300, 128, 1.1, P.deep) +
      k.ridge(146, [[1.4, 0.05, 1], [0.8, 0.14, 0]], k.mix(P.sand, P.clay, 0.4)) +
      dome(215, 146, 1.5, k.mix(P.sand, P.cream, 0.3)) + dome(243, 146, 1.5, k.mix(P.sand, P.cream, 0.3)) + dome(271, 146, 1.5, k.mix(P.sand, P.cream, 0.3)) +
      door(215) + door(243) + door(271) +
      k.person(106, 158, 52, P.ink, { armUp: true }) +
      '<path d="M101 117Q106 121 111 117" fill="none" stroke="' + P.goldDeep + '" stroke-width="1.8" stroke-linecap="round"/><circle cx="121" cy="104" r="1.9" fill="' + P.gold + '"/>' +
      k.ridge(164, [[1.6, 0.05, 2], [1, 0.13, 1]], P.deep) + reeds
    );
  }

  // Exodus 3: a bush on fire that is not burnt up, a man standing back with his staff, the dark mountain behind
  function burningBush() {
    const id = 'lm-burning-';
    const bush = [[140, 134, 11], [156, 128, 14], [172, 134, 11], [150, 140, 10], [165, 141, 9]].map((c) => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + P.ink + '"/>').join('');
    const flames = [[134, 130, 1.5, P.ember], [144, 124, 2.2, P.gold], [156, 120, 2.8, P.cream], [168, 124, 2.3, P.gold], [178, 131, 1.6, P.ember], [150, 126, 2, P.ember], [162, 128, 1.9, P.gold]]
      .map((f) => k.flame(f[0], f[1], f[2], f[3])).join('');
    const sparks = [[142, 96], [158, 88], [170, 100], [150, 78], [166, 70]].map((s, i) => '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + (1.2 - (i % 2) * 0.4) + '" fill="' + P.gold + '" opacity="0.8"/>').join('');
    return k.svg(
      k.sky(id + 'sky', [[0, '#05141a'], [0.45, P.deep], [0.75, P.green], [1, P.mid]]) +
      k.stars(9, 50, [0, 0, 320, 80], P.cream) +
      k.glow(id + 'fire', 155, 122, 120, P.ember, null) + k.glow(id + 'core', 155, 118, 46, P.gold, null) +
      k.range([[92, [[5, 0.03, 1], [3, 0.07, 0]]], [108, [[4, 0.04, 2], [2, 0.1, 1]]]], k.mix(P.green, P.deep, 0.5), P.deep) +
      k.rays(155, 118, -132, -48, 9, 120, P.gold, 0.12) +
      k.ridge(150, [[2, 0.06, 1], [1.2, 0.17, 3]], k.mix(P.green, P.deep, 0.7)) +
      bush + flames + sparks + k.person(82, 156, 36, P.ink, { staff: true }) +
      k.ridge(166, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Exodus 12: marked doorframes glow at night while a pale mist drifts over the unmarked houses behind. Nothing else is shown.
  function passover() {
    const id = 'lm-passover-';
    const house = (x, w, h) => '<rect x="' + x + '" y="' + (152 - h) + '" width="' + w + '" height="' + h + '" fill="' + P.ink + '"/>' +
      '<rect x="' + (x + w / 2 - 4) + '" y="136" width="8" height="16" fill="' + P.ember + '"/>' +
      '<path d="M' + (x + w / 2 - 6) + ' 152V132H' + (x + w / 2 + 6) + 'V152" fill="none" stroke="' + P.goldDeep + '" stroke-width="1.8"/>';
    const far = [18, 78, 140, 214, 270].map((x, i) => '<rect x="' + x + '" y="' + (126 - (i % 2) * 6) + '" width="' + (34 + (i % 3) * 6) + '" height="' + (22 + (i % 2) * 6) + '" fill="' + k.mix(P.deep, P.green, 0.5) + '"/>').join('');
    return k.svg(
      k.sky(id + 'sky', [[0, '#040f12'], [0.5, '#0b2a26'], [0.85, P.green], [1, P.mid]]) +
      k.stars(6, 70, [0, 0, 320, 90], P.cream) + k.moon(id + 'moon', 250, 38, 9, P.cream) +
      k.ridge(120, [[2, 0.05, 1], [1, 0.14, 0]], k.mix(P.green, P.deep, 0.5)) +
      far + k.mist(id + 'mist', 112, 40, P.haze, 0.5) +
      k.ridge(150, [[1.2, 0.05, 2]], k.mix(P.green, P.deep, 0.7)) +
      house(30, 54, 40) + house(106, 60, 46) + house(190, 54, 40) + house(256, 52, 36) +
      k.ridge(166, [[1.6, 0.05, 2], [1, 0.13, 1]], P.ink)
    );
  }

  // Exodus 14: two walls of water, dry ground between them, and a line of people walking toward the light at the far end
  function redSea() {
    const id = 'lm-red-';
    const wallL = 'M0 24Q60 12 104 40Q126 72 120 112Q114 150 132 180L0 180Z';
    const wallR = 'M320 24Q260 12 216 40Q194 72 200 112Q206 150 188 180L320 180Z';
    const foam = [[96, 44], [112, 62], [116, 90], [112, 120], [224, 44], [208, 62], [204, 90], [208, 120]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="' + P.cream + '" opacity="0.55"/>').join('');
    const bands = [30, 56, 84, 112, 140].map((y, i) => '<path d="M0 ' + y + 'Q50 ' + (y - 6) + ' 110 ' + (y + 4) + '" fill="none" stroke="' + P.haze + '" stroke-width="1" opacity="' + (0.25 - i * 0.03) + '"/>' +
      '<path d="M320 ' + y + 'Q270 ' + (y - 6) + ' 210 ' + (y + 4) + '" fill="none" stroke="' + P.haze + '" stroke-width="1" opacity="' + (0.25 - i * 0.03) + '"/>').join('');
    const walkers = [[150, 174, 34], [168, 168, 30], [156, 154, 24], [166, 142, 19], [158, 130, 14], [162, 120, 10], [160, 112, 8]].map((p, i) => k.person(p[0], p[1], p[2], P.ink, { staff: i === 0 })).join('');
    return k.svg(
      k.sky(id + 'sky', [[0, P.deep], [0.4, P.green], [0.7, P.haze], [0.9, P.cream], [1, P.gold]]) +
      k.glow(id + 'sun', 160, 82, 120, P.gold, P.cream) + k.rays(160, 82, -150, -30, 11, 160, P.gold, 0.1) +
      k.ridge(100, [[1, 0.1, 0]], k.mix(P.sand, P.gold, 0.5)) +
      '<path d="M132 180L152 96H168L188 180Z" fill="' + k.mix(P.gold, P.sand, 0.45) + '"/>' +
      '<defs><linearGradient id="' + id + 'wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#04181e"/><stop offset="1" stop-color="' + P.mid + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'wr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#04181e"/><stop offset="1" stop-color="' + P.mid + '"/></linearGradient></defs>' +
      '<path d="' + wallL + '" fill="url(#' + id + 'wl)"/><path d="' + wallR + '" fill="url(#' + id + 'wr)"/>' + bands + foam + walkers
    );
  }

  // Exodus 19-20: fire and cloud on the mountain, a camp waiting far below, and two plain slabs of stone, lined but with no letters
  function tenCommandments() {
    const id = 'lm-ten-';
    let camp = '';
    for (let i = 0; i < 9; i++) camp += k.tent(20 + i * 22, 162, 0.55, P.ink, i % 3 === 0 ? P.ember : null);
    const tablet = (x) => '<path d="M' + x + ' 104V76Q' + x + ' 64 ' + (x + 11) + ' 64Q' + (x + 22) + ' 64 ' + (x + 22) + ' 76V104Z" fill="' + P.cream + '"/>' +
      '<path d="M' + (x + 5) + ' 78H' + (x + 17) + 'M' + (x + 5) + ' 84H' + (x + 17) + 'M' + (x + 5) + ' 90H' + (x + 17) + 'M' + (x + 5) + ' 96H' + (x + 17) + '" stroke="' + P.goldDeep + '" stroke-width="1" stroke-linecap="round"/>';
    return k.svg(
      k.sky(id + 'sky', [[0, '#040f12'], [0.5, '#0b2a26'], [0.85, P.green], [1, P.mid]]) +
      k.stars(4, 40, [0, 0, 320, 50], P.cream) +
      k.glow(id + 'fire', 116, 58, 120, P.ember, null) + k.glow(id + 'core', 116, 56, 40, P.gold, null) +
      '<path d="M0 150L62 96L100 60L122 48L150 74L220 150Z" fill="' + k.mix(P.deep, P.ink, 0.4) + '"/><path d="M122 48L150 74L220 150L130 150Z" fill="' + P.ink + '" opacity="0.45"/>' +
      k.cloud(116, 54, 3, P.ink, 0.7) + k.cloud(98, 72, 2.2, P.deep, 0.7) +
      '<path d="M120 60L112 82L122 82L112 104" fill="none" stroke="' + P.cream + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      k.glow(id + 'halo', 239, 84, 62, P.gold, null) + '<ellipse cx="239" cy="108" rx="38" ry="6" fill="' + P.ink + '"/>' + tablet(214) + tablet(242) +
      k.ridge(150, [[2, 0.06, 1], [1.2, 0.17, 3]], k.mix(P.green, P.deep, 0.7)) + camp +
      k.ridge(172, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Exodus 32: a calf of gold on a plinth in firelight, people dancing around it, and the mountain dark and far behind
  function goldenCalf() {
    const id = 'lm-golden-';
    // a stocky young bull on the plinth: body, shoulder hump, head, four short legs, two small horns and a tail
    const calf = '<g fill="' + P.goldDeep + '"><ellipse cx="150" cy="114" rx="24" ry="13"/><ellipse cx="166" cy="104" rx="11" ry="7"/>' +
      '<ellipse cx="180" cy="104" rx="10" ry="7.5" transform="rotate(-12 180 104)"/>' +
      '<rect x="130" y="122" width="5" height="10"/><rect x="140" y="124" width="5" height="8"/><rect x="158" y="124" width="5" height="8"/><rect x="168" y="122" width="5" height="10"/></g>' +
      '<path d="M178 98Q176 90 171 90M184 98Q187 90 192 91M126 108Q116 110 118 122" fill="none" stroke="' + P.goldDeep + '" stroke-width="2.4" stroke-linecap="round"/>';
    const dancers = [[52, 154, 28, 0], [80, 156, 30, 1], [106, 154, 26, 0], [216, 154, 26, 1], [240, 156, 30, 0], [268, 154, 28, 1]]
      .map((d, i) => k.person(d[0], d[1], d[2], P.ink, { armUp: !!d[3], lean: i % 2 ? 0.08 : -0.08 })).join('');
    return k.svg(
      k.sky(id + 'sky', [[0, '#0b1a17'], [0.4, P.green], [0.7, '#c99a4e'], [0.85, P.ember], [1, P.gold]]) +
      k.glow(id + 'fire', 160, 124, 120, P.ember, null) + k.glow(id + 'core', 160, 116, 50, P.gold, null) +
      '<path d="M214 150L262 70L292 82L320 120V150Z" fill="' + P.deep + '"/>' + k.cloud(262, 74, 2.2, P.haze, 0.7) +
      k.ridge(150, [[2, 0.06, 1], [1.2, 0.17, 3]], k.mix(P.green, P.deep, 0.7)) +
      '<rect x="126" y="132" width="68" height="16" fill="' + P.ink + '"/>' + calf +
      '<ellipse cx="146" cy="106" rx="8" ry="3" fill="' + P.cream + '" opacity="0.35"/>' + dancers +
      k.ridge(166, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Leviticus 16: the tent at dusk with a lit doorway and a priest at its edge, one goat by the altar and the other led away toward the far wilderness
  function dayOfAtonement() {
    const id = 'lm-day-';
    let posts = '';
    for (let i = 0; i < 9; i++) posts += '<rect x="' + (28 + i * 17) + '" y="140" width="1.6" height="14" fill="' + P.ink + '"/>';
    const smoke = '<path d="M212 130Q206 118 214 108Q222 98 214 86" fill="none" stroke="' + P.haze + '" stroke-width="2" stroke-linecap="round" opacity="0.5"/>';
    const away = [[236, 158], [248, 156], [260, 154], [272, 152]].map((p) => '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.4" ry="0.9" fill="' + P.ink + '" opacity="0.5"/>').join('');
    return k.svg(
      k.sky(id + 'sky', [[0, '#0b1a1c'], [0.4, P.deep], [0.7, '#9a6a40'], [0.85, P.ember], [1, P.gold]]) +
      k.glow(id + 'low', 280, 124, 90, P.gold, null) +
      k.ridge(112, [[2, 0.05, 1], [1.2, 0.13, 3]], k.mix(P.sand, P.haze, 0.5)) +
      k.ridge(130, [[1.6, 0.07, 2], [1, 0.17, 0]], k.mix(P.clay, P.green, 0.4)) +
      k.glow(id + 'door', 98, 140, 56, P.gold, null) + k.tent(98, 154, 3.6, P.ink, P.gold) + posts +
      k.altar(196, 154, 1.5, P.ink, P.ember) + smoke + k.beast(168, 154, 1.7, P.ink, 'goat') + k.person(136, 156, 36, P.ink, { armUp: true }) +
      away + k.beast(284, 152, 1.1, k.mix(P.ink, P.haze, 0.25), 'goat') + k.person(254, 152, 22, k.mix(P.ink, P.haze, 0.2)) +
      k.ridge(166, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Numbers 13: two men carry a single cluster of grapes on a pole, with a walled town far behind
  function twelveSpies() {
    const id = 'lm-twelve-';
    const berries = [[0, 0], [-5, 4], [5, 4], [-9, 9], [0, 9], [9, 9], [-6, 15], [4, 15], [-2, 21], [7, 21], [0, 27], [-4, 26]]
      .map((b, i) => '<circle cx="' + (162 + b[0]) + '" cy="' + (121 + b[1]) + '" r="3.6" fill="' + (i % 3 ? P.green : P.goldDeep) + '"/>').join('');
    const leaves = '<path d="M162 118Q150 110 146 120Q154 126 162 120ZM162 118Q174 108 180 118Q172 126 162 120Z" fill="' + P.mid + '"/>';
    return k.svg(
      k.sky(id + 'sky', [[0, P.mid], [0.5, P.haze], [0.8, P.cream], [1, P.gold]]) +
      k.glow(id + 'sun', 250, 56, 90, P.gold, P.cream) +
      k.range([[96, [[4, 0.03, 1], [2, 0.09, 0]]], [110, [[3, 0.04, 2], [2, 0.1, 1]]]], k.mix(P.haze, P.sand, 0.4), P.green) +
      k.wall(244, 116, 0.8, k.mix(P.green, P.deep, 0.45), P.ember) +
      k.ridge(136, [[2, 0.06, 1], [1.2, 0.17, 3]], k.mix(P.sand, P.clay, 0.5)) +
      '<path d="M112 114L214 114" stroke="' + P.ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M162 114V121" stroke="' + P.ink + '" stroke-width="1.2"/>' + leaves + berries +
      k.person(112, 158, 52, P.ink, { lean: 0.02 }) + k.person(214, 158, 52, P.ink, { lean: -0.02 }) +
      k.ridge(168, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Numbers 16-17: a dark crack in the ground with light and dust rising from it, tents on either side, and a staff in flower. No people in the crack.
  function korahAndTheStaff() {
    const id = 'lm-korah-';
    const blossoms = [[246, 112], [252, 104], [241, 100], [250, 92], [244, 86], [254, 80], [248, 74]].map((b) => '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="2.4" fill="' + P.cream + '"/>').join('');
    const almonds = [[258, 98], [238, 108], [256, 86]].map((a) => '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="1.7" ry="2.8" fill="' + P.goldDeep + '"/>').join('');
    return k.svg(
      k.sky(id + 'sky', [[0, '#0a0f12'], [0.5, P.deep], [0.8, '#7a3a2a'], [1, P.ember]]) +
      k.glow(id + 'fire', 150, 150, 100, P.ember, null) +
      k.ridge(132, [[2, 0.05, 1], [1.2, 0.15, 2]], k.mix(P.clay, P.deep, 0.55)) +
      k.tent(34, 150, 1.4, P.ink) + k.tent(66, 152, 1.1, P.ink) + k.tent(278, 150, 1.3, P.ink) +
      k.ridge(150, [[1.6, 0.06, 2], [1, 0.16, 0]], k.mix(P.clay, P.ink, 0.7)) +
      '<path d="M132 180L140 148L148 158L154 142L162 158L170 146L178 180Z" fill="' + P.ink + '"/>' +
      k.glow(id + 'crack', 156, 156, 34, P.gold, null) + k.rays(156, 152, -125, -55, 7, 64, P.ember, 0.22) +
      k.cloud(118, 140, 1.7, P.haze, 0.5) + k.cloud(200, 136, 1.5, P.haze, 0.45) + k.cloud(160, 118, 1.2, P.haze, 0.3) +
      k.glow(id + 'rod', 248, 96, 40, P.gold, null) +
      '<path d="M248 164L247 72" stroke="' + P.ink + '" stroke-width="2.6" stroke-linecap="round"/><path d="M247 110L240 104M248 92L256 84" stroke="' + P.ink + '" stroke-width="1.6" stroke-linecap="round"/>' + blossoms + almonds +
      k.ridge(168, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Numbers 21: a bronze serpent coiled on a pole in gold light, and people below lifting their faces and arms
  function bronzeSerpent() {
    const id = 'lm-bronze-';
    let camp = '';
    for (let i = 0; i < 9; i++) camp += k.tent(22 + i * 34, 134, 0.7, k.mix(P.green, P.deep, 0.6), i % 3 === 0 ? P.ember : null);
    const looking = [[78, 158, 30, 1], [104, 160, 28, 0], [132, 158, 32, 1], [196, 158, 32, 1], [224, 160, 28, 0], [252, 158, 30, 1]]
      .map((p, i) => k.person(p[0], p[1], p[2], P.ink, { armUp: !!p[3], lean: i < 3 ? 0.06 : -0.06 })).join('');
    return k.svg(
      k.sky(id + 'sky', [[0, P.deep], [0.45, P.green], [0.75, '#c99a4e'], [1, P.gold]]) +
      k.glow(id + 'sun', 164, 76, 96, P.gold, null) + k.rays(164, 76, -160, -20, 11, 120, P.gold, 0.1) +
      k.ridge(120, [[2, 0.05, 1], [1.2, 0.15, 3]], k.mix(P.green, P.deep, 0.5)) + camp +
      k.ridge(146, [[2, 0.06, 1], [1.2, 0.17, 3]], k.mix(P.green, P.deep, 0.75)) +
      '<path d="M164 160V58" stroke="' + P.ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M164 64Q150 70 164 78Q178 86 164 94Q150 102 164 110Q176 118 164 124" fill="none" stroke="' + P.goldDeep + '" stroke-width="3.6" stroke-linecap="round"/>' +
      '<ellipse cx="165" cy="58" rx="4.4" ry="2.6" fill="' + P.gold + '"/>' + looking +
      k.ridge(168, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Numbers 22: a rider on a donkey stopped on a walled road, a blade of light across the way, and seven altars on a far high place
  function balakAndBalaam() {
    const id = 'lm-balak-';
    const altars = [34, 48, 62, 76, 90, 104, 118].map((x, i) => k.altar(x, 92 + (i % 2) * 2, 0.34, P.ink, i % 2 ? P.ember : null)).join('');
    const walls = '<path d="M0 126L116 150L102 156L0 140Z" fill="' + P.ink + '"/><path d="M320 120L214 148L226 156L320 138Z" fill="' + P.ink + '"/>';
    const donkey = '<g fill="' + k.mix(P.clay, P.ink, 0.55) + '"><ellipse cx="122" cy="148" rx="19" ry="8.6"/><ellipse cx="144" cy="138" rx="9" ry="5.6" transform="rotate(-24 144 138)"/>' +
      '<path d="M142 134L140 124L146 132ZM148 134L150 125L152 134Z"/><rect x="106" y="152" width="3" height="14"/><rect x="114" y="154" width="3" height="12"/><rect x="130" y="154" width="3" height="12"/><rect x="138" y="152" width="3" height="14"/>' +
      '<path d="M103 144Q96 148 98 158" fill="none" stroke="' + k.mix(P.clay, P.ink, 0.55) + '" stroke-width="2"/></g>';
    return k.svg(
      k.sky(id + 'sky', [[0, P.green], [0.35, P.mid], [0.6, P.haze], [0.75, P.cream], [1, P.gold]]) +
      k.glow(id + 'sun', 262, 70, 70, P.gold, P.cream) +
      k.range([[84, [[4, 0.03, 1], [2, 0.09, 0]]], [100, [[3, 0.04, 2], [2, 0.1, 1]]]], k.mix(P.haze, P.sand, 0.4), P.green) + altars +
      k.ridge(120, [[2, 0.06, 1], [1.2, 0.17, 3]], k.mix(P.sand, P.clay, 0.5)) +
      '<path d="M146 122L174 122L240 180L96 180Z" fill="' + k.mix(P.sand, P.gold, 0.4) + '"/>' + walls +
      k.glow(id + 'blade', 192, 118, 56, P.gold, null) +
      '<path d="M192 50L198 116L192 172L186 116Z" fill="' + P.cream + '"/><path d="M180 118H204" stroke="' + P.cream + '" stroke-width="2" stroke-linecap="round"/>' +
      donkey + k.person(122, 142, 26, P.ink, { staff: true }) +
      k.ridge(170, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Deuteronomy 6: a doorway in morning light with a small box on the right doorpost, and a parent and child standing before it
  function shema() {
    const id = 'lm-shema-';
    return k.svg(
      k.sky(id + 'sky', k.S.dawn) +
      k.glow(id + 'sun', 64, 98, 96, P.gold, P.cream) + k.rays(64, 98, -170, -10, 11, 170, P.gold, 0.1) +
      k.range([[92, [[4, 0.03, 1], [2, 0.09, 0]]], [106, [[3, 0.04, 2], [2, 0.1, 1]]]], hazeWarm, P.green) +
      k.ridge(132, [[2, 0.05, 0.5], [1.2, 0.15, 2]], k.mix(P.sand, P.clay, 0.5)) +
      '<path d="M170 180V84H320V180Z" fill="' + k.mix(P.sand, P.clay, 0.42) + '"/><rect x="164" y="78" width="160" height="8" fill="' + k.mix(P.clay, P.ink, 0.45) + '"/>' +
      '<path d="M214 180V114A17 17 0 0 1 248 114V180Z" fill="' + P.ink + '"/>' + k.glow(id + 'lamp', 231, 150, 44, P.gold, null) +
      '<rect x="251" y="100" width="3.4" height="80" fill="' + P.cream + '" opacity="0.5"/>' +
      '<rect x="255" y="116" width="4.2" height="16" rx="1.2" fill="' + P.goldDeep + '"/><rect x="255.8" y="117.5" width="1.2" height="12" fill="' + P.cream + '" opacity="0.8"/>' +
      '<path d="M262 148Q276 140 290 148" stroke="' + P.ink + '" stroke-width="1.4" fill="none" opacity="0.4"/>' +
      k.person(112, 160, 38, P.ink) + k.person(136, 163, 24, P.ink) + k.ridge(170, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Deuteronomy 27: two mountains facing each other across a valley, the left one bright and green for the blessing, the right one dark for the curse, with pale plastered stones on it
  function ebalAndGerizim() {
    const id = 'lm-ebal-';
    const stones = [[250, 104, 10, 17], [263, 100, 10, 19], [276, 106, 9, 15]].map((s) => '<rect x="' + s[0] + '" y="' + s[1] + '" width="' + s[2] + '" height="' + s[3] + '" rx="1" fill="' + P.cream + '"/>').join('');
    return k.svg(
      k.sky(id + 'sky', [[0, '#0e1a22'], [0.45, P.green], [0.78, '#c99a4e'], [1, P.gold]]) +
      k.glow(id + 'bless', 62, 84, 110, P.gold, null) + k.glow(id + 'curse', 268, 80, 80, '#7a3a2a', null) +
      '<path d="M0 162L8 112L58 58L116 104L158 162Z" fill="' + k.mix(P.mid, P.gold, 0.4) + '"/>' +
      '<path d="M0 162L8 124L58 82L116 118L158 162Z" fill="' + k.mix(P.green, P.mid, 0.5) + '" opacity="0.55"/>' +
      '<path d="M162 162L214 100L268 52L320 108V162Z" fill="' + k.mix(P.deep, P.ink, 0.65) + '"/>' + stones +
      k.cloud(262, 66, 1.3, '#3a2a30', 0.55) +
      k.ridge(150, [[2, 0.05, 1], [1.2, 0.15, 2]], k.mix(P.sand, P.clay, 0.55)) +
      k.altar(160, 154, 0.9, P.ink, P.ember) + k.tent(104, 158, 0.7, P.ink) + k.tent(214, 158, 0.7, P.ink) +
      k.ridge(170, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Deuteronomy 30: a road that forks, one way to a green lit valley and the other to a dark dry hill, and a figure seen from behind at the fork
  function chooseLife() {
    const id = 'lm-choose-';
    const dead = '<path d="M60 120L60 98M60 106L50 98M60 102L70 94" stroke="' + P.ink + '" stroke-width="2" stroke-linecap="round" fill="none"/>';
    return k.svg(
      k.sky(id + 'sky', [[0, P.green], [0.4, P.mid], [0.66, P.haze], [0.8, P.cream], [1, P.gold]]) +
      k.glow(id + 'sun', 244, 84, 90, P.gold, P.cream) +
      k.range([[96, [[4, 0.03, 1], [2, 0.09, 0]]], [110, [[3, 0.04, 2], [2, 0.1, 1]]]], hazeWarm, P.green) +
      '<path d="M0 126L40 98L96 110L150 132V180H0Z" fill="' + k.mix(P.clay, P.ink, 0.62) + '"/>' + dead +
      k.cloud(60, 70, 1.8, '#30262a', 0.6) + k.cloud(110, 56, 1.3, '#30262a', 0.45) +
      '<path d="M150 132L210 108L320 120V180H150Z" fill="' + k.mix(P.mid, P.green, 0.35) + '"/>' +
      k.tree(262, 124, 0.9, P.deep) + k.tree(288, 128, 0.7, P.deep) + k.grain(222, 130, 1, P.gold) + k.grain(236, 128, 1, P.gold) +
      '<path d="M154 180V150L108 112" stroke="' + k.mix(P.sand, P.clay, 0.3) + '" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      '<path d="M154 150L232 114" stroke="' + P.cream + '" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.9"/>' +
      k.person(154, 168, 36, P.ink) + k.ridge(174, [[2, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  // Deuteronomy 34: from a height at dusk, a wide land lit far off, a shaft of light and drifting dust, and an upright staff at the edge of the rock; nobody is shown
  function deathOfMoses() {
    const id = 'lm-death-';
    const rnd = k.rng(34);
    let dust = '';
    for (let i = 0; i < 22; i++) dust += '<circle cx="' + n(120 + rnd() * 120) + '" cy="' + n(60 + rnd() * 100) + '" r="' + n(0.7 + rnd() * 1.4) + '" fill="' + P.cream + '" opacity="' + n(0.25 + rnd() * 0.45) + '"/>';
    return k.svg(
      k.sky(id + 'sky', [[0, '#070a16'], [0.4, '#1d2744'], [0.7, '#b9855a'], [1, P.gold]]) +
      k.stars(34, 40, [0, 0, 320, 60], P.cream) +
      k.glow(id + 'sun', 232, 108, 140, P.gold, P.cream) + k.rays(232, 108, -172, -8, 13, 230, P.gold, 0.1) +
      k.range([[104, [[3, 0.03, 1], [2, 0.08, 0]]], [118, [[3, 0.04, 2], [2, 0.1, 1]]], [132, [[2, 0.05, 0.5], [1.5, 0.12, 2]]]], k.mix(P.gold, P.haze, 0.4), P.green) +
      k.mist(id + 'mist', 104, 46, P.cream, 0.4) +
      '<path d="M236 100L96 180H196Z" fill="' + P.gold + '" opacity="0.2"/>' + dust +
      '<path d="M0 180V94L24 86L56 98L86 124L124 146L156 180Z" fill="' + P.ink + '"/>' +
      '<path d="M62 100L60 52Q60 46 66 46" stroke="' + P.ink + '" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
      k.ridge(176, [[1.6, 0.05, 0.5], [1, 0.14, 2]], P.ink)
    );
  }

  const art = {
    shema: shema(), 'ebal-and-gerizim': ebalAndGerizim(), 'choose-life': chooseLife(), 'death-of-moses': deathOfMoses(),
    'day-of-atonement': dayOfAtonement(), 'twelve-spies': twelveSpies(), 'korah-and-the-staff': korahAndTheStaff(), 'bronze-serpent': bronzeSerpent(), 'balak-and-balaam': balakAndBalaam(),
    beginning: beginning(), fall: fall(), flood: flood(), babel: babel(), 'call-of-abram': callOfAbram(),
    'abram-covenant': abramCovenant(), moriah: moriah(), peniel: peniel(), 'joseph-in-egypt': josephInEgypt(),
    'burning-bush': burningBush(), passover: passover(), 'red-sea': redSea(), 'ten-commandments': tenCommandments(), 'golden-calf': goldenCalf()
  };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
