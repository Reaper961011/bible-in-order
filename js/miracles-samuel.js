(function () {
  // The miracle openings of 1 and 2 Samuel. See js/miracle-kit.js for the tools and js/miracles.js for the stage, the skip and the reduced-motion bypass.
  const isNode = typeof module !== 'undefined';
  const { rnd, SETTLE, FALL, GLOW, box, sheet, show, hide, go, draw, many, ring, flames, burst, shake, open, register } = (isNode ? require('./miracle-kit.js') : window.BT).miracleKit;
  const bolt = (c, x, w, delay) => {
    const el = draw(c, x - w / 2, 0, w, c.H * 0.8, '0 0 60 200', '<path d="M34 0L14 84H32L10 200L54 66H34L48 0Z" fill="#fffdf0"/>', { opacity: '0', filter: 'drop-shadow(0 0 18px #cfe6ff)' });
    return c.run(el, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 0.2, offset: 0.35 }, { opacity: 1, offset: 0.45 }, { opacity: 0 }], { duration: 520, delay });
  };
  const flash = (c, delay) => c.run(sheet(c, 'rgba(240, 248, 255, 0.9)'), [{ opacity: 0 }, { opacity: 0.85, offset: 0.12 }, { opacity: 0.1, offset: 0.4 }, { opacity: 0.6, offset: 0.5 }, { opacity: 0 }], { duration: 560, delay });

  const effects = {
    // 1 Samuel 3: the lamp burns low in the dark; three times a ring of light calls across the page and fades, and the fourth time it stays.
    async nightvoice(c) {
      const dark = sheet(c, 'radial-gradient(circle at 50% 66%, #2c2012 0, #0a0806 60%)');
      await show(c, dark, 600);
      c.hideSnap();
      const y = c.H * 0.66;
      const lamp = draw(c, c.cx - 34, y - 20, 68, 60, '0 0 68 60', '<path d="M4 26Q34 60 64 26L58 22Q34 34 10 22Z" fill="#8a6434"/>');
      show(c, lamp, 200);
      flames(c, c.cx - 8, y + 4, 16, 54, 2);
      for (let i = 0; i < 3; i++) {
        ring(c, c.cx, c.H * 0.3, 60, 'rgba(255, 243, 209, 0.8)', 620, 3.2 + i, 0);
        await c.wait(470);
      }
      const stand = box(c, c.cx - 90, c.H * 0.3 - 180, 180, 360, 'radial-gradient(ellipse, #fffdf2 0, rgba(255, 243, 209, 0.75) 35%, rgba(240, 207, 133, 0) 72%)', { borderRadius: '50%', opacity: '0' });
      await c.run(stand, [{ opacity: 0, transform: 'scale(0.4)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 600, easing: SETTLE });
      c.reveal();
      hide(c, dark, 800, 150);
      hide(c, lamp, 500);
      await c.run(stand, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(5)', opacity: 0 }], { duration: 1000, delay: 100 });
      await c.fade(350);
    },

    // 1 Samuel 5:3-4: the idol stands over the page beside the ark; it falls on its face, is set up, falls again and breaks on the threshold.
    async dagon(c) {
      const dim = sheet(c, 'linear-gradient(#15100c, #3a2a1a 80%, #5a4226)');
      await show(c, dim, 450, 0, 0.95);
      c.hideSnap();
      const h = Math.min(c.H * 0.62, 460);
      const w = h * 0.46;
      const floor = c.H * 0.86;
      const stone = (d, op) => '<g fill="#8f8a78" opacity="' + (op || 1) + '">' + d + '</g>';
      const HEAD = '<path d="M34 20a16 16 0 1 1 32 0v14h-32zM30 14l6 -14 8 8 6 -8 6 8 8 -8 6 14z"/>';
      const BODY = '<path d="M28 38H72L82 100L76 212H24L18 100Z"/><path d="M14 212H86V222H14Z"/>';
      const HANDS = '<path d="M4 96h18v14H4zM78 96h18v14H78z"/>';
      const x = c.cx - w - 30;
      const idol = draw(c, x, floor - h, w, h, '0 0 100 222', stone(HEAD + BODY + HANDS), { transformOrigin: '100% 100%' });
      const chest = draw(c, c.cx + 40, floor - h * 0.34, h * 0.5, h * 0.34, '0 0 120 80', '<path d="M14 34H106V80H14Z" fill="#e9c15c"/><path d="M20 34Q22 4 54 12L48 34ZM100 34Q98 4 66 12L72 34Z" fill="#f6dc96"/><path d="M0 66H120" stroke="#b8892f" stroke-width="5"/>', { filter: 'drop-shadow(0 0 22px rgba(255, 226, 150, 0.9))' });
      show(c, chest, 300);
      await show(c, idol, 350);
      await c.run(idol, [{ transform: 'rotate(0)' }, { transform: 'rotate(86deg)' }], { duration: 620, delay: 200, easing: FALL });
      shake(c, 320, 6);
      ring(c, c.cx + 100, floor - h * 0.2, 60, 'rgba(255, 236, 180, 0.9)', 700, 4);
      await c.run(idol, [{ transform: 'rotate(86deg)' }, { transform: 'rotate(0)' }], { duration: 420, delay: 200, easing: SETTLE });
      await c.run(idol, [{ transform: 'rotate(0)' }, { transform: 'rotate(86deg)' }], { duration: 480, delay: 240, easing: FALL });
      hide(c, idol, 1);
      shake(c, 520, 11);
      const pieces = [[HEAD, 250, -60, 220], [BODY, 40, 0, 88], ['<path d="M4 96h18v14H4z"/>', 190, 40, -150], ['<path d="M78 96h18v14H78z"/>', 300, 30, 190]];
      pieces.forEach((p) => go(c, draw(c, x, floor - h, w, h, '0 0 100 222', stone(p[0])), 'translateX(60px) rotate(60deg)', 'translate(' + p[1] * 0.7 + 'px,' + (h * 0.42 + p[2]) + 'px) rotate(' + p[3] + 'deg)', 700));
      burst(c, c.cx, floor - 10, 30, '#a39c86', { reach: 260, lift: 60, round: false, size: [5, 16] });
      c.reveal();
      hide(c, dim, 800, 250);
      await c.wait(850);
      await c.fade(550);
    },

    // 1 Samuel 7:10: while the offering smokes, the LORD thunders; the sky cracks over the page again and again.
    async ebenezer(c) {
      const sky = sheet(c, 'linear-gradient(#0a1016, #22303a 60%, #4a5860)');
      await show(c, sky, 450, 0, 0.95);
      c.hideSnap();
      many(7, (i) => go(c, box(c, rnd(-0.1, 0.8) * c.W, rnd(-0.06, 0.18) * c.H, 420, 190, 'radial-gradient(ellipse, rgba(20, 30, 38, 0.95), rgba(20, 30, 38, 0) 70%)', { opacity: '0' }), 'translateX(' + (i % 2 ? -140 : 140) + 'px)', 'none', 900, { from: 0 }));
      for (let i = 0; i < 4; i++) {
        bolt(c, c.W * [0.24, 0.7, 0.42, 0.56][i], 150 + i * 30, i * 300);
        flash(c, i * 300);
      }
      await c.wait(250);
      for (let i = 0; i < 3; i++) await shake(c, 300, 7 + i * 3);
      ring(c, c.cx, c.H * 0.4, 120, 'rgba(220, 236, 255, 0.95)', 800, 8);
      const stone = draw(c, c.cx - 70, c.H - 260, 140, 260, '0 0 70 130', '<path d="M8 130L14 30Q34 -6 56 28L64 130Z" fill="#8d9490"/><path d="M34 8Q50 12 56 28L64 130H40Z" fill="#6a726e"/>');
      c.reveal();
      hide(c, sky, 700);
      await go(c, stone, 'translateY(270px)', 'none', 520);
      await c.wait(250);
      await c.fade(600);
    },

    // 1 Samuel 12:17-18: a clear harvest day over standing grain; Samuel calls, and the sky closes and pours.
    async harvestrain(c) {
      const day = sheet(c, 'linear-gradient(#bcd8d4, #f6ecc8 60%, #e9c878)');
      show(c, day, 450);
      const stalks = [];
      for (let i = 0; i < 44; i++) {
        const h = c.H * rnd(0.22, 0.34);
        stalks.push(box(c, (c.W / 44) * i + rnd(-4, 4), c.H - h, 8, h, 'linear-gradient(#f3d27a, #b8892f)', { borderRadius: '60% 60% 0 0', transformOrigin: '50% 100%' }));
      }
      await many(44, (i) => go(c, stalks[i], 'scaleY(0)', 'scaleY(1)', 420, { delay: i * 8 }));
      c.hideSnap();
      const cloud = box(c, -0.1 * c.W, -0.55 * c.H, c.W * 1.2, c.H * 0.95, 'radial-gradient(ellipse at 50% 30%, #28343c 0, #3a4850 45%, rgba(58, 72, 80, 0) 72%)');
      await go(c, cloud, 'translateY(-60%)', 'none', 650);
      flash(c, 0);
      bolt(c, c.W * 0.62, 190, 0);
      shake(c, 450, 8);
      many(44, (i) => c.run(stalks[i], [{ transform: 'rotate(0)' }, { transform: 'rotate(' + rnd(14, 34) + 'deg)' }, { transform: 'rotate(' + rnd(8, 22) + 'deg)' }], { duration: 900 }));
      const rain = many(90, () => {
        const el = box(c, rnd(-0.1, 1) * c.W, -70, 2.5, rnd(40, 70), 'linear-gradient(rgba(220, 238, 246, 0), rgba(220, 238, 246, 0.9))');
        return c.run(el, [{ transform: 'translate(0,0) rotate(8deg)' }, { transform: 'translate(' + -c.H * 0.14 + 'px,' + (c.H + 140) + 'px) rotate(8deg)' }], { duration: rnd(420, 560), delay: rnd(0, 500), iterations: 2, easing: 'linear' });
      });
      await c.wait(650);
      c.reveal();
      hide(c, day, 600);
      await rain;
      await c.fade(450);
    },

    // 2 Samuel 24:16-25, 1 Chronicles 21:16-27: a sword of light hangs over the page; it is stayed; fire falls on the altar, and it is put away.
    async stayedsword(c) {
      const dim = sheet(c, 'linear-gradient(#140e16, #4a2e2a 60%, #7a4a2a)');
      await show(c, dim, 500, 0, 0.94);
      c.hideSnap();
      const h = c.H * 0.6;
      const sword = draw(c, c.cx - h * 0.12, -20, h * 0.24, h, '0 0 48 200', '<path d="M24 200L14 60H34Z" fill="#fffdf4"/><path d="M4 52H44V60H4Z" fill="#f0cf85"/><path d="M20 10H28V52H20Z" fill="#e9a54b"/><circle cx="24" cy="8" r="7" fill="#f0cf85"/>', { filter: 'drop-shadow(0 0 24px #fff3d1)', transformOrigin: '50% 0' });
      await c.run(sword, [{ transform: 'translateY(-110%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 650, easing: FALL });
      ring(c, c.cx, h, 60, 'rgba(255, 243, 209, 0.9)', 800, 5);
      await c.run(sword, [{ transform: 'rotate(0)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(3deg)' }, { transform: 'rotate(0)' }], { duration: 700 });
      const base = c.H * 0.93;
      const altar = draw(c, c.cx - 110, base - 90, 220, 90, '0 0 220 90', '<path d="M10 60H210V90H10ZM34 30H186V60H34ZM56 4H164V30H56Z" fill="#6f6756"/>');
      await show(c, altar, 300);
      const fall = box(c, c.cx - 60, 0, 120, base - 70, 'linear-gradient(rgba(255, 253, 242, 0), #fff3d1 60%, #e9a54b)', { clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)', transformOrigin: '50% 0' });
      await c.run(fall, [{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1 }], { duration: 280, easing: 'ease-in' });
      shake(c, 380, 6);
      hide(c, fall, 500, 120);
      await flames(c, c.cx - 80, base - 74, 160, c.H * 0.36, 7);
      c.reveal();
      hide(c, dim, 700);
      await c.run(sword, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-115%)', opacity: 0 }], { duration: 800, easing: 'ease-in-out' });
      await c.fade(600);
    }
  };

  const out = register(effects);
  if (isNode) module.exports = out;
})();
