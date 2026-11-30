(function () {
  // The miracle openings of Judges. See js/miracle-kit.js for the tools and js/miracles.js for the stage, the skip and the reduced-motion bypass.
  const isNode = typeof module !== 'undefined';
  const { rnd, SETTLE, SWING, FALL, GLOW, box, sheet, show, hide, go, draw, many, ring, flames, burst, shake, open, register } = (isNode ? require('./miracle-kit.js') : window.BT).miracleKit;
  const ROCK = 'linear-gradient(160deg, #b9ad92, #7c7360 55%, #453f34)';

  const effects = {
    // Judges 6:21: a staff reaches down and touches the offering; fire comes up out of the rock itself and takes it, and the page with it.
    async rockfire(c) {
      const dim = sheet(c, 'rgba(16, 14, 10, 0.72)');
      const w = Math.min(380, c.W * 0.8);
      const y = c.H * 0.72;
      const rock = draw(c, c.cx - w / 2, y - w * 0.2, w, w * 0.4, '0 0 200 80', '<path d="M4 80L18 38L60 18L120 12L172 26L196 80Z" fill="#6d6452"/><path d="M60 18L120 12L172 26L110 34Z" fill="#948a72"/>', { opacity: '0' });
      const meal = draw(c, c.cx - 60, y - w * 0.2 - 22, 120, 34, '0 0 120 34', '<ellipse cx="38" cy="24" rx="26" ry="8" fill="#8a4a2a"/><ellipse cx="80" cy="25" rx="17" ry="5" fill="#e6d2a0"/><ellipse cx="84" cy="19" rx="16" ry="5" fill="#f0dfb4"/>', { opacity: '0' });
      show(c, dim, 400);
      show(c, rock, 400, 150);
      await show(c, meal, 400, 300);
      const staff = box(c, c.cx + 10, y - w * 0.2 - 8 - c.H * 0.6, 9, c.H * 0.6, 'linear-gradient(90deg, #6a4c28, #c8a468, #6a4c28)', { borderRadius: '6px', transformOrigin: '50% 100%' });
      await c.run(staff, [{ transform: 'translate(160px,-140px) rotate(28deg)', opacity: 0 }, { transform: 'translate(0,0) rotate(24deg)', opacity: 1 }], { duration: 700, easing: SETTLE });
      ring(c, c.cx + 10, y - w * 0.2, 60, 'rgba(255, 243, 209, 0.95)', 700, 4);
      hide(c, staff, 400, 250);
      c.run(meal, [{ opacity: 1 }, { opacity: 0, transform: 'scale(0.6)' }], { duration: 700, delay: 350 });
      await flames(c, c.cx - w * 0.4, y - w * 0.06, w * 0.8, c.H * 0.62, 9);
      open(c);
      burst(c, c.cx, y - w * 0.2, 34, '#f0cf85', { reach: c.H * 0.5, lift: c.H * 0.35 });
      await c.wait(650);
      await c.fade(600);
    },

    // Judges 6:36-40: first night, the fleece drips and the floor is dry; second night, dew beads over the whole page and the fleece is dry.
    async fleece(c) {
      const dusk = sheet(c, 'linear-gradient(#0c1a2c, #23405a 60%, #56706e)');
      await show(c, dusk, 500, 0, 0.94);
      c.hideSnap();
      const s = Math.min(300, c.W * 0.6);
      const x = c.cx - s / 2;
      const y = c.H / 2 - s * 0.25;
      let curls = '';
      for (let i = 0; i < 22; i++) curls += '<circle cx="' + (24 + (i % 8) * 22 + (Math.floor(i / 8) % 2) * 10) + '" cy="' + (28 + Math.floor(i / 8) * 22) + '" r="19" fill="' + ['#fbf6ea', '#efe6d2', '#e4d8be'][i % 3] + '"/>';
      const wool = draw(c, x, y, s, s * 0.5, '0 0 200 100', curls, { opacity: '0' });
      await go(c, wool, 'translateY(-30px)', 'none', 500, { from: 0 });
      const bead = (px, py, size, delay) => {
        const el = box(c, px, py, size, size, 'radial-gradient(circle at 35% 30%, #fff 0, #d6f0f4 40%, #7fb4c4 100%)', { borderRadius: '50%', opacity: '0' });
        return c.run(el, [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 260, delay }).then(() => el);
      };
      const first = [];
      for (let i = 0; i < 30; i++) first.push(bead(x + rnd(0.06, 0.9) * s, y + rnd(0.08, 0.38) * s, rnd(7, 14), i * 16));
      const drops = await Promise.all(first);
      // wrung out: the water runs down off the fleece
      many(drops.length, (i) => c.run(drops[i], [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(' + rnd(120, 260) + 'px) scaleY(2)' }], { duration: rnd(420, 700), easing: FALL }));
      await c.run(wool, [{ transform: 'none' }, { transform: 'scaleX(0.72) rotate(4deg)' }, { transform: 'scaleX(0.72) rotate(-4deg)' }, { transform: 'none' }], { duration: 800, easing: SWING });
      const second = [];
      for (let i = 0; i < 120; i++) {
        const px = rnd(0, c.W);
        const py = rnd(0, c.H);
        if (px > x - 20 && px < x + s && py > y - 20 && py < y + s * 0.5) continue;
        second.push(bead(px, py, rnd(6, 13), rnd(0, 520)));
      }
      c.reveal();
      hide(c, dusk, 900, 300);
      await Promise.all(second);
      await c.wait(300);
      await c.fade(600);
    },

    // Judges 7:19-22: night; three companies of pitchers around the camp. They break, the torches blaze out, and the dark is ringed with fire.
    async torches(c) {
      const dark = sheet(c, 'radial-gradient(circle at 50% 60%, #14202c 0, #060a10 80%)');
      await show(c, dark, 600);
      c.hideSnap();
      const rx = Math.min(c.W * 0.42, 560);
      const ry = c.H * 0.34;
      const n = 18;
      const pots = [];
      for (let i = 0; i < n; i++) {
        const a = Math.PI * 2 * ((i + (Math.floor(i / 6) - 1) * 0.5) / n) - Math.PI / 2;
        const x = c.cx + Math.cos(a) * rx;
        const y = c.H / 2 + Math.sin(a) * ry;
        const el = draw(c, x - 20, y - 26, 40, 52, '0 0 40 52', '<path d="M13 4H27V12Q40 20 36 36Q32 52 20 52Q8 52 4 36Q0 20 13 12Z" fill="#8a5a34"/><path d="M13 12Q4 20 7 36" stroke="#b98a58" stroke-width="3" fill="none"/>', { opacity: '0' });
        show(c, el, 260, i * 22);
        pots.push({ el, x, y });
      }
      await c.wait(760);
      await many(n, (i) => {
        const p = pots[i];
        const delay = Math.floor(i / 6) * 170;
        burst(c, p.x, p.y, 7, '#8a5a34', { size: [6, 15], reach: 90, round: false, delay, lift: -30 });
        hide(c, p.el, 80, delay);
        const glow = box(c, p.x - 130, p.y - 130, 260, 260, GLOW, { borderRadius: '50%', opacity: '0' });
        c.run(glow, [{ opacity: 0, transform: 'scale(0.1)' }, { opacity: 0.75, transform: 'scale(1)' }], { duration: 420, delay });
        return flames(c, p.x - 20, p.y + 22, 40, 90, 3, { delay, gap: 10 });
      });
      for (let i = 0; i < 3; i++) ring(c, c.cx, c.H / 2, 90, 'rgba(255, 243, 209, 0.9)', 700, 5 + i * 3, i * 150);
      await shake(c, 480, 4);
      c.reveal();
      hide(c, dark, 700);
      await c.wait(380);
      await c.fade(600);
    },

    // Judges 13:20: the flame goes up from the altar toward the sky, and a figure of light goes up in it.
    async flameangel(c) {
      const dim = sheet(c, 'linear-gradient(#120e0a, #3a2a18 70%, #6a4a22)');
      await show(c, dim, 500, 0, 0.94);
      const base = c.H * 0.9;
      const stones = draw(c, c.cx - 120, base - 70, 240, 90, '0 0 240 90', '<path d="M20 90L40 36L96 24L170 26L208 42L224 90Z" fill="#554c3e"/><path d="M40 36L96 24L170 26L208 42L120 50Z" fill="#7d725e"/>', { opacity: '0' });
      await show(c, stones, 300);
      c.hideSnap();
      const tall = c.H * 0.86;
      flames(c, c.cx - 110, base - 46, 220, tall, 8, { gap: 40 });
      const h = Math.min(250, c.H * 0.36);
      const angel = draw(c, c.cx - h * 0.4, base - 60 - h, h * 0.8, h, '0 0 80 100', '<g fill="#fffdf2"><path d="M40 4a9 9 0 1 1 0 18a9 9 0 1 1 0 -18M28 24H52L60 100H20Z"/><path d="M28 30Q2 20 6 62Q18 54 28 60ZM52 30Q78 20 74 62Q62 54 52 60Z" opacity="0.85"/></g>', { opacity: '0', filter: 'drop-shadow(0 0 26px #fff3d1)' });
      await c.wait(420);
      const up = c.run(angel, [{ transform: 'translateY(0) scale(0.8)', opacity: 0 }, { transform: 'translateY(-20px) scale(1)', opacity: 1, offset: 0.25 }, { transform: 'translateY(' + -(c.H * 1.1) + 'px) scale(1.15)', opacity: 1 }], { duration: 2100, easing: 'cubic-bezier(0.4, 0, 0.7, 0.7)' });
      await c.wait(1250);
      c.reveal();
      hide(c, dim, 700);
      await up;
      ring(c, c.cx, 0, 120, 'rgba(255, 243, 209, 0.95)', 900, 6);
      await c.fade(600);
    },

    // Judges 15:19: the dry ground cracks open in the hollow, and water comes up and spreads over the page.
    async lehispring(c) {
      const dry = sheet(c, 'linear-gradient(#f2d998, #d8b068 55%, #a87c40)');
      await show(c, dry, 550);
      c.hideSnap();
      const crack = draw(c, c.cx - 170, c.H * 0.5 - 130, 340, 320, '0 0 340 320', '<path d="M166 0L150 60L176 108L146 160L182 214L160 264L176 320L196 262L212 210L178 158L200 104L176 58Z" fill="#3a2a16"/><path d="M150 90L96 120L60 112M182 190L240 210L290 198M160 244L110 268" stroke="#3a2a16" stroke-width="5" fill="none"/>', { transformOrigin: '50% 50%' });
      shake(c, 600, 6);
      await c.run(crack, [{ transform: 'scale(0.1,0)', opacity: 1 }, { transform: 'scale(1,1)', opacity: 1 }], { duration: 620, easing: SWING });
      const spring = box(c, c.cx - 34, c.H * 0.5 - 260, 68, 270, 'linear-gradient(90deg, rgba(120, 190, 205, 0.85), #f4ffff 45%, rgba(120, 190, 205, 0.85))', { borderRadius: '40px 40px 10px 10px', transformOrigin: '50% 100%' });
      c.run(spring, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1.1)' }, { transform: 'scaleY(0.8)' }, { transform: 'scaleY(1)' }], { duration: 1200, easing: SETTLE });
      burst(c, c.cx, c.H * 0.5 - 220, 46, 'radial-gradient(circle, #fff, #8fc9d6)', { reach: 240, lift: -120, ms: [700, 1300] });
      const pool = box(c, c.cx - 100, c.H * 0.5 - 60, 200, 120, 'radial-gradient(ellipse, rgba(214, 246, 250, 0.95), rgba(110, 180, 196, 0.9) 60%, rgba(70, 140, 160, 0.8))', { borderRadius: '50%', opacity: '0' });
      await c.run(pool, [{ transform: 'scale(0.2)', opacity: 0.9 }, { transform: 'scale(' + Math.max(c.W, c.H) / 60 + ')', opacity: 1 }], { duration: 1200, delay: 250, easing: 'cubic-bezier(0.5, 0, 0.7, 0.6)' });
      c.reveal();
      hide(c, dry, 10);
      hide(c, crack, 10);
      await c.fade(650);
    },

    // Judges 16:29-30: the page becomes a roof held on two pillars; they are pushed apart, they lean and break, and it all comes down.
    async pillars(c) {
      const pw = Math.min(110, c.W * 0.16);
      const gap = Math.min(150, c.W * 0.2);
      const stone = 'linear-gradient(90deg, #7a6238, #d8c08a 35%, #b49a62 60%, #6a5430)';
      const left = box(c, c.cx - gap - pw, 0, pw, c.H, stone, { transformOrigin: '50% 100%', boxShadow: '0 0 0 4px #5a4628 inset' });
      const right = box(c, c.cx + gap, 0, pw, c.H, stone, { transformOrigin: '50% 100%', boxShadow: '0 0 0 4px #5a4628 inset' });
      const dim = sheet(c, 'rgba(24, 16, 8, 0.55)');
      show(c, dim, 450);
      await Promise.all([go(c, left, 'translateY(-100%)', 'none', 550), go(c, right, 'translateY(-100%)', 'none', 550)]);
      await c.wait(160);
      shake(c, 700, 4);
      await Promise.all([
        c.run(left, [{ transform: 'rotate(0)' }, { transform: 'rotate(-2.5deg)' }, { transform: 'rotate(-1.5deg)' }, { transform: 'rotate(-5deg)' }], { duration: 900, easing: SWING }),
        c.run(right, [{ transform: 'rotate(0)' }, { transform: 'rotate(2.5deg)' }, { transform: 'rotate(1.5deg)' }, { transform: 'rotate(5deg)' }], { duration: 900, easing: SWING })
      ]);
      const roof = [];
      const bw = Math.max(90, c.W / 10);
      for (let x = 0; x < c.W; x += bw) for (let r = 0; r < 4; r++) roof.push(box(c, x, -70 * (4 - r), bw, 70, ROCK, { border: '2px solid #3a3022', boxSizing: 'border-box' }));
      shake(c, 900, 9);
      go(c, left, 'rotate(-5deg)', 'rotate(-96deg)', 800, { easing: FALL });
      go(c, right, 'rotate(5deg)', 'rotate(96deg)', 800, { easing: FALL });
      const down = many(roof.length, (i) => go(c, roof[i], 'none', 'translate(' + rnd(-60, 60) + 'px,' + (c.H + 400) + 'px) rotate(' + rnd(-80, 80) + 'deg)', rnd(800, 1150), { easing: FALL, delay: rnd(0, 220) }));
      await c.wait(420);
      open(c);
      hide(c, dim, 400);
      many(24, () => {
        const s = rnd(40, 110);
        const el = box(c, rnd(0, c.W), c.H * rnd(0.75, 0.98), s, s, 'radial-gradient(circle, rgba(226, 206, 160, 0.85), rgba(200, 176, 128, 0) 70%)', { borderRadius: '50%', opacity: '0' });
        return go(c, el, 'scale(0.6)', 'translate(' + rnd(-60, 60) + 'px,' + -rnd(60, 220) + 'px) scale(2.6)', rnd(800, 1300), { from: 0.9, to: 0, delay: rnd(200, 600) });
      });
      await down;
      await c.fade(550);
    }
  };

  const out = register(effects);
  if (isNode) module.exports = out;
})();
