// The firing range on the page: one of them, and it moves to the screen that is open. Left your gun, right the same gun at level 1, the same enemies on both.
(function (root) {
  const { $, esc, seg, n1 } = root.UI,
    P = root.PARTS,
    { World, SCENES } = root.RANGE,
    { View } = root.VIEW,
    TRICK = root.TRICKS,
    STEP = 1 / 120;
  const WORDS = {
      shotgun: ['BLAM!', 'KA-BLAM!'],
      smg: ['BRAT!', 'RAT-TAT!'],
      rifle: ['KRAK!'],
      semi: ['KLAK!', 'KRAK!'],
      assault: ['TAK-TAK!', 'TATATA!'],
      pistol: ['POW!', 'TAK!'],
      revolver: ['BANG!'],
      break: ['BAM!', 'THOOM!'],
      firecracker: ['PHOOMP!'],
      'hang-fire': ['FSHH!'],
      'planted-barrel': ['BLA-BLAM!'],
      kicker: ['BA-DOOM!'],
      grapnel: ['THWANG!'],
      mole: ['THUP!'],
      'spider-wire': ['TWANG!'],
      'long-fuse': ['TIK!'],
      snake: ['SSSST!'],
      swarm: ['VWIP!'],
      'left-and-right': ['BA-BANG!'],
      'slug-gun': ['DOOM!'],
      'four-barrel': ['KRA-BLAM!'],
      'drum-automatic': ['BADUM!', 'BADAM!'],
      'long-drum': ['DRRRT!'],
      'burst-smg': ['TRA-TAT!'],
      'twin-smg': ['BRA-KAK!'],
      'piercing-rifle': ['KRA-ZING!'],
      'two-round-rifle': ['KRAK!', 'KRAK-KRAK!'],
      'charged-rifle': ['VRRM-KRAK!'],
      soviets: ['KZZT!'],
      allies: ['KRISH!'],
      empire: ['FSSST!'],
      energy: ['VMMM!'],
    },
    wordsOf = (g) => [
      ...((P.pick(g, 'variant')[0] || {}).word || WORDS[(P.pick(g, 'variant')[0] || {}).id] || WORDS[g.family]),
      ...(g.side === 'none' ? [] : g.side === 'empire' && g.family === 'smg' ? WORDS.energy : WORDS[g.side]),
    ];
  const set = { scene: 'open', mode: 'stand', speed: 1, split: true, who: 'auto', words: true, numbers: true, aim: false };
  let gun = null,
    base = null,
    seed = 7,
    A = null,
    B = null,
    last = 0,
    acc = 0,
    paused = false,
    still = matchMedia('(prefers-reduced-motion: reduce)').matches,
    onKill = null,
    onTick = null,
    solo = false; // one screen, on Roll and in a match
  const input = { keys: new Set(), down: false, hold: false, reload: 0 };
  const el = document.createElement('div');
  el.className = 'range';
  const I = root.ART.icon;
  el.innerHTML = `<div class="rbar">
      <div class="seg" id="v-scene"></div><div class="seg" id="v-mode"></div><div class="seg small" id="v-speed"></div>
      <div class="acts"><button type="button" class="ib" id="v-play"></button><button type="button" class="ib" id="v-full"></button></div>
      <details class="more"><summary class="ib">${I('more')}More</summary><div class="morebox">
        <div class="field"><span>Who shoots</span><div class="seg" id="v-who"></div></div>
        <label class="tick" for="v-split"><input type="checkbox" id="v-split" />Level 1 next to it</label>
        <label class="tick" for="v-words"><input type="checkbox" id="v-words" />Comic words</label>
        <label class="tick" for="v-numbers"><input type="checkbox" id="v-numbers" />Damage numbers</label>
        <label class="tick" for="v-aim"><input type="checkbox" id="v-aim" />Aim line</label>
        <button type="button" id="v-reset">Start again</button>
      </div></details>
    </div>
    <div class="screens"><figure id="v-a"><canvas aria-label="Your gun on the firing range"></canvas><figcaption></figcaption></figure
    ><figure id="v-b"><canvas aria-label="The same gun at level 1"></canvas><figcaption></figcaption></figure>
    <p class="keys" id="v-say"><kbd>Mouse</kbd> aim and fire <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> walk <kbd>Shift</kbd> hold steady <kbd>R</kbd> reload</p>
    <div class="over" id="v-over" hidden></div></div>`;
  const q = (s) => el.querySelector(s),
    ca = q('#v-a canvas'),
    cb = q('#v-b canvas'),
    va = new View(ca),
    vb = new View(cb);
  const two = () => set.split && !solo && !!gun && (gun.ids.length > 0 || gun.side !== 'none'); // the plain gun has nothing to stand next to
  // a card that is about a car, a shield or a bullet of theirs brings them along: show 'car', or 'car:alley'
  let shows = '',
    was = null; // what stood there before the card, until somebody picks a street himself
  function bring() {
    const want =
      gun.ids
        .map((i) => P.get(i).show)
        .filter(Boolean)
        .pop() || '';
    if (want === shows) return false;
    const before = shows ? was : { mode: set.mode, scene: set.scene };
    shows = want;
    if (want) {
      const [mode, scene] = want.split(':');
      was = before;
      Object.assign(set, { mode, scene: scene || set.scene });
    } else if (before) Object.assign(set, before);
    controls();
    return true;
  }
  const save = () => root.APP && root.APP.keep(),
    keyOf = (g) => [g.family, g.side, ...g.ids].join();

  const sideFor = (g) => (g.side === 'allies' ? 'soviets' : 'allies');
  function dress(v, g) {
    Object.assign(v.o, {
      side: g.side,
      level: P.level(g.ids),
      ids: g.ids,
      family: g.family,
      words: wordsOf(g),
      wordsOn: set.words,
      numbers: set.numbers,
      aim: set.aim,
      energy: g.side === 'empire' && g.family === 'smg',
    });
  }
  function world(g) {
    const w = new World(P.build(g), { scene: set.scene, mode: set.mode, seed });
    w.foeSide = sideFor(g);
    return w;
  }
  // level 1 of the same gun; a plain Tier 2 gun is compared with the plain Tier 1 gun
  const plainOf = (g) => (g.ids.length ? { family: g.family, side: g.side, ids: [] } : { family: g.family, side: 'none', ids: [] });
  function start() {
    if (!gun) return;
    base = plainOf(gun);
    el.classList.toggle('one', !two());
    A = world(gun);
    B = world(base);
    A.onKill = () => onKill && onKill(A);
    dress(va, gun);
    dress(vb, base);
    last = 0;
    if (still) for (let i = 0; i < 40; i++) both(1 / 60);
    captions();
    draw();
  }
  // a new gun in the same fight: the enemies stay, so a level up feels like a level up
  function swap(g) {
    gun = g;
    if (!A) return start();
    A.setGun(P.build(g));
    A.foeSide = sideFor(g);
    dress(va, g);
    captions();
  }
  function both(dt) {
    let o = {};
    if (set.who === 'you') {
      const k = input.keys,
        mx = (k.has('d') || k.has('arrowright') ? 1 : 0) - (k.has('a') || k.has('arrowleft') ? 1 : 0),
        my = (k.has('w') || k.has('arrowup') ? 1 : 0) - (k.has('s') || k.has('arrowdown') ? 1 : 0);
      o = { move: [mx, my], fire: input.down, hold: input.hold, reload: input.reload > 0 };
      input.reload = Math.max(0, input.reload - dt);
    }
    for (const [w, v] of two()
      ? [
          [A, va],
          [B, vb],
        ]
      : [[A, va]]) {
      if (set.who === 'you') {
        // the pointer means the same spot on both screens
        const p = input.at ? v.back(input.at[0], input.at[1]) : null;
        o.aim = p ? Math.atan2(p[1] - w.me.y, p[0] - w.me.x) : w.me.aim;
        o.point = p || w.point;
      } else o.hold = TRICK.hold(w);
      w.step(dt, { ...o });
      for (const e of w.fx)
        if (e.kind === 'shot' && !e.said) {
          e.said = true;
          v.say(w, e);
        }
    }
  }
  function draw() {
    if (!A || !el.isConnected) return;
    for (const [c, v, w] of two()
      ? [
          [ca, va, A],
          [cb, vb, B],
        ]
      : [[ca, va, A]]) {
      const r = c.getBoundingClientRect();
      if (r.width < 10) continue;
      v.o.crop = r.width / r.height < 1.3 ? 0.5 : 1;
      v.size(r.width, r.height);
      v.draw(w);
    }
  }
  let capT = 0;
  function captions() {
    const one = (f, g, w) => {
      const s = w.sum,
        m = Math.max(1, w.t) / 60;
      f.querySelector('figcaption').innerHTML =
        `<b>${esc(P.name(g))}</b><span>level ${P.level(g.ids)}</span><span class="num" title="Taken down a minute">${root.ART.icon('aim')}${w.t > 4 ? n1(s.kills / m) + ' a minute' : s.kills + ' down'}</span>`;
    };
    one(q('#v-a'), gun, A);
    one(q('#v-b'), base, B);
    q('#v-say').hidden = set.who !== 'you' || solo;
  }
  function frame(t) {
    requestAnimationFrame(frame);
    if (!A || !el.isConnected || document.hidden) {
      last = 0;
      return;
    }
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
    last = t;
    if (!paused && !still && set.speed) {
      acc += dt * set.speed;
      let n = 0;
      while (acc >= STEP && n++ < 8) {
        both(STEP);
        acc -= STEP;
      }
      if (acc > STEP) acc = 0;
      if (onTick) onTick(A, dt * set.speed);
    }
    if (dt || t - capT > 500) draw();
    if (t - capT > 250) {
      capT = t;
      captions();
    }
  }
  function controls() {
    seg(
      q('#v-scene'),
      Object.entries(SCENES).map(([k, s]) => [k, { open: 'Street', door: 'Doorway', alley: 'Alley' }[k] || s.name, '', { open: 'street' }[k] || k]),
      set.scene,
      (v) => ((set.scene = v), (was = null), start(), save()),
      'Where',
    );
    seg(
      q('#v-mode'),
      [
        ['stand', 'Stand', '', 'stand'],
        ['run', 'Run', '', 'run'],
        ['come', 'Rush you', '', 'come'],
        ['fight', 'Shoot back', '', 'fight'],
        ['shield', 'Shields', '', 'shield'],
        ['car', 'Car', '', 'car'],
      ],
      set.mode,
      (v) => ((set.mode = v), (was = null), start(), save()),
      'What the enemies do',
    );
    seg(
      q('#v-speed'),
      [
        [1, '1×'],
        [0.5, '½'],
        [0.125, '⅛'],
      ],
      set.speed,
      (v) => (set.speed = +v),
      'Speed',
    );
    seg(
      q('#v-who'),
      [
        ['auto', 'By itself'],
        ['you', 'You'],
      ],
      set.who,
      (v) => ((set.who = v), el.classList.toggle('you', v === 'you'), captions()),
      'Who shoots',
    );
    el.classList.toggle('you', set.who === 'you');
    for (const [id, k] of [
      ['v-split', 'split'],
      ['v-words', 'words'],
      ['v-numbers', 'numbers'],
      ['v-aim', 'aim'],
    ]) {
      const c = q('#' + id);
      c.checked = set[k];
      c.onchange = () => {
        set[k] = c.checked;
        el.classList.toggle('one', !two());
        dress(va, gun);
        dress(vb, base);
        if (k === 'split') start();
        draw();
        save();
      };
    }
    el.classList.toggle('one', !two());
    play();
  }
  const play = () => (q('#v-play').innerHTML = still ? I('play') + 'Play' : I('pause') + 'Pause'),
    wide = (on) => (q('#v-full').innerHTML = I('full') + (on ? 'Back' : 'Full screen'));
  q('#v-play').onclick = () => {
    still = !still;
    last = 0;
    play();
  };
  q('#v-reset').onclick = () => {
    seed = (seed * 31 + 7) % 99991;
    start();
  };
  // full screen, or the whole page where the browser says no
  const full = () => document.fullscreenElement === el || el.classList.contains('full');
  q('#v-full').onclick = async () => {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (el.classList.contains('full')) {
      el.classList.remove('full');
      wide(false);
      return;
    }
    try {
      await el.requestFullscreen();
    } catch {
      el.classList.add('full');
      wide(true);
    }
  };
  document.addEventListener('fullscreenchange', () => {
    wide(full());
    draw();
  });
  for (const c of [ca, cb]) {
    const at = (e) => {
      const r = c.getBoundingClientRect();
      input.at = [e.clientX - r.left, e.clientY - r.top];
    };
    c.addEventListener('pointermove', at);
    c.addEventListener('pointerdown', (e) => {
      at(e);
      if (set.who !== 'you') return;
      input.down = true;
      try {
        c.setPointerCapture(e.pointerId);
      } catch {}
      e.preventDefault();
    });
    c.addEventListener('pointerup', () => (input.down = false));
    c.addEventListener('pointercancel', () => (input.down = false));
  }
  const typing = (e) => /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'checkbox';
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.classList.contains('full')) q('#v-full').click();
    if (set.who !== 'you' || typing(e) || !el.isConnected || e.ctrlKey || e.metaKey) return;
    const k = e.key.toLowerCase();
    if (k === 'shift') input.hold = true;
    if (k === 'r' && !e.repeat) input.reload = 0.12;
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      input.keys.add(k);
      if (k.startsWith('arrow')) e.preventDefault();
    }
  });
  addEventListener('keyup', (e) => {
    input.keys.delete(e.key.toLowerCase());
    if (e.key === 'Shift') input.hold = false;
  });
  addEventListener('blur', () => (input.keys.clear(), (input.down = false)));
  new ResizeObserver(() => draw()).observe(el);
  requestAnimationFrame(frame);
  root.STAGE = {
    el,
    set,
    into(slot, o = {}) {
      const was = solo;
      solo = !!o.solo;
      if (was !== solo && gun) start();
      el.classList.toggle('quiet', !!o.quiet);
      if (el.parentNode !== slot) slot.append(el);
      onKill = o.onKill || null;
      onTick = o.onTick || null;
      paused = false;
      wide(full());
      controls();
    },
    show(g, fresh = true) {
      const same = gun && keyOf(gun) === keyOf(g) && base && (!fresh || keyOf(base) === keyOf(plainOf(g)));
      gun = g;
      const other = bring();
      if (fresh || !A || other) {
        if (!same || !A || other) start();
      } else swap(g);
    },
    restart: start,
    dress,
    pause: (v) => (paused = v),
    over(html) {
      const o = q('#v-over');
      o.innerHTML = html || '';
      o.hidden = !html;
      return o;
    },
    get world() {
      return A;
    },
    step: both,
    draw,
  };
})(self);
