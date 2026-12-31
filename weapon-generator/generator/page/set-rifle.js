// Round 3, the AMK-9: a pen that shoots holes in the street, bullets that wait for you, and red boots that hurt.
// The tricks first (what they do on the firing range), then the cards. The bayonet charge is in set-his.js, its picture in art-rifle.js.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    C = root.CARDS || (node && require('../../levels/page/cards.js'));
  if (node) require('./round3.js');
  const T = root.TRICKS || (node && require('./tricks.js')),
    { N, B, A } = C.KIT3,
    { near, to, turn, P2, live, sees, off, say, side, boom, strong, flash, meet, BODY, PI, mate, nearest } = T.kit,
    STEP = 0.55, // metres between two footprints
    LEARN = 22; // only for the range: after so much pain somebody with red boots understands it and stands still

  // ================================================================ small helpers
  const holes = (W) => (W.trick.holes = (W.trick.holes || []).filter((h) => !h.gone)),
    parks = (W) => (W.trick.parks = (W.trick.parks || []).filter((o) => o.kind === 'riParked')),
    dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y),
    // is the way to that spot free of walls and people?
    clear = (W, a, p) => {
      const o = W.trace({ ...W.g, carry: 0, bounce: 0, pierce: 0 }, { x: a.x, y: a.y, a: to(a, p), dmg: 1, np: 1, max: dist(a, p) }, true);
      return !o.hits.length && o.end === 'air';
    };
  // a round of yours that doesn't come straight out of the barrel lands in somebody: whatever hangs on a hit works here as well
  function lands(W, g, f, d, a, n = 1) {
    if (W.guards(f, a) && !g.breach) return W.clang(f, d, a);
    const got = new Map([[f, d]]);
    T.got(W, g, got, new Map([[f, 1]]));
    const q = Math.min(got.get(f) || 0, g.cap);
    if (q <= 0) return;
    W.harm(f, q, a, true);
    side(W, { ...g, slow: 0, push: 0 }, f, a, n);
    struck(W, g, f);
    W.sum.hits++;
    W.gun.good++;
  }
  // everything of this set that a hit starts
  function struck(W, g, f) {
    if (f.car) return;
    if (g.steps && f.hp > 0) redden(W, g, f);
    if (g.gossip && !W.things.some((o) => o.kind === 'riGossip')) {
      const o = { kind: 'riGossip', x: f.x, y: f.y, had: new Set([f]), n: g.gossip[0], t: W.t, of: f };
      if (whisper(W, g, o)) {
        W.things.push(o);
        say(W, 'PSST!', f.x + 0.5, f.y, 40);
      }
    }
  }
  function whisper(W, g, o) {
    o.f = nearest(W, o, g.gossip[1], (z) => !o.had.has(z) && !z.car && sees(W, o, z));
    o.at = W.t;
    return !!o.f;
  }
  // he lies on his back for a moment. The range knows only standing and dead, so the picture lies down and the man waits
  function knock(W, f, s, a = f.dir) {
    if (f.car || f.hp <= 0) return;
    W.quiet(f, s);
    f.trip = 1;
    f.tripT = W.t + s;
    f.flat = W.t + s;
    const was = W.things.find((o) => o.kind === 'riFlat' && o.f === f);
    if (was) was.until = W.t + s;
    else W.things.push({ kind: 'riFlat', f, a, t: W.t, until: W.t + s });
  }
  // he steps on a marble. It rolls to the side where it is funniest: a friend, a wall
  function slip(W, g, f, o) {
    const way = [0, 0.5, -0.5, 1, -1].map((k) => {
      const a = f.dir + k,
        w = meet(W.walls, f.x, f.y, Math.cos(a), Math.sin(a), g.marbles[1]),
        z = nearest(W, { x: f.x + Math.cos(a) * 2, y: f.y + Math.sin(a) * 2 }, 1.8, (z) => z !== f && !z.car);
      return [a, (z ? 2 : 0) + (w && w.t > 0.8 ? 1 : 0) - Math.abs(k) * 0.4];
    });
    say(W, 'WHOOOAAH!', f.x, f.y + 0.3, 48);
    W.things.push({ kind: 'riSkate', f, a: way.sort((a, b) => b[1] - a[1])[0][0], left: g.marbles[1], had: new Set(), tone: o.tone, t: W.t });
  }
  // the ladder goes round
  function swing(W, g) {
    const q = W.trick,
      had = q.bonk || (q.bonk = new Map());
    let n = 0;
    for (const f of live(W)) {
      if (f.car || near(f, W.me) > g.ladder[0] + BODY || !sees(W, W.me, f) || had.get(f) > W.t) continue;
      const c = to(W.me, f);
      had.set(f, W.t + 1.2);
      n++;
      say(W, ['BONK!', 'KLONK!', 'DOINK!'][had.size % 3], f.x, f.y + 0.2, 54);
      W.fx.push({ kind: 'riBonk', t: W.t, x: f.x, y: f.y });
      W.fling(f, c, 1.1);
      knock(W, f, g.ladder[2], c + PI);
      W.harm(f, g.ladder[1], c, false, 'blast');
    }
    if (n && !(q.sweepT > W.t)) {
      q.sweepT = W.t + 0.5;
      W.fx.push({ kind: 'riSweep', t: W.t, x: W.me.x, y: W.me.y, r: g.ladder[0], a: W.me.aim });
    }
  }
  // a round that hit nobody
  function missed(W, g, x, y, a) {
    const q = W.trick;
    if (!g.plane || (q.plane && q.plane.on)) return;
    q.plane = { kind: 'riPlane', on: 1, x, y, a: a + PI, v: g.plane[1], f: nearest(W, P2(W.point), 5, (z) => !z.car) || null, t: W.t };
    W.things.push(q.plane);
    say(W, 'FWIP!', x, y, 40);
  }

  // ================================================================ ink holes
  function dig(W, g, x, y, o = {}) {
    const H = holes(W),
      same = H.find((h) => Math.hypot(h.x - x, h.y - y) < 0.9);
    if (same) same.gone = 1;
    else if (H.length >= g.inkHole[0]) (H[0] === o.keep ? H[1] : H[0]).gone = 1;
    const h = { kind: 'riHole', x, y, t: W.t, until: W.t + g.inkHole[2], wall: o.wall || 0, a: o.a || 0, turn: W.luck() * 6, r: g.inkHole[3] };
    W.trick.holes = [...holes(W), h];
    W.things.push(h);
    say(W, 'SPLOTCH!', x, y + 0.2, 46);
    return h;
  }
  const other = (W, h) => holes(W).find((z) => z !== h);
  // he steps into one hole and is gone for a moment
  function drop(W, g, f, h, out, deep) {
    const i = W.foes.indexOf(f);
    if (i < 0 || f.car) return;
    W.foes.splice(i, 1);
    const u = { kind: 'riUnder', f, x: h.x, y: h.y, out, t: W.t, life: deep ? deep[0] : 0.5, hurt: deep ? deep[1] : 0, dizzy: g.inkHole[4] };
    (W.under = W.under || []).push(u);
    W.things.push(u);
    h.used = W.t;
    say(W, deep ? 'AAAaaah…' : 'HUH?!', h.x, h.y + 0.2, 46);
  }
  function climb(W, u) {
    const f = u.f,
      a = u.out.wall ? u.out.a + PI : u.f.id * 2.4;
    W.under = W.under.filter((z) => z !== u);
    f.x = u.out.x + Math.cos(a) * 0.75;
    f.y = u.out.y + Math.sin(a) * 0.6;
    f.px = f.py = 0;
    if (f.post) f.post = [f.x, f.y];
    f.holeT = W.t + u.dizzy + 1.6;
    W.foes.push(f);
    W.hold(f, u.dizzy);
    u.out.used = W.t;
  }
  // where he puts a hole when he shoots by himself: the way out close to them, the way in close to him
  function spot(W, g, exit) {
    const me = W.me,
      F = live(W);
    let best = null,
      bv = -9;
    const list = [];
    if (!exit) for (const x of [0, -0.8, 0.8, -1.4, 1.4]) for (const y of [2.8, 3.4, 2.2]) list.push([me.x + x, me.y + y]);
    else {
      for (let y = 5; y <= 14; y++) for (let x = -5; x <= 5; x++) list.push([x * 0.9, y]);
      if (W.mode === 'run')
        for (const p of W.scene.paths)
          for (const k of [0.25, 0.4, 0.5, 0.6, 0.75]) list.push([p[0][0] + (p[1][0] - p[0][0]) * k, p[0][1] + (p[1][1] - p[0][1]) * k, 1]);
    }
    list.forEach(([x, y, road], i) => {
      const p = { x, y };
      if (W.walls.some((w) => x > w.x0 - 0.6 && x < w.x1 + 0.6 && y > w.y0 - 0.6 && y < w.y1 + 0.6)) return;
      let v = 0.4 - i * 1e-3 + (road ? 0.5 : 0) - (exit ? 0.09 * y : 0);
      if (exit)
        for (const f of F) {
          const d = dist(f, p);
          if (d < 1.2) return;
          if (sees(W, p, f)) v += 3 / (2 + d) + (sees(W, me, f) ? 0 : 0.7);
        }
      if (v > bv && clear(W, me, p)) {
        bv = v;
        best = p;
      }
    });
    return best;
  }
  function aimHoles(W, g) {
    const me = W.me,
      q = W.trick,
      F = live(W),
      H = holes(W),
      go = (p) => ((W.point = [p.x, p.y]), to(me, p));
    if (!F.length) return null;
    const seen = F.filter((f) => sees(W, me, f)).sort((a, b) => near(a, me) - near(b, me));
    if (seen.length && q.fresh) return go(seen.find((f) => f.hp > 60) || seen[0]);
    if (seen.length && g.holeFall && H.length && !(q.fallT > W.t)) return go(seen[0]);
    if (H.length > 1)
      for (const h of H.slice().sort((a, b) => near(a, me) - near(b, me))) {
        const o = other(W, h);
        if (dist(h, me) > 0.8 && nearest(W, o, 99, (z) => sees(W, o, z)) && clear(W, me, h)) return go(h);
      }
    if (!(q.spotT > W.t)) {
      q.spotT = W.t + 0.35;
      q.spot = spot(W, g, !H.length || H.length > 1 || dist(H[0], me) < 4);
    }
    if (q.spot) return go(q.spot);
    return seen.length ? go(seen[0]) : null;
  }
  // R: you pull a hole out of your pocket and step through it
  function dive(W, g) {
    const q = W.trick,
      me = W.me,
      out = holes(W)
        .filter((h) => dist(h, me) > 1.5)
        .sort((a, b) => dist(a, P2(W.point)) - dist(b, P2(W.point)))[0];
    if (!out || q.dive || q.diveT > W.t) return false;
    const h = dig(W, g, me.x, me.y, { keep: out });
    q.dive = { kind: 'riUnder', me: 1, x: h.x, y: h.y, out, t: W.t, life: 0.4 };
    q.diveT = W.t + g.holeSelf[0];
    W.things.push(q.dive);
    me.see = 0;
    me.safe = W.t + 0.6;
    say(W, 'HOP!', me.x, me.y + 0.9, 50);
    return true;
  }

  // by himself: over to them, and back again before they turn round
  function autoDive(W, g) {
    const q = W.trick,
      me = W.me;
    if (q.dive || q.diveT > W.t || q.fresh || me.dead) return false;
    const home = (p) => Math.hypot(p.x, p.y),
      far = home(me) > 1.6,
      out = holes(W)
        .filter((h) => dist(h, me) > 1.5 && (far ? home(h) < 1.6 : live(W).some((f) => f.hp > 60 && near(f, h) < 8 && sees(W, h, f))))
        .sort((a, b) => (far ? 1 : -1) * (home(a) - home(b)))[0];
    if (!out) return false;
    W.point = [out.x, out.y];
    return dive(W, g);
  }

  // ================================================================ parked rounds
  // rounds that leave together count who they met
  const crew = (n, miss = 0) => ({ n, miss, hits: new Map() });
  function release(W, g) {
    const all = parks(W),
      q = W.trick,
      me = W.me;
    if (!all.length) return;
    let p = P2(W.point);
    if (W.auto) {
      // he aims a little ahead of somebody who runs
      const f = nearest(W, p, 3);
      q.led = f;
      if (f) {
        const s = dist(f, all[0]) / 34;
        p = { x: f.x + Math.cos(f.dir) * (f.v || 0) * s, y: f.y + Math.sin(f.dir) * (f.v || 0) * s };
      }
    }
    const team = crew(all.length),
      gap = g.parkSteer ? g.parkSteer[1] : 0;
    all.forEach((o, i) => send(W, g, o, p, team, { at: W.t + gap * i, no: i }));
    q.parks = [];
    say(W, g.parkSteer ? 'AND… ONE!' : g.parkJam ? 'HONK!' : 'GO!', me.x, me.y + 0.9, 52);
    // (the bird sits on the barrel until something leaves it)
    flush(W, g);
  }
  function send(W, g, o, p, team, more = {}) {
    o.kind = 'gone';
    W.things.push({
      kind: 'riSent',
      x: o.x,
      y: o.y,
      a: to(o, p),
      v: 34,
      d: o.d * (g.parkSteer ? 1 + g.parkSteer[2] * (more.no || 0) : 1),
      g,
      gone: 0,
      far: dist(o, p) + 14,
      team,
      bounce: g.bounce,
      steer: g.parkSteer ? g.parkSteer[0] : 0,
      at: W.t,
      t: W.t,
      ...more,
    });
  }

  // ================================================================ red footsteps
  function redden(W, g, f) {
    const s = f.steps;
    if (s && W.things.includes(s) && s.until > W.t) {
      s.until = W.t + g.steps[1];
      s.banged = 0;
      s.still = 0;
      return;
    }
    f.steps = { kind: 'riSteps', f, g, x: f.x, y: f.y, go: 0.3, n: 0, hurt: 0, still: 0, list: [], until: W.t + g.steps[1], t: W.t };
    f.steps.list.push(print(f.steps, f));
    W.things.push(f.steps);
  }
  const print = (s, f, t = s.t) => {
    const a = f.dir,
      k = s.n % 2 ? 0.15 : -0.15;
    return { x: f.x - Math.sin(a) * k, y: f.y + Math.cos(a) * k, a, t, left: s.n % 2 };
  };

  // ================================================================ the pigeon
  // it sits on the barrel until something bangs
  function flush(W, g) {
    const b = W.trick.bird;
    if (!b || b.mode !== 'sit' || !g.bird) return;
    const seen = (z) => !z.car && !(z.blind > W.t) && sees(W, W.me, z),
      f = nearest(W, P2(W.point), 12, (z) => seen(z) && dist(z, P2(W.point)) > 0.6) || nearest(W, P2(W.point), 12, seen);
    if (!f) return;
    Object.assign(b, { mode: 'go', f, at: W.t });
    say(W, 'FLAP FLAP!', W.me.x + 0.6, W.me.y + 1.2, 38);
  }

  T.add({
    own: {
      // ink hole
      inkHole: 0, // [holes at a time, how much more a round does that goes through, seconds they stay, metres, seconds he is dizzy]
      holeFall: 0, // [seconds he falls, damage where he lands, seconds until a hit opens the next one]
      holeAll: 0, // [how much more on top, damage of a friend's round on the range]
      holeSelf: 0, // [seconds until the next jump, how much more your first round does]
      holeAgain: 0, // [a round that kills goes through so many more times, share of the damage it keeps]
      // parked rounds
      park: 0, // [rounds that hang, share of the damage, share of the bolt time, seconds he staggers after three, seconds they hang]
      parkSteer: 0, // [degrees a second they turn after your pointer, seconds between them, how much more each next one does]
      parkWatch: 0, // [metres a parked round looks around, how much more it does then]
      parkJam: 0, // [damage of the pile-up, metres, how much sooner each next one is parked]
      ticket: 0, // [how much more he takes, seconds]
      // red footsteps
      steps: 0, // [damage for every metre he walks, seconds]
      stepsTag: 0, // metres in which he hands it on
      stepsWet: 0, // [seconds the prints stay, damage of a print]
      stepsBang: 0, // [seconds he stands still, damage, metres]
      stepsPeck: 0, // seconds the pigeon makes him dance
      // amps
      gossip: 0, // [men it reaches, metres from one to the next, seconds they look, how much more they take]
      goodbye: 0, // [metres from which it works, share of the damage, metres a second]
      plane: 0, // [damage of the poke, metres a second]
      bird: 0, // [seconds you stand still, seconds it sits in his face]
      marbles: 0, // [metres it rolls, metres he slides, damage of the bump, how many lie around]
      ladder: 0, // [metres it sticks out, damage, seconds on his back]
      whoops: 0, // [metres you slide, damage, metres the blade reaches, seconds on his back]
    },
    units: {
      inkHole: [
        ['InkHoleCount', 'InkHoleShare', 'InkHoleS', 'InkHoleCm', 'InkHoleDizzyS'],
        [1, 1, 1, 100, 1],
        [
          'A shot that hits nobody paints a hole where you point, at most so many',
          'a round into one comes out of the other and does this much more',
          'they stay so long',
          'half as wide as this',
          'who falls through is dizzy so long',
        ],
      ],
      holeFall: [
        ['InkHoleFallS', 'InkHoleFallDamage', 'InkHoleTrapCooldownS'],
        1,
        [
          'Whoever drops into the hole under his feet falls so long',
          'and takes this where he lands',
          'a hit opens one under his feet once in so long',
        ],
      ],
      holeAll: [
        ['InkHoleOpenShare', 'InkHoleMateDamage'],
        1,
        ['Every shot through a hole does this much more on top, also those of friends', 'only for the firing range: what the friend beside you does'],
      ],
      holeSelf: [
        ['InkHoleJumpCooldownS', 'InkHoleJumpShare'],
        1,
        ['The reload key with a round in: you jump through a hole yourself, once in so long', 'and your first round after it does this much more'],
      ],
      holeAgain: [
        ['InkHoleAgainCount', 'InkHoleAgainShare'],
        1,
        ['A round that kills through the hole goes through so many more times', 'and keeps this share of its damage'],
      ],
      park: [
        ['ParkedRoundCount', 'ParkedDamageShare', 'ParkedBoltShare', 'ParkedStaggerS', 'ParkedS'],
        1,
        [
          'So many rounds hang in the air while you hold the trigger',
          'each does this share',
          'and the bolt needs this share of its time',
          'three in one man make him stagger so long',
          'they hang so long at most',
        ],
      ],
      parkSteer: [
        ['ParkedTurnDegS', 'ParkedGapS', 'ParkedCrescendoShare'],
        1,
        [
          'On their way the rounds turn after your pointer, so many degrees a second',
          'they leave one by one, so long apart',
          'and each does this much more than the one before',
        ],
      ],
      parkWatch: [
        ['ParkedWatchCm', 'ParkedWatchShare'],
        [100, 1],
        ['A parked round flies at whoever moves this close to it', 'and does this much more'],
      ],
      parkJam: [
        ['PileUpDamage', 'PileUpCm', 'ParkedHurryShare'],
        [1, 100, 1],
        ['Three or more in one man: a pile-up that does this', 'within this distance', 'each next round is parked this much sooner'],
      ],
      ticket: [['TicketShare', 'TicketS'], 1, ['After the first round that hits him he takes this much more', 'for so long']],
      steps: [
        ['RedStepDamagePerM', 'RedStepS'],
        [1, 1],
        ['After a hit every metre he walks costs him this', 'for so long'],
      ],
      stepsTag: ['RedStepTagCm', 100, 'Whoever comes this close to him gets the red boots as well'],
      stepsWet: [['WetPrintS', 'WetPrintDamage'], 1, ['His footprints stay wet so long', 'and whoever walks over one takes this']],
      stepsBang: [
        ['LastStepS', 'LastStepDamage', 'LastStepCm'],
        [1, 1, 100],
        ['When he stands still for so long the last step goes off', 'and does this', 'within this distance'],
      ],
      stepsPeck: ['ToePeckS', 1, 'The pigeon pecks his toes: he dances so long, and every hop is a step'],
      gossip: [
        ['GossipCount', 'GossipCm', 'GossipS', 'GossipShare'],
        [1, 100, 1, 1],
        ['After a hit so many men tell each other', 'the next one stands this close', 'each stops shooting for so long', 'and takes this much more'],
      ],
      goodbye: [
        ['GoodbyeFromCm', 'GoodbyeShare', 'GoodbyeSpeedCmS'],
        [100, 1, 100],
        ['A kill from this far or further: the round flies on to the next man', 'and does this share', 'this fast'],
      ],
      plane: [
        ['PlaneDamage', 'PlaneSpeedCmS'],
        [1, 100],
        ['A miss comes back as a paper plane, pokes him for this and loads your gun', 'this fast'],
      ],
      bird: [
        ['PigeonStillS', 'PigeonFaceS'],
        1,
        [
          'Stand still so long and a pigeon sits on the barrel',
          'your next shot scares it into the face of an enemy, and he sees nothing for so long',
        ],
      ],
      marbles: [
        ['MarbleRollCm', 'MarbleSlideCm', 'MarbleBumpDamage', 'MarbleCount'],
        [100, 100, 1, 1],
        [
          'With every shot a marble rolls this far down the street',
          'who steps on it slides on this far and can do nothing',
          'what he bumps into costs him this, and the man he bumps into as well',
          'so many lie around at a time',
        ],
      ],
      ladder: [
        ['LadderCm', 'LadderDamage', 'LadderDownS'],
        [100, 1, 1],
        [
          'A ladder on your gun sticks out this far on both sides; turn a quarter within 0.3 seconds and it goes round',
          'whoever it meets takes this',
          'and lies on his back so long',
        ],
      ],
      whoops: [
        ['WhoopsieCm', 'WhoopsieDamage', 'WhoopsieBladeCm', 'WhoopsieDownS'],
        [100, 1, 100, 1],
        [
          'After the bayonet charge you slide on this far, turning',
          'and the blade does this',
          'to everybody within this distance',
          'who lies down for so long',
        ],
      ],
    },
    cost: {
      lines: (g) =>
        (g.inkHole ? 1 : 0) + // from the exit to the closest one
        (g.holeAgain ? 0.5 : 0) +
        (g.park ? (g.parkSteer ? 2 : 1) : 0) +
        (g.parkWatch ? 1 : 0) +
        (g.stepsBang || g.parkJam ? 1 : 0) +
        (g.gossip ? 1 : 0) +
        (g.goodbye ? 1 : 0),
      things: (g) =>
        (g.inkHole ? g.inkHole[0] : 0) +
        (g.park ? g.park[0] : 0) +
        (g.steps ? (g.stepsWet ? 3 : 2) : 0) + // one list of prints for each man
        (g.marbles ? g.marbles[3] : 0) +
        (g.plane ? 1 : 0) +
        (g.bird ? 1 : 0) +
        (g.gossip ? 1 : 0) +
        (g.goodbye ? 1 : 0),
    },
    live: {
      riHole(W, h) {
        if (W.t > h.until || !W.g.inkHole) h.gone = 1;
        return !h.gone;
      },
      // somebody is on his way from one hole to the other
      riUnder(W, u) {
        if (u.me) return W.trick.dive === u;
        if (W.t - u.t < u.life) return true;
        climb(W, u);
        if (u.hurt) {
          say(W, 'THUD!', u.f.x, u.f.y, 54);
          W.fx.push({ kind: 'riThud', t: W.t, x: u.f.x, y: u.f.y });
          knock(W, u.f, u.dizzy);
          W.harm(u.f, u.hurt, undefined, false, 'blast');
        } else say(W, 'BLOP!', u.f.x, u.f.y + 0.3, 42);
        return false;
      },
      // the round that goes round and round
      riSpin(W, s) {
        if (W.t < s.at) return true;
        const o = s.out,
          f = nearest(W, o, 99, (z) => sees(W, o, z));
        if (!f) return false;
        const a = to(o, f);
        W.fx.push({ kind: 'riWarp', t: W.t, a: [s.inn.x, s.inn.y], b: [s.inn.x, s.inn.y], c: [o.x, o.y], d: [f.x, f.y], again: 1 });
        s.inn.used = o.used = W.t;
        say(W, 'AND AGAIN!', o.x, o.y + 0.3, 46);
        lands(W, W.g, f, s.d, a);
        s.at = W.t + 0.24;
        return --s.n > 0 && f.hp <= 0;
      },
      riParked(W, o) {
        const g = W.g;
        if (!g.park || W.t - o.t > g.park[4]) {
          W.fx.push({ kind: 'riPlop', t: W.t, x: o.x, y: o.y });
          return false;
        }
        if (g.parkWatch && W.t - o.t > 0.35) {
          // stand still and it doesn't see you
          const f = nearest(W, o, g.parkWatch[0], (z) => (z.v || 0) > 1 && W.free(z) && sees(W, o, z));
          if (f) {
            const s = dist(f, o) / 34;
            o.d *= 1 + g.parkWatch[1];
            send(W, g, o, { x: f.x + Math.cos(f.dir) * f.v * s, y: f.y + Math.sin(f.dir) * f.v * s }, crew(1, 1));
            W.fx.push({ kind: 'riLamp', t: W.t, x: o.x, y: o.y });
            say(W, 'YOU MOVED!', o.x, o.y + 0.2, 42);
            return false;
          }
        }
        return true;
      },
      riSent(W, s, dt) {
        const g = s.g;
        if (W.t < s.at) {
          s.a = to(s, P2(W.point));
          return true;
        }
        if (s.steer && !s.past) {
          const d = turn(Math.atan2(W.point[1] - s.y, W.point[0] - s.x) - s.a),
            m = (s.steer * PI * dt) / 180;
          s.a += Math.max(-m, Math.min(m, d));
          if (Math.hypot(W.point[0] - s.x, W.point[1] - s.y) < 1) s.past = 1;
        }
        const c = Math.cos(s.a),
          b = Math.sin(s.a),
          m = s.v * dt,
          w = meet(W.walls, s.x, s.y, c, b, m),
          l = w ? w.t : m;
        let hit = null,
          ht = 99;
        for (const f of live(W)) {
          const t = (f.x - s.x) * c + (f.y - s.y) * b;
          if (off(f, s.x, s.y, s.x + c * l, s.y + b * l) < BODY && t < ht) {
            hit = f;
            ht = t;
          }
        }
        if (hit) {
          const n = (s.team.hits.get(hit) || 0) + 1;
          s.team.hits.set(hit, n);
          lands(W, g, hit, s.d, s.a, 0.7);
          if (g.ticket && hit.hp > 0 && !hit.car) {
            if (!(hit.ticket > W.t)) say(W, 'TICKET!', hit.x + 0.4, hit.y + 0.2, 44);
            hit.mark = hit.ticket = W.t + g.ticket[1];
            hit.markBy = g.ticket[0];
          }
          if (n === 3) {
            if (g.parkJam) {
              say(W, 'CRASH!', hit.x, hit.y, 62);
              boom(W, g, hit.x, hit.y, { r: g.parkJam[1], d: g.parkJam[0], cap: 95, fling: 1 });
            } else if (hit.hp > 0) say(W, 'ONE-TWO-THREE!', hit.x, hit.y + 0.3, 46);
            if (hit.hp > 0) W.hold(hit, g.park[3]);
          }
          return false;
        }
        s.x += c * l;
        s.y += b * l;
        s.gone += l;
        if (w && s.bounce > 0) {
          s.bounce--;
          s.d *= g.bounceKeep;
          s.a = w.n[0] ? PI - s.a : -s.a;
          s.past = 1;
          W.fx.push({ kind: 'pop', t: W.t, x: s.x, y: s.y });
          return true;
        }
        if (!w && s.gone < s.far) return true;
        if (w) W.fx.push({ kind: 'tick', t: W.t, x: s.x, y: s.y });
        if (++s.team.miss >= s.team.n && !s.team.hits.size) missed(W, g, s.x, s.y, s.a);
        return false;
      },
      // the trail of one man
      riSteps(W, s, dt) {
        const f = s.f,
          g = s.g,
          keep = g.stepsWet ? g.stepsWet[0] : 2.4,
          on = f.hp > 0 && W.t < s.until;
        s.list = s.list.filter((p) => W.t - p.t < keep && !(p.used && W.t - p.used > 0.25));
        if (on) {
          const m = Math.hypot(f.x - s.x, f.y - s.y);
          s.x = f.x;
          s.y = f.y;
          if (m < 1.3) s.go += m;
          if (f.dance > W.t) s.go += 2.2 * dt; // he hops on the spot
          while (s.go >= STEP && f.hp > 0) {
            s.go -= STEP;
            s.n++;
            s.list.push(print(s, f, W.t));
            s.hurt += g.steps[0] * STEP;
            W.harm(f, g.steps[0] * STEP);
            if (s.n % 3 === 1) say(W, ['OW!', 'OUCH!', 'AU!'][Math.floor(s.n / 3) % 3], f.x + (s.n % 2 ? 0.5 : -0.5), f.y + 0.1, 34);
          }
          s.still = m < 0.35 * dt ? s.still + dt : 0;
          if (s.hurt >= LEARN && f.hp > 0 && !(f.dance > W.t)) {
            // now he understands. He stands on one leg and hopes
            f.trip = 1;
            f.tripT = s.until;
            s.stop = 1;
          }
          if (g.stepsBang && !s.banged && s.still >= g.stepsBang[0] && f.hp > 0) {
            s.banged = 1;
            say(W, 'TICK… BOOT!', f.x, f.y, 52);
            boom(W, g, f.x, f.y, { r: g.stepsBang[2], d: g.stepsBang[1], cap: 95 });
          }
          if (g.stepsTag && f.hp > 0)
            for (const o of live(W))
              if (o !== f && !o.car && near(o, f) < g.stepsTag && !(o.steps && o.steps.until > W.t)) {
                redden(W, g, o);
                W.fx.push({ kind: 'riTag', t: W.t, a: [f.x, f.y], b: [o.x, o.y] });
                say(W, 'TAG!', o.x, o.y + 0.2, 46);
              }
        }
        if (g.stepsWet)
          for (const p of s.list)
            if (!p.used && W.t - p.t > 0.5)
              for (const o of live(W))
                if ((o.v || 0) > 1 && !(o.wetT > W.t) && Math.hypot(o.x - p.x, o.y - p.y) < 0.42 && !(o === f && W.t - p.t < 1.2)) {
                  p.used = W.t;
                  o.wetT = W.t + 0.6; // one print at a time
                  say(W, 'SPLAT!', p.x, p.y, 36);
                  W.harm(o, g.stepsWet[1]);
                  break;
                }
        return on || s.list.length > 0;
      },
      // the news runs from head to head
      riGossip(W, o) {
        const g = W.g;
        if (!g.gossip || o.f.hp <= 0) return false;
        if (W.t - o.at < 0.38) return true;
        const f = o.f,
          [, , s, more] = g.gossip;
        W.quiet(f, s);
        f.gossip = W.t + s;
        f.mark = Math.max(f.mark || 0, W.t + s);
        f.markBy = Math.max(f.mark > W.t ? f.markBy || 0 : 0, more);
        say(W, ['NO WAY!', 'WHO?', 'REALLY?'][o.had.size % 3], f.x + 0.5, f.y + 0.1, 40);
        o.had.add(f);
        o.x = f.x;
        o.y = f.y;
        return --o.n > 0 && whisper(W, g, o);
      },
      // it waves and moves on
      riBye(W, b, dt) {
        const f = nearest(W, b, 18, (z) => !b.had.has(z) && sees(W, b, z));
        if (f) {
          const d = turn(to(b, f) - b.a),
            m = 4.2 * dt * (1 + (W.t - b.t));
          b.a += Math.max(-m, Math.min(m, d));
        }
        const m = b.v * dt,
          c = Math.cos(b.a),
          s = Math.sin(b.a);
        if (meet(W.walls, b.x, b.y, c, s, m + 0.1)) {
          W.fx.push({ kind: 'tick', t: W.t, x: b.x, y: b.y });
          return false;
        }
        const x = b.x + c * m,
          y = b.y + s * m;
        for (const o of live(W))
          if (!b.had.has(o) && off(o, b.x, b.y, x, y) < BODY + 0.05) {
            b.had.add(o);
            say(W, 'BYE-BYE!', o.x, o.y, 46);
            W.sum.hits++;
            W.harm(o, b.d, b.a, true);
            return false;
          }
        b.x = x;
        b.y = y;
        b.gone += m;
        return b.gone < (f ? 26 : 7);
      },
      // a miss, folded twice
      riPlane(W, p, dt) {
        const g = W.g,
          u = W.gun,
          me = W.me;
        if (!g.plane || W.t - p.t > 5) return !(p.on = 0) && false;
        const aim = p.f && p.f.hp > 0 && !p.poked && W.t - p.t < 1.6 ? p.f : me,
          m = 9 * dt;
        p.a += Math.max(-m, Math.min(m, turn(to(p, aim) - p.a)));
        p.x += Math.cos(p.a) * p.v * dt;
        p.y += Math.sin(p.a) * p.v * dt;
        if (aim !== me && near(p, aim) < 0.5) {
          p.poked = 1;
          say(W, 'POKE!', aim.x, aim.y + 0.2, 40);
          W.harm(aim, g.plane[0], p.a, false);
        }
        if (aim === me && near(p, me) < 0.75) {
          p.on = 0;
          say(W, 'CLICK!', me.x, me.y + 0.9, 42);
          if (u.load > 0) {
            u.load = 0;
            u.wait = Math.min(u.wait, 1e-9);
            u.tried = 1;
          } else W.trick.spare = 1; // the gun is ready already: it waits behind your ear
          return false;
        }
        return true;
      },
      riBird(W, b, dt) {
        const g = W.g,
          me = W.me,
          u = W.gun;
        if (!g.bird) return false;
        if ((b.mode === 'go' || b.mode === 'on') && b.f.hp <= 0) b.mode = 'home';
        const goal = b.mode === 'go' ? b.f : { x: me.x + Math.cos(me.aim) * 0.85, y: me.y + Math.sin(me.aim) * 0.85 };
        if (b.mode === 'on') {
          b.x = b.f.x;
          b.y = b.f.y;
          if (W.t > b.until) b.mode = 'home';
          return true;
        }
        if (b.mode === 'sit') {
          b.x = goal.x;
          b.y = goal.y;
          if (u.stand < 0.05 || me.dead) b.mode = 'home';
          return true;
        }
        const d = dist(b, goal),
          m = Math.min(d, (b.mode === 'go' ? 12 : 8) * dt);
        if (d > 1e-6) {
          b.a = Math.atan2(goal.y - b.y, goal.x - b.x);
          b.x += Math.cos(b.a) * m;
          b.y += Math.sin(b.a) * m;
        }
        if (d - m > 0.2) return true;
        if (b.mode === 'go') {
          const f = b.f;
          b.mode = 'on';
          b.until = W.t + g.bird[1];
          f.blind = Math.max(f.blind || 0, b.until);
          W.quiet(f, g.bird[1]);
          if (g.stepsPeck) {
            b.until = W.t + g.stepsPeck;
            redden(W, g, f);
            W.dance(f, g.stepsPeck);
            say(W, 'PECK PECK!', f.x, f.y + 0.2, 46);
          } else {
            f.trip = 0.7;
            f.tripT = b.until;
            say(W, 'COO!', f.x, f.y + 0.2, 46);
          }
        } else if (u.stand >= g.bird[0] && !me.dead) b.mode = 'sit';
        return true;
      },
      riMarble(W, o, dt) {
        const g = W.g;
        if (!g.marbles || o.gone || W.t - o.t > 9) return false;
        if (o.left > 0) {
          const m = Math.min(o.left, (1.5 + o.left * 2) * dt),
            w = meet(W.walls, o.x, o.y, Math.cos(o.a), Math.sin(o.a), m + 0.1);
          if (w) o.a = w.n[0] ? PI - o.a : -o.a;
          else {
            o.x += Math.cos(o.a) * m;
            o.y += Math.sin(o.a) * m;
          }
          o.left -= m;
        }
        const f = live(W).find((z) => !z.car && (z.v || 0) > 1 && W.free(z) && near(z, o) < BODY + 0.12);
        if (!f) return true;
        slip(W, g, f, o);
        return false;
      },
      // he slides, arms in the air, until something stops him
      riSkate(W, o, dt) {
        const f = o.f,
          m = Math.min(o.left, (2.2 + o.left * 1.3) * dt);
        if (f.hp <= 0 || !W.g.marbles || !W.foes.includes(f)) return (delete f.see, false);
        f.see = 0;
        f.trip = 1;
        f.tripT = W.t + 0.06;
        W.quiet(f, 0.06);
        const w = meet(W.walls, f.x, f.y, Math.cos(o.a), Math.sin(o.a), m + 0.4),
          z = nearest(W, f, 0.85, (z) => z !== f && !z.car && !o.had.has(z)),
          bump = W.g.marbles[2];
        if (w || z) {
          say(W, 'BONK!', f.x, f.y + 0.2, 54);
          W.fx.push({
            kind: 'riBonk',
            t: W.t,
            x: z ? (f.x + z.x) / 2 : f.x + Math.cos(o.a) * 0.35,
            y: z ? (f.y + z.y) / 2 : f.y + Math.sin(o.a) * 0.35,
          });
          delete f.see;
          knock(W, f, 1.1, o.a + PI);
          W.harm(f, bump, o.a + PI, false, 'blast');
          if (z) {
            knock(W, z, 1.1, o.a);
            W.harm(z, bump, o.a, false, 'blast');
          }
          return false;
        }
        f.x += Math.cos(o.a) * m;
        f.y += Math.sin(o.a) * m;
        o.left -= m;
        if (o.left > 0.15) return true;
        delete f.see;
        return false;
      },
      // you, turning, with a knife
      riTop: (W, o) => W.trick.slide === o,
      // he lies there, and gets up again
      riFlat(W, o) {
        const f = o.f;
        if (W.t < o.until && f.hp > 0) {
          f.see = 0;
          f.trip = 1; // whatever else made him stumble waits until he stands
          f.tripT = Math.max(f.tripT || 0, o.until);
          return true;
        }
        delete f.see;
        return false;
      },
    },
    hooks: {
      // another gun in the same fight: nobody stays under the street, and nobody stays invisible
      start(W) {
        for (const u of W.under || []) climb(W, u);
        W.under = [];
        for (const f of W.foes || []) {
          delete f.see;
          f.steps = null;
        }
        if (W.me) delete W.me.see;
      },
      choose(W) {
        const g = W.g,
          me = W.me,
          u = W.gun;
        if (g.inkHole) return aimHoles(W, g);
        if (g.parkSteer && W.trick.led && W.trick.led.hp > 0 && W.things.some((o) => o.kind === 'riSent')) {
          // he leads them all the way
          const f = W.trick.led;
          W.point = [f.x, f.y];
          return to(me, f);
        }
        if (g.plane && !g.park && !g.charge) {
          // hardly anything left of him: a miss is enough, the plane does the rest
          const f = nearest(W, me, 16, (z) => !z.car && z.hp <= g.plane[0] && sees(W, me, z));
          if (f) {
            const a = to(me, f) + 0.75 / near(f, me),
              l = near(f, me) + 0.6;
            W.point = [me.x + Math.cos(a) * l, me.y + Math.sin(a) * l];
            return a;
          }
        }
        if (g.goodbye && !g.park && !g.charge && !g.pierce && !g.carry && !g.bounce) {
          // he likes them far away
          const f =
            !nearest(W, me, 5) &&
            live(W)
              .filter((z) => !z.car && near(z, me) > g.goodbye[0] + 0.2 && sees(W, me, z))
              .sort((a, b) => a.hp - b.hp || near(a, me) - near(b, me))[0];
          if (f) {
            W.point = [f.x, f.y];
            return to(me, f);
          }
        }
        if (g.gossip && !g.pierce && !g.carry && !g.bounce) {
          // whoever is busy talking goes first
          const f = nearest(W, me, 30, (z) => z.gossip > W.t + 0.1 && z.mark > W.t && sees(W, me, z));
          if (f && !(W.last && W.last.hp > 0 && W.last.hp <= g.dmg)) {
            W.point = [f.x, f.y];
            return to(me, f);
          }
        }
        return undefined;
      },
      pellet(W, g, p) {
        const q = W.trick;
        if (!g.inkHole) return;
        q.hole = null;
        q.paint = 0;
        if (q.fresh) {
          // straight out of the hole: a normal shot, and a hard one
          p.dmg *= 1 + g.holeSelf[1];
          q.fresh = 0;
          return;
        }
        const me = W.me,
          at = P2(W.point),
          H = holes(W),
          inn = H.length > 1 && H.filter((h) => dist(h, at) < 0.95).sort((a, b) => dist(a, at) - dist(b, at))[0];
        if (inn && dist(inn, me) > 0.6 && clear(W, me, inn)) {
          const out = other(W, inn),
            f = nearest(W, out, 99, (z) => sees(W, out, z));
          p.x = out.x;
          p.y = out.y;
          p.a = f ? to(out, f) : p.a;
          p.dmg *= 1 + g.inkHole[1] + (g.holeAll ? g.holeAll[0] : 0);
          q.hole = { inn, out, d: p.dmg };
          inn.used = out.used = W.t;
          W.fx.push({
            kind: 'riWarp',
            t: W.t,
            a: [me.x, me.y],
            b: [inn.x, inn.y],
            c: [out.x, out.y],
            d: f ? [f.x, f.y] : [out.x + Math.cos(p.a), out.y + Math.sin(p.a)],
          });
          say(W, 'SHLOOP!', out.x, out.y + 0.2, 52);
          return;
        }
        // nobody close to the pointer: the round goes into the street there
        const d = dist(me, at),
          o = W.trace({ ...g, carry: 0 }, p, true),
          h = o.hits[0];
        if (!h || (!h.part && Math.hypot(h.x - me.x, h.y - me.y) > d + 1.1)) {
          p.max = Math.max(1, d);
          q.paint = 1;
        }
      },
      rays(W, g, rays) {
        const q = W.trick,
          o = rays[0];
        if (!q.paint || !o) return;
        q.paint = 0;
        if (o.hits.length) return;
        const e = o.pts[o.pts.length - 1],
          k = o.end === 'wall' ? 0.14 : 0;
        dig(W, g, e[0] - Math.cos(o.a) * k, e[1] - Math.sin(o.a) * k, { wall: o.end === 'wall', a: o.a });
        q.dug = 1;
      },
      // park it in the air instead of firing it
      shoot(W, g) {
        if (!g.park) return false;
        const me = W.me,
          c = Math.cos(me.aim),
          s = Math.sin(me.aim),
          w = meet(W.walls, me.x, me.y, c, s, 1.25),
          l = w ? Math.max(0.2, w.t - 0.15) : 1.25,
          all = parks(W),
          o = { kind: 'riParked', x: me.x + c * l, y: me.y + s * l, a: me.aim, t: W.t, d: g.dmg * g.park[1] * strong(W, g), no: all.length };
        W.things.push(o);
        W.trick.parks = [...all, o];
        flash(W, g);
        T.after(W, g, [], new Map());
        return true;
      },
      after(W, g, rays, got) {
        const q = W.trick,
          me = W.me;
        // whatever hangs on a hit: only for whoever the round itself met, never for somebody the lightning found
        if (g.steps || g.gossip || g.holeFall) {
          const hit = new Set(rays.flatMap((o) => (o.hits || []).filter((h) => h.shut === undefined).map((h) => h.f)));
          for (const f of hit) {
            struck(W, g, f);
            if (g.holeFall && f.hp > 0 && !f.car && !(q.fallT > W.t)) {
              const H = holes(W),
                out = q.hole ? q.hole.out : H.slice().sort((a, b) => dist(b, f) - dist(a, f))[0];
              if (out && dist(out, f) > 1.6) {
                q.fallT = W.t + g.holeFall[2];
                drop(W, g, f, dig(W, g, f.x, f.y, { keep: out }), out, g.holeFall);
              }
            }
          }
        }
        if (g.holeAgain && q.hole && [...got.keys()].some((f) => f.dead))
          W.things.push({ kind: 'riSpin', n: g.holeAgain[0], at: W.t + 0.24, t: W.t, ...q.hole, d: q.hole.d * g.holeAgain[1] });
        if (g.plane && rays.length && !q.hole && !rays.some((o) => o.hits.length)) {
          const o = rays[0],
            e = o.pts[o.pts.length - 1],
            l = Math.max(0.5, Math.min(Math.hypot(e[0] - me.x, e[1] - me.y), dist(me, P2(W.point)) + 2, 20));
          missed(W, g, me.x + Math.cos(me.aim) * l, me.y + Math.sin(me.aim) * l, me.aim);
        }
        if (g.marbles) {
          const all = W.things.filter((o) => o.kind === 'riMarble' && !o.gone);
          if (all.length >= g.marbles[3]) all[0].gone = 1;
          const a = me.aim + (W.luck() - 0.5) * 0.7;
          W.things.push({
            kind: 'riMarble',
            x: me.x + Math.cos(a) * 0.9,
            y: me.y + Math.sin(a) * 0.9,
            a,
            left: g.marbles[0] * (0.7 + 0.3 * W.luck()),
            tone: W.gun.shots % 4,
            t: W.t,
          });
        }
        if (g.bird && !g.park) flush(W, g);
      },
      clock(W, g) {
        const u = W.gun,
          q = W.trick,
          k = (g.park ? g.park[2] * (g.parkJam ? 1 - g.parkJam[2] * Math.max(0, parks(W).length - 1) : 1) : 1) * (q.dug ? 0.55 : 1);
        q.dug = 0;
        if (k !== 1) {
          u.wait *= k;
          u.load *= k;
          u.loadAll *= k;
        }
        if (q.spare) {
          q.spare = 0;
          u.wait = u.load = u.loadAll = Math.min(0.5, u.wait);
        }
      },
      kill(W, f) {
        const g = W.g,
          q = W.trick,
          me = W.me;
        if (g.goodbye && !(g.holeAgain && q.hole) && dist(f, me) >= g.goodbye[0])
          W.things.push({
            kind: 'riBye',
            x: f.x,
            y: f.y,
            a: (f.fall ?? me.aim) + (W.luck() < 0.5 ? 0.9 : -0.9),
            v: g.goodbye[2],
            d: g.dmg * g.goodbye[1],
            gone: 0,
            had: new Set([f]),
            t: W.t,
          });
      },
      press(W, g) {
        if (g.holeSelf) return dive(W, g);
        if (g.park && parks(W).length) {
          release(W, g);
          return true;
        }
        return false;
      },
      waits(W) {
        const g = W.g,
          q = W.trick;
        if (W.auto && g.holeSelf && autoDive(W, g)) return true;
        // somebody is close enough for the knife: he keeps the round, and the charge starts
        if (W.auto && g.whoops && !(q.chargeT > W.t) && nearest(W, W.me, g.charge[0] * 0.9, (f) => !f.car && sees(W, W.me, f))) return true;
        return !!q.dive || !!q.slide || !!q.swing || (!!g.park && (parks(W).length >= g.park[0] || !!q.stroll));
      },
      speed: (W) => (W.trick.dive ? 0 : 1),
      step(W, dt, input) {
        const g = W.g,
          q = W.trick,
          me = W.me,
          u = W.gun;
        // The range fills up a gun you don't fire, also this one that has no magazine: a second of loading for nothing, and R does nothing meanwhile.
        // Only for somebody who plays by hand, so that the measured guns stay comparable. It can go as soon as range.js leaves guns with mag > 90 alone there.
        if (!W.auto && !me.dead && (g.holeSelf || g.park) && g.mag > 90 && u.back) {
          u.back = u.load = u.loadAll = u.wait = 0;
          u.left = g.mag;
        }
        // whoever walks over a hole is gone
        if (g.inkHole) {
          const H = holes(W);
          if (H.length > 1)
            for (const h of H) {
              if (h.wall || W.t - h.t < 0.15) continue;
              for (const f of live(W))
                if (!f.car && !(f.holeT > W.t) && !(f.air > W.t) && dist(f, h) < h.r * 0.85) {
                  drop(W, g, f, h, other(W, h));
                }
            }
          if (q.dive && W.t - q.dive.t >= q.dive.life) {
            const o = q.dive.out;
            q.dive = null;
            delete me.see;
            me.x = o.x - (o.wall ? Math.cos(o.a) * 0.45 : 0);
            me.y = o.y - (o.wall ? Math.sin(o.a) * 0.45 : 0);
            o.used = W.t;
            q.fresh = 1;
            q.homeT = W.t + 3;
            for (const f of live(W)) if (near(f, me) < 7) W.quiet(f, 1.1);
            const f = W.auto && (nearest(W, me, 12, (z) => z.hp > 60 && sees(W, me, z)) || nearest(W, me, 20, (z) => sees(W, me, z)));
            if (f) {
              W.point = [f.x, f.y];
              me.aim = to(me, f);
            }
            say(W, 'PEEKABOO!', me.x, me.y + 0.9, 54);
          }
          if (g.holeAll && !(q.pal && W.things.includes(q.pal))) q.pal = friend(W, g);
        }
        if (g.park) {
          const all = parks(W),
            last = all[all.length - 1];
          if (all.length && !me.dead) {
            let go = false;
            if (W.auto) {
              const f = nearest(W, P2(W.point), 2),
                sum = all.reduce((s, o) => s + o.d, 0);
              go =
                f &&
                (all.length >= g.park[0] ? !g.parkWatch || W.t - last.t > 0.9 : !g.parkWatch && (sum >= f.hp || near(f, me) < 2.6)) &&
                all.some((o) => sees(W, o, f));
            } else go = !input.fire && !g.parkWatch;
            if (go && W.t - last.t > (W.auto ? 0.3 : 0.05)) release(W, g);
          }
        }
        if (g.bird && !(q.bird && W.things.includes(q.bird))) {
          q.bird = { kind: 'riBird', mode: 'home', x: me.x + 2.5, y: me.y + 1.5, a: PI, t: W.t };
          W.things.push(q.bird);
        }
        if (g.ladder && !me.dead) {
          const last = q.ladA ?? me.aim;
          if (W.auto && !q.swing && nearest(W, me, g.ladder[0] - 0.1, (f) => !f.car && !(f.flat > W.t))) q.swing = { a: me.aim, t: W.t };
          if (q.swing) {
            const k = Math.min(1, (W.t - q.swing.t) / 0.42);
            q.ladA = me.aim = q.swing.a + 2 * PI * k * k * (3 - 2 * k);
            if (k >= 1) q.swing = null;
          } else q.ladA = me.aim;
          // how far he turned in the last 0.3 seconds, all the same way
          const T3 = (q.turns = (q.turns || []).filter((z) => W.t - z[0] < 0.3));
          T3.push([W.t, turn(q.ladA - last)]);
          if (Math.abs(T3.reduce((sum, z) => sum + z[1], 0)) > 1.5) swing(W, g);
        }
        // your own marble, at full speed, with the knife in front
        if (g.whoops) {
          if (q.storm) q.wasStorm = q.storm.a;
          else if (q.wasStorm !== undefined && !me.dead) {
            W.things.push((q.slide = { kind: 'riTop', a: q.wasStorm, left: g.whoops[0], t: W.t, had: new Set(), x: me.x, y: me.y }));
            q.wasStorm = undefined;
            q.stumble = 0;
            say(W, 'WHOOPSIEEE!', me.x, me.y + 1, 60);
          }
          const s = q.slide;
          if (s) {
            const m = Math.min(s.left, (3 + s.left * 1.1) * dt),
              w = meet(W.walls, me.x, me.y, Math.cos(s.a), Math.sin(s.a), m + 0.42);
            if (w) s.a = w.n[0] ? PI - s.a : -s.a;
            else {
              me.x += Math.cos(s.a) * m;
              me.y += Math.sin(s.a) * m;
            }
            s.left -= m;
            me.aim = s.a + (W.t - s.t) * 15;
            for (const f of live(W))
              if (!s.had.has(f) && !f.car && near(f, me) < g.whoops[2] + BODY && sees(W, me, f)) {
                s.had.add(f);
                say(W, 'SWISH!', f.x, f.y + 0.2, 50);
                W.fling(f, to(me, f), 1);
                knock(W, f, g.whoops[3], to(f, me));
                W.harm(f, g.whoops[1], to(me, f), false, 'blast');
              }
            if (s.left <= 0.05 || me.dead) q.slide = null;
          }
        }
        // what he does by himself with his feet and with R
        q.stroll = 0;
        if (!W.auto || me.dead || q.dive) return;
        let goal = null;
        if (g.park && live(W).length) {
          // he leaves his rounds in different places, so they come from different sides
          const n = parks(W).length;
          goal = [
            [-2.1, 0.1],
            [2.1, 0.1],
            [0, 0],
            [-1.1, 0.1],
            [1.1, 0.1],
          ][n >= g.park[0] ? 2 : n % 5];
          if (W.walls.length) goal = [goal[0] * 0.25, goal[1]]; // everything has to go through the door
        } else if (g.holeSelf) {
          const far = Math.hypot(me.x, me.y) > 1.6;
          if (far && W.t > (q.homeT || 0) && !(q.diveT > W.t)) goal = [0, 0];
        }
        if (!goal) return;
        const d = Math.hypot(goal[0] - me.x, goal[1] - me.y);
        if (d < 0.2) return;
        const a = Math.atan2(goal[1] - me.y, goal[0] - me.x),
          v = 4.7 * g.move,
          m = Math.min(d, v * dt);
        me.x += Math.cos(a) * m;
        me.y += Math.sin(a) * m;
        me.walk += m;
        me.vx = Math.cos(a) * v;
        me.vy = Math.sin(a) * v;
        u.stand = 0;
        if (d > 0.5 && (q.strollT = (q.strollT || 0) + dt) < 1.4) q.stroll = 1;
        else if (d <= 0.5) q.strollT = 0;
      },
    },
  });
  // the friend on the range: he found your hole and thinks it is his
  function friend(W, g) {
    return mate(W, {
      x: W.me.x - 1.3,
      y: W.me.y - 0.2,
      last: W.t,
      think(m, dt) {
        const H = holes(W),
          me = W.me;
        if (!W.g.holeAll) return false;
        const tx = me.x - 1.3 - m.x,
          ty = me.y - 0.2 - m.y,
          d = Math.hypot(tx, ty),
          l = Math.min(d, 5 * dt);
        m.v = d > 0.3 ? 4 : 0;
        if (d > 0.3) {
          m.x += (tx / d) * l;
          m.y += (ty / d) * l;
          m.walk += l;
        }
        const inn = H.length > 1 && H.slice().sort((a, b) => dist(a, m) - dist(b, m))[0];
        m.dir = inn ? to(m, inn) : PI / 2;
        if (!inn || W.t - m.last < 1.6) return true;
        const out = other(W, inn),
          f = nearest(W, out, 30, (z) => sees(W, out, z));
        if (!f) return true;
        m.last = W.t;
        inn.used = out.used = W.t;
        W.fx.push({ kind: 'riWarp', t: W.t, a: [m.x, m.y], b: [inn.x, inn.y], c: [out.x, out.y], d: [f.x, f.y], small: 1 });
        W.harm(f, g.holeAll[1], to(out, f));
        return true;
      },
    });
  }

  // ================================================================ the cards
  C.add('rifle', {
    variants: [
      {
        id: 'ink-hole',
        no: 480,
        nick: 'InkHole',
        tags: 'walls control',
        show: 'come',
        word: ['SPLURT!', 'KRAK!'],
        name: 'Ink hole',
        play: 'You miss, and the miss is a hole. The next miss is its other end. Now shoot into one, and wave at whoever stands next to the other.',
        gain: 'A shot into one hole comes out of the other at whoever is closest there, a quarter harder. Who walks into one comes out dizzy',
        price: 'Two rounds for two holes, though each of those loads in half the time. After 25 seconds they dry up',
        see: 'Two round black puddles, and now and then a man who climbs out of one',
        hear: 'SPLOTCH… SHLOOP!',
        short: (b) => `Miss: a hole. In here, out there, +${Math.round(b.inkHole[1] * 100)}%`,
        build: [B, A],
        from: [],
        ops: [['inkHole', 'set', [2, 0.25, 25, 0.62, 0.8]]],
      },
      {
        id: 'parked-rounds',
        no: 484,
        nick: 'ParkedRounds',
        tags: 'hold moving',
        word: ['VWOOM!', 'HMMMM!'],
        name: 'Parked rounds',
        play: 'You hold the trigger, and the bullet stays where it is, humming. You walk on and park the next one. Then you let go.',
        gain: 'Up to three rounds hang in the street, and the bolt works almost twice as fast. Let go and all fly to your pointer. All three in one man: he staggers',
        price: 'Each does 70% of a normal round, and everybody can see them hang',
        see: 'Fat bullets that hang in the air and tremble, then three lines that meet in one man',
        hear: 'vwoom… vwoom… vwoom… GO!',
        short: (b) => `Hold: ${b.park[0]} bullets wait. Let go: all at once`,
        build: [B, A],
        from: [],
        ops: [['park', 'set', [3, 0.7, 0.55, 0.9, 10]]],
      },
      {
        id: 'red-footsteps',
        no: 488,
        nick: 'RedBoots',
        tags: 'control one',
        show: 'run',
        word: ['KRAK!', 'SQUELCH!'],
        name: 'Red footsteps',
        play: 'After your hit every step hurts. So he can run and pay for it, or stand still. And standing still in your street is a bad plan too.',
        gain: 'For three seconds every metre he walks costs him 6 health, and he leaves red footprints',
        price: 'Your round does a fifth less, and whoever stands still pays nothing',
        see: 'Red boot prints behind a man who suddenly doesn’t want to walk any more',
        hear: 'KRAK… OW! OW! OW!',
        short: (b) => `Every metre he walks: ${b.steps[0]}, for ${b.steps[1]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['steps', 'set', [6, 3]],
          ['dmg', 'mul', 0.8],
        ],
      },
    ],
    subs: {
      'ink-hole': [
        {
          id: 'trapdoor',
          no: 481,
          nick: 'TrapDoor',
          tags: 'control one',
          show: 'come',
          name: 'Trapdoor',
          play: 'You hit him, and the street under his boots says goodbye. Two seconds later he drops out of the sky at your other hole.',
          gain: 'With a hole open a hit opens the second one right under him: he falls for two seconds and lands for 20',
          price: 'Once in ten seconds, and until he lands nobody can shoot him',
          see: 'A man who sinks into the street, and a shadow that grows somewhere else',
          hear: 'AAAaaaah… THUD!',
          short: (b) => `A hit drops him ${b.holeFall[0]} s deep: ${b.holeFall[1]}`,
          build: [B],
          from: [],
          ops: [['holeFall', 'set', [2, 20, 10]]],
        },
        {
          id: 'one-size-fits-all',
          no: 482,
          nick: 'OneSize',
          tags: 'team walls',
          show: 'stand:door',
          name: 'One size fits all',
          play: 'It’s your hole, but your whole team shoots through it. You could charge money for this.',
          gain: 'The bullets and grenades of your friends go through as well, and every shot through it does half as much again',
          price: 'They all shoot at the same man',
          see: 'Lines from everywhere that vanish in one puddle',
          hear: 'SHLOOP! SHLOOP! SHLOOP!',
          short: (b) => `Friends shoot through it too, +${Math.round((b.inkHole[1] + b.holeAll[0]) * 100)}%`,
          build: [B],
          from: [],
          ops: [['holeAll', 'set', [0.25, 3]]],
        },
        {
          id: 'pocket-hole',
          no: 483,
          nick: 'PocketHole',
          tags: 'moving first',
          show: 'fight',
          name: 'Pocket hole',
          play: 'You pull a hole out of your pocket, drop it on the street and jump in. Peekaboo.',
          gain: 'R with a round in: you come out of your other hole. They look the wrong way for a second, and your first round does 125% more: enough for a healthy man',
          price: 'You need a hole over there first. Once in five seconds, and then you stand between them with an empty gun',
          see: 'You sink into a puddle and pop up behind them',
          hear: 'HOP… PEEKABOO!',
          short: (b) => `R: jump through it. First shot +${Math.round(b.holeSelf[1] * 100)}%`,
          build: [B],
          from: [],
          ops: [['holeSelf', 'set', [5, 1.25]]],
        },
      ],
      'parked-rounds': [
        {
          id: 'conductor',
          no: 485,
          nick: 'Conductor',
          tags: 'steer hold',
          name: 'Conductor',
          play: 'You lift your hand. First the left one, then the right one, then the big finish.',
          gain: 'They leave one after the other, follow your pointer around corners, and each hits a quarter harder than the one before',
          price: 'They need half a second to get going',
          see: 'Three lines that bend like a bow, one after the other',
          hear: 'ta… ta… TAAA!',
          short: (b) => `They follow your pointer, each +${Math.round(b.parkSteer[2] * 100)}%`,
          build: [B],
          from: [],
          ops: [['parkSteer', 'set', [420, 0.2, 0.25]]],
        },
        {
          id: 'red-light-green-light',
          no: 486,
          nick: 'RedLight',
          tags: 'trap control',
          show: 'run',
          name: 'Red light, green light',
          play: 'You know the game. The bullets look around, and whoever still moves is out.',
          gain: 'Your parked rounds wait on their own, and fly at whoever moves within 7 m, a fifth harder. R sends them all to your pointer',
          price: 'Whoever stands still is safe from them',
          see: 'A bullet with a red light over it, and people who play statues',
          hear: 'RED LIGHT… YOU MOVED!',
          short: (b) => `They hit who moves within ${b.parkWatch[0]} m`,
          build: [B],
          from: [],
          ops: [['parkWatch', 'set', [7, 0.2]]],
        },
        {
          id: 'traffic-jam',
          no: 487,
          nick: 'TrafficJam',
          tags: 'hold group',
          name: 'Traffic jam',
          play: 'Five bullets stand in the street and honk. Then the light turns green, and they all want to be first.',
          gain: 'Five rounds, each parked a bit faster than the one before. Three or more in one man are a pile-up: 30 within 2 m',
          price: 'Five rounds hang there for a long time, and you have to live that long',
          see: 'Five fat bullets in a row, and one big crash',
          hear: 'HONK! HONK! CRASH!',
          short: (b) => `${b.park[0]} bullets, and a crash of ${b.parkJam[0]}`,
          build: [B],
          from: [],
          ops: [
            ['park', 'set', [5, 0.7, 0.55, 0.9, 12]],
            ['parkJam', 'set', [30, 2, 0.1]],
          ],
        },
      ],
      'red-footsteps': [
        {
          id: 'tag-youre-it',
          no: 489,
          nick: 'TagYoureIt',
          tags: 'group team',
          show: 'come',
          name: 'Tag, you’re it',
          play: 'He runs to his friends for help. His friends run away from him.',
          gain: 'Whoever comes within 1.6 m of him gets the red boots too, and hands them on',
          price: 'Nothing extra against one man alone',
          see: 'Red prints that jump from one man to the next',
          hear: 'OW! TAG! OW!',
          short: (b) => `Whoever he comes near gets them too, ${b.stepsTag} m`,
          build: [B],
          from: [],
          ops: [['stepsTag', 'set', 1.6]],
        },
        {
          id: 'wet-paint',
          no: 490,
          nick: 'WetPaint',
          tags: 'trap group',
          show: 'run',
          name: 'Wet paint',
          play: 'He is long gone. His footprints aren’t, and nobody reads the sign.',
          gain: 'His footprints stay for eight seconds, and whoever walks over one takes 6',
          price: 'Each print works once, and your friends see them too late to laugh',
          see: 'A trail of shiny red boot prints across the street',
          hear: 'splat… splat… OW!',
          short: (b) => `Prints stay ${b.stepsWet[0]} s: ${b.stepsWet[1]} to step on one`,
          build: [B],
          from: [],
          ops: [['stepsWet', 'set', [8, 6]]],
        },
        {
          id: 'dont-you-stop',
          no: 491,
          nick: 'DontYouStop',
          tags: 'one control',
          name: 'Don’t you stop',
          play: 'Walking hurts. So he stops. And then his boots start to tick.',
          gain: 'When he stands still for a second and a half, the last step goes off: 18 within 1.5 m',
          price: 'Once for every hit',
          see: 'A man on one leg, who looks down, and a bang',
          hear: 'OW… tick… tick… BOOT!',
          short: (b) => `Stands still ${b.stepsBang[0]} s: his boots go off, ${b.stepsBang[1]}`,
          build: [B],
          from: [],
          ops: [['stepsBang', 'set', [1.5, 18, 1.5]]],
        },
      ],
    },
    amps: [
      {
        id: 'rifle-gossip',
        no: 492,
        name: 'Gossip',
        place: 'barrel',
        tags: 'group control',
        show: 'fight',
        play: 'Did you hear? HE got hit. In the LEG. And while they tell each other, you shoot the one who talks most.',
        gain: 'A hit runs from mouth to mouth, up to three men: each stops shooting for a second and a half and takes 25% more',
        price: 'With nobody within 8 m there is nobody to tell',
        see: 'A speech balloon that hops from helmet to helmet',
        hear: 'psst… NO WAY!',
        short: (b) => `${b.gossip[0]} men talk about it: no shots, +${Math.round(b.gossip[3] * 100)}%`,
        build: [B, A],
        from: [],
        ops: [['gossip', 'set', [3, 8, 1.5, 0.25]]],
      },
      {
        id: 'rifle-long-goodbye',
        no: 493,
        name: 'The long goodbye',
        place: 'load',
        tags: 'far group',
        play: 'The round waves with its little handkerchief, sheds a tear, and visits the next one.',
        gain: 'A kill from 8 m or further: the round flies on in a slow curve and does half of its damage to the next man',
        price: 'Slow enough to run away from, and closer than 8 m it stays where it is',
        see: 'A bullet with a white handkerchief that sails through the street',
        hear: 'KRAK… bye-byeee…',
        short: (b) => `Kill from ${b.goodbye[0]} m: it visits the next, ${Math.round(b.goodbye[1] * b.dmg)}`,
        build: [B, A],
        from: [],
        ops: [['goodbye', 'set', [8, 0.5, 7]]],
      },
      {
        id: 'rifle-paper-plane',
        no: 494,
        name: 'Paper plane',
        place: 'hand',
        tags: 'reload one',
        play: 'You missed. The round is so ashamed that it folds itself into a paper plane and comes home.',
        gain: 'A miss flies back, pokes the man you missed for 12 on the way, and lands in your gun: loaded at once',
        price: 'It takes its time, and you have to stay where it can find you',
        see: 'A white paper plane that turns around over the street',
        hear: 'KRAK… fwiiip… POKE!… click',
        short: (b) => `A miss flies home, pokes ${b.plane[0]} and loads`,
        build: [B, A],
        from: [],
        ops: [['plane', 'set', [12, 10]]],
      },
      {
        id: 'rifle-pigeon',
        no: 495,
        name: 'Pigeon on the barrel',
        place: 'sight',
        tags: 'still control',
        show: 'fight',
        play: 'You stand so still that a pigeon sits down on your gun. Then you shoot. It takes that very badly.',
        gain: 'Stand still for 1.5 seconds and it sits. Your next shot scares it into somebody’s face: he sees nothing for two seconds',
        price: 'One step and it is gone. There is only one pigeon',
        see: 'A grey pigeon on your barrel, and then a man with a pigeon for a head',
        hear: 'coo… KRAK! FLAP FLAP FLAP',
        short: (b) => `Stand still, shoot: he’s blind for ${b.bird[1]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['bird', 'set', [1.5, 2]],
          ['soft', 'add', 0.04], // my guess: one man who sees nothing is worth more in a real match than on the range
        ],
      },
      {
        id: 'rifle-lost-marbles',
        no: 496,
        name: 'Lost marbles',
        place: 'port',
        tags: 'trap control',
        show: 'come',
        play: 'You lose a few marbles with every round. He finds them.',
        gain: 'With every shot a glass marble rolls 5 m down the street. Whoever steps on it slides 4 m, arms in the air, and what he bumps into costs them both 12',
        price: 'It rolls where it likes, and only three lie around',
        see: 'Bright glass marbles on the stones, and a man who suddenly skates',
        hear: 'tik-tik-tikkk… WHOOOAAH! BONK!',
        short: (b) => `Each shot a marble: he slides ${b.marbles[1]} m`,
        build: [B, A],
        from: ['slick-floor'],
        ops: [['marbles', 'set', [5, 4, 12, 3]]],
      },
      {
        id: 'rifle-ladder',
        no: 497,
        name: 'Mind the ladder',
        place: 'grip',
        tags: 'close group',
        show: 'come',
        play: 'You carry a ladder. Somebody calls you, you turn around, and everybody near you has met the ladder.',
        gain: 'Turn a quarter within 0.3 seconds and it goes round: 8 and a second on his back for everybody within 2.4 m',
        price: 'You walk 5% slower, and it sticks out on both sides',
        see: 'A long wooden ladder across your gun that sweeps a whole circle clean',
        hear: 'Excuse me? BONK! KLONK! DOINK!',
        short: (b) => `Turn fast: ${b.ladder[1]} to all within ${b.ladder[0]} m`,
        build: [B, A],
        from: [],
        ops: [
          ['ladder', 'set', [2.4, 8, 1]],
          ['move', 'mul', 0.95],
        ],
      },
    ],
    recipes: [
      {
        id: 'revolving-door',
        no: 498,
        nick: 'RevolvingDoor',
        tags: 'group walls',
        name: 'Revolving door',
        need: ['rifle-long-goodbye', 'ink-hole'],
        play: 'The round that kills doesn’t stop. It goes back in through your hole and comes out for the next one.',
        gain: 'A kill through the hole sends the same round through again at 45%, up to three times, until somebody stays up',
        price: '',
        short: (b) => `A kill through the hole: again, up to ${b.holeAgain[0]}×`,
        build: [B],
        from: [],
        ops: [['holeAgain', 'set', [3, 0.45]]],
      },
      {
        id: 'parking-ticket',
        no: 499,
        nick: 'ParkingTicket',
        tags: 'one group',
        name: 'Parking ticket',
        need: ['rifle-spotter', 'parked-rounds'],
        play: 'He stood there too long. Now he pays, and every bullet wants to see the ticket.',
        gain: 'The first round that hits sticks a ticket to his helmet: he takes 20% more from everybody for five seconds',
        price: '',
        short: (b) => `First hit: a ticket. He pays +${Math.round(b.ticket[0] * 100)}%`,
        build: [B, A],
        from: [],
        ops: [['ticket', 'set', [0.2, 5]]],
      },
      {
        id: 'chicken-dance',
        no: 500,
        nick: 'ChickenDance',
        tags: 'control one',
        show: 'fight',
        name: 'Chicken dance',
        need: ['rifle-pigeon', 'red-footsteps'],
        play: 'The pigeon finds his red boots delicious. He hops. Every hop is a step.',
        gain: 'The pigeon pecks his toes: he dances for two seconds, can’t shoot, and every hop hurts like a step',
        price: '',
        short: (b) => `The pigeon makes him dance ${b.stepsPeck} s, hops hurt`,
        build: [B],
        from: [],
        ops: [['stepsPeck', 'set', 2]],
      },
      {
        id: 'whoopsie',
        no: 501,
        nick: 'Whoopsie',
        tags: 'group close',
        show: 'come',
        name: 'Whoopsie',
        need: ['rifle-lost-marbles', 'bayonet-charge'],
        play: 'You charge, you scream, and then you step on your own marble. Now you are a spinning top with a knife.',
        gain: 'After every charge you slide on for 6 m and spin: the blade does 25 to everybody within 1.6 m, and they lie down',
        price: '',
        short: (b) => `Charge ends in a ${b.whoops[0]} m spin, ${b.whoops[1]} each`,
        build: [B, A],
        from: [],
        ops: [['whoops', 'set', [6, 25, 1.6, 1]]],
      },
    ],
  });
  void N;
  if (node) module.exports = C;
})(typeof self !== 'undefined' ? self : globalThis);
