(function () {
  // Four illustrations for Exodus 25-40, drawn with data/art-kit.js. Each is 320 x 180, keyed by moment id. No faces: people are
  // silhouettes. The golden calf is a landmark scene and lives in data/art-landmarks.js.
  const k = (typeof module !== 'undefined' ? require('./art-kit.js') : window.BT).kit;
  const P = k.P;
  const mx = k.mix;
  const n = (x) => Math.round(x * 10) / 10;
  const sc = (id, o) => k.scene('sc-' + id.replace(/-/g, '') + '-', o);
  const L = k.land;
  const H = k.hill;
  const line = (d, w, c, op) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + (op || 1) + '"/>';
  // the chest of the testimony: a gold box with a lid and two spread wings above it (wings only, no figures)
  const chest = (x, y, s) => '<rect x="' + n(x - 13 * s) + '" y="' + n(y - 14 * s) + '" width="' + n(26 * s) + '" height="' + n(14 * s) + '" fill="' + P.gold + '"/>' +
    '<rect x="' + n(x - 14 * s) + '" y="' + n(y - 16 * s) + '" width="' + n(28 * s) + '" height="' + n(3 * s) + '" fill="' + P.goldDeep + '"/>' +
    '<path d="M' + n(x - 2 * s) + ' ' + n(y - 16 * s) + 'Q' + n(x - 14 * s) + ' ' + n(y - 34 * s) + ' ' + n(x - 24 * s) + ' ' + n(y - 32 * s) + 'Q' + n(x - 18 * s) + ' ' + n(y - 22 * s) + ' ' + n(x - 2 * s) + ' ' + n(y - 16 * s) + 'Z" fill="' + P.goldDeep + '"/>' +
    '<path d="M' + n(x + 2 * s) + ' ' + n(y - 16 * s) + 'Q' + n(x + 14 * s) + ' ' + n(y - 34 * s) + ' ' + n(x + 24 * s) + ' ' + n(y - 32 * s) + 'Q' + n(x + 18 * s) + ' ' + n(y - 22 * s) + ' ' + n(x + 2 * s) + ' ' + n(y - 16 * s) + 'Z" fill="' + P.goldDeep + '"/>';

  // Exodus 25-31: a man on the mountain at night, a glow above him, a drawn plan hanging in the sky and the chest it describes
  function tabernaclePlans() {
    const plan = '<g fill="none" stroke="' + P.cream + '" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"><rect x="208" y="40" width="82" height="46"/>' +
      '<rect x="214" y="46" width="32" height="22"/><path d="M252 62h32M252 70h32"/></g>';
    return sc('tabernacle-plans', {
      sky: [[0, '#040f12'], [0.5, '#0b2a26'], [0.85, P.green], [1, P.mid]],
      stars: [14, 60, [0, 0, 320, 80]],
      light: { x: 118, y: 66, r: 96, c: P.ember },
      back: '<path d="M30 152L106 64L142 76L216 152Z" fill="' + mx(P.deep, P.ink, 0.4) + '"/>' + plan,
      ground: [L(150, mx(P.green, P.deep, 0.6), 1.5)],
      mid: k.cloud(120, 66, 2.4, P.cream, 0.6) + k.person(112, 86, 16, P.ink, { staff: true }) + chest(258, 160, 1.5),
      fore: [L(174, P.ink, 2, 1)]
    });
  }

  // Exodus 33: a narrow cleft in the rock with a small figure inside, and a great light passing beyond it
  function gloryRequest() {
    return sc('glory-request', {
      sky: [[0, '#06161a'], [0.5, P.deep], [0.8, P.green], [1, P.gold]],
      light: { x: 164, y: 58, r: 112, c: P.gold, core: P.cream, rays: [-175, -5, 13, 220, 0.12] },
      mid: '<path d="M0 180L0 40Q60 30 110 70Q150 110 138 180Z" fill="' + P.ink + '"/><path d="M320 180L320 30Q250 30 214 80Q180 120 190 180Z" fill="' + P.ink + '"/>' +
        k.person(164, 172, 30, P.ink),
      fore: [L(178, P.ink, 1, 1)]
    });
  }

  // Exodus 34: two plain slabs carried up the mountain at sunrise, a cloud settling on the peak
  function covenantRenewed() {
    const slabs = '<rect x="158" y="104" width="7" height="11" rx="3" fill="' + P.cream + '"/><rect x="167" y="104" width="7" height="11" rx="3" fill="' + P.cream + '"/>';
    return sc('covenant-renewed', {
      sky: [[0, P.green], [0.4, P.mid], [0.7, P.haze], [0.9, P.cream], [1, P.gold]],
      light: { x: 70, y: 100, r: 80, c: P.gold, core: P.cream },
      back: '<path d="M90 162L190 56L236 70L320 162Z" fill="' + mx(P.mid, P.deep, 0.5) + '"/>' + line('M112 158Q150 132 176 110Q190 98 200 86', 2, P.gold, 0.5),
      ground: [L(152, mx(P.green, P.deep, 0.5), 2)],
      mid: k.cloud(214, 58, 2.6, P.cream, 0.75) + k.person(150, 128, 22, P.ink, { staff: true, lean: 0.12 }) + slabs,
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  // Exodus 40: the finished tabernacle in its court, tents of the camp around it, and the cloud above
  function tabernacleBuilt() {
    let camp = '';
    for (let i = 0; i < 10; i++) camp += k.tent(i < 5 ? 20 + i * 15 : 236 + (i - 5) * 15, 156 + (i % 2) * 3, 0.7, P.ink, i % 3 === 0 ? P.ember : null);
    let posts = '';
    for (let i = 0; i < 10; i++) posts += '<rect x="' + (98 + i * 13) + '" y="132" width="2" height="16" fill="' + P.ink + '"/>';
    return sc('tabernacle-built', {
      sky: [[0, P.deep], [0.5, P.green], [0.8, P.haze], [1, P.gold]],
      light: { x: 160, y: 84, r: 96, c: P.gold },
      hills: [[H(114, 3)], mx(P.haze, P.green, 0.4), P.green],
      ground: [L(150, mx(P.green, P.deep, 0.5), 1.2)],
      mid: k.cloud(160, 70, 2.8, P.cream, 0.85) + k.tent(160, 136, 3.6, P.ink, null) + '<rect x="96" y="132" width="124" height="2" fill="' + mx(P.haze, P.cream, 0.3) + '"/>' + posts + camp,
      fore: [L(172, P.ink, 2, 1)]
    });
  }

  const art = { 'tabernacle-plans': tabernaclePlans(), 'glory-request': gloryRequest(), 'covenant-renewed': covenantRenewed(), 'tabernacle-built': tabernacleBuilt() };
  const api = { art };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, { art: Object.assign({}, (window.BT || {}).art, art) });
})();
