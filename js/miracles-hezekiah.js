(function () {
  // The miracle openings of Hezekiah’s days (2 Kings 19-20, Isaiah 37-38). See js/miracle-kit.js for the tools and js/miracles.js for the stage and the skip.
  const isNode = typeof module !== 'undefined';
  const { rnd, SETTLE, SWING, FALL, GLOW, box, sheet, show, hide, go, draw, many, ring, burst, shake, register } = (isNode ? require('./miracle-kit.js') : window.BT).miracleKit;

  const effects = {
    // 2 Kings 19:35: a plain of campfires at night; a light passes over it once, and behind it every fire goes out. Nothing is left standing but the quiet.
    async assyria(c) {
      const night = sheet(c, 'linear-gradient(#04080f, #0e1a26 60%, #142430)');
      await show(c, night, 600, 0, 0.98);
      c.hideSnap();
      const fires = [];
      const cols = Math.max(10, Math.round(c.W / 70));
      for (let i = 0; i < cols * 6; i++) {
        const row = Math.floor(i / cols);
        const s = 10 + row * 5;
        fires.push({ x: ((i % cols) + 0.5 + (row % 2) * 0.4) * (c.W / cols), el: box(c, ((i % cols) + 0.5 + (row % 2) * 0.4) * (c.W / cols) - s, c.H * (0.44 + row * 0.09) - s, s * 2, s * 2, 'radial-gradient(circle, #fff3d1, #e9a54b 35%, rgba(200, 90, 40, 0) 70%)', { borderRadius: '50%', opacity: '0' }) });
      }
      await many(fires.length, (i) => show(c, fires[i].el, 240, rnd(0, 500)));
      const wing = draw(c, -c.H * 0.9, 0, c.H * 0.9, c.H, '0 0 120 140', '<g fill="#fffdf2"><circle cx="60" cy="34" r="9"/><path d="M50 46Q60 41 70 46L84 130H36Z"/><path d="M52 48Q18 24 2 92Q30 70 50 78ZM68 48Q102 24 118 92Q90 70 70 78Z" opacity="0.85"/></g>', { filter: 'drop-shadow(0 0 40px #fffdf2)' });
      const pass = 1700;
      const flight = c.run(wing, [{ transform: 'translateX(0)' }, { transform: 'translateX(' + (c.W + c.H * 1.1) + 'px)' }], { duration: pass, easing: 'linear' });
      const beam = box(c, -c.W * 0.5, 0, c.W * 0.5, c.H, 'linear-gradient(90deg, rgba(255, 253, 242, 0), rgba(255, 253, 242, 0.5))');
      c.run(beam, [{ transform: 'translateX(0)' }, { transform: 'translateX(' + c.W * 1.7 + 'px)' }], { duration: pass, easing: 'linear' });
      await many(fires.length, (i) => hide(c, fires[i].el, 180, pass * (0.22 + 0.62 * (fires[i].x / c.W))));
      await flight;
      await c.wait(450);
      const dawn = sheet(c, 'linear-gradient(#5a6a78, #d8b98a 70%, #f6e3b4)');
      await show(c, dawn, 650);
      c.reveal();
      await c.fade(850);
    },

    // 2 Kings 20:11: the shadow on the steps of Ahaz creeps down, stops, and goes back up ten steps; the whole page’s light turns back with it.
    async shadow(c) {
      const day = sheet(c, 'linear-gradient(#8fb4c0, #f0e0b0 60%, #d8b877)');
      await show(c, day, 500, 0, 0.97);
      c.hideSnap();
      const n = 10;
      const sw = Math.min(c.W * 0.86, 760) / n;
      const sh = Math.min(c.H * 0.06, 50);
      const left = c.cx - (sw * n) / 2;
      const base = c.H * 0.88;
      const steps = [];
      const shades = [];
      for (let i = 0; i < n; i++) {
        const h = sh * (n - i);
        steps.push(box(c, left + i * sw, base - h, sw + 1, h, 'linear-gradient(#f3dfae, #cfa864)', { borderTop: '4px solid #fff3d1', boxSizing: 'border-box', opacity: '0' }));
      }
      for (let i = 0; i < n; i++) shades.push(box(c, left + i * sw, base - sh * (n - i), sw + 1, sh * (n - i), 'rgba(28, 34, 44, 0.62)', { opacity: '0' }));
      await many(n, (i) => go(c, steps[i], 'translateY(40px)', 'none', 260, { from: 0, delay: i * 35 }));
      const size = Math.min(c.W, c.H) * 0.22;
      const sun = box(c, c.W * 0.12, c.H * 0.06, size, size, 'radial-gradient(circle, #fff, #fff3d1 40%, #f0b84a)', { borderRadius: '50%', boxShadow: '0 0 70px 30px rgba(255, 226, 150, 0.8)' });
      const across = c.W * 0.72 - size;
      const evening = sheet(c, 'linear-gradient(rgba(150, 70, 40, 0.15), rgba(70, 40, 50, 0.55))', { mixBlendMode: 'multiply' });
      show(c, evening, 1300);
      c.run(sun, [{ transform: 'translate(0,0)' }, { transform: 'translate(' + across + 'px,' + c.H * 0.28 + 'px)' }], { duration: 1300, easing: 'linear' });
      await many(n, (i) => show(c, shades[i], 130, i * 125));
      await c.wait(380);
      ring(c, c.cx, c.H * 0.4, 90, 'rgba(255, 243, 209, 0.95)', 800, 6);
      hide(c, evening, 1300);
      c.run(sun, [{ transform: 'translate(' + across + 'px,' + c.H * 0.28 + 'px)' }, { transform: 'translate(0,0)' }], { duration: 1400, easing: SWING });
      await many(n, (i) => hide(c, shades[n - 1 - i], 130, i * 130));
      c.reveal();
      await c.run(sheet(c, GLOW), [{ opacity: 0 }, { opacity: 0.8 }], { duration: 350 });
      await c.fade(750);
    }
  };

  const out = register(effects);
  if (isNode) module.exports = out;
})();
