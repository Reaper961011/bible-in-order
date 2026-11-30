(function () {
  // The scenes of Ruth and 1 Chronicles, drawn with data/scene-kit.js; "where-you-go" is a landmark picture. No faces and no lettering.
  const { k, P, mx, INK, L, far, crowd, heap, smoke, chest, temple, city, lamps, scroll, mound, throne, scene, landmark } = (typeof module !== 'undefined' ? require('./scene-kit.js') : window.BT).sceneKit;
  const wheat = (x, y, count, gap, s) => Array.from({ length: count }, (_, i) => k.grain(x + i * gap, y - (i % 3) * 4, s, P.gold)).join('');
  const harp = (x, y, s, c) => '<path d="M' + x + ' ' + y + 'q' + -10 * s + ' ' + -12 * s + ' ' + -2 * s + ' ' + -26 * s + 'q' + 10 * s + ' ' + 2 * s + ' ' + 18 * s + ' ' + 8 * s + 'Z" fill="none" stroke="' + c + '" stroke-width="' + 2 * s + '"/><path d="M' + (x + 2 * s) + ' ' + (y - 4 * s) + 'V' + (y - 22 * s) + 'M' + (x + 6 * s) + ' ' + (y - 8 * s) + 'V' + (y - 21 * s) + 'M' + (x + 10 * s) + ' ' + (y - 12 * s) + 'V' + (y - 20 * s) + '" stroke="' + c + '" stroke-width="' + s * 0.7 + '"/>';

  const whereYouGo = () => landmark('whereyougo', {
    sky: k.S.dawn, light: { x: 206, y: 92, r: 96, c: P.gold, core: P.cream, rays: [-170, -10, 11, 140, 0.1] }, back: far() + city(236, 112, 0.5, mx(P.deep, P.haze, 0.4), P.gold, 3),
    ground: [L(122, mx(P.sand, P.green, 0.35), 2)], mid: '<path d="M120 180Q150 150 190 138T232 118L240 118Q214 140 206 150T214 180Z" fill="' + mx(P.sand, P.cream, 0.45) + '"/>' + k.person(62, 158, 30, mx(INK, P.haze, 0.25)),
    fore: [L(168, mx(P.clay, P.ink, 0.6), 3, 2)], front: k.person(150, 172, 54, P.ink, { staff: true }) + k.person(172, 172, 52, P.deep, { lean: -0.1, carry: false }) + '<path d="M164 140L152 146" stroke="' + P.deep + '" stroke-width="5" stroke-linecap="round"/>'
  });
  const gleaning = () => scene('gleaning-in-the-field', {
    sky: k.S.noon, light: { x: 60, y: 46, r: 70, c: P.cream, core: P.cream }, back: far() + city(250, 112, 0.5, mx(P.sand, P.deep, 0.4), P.gold, 4), ground: [L(118, mx(P.gold, P.clay, 0.25), 2)],
    mid: wheat(20, 152, 18, 8, 1.5) + k.sheaf(196, 156, 1.8, P.goldDeep) + k.sheaf(238, 150, 1.5, P.goldDeep) + k.sheaf(276, 158, 1.8, P.goldDeep) + crowd(210, 148, 4, 22, 26, INK),
    fore: [L(172, mx(P.gold, P.clay, 0.6), 2, 1)], front: k.person(176, 176, 44, P.ink, { lean: -0.2 }) + k.sheaf(156, 178, 1, P.gold)
  });
  const floor = () => scene('at-the-threshing-floor', {
    sky: k.S.night, stars: [11, 80, [0, 0, 320, 100]], light: { x: 250, y: 40, r: 60, c: P.paper }, back: k.moon('sc-threshmoon-', 250, 40, 11, P.paper) + far(mx(P.deep, P.haze, 0.3), P.deep), ground: [L(126, mx(P.clay, P.deep, 0.5), 2)],
    mid: '<ellipse cx="160" cy="156" rx="128" ry="22" fill="' + mx(P.sand, P.deep, 0.45) + '"/>' + mound(230, 156, 62, 44, mx(P.gold, P.clay, 0.4)) + k.seated(128, 160, 40, P.ink) + k.seated(170, 158, 44, INK) + '<path d="M150 150Q166 132 190 148L196 162H142Z" fill="' + mx(P.cream, P.deep, 0.45) + '"/>',
    fore: [L(174, P.ink, 2, 1)]
  });
  const redeemed = () => scene('ruth-redeemed', {
    sky: k.S.day, light: { x: 160, y: 80, r: 90, c: P.cream, core: P.cream }, back: far(), ground: [L(128, mx(P.sand, P.clay, 0.4), 2)], mid: k.wall(160, 150, 2.6, mx(P.sand, P.clay, 0.5), P.cream) + crowd(28, 166, 5, 13, 26, INK) + crowd(236, 166, 5, 13, 26, INK),
    fore: [L(172, mx(P.clay, P.ink, 0.55), 2, 1)], front: k.seated(150, 175, 46, P.ink) + '<circle cx="158" cy="152" r="5" fill="' + P.cream + '"/><path d="M146 160Q158 150 170 160Z" fill="' + P.cream + '"/>' + k.person(186, 175, 42, P.deep) + k.person(206, 175, 46, INK)
  });
  const names = () => {
    let dots = '';
    for (let i = 0; i < 39; i++) {
      const t = i / 38;
      dots += k.person(Math.round(24 + t * 250 + Math.sin(i) * 9), Math.round(168 - t * 62 + Math.cos(i * 1.7) * 6), 24 - t * 17, mx(INK, P.haze, t * 0.6));
    }
    return scene('names-from-adam', { sky: k.S.dawn, light: { x: 276, y: 88, r: 96, c: P.gold, core: P.cream, rays: [-200, -80, 9, 150, 0.1] }, stars: [4, 30, [0, 0, 200, 60]], back: far(), ground: [L(112, mx(P.mid, P.green, 0.3), 2)], mid: '<path d="M0 180Q120 168 190 138T300 102L310 104Q240 140 180 160T80 180Z" fill="' + mx(P.sand, P.cream, 0.3) + '"/>' + dots, fore: [L(178, P.ink, 1, 1)], front: k.tree(22, 178, 1.6, P.deep) });
  };
  const arkSong = () => scene('song-for-the-ark', {
    sky: k.S.dawn, light: { x: 160, y: 100, r: 100, c: P.gold, core: P.cream, rays: [-160, -20, 9, 150, 0.12] }, back: far() + city(160, 112, 0.9, mx(P.sand, P.deep, 0.45), P.gold, 9), ground: [L(124, mx(P.sand, P.green, 0.4), 2)],
    mid: k.person(120, 160, 34, P.ink) + k.person(200, 160, 34, P.ink) + '<path d="M112 136H208" stroke="' + P.goldDeep + '" stroke-width="3"/>' + chest(160, 138, 1.2, P.gold) + crowd(16, 156, 5, 15, 26, INK), fore: [L(172, P.ink, 2, 1)],
    front: k.person(234, 174, 36, P.ink) + harp(246, 168, 0.9, P.cream) + k.person(272, 174, 36, P.ink) + harp(284, 168, 0.9, P.cream) + k.person(70, 176, 34, P.ink, { armUp: true })
  });
  const ready = () => scene('ready-for-the-temple', {
    sky: k.S.day, light: { x: 60, y: 60, r: 80, c: P.gold }, back: far(), ground: [L(118, mx(P.sand, P.clay, 0.35), 2)],
    mid: Array.from({ length: 9 }, (_, i) => '<rect x="' + (180 + (i % 4) * 30 + (i > 3 ? 14 : 0) - (i > 7 ? 60 : 0)) + '" y="' + (146 - Math.floor(i / 4) * 17) + '" width="27" height="15" fill="' + mx(P.sand, P.paper, (i % 3) * 0.2) + '"/>').join('') +
      Array.from({ length: 7 }, (_, i) => '<rect x="34" y="' + (152 - i * 6) + '" width="' + (112 - i * 8) + '" height="5" rx="2.5" fill="' + mx(P.clay, P.ember, (i % 3) * 0.15) + '"/>').join('') + crowd(170, 168, 5, 16, 24, INK),
    fore: [L(172, mx(P.clay, P.ink, 0.6), 2, 1)], front: k.person(96, 176, 46, P.ink, { staff: true }) + k.person(122, 176, 36, P.deep)
  });
  const prayer = () => scene('davids-last-prayer', {
    sky: k.S.dusk, light: { x: 160, y: 80, r: 110, c: P.gold, core: P.cream, rays: [-160, -20, 11, 150, 0.13] }, back: far(), ground: [L(124, mx(P.clay, P.deep, 0.4), 2)],
    mid: throne(160, 146, 1.1, P.ink, mx(P.goldDeep, P.deep, 0.35)) + heap(92, 154, 1, P.gold) + heap(228, 154, 1, P.gold) + scroll(268, 142, 0.5, P.paper, P.clay), fore: [L(166, P.ink, 2, 1)], front: crowd(18, 178, 20, 15, 22, P.ink, { armUp: true }, 3)
  });

  const art = { 'where-you-go': whereYouGo(), 'gleaning-in-the-field': gleaning(), 'at-the-threshing-floor': floor(), 'ruth-redeemed': redeemed(), 'names-from-adam': names(), 'song-for-the-ark': arkSong(), 'ready-for-the-temple': ready(), 'davids-last-prayer': prayer() };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
