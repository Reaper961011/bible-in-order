(function () {
  // The miracle openings of 1 Kings and of Jehoshaphat (2 Chronicles 20). See js/miracle-kit.js for the tools and js/miracles.js for the stage and the skip.
  const isNode = typeof module !== 'undefined';
  const { rnd, SETTLE, SWING, FALL, GLOW, box, sheet, show, hide, go, draw, many, ring, flames, burst, shake, open, register } = (isNode ? require('./miracle-kit.js') : window.BT).miracleKit;
  const pillar = (c, w, bottom, bg) => box(c, c.cx - w / 2, 0, w, bottom, bg || 'linear-gradient(rgba(255, 253, 242, 0.2), #fff8e0 40%, #f0cf85 75%, #e9a54b)', { clipPath: 'polygon(44% 0, 56% 0, 100% 100%, 0 100%)', transformOrigin: '50% 0', opacity: '0' });
  const strike = (c, el, ms) => c.run(el, [{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1 }], { duration: ms || 260, easing: 'ease-in' });

  const effects = {
    // 2 Chronicles 7:1-3, 1 Kings 8:10-11: fire comes down before the doors of the house, and the cloud of glory rolls out and fills the page.
    async templefire(c) {
      const dim = sheet(c, 'linear-gradient(#1c1610, #5a4424 70%, #a07c3c)');
      await show(c, dim, 500, 0, 0.95);
      c.hideSnap();
      const w = Math.min(c.W * 0.86, 620);
      const h = w * 0.62;
      const base = c.H * 0.92;
      const house = draw(c, c.cx - w / 2, base - h, w, h, '0 0 200 124', '<path d="M20 124V48H50V10H150V48H180V124Z" fill="#c9a968"/><path d="M44 10H156V3H44Z" fill="#e6cc92"/><path d="M78 124V52H122V124Z" fill="#fff3d1"/><path d="M60 124V44H68V124ZM132 124V44H140V124Z" fill="#b8892f"/><path d="M56 44H72V36H56ZM128 44H144V36H128Z" fill="#f0cf85"/><path d="M6 124H194V130H6Z" fill="#8a7040"/>', { opacity: '0' });
      await go(c, house, 'translateY(30px)', 'none', 500, { from: 0 });
      const fire = pillar(c, 170, base);
      await strike(c, fire, 280);
      shake(c, 400, 6);
      burst(c, c.cx, base - 10, 40, '#f0cf85', { reach: 260, lift: 130 });
      flames(c, c.cx - 80, base, 160, 190, 6);
      hide(c, fire, 500, 260);
      const clouds = many(22, (i) => {
        const s = rnd(240, 460);
        const el = box(c, c.cx - s / 2, base - h * 0.35 - s / 2, s, s, 'radial-gradient(circle, rgba(255, 253, 242, 0.95), rgba(255, 243, 209, 0.6) 45%, rgba(255, 243, 209, 0) 70%)', { borderRadius: '50%', opacity: '0' });
        return c.run(el, [{ transform: 'scale(0.1)', opacity: 0 }, { transform: 'translate(' + rnd(-0.45, 0.45) * c.W + 'px,' + rnd(-0.6, 0.25) * c.H + 'px) scale(1.3)', opacity: 1 }], { duration: rnd(900, 1300), delay: 250 + i * 34, easing: SETTLE });
      });
      await clouds;
      c.reveal();
      hide(c, dim, 300);
      await c.fade(900);
    },

    // 1 Kings 13:3-5: a hand stretches out over the altar and withers; the altar splits down the middle and its ashes pour out.
    async altarsplit(c) {
      const dim = sheet(c, 'linear-gradient(#15120f, #4a3626)');
      await show(c, dim, 450, 0, 0.94);
      c.hideSnap();
      const w = Math.min(c.W * 0.7, 460);
      const h = w * 0.6;
      const y = c.H * 0.5 - h * 0.2;
      const half = (side) => draw(c, c.cx - w / 2, y, w, h, '0 0 200 120', side ? '<path d="M96 20L106 44L94 66L108 90L98 120H190V32H178V20Z" fill="#7b7363"/><path d="M186 32H178L168 4V20H178Z" fill="#8f8672"/>' : '<path d="M96 20L106 44L94 66L108 90L98 120H10V32H22V20Z" fill="#867d6b"/><path d="M14 32H22L32 4V20H22Z" fill="#9a917c"/>', { transformOrigin: side ? '100% 100%' : '0 100%' });
      const a = half(0);
      const b = half(1);
      show(c, a, 300);
      await show(c, b, 300);
      const arm = draw(c, c.cx + w * 0.16, y - h * 0.36, w * 0.62, h * 0.34, '0 0 120 40', '<path d="M120 8L44 14Q20 12 4 18Q0 22 6 24L20 22L10 30Q12 34 18 32L34 26Q44 30 54 28L120 34Z" fill="#b98a58"/>', { transformOrigin: '100% 50%' });
      await go(c, arm, 'translateX(120%)', 'none', 480);
      await c.run(arm, [{ transform: 'none', filter: 'none' }, { transform: 'scale(1,0.55) rotate(-3deg)', filter: 'grayscale(1) brightness(0.55)' }], { duration: 520, delay: 120, easing: SWING });
      shake(c, 600, 8);
      go(c, a, 'none', 'translateX(-9%) rotate(-7deg)', 620, { easing: FALL });
      go(c, b, 'none', 'translateX(9%) rotate(7deg)', 620, { easing: FALL });
      const ash = many(90, () => {
        const s = rnd(5, 16);
        const el = box(c, c.cx - s / 2 + rnd(-30, 30), y + h * 0.2, s, s, ['#b9b3a6', '#8f897c', '#d8d2c4'][Math.floor(rnd(0, 3))], { borderRadius: '50%', opacity: '0' });
        return c.run(el, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + rnd(-220, 220) + 'px,' + (c.H * 0.6 + rnd(-40, 60)) + 'px)', opacity: 0.9 }], { duration: rnd(700, 1200), delay: rnd(120, 700), easing: FALL });
      });
      await c.wait(620);
      c.reveal();
      hide(c, dim, 500);
      c.run(arm, [{ transform: 'scale(1,0.55) rotate(-3deg)', filter: 'grayscale(1) brightness(0.55)' }, { transform: 'none', filter: 'none' }], { duration: 400 });
      await ash;
      await c.fade(450);
    },

    // 1 Kings 17:1-6: the sky bakes and the page cracks with drought; then ravens cross it with bread, and the last one leaves the card behind.
    async ravens(c) {
      const heat = sheet(c, 'linear-gradient(#f6e3a8, #e2b866 60%, #b98444)');
      await show(c, heat, 600, 0, 0.96);
      c.hideSnap();
      const cracks = draw(c, 0, c.H * 0.46, c.W, c.H * 0.54, '0 0 320 120', '<path d="M0 30L40 44L60 26L104 52L140 34L176 60L220 38L260 56L320 34M40 44L30 80L52 120M104 52L96 92L120 120M176 60L170 100L190 120M260 56L250 90L268 120M96 92L30 80M170 100L96 92M250 90L170 100" fill="none" stroke="#7a5426" stroke-width="1.6"/>', { opacity: '0' });
      await show(c, cracks, 600);
      const BIRD = '<path d="M60 40Q30 2 2 14Q28 20 42 36Q30 44 22 56L36 52Q46 58 60 54Q76 58 92 46L108 46L96 40Q88 34 78 36Q96 18 120 16Q94 0 60 40Z" fill="#12110f"/>';
      const flock = many(9, (i) => {
        const w = rnd(110, 190);
        const y = c.H * (0.12 + (i % 5) * 0.16);
        const el = draw(c, -w - 20, y, w, w * 0.55, '0 0 120 66', BIRD + '<ellipse cx="114" cy="54" rx="11" ry="6" fill="#d8a85c"/>');
        c.run(el, [{ marginTop: '0px' }, { marginTop: '-18px' }], { duration: 260, iterations: 10, direction: 'alternate', easing: 'ease-in-out', fill: 'none' });
        return c.run(el, [{ transform: 'translateX(0)' }, { transform: 'translateX(' + (c.W + w * 2) + 'px)' }], { duration: rnd(1300, 1700), delay: i * 170, easing: 'cubic-bezier(0.4, 0.2, 0.6, 0.9)' });
      });
      await c.wait(1050);
      c.reveal();
      hide(c, heat, 900);
      hide(c, cracks, 700);
      await flock;
      await c.fade(350);
    },

    // 1 Kings 18:30-38: twelve stones are stacked, water pours over them three times, and fire falls and takes it all, water and stones and dust.
    async carmelfire(c) {
      const sky = sheet(c, 'linear-gradient(#0e1216, #34302c 60%, #6a4a30)');
      await show(c, sky, 500, 0, 0.96);
      c.hideSnap();
      const sw = Math.min(92, c.W * 0.15);
      const sh = sw * 0.52;
      const base = c.H * 0.8;
      const stones = [];
      for (let i = 0; i < 12; i++) {
        const row = Math.floor(i / 4);
        stones.push(box(c, c.cx - sw * 2.1 + (i % 4) * sw * 1.05 + (row % 2) * 8, base - (row + 1) * sh * 1.04, sw, sh, 'linear-gradient(160deg, #a59c86, #6d6452 70%, #4a4336)', { borderRadius: '10px 14px 9px 12px', opacity: '0' }));
      }
      await many(12, (i) => go(c, stones[i], 'translateY(-160px)', 'none', 260, { from: 0, delay: i * 60, easing: FALL }));
      const pool = box(c, c.cx - sw * 3, base - 10, sw * 6, 46, 'radial-gradient(ellipse, #8fc3cc, #3f7f8c 70%, rgba(63, 127, 140, 0) 76%)', { borderRadius: '50%', opacity: '0' });
      for (let t = 0; t < 3; t++) {
        const pour = box(c, c.cx - sw * 1.6 + t * 12, base - sh * 5.4, sw * 3.2, sh * 5.4, 'linear-gradient(rgba(190, 228, 236, 0), rgba(190, 228, 236, 0.85))', { borderRadius: '40% 40% 0 0', transformOrigin: '50% 0', opacity: '0' });
        c.run(pour, [{ transform: 'scaleY(0.1)', opacity: 0.9 }, { transform: 'scaleY(1)', opacity: 0.9, offset: 0.6 }, { transform: 'scaleY(1)', opacity: 0 }], { duration: 420 });
        c.run(pool, [{ opacity: t / 3, transform: 'scaleX(' + (0.4 + t * 0.2) + ')' }, { opacity: (t + 1) / 3, transform: 'scaleX(' + (0.6 + t * 0.2) + ')' }], { duration: 400 });
        await c.wait(380);
      }
      const bolt = pillar(c, sw * 5, base);
      await strike(c, bolt, 220);
      shake(c, 600, 10);
      flames(c, c.cx - sw * 2.6, base + 10, sw * 5.2, c.H * 0.66, 10, { gap: 8 });
      many(12, (i) => c.run(stones[i], [{ filter: 'none', opacity: 1 }, { filter: 'brightness(3)', opacity: 1, offset: 0.5 }, { filter: 'brightness(4)', opacity: 0, transform: 'scale(0.4)' }], { duration: 800, delay: 120 }));
      c.run(pool, [{ opacity: 1 }, { opacity: 0, transform: 'scaleX(0.3) translateY(-30px)' }], { duration: 700, delay: 200 });
      await c.wait(750);
      c.reveal();
      hide(c, sky, 600);
      ring(c, c.cx, base - 60, 120, 'rgba(255, 243, 209, 0.95)', 900, 7);
      await c.wait(550);
      await c.fade(600);
    },

    // 1 Kings 19:11-12: wind tears across the page, the page quakes, fire passes; then everything stops, and one thin line of light breathes.
    async stillvoice(c) {
      const dim = sheet(c, 'linear-gradient(#141a1c, #39413e)');
      show(c, dim, 500, 0, 0.8);
      many(60, () => {
        const el = box(c, -200, rnd(0, 1) * c.H, rnd(120, 320), rnd(1.5, 4), 'linear-gradient(90deg, rgba(230, 236, 230, 0), rgba(230, 236, 230, 0.85))');
        return c.run(el, [{ transform: 'translateX(0)' }, { transform: 'translateX(' + (c.W + 700) + 'px)' }], { duration: rnd(380, 620), delay: rnd(0, 700), easing: 'linear' });
      });
      await c.run(c.snap, [{ transform: 'none' }, { transform: 'translateX(20px) skewX(-3deg)' }, { transform: 'translateX(-8px) skewX(2deg)' }, { transform: 'none' }], { duration: 900 });
      await shake(c, 420, 12);
      await shake(c, 420, 9);
      await flames(c, 0, c.H + 20, c.W, c.H * 0.7, 14, { gap: 14 });
      c.hideSnap();
      await c.run(sheet(c, 'linear-gradient(#e9a54b, #f0cf85)'), [{ opacity: 0 }, { opacity: 0.7 }, { opacity: 0 }], { duration: 420 });
      const quiet = sheet(c, '#12171a');
      await show(c, quiet, 350);
      const line = box(c, c.cx - 130, c.H * 0.46, 260, 2, 'linear-gradient(90deg, rgba(255, 253, 242, 0), #fffdf2, rgba(255, 253, 242, 0))', { opacity: '0' });
      await c.wait(420);
      await c.run(line, [{ opacity: 0, transform: 'scaleX(0.2)' }, { opacity: 1, transform: 'scaleX(1)' }, { opacity: 0.55, transform: 'scaleX(0.9)' }, { opacity: 1, transform: 'scaleX(1.1)' }], { duration: 1300, easing: 'ease-in-out' });
      c.reveal();
      c.run(line, [{ transform: 'scale(1.1,1)', opacity: 1 }, { transform: 'scale(6,160)', opacity: 0 }], { duration: 900 });
      await c.fade(900);
    },

    // 2 Chronicles 20:21-22: rings of song go out across the page from a line of singers, and where they reach, the ranks of spears fall.
    async praise(c) {
      const dawn = sheet(c, 'linear-gradient(#2c4a4a, #c9a35a 60%, #f6e3b4)');
      await show(c, dawn, 500, 0, 0.95);
      c.hideSnap();
      const n = Math.max(14, Math.round(c.W / 46));
      const spears = [];
      for (let i = 0; i < n; i++) spears.push(draw(c, (c.W / n) * i, c.H * 0.16 + (i % 3) * 18, 26, c.H * 0.34, '0 0 26 200', '<path d="M13 0L20 22H15V200H11V22H6Z" fill="#14201e"/>', { transformOrigin: '50% 100%', opacity: '0' }));
      many(n, (i) => show(c, spears[i], 260, i * 14));
      const choir = [];
      const m = 9;
      for (let i = 0; i < m; i++) choir.push(draw(c, c.cx + (i - (m - 1) / 2) * Math.min(64, c.W / 11) - 25, c.H * 0.72, 50, 120, '0 0 50 120', '<circle cx="25" cy="16" r="10" fill="#fffaf0"/><path d="M15 30Q25 25 35 30L46 120H4Z" fill="#fffaf0"/><path d="M34 36L46 8" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/>', { opacity: '0' }));
      await many(m, (i) => go(c, choir[i], 'translateY(80px)', 'none', 420, { from: 0, delay: i * 50 }));
      for (let i = 0; i < 5; i++) ring(c, c.cx, c.H * 0.76, 80, 'rgba(255, 250, 235, 0.95)', 1300, 8 + i, i * 240);
      await c.wait(420);
      const fall = many(n, (i) => go(c, spears[i], 'none', 'translateY(' + c.H * 0.16 + 'px) rotate(' + (i % 2 ? 1 : -1) * rnd(80, 100) + 'deg)', 520, { delay: Math.abs(i - n / 2) * 46, to: 0.9, easing: FALL }));
      await c.wait(380);
      c.reveal();
      await fall;
      hide(c, dawn, 700);
      await c.wait(250);
      await c.fade(650);
    }
  };

  const out = register(effects);
  if (isNode) module.exports = out;
})();
