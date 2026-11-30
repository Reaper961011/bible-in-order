(function () {
  // The miracle openings of Ezekiel and Daniel. See js/miracle-kit.js for the tools and js/miracles.js for the stage, the skip and the reduced-motion bypass.
  const isNode = typeof module !== 'undefined';
  const { rnd, SETTLE, SWING, FALL, GLOW, box, sheet, show, hide, go, draw, many, ring, flames, burst, shake, open, register } = (isNode ? require('./miracle-kit.js') : window.BT).miracleKit;

  const effects = {
    // Ezekiel 1: a storm from the north; four wheels with rims full of eyes roll in, a wheel within each, and above them a throne of sapphire and a rainbow.
    async wheels(c) {
      const sky = sheet(c, 'linear-gradient(#0c1218, #2c3a48 55%, #7a5a3a)');
      await show(c, sky, 500, 0, 0.97);
      c.hideSnap();
      for (let i = 0; i < 2; i++) c.run(sheet(c, 'rgba(255, 250, 230, 0.9)'), [{ opacity: 0 }, { opacity: 0.8 }, { opacity: 0 }], { duration: 320, delay: 150 + i * 380 });
      const r = Math.min(c.W / 9, 110);
      const W = '<g fill="none" stroke="#f0cf85"><circle cx="50" cy="50" r="44" stroke-width="7"/><circle cx="50" cy="50" r="10" stroke-width="5"/><path d="M50 6V94M6 50H94M19 19L81 81M81 19L19 81" stroke-width="3"/></g>' + Array.from({ length: 12 }, (_, i) => '<circle cx="' + (50 + 44 * Math.cos(i * 0.5236)).toFixed(1) + '" cy="' + (50 + 44 * Math.sin(i * 0.5236)).toFixed(1) + '" r="4" fill="#fff"/>').join('');
      const set = [];
      for (let i = 0; i < 4; i++) {
        const x = c.cx + (i - 1.5) * r * 2.15 - r;
        const el = draw(c, x, c.H * 0.6, r * 2, r * 2, '0 0 100 100', W);
        const inner = draw(c, x, c.H * 0.6, r * 2, r * 2, '0 0 100 100', '<ellipse cx="50" cy="50" rx="16" ry="44" fill="none" stroke="#fff3d1" stroke-width="5"/>');
        const from = (i < 2 ? -1 : 1) * c.W;
        set.push(c.run(el, [{ transform: 'translateX(' + from + 'px) rotate(' + (i < 2 ? -540 : 540) + 'deg)' }, { transform: 'none' }], { duration: 1000, easing: SETTLE }));
        c.run(inner, [{ transform: 'translateX(' + from + 'px) rotateY(0deg)' }, { transform: 'rotateY(0deg)' }], { duration: 1000, easing: SETTLE });
        c.run(inner, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(180deg)' }], { duration: 900, delay: 1000, iterations: 3, easing: 'linear', fill: 'none' });
        c.run(el, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-180deg)' }], { duration: 900, delay: 1000, iterations: 3, easing: 'linear', fill: 'none' });
      }
      await Promise.all(set);
      const ice = box(c, c.cx - r * 4.4, c.H * 0.52, r * 8.8, 18, 'linear-gradient(90deg, rgba(220, 246, 250, 0.2), #eafcff, rgba(220, 246, 250, 0.2))', { borderRadius: '50%', opacity: '0' });
      const seat = draw(c, c.cx - r * 1.2, c.H * 0.14, r * 2.4, c.H * 0.38, '0 0 100 120', '<path d="M20 120V44Q20 10 50 10Q80 10 80 44V120Z" fill="#3f6fb8"/><path d="M50 30a14 14 0 1 1 0 28a14 14 0 1 1 0 -28" fill="#fff6d8"/><path d="M30 120Q30 62 50 62Q70 62 70 120Z" fill="#ffd98a"/>', { opacity: '0', filter: 'drop-shadow(0 0 30px #ffd98a)' });
      show(c, ice, 300);
      const bow = many(5, (i) => {
        const w = r * (4.2 + i * 0.5);
        const el = box(c, c.cx - w, c.H * 0.52 - w, w * 2, w * 2, 'transparent', { borderRadius: '50%', border: '8px solid ' + ['#e0625a', '#f0a24a', '#f4dc7a', '#7fc08a', '#6a9fd8'][i], clipPath: 'inset(0 0 50% 0)', opacity: '0' });
        return show(c, el, 500, i * 70, 0.75);
      });
      await go(c, seat, 'translateY(20px)', 'none', 500, { from: 0 });
      await bow;
      c.reveal();
      c.run(sheet(c, GLOW), [{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0 }], { duration: 1000 });
      await c.wait(300);
      await c.fade(800);
    },

    // Ezekiel 10-11: light fills the house; it goes to the threshold, then the gate, then lifts off over the hill, and the house is left dark.
    async glorydeparts(c) {
      const dusk = sheet(c, 'linear-gradient(#1a1a24, #4a4250 60%, #7a5a4a)');
      await show(c, dusk, 500, 0, 0.97);
      c.hideSnap();
      const w = Math.min(c.W * 0.5, 440);
      const h = w * 0.7;
      const x = c.W * 0.1;
      const base = c.H * 0.86;
      const hill = draw(c, c.W * 0.5, base - c.H * 0.4, c.W * 0.6, c.H * 0.54, '0 0 200 100', '<path d="M0 100Q60 20 110 14Q160 22 200 100Z" fill="#2a3430"/>');
      const house = draw(c, x, base - h, w, h, '0 0 200 140', '<path d="M20 140V54H50V10H150V54H180V140Z" fill="#b89a62"/><path d="M44 10H156V3H44Z" fill="#d8bc82"/><path d="M78 140V60H122V140Z" fill="#fff3d1"/>', { filter: 'brightness(1.35)' });
      show(c, hill, 300);
      await show(c, house, 350);
      const r = w * 0.34;
      const glory = box(c, x + w / 2 - r, base - h * 0.45 - r, r * 2, r * 2, 'radial-gradient(circle, #fff 0, #fff3d1 22%, rgba(240, 207, 133, 0.75) 45%, rgba(240, 207, 133, 0) 70%)', { borderRadius: '50%', opacity: '0' });
      await show(c, glory, 500);
      const stops = ['translate(0,0)', 'translate(' + w * 0.1 + 'px,' + h * 0.3 + 'px)', 'translate(' + w * 0.72 + 'px,' + h * 0.18 + 'px)', 'translate(' + (c.W * 0.83 - x - w / 2) + 'px,' + -(c.H * 0.38) + 'px)'];
      for (let i = 1; i < stops.length; i++) {
        await c.run(glory, [{ transform: stops[i - 1] }, { transform: stops[i] }], { duration: 620 + i * 90, easing: SWING });
        await c.wait(180);
      }
      c.run(house, [{ filter: 'brightness(1.35)' }, { filter: 'brightness(0.35)' }], { duration: 700 });
      await c.wait(420);
      c.reveal();
      c.run(glory, [{ transform: stops[3], opacity: 1 }, { transform: stops[3] + ' translateY(' + -c.H * 0.5 + 'px) scale(0.4)', opacity: 0 }], { duration: 1000, easing: 'ease-in' });
      await c.fade(1000);
    },

    // Ezekiel 37:7-10: scattered bones shake and come together, bone to its bone; then a wind from the four sides of the page, and they stand up.
    async drybones(c) {
      const valley = sheet(c, 'linear-gradient(#d8c08a, #c49a58 60%, #8a6634)');
      await show(c, valley, 500, 0, 0.97);
      c.hideSnap();
      const BONE = '<path d="M14 20Q4 20 6 12Q2 4 12 4Q18 4 18 10H62Q62 4 68 4Q78 4 74 12Q76 20 66 20Q62 20 62 14H18Q18 20 14 20Z" fill="#fff8e8" stroke="#b8a070" stroke-width="1"/>';
      const n = Math.max(5, Math.min(9, Math.floor(c.W / 150)));
      const men = [];
      const parts = [];
      const fh = Math.min(230, c.H * 0.34);
      for (let i = 0; i < n; i++) {
        const mx = (c.W / n) * (i + 0.5);
        const my = c.H * (i % 2 ? 0.84 : 0.74);
        // spine, shoulders, two arms, two legs: where each bone belongs, as [x, y, angle] from the feet
        [[0, -0.6, 90], [0, -0.76, 0], [-0.17, -0.58, 78], [0.17, -0.58, 102], [-0.08, -0.2, 84], [0.08, -0.2, 96]].forEach((p) => {
          const el = draw(c, mx + p[0] * fh - fh * 0.2, my + p[1] * fh - 10, fh * 0.4, 20, '0 0 80 24', BONE, { opacity: '0' });
          parts.push({ el, from: 'translate(' + rnd(-260, 260) + 'px,' + (c.H * 0.92 - (my + p[1] * fh) + rnd(-30, 20)) + 'px) rotate(' + rnd(-180, 180) + 'deg)', to: 'rotate(' + p[2] + 'deg)' });
        });
        men.push({ mx, my });
      }
      await many(parts.length, (i) => c.run(parts[i].el, [{ transform: parts[i].from, opacity: 0 }, { transform: parts[i].from, opacity: 1 }], { duration: 300, delay: i * 5 }));
      await shake(c, 700, 7);
      await many(parts.length, (i) => c.run(parts[i].el, [{ transform: parts[i].from }, { transform: parts[i].to }], { duration: rnd(550, 800), delay: (i % 6) * 60, easing: SETTLE }));
      const bodies = men.map((m) => draw(c, m.mx - fh * 0.25, m.my - fh, fh * 0.5, fh, '0 0 50 100', '<g fill="#8a5a34"><circle cx="25" cy="12" r="9"/><path d="M14 24Q25 19 36 24L44 100H6Z"/></g>', { opacity: '0', transformOrigin: '50% 100%' }));
      await many(n, (i) => show(c, bodies[i], 450, i * 40));
      // the four winds
      many(48, (i) => {
        const side = i % 4;
        const len = rnd(120, 300);
        const el = box(c, side === 0 ? -len : side === 1 ? c.W : rnd(0, c.W), side === 2 ? -len : side === 3 ? c.H : rnd(0, c.H), side < 2 ? len : 3, side < 2 ? 3 : len, 'rgba(255, 253, 242, 0.85)', { borderRadius: '3px', opacity: '0' });
        const t = ['translateX(' + c.W + 'px)', 'translateX(' + -c.W + 'px)', 'translateY(' + c.H + 'px)', 'translateY(' + -c.H + 'px)'][side];
        return c.run(el, [{ transform: 'none', opacity: 0.9 }, { transform: t, opacity: 0 }], { duration: 650, delay: rnd(0, 450), easing: 'linear' });
      });
      await c.wait(450);
      parts.forEach((p) => hide(c, p.el, 250));
      await many(n, (i) => c.run(bodies[i], [{ transform: 'none', filter: 'none' }, { transform: 'translateY(-16px) scaleY(1.06)', filter: 'brightness(1.6)' }, { transform: 'none', filter: 'brightness(1.2)' }], { duration: 600, delay: (i % 3) * 50 }));
      c.reveal();
      hide(c, valley, 800);
      await c.wait(250);
      await c.fade(750);
    },

    // Ezekiel 47:1-9: a trickle from under a threshold; ankles, knees, waist, and then the whole page is a river with trees along it.
    async templeriver(c) {
      const dry = sheet(c, 'linear-gradient(#f2e0b0, #dcbc7c 60%, #b8925a)');
      await show(c, dry, 500, 0, 0.97);
      c.hideSnap();
      const w = Math.min(320, c.W * 0.5);
      const door = draw(c, c.cx - w / 2, 70, w, c.H * 0.24, '0 0 200 120', '<path d="M20 120V30H180V120Z" fill="#c9a968"/><path d="M12 30H188V18H12Z" fill="#e6cc92"/><path d="M76 120V50H124V120Z" fill="#fff3d1"/>', { opacity: '0' });
      await show(c, door, 350);
      const top = 70 + c.H * 0.24;
      const river = box(c, 0, top, c.W, c.H - top, 'linear-gradient(#eafcff, #8fd0d4 20%, #3f9a94 70%, #22706a)', { clipPath: 'polygon(49.5% 0, 50.5% 0, 51% 0, 49% 0)' });
      const p = (a, b) => 'polygon(' + (50 - a) + '% 0, ' + (50 + a) + '% 0, ' + (50 + b) + '% 100%, ' + (50 - b) + '% 100%)';
      await c.run(river, [{ clipPath: 'polygon(49.6% 0, 50.4% 0, 50.4% 0, 49.6% 0)' }, { clipPath: p(0.4, 1.4) }], { duration: 600 });
      const depths = [[1.4, 8], [3, 20], [6, 40]];
      for (let i = 0; i < depths.length; i++) {
        await c.run(river, [{ clipPath: p(i ? depths[i - 1][0] : 0.4, i ? depths[i - 1][1] : 1.4) }, { clipPath: p(depths[i][0], depths[i][1]) }], { duration: 480, easing: SWING });
        ring(c, c.cx, c.H * 0.8, 50, 'rgba(255, 255, 255, 0.85)', 600, 3 + i * 2);
      }
      const trees = many(14, (i) => {
        const side = i % 2 ? 1 : -1;
        const row = Math.floor(i / 2);
        const s = 60 + row * 18;
        const el = draw(c, c.cx + side * (c.W * 0.08 + row * c.W * 0.065) - s / 2, top + row * ((c.H - top) / 8) - s * 0.5, s, s, '0 0 60 60', '<path d="M27 60V34h6v26Z" fill="#6a4c28"/><circle cx="30" cy="22" r="20" fill="#3f7a44"/><circle cx="20" cy="18" r="4" fill="#e9a54b"/><circle cx="38" cy="26" r="4" fill="#e9a54b"/><circle cx="32" cy="12" r="4" fill="#e9a54b"/>', { transformOrigin: '50% 100%', opacity: '0' });
        return c.run(el, [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 450, delay: i * 45, easing: SETTLE });
      });
      await trees;
      c.run(river, [{ clipPath: p(6, 40) }, { clipPath: p(60, 70) }], { duration: 800, easing: 'ease-in' });
      await c.wait(550);
      c.reveal();
      hide(c, dry, 10);
      await c.fade(850);
    },

    // Daniel 2:31-35: an image of gold, silver, bronze, iron and clay stands over the page; a stone cut without hands strikes its feet, it is chaff on the wind, and the stone fills everything.
    async statue(c) {
      const night = sheet(c, 'radial-gradient(circle at 50% 40%, #24304a, #080c16 75%)');
      await show(c, night, 500, 0, 0.97);
      c.hideSnap();
      const h = c.H * 0.8;
      const w = h * 0.5;
      const part = (d, f) => '<g fill="' + f + '">' + d + '</g>';
      const BITS = [
        part('<circle cx="50" cy="16" r="15"/>', '#f2c84a'), part('<path d="M24 34H76L70 84H30ZM22 36L6 92L16 96L30 50ZM78 36L94 92L84 96L70 50Z"/>', '#cdd6da'),
        part('<path d="M30 84H70L68 118H32Z"/>', '#b07a3e'), part('<path d="M33 118H48L46 178H32ZM52 118H67L68 178H54Z"/>', '#5c666c'), part('<path d="M26 178H47V196H22ZM53 178H74L78 196H53Z"/>', '#8a6a5c')
      ];
      const image = BITS.map((b) => draw(c, c.cx - w / 2, c.H * 0.92 - h, w, h, '0 0 100 196', b, { opacity: '0' }));
      await many(5, (i) => go(c, image[i], 'translateY(-30px)', 'none', 340, { from: 0, delay: i * 110 }));
      await c.wait(250);
      const s = Math.min(130, c.W * 0.2);
      const stone = draw(c, c.W + 20, c.H * 0.5, s, s, '0 0 100 100', '<path d="M8 60L20 20L54 6L88 26L96 62L70 94L30 92Z" fill="#8f958f"/><path d="M54 6L88 26L96 62L60 50Z" fill="#b2b8b0"/>');
      const hitX = -(c.W + 20 - c.cx) + s * 0.2;
      await c.run(stone, [{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(' + hitX + 'px,' + (c.H * 0.92 - s - c.H * 0.5) + 'px) rotate(-420deg)' }], { duration: 620, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' });
      shake(c, 600, 11);
      many(5, (i) => c.run(image[4 - i], [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + rnd(-60, 60) + 'px,' + rnd(40, 160) + 'px) rotate(' + rnd(-50, 50) + 'deg)', opacity: 0 }], { duration: 600, delay: i * 90, easing: FALL }));
      many(140, () => {
        const z = rnd(4, 12);
        const el = box(c, c.cx + rnd(-w * 0.4, w * 0.4), c.H * rnd(0.2, 0.9), z, z * 0.5, ['#f2c84a', '#cdd6da', '#b07a3e', '#5c666c', '#8a6a5c'][Math.floor(rnd(0, 5))], { borderRadius: '2px', opacity: '0' });
        return c.run(el, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + rnd(0.4, 1) * -c.W + 'px,' + rnd(-160, 100) + 'px) rotate(700deg)', opacity: 0 }], { duration: rnd(900, 1500), delay: rnd(100, 700), easing: 'ease-in' });
      });
      await c.wait(850);
      c.reveal();
      hide(c, night, 900);
      const at = 'translate(' + hitX + 'px,' + (c.H * 0.92 - s - c.H * 0.5) + 'px) rotate(-420deg)';
      await c.run(stone, [{ transform: at + ' scale(1)', opacity: 1 }, { transform: at + ' scale(' + (Math.max(c.W, c.H) / s) * 2.6 + ')', opacity: 0.9 }], { duration: 800, easing: 'ease-in' });
      await c.fade(600);
    },

    // Daniel 3:23-27: the page is the mouth of the furnace, seven times heated; three walk in the fire, then four, and the fourth is bright. The fire has no power.
    async furnace(c) {
      const heat = sheet(c, 'radial-gradient(circle at 50% 80%, #ffd98a, #e0762e 45%, #5a1c10 85%)');
      await show(c, heat, 450, 0, 0.98);
      c.hideSnap();
      for (let i = 0; i < 3; i++) {
        flames(c, -20, c.H + 10, c.W + 40, c.H * (0.4 + i * 0.16), 16, { gap: 6 });
        await c.wait(200);
      }
      const h = c.H * 0.46;
      const walk = (x, fill, glow) => draw(c, c.cx + x - h * 0.2, c.H * 0.94 - h, h * 0.4, h, '0 0 40 100', '<g fill="' + fill + '"><circle cx="20" cy="11" r="9"/><path d="M10 23Q20 18 30 23L38 100H2Z"/></g>', { opacity: '0', filter: glow ? 'drop-shadow(0 0 34px #fffdf2)' : 'none', transformOrigin: '50% 100%' });
      const gap = Math.min(150, c.W * 0.19);
      const three = [-gap * 1.1, -gap * 0.2, gap * 1.1].map((x) => walk(x, '#3a160c'));
      await many(3, (i) => go(c, three[i], 'translateY(-60px)', 'none', 420, { from: 0, delay: i * 120 }));
      const fourth = walk(gap * 0.5, '#fffdf2', true);
      c.run(sheet(c, GLOW), [{ opacity: 0 }, { opacity: 0.75 }, { opacity: 0.2 }], { duration: 800 });
      await show(c, fourth, 600);
      const pace = (el, d) => c.run(el, [{ transform: 'translateX(0)' }, { transform: 'translateX(' + d + 'px)' }, { transform: 'translateX(0)' }], { duration: 900, easing: 'ease-in-out' });
      three.forEach((el, i) => pace(el, i % 2 ? 26 : -26));
      await pace(fourth, 30);
      c.reveal();
      hide(c, heat, 900);
      many(3, (i) => go(c, three[i], 'none', 'scale(1.5) translateY(6%)', 800, { to: 0 }));
      await c.run(fourth, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(' + -c.H * 0.5 + 'px) scale(1.2)', opacity: 0 }], { duration: 900 });
      await c.fade(400);
    },

    // Daniel 4:10-16: a tree grows until its top reaches the sky and shades the page; a watcher comes down, it is cut, and only the banded stump is left in the grass.
    async greattree(c) {
      const sky = sheet(c, 'linear-gradient(#8fb8b4, #f0e2b4 70%, #7aa05a)');
      await show(c, sky, 450, 0, 0.97);
      c.hideSnap();
      const w = Math.min(c.W * 1.1, c.H * 1.4);
      const tree = draw(c, c.cx - w / 2, c.H * 0.96 - w * 0.8, w, w * 0.8, '0 0 200 160', '<path d="M88 160L94 80L106 80L112 160Z" fill="#6a4c28"/><g fill="#3f7a44"><circle cx="100" cy="50" r="46"/><circle cx="56" cy="66" r="34"/><circle cx="146" cy="66" r="34"/><circle cx="76" cy="28" r="28"/><circle cx="128" cy="28" r="28"/></g>' + [[60, 60], [90, 30], [120, 60], [150, 70], [76, 80], [110, 20], [134, 40], [46, 78]].map((f) => '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="4" fill="#e9a54b"/>').join(''), { transformOrigin: '50% 100%' });
      await c.run(tree, [{ transform: 'scale(0.05)' }, { transform: 'scale(1)' }], { duration: 1000, easing: SETTLE });
      const beam = box(c, c.cx - 60, 0, 120, c.H, 'linear-gradient(rgba(255, 253, 242, 0.95), rgba(255, 243, 209, 0.1))', { clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', transformOrigin: '50% 0', opacity: '0' });
      await c.run(beam, [{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1 }], { duration: 450 });
      hide(c, beam, 500, 100);
      shake(c, 350, 6);
      many(60, () => {
        const s = rnd(14, 34);
        const el = box(c, c.cx + rnd(-0.4, 0.4) * w, c.H * rnd(0.05, 0.5), s, s * 0.6, ['#3f7a44', '#6aa05a', '#b8892f'][Math.floor(rnd(0, 3))], { borderRadius: '60% 10% 60% 10%', opacity: '0' });
        return c.run(el, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + rnd(-160, 160) + 'px,' + c.H + 'px) rotate(' + rnd(-400, 400) + 'deg)', opacity: 0.8 }], { duration: rnd(900, 1500), delay: rnd(0, 600), easing: 'ease-in' });
      });
      const stump = draw(c, c.cx - 80, c.H * 0.96 - 110, 160, 110, '0 0 160 110', '<path d="M24 110L38 30H122L136 110Z" fill="#6a4c28"/><ellipse cx="80" cy="30" rx="42" ry="12" fill="#c9a468"/><path d="M32 66H128" stroke="#8a949a" stroke-width="10"/><path d="M30 82H130" stroke="#b8892f" stroke-width="8"/>', { opacity: '0' });
      show(c, stump, 250);
      await c.run(tree, [{ transform: 'rotate(0)', opacity: 1 }, { transform: 'rotate(88deg)', opacity: 0.2 }], { duration: 900, easing: FALL });
      shake(c, 300, 8);
      c.reveal();
      hide(c, sky, 800);
      await c.wait(450);
      await c.fade(500);
    },

    // Daniel 5:5: lamps on a plaster wall; a hand with no arm comes out and writes, stroke by stroke, and the lamps go out. (Strokes, not letters.)
    async handwriting(c) {
      const wall = sheet(c, 'radial-gradient(circle at 24% 60%, #fff0c8, #d8bc88 40%, #6a4c30 85%)');
      await show(c, wall, 500, 0, 0.98);
      c.hideSnap();
      const lampX = c.W * 0.12;
      const stand = draw(c, lampX - 60, c.H * 0.5, 120, c.H * 0.5, '0 0 120 200', '<path d="M60 200V30M20 200H100M60 70Q14 70 14 30M60 70Q106 70 106 30" fill="none" stroke="#8a6424" stroke-width="8" stroke-linecap="round"/>');
      show(c, stand, 250);
      const lights = [-46, 0, 46].map((d) => flames(c, lampX + d - 10, c.H - 166, 20, 54, 2));
      const W = Math.min(c.W * 0.62, 820);
      const x0 = c.W * 0.56 - W / 2;
      const y0 = c.H * 0.32;
      const strokes = ['M0 10V90', 'M0 50H46', 'M64 10L90 90L116 10', 'M150 10V90H196', 'M222 10Q262 50 222 90', 'M286 10H330L286 90H330', 'M356 90V10L400 90V10'];
      const hand = draw(c, 0, 0, 150, 120, '0 0 150 120', '<path d="M6 6L50 30Q66 22 84 28L128 40Q146 48 142 74Q136 104 100 108Q70 110 56 88L40 74Q28 66 34 54L44 46L2 14Z" fill="#fff6dc"/><path d="M58 60Q70 52 84 58M62 78Q76 70 90 76" stroke="#d8bc88" stroke-width="3" fill="none"/>', { opacity: '0', filter: 'drop-shadow(0 8px 18px rgba(0, 0, 0, 0.45))' });
      const k = W / 400;
      const spot = [[0, 50], [46, 50], [116, 50], [196, 90], [240, 50], [330, 90], [400, 50]];
      await show(c, hand, 300);
      let last = [0, 0];
      for (let i = 0; i < strokes.length; i++) {
        const to = [x0 + spot[i][0] * k, y0 + spot[i][1] * k];
        const el = draw(c, x0, y0, W, 100 * k, '0 0 400 100', '<path d="' + strokes[i] + '" fill="none" stroke="#3a2012" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100"/>', { overflow: 'visible' });
        const line = el.querySelector('path');
        c.run(hand, [{ transform: 'translate(' + (i ? last[0] : to[0]) + 'px,' + (i ? last[1] : to[1] - 60) + 'px)' }, { transform: 'translate(' + to[0] + 'px,' + to[1] + 'px)' }], { duration: 250 });
        await c.run(line, [{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { duration: 270, easing: 'linear' });
        last = to;
      }
      hide(c, hand, 400);
      await Promise.all(lights);
      const dark = sheet(c, 'rgba(10, 6, 4, 0.9)');
      await show(c, dark, 450);
      c.reveal();
      await c.fade(850);
    },

    // Daniel 6:22: the dark of the den, and pairs of eyes; a light comes between them, the eyes lower one pair after another, and it is morning.
    async lionsden(c) {
      const dark = sheet(c, 'linear-gradient(#050507, #14110e)');
      await show(c, dark, 500, 0, 0.99);
      c.hideSnap();
      const pairs = [];
      for (let i = 0; i < 9; i++) {
        const s = rnd(16, 30);
        const x = (c.W / 9) * (i + 0.5) + rnd(-20, 20);
        const y = c.H * (0.5 + ((i * 37) % 30) / 100);
        pairs.push(draw(c, x - s * 2, y, s * 4, s * 1.4, '0 0 80 28', '<ellipse cx="18" cy="14" rx="13" ry="9" fill="#f0b84a"/><ellipse cx="18" cy="14" rx="3" ry="8" fill="#1a1208"/><ellipse cx="62" cy="14" rx="13" ry="9" fill="#f0b84a"/><ellipse cx="62" cy="14" rx="3" ry="8" fill="#1a1208"/>', { opacity: '0', transformOrigin: '50% 50%' }));
      }
      await many(9, (i) => c.run(pairs[i], [{ opacity: 0, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1)' }], { duration: 260, delay: ((i * 5) % 9) * 110 }));
      await c.wait(300);
      const light = box(c, c.cx - c.H * 0.4, -c.H * 0.1, c.H * 0.8, c.H * 1.1, 'radial-gradient(ellipse at 50% 20%, rgba(255, 253, 242, 0.95), rgba(255, 243, 209, 0.45) 35%, rgba(255, 243, 209, 0) 70%)', { opacity: '0' });
      const guard = draw(c, c.cx - c.H * 0.2, c.H * 0.1, c.H * 0.4, c.H * 0.7, '0 0 100 175', '<g fill="#fffdf2"><circle cx="50" cy="24" r="13"/><path d="M36 42Q50 34 64 42L84 175H16Z"/><path d="M38 46Q2 30 -4 120Q20 92 36 96ZM62 46Q98 30 104 120Q80 92 64 96Z" opacity="0.8"/></g>', { opacity: '0', filter: 'drop-shadow(0 0 40px #fff3d1)' });
      show(c, light, 700);
      await show(c, guard, 800, 100);
      await many(9, (i) => c.run(pairs[i], [{ transform: 'scaleY(1)', opacity: 1 }, { transform: 'translateY(26px) scaleY(0.1)', opacity: 0.7, offset: 0.7 }, { transform: 'translateY(40px) scaleY(0)', opacity: 0 }], { duration: 500, delay: ((i * 4) % 9) * 70 }));
      c.reveal();
      hide(c, dark, 900);
      hide(c, guard, 800);
      await c.run(light, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(4)', opacity: 0 }], { duration: 1000 });
      await c.fade(200);
    }
  };

  const out = register(effects);
  if (isNode) module.exports = out;
})();
