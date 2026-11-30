(function () {
  // The miracle openings of Joshua. Each effect drives the same ctx as the ones in js/miracles.js, which merges them in, so the any-click skip and
  // the reduced-motion bypass are the same for all. Loaded before js/miracles.js. CSS: css/miracles-ot.css.
  const rnd = (a, b) => a + Math.random() * (b - a);
  const FULL = { left: '0', top: '0', width: '100%', height: '100%' };
  const SETTLE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

  const effects = {
    // Joshua 3-4: a river in flood crosses the page; at the priests' step the water upstream rears into one heap, the water downstream runs away,
    // dry ground opens between them, twelve stones are piled up, and the river comes back over its banks.
    async jordan(c) {
      const top = c.H * 0.34;
      const deep = c.H * 0.34;
      const half = c.cx;
      const upstream = c.fx('m-river', { left: '0', top: top + 'px', width: half + 2 + 'px', height: deep + 'px', transformOrigin: 'left bottom', opacity: '0' });
      const down = c.fx('m-river', { left: half + 'px', top: top + 'px', width: c.W - half + 'px', height: deep + 'px', opacity: '0' });
      c.run(upstream, [{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
      await c.run(down, [{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
      const step = c.fx('m-footfall', { left: half - 50 + 'px', top: top + deep * 0.5 - 50 + 'px', width: '100px', height: '100px', opacity: '0' });
      c.run(step, [{ opacity: 1, transform: 'scale(0.1)' }, { opacity: 0, transform: 'scale(2.2)' }], { duration: 650 });
      const grow = (top + deep) / deep;
      const heaped = 'scale(0.62,' + grow + ')';
      c.run(upstream, [{ transform: 'scale(1,1)', borderTopRightRadius: '0%' }, { transform: heaped, borderTopRightRadius: '46%' }], { duration: 850, delay: 180, easing: SETTLE });
      await c.run(down, [{ transform: 'translateX(0)' }, { transform: 'translateX(101%)' }], { duration: 900, delay: 180, easing: 'cubic-bezier(0.5, 0, 0.8, 0.6)' });
      const bed = c.under('m-drybed', { left: '0', top: top + 'px', width: '100%', height: deep + 'px' });
      c.hideSnap();
      c.reveal();
      c.run(bed, [{ opacity: 0.95 }, { opacity: 0 }], { duration: 1300, delay: 350 });
      const pile = [];
      for (let i = 0; i < 12; i++) {
        const row = i < 5 ? 0 : i < 9 ? 1 : 2;
        const col = i - [0, 5, 9][row];
        const stone = c.fx('m-stone', { left: c.cx - 98 + row * 20 + col * 40 + 'px', top: c.H * 0.82 - row * 24 + 'px' });
        pile.push(c.run(stone, [{ transform: 'translateY(' + -c.H * 0.4 + 'px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 300, delay: i * 70, easing: 'ease-in' }));
      }
      await Promise.all(pile);
      // the river comes back to its place and over its banks
      await c.run(upstream, [{ transform: heaped }, { transform: 'scale(' + (c.W / (half || 1)) * 1.05 + ',1)' }], { duration: 600, easing: 'cubic-bezier(0.6, 0, 0.8, 0.5)' });
      await c.fade(450);
    },

    // Joshua 6: the page is walled up in brick; seven blasts of the horns ring out, then the great shout, and the wall falls down flat.
    async walls(c) {
      const bh = 54;
      const bw = 112;
      const rows = Math.ceil(c.H / bh);
      const bricks = [];
      const built = [];
      for (let r = 0; r < rows; r++) {
        const offset = r % 2 ? -bw / 2 : 0;
        for (let i = 0; offset + i * bw < c.W; i++) {
          const el = c.fx('m-brick', { left: offset + i * bw + 'px', top: c.H - (r + 1) * bh + 'px', width: bw + 'px', height: bh + 'px', opacity: '0' });
          el.style.filter = 'brightness(' + rnd(0.86, 1.12).toFixed(2) + ')';
          bricks.push({ el, r });
          built.push(c.run(el, [{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 160, delay: r * 34 }));
        }
      }
      await Promise.all(built);
      c.hideSnap();
      for (let i = 0; i < 7; i++) {
        const ring = c.fx('m-blast', { left: c.cx - 60 + 'px', top: c.H / 2 - 60 + 'px', width: '120px', height: '120px', opacity: '0' });
        c.run(ring, [{ opacity: 1, transform: 'scale(0.15)' }, { opacity: 0, transform: 'scale(' + (3 + i * 1.4) + ')' }], { duration: 520, delay: i * 120, easing: 'ease-out' });
      }
      await c.run(c.stage, [{ transform: 'none' }, { transform: 'translate(-3px,1px)' }, { transform: 'translate(3px,-2px)' }, { transform: 'translate(-4px,2px)' }, { transform: 'translate(5px,-2px)' }, { transform: 'translate(-6px,3px)' }, { transform: 'none' }], { duration: 900 });
      const shout = c.fx('m-shout', { ...FULL, opacity: '0' });
      c.run(shout, [{ opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { opacity: 0 }], { duration: 420 });
      await c.wait(160);
      c.reveal();
      const fallen = bricks.map((b) => c.run(b.el, [
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + rnd(-60, 60) + 'px,' + (b.r * bh + rnd(30, 120)) + 'px) rotate(' + rnd(-95, 95) + 'deg)', opacity: 0.9 }
      ], { duration: rnd(620, 900), delay: Math.max(0, (rows - b.r) * 18 + rnd(0, 60)), easing: 'cubic-bezier(0.55, 0, 1, 0.7)' }));
      for (let i = 0; i < 26; i++) {
        const puff = c.fx('m-dustpuff', { left: rnd(0, 100) + '%', top: c.H * rnd(0.82, 0.98) + 'px', opacity: '0' });
        c.run(puff, [{ opacity: 0.85, transform: 'translate(0,0) scale(1)' }, { opacity: 0, transform: 'translate(' + rnd(-70, 70) + 'px,' + -rnd(60, 220) + 'px) scale(3.4)' }], { duration: rnd(800, 1200), delay: rnd(420, 800) });
      }
      await Promise.all(fallen);
      await c.fade(480);
    },

    // Joshua 10: the sun climbs over the page while hail pours down; at Joshua's word everything stops where it is, sun, moon and falling stones,
    // and the day is held for a long moment before it fades.
    async sunstill(c) {
      const sky = c.fx('m-longday', { ...FULL, opacity: '0' });
      c.run(sky, [{ opacity: 0 }, { opacity: 1 }], { duration: 550 });
      const size = Math.min(c.W, c.H) * 0.28;
      const sun = c.fx('m-sun', { left: c.cx - size / 2 + 'px', top: c.H * 0.24 - size / 2 + 'px', width: size + 'px', height: size + 'px', opacity: '0' });
      const moon = c.fx('m-moon', { left: c.W * 0.82 + 'px', top: c.H * 0.2 + 'px', width: size * 0.34 + 'px', height: size * 0.34 + 'px', opacity: '0' });
      const climb = c.run(sun, [
        { opacity: 0.4, transform: 'translate(' + -c.W * 0.36 + 'px,' + c.H * 0.62 + 'px) scale(0.6)' },
        { opacity: 1, transform: 'translate(0,0) scale(1)' }
      ], { duration: 1050, easing: 'cubic-bezier(0.3, 0.4, 0.4, 1)' });
      c.run(moon, [{ opacity: 0, transform: 'translate(-80px,90px)' }, { opacity: 1, transform: 'translate(0,0)' }], { duration: 1050, easing: SETTLE });
      const hail = [];
      for (let i = 0; i < 70; i++) {
        const s = rnd(5, 13);
        const stop = rnd(0.12, 0.92) * c.H;
        const stone = c.fx('m-hail', { left: rnd(0, 100) + '%', top: '0', width: s + 'px', height: s + 'px', opacity: '0' });
        // every stone is timed to arrive at the same instant and stays there: the whole sky halts together
        hail.push(c.run(stone, [{ opacity: 1, transform: 'translate(70px,' + (stop - c.H) + 'px)' }, { opacity: 1, transform: 'translate(0,' + stop + 'px)' }], { duration: 620, delay: 430, easing: 'linear' }));
      }
      await climb;
      c.hideSnap();
      await Promise.all(hail);
      const halo = c.fx('m-halo', { left: c.cx - size + 'px', top: c.H * 0.24 - size + 'px', width: size * 2 + 'px', height: size * 2 + 'px', opacity: '0' });
      c.run(halo, [{ opacity: 1, transform: 'scale(0.5)' }, { opacity: 0, transform: 'scale(2.6)' }], { duration: 900, easing: 'ease-out' });
      await c.wait(950);
      c.reveal();
      await c.fade(700);
    }
  };

  if (typeof module !== 'undefined') module.exports = { effects };
  else window.BT = Object.assign(window.BT || {}, { moreMiracles: Object.assign({}, (window.BT || {}).moreMiracles, effects) });
})();
