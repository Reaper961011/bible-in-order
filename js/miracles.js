(function () {
  // Major miracles get their own way of opening. The card is already open underneath (js/app.js swaps the page at once);
  // what you see is a snapshot of the overview timeline that plays the miracle on its way out: the timeline parts like
  // the sea, light breaks into the dark, water rises and drains, and so on. Any click or key skips it.

  // moment id -> effect name. Only the big, defining acts of God; add an id here and an effect below to extend.
  const KIND = {
    beginning: 'light',
    day2: 'sky',
    flood: 'flood',
    'sodom-destroyed': 'fire',
    'burning-bush': 'bush',
    'nine-plagues': 'locusts',
    passover: 'door',
    'red-sea': 'sea',
    'bitter-water-manna': 'manna',
    'arrival-at-sinai': 'thunder',
    'ten-commandments': 'thunder',
    'tabernacle-built': 'glory',
    // Leviticus and Numbers: each has an effect of its own
    'priests-ordained': 'altarfire',
    'passover-cloud-trumpets': 'cloudlift',
    'fire-manna-quail': 'taberah',
    'miriam-and-aaron': 'whitening',
    'korah-and-the-staff': 'chasm',
    'meribah-and-aarons-death': 'rockwater',
    'bronze-serpent': 'serpent',
    'balak-and-balaam': 'blade',
    // Deuteronomy: the ten words again reuse the thunder of Sinai; the death of Moses has an effect of its own, in light and dust only
    'ten-words-again': 'thunder',
    'death-of-moses': 'ascent',
    // Joshua (effects in js/miracles-joshua.js)
    'jordan-crossing': 'jordan',
    'jericho-falls': 'walls',
    'sun-stands-still': 'sunstill',
    // Judges (js/miracles-judges.js)
    'gideon-called': 'rockfire',
    'gideons-fleece': 'fleece',
    'gideons-three-hundred': 'torches',
    'manoahs-flame': 'flameangel',
    'samson-at-lehi': 'lehispring',
    'samson-and-the-pillars': 'pillars',
    // 1 and 2 Samuel (js/miracles-samuel.js)
    'samuel-called': 'nightvoice',
    'dagon-falls': 'dagon',
    ebenezer: 'ebenezer',
    'thunder-at-harvest': 'harvestrain',
    'araunahs-threshing-floor': 'stayedsword',
    // Kings and Chronicles (js/miracles-1-kings.js, js/miracles-2-kings.js, js/miracles-hezekiah.js)
    'temple-dedicated': 'templefire',
    'altar-splits': 'altarsplit',
    'elijah-and-the-ravens': 'ravens',
    'fire-on-carmel': 'carmelfire',
    'still-small-voice': 'stillvoice',
    'battle-of-praise': 'praise',
    'fire-on-the-hill': 'hillfire',
    'elijah-taken-up': 'whirlwind',
    'water-in-the-trenches': 'trenches',
    'widows-oil': 'oil',
    'shunammites-son': 'breath',
    'naaman-washes': 'jordanwash',
    'floating-axe-head': 'axehead',
    'chariots-of-fire': 'firechariots',
    'siege-of-samaria-lifted': 'emptycamp',
    'elishas-bones': 'bones',
    'angel-and-assyria': 'assyria',
    'shadow-goes-back': 'shadow',
    // the prophets (js/miracles-prophets.js)
    'jonah-flees': 'bigfish',
    'jonah-prays': 'dryland',
    'nineveh-repents': 'vine',
    'holy-holy-holy': 'coal',
    // the exile (js/miracles-exile.js)
    'wheels-and-glory': 'wheels',
    'glory-departs': 'glorydeparts',
    'valley-of-dry-bones': 'drybones',
    'river-from-the-temple': 'templeriver',
    'not-by-might': 'lampstand',
    'out-of-the-whirlwind': 'jobwhirlwind',
    'dream-of-the-statue': 'statue',
    'fiery-furnace': 'furnace',
    'the-great-tree': 'greattree',
    'writing-on-the-wall': 'handwriting',
    'lions-den': 'lionsden'
  };
  const TEARS = ['sea', 'sky', 'chasm', 'blade']; // effects that cut the snapshot into two halves of their own
  const kindFor = (id) => (Object.prototype.hasOwnProperty.call(KIND, id) ? KIND[id] : null);

  const SWING = 'cubic-bezier(0.65, 0, 0.35, 1)';
  const SETTLE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const FULL = { left: '0', top: '0', width: '100%', height: '100%' };

  /* ---------- the effects: each is async and drives ctx (see prepare) ---------- */
  const EFFECTS = {
    // Genesis 1:3: the dark, a seam of light, then a bloom that fills the screen.
    async light(c) {
      const dark = c.fx('m-dark', { ...FULL, opacity: '0' });
      const beam = c.fx('m-beam', { left: c.cx - 1.5 + 'px', top: '0', width: '3px', height: '100%', opacity: '0' });
      const size = Math.hypot(c.W, c.H) * 2;
      const bloom = c.fx('m-bloom', { left: c.cx - size / 2 + 'px', top: c.H / 2 - size / 2 + 'px', width: size + 'px', height: size + 'px', opacity: '0' });
      await c.run(dark, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
      c.hideSnap();
      await c.run(beam, [{ opacity: 1, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1)' }], { duration: 320, easing: SETTLE });
      c.reveal();
      c.run(dark, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 250 });
      await c.run(bloom, [{ opacity: 1, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(0.5)' }], { duration: 800, easing: 'ease-in' });
      await c.fade(450);
    },

    // The waters divided: the page splits along the spine (the sea) or across the middle (the sky).
    sea: (c) => split(c, 'x'),
    sky: (c) => split(c, 'y'),

    // Genesis 7: rain, the waters rise over the page, then drain away.
    async flood(c) {
      c.run(c.snap, [{ filter: 'none' }, { filter: 'brightness(0.7) saturate(0.6)' }], { duration: 700 });
      for (let i = 0; i < 40; i++) {
        const drop = c.fx('m-drop', { left: rnd(0, 100) + '%', top: '-60px' });
        c.run(drop, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (c.H + 80) + 'px)' }], { duration: rnd(380, 520), delay: rnd(0, 300), iterations: 2, easing: 'linear' });
      }
      const water = c.fx('m-water', { left: '0', top: '0', width: '100%', height: c.H + 140 + 'px' });
      water.innerHTML = '<svg class="m-wave" viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0Z"/></svg><div class="m-water-body"></div>';
      const low = 'translateY(' + (c.H + 80) + 'px)';
      await c.run(water, [{ transform: low }, { transform: 'translateY(-70px)' }], { duration: 850, easing: 'cubic-bezier(0.5, 0, 0.4, 1)' });
      c.hideSnap();
      c.reveal();
      await c.run(water, [{ transform: 'translateY(-70px)' }, { transform: low }], { duration: 850, delay: 150, easing: 'cubic-bezier(0.6, 0, 0.8, 0.6)' });
    },

    // Genesis 19: a sulphur haze, fire raining down, then smoke rising from what is left.
    async fire(c) {
      c.run(c.snap, [{ filter: 'none' }, { filter: 'sepia(0.9) brightness(0.7)' }], { duration: 500 });
      const haze = c.fx('m-haze', { ...FULL, opacity: '0' });
      const blaze = c.fx('m-blaze', { left: '0', bottom: '0', width: '100%', height: '45%', opacity: '0' });
      c.run(haze, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
      c.run(blaze, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
      for (let i = 0; i < 46; i++) {
        const ember = c.fx('m-ember', { left: rnd(-5, 105) + '%', top: '-40px' });
        c.run(ember, [{ transform: 'rotate(14deg) translateY(0)' }, { transform: 'rotate(14deg) translateY(' + (c.H + 80) + 'px)' }], { duration: rnd(420, 640), delay: rnd(0, 380), easing: 'ease-in' });
      }
      await c.wait(700);
      c.hideSnap();
      c.reveal();
      for (let i = 0; i < 26; i++) {
        const ash = c.fx('m-ash', { left: rnd(0, 100) + '%', top: c.H + 10 + 'px', opacity: '0' });
        c.run(ash, [{ transform: 'translateY(0)', opacity: 0.85 }, { transform: 'translate(' + rnd(-60, 60) + 'px,' + -rnd(c.H * 0.4, c.H * 0.9) + 'px)', opacity: 0 }], { duration: rnd(700, 1000), delay: rnd(0, 200) });
      }
      c.run(blaze, [{ opacity: 1 }, { opacity: 0 }], { duration: 700 });
      await c.run(haze, [{ opacity: 1 }, { opacity: 0 }], { duration: 850 });
      await c.wait(150);
    },

    // Exodus 3: a small flame, then a ring of fire that burns outward and leaves the page unconsumed inside it.
    async bush(c) {
      const max = Math.hypot(c.W, c.H) / 2;
      const flame = c.fx('m-flame', { left: c.cx - 28 + 'px', top: c.H / 2 - 44 + 'px', opacity: '0' });
      const ring = c.fx('m-ring', { left: c.cx - max + 'px', top: c.H / 2 - max + 'px', width: max * 2 + 'px', height: max * 2 + 'px', transform: 'scale(0)' });
      c.snap.style.setProperty('--m-cx', c.cx + 'px');
      c.snap.style.setProperty('--m-cy', c.H / 2 + 'px');
      c.snap.classList.add('m-burnt');
      await c.run(flame, [{ opacity: 0, transform: 'scale(0.2)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 380, easing: SETTLE });
      c.reveal();
      c.run(flame, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 420 });
      const burn = { duration: 1150, easing: 'cubic-bezier(0.5, 0, 0.7, 1)' };
      c.run(c.snap, [{ '--m-r': '0px' }, { '--m-r': max + 'px' }], burn);
      await c.run(ring, [{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(1)', opacity: 1 }], burn);
    },

    // Exodus 10: the swarm sweeps across, darkening the page ahead of it, and clears behind.
    async locusts(c) {
      c.run(c.snap, [{ filter: 'none' }, { filter: 'sepia(0.7) brightness(0.55)' }], { duration: 650 });
      const dust = c.fx('m-dust', { ...FULL });
      c.run(dust, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], { duration: 700, easing: 'ease-in' });
      const swarm = [];
      for (let i = 0; i < 90; i++) {
        const bug = c.fx('m-locust', { top: rnd(0, 100) + '%', left: '-30px' });
        const drift = rnd(-18, 18);
        swarm.push(c.run(bug, [{ transform: 'translate(0,0) rotate(' + rnd(-20, 20) + 'deg)' }, { transform: 'translate(' + (c.W + 80) + 'px,' + drift + 'px) rotate(' + rnd(-20, 20) + 'deg)' }], { duration: rnd(1050, 1450), delay: rnd(0, 480), easing: 'ease-in-out' }));
      }
      await c.wait(700);
      c.hideSnap();
      c.reveal();
      c.run(dust, [{ clipPath: 'inset(0 0% 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: 750, easing: 'ease-in-out' });
      await Promise.all(swarm);
    },

    // Exodus 12: midnight, a doorway marked in red, and through it the morning.
    async door(c) {
      const night = c.fx('m-night', { ...FULL, opacity: '0' });
      for (let i = 0; i < 22; i++) {
        const star = c.fx('m-star', { left: rnd(2, 98) + '%', top: rnd(2, 98) + '%', opacity: '0' });
        c.run(star, [{ opacity: 0 }, { opacity: rnd(0.5, 1) }], { duration: 400, delay: rnd(100, 500) });
      }
      const dw = 110;
      const dh = 190;
      const door = c.fx('m-door', { left: c.cx - dw / 2 + 'px', top: c.H / 2 - dh / 2 + 'px', width: dw + 'px', height: dh + 'px', opacity: '0' });
      await c.run(night, [{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
      c.hideSnap();
      await c.run(door, [{ opacity: 1, clipPath: 'inset(100% 0 0 0)' }, { opacity: 1, clipPath: 'inset(0 0 0 0)' }], { duration: 480, easing: SETTLE });
      await c.run(door, [{ opacity: 1, background: 'rgba(255,243,209,0)' }, { opacity: 1, background: 'rgba(255,243,209,1)' }], { duration: 260 });
      c.reveal();
      const grow = Math.max(c.W / dw, c.H / dh) * 1.15;
      c.run(night, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 220 });
      await c.run(door, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(' + grow + ')', opacity: 1 }], { duration: 650, easing: 'cubic-bezier(0.6, 0, 0.8, 0.5)' });
      await c.fade(300);
    },

    // Exodus 16: bread from heaven. A golden wash and a fall of flakes that settles onto the page.
    async manna(c) {
      const wash = c.fx('m-wash', { ...FULL, opacity: '0' });
      c.run(wash, [{ opacity: 0 }, { opacity: 1 }], { duration: 650 });
      const falling = [];
      for (let i = 0; i < 64; i++) {
        const size = rnd(3, 9);
        const flake = c.fx('m-flake', { left: rnd(0, 100) + '%', top: '-20px', width: size + 'px', height: size + 'px' });
        const drift = rnd(-40, 40);
        falling.push(c.run(flake, [{ transform: 'translate(0,0)' }, { transform: 'translate(' + drift + 'px,' + (c.H + 40) + 'px)' }], { duration: rnd(950, 1500), delay: rnd(0, 520), easing: 'ease-in' }));
      }
      await c.wait(650);
      c.hideSnap();
      c.reveal();
      c.run(wash, [{ opacity: 1 }, { opacity: 0 }], { duration: 750 });
      await Promise.all(falling);
    },

    // Exodus 19-20: smoke on the mountain, lightning, the ground shaking, then the cloud lifting.
    async thunder(c) {
      const smoke = c.fx('m-smoke', { ...FULL, opacity: '0' });
      for (let i = 0; i < 5; i++) {
        const puff = c.fx('m-puff', { left: rnd(-10, 50) + '%', top: rnd(-10, 40) + '%', width: '60%', height: '70%', opacity: '0' });
        c.run(puff, [{ opacity: 0, transform: 'scale(0.3)' }, { opacity: 1, transform: 'scale(1.3)' }], { duration: 650, delay: i * 40, easing: 'ease-out' });
      }
      const flash = c.fx('m-flash', { ...FULL, opacity: '0' });
      const bolts = c.fx('m-bolts', { ...FULL, opacity: '0' });
      bolts.innerHTML = '<svg width="100%" height="100%" viewBox="0 0 ' + c.W + ' ' + c.H + '" preserveAspectRatio="none">' + bolt(c, c.cx - 140) + bolt(c, c.cx + 170) + '</svg>';
      const jolt = [{ transform: 'translate(0,0)' }, { transform: 'translate(-7px,3px)' }, { transform: 'translate(6px,-4px)' }, { transform: 'translate(-5px,-3px)' }, { transform: 'translate(4px,4px)' }, { transform: 'translate(0,0)' }];
      c.run(c.stage, jolt, { duration: 520, delay: 300 });
      await c.run(smoke, [{ opacity: 0 }, { opacity: 1 }], { duration: 650 });
      c.hideSnap();
      const strike = [{ opacity: 0 }, { opacity: 0.95, offset: 0.25 }, { opacity: 0 }];
      const flicker = [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }];
      c.run(bolts, flicker, { duration: 320 });
      await c.run(flash, strike, { duration: 260 });
      c.reveal();
      await c.wait(140);
      c.run(flash, strike, { duration: 220, delay: 0 });
      c.run(smoke, [{ opacity: 1 }, { opacity: 0 }], { duration: 750 });
      await c.run(c.stage, [{ opacity: 1 }, { opacity: 0 }], { duration: 750, delay: 100 });
    },

    // Exodus 40: the cloud fills the tabernacle: a pillar of light, a golden fog, then it lifts.
    async glory(c) {
      const fog = c.fx('m-glory', { ...FULL, opacity: '0' });
      const pillar = c.fx('m-pillar', { left: c.cx - 70 + 'px', top: '0', width: '140px', height: '100%', opacity: '0' });
      for (let i = 0; i < 3; i++) {
        const cloud = c.fx('m-cloud', { left: rnd(-20, 40) + '%', top: rnd(-10, 40) + '%', width: '70%', height: '80%', opacity: '0' });
        c.run(cloud, [{ opacity: 0, transform: 'scale(0.2)' }, { opacity: 1, transform: 'scale(1.3)' }], { duration: 750, delay: i * 70, easing: 'ease-out' });
      }
      c.run(pillar, [{ opacity: 1, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1)' }], { duration: 420, easing: SETTLE });
      await c.run(fog, [{ opacity: 0 }, { opacity: 1 }], { duration: 750 });
      c.hideSnap();
      c.reveal();
      c.run(pillar, [{ opacity: 1 }, { opacity: 0 }], { duration: 600 });
      await c.run(c.stage, [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-14%)' }], { duration: 950, easing: 'ease-in' });
    },

    // Leviticus 9:24: fire drops from the top onto the middle of the page and burns the snapshot away from the centre outward,
    // the glow shrinking to a single pillar of smoke.
    async altarfire(c) {
      const max = Math.hypot(c.W, c.H) / 2;
      const bolt = c.fx('m-firebolt', { left: c.cx - 9 + 'px', top: '0', width: '18px', height: c.H / 2 + 'px', opacity: '0', transformOrigin: 'top' });
      const glowing = c.fx('m-consume', { left: c.cx - max + 'px', top: c.H / 2 - max + 'px', width: max * 2 + 'px', height: max * 2 + 'px', opacity: '0' });
      const column = c.fx('m-smokecol', { left: c.cx - 36 + 'px', top: '0', width: '72px', height: c.H / 2 + 'px', opacity: '0', transformOrigin: 'bottom' });
      c.snap.style.setProperty('--m-cx', c.cx + 'px');
      c.snap.style.setProperty('--m-cy', c.H / 2 + 'px');
      c.snap.classList.add('m-burnt');
      await c.run(bolt, [{ opacity: 1, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1)' }], { duration: 340, easing: 'ease-in' });
      c.reveal();
      c.run(bolt, [{ opacity: 1 }, { opacity: 0 }], { duration: 220 });
      const burn = { duration: 1000, easing: 'cubic-bezier(0.4, 0, 0.6, 1)' };
      c.run(c.snap, [{ '--m-r': '0px' }, { '--m-r': max + 'px' }], burn);
      c.run(glowing, [{ opacity: 1, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1)' }], burn);
      await c.wait(900);
      c.run(glowing, [{ opacity: 1 }, { opacity: 0 }], { duration: 520 });
      await c.run(column, [{ opacity: 0, transform: 'scaleY(0.2)' }, { opacity: 0.85, offset: 0.35 }, { opacity: 0, transform: 'scaleY(1.1) translateY(-12%)' }], { duration: 950 });
    },

    // Numbers 9 and 10: the cloud lifts from the tent and the camp moves on: the snapshot slides off to the left in a haze of dust as the cloud rises.
    async cloudlift(c) {
      const clouds = [];
      for (let i = 0; i < 4; i++) {
        const cloud = c.fx('m-cloud', { left: 15 + i * 14 + '%', top: rnd(6, 26) + '%', width: '48%', height: '46%', opacity: '0' });
        clouds.push(cloud);
        c.run(cloud, [{ opacity: 0, transform: 'scale(0.3)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 600, delay: i * 80, easing: 'ease-out' });
      }
      const glow = c.fx('m-fireglow', { ...FULL, opacity: '0' });
      await c.run(glow, [{ opacity: 0 }, { opacity: 1 }], { duration: 650 });
      c.reveal();
      for (const cloud of clouds) c.run(cloud, [{ opacity: 1, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(-60%) scale(1.3)' }], { duration: 1100, delay: rnd(0, 250), easing: 'ease-in' });
      c.run(glow, [{ opacity: 1 }, { opacity: 0 }], { duration: 900 });
      for (let i = 0; i < 22; i++) {
        const puff = c.fx('m-dustpuff', { left: rnd(40, 100) + '%', top: c.H * rnd(0.72, 0.95) + 'px', opacity: '0' });
        c.run(puff, [{ opacity: 0.8, transform: 'translate(0,0)' }, { opacity: 0, transform: 'translate(' + -rnd(180, 420) + 'px,' + -rnd(0, 30) + 'px) scale(2)' }], { duration: rnd(700, 1000), delay: rnd(200, 600) });
      }
      await c.run(c.snap, [{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(-30%)', opacity: 0 }], { duration: 1100, delay: 350, easing: 'ease-in' });
    },

    // Numbers 11: flame runs along the bottom and left edges of the page, then a wind sweeps a flock of quail across it.
    async taberah(c) {
      const rim = c.fx('m-rimfire', { left: '0', bottom: '0', width: '100%', height: '80px', opacity: '0' });
      const side = c.fx('m-rimfire m-rimfire-v', { left: '0', top: '0', width: '70px', height: '100%', opacity: '0' });
      c.run(c.snap, [{ filter: 'none' }, { filter: 'sepia(0.5) brightness(0.8)' }], { duration: 500 });
      c.run(rim, [{ opacity: 1, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0% 0 0)' }], { duration: 750, easing: 'ease-in' });
      await c.run(side, [{ opacity: 1, clipPath: 'inset(100% 0 0 0)' }, { opacity: 1, clipPath: 'inset(0 0 0 0)' }], { duration: 650 });
      const flock = [];
      for (let i = 0; i < 30; i++) {
        const quail = c.fx('m-quail', { top: rnd(8, 82) + '%', left: '-40px' });
        flock.push(c.run(quail, [{ transform: 'translate(0,0)' }, { transform: 'translate(' + (c.W + 100) + 'px,' + rnd(-30, 30) + 'px)' }], { duration: rnd(1100, 1500), delay: rnd(0, 500), easing: 'ease-in-out' }));
      }
      await c.wait(700);
      c.hideSnap();
      c.reveal();
      c.run(rim, [{ opacity: 1 }, { opacity: 0 }], { duration: 600 });
      c.run(side, [{ opacity: 1 }, { opacity: 0 }], { duration: 600 });
      await Promise.all(flock);
    },

    // Numbers 12:10: the colour drains out of the page until it is white as snow, then comes back.
    async whitening(c) {
      c.run(c.snap, [{ filter: 'none' }, { filter: 'grayscale(1) brightness(1.4)' }], { duration: 700 });
      const snow = c.fx('m-snow', { ...FULL, opacity: '0' });
      await c.run(snow, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 300 });
      c.hideSnap();
      c.reveal();
      await c.run(snow, [{ opacity: 1 }, { opacity: 0 }], { duration: 1000, delay: 250 });
    },

    // Numbers 16 and 17: a jagged crack tears down the middle of the page, light and dust come up out of it, the halves drop away,
    // and then a bare rod puts out blossoms.
    async chasm(c) {
      const left = c.panel();
      const right = c.panel();
      const pts = [];
      for (let i = 0; i <= 8; i++) pts.push(Math.round(c.cx + (i % 2 ? 1 : -1) * rnd(6, 16)) + 'px ' + Math.round((c.H / 8) * i) + 'px');
      const edge = pts.join(',');
      left.style.clipPath = 'polygon(0 0,' + edge + ',0 100%)';
      right.style.clipPath = 'polygon(100% 0,' + edge + ',100% 100%)';
      const light = c.under('m-chasmlight', { left: c.cx - 70 + 'px', top: '0', width: '140px', height: '100%', opacity: '0' });
      const shake = [{ transform: 'translate(0,0)' }, { transform: 'translate(-5px,2px)' }, { transform: 'translate(5px,-2px)' }, { transform: 'translate(-3px,-2px)' }, { transform: 'translate(0,0)' }];
      await c.run(c.stage, shake, { duration: 420 });
      c.reveal();
      c.run(light, [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: 1500 });
      for (let i = 0; i < 34; i++) {
        const puff = c.fx('m-dustpuff', { left: c.cx + rnd(-50, 50) + 'px', top: c.H * rnd(0.5, 1) + 'px', opacity: '0' });
        c.run(puff, [{ opacity: 0.85, transform: 'translate(0,0) scale(0.6)' }, { opacity: 0, transform: 'translate(' + rnd(-90, 90) + 'px,' + -rnd(c.H * 0.25, c.H * 0.7) + 'px) scale(2.2)' }], { duration: rnd(800, 1300), delay: rnd(0, 350) });
      }
      await Promise.all([
        c.run(left, [{ transform: 'none' }, { transform: 'translate(' + -(c.cx + 60) + 'px,' + c.H * 0.25 + 'px) rotate(-7deg)' }], { duration: 1100, easing: SWING }),
        c.run(right, [{ transform: 'none' }, { transform: 'translate(' + (c.W - c.cx + 60) + 'px,' + c.H * 0.25 + 'px) rotate(7deg)' }], { duration: 1100, easing: SWING })
      ]);
      const rod = c.fx('m-rod', { left: c.cx - 3 + 'px', top: c.H * 0.3 + 'px', width: '6px', height: c.H * 0.5 + 'px', transformOrigin: 'bottom' });
      await c.run(rod, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 450, easing: SETTLE });
      const buds = [];
      for (let i = 0; i < 9; i++) {
        const bud = c.fx('m-blossom', { left: c.cx + (i % 2 ? 1 : -1) * rnd(6, 26) - 7 + 'px', top: c.H * (0.3 + 0.05 * i) + 'px' });
        buds.push(c.run(bud, [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, delay: i * 70, easing: SETTLE }));
      }
      await Promise.all(buds);
      await c.wait(350);
      await c.fade(450);
    },

    // Numbers 20:11: a strike, a shudder, and water bursts out of one point and spreads across the page, then drains away downward.
    async rockwater(c) {
      const hit = c.fx('m-strike', { left: c.cx - 60 + 'px', top: c.H / 2 - 60 + 'px', width: '120px', height: '120px', opacity: '0' });
      await c.run(c.stage, [{ transform: 'translate(0,0)' }, { transform: 'translate(-6px,2px)' }, { transform: 'translate(5px,-3px)' }, { transform: 'translate(0,0)' }], { duration: 300 });
      c.run(hit, [{ opacity: 1, transform: 'scale(0.2)' }, { opacity: 0, transform: 'scale(1.8)' }], { duration: 440 });
      for (let i = 0; i < 16; i++) {
        const jet = c.fx('m-jet', { left: c.cx - 2 + 'px', top: c.H / 2 + 'px', height: rnd(90, 190) + 'px', opacity: '0', transformOrigin: 'top', rotate: (i * 22.5 + rnd(-6, 6)) + 'deg' });
        c.run(jet, [{ opacity: 1, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1)' }, { opacity: 0, transform: 'scaleY(1.4)' }], { duration: 650, delay: rnd(0, 120), easing: 'ease-out' });
      }
      const size = Math.hypot(c.W, c.H) * 2;
      const spill = c.fx('m-spill', { left: c.cx - size / 2 + 'px', top: c.H / 2 - size / 2 + 'px', width: size + 'px', height: size + 'px' });
      await c.run(spill, [{ transform: 'scale(0)' }, { transform: 'scale(0.5)' }], { duration: 750, delay: 150, easing: 'ease-in' });
      c.hideSnap();
      c.reveal();
      await c.run(spill, [{ transform: 'translateY(0) scale(0.5)', opacity: 1 }, { transform: 'translateY(' + c.H * 1.3 + 'px) scale(0.5)', opacity: 1 }], { duration: 900, delay: 100, easing: 'cubic-bezier(0.6, 0, 0.8, 0.6)' });
    },

    // Numbers 21:8-9: a pole rises through the dimmed page and a bronze serpent winds itself up it in gold light.
    async serpent(c) {
      c.run(c.snap, [{ filter: 'none' }, { filter: 'brightness(0.55)' }], { duration: 600 });
      const pole = c.fx('m-pole', { left: c.cx - 4 + 'px', top: c.H * 0.1 + 'px', width: '8px', height: c.H * 0.9 + 'px', opacity: '0' });
      const coil = c.fx('m-coil', { left: c.cx - 50 + 'px', top: c.H * 0.1 + 'px', width: '100px', height: '190px', opacity: '0' });
      coil.innerHTML = '<svg viewBox="0 0 100 190" width="100%" height="100%"><path class="m-coilpath" pathLength="1" d="M50 22 C16 42 16 64 50 78 S86 112 50 130 S16 158 50 180"/><ellipse class="m-coilhead" cx="54" cy="14" rx="12" ry="7"/></svg>';
      await c.run(pole, [{ opacity: 1, clipPath: 'inset(100% 0 0 0)' }, { opacity: 1, clipPath: 'inset(0 0 0 0)' }], { duration: 600, easing: SETTLE });
      c.run(coil, [{ opacity: 1 }, { opacity: 1 }], { duration: 10 });
      await c.run(coil.querySelector('.m-coilpath'), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 700, easing: 'ease-in-out' });
      await c.run(coil, [{ filter: 'drop-shadow(0 0 0 #ffd36a)' }, { filter: 'drop-shadow(0 0 22px #ffd36a)' }, { filter: 'drop-shadow(0 0 10px #ffd36a)' }], { duration: 420 });
      c.hideSnap();
      c.reveal();
      c.run(pole, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 200 });
      await c.run(coil, [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-8%)' }], { duration: 700, delay: 200 });
    },

    // Numbers 22:31: a blade of light bars the way down the middle of the page, and the page parts around it.
    async blade(c) {
      const left = c.panel();
      const right = c.panel();
      left.style.clipPath = 'inset(0 ' + (c.W - c.cx) + 'px 0 0)';
      right.style.clipPath = 'inset(0 0 0 ' + c.cx + 'px)';
      const sword = c.fx('m-blade', { left: c.cx - 6 + 'px', top: '0', width: '12px', height: '100%', opacity: '0', transformOrigin: 'top' });
      const flare = c.fx('m-bladeflare', { left: c.cx - 160 + 'px', top: c.H / 2 - 3 + 'px', width: '320px', height: '6px', opacity: '0' });
      await c.run(sword, [{ opacity: 1, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1)' }], { duration: 380, easing: SETTLE });
      c.run(flare, [{ opacity: 1, transform: 'scaleX(0.1)' }, { opacity: 0.9, transform: 'scaleX(1)' }], { duration: 300 });
      await Promise.all([
        c.run(left, [{ transform: 'none' }, { transform: 'translateX(-46px)' }], { duration: 380, easing: SETTLE }),
        c.run(right, [{ transform: 'none' }, { transform: 'translateX(46px)' }], { duration: 380, easing: SETTLE })
      ]);
      c.reveal();
      c.run(sword, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 250 });
      c.run(flare, [{ opacity: 0.9 }, { opacity: 0 }], { duration: 600, delay: 250 });
      await Promise.all([
        c.run(left, [{ transform: 'translateX(-46px)' }, { transform: 'translateX(' + -(c.cx + 60) + 'px)' }], { duration: 950, delay: 300, easing: SWING }),
        c.run(right, [{ transform: 'translateX(46px)' }, { transform: 'translateX(' + (c.W - c.cx + 60) + 'px)' }], { duration: 950, delay: 300, easing: SWING })
      ]);
    },

    // Deuteronomy 34:1-6: dusk falls over the page, a shaft of light rises from its foot and dust drifts up through it, then the card appears in the light.
    // Nothing is drawn but light and dust.
    async ascent(c) {
      const dusk = c.fx('m-dusk', { ...FULL, opacity: '0' });
      const shaft = c.fx('m-shaft', { left: c.cx - 60 + 'px', top: '0', width: '120px', height: '100%', opacity: '0', transformOrigin: 'bottom' });
      await c.run(dusk, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
      c.hideSnap();
      c.run(shaft, [{ opacity: 1, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1)' }], { duration: 700, easing: SETTLE });
      const motes = [];
      for (let i = 0; i < 36; i++) {
        const mote = c.fx('m-dust', { left: rnd(c.cx - 70, c.cx + 70) + 'px', top: rnd(c.H * 0.5, c.H) + 'px' });
        const rise = -rnd(c.H * 0.3, c.H * 0.7);
        motes.push(c.run(mote, [{ opacity: 0, transform: 'translateY(0)' }, { opacity: 0.9, transform: 'translateY(' + rise * 0.5 + 'px)', offset: 0.4 }, { opacity: 0, transform: 'translateY(' + rise + 'px)' }], { duration: rnd(1200, 1800), delay: rnd(0, 500) }));
      }
      await c.wait(600);
      c.reveal();
      c.run(dusk, [{ opacity: 1 }, { opacity: 0 }], { duration: 900 });
      c.run(shaft, [{ opacity: 1 }, { opacity: 0 }], { duration: 1000, delay: 200 });
      await Promise.all(motes);
    }
  };

  /** A jagged lightning bolt as an SVG polyline, falling from the top of the window toward x. */
  function bolt(c, x) {
    const pts = [];
    let px = x;
    for (let y = 0; y <= c.H * 0.85; y += c.H / 9) { px += rnd(-60, 60); pts.push(Math.round(px) + ',' + Math.round(y)); }
    const line = pts.join(' ');
    return '<polyline points="' + line + '" fill="none" stroke="#9cc8ff" stroke-width="9" opacity="0.5"/><polyline points="' + line + '" fill="none" stroke="#fff" stroke-width="3"/>';
  }

  /** The timeline snapshot tears in two along an axis; walls of water stand at the tear and the page shows through. */
  async function split(c, axis) {
    const x = axis === 'x';
    const first = c.panel();
    const second = c.panel();
    first.style.clipPath = x ? 'inset(0 ' + (c.W - c.cx) + 'px 0 0)' : 'inset(0 0 ' + c.H / 2 + 'px 0)';
    second.style.clipPath = x ? 'inset(0 0 0 ' + c.cx + 'px)' : 'inset(' + c.H / 2 + 'px 0 0 0)';
    const edge = x ? c.cx : c.H / 2;
    const span = 34; // px: thickness of a wall of water
    const wall = (panel, after) => {
      const w = document.createElement('div');
      w.className = 'm-wall m-wall-' + axis + (after ? ' is-after' : '');
      const at = (after ? edge : edge - span) + 'px';
      Object.assign(w.style, x ? { left: at, top: '0', width: span + 'px', height: '100%' } : { top: at, left: '0', height: span + 'px', width: '100%' });
      w.style.transformOrigin = x ? (after ? 'left' : 'right') + ' center' : 'center ' + (after ? 'top' : 'bottom');
      panel.appendChild(w);
      return w;
    };
    const walls = [wall(first, false), wall(second, true)];
    const scale = x ? 'scaleX' : 'scaleY';
    const slide = x ? 'translateX' : 'translateY';
    const under = c.under('m-seabed m-seabed-' + axis, { ...FULL, opacity: '0' });
    walls.forEach((w) => c.run(w, [{ transform: scale + '(0)' }, { transform: scale + '(1)' }], { duration: 320, easing: SETTLE }));
    const tremor = (d) => [{ transform: 'none' }, { transform: slide + '(' + d + 'px)' }, { transform: 'none' }, { transform: slide + '(' + -d + 'px)' }, { transform: 'none' }];
    await Promise.all([c.run(first, tremor(-3), { duration: 300 }), c.run(second, tremor(3), { duration: 300 })]);
    c.reveal();
    const gone = x ? [c.cx + 60, c.W - c.cx + 60] : [c.H / 2 + 60, c.H / 2 + 60];
    c.run(under, [{ opacity: 0 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }], { duration: 1300 });
    await Promise.all([
      c.run(first, [{ transform: 'none' }, { transform: slide + '(' + -gone[0] + 'px)' }], { duration: 1050, easing: SWING }),
      c.run(second, [{ transform: 'none' }, { transform: slide + '(' + gone[1] + 'px)' }], { duration: 1050, easing: SWING })
    ]);
  }

  // Later books keep their effects in js/miracles-<book>.js. In the browser those files run first and leave them on
  // window.BT.moreMiracles; in Node they are read here.
  if (typeof module !== 'undefined') {
    require('node:fs').readdirSync(__dirname).filter((f) => /^miracles-.*\.js$/.test(f)).forEach((f) => Object.assign(EFFECTS, require('./' + f).effects));
  } else {
    Object.assign(EFFECTS, (window.BT || {}).moreMiracles);
  }

  /* ---------- plumbing (browser only) ---------- */
  let live = null; // the effect that is playing, if any
  let sheets = null;

  // The snapshot lives in a shadow root so the page's `body.is-open` rules (which restyle the real line into the rail) do not touch it.
  // Inside the shadow root there is no <body>, so the page's `body…` selectors are pointed at the snapshot's host instead:
  // the overview rules (`body:not(.is-open)`) always apply to it, the open-state rules (`body.is-open`) never do.
  const retarget = (css) => css
    .replace(/body\.is-open/g, ':host(.m-never)')
    .replace(/body:not\(\.is-open\)/g, ':host')
    .replace(/body\[([^\]]+)\]/g, ':host([$1])');

  function adoptedSheets() {
    if (sheets) return sheets;
    sheets = [];
    for (const sheet of document.styleSheets) {
      try {
        const copy = new CSSStyleSheet();
        copy.replaceSync(retarget(Array.from(sheet.cssRules, (r) => r.cssText).join('\n')));
        sheets.push(copy);
      } catch (e) {
        // A cross-origin stylesheet (the web font) cannot be read; the snapshot inherits the font from the page anyway.
      }
    }
    return sheets;
  }

  function layer(parent, cls, css) {
    const d = document.createElement('div');
    d.className = cls;
    if (css) Object.assign(d.style, css);
    parent.appendChild(d);
    return d;
  }

  /** Finish and remove whatever is playing. Safe to call at any time. */
  function cancel() {
    if (!live) return;
    const l = live;
    live = null;
    document.removeEventListener('pointerdown', l.skip, true);
    document.removeEventListener('keydown', l.skip, true);
    l.anims.forEach((a) => a.cancel());
    l.root.remove();
    document.body.removeAttribute('data-miracle');
  }

  /**
   * Call BEFORE the page swaps to the open state: snapshots the overview line and covers the page with it. Returns null when the
   * moment has no miracle (or nothing can be shown), otherwise { kind, start(onReveal) }; call start once the page has swapped.
   * onReveal runs at the moment the effect lets the card show through.
   */
  function prepare(id, line) {
    const kind = kindFor(id);
    if (!kind || !line || !document.body.animate || !window.CSSStyleSheet || !('adoptedStyleSheets' in Document.prototype)) return null;
    cancel();
    const rect = line.getBoundingClientRect();
    const template = line.cloneNode(true);
    const anchor = '.callout[data-moment="' + String(id).replace(/["\\]/g, '') + '"]';
    const original = line.querySelector(anchor);
    const anchorTop = original ? original.getBoundingClientRect().top : 0;
    const root = layer(document.body, 'miracle');
    root.setAttribute('aria-hidden', 'true');
    const stage = layer(root, 'm-stage');
    const under = layer(stage, 'm-under');
    const snap = layer(stage, 'm-snap');
    const fxLayer = layer(stage, 'm-fx');
    const state = { root, anims: [], skip: () => cancel(), revealed: false, onReveal: null };

    const makePanel = () => {
      const outer = layer(snap, 'm-panel');
      const host = layer(outer, 'm-host');
      host.setAttribute('inert', '');
      if (document.body.dataset.dating) host.dataset.dating = document.body.dataset.dating; // for the retargeted body[data-dating] rules
      const shadow = host.attachShadow({ mode: 'open' });
      shadow.adoptedStyleSheets = adoptedSheets();
      const copy = template.cloneNode(true);
      copy.style.cssText = 'position:absolute;margin:0;left:' + rect.left + 'px;top:' + rect.top + 'px;width:' + rect.width + 'px;';
      shadow.appendChild(copy);
      // Text metrics differ by a pixel here and there inside the shadow root; pin the clicked flag to where it really was.
      const mine = anchor && copy.querySelector(anchor);
      if (mine) copy.style.top = rect.top + (anchorTop - mine.getBoundingClientRect().top) + 'px';
      return outer;
    };
    const run = (node, frames, opts) => {
      const a = node.animate(frames, { fill: 'both', easing: 'ease', ...opts });
      state.anims.push(a);
      return a.finished;
    };
    const ctx = {
      stage, snap, W: window.innerWidth, H: window.innerHeight, cx: rect.left + rect.width / 2,
      panel: makePanel,
      fx: (cls, css) => layer(fxLayer, cls, css),
      under: (cls, css) => layer(under, cls, css),
      run,
      wait: (ms) => run(root, [{ opacity: 1 }, { opacity: 1 }], { duration: ms }),
      fade: (ms) => run(root, [{ opacity: 1 }, { opacity: 0 }], { duration: ms }),
      hideSnap: () => run(snap, [{ opacity: 1 }, { opacity: 0 }], { duration: 1 }),
      reveal: () => { if (!state.revealed) { state.revealed = true; if (state.onReveal) state.onReveal(); } }
    };

    const whole = TEARS.includes(kind) ? null : makePanel(); // the split effects tear their own two halves
    live = state;
    document.body.setAttribute('data-miracle', kind);
    return {
      kind,
      whole,
      start(onReveal) {
        state.onReveal = onReveal;
        document.addEventListener('pointerdown', state.skip, true);
        document.addEventListener('keydown', state.skip, true);
        requestAnimationFrame(() => {
          if (live !== state) return;
          EFFECTS[kind](ctx).then(
            () => { if (live === state) { ctx.reveal(); cancel(); } },
            (e) => {
              if (live === state) cancel();
              if (e && e.name !== 'AbortError') setTimeout(() => { throw e; }); // surface a real failure; a skipped effect is not one
            }
          );
        });
      }
    };
  }

  if (typeof module !== 'undefined') module.exports = { kindFor, MIRACLE_KINDS: KIND, EFFECT_NAMES: Object.keys(EFFECTS) };
  else window.BT = Object.assign(window.BT || {}, { miracles: { kindFor, prepare, cancel } });
})();
