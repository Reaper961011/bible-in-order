(function () {
  // The miracle openings of 2 Kings 1-13 (Elijah’s last days and Elisha). See js/miracle-kit.js for the tools and js/miracles.js for the stage and the skip.
  const isNode = typeof module !== 'undefined';
  const { rnd, SETTLE, SWING, FALL, GLOW, box, sheet, show, hide, go, draw, many, ring, flames, burst, shake, open, register } = (isNode ? require('./miracle-kit.js') : window.BT).miracleKit;
  const WATER = 'linear-gradient(#bfe3dc, #5fa8a0 25%, #2f7a6c 70%, #17493f)';
  const JAR = '<path d="M16 0H44V6L40 14Q60 28 52 58Q48 72 30 72Q12 72 8 58Q0 28 20 14L16 6Z" fill="#a9713e"/><path d="M14 30Q10 48 16 60" stroke="#d8a468" stroke-width="4" fill="none" stroke-linecap="round"/>';
  const HORSE = '<path d="M14 60Q10 40 30 36L78 34L92 8L104 4L120 24L114 30L102 26L96 44Q94 54 88 56L96 92L88 94L78 60L44 62L36 94L28 94L30 62L20 70Q8 76 2 70Q10 70 14 60Z"/>';

  const effects = {
    // 2 Kings 1:9-14: twice fire falls on either side of the hill; the third time it stays back, and the way is clear.
    async hillfire(c) {
      const dim = sheet(c, 'linear-gradient(#141012, #43302a 60%, #7a4c30)');
      await show(c, dim, 450, 0, 0.94);
      c.hideSnap();
      const hill = draw(c, 0, c.H * 0.34, c.W, c.H * 0.66, '0 0 320 160', '<path d="M0 160Q90 120 130 40Q160 6 190 40Q230 120 320 160Z" fill="#2c231c"/>', { opacity: '0' });
      await go(c, hill, 'translateY(60px)', 'none', 450, { from: 0 });
      for (const x of [0.2, 0.8]) {
        const f = box(c, c.W * x - 70, 0, 140, c.H * 0.96, 'linear-gradient(#fff8e0, #f0cf85 50%, #e0762e)', { clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)', transformOrigin: '50% 0', opacity: '0' });
        await c.run(f, [{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1 }], { duration: 230, easing: 'ease-in' });
        shake(c, 320, 6);
        burst(c, c.W * x, c.H * 0.94, 26, '#f0cf85', { reach: 190, lift: 100 });
        flames(c, c.W * x - 90, c.H, 180, 220, 6);
        hide(c, f, 450);
        await c.wait(430);
      }
      c.run(sheet(c, GLOW), [{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0 }], { duration: 900 });
      c.reveal();
      hide(c, dim, 700);
      await go(c, hill, 'none', 'translateY(70%)', 800, { easing: SWING });
      await c.fade(400);
    },

    // 2 Kings 2:11: horses and a chariot of fire rush through, and a whirlwind lifts the whole page up and away; a cloak drops where it stood.
    async whirlwind(c) {
      const sky = sheet(c, 'linear-gradient(#0c1418, #33484c 60%, #8f9a7c)');
      show(c, sky, 500, 0, 0.85);
      await c.run(c.snap, [{ transform: 'none' }, { transform: 'rotate(1.4deg)' }, { transform: 'rotate(-1.8deg)' }, { transform: 'rotate(2deg)' }], { duration: 600 });
      const spin = many(26, (i) => {
        const w = 120 + i * Math.min(38, c.W / 30);
        const el = box(c, c.cx - w / 2, c.H - i * (c.H / 25) - 30, w, 26 + i * 1.6, 'transparent', { borderRadius: '50%', border: '3px solid rgba(226, 240, 232, 0.85)', borderLeftColor: 'rgba(226, 240, 232, 0.1)', opacity: '0' });
        c.run(el, [{ transform: 'translateX(-14px) rotate(-2deg)' }, { transform: 'translateX(14px) rotate(2deg)' }], { duration: 170 + i * 5, iterations: 16, direction: 'alternate', easing: 'ease-in-out', fill: 'none' });
        return c.run(el, [{ opacity: 0 }, { opacity: 0.9, offset: 0.2 }, { opacity: 0.8, offset: 0.8 }, { opacity: 0 }], { duration: 2300, delay: i * 18 });
      });
      for (const side of [-1, 1]) {
        const team = draw(c, side < 0 ? -320 : c.W, c.H * 0.36, 300, 190, '0 0 190 110', '<g fill="#f0cf85" style="filter:drop-shadow(0 0 10px #e9a54b)">' + HORSE + '<path d="M130 92a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M126 74V50L140 58L168 46V76Z" fill="#e9a54b"/></g>');
        c.run(team, [{ transform: 'translateX(0) scaleX(' + -side * -1 + ')' }, { transform: 'translateX(' + -side * (c.W * 0.5 + 60) + 'px) scaleX(' + -side * -1 + ') translateY(-40px)' }, { transform: 'translateX(' + -side * (c.W * 0.5) + 'px) scaleX(' + -side * -1 + ') translateY(' + -c.H + 'px)' }], { duration: 1900, easing: 'cubic-bezier(0.3, 0.6, 0.6, 1)' });
      }
      await c.wait(520);
      c.reveal();
      await c.run(c.snap, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-30%) rotate(14deg) scale(0.6)', opacity: 1, offset: 0.5 }, { transform: 'translateY(-130%) rotate(60deg) scale(0.15)', opacity: 0 }], { duration: 1200, easing: 'cubic-bezier(0.5, 0, 0.8, 0.6)' });
      hide(c, sky, 700);
      const cloak = draw(c, c.cx - 70, -120, 140, 110, '0 0 140 110', '<path d="M20 20Q70 -10 120 20Q136 70 110 100Q90 84 70 100Q50 84 30 104Q6 70 20 20Z" fill="#7a5a30"/><path d="M40 30Q70 60 50 96M90 26Q84 62 100 92" stroke="#5a4020" stroke-width="3" fill="none"/>');
      await c.run(cloak, [{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(60px,' + c.H * 0.34 + 'px) rotate(24deg)' }, { transform: 'translate(-50px,' + c.H * 0.66 + 'px) rotate(-18deg)' }, { transform: 'translate(0,' + c.H * 0.9 + 'px) rotate(4deg)' }], { duration: 1200, easing: 'ease-in-out' });
      await c.fade(450);
      await spin;
    },

    // 2 Kings 3:16-22: trenches are cut across dry ground; with no wind and no rain the water comes along them, and the sunrise turns it red.
    async trenches(c) {
      const dry = sheet(c, 'linear-gradient(#e6d2a0, #c79a58 60%, #9a7040)');
      await show(c, dry, 500, 0, 0.97);
      c.hideSnap();
      const rows = 6;
      const beds = [];
      for (let i = 0; i < rows; i++) beds.push(box(c, 0, c.H * (0.2 + i * 0.13), c.W, 30 + i * 5, 'linear-gradient(#5a4020, #7a5a34)', { borderRadius: '50% / 18px', transformOrigin: i % 2 ? '100% 50%' : '0 50%' }));
      await many(rows, (i) => c.run(beds[i], [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 480, delay: i * 70, easing: SETTLE }));
      const water = [];
      for (let i = 0; i < rows; i++) water.push(box(c, 0, c.H * (0.2 + i * 0.13) + 4, c.W, 22 + i * 5, WATER, { borderRadius: '50% / 14px', transformOrigin: '100% 50%' }));
      await many(rows, (i) => c.run(water[i], [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 900, delay: 150 + i * 60, easing: 'cubic-bezier(0.4, 0, 0.6, 1)' }));
      const size = Math.min(c.W, c.H) * 0.4;
      const sun = box(c, c.cx - size / 2, -size, size, size, 'radial-gradient(circle, #fff3d1, #f0a050 55%, #d2532e)', { borderRadius: '50%', boxShadow: '0 0 90px 40px rgba(220, 90, 50, 0.6)' });
      c.run(sun, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + size * 0.8 + 'px)' }], { duration: 900, easing: SETTLE });
      const red = sheet(c, 'linear-gradient(rgba(226, 110, 60, 0.35), rgba(170, 30, 24, 0.7))', { mixBlendMode: 'multiply' });
      await show(c, red, 800);
      c.reveal();
      await c.wait(250);
      await c.fade(900);
    },

    // 2 Kings 4:1-7: one small pot pours; jar after jar fills and glows, until there is not another, and the oil stops.
    async oil(c) {
      const room = sheet(c, 'radial-gradient(circle at 50% 30%, #6a4c2a, #1e150e 75%)');
      await show(c, room, 500, 0, 0.97);
      c.hideSnap();
      const n = Math.min(12, Math.max(6, Math.floor(c.W / 100)));
      const jw = Math.min(84, (c.W * 0.92) / n);
      const jars = [];
      for (let i = 0; i < n; i++) jars.push(draw(c, c.cx - (jw * n) / 2 + i * jw, c.H * 0.7 - (i % 2) * 18, jw * 0.9, jw * 1.1, '0 0 60 72', JAR, { filter: 'brightness(0.55)', opacity: '0' }));
      many(n, (i) => show(c, jars[i], 250, i * 40));
      const pot = draw(c, 0, c.H * 0.36, jw * 1.1, jw * 1.3, '0 0 60 72', JAR, { transformOrigin: '50% 60%' });
      const at = (i) => c.cx - (jw * n) / 2 + i * jw - jw * 0.75;
      await c.run(pot, [{ transform: 'translateX(' + at(0) + 'px) rotate(0)', opacity: 0 }, { transform: 'translateX(' + at(0) + 'px) rotate(104deg)', opacity: 1 }], { duration: 500, easing: SETTLE });
      const stream = box(c, 0, c.H * 0.46, 9, c.H * 0.27, 'linear-gradient(#ffe9a8, #e0b040)', { borderRadius: '6px', transformOrigin: '50% 0' });
      c.run(stream, [{ transform: 'translateX(' + (at(0) + jw * 1.2) + 'px) scaleY(0)' }, { transform: 'translateX(' + (at(0) + jw * 1.2) + 'px) scaleY(1)' }], { duration: 160 });
      for (let i = 0; i < n; i++) {
        const t = 190;
        c.run(pot, [{ transform: 'translateX(' + at(i) + 'px) rotate(104deg)' }, { transform: 'translateX(' + at(Math.min(i + 1, n - 1)) + 'px) rotate(104deg)' }], { duration: t, easing: 'linear' });
        c.run(stream, [{ transform: 'translateX(' + (at(i) + jw * 1.2) + 'px)' }, { transform: 'translateX(' + (at(Math.min(i + 1, n - 1)) + jw * 1.2) + 'px)' }], { duration: t, easing: 'linear' });
        c.run(jars[i], [{ filter: 'brightness(0.55)' }, { filter: 'brightness(1.5) drop-shadow(0 0 16px #f0cf85)' }], { duration: 260 });
        await c.wait(t);
      }
      hide(c, stream, 160);
      c.reveal();
      hide(c, room, 800);
      await c.run(pot, [{ transform: 'translateX(' + at(n - 1) + 'px) rotate(104deg)', opacity: 1 }, { transform: 'translateX(' + at(n - 1) + 'px) rotate(0)', opacity: 0 }], { duration: 500 });
      await c.fade(500);
    },

    // 2 Kings 4:34-35: in a still, cold room a warmth begins at the middle, like a breath; seven small starts of light, and the eyes open.
    async breath(c) {
      const room = sheet(c, 'linear-gradient(#28343a, #141b1f)');
      await show(c, room, 650, 0, 0.97);
      c.hideSnap();
      const bed = draw(c, c.cx - 190, c.H * 0.52, 380, 130, '0 0 380 130', '<path d="M10 40H370V64H10Z" fill="#6a5436"/><path d="M30 64V130M350 64V130" stroke="#4a3a24" stroke-width="14"/><path d="M60 40Q80 14 190 16Q310 18 330 40Z" fill="#b9c2c0"/><circle cx="70" cy="26" r="18" fill="#8d8478"/>', { opacity: '0' });
      await show(c, bed, 400);
      const warm = box(c, c.cx - 200, c.H * 0.52 - 170, 400, 400, 'radial-gradient(circle, rgba(255, 224, 160, 0.95), rgba(233, 165, 75, 0.5) 40%, rgba(233, 165, 75, 0) 70%)', { borderRadius: '50%', opacity: '0' });
      await c.run(warm, [{ opacity: 0, transform: 'scale(0.3)' }, { opacity: 0.6, transform: 'scale(0.7)' }, { opacity: 0.35, transform: 'scale(0.55)' }, { opacity: 0.85, transform: 'scale(1)' }], { duration: 1500, easing: 'ease-in-out' });
      for (let i = 0; i < 7; i++) {
        burst(c, c.cx - 120, c.H * 0.54, 7, '#fff3d1', { reach: 70 + i * 16, size: [3, 6], ms: [400, 600], lift: 20 });
        ring(c, c.cx - 120, c.H * 0.54, 30, 'rgba(255, 243, 209, 0.85)', 420, 2 + i * 0.4);
        await c.wait(125);
      }
      c.reveal();
      hide(c, room, 700);
      hide(c, bed, 500);
      await c.run(warm, [{ opacity: 0.85, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(5)' }], { duration: 900 });
      await c.fade(300);
    },

    // 2 Kings 5:14: the page is stained and goes under the river seven times, each time cleaner, and the seventh comes up new.
    async jordanwash(c) {
      const stain = many(26, () => {
        const s = rnd(40, 150);
        const el = box(c, rnd(-0.05, 1) * c.W, rnd(-0.05, 1) * c.H, s, s * rnd(0.6, 1), 'radial-gradient(ellipse, rgba(236, 228, 214, 0.95), rgba(206, 190, 170, 0.8) 60%, rgba(190, 160, 140, 0))', { borderRadius: '48% 52% 44% 56%', opacity: '0' });
        c.run(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 1900, delay: 900 });
        return show(c, el, 400, rnd(0, 250));
      });
      await stain;
      const river = box(c, 0, c.H, c.W, c.H * 1.15, 'linear-gradient(rgba(214, 240, 236, 0.95), rgba(110, 180, 172, 0.94) 12%, rgba(47, 122, 108, 0.96))', { borderTop: '6px solid rgba(255, 255, 255, 0.8)' });
      for (let i = 0; i < 7; i++) {
        const deep = -(c.H * (0.5 + i * 0.08));
        const last = i === 6;
        await c.run(river, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (last ? -c.H * 1.12 : deep) + 'px)' }], { duration: last ? 420 : 190, easing: 'ease-out' });
        burst(c, c.cx, c.H + deep, 8, 'rgba(230, 248, 246, 0.9)', { reach: 160, lift: 70, ms: [350, 600] });
        if (last) open(c);
        await c.run(river, [{ transform: 'translateY(' + (last ? -c.H * 1.12 : deep) + 'px)' }, { transform: 'translateY(0)' }], { duration: last ? 800 : 170, easing: 'ease-in' });
      }
      await c.run(sheet(c, GLOW), [{ opacity: 0 }, { opacity: 0.8 }, { opacity: 0 }], { duration: 700 });
      await c.fade(250);
    },

    // 2 Kings 6:5-7: a heavy iron head sinks through green water out of sight; a stick drops in, and slowly the iron comes up and floats.
    async axehead(c) {
      const pool = sheet(c, 'linear-gradient(#cfe8e2 0, #6fb0a6 16%, #2a6a60 55%, #0c2c28)');
      await show(c, pool, 500, 0, 0.97);
      c.hideSnap();
      const top = c.H * 0.2;
      const head = draw(c, c.cx - 60, top - 50, 120, 90, '0 0 120 90', '<path d="M10 4Q-6 46 14 86L78 66V24Z" fill="#59636a"/><path d="M10 4Q-6 46 14 86L24 82Q10 46 20 8Z" fill="#b4c0c6"/><path d="M78 22h34v46h-34z" fill="#3c444a"/>');
      ring(c, c.cx, top, 60, 'rgba(255, 255, 255, 0.85)', 900, 5);
      const bubbles = many(18, () => {
        const s = rnd(6, 16);
        const el = box(c, c.cx + rnd(-50, 50), c.H * rnd(0.5, 0.9), s, s, 'radial-gradient(circle at 30% 30%, #fff, rgba(255, 255, 255, 0.15) 70%)', { borderRadius: '50%', opacity: '0' });
        return c.run(el, [{ transform: 'translateY(0)', opacity: 0.9 }, { transform: 'translateY(' + -c.H * 0.6 + 'px)', opacity: 0 }], { duration: rnd(900, 1500), delay: rnd(0, 900) });
      });
      await c.run(head, [{ transform: 'translateY(0) rotate(0)', filter: 'none' }, { transform: 'translateY(' + c.H * 0.72 + 'px) rotate(70deg)', filter: 'brightness(0.35)' }], { duration: 1000, easing: 'cubic-bezier(0.4, 0.1, 0.8, 0.8)' });
      const stick = box(c, c.cx - 100, top - 8, 200, 14, 'linear-gradient(#b58a52, #6a4c28)', { borderRadius: '8px' });
      await go(c, stick, 'translateY(' + -c.H * 0.4 + 'px) rotate(-30deg)', 'rotate(4deg)', 380, { easing: FALL });
      ring(c, c.cx, top, 60, 'rgba(255, 255, 255, 0.9)', 800, 4);
      await c.run(head, [{ transform: 'translateY(' + c.H * 0.72 + 'px) rotate(70deg)', filter: 'brightness(0.35)' }, { transform: 'translateY(-6px) rotate(-4deg)', filter: 'brightness(1.1)' }, { transform: 'translateY(6px) rotate(3deg)', filter: 'brightness(1.1)' }], { duration: 1400, easing: SWING });
      c.reveal();
      hide(c, pool, 800);
      await c.run(head, [{ transform: 'translateY(6px) rotate(3deg)' }, { transform: 'translateY(-4px) rotate(-2deg)' }], { duration: 500 });
      await c.fade(500);
      await bubbles;
    },

    // 2 Kings 6:17: the page is dark and ringed with an army; then the eyes open, and the hills behind are full of horses and chariots of fire.
    async firechariots(c) {
      const dark = sheet(c, 'linear-gradient(#0b0f14, #1c2224 70%, #0c0e0e)');
      await show(c, dark, 500, 0, 0.97);
      c.hideSnap();
      const army = draw(c, 0, c.H * 0.8, c.W, c.H * 0.2, '0 0 320 50', '<path d="' + Array.from({ length: 40 }, (_, i) => 'M' + i * 8.2 + ' 50V' + (12 + (i % 3) * 6) + 'l2 -6l2 6V50Z').join('') + '" fill="#050707"/>', { opacity: '0' });
      await show(c, army, 350);
      const lid = (top) => box(c, 0, top ? 0 : c.H / 2, c.W, c.H / 2, '#020303', { borderRadius: top ? '0 0 50% 50% / 0 0 30% 30%' : '50% 50% 0 0 / 30% 30% 0 0' });
      const up = lid(true);
      const down = lid(false);
      c.run(up, [{ transform: 'translateY(-102%)' }, { transform: 'translateY(0)' }], { duration: 280 });
      await c.run(down, [{ transform: 'translateY(102%)' }, { transform: 'translateY(0)' }], { duration: 280 });
      const hills = [];
      for (let i = 0; i < 20; i++) {
        const w = rnd(90, 170);
        hills.push(draw(c, rnd(0, 1) * (c.W - w), c.H * rnd(0.06, 0.62), w, w * 0.8, '0 0 124 100', '<g fill="' + ['#f0cf85', '#e9a54b', '#fff3d1'][i % 3] + '">' + HORSE + '</g>', { opacity: '0', filter: 'drop-shadow(0 0 14px #e9a54b)' }));
      }
      many(20, (i) => c.run(hills[i], [{ opacity: 0, transform: 'scale(0.8)' }, { opacity: 0.95, transform: 'scale(1)' }, { opacity: 0.75, transform: 'scale(1.03)' }], { duration: 900, delay: 100 + i * 30 }));
      flames(c, 0, c.H * 0.72, c.W, c.H * 0.3, 16, { gap: 10 });
      c.run(up, [{ transform: 'translateY(0)' }, { transform: 'translateY(-102%)' }], { duration: 700, easing: SWING });
      await c.run(down, [{ transform: 'translateY(0)' }, { transform: 'translateY(102%)' }], { duration: 700, easing: SWING });
      await c.wait(750);
      c.reveal();
      hide(c, dark, 700);
      await c.fade(800);
    },

    // 2 Kings 7:6-8: a camp of tents at dusk; a sound like chariots rolls over it in wave after wave, lights go out, and nobody is there.
    async emptycamp(c) {
      const dusk = sheet(c, 'linear-gradient(#0c1220, #2c2c3a 60%, #4a3a30)');
      await show(c, dusk, 500, 0, 0.96);
      c.hideSnap();
      const n = 14;
      const tents = [];
      for (let i = 0; i < n; i++) {
        const w = Math.min(150, c.W / 5.4);
        tents.push(draw(c, (i % 7) * (c.W / 7) + (i > 6 ? c.W / 14 : 0) - 10, c.H * (i > 6 ? 0.72 : 0.5), w, w * 0.6, '0 0 100 60', '<path d="M50 0L100 60H0Z" fill="#4a3b2c"/><path d="M50 18L64 60H36Z" fill="#f0b860"/>', { opacity: '0' }));
      }
      await many(n, (i) => show(c, tents[i], 220, i * 22));
      for (let w = 0; w < 3; w++) {
        many(9, (i) => {
          const el = box(c, -160, c.H * (0.08 + i * 0.1), 120, c.H * 0.12, 'transparent', { borderRight: '5px solid rgba(240, 225, 190, 0.8)', borderRadius: '0 50% 50% 0' });
          return c.run(el, [{ transform: 'translateX(0)', opacity: 0.9 }, { transform: 'translateX(' + (c.W + 320) + 'px)', opacity: 0.2 }], { duration: 620, delay: w * 320 + i * 18, easing: 'linear' });
        });
      }
      shake(c, 1000, 5);
      const out = many(n, (i) => c.run(tents[i], [{ filter: 'none', transform: 'none' }, { filter: 'brightness(1.5)', transform: 'rotate(' + (i % 2 ? 3 : -3) + 'deg)', offset: 0.4 }, { filter: 'brightness(0.35)', transform: 'none' }], { duration: 700, delay: 300 + i * 60 }));
      many(40, () => {
        const el = box(c, rnd(0, 1) * c.W, c.H * rnd(0.55, 0.95), 14, 7, '#14100c', { borderRadius: '50%', opacity: '0' });
        return c.run(el, [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translateX(' + c.W + 'px)' }], { duration: 900, delay: rnd(300, 900), easing: 'ease-in' });
      });
      await out;
      c.reveal();
      await c.fade(850);
    },

    // 2 Kings 13:21: a tomb in the dark; at a touch, light runs out from within it, the stone rolls off, and someone stands up.
    async bones(c) {
      const dark = sheet(c, 'linear-gradient(#17140f, #2c241a)');
      await show(c, dark, 500, 0, 0.97);
      c.hideSnap();
      const s = Math.min(c.H * 0.62, c.W * 0.7);
      const x = c.cx - s / 2;
      const y = c.H * 0.86 - s;
      const tomb = draw(c, x, y, s, s, '0 0 100 100', '<path d="M6 100V44Q10 4 50 4Q90 4 94 44V100Z" fill="#5a4c38"/><path d="M26 100V56Q28 28 50 28Q72 28 74 56V100Z" fill="#0a0806"/>');
      show(c, tomb, 350);
      const light = box(c, c.cx - s * 0.3, y + s * 0.2, s * 0.6, s * 0.8, 'radial-gradient(ellipse at 50% 80%, #fff, rgba(255, 243, 209, 0.85) 35%, rgba(240, 207, 133, 0) 72%)', { opacity: '0' });
      const stone = draw(c, c.cx - s * 0.3, y + s * 0.26, s * 0.6, s * 0.76, '0 0 60 76', '<ellipse cx="30" cy="40" rx="29" ry="35" fill="#8d806a"/><path d="M12 20Q30 34 26 66" stroke="#6f644f" stroke-width="2" fill="none"/>', { transformOrigin: '50% 60%' });
      await show(c, stone, 300);
      await c.wait(250);
      await c.run(light, [{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0.5 }, { opacity: 1 }], { duration: 650 });
      shake(c, 400, 5);
      await c.run(stone, [{ transform: 'translateX(0) rotate(0)' }, { transform: 'translateX(' + s * 0.7 + 'px) rotate(120deg)' }], { duration: 750, easing: SWING });
      const man = draw(c, c.cx - s * 0.13, y + s * 0.36, s * 0.26, s * 0.62, '0 0 40 96', '<g fill="#fffaf0"><circle cx="20" cy="10" r="9"/><path d="M11 22Q20 17 29 22L38 96H2Z"/></g>', { transformOrigin: '50% 100%', opacity: '0' });
      await c.run(man, [{ transform: 'rotate(-86deg) scale(0.9)', opacity: 0 }, { transform: 'rotate(-40deg)', opacity: 1, offset: 0.4 }, { transform: 'rotate(0)', opacity: 1 }], { duration: 850, easing: SETTLE });
      c.reveal();
      ring(c, c.cx, y + s * 0.6, 100, 'rgba(255, 243, 209, 0.9)', 900, 7);
      hide(c, dark, 700);
      await c.wait(400);
      await c.fade(600);
    }
  };

  const out = register(effects);
  if (isNode) module.exports = out;
})();
