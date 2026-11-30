(function () {
  // The miracle openings of the prophets. See js/miracle-kit.js for the tools and js/miracles.js for the stage, the skip and the reduced-motion bypass.
  const isNode = typeof module !== 'undefined';
  const { rnd, SETTLE, SWING, FALL, GLOW, box, sheet, show, hide, go, draw, many, ring, flames, burst, shake, open, register } = (isNode ? require('./miracle-kit.js') : window.BT).miracleKit;

  const effects = {
    // Isaiah 6:6-7: smoke fills the house; a winged light brings one live coal with tongs to the middle of the page, and where it touches, the page is clean.
    async coal(c) {
      const dim = sheet(c, 'linear-gradient(#1a1410, #4a3420 70%, #7a5830)');
      await show(c, dim, 500, 0, 0.96);
      c.hideSnap();
      many(16, () => {
        const s = rnd(180, 360);
        const el = box(c, rnd(-0.1, 0.9) * c.W, c.H * rnd(0.2, 0.9), s, s, 'radial-gradient(circle, rgba(220, 210, 190, 0.35), rgba(220, 210, 190, 0) 70%)', { borderRadius: '50%', opacity: '0' });
        return c.run(el, [{ transform: 'translateY(60px) scale(0.6)', opacity: 0 }, { transform: 'translateY(-120px) scale(1.4)', opacity: 1 }], { duration: rnd(1200, 2000), delay: rnd(0, 400) });
      });
      const s = Math.min(c.H * 0.6, c.W * 0.8);
      const seraph = draw(c, c.cx - s / 2, -s, s, s, '0 0 200 200', '<g fill="#fff3d1" style="filter:drop-shadow(0 0 14px #e9a54b)"><path d="M100 60Q60 10 20 20Q50 50 92 76ZM100 60Q140 10 180 20Q150 50 108 76Z" opacity="0.8"/><path d="M94 80Q30 70 4 116Q56 112 96 100ZM106 80Q170 70 196 116Q144 112 104 100Z"/><path d="M96 100Q70 130 78 184Q98 160 100 120Q102 160 122 184Q130 130 104 100Z" opacity="0.85"/><circle cx="100" cy="70" r="12"/></g>');
      await go(c, seraph, 'none', 'translateY(' + (s + c.H * 0.02) + 'px)', 1000);
      const tongs = draw(c, c.cx - 40, c.H * 0.5, 80, 150, '0 0 80 150', '<path d="M34 0L26 90Q24 116 36 122M46 0L54 90Q56 116 44 122" fill="none" stroke="#c9a04a" stroke-width="6" stroke-linecap="round"/>', { opacity: '0' });
      const ember = box(c, c.cx - 22, c.H * 0.5 + 104, 44, 40, 'radial-gradient(circle, #fff 0, #ffd27a 30%, #f07a2a 62%, #8a2a12)', { borderRadius: '46% 54% 50% 50%', boxShadow: '0 0 40px 16px rgba(240, 122, 42, 0.85)', opacity: '0' });
      show(c, tongs, 260);
      await show(c, ember, 260);
      go(c, tongs, 'none', 'translateY(' + c.H * 0.1 + 'px)', 500);
      await go(c, ember, 'none', 'translateY(' + c.H * 0.1 + 'px)', 500);
      hide(c, tongs, 300);
      c.reveal();
      hide(c, seraph, 700);
      hide(c, dim, 900);
      ring(c, c.cx, c.H * 0.5 + 124 + c.H * 0.1, 80, 'rgba(255, 243, 209, 0.95)', 1000, 9);
      await c.run(ember, [{ transform: 'translateY(' + c.H * 0.1 + 'px) scale(1)', opacity: 1 }, { transform: 'translateY(' + c.H * 0.1 + 'px) scale(26)', opacity: 0 }], { duration: 900 });
      await c.fade(300);
    },

    // Jonah 1:15-17: a storm heaves the page; a small figure falls; the sea goes flat calm at once, and from under it a great fish rises and takes him down.
    async bigfish(c) {
      const sky = sheet(c, 'linear-gradient(#0a1218, #27404a 55%, #3f6068)');
      show(c, sky, 450, 0, 0.96);
      const seas = [];
      for (let i = 0; i < 3; i++) {
        const el = c.fx('m-shape', { left: '-10%', top: c.H * (0.42 + i * 0.12) + 'px', width: '120%', height: c.H + 'px' });
        el.innerHTML = '<svg width="100%" height="60" viewBox="0 0 400 40" preserveAspectRatio="none"><path d="M0 24Q25 0 50 24T100 24T150 24T200 24T250 24T300 24T350 24T400 24V40H0Z" fill="' + ['#2f5f6a', '#234c56', '#183a44'][i] + '"/></svg><div style="height:100%;margin-top:-1px;background:' + ['#2f5f6a', '#234c56', '#183a44'][i] + '"></div>';
        seas.push(el);
        c.run(el, [{ transform: 'translate(-30px,40px)' }, { transform: 'translate(30px,-40px)' }], { duration: 420 + i * 60, iterations: 4, direction: 'alternate', easing: 'ease-in-out', fill: 'none' });
      }
      c.run(c.stage, [{ transform: 'rotate(0)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(-1.6deg)' }, { transform: 'rotate(0)' }], { duration: 1500, easing: 'ease-in-out' });
      await c.wait(500);
      c.hideSnap();
      const man = draw(c, c.cx - 22, -70, 44, 70, '0 0 44 70', '<g fill="#14201e"><circle cx="22" cy="12" r="9"/><path d="M14 22H30L34 58L26 68L22 50L14 66L8 58Z"/><path d="M14 26L0 12M30 26L44 10" stroke="#14201e" stroke-width="5" stroke-linecap="round"/></g>');
      await c.run(man, [{ transform: 'translateY(0) rotate(-30deg)' }, { transform: 'translateY(' + c.H * 0.56 + 'px) rotate(40deg)' }], { duration: 750, easing: 'ease-in' });
      burst(c, c.cx, c.H * 0.5, 30, 'rgba(230, 244, 246, 0.95)', { reach: 190, lift: 130 });
      hide(c, man, 150);
      // the raging stops
      seas.forEach((el) => c.run(el, [{ transform: 'scaleY(1)', filter: 'none' }, { transform: 'translateY(30px)', filter: 'brightness(1.5) saturate(0.8)' }], { duration: 420 }));
      c.run(sky, [{ filter: 'none' }, { filter: 'brightness(1.9)' }], { duration: 500 });
      await c.wait(380);
      const w = Math.max(c.W * 0.9, 620);
      const fish = draw(c, c.cx - w / 2, c.H, w, w * 0.5, '0 0 300 150', '<path d="M6 92Q30 22 130 14Q220 10 250 60Q272 36 298 30Q284 70 298 118Q268 110 250 92Q214 146 120 142Q36 138 6 92Z" fill="#0b171b"/><path d="M8 94Q60 92 104 112Q60 126 28 112Z" fill="#274249"/><circle cx="78" cy="62" r="6" fill="#cfe3dc"/><path d="M150 40Q146 80 156 118" stroke="#1e343a" stroke-width="3" fill="none"/>');
      await c.run(fish, [{ transform: 'translateY(0) rotate(-16deg)' }, { transform: 'translateY(' + -c.H * 0.86 + 'px) rotate(-6deg)' }], { duration: 900, easing: SETTLE });
      c.reveal();
      hide(c, sky, 600);
      seas.forEach((el) => c.run(el, [{ transform: 'translateY(30px)' }, { transform: 'translateY(' + c.H + 'px)' }], { duration: 1000, easing: 'ease-in' }));
      await c.run(fish, [{ transform: 'translateY(' + -c.H * 0.86 + 'px) rotate(-6deg)' }, { transform: 'translateY(80px) rotate(22deg)' }], { duration: 1000, easing: 'ease-in' });
      await c.fade(250);
    },

    // Jonah 2:10: the dark inside the fish; ribs arch over; then the mouth opens on daylight, and the page is put out on dry land.
    async dryland(c) {
      const dark = sheet(c, 'radial-gradient(circle at 50% 60%, #10262c, #02080a 70%)');
      await show(c, dark, 550, 0, 0.99);
      c.hideSnap();
      many(7, (i) => {
        const w = c.W * (0.24 + i * 0.13);
        const el = box(c, c.cx - w / 2, c.H * 0.5 - w * 0.42, w, w * 0.84, 'transparent', { borderRadius: '50%', border: '10px solid rgba(80, 116, 120, 0.45)', opacity: '0' });
        c.run(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }], { duration: 600, iterations: 4, direction: 'alternate', easing: 'ease-in-out', fill: 'none' });
        return show(c, el, 400, i * 90);
      });
      await c.wait(950);
      const mouth = box(c, 0, c.H * 0.5 - 2, c.W, 4, 'linear-gradient(90deg, rgba(255, 253, 242, 0), #fffdf2 30%, #fffdf2 70%, rgba(255, 253, 242, 0))', { opacity: '0' });
      await show(c, mouth, 250);
      const light = box(c, 0, 0, c.W, c.H, 'linear-gradient(#a9d3d6, #f6ecc8 55%, #e3c485)', { clipPath: 'ellipse(80% 0.2% at 50% 50%)' });
      const gape = c.run(light, [{ clipPath: 'ellipse(80% 0.2% at 50% 50%)' }, { clipPath: 'ellipse(120% 18% at 50% 50%)', offset: 0.4 }, { clipPath: 'ellipse(150% 90% at 50% 50%)' }], { duration: 900, easing: SWING });
      many(50, () => {
        const s = rnd(8, 26);
        const el = box(c, c.cx, c.H * 0.5, s, s, 'radial-gradient(circle at 30% 30%, #fff, rgba(150, 200, 208, 0.7))', { borderRadius: '50%', opacity: '0' });
        return c.run(el, [{ transform: 'scale(0.2)', opacity: 1 }, { transform: 'translate(' + rnd(-0.6, 0.6) * c.W + 'px,' + rnd(0, 0.7) * c.H + 'px) scale(1.6)', opacity: 0 }], { duration: rnd(700, 1200), delay: rnd(250, 600), easing: 'ease-out' });
      });
      await gape;
      c.reveal();
      hide(c, dark, 200);
      await c.run(light, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, delay: 200 });
      await c.fade(250);
    },

    // Jonah 4:6-8: a vine climbs over the page and gives shade; at dawn a worm bites it, it withers leaf by leaf, and the sun beats down.
    async vine(c) {
      const heat = sheet(c, 'linear-gradient(#f6e6b0, #eac878 70%, #d8a850)');
      await show(c, heat, 450, 0, 0.95);
      c.hideSnap();
      const stem = draw(c, 0, 0, c.W, c.H, '0 0 320 180', '<path d="M30 180Q20 120 50 90Q90 40 170 46Q240 50 290 24M60 84Q110 96 150 80M170 46Q200 80 250 76" fill="none" stroke="#3f6a3a" stroke-width="3" stroke-linecap="round" stroke-dasharray="600" stroke-dashoffset="0"/>', { clipPath: 'inset(0 100% 0 0)' });
      stem.firstChild.setAttribute('preserveAspectRatio', 'none');
      const grow = c.run(stem, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 900, easing: 'ease-out' });
      const leaves = [];
      const n = 34;
      for (let i = 0; i < n; i++) {
        const s = rnd(60, 130);
        leaves.push(draw(c, (i / n) * c.W - s / 2 + rnd(-20, 20), c.H * (0.5 - 0.36 * Math.sin((i / n) * 2.4)) + rnd(-90, 90) - s / 2, s, s, '0 0 60 60', '<path d="M30 58Q2 44 8 18Q18 22 22 10Q32 -2 38 10Q44 22 54 18Q58 44 30 58Z" fill="' + ['#4f8a4a', '#3f7440', '#6aa05a'][i % 3] + '"/><path d="M30 56V14" stroke="#2c5530" stroke-width="1.6"/>', { transformOrigin: '50% 100%', opacity: '0' }));
      }
      await many(n, (i) => c.run(leaves[i], [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1) rotate(' + ((i % 5) * 8 - 16) + 'deg)', opacity: 1 }], { duration: 380, delay: 120 + i * 24, easing: SETTLE }));
      await grow;
      c.run(heat, [{ filter: 'none' }, { filter: 'brightness(0.75)' }], { duration: 300 });
      await c.wait(250);
      const worm = draw(c, c.W * 0.06, c.H * 0.78, 70, 40, '0 0 70 40', '<path d="M4 34Q14 10 24 30Q34 46 44 22Q52 8 64 20" fill="none" stroke="#b8604a" stroke-width="8" stroke-linecap="round"/>');
      await c.run(worm, [{ transform: 'translate(-60px,40px)', opacity: 0 }, { transform: 'translate(14px,-10px)', opacity: 1 }, { transform: 'translate(10px,-14px)', opacity: 1 }], { duration: 520 });
      c.reveal();
      const size = Math.min(c.W, c.H) * 0.5;
      const sun = box(c, c.cx - size / 2, -size, size, size, 'radial-gradient(circle, #fff, #ffe9a8 40%, rgba(240, 160, 60, 0) 72%)', { borderRadius: '50%' });
      c.run(sun, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + size * 0.9 + 'px) scale(1.4)' }], { duration: 900 });
      hide(c, stem, 900, 200);
      hide(c, worm, 400);
      hide(c, heat, 900, 300);
      await many(n, (i) => c.run(leaves[i], [{ filter: 'none', opacity: 1, transform: 'none' }, { filter: 'sepia(1) brightness(0.8)', opacity: 1, transform: 'scale(0.6,0.9) rotate(60deg)', offset: 0.5 }, { filter: 'sepia(1) brightness(0.6)', opacity: 0, transform: 'translateY(' + rnd(120, 320) + 'px) scale(0.4) rotate(150deg)' }], { duration: 1000, delay: i * 14 }));
      await c.fade(350);
    },

    // Job 38:1-7: a storm turns in on itself; out of it the foundations of the earth are laid stone by stone, and the morning stars come out one after another and ring.
    async jobwhirlwind(c) {
      const sky = sheet(c, 'linear-gradient(#070b10, #1e2a36 55%, #4a4438)');
      await show(c, sky, 450, 0, 0.97);
      c.hideSnap();
      const turns = [];
      for (let i = 0; i < 9; i++) {
        const w = Math.min(c.W * 0.9, 760) * (1 - i * 0.095);
        const el = box(c, c.cx - w / 2, c.H * (0.06 + i * 0.085), w, Math.max(26, w * 0.16), 'transparent', { borderRadius: '50%', border: (9 - i * 0.6) + 'px solid rgba(206, 214, 216, ' + (0.25 + i * 0.05) + ')', borderTopColor: 'rgba(60, 74, 84, 0.2)', borderRightColor: 'rgba(240, 236, 220, 0.8)', opacity: '0' });
        turns.push(el);
        show(c, el, 240, i * 70);
        c.run(el, [{ transform: 'translateX(-' + (30 + i * 5) + 'px) rotate(-7deg) scaleX(1)' }, { transform: 'translateX(' + (30 + i * 5) + 'px) rotate(7deg) scaleX(0.9)' }], { duration: 230 + i * 14, iterations: 8, direction: 'alternate', easing: 'ease-in-out', fill: 'none' });
      }
      many(22, (i) => {
        const el = box(c, c.cx, c.H * rnd(0.1, 0.85), rnd(8, 22), rnd(3, 7), ['#8a8270', '#c9bfa4', '#5a5648'][i % 3], { opacity: '0' });
        const r = rnd(80, c.W * 0.42);
        return c.run(el, [{ transform: 'translateX(-' + r + 'px)', opacity: 0 }, { transform: 'translate(' + r + 'px, -30px) rotate(200deg)', opacity: 0.9, offset: 0.5 }, { transform: 'translate(-' + r * 0.6 + 'px, -90px) rotate(420deg)', opacity: 0 }], { duration: rnd(900, 1400), delay: i * 45 });
      });
      for (let i = 0; i < 2; i++) c.run(sheet(c, 'rgba(236, 242, 250, 0.85)'), [{ opacity: 0 }, { opacity: 0.8 }, { opacity: 0 }], { duration: 260, delay: 500 + i * 520 });
      shake(c, 5, 900);
      await c.run(sheet(c, 'transparent'), [{ opacity: 0 }, { opacity: 1 }], { duration: 1700 });
      turns.forEach((el, i) => c.run(el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(2.2)' }], { duration: 700, delay: i * 30 }));
      const sw = c.W / 6;
      await many(12, (i) => {
        const row = i < 6 ? 0 : 1;
        const el = box(c, (i % 6) * sw + (row ? 0 : 3), c.H - (row + 1) * 62, sw - 6, 56, 'linear-gradient(#b8a47c, #6e5f45)', { borderRadius: '3px', boxShadow: 'inset 0 3px 0 rgba(255, 246, 214, 0.5)', opacity: '0' });
        return c.run(el, [{ transform: 'translateY(-' + c.H * 0.5 + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: 60 * i, easing: FALL });
      });
      await many(14, (i) => {
        const x = c.W * (0.06 + 0.88 * ((i * 5) % 14) / 13);
        const y = c.H * (0.1 + 0.09 * ((i * 3) % 6));
        const el = box(c, x - 16, y - 16, 32, 32, 'radial-gradient(circle, #fff 0, #fff3d1 22%, rgba(255, 233, 168, 0) 66%)', { borderRadius: '50%', opacity: '0' });
        if (i % 3 === 0) ring(c, x, y, 60, 'rgba(255, 243, 209, 0.8)', 900, 5);
        return c.run(el, [{ transform: 'scale(0.2)', opacity: 0 }, { transform: 'scale(2)', opacity: 1, offset: 0.4 }, { transform: 'scale(1)', opacity: 0.9 }], { duration: 620, delay: i * 55 });
      });
      c.reveal();
      hide(c, sky, 800);
      await c.fade(650);
    },

    // Zechariah 4:2-12: oil runs down golden pipes from two olive trees into a bowl, and the seven lamps catch one by one, with no hand near them.
    async lampstand(c) {
      const dark = sheet(c, 'linear-gradient(#0a0c10, #1d1a14 70%, #30281a)');
      await show(c, dark, 450, 0, 0.97);
      c.hideSnap();
      const s = Math.min(c.W * 0.96, c.H * 1.3);
      const leaf = (x) => Array.from({ length: 26 }, (_, i) => '<ellipse cx="' + (x + Math.cos(i * 2.4) * (8 + i * 1.5)).toFixed(1) + '" cy="' + (78 + Math.sin(i * 2.4) * (8 + i * 1.2)).toFixed(1) + '" rx="7" ry="3" transform="rotate(' + (i * 47) % 180 + ' ' + (x + Math.cos(i * 2.4) * (8 + i * 1.5)).toFixed(1) + ' ' + (78 + Math.sin(i * 2.4) * (8 + i * 1.2)).toFixed(1) + ')" fill="' + ['#5f7a4a', '#7c9460', '#48623a'][i % 3] + '"/>').join('');
      const trunk = (x) => '<path d="M' + (x - 7) + ' 196Q' + (x - 2) + ' 150 ' + (x - 6) + ' 110L' + (x + 6) + ' 110Q' + (x + 3) + ' 150 ' + (x + 9) + ' 196Z" fill="#4a3a26"/>';
      const arms = [-3, -2, -1, 0, 1, 2, 3].map((i) => '<path d="M160 168Q' + (160 + i * 15) + ' 168 ' + (160 + i * 15) + ' 122" />').join('');
      const stand = draw(c, c.cx - s / 2, c.H * 0.52 - s * 0.34, s, s * 0.64, '0 0 320 200', trunk(52) + trunk(268) + leaf(52) + leaf(268) + '<g fill="none" stroke="#d9a441" stroke-width="4" stroke-linecap="round">' + arms + '<path d="M160 168V194M136 195H184"/></g><path d="M138 92Q160 116 182 92Z" fill="#e9bd5c"/><path d="M84 84Q112 70 140 92M236 84Q208 70 180 92" fill="none" stroke="#8a6a2c" stroke-width="4"/>', { opacity: '0' });
      await show(c, stand, 600);
      const px = (x, y) => [c.cx - s / 2 + x * s / 320, c.H * 0.52 - s * 0.34 + y * s * 0.64 / 200];
      await many(2, (side) => many(9, (i) => {
        const a = px(side ? 236 : 84, 84);
        const b = px(160, 94);
        const el = box(c, a[0] - 5, a[1] - 5, 10, 12, 'radial-gradient(circle at 40% 30%, #fff6c8, #f0bd4a 60%, #b07a1e)', { borderRadius: '50% 50% 60% 60%', opacity: '0' });
        return c.run(el, [{ transform: 'none', opacity: 0 }, { transform: 'translate(' + (b[0] - a[0]) * 0.5 + 'px,-' + s * 0.02 + 'px)', opacity: 1, offset: 0.45 }, { transform: 'translate(' + (b[0] - a[0]) + 'px,' + (b[1] - a[1]) + 'px)', opacity: 0.2 }], { duration: 620, delay: i * 70, easing: SWING });
      }));
      await many(7, (i) => {
        const at = px(160 + (i - 3) * 15, 118);
        const f = box(c, at[0] - s * 0.014, at[1] - s * 0.06, s * 0.028, s * 0.06, 'radial-gradient(ellipse at 50% 70%, #fff 0, #ffe28a 40%, rgba(240, 140, 50, 0) 75%)', { borderRadius: '50%', transformOrigin: '50% 100%', boxShadow: '0 0 36px 14px rgba(255, 214, 120, 0.55)', opacity: '0' });
        return c.run(f, [{ transform: 'scale(0.1)', opacity: 0 }, { transform: 'scale(1.5)', opacity: 1, offset: 0.6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, delay: Math.abs(i - 3) * 170 });
      });
      const mid = px(160, 112);
      ring(c, mid[0], mid[1], 90, 'rgba(255, 233, 168, 0.9)', 1100, 8);
      c.reveal();
      hide(c, dark, 900);
      await c.run(sheet(c, GLOW), [{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0 }], { duration: 900 });
      await c.fade(400);
    }
  };

  const out = register(effects);
  if (isNode) module.exports = out;
})();
