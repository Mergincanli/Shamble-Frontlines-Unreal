// Round 3, the two sidearms: a pistol that copies his gun, a ball that grows, a boxing glove on a spring, and a revolver that swaps your places.
// First the tricks (what they do on the firing range), then the cards. Parts 530 to 579. The drawings are in art-pistol.js.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    C = root.CARDS || (node && require('../../levels/page/cards.js')),
    T = root.TRICKS || (node && require('./tricks.js'));
  if (node) require('./round3.js');
  const { near, to, turn, live, sees, off, say, boom, fire, meet, nearest, BODY, PI } = T.kit,
    { N, B, A } = C.KIT3;
  const SAY = {
      // what the gun with the big mouth has to say about a kill
      kill: ['MINE!', 'NEXT!', 'TOO EASY!', 'WE DID IT!'],
      dry: ['FEED ME!', 'HUNGRY!', 'AGAIN?!'],
    },
    TOYS = ['shotgun', 'smg', 'rifle'];

  // ---------------------------------------------------------------- small tools
  // a line out of a speech balloon: said by you, by your gun or by him
  const talk = (W, word, who, o = {}) => W.fx.push({ kind: 'piTalk', t: W.t, word, who, x: who.x, y: who.y, ...o });
  // the soldier who shoots by himself walks there, or back to his spot
  function walk(W, dt, p, v = 4.7) {
    const me = W.me,
      a = to(me, p),
      m = Math.min(Math.hypot(p.x - me.x, p.y - me.y), v * W.g.move * dt);
    if (m < 1e-3) return;
    me.x += Math.cos(a) * m;
    me.y += Math.sin(a) * m;
    me.walk += m;
    me.vx = Math.cos(a) * v; // so his legs move too
    me.vy = Math.sin(a) * v;
    W.push(me);
  }
  // home is 0,0. Out of a house you go through the door first
  function home(W, dt) {
    const me = W.me,
      S = W.scene,
      zero = { x: 0, y: 0 };
    if (Math.hypot(me.x, me.y) < 0.3) return;
    const by = S.gate || S.turn,
      p = sees(W, me, zero) || !by ? zero : { x: by[0], y: by[1] };
    walk(W, dt, p);
  }
  // the gun is full again, whatever it was doing
  function full(W, g) {
    const u = W.gun;
    u.left = Math.max(u.left, g.mag);
    u.back = 0;
    u.load = 0;
    u.fill = 0;
    u.plan = null;
    u.fresh = true;
    u.wait = Math.min(Math.max(u.wait, 0.1), g.beat);
  }
  // where a line from here meets a wall, at most `far` metres
  const until = (W, p, a, far) => {
    const w = meet(W.walls, p.x, p.y, Math.cos(a), Math.sin(a), far);
    return w ? Math.max(0, w.t - 0.4) : far;
  };
  // he duckt, or he gets up again. The View draws everybody at his height z
  const duck = (o, z) => (o.z = z);

  // ================================================================ 1. Copycat
  // the gun this enemy carries on the range. In the match it is simply the one in his hands
  const his = (f) => (f.car ? 'smg' : TOYS[(f.slot + Math.round(f.born * 60)) % 3]);
  function toy(W, kind, real) {
    const own = W.trick.ownGun || (W.trick.ownGun = W.g),
      [n, d, fan, beat, mag] = own[{ shotgun: 'toyShotgun', smg: 'toySmg', rifle: 'toyRifle' }[kind]],
      set = own.toyKeep && W.trick.bag && W.trick.bag.length >= own.toyKeep[0],
      k = (own.dmg / 13) * (real ? 1 + own.toyReal : 1) * (set ? 1 + own.toyKeep[1] : 1), // whatever makes the pistol stronger makes the copy stronger
      g = {
        ...own,
        toyNow: kind,
        real: !!real,
        pellets: n,
        dmg: d * k,
        fan,
        beat,
        mag: Math.max(1, Math.round((mag * own.mag * (real ? 0.5 : 1)) / 8)),
      };
    if (kind === 'shotgun') Object.assign(g, { full: 7, end: 16, min: 0.25 });
    if (kind === 'rifle') g.min = 0.6;
    if (own.toyMore) {
      if (kind === 'shotgun') g.push = own.toyMore[0];
      if (kind === 'smg')
        Object.assign(g, {
          lines: [
            [0, -0.26],
            [0, 0.26],
          ],
          dmg: g.dmg * own.toyMore[1],
        });
      if (kind === 'rifle') g.pierce = 1;
    }
    W.g = g;
    W.trick.toy = kind;
    const u = W.gun;
    Object.assign(u, { left: g.mag, back: 0, load: 0, plan: null, run: 0, fill: 0, fresh: true, good: 0, wait: 0.28 });
    W.trick.toyT = W.t;
  }
  function untoy(W) {
    const q = W.trick;
    if (q.ownGun) W.g = q.ownGun;
    q.toy = q.ownGun = null;
  }

  // ================================================================ 2. Keep it rolling
  const ballR = (n) => 0.07 + 0.045 * n; // how thick the ball is, only for the drawing and the ones that really roll

  // ================================================================ 3. the boxing glove
  function punch(W, f, o = {}) {
    const g = W.g,
      me = W.me,
      q = W.trick,
      [, dmg, shove] = g.boxing,
      a = to(me, f),
      wind = g.boxWind ? Math.min(1, (q.notch || 0) / g.boxWind[0]) : 0,
      big = wind >= 1;
    W.fx.push({ kind: 'piPunch', t: W.t, x: me.x, y: me.y, a, l: Math.min(6, near(me, f)), big, grab: !!g.boxGrab, left: !!o.left });
    q.punchT = W.t;
    W.sum.hits++;
    f.shieldOff = 0;
    const d = o.d ?? dmg + (g.boxWind ? g.boxWind[2] * wind : 0);
    if (g.boxGrab && !f.car) {
      // the glove is full of glue: he comes along
      f.px = f.py = 0;
      q.grab = { f, t: W.t, until: W.t + g.boxGrab[1] };
      W.hold(f, g.boxGrab[1] + 0.1);
      W.quiet(f, g.boxGrab[1] + 0.3);
      say(W, 'GLOMP!', f.x, f.y, 52);
    } else {
      const far = o.far ?? shove + (g.boxWind ? (g.boxWind[1] - shove) * wind : 0);
      f.boxed = W.t;
      f.boxBig = big ? g.boxWind[2] : 0;
      f.bumped = new Set([f]);
      W.fling(f, a, far);
      W.hold(f, 0.45);
      say(W, big ? 'KA-BOINGGG!' : o.left ? 'BOING!' : 'BOING!', f.x, f.y, big ? 70 : 52);
    }
    count(W, f);
    W.harm(f, d, a);
    if (f.dead) f.boxed = 0;
    if (g.boxWind) q.notch = 0;
  }
  // the title fight: every punch on the same man counts, whoever's hand it is
  function count(W, f) {
    const g = W.g,
      q = W.trick;
    if (!g.boxKO || f.car || f.hp <= 0) return;
    f.punches = W.t - (f.punchedT ?? -99) < g.boxKO[1] ? (f.punches || 0) + 1 : 1;
    f.punchedT = W.t;
    if (f.punches < g.boxKO[0]) return void talk(W, ['', 'ONE!', 'TWO!', 'THREE!'][f.punches] || String(f.punches), f, { up: 1 });
    f.punches = 0;
    q.ko = f;
  }

  // ================================================================ 4. After you
  // everybody in the list hops to his new spot, so the eye can follow who goes where
  function hop(W, list) {
    for (const m of list) {
      m.from = [m.o.x, m.o.y];
      m.o.px = m.o.py = 0;
      if (m.o !== W.me) {
        if (m.o.post) m.o.post = m.to.slice();
        W.hold(m.o, 0.3);
      }
      W.fx.push({ kind: 'piSwap', t: W.t, a: m.from, b: m.to, mine: m.o === W.me });
    }
    W.things.push({ kind: 'piHop', t: W.t, x: W.me.x, y: W.me.y, list });
    W.gun.wait = Math.max(W.gun.wait, 0.3);
  }
  function trade(W, f) {
    const g = W.g,
      me = W.me,
      q = W.trick,
      s = q.ay,
      a = [me.x, me.y],
      b = [f.x, f.y],
      wrong = g.afterYou[1],
      list = [{ o: me, to: b }];
    say(W, 'AFTER YOU!', b[0] + 1.6, b[1] + 0.4, 50);
    if (g.afterAll) {
      // everybody near him takes the next one's place, and the last one gets yours
      const row = [
        f,
        ...live(W)
          .filter((z) => z !== f && !z.car && near(z, f) < g.afterAll)
          .slice(0, 4),
      ];
      row.forEach((z, i) => list.push({ o: z, to: i ? [row[i - 1].x, row[i - 1].y] : a }));
      if (row.length > 2) {
        // you take the last place, so that nobody lands on you
        const end = row[row.length - 1];
        list[0].to = [end.x, end.y];
      } else if (row.length === 2) list[0].to = [row[1].x, row[1].y];
      if (row.length > 1) say(W, 'ALL CHANGE!', b[0], b[1] + 1.6, 60);
    } else list.push({ o: f, to: a });
    for (const m of list) {
      const z = m.o;
      if (z === me) continue;
      W.hold(z, z === f ? wrong * 0.7 : 0.7);
      W.turned(z, wrong); // he looks the other way
      z.next = W.t + 0.5;
      z.mark = W.t + wrong;
      z.markBy = g.afterYou[2];
    }
    // whatever flew at you is his now, and for a moment his friends take him for you
    q.you = f;
    q.youT = W.t + wrong;
    for (const o of W.things) if (o.kind === 'theirs' && !o.mine) Object.assign(o, { mine: 1, k: o.d * 3, from: null });
    if (g.afterGift) W.things.push({ kind: 'piGift', x: a[0], y: a[1], t: W.t });
    if (g.afterVisit) q.visit = { until: W.t + g.afterVisit, home: a, f, his: b };
    if (g.afterHat) {
      me.hidden = Math.max(me.hidden || 0, W.t + g.afterHat);
      q.hatT = W.t + g.afterHat;
      talk(W, 'HM-HMM…', me);
    }
    me.aim = to({ x: b[0], y: b[1] }, { x: a[0], y: a[1] });
    W.point = a.slice();
    hop(W, list);
    if (s) s.next = W.t + 4;
  }
  // whom the soldier who plays by himself wants to change places with: healthy, not next to him, and in sight
  function wants(W) {
    const me = W.me,
      rush = W.mode === 'come' || W.mode === 'shield';
    return live(W)
      .filter((f) => !f.car && f.hp > W.g.dmg && near(f, me) > 3 && near(f, me) < 15 && sees(W, me, f) && !(rush && Math.abs(f.x - me.x) < 1.7))
      .sort((a, b) => b.hp - a.hp || near(a, me) - near(b, me))[0];
  }

  T.add({
    own: {
      // the copycat
      toyShotgun: 0, // [pellets, damage of one, half the fan, seconds between shots, shells]
      toySmg: 0,
      toyRifle: 0,
      toyMore: 0, // [metres the shotgun shoves, share of each of the SMG's two streams]. The rifle goes through everybody
      toyKeep: 0, // [copies you can carry, how much stronger all of them are when you have so many]
      toyLaugh: 0, // [seconds, metres]
      toyReal: 0, // how much stronger his real gun is
      // the ball
      rolling: 0, // [more damage a size, metres thicker a size, the biggest size]
      rollThrough: 0, // [damage, metres a second, metres] at the biggest size it rolls through everybody
      rollHome: 0, // [metres a second, damage on somebody's ankles]
      rollAlong: 0, // [the size from which it takes him along, metres, damage for whoever they roll into, the size it keeps]
      // the glove
      boxing: 0, // [metres, damage, metres he flies, seconds until it is ready again]
      boxTwo: 0, // [seconds later, metres he flies]
      boxGrab: 0, // [metres, seconds he hangs on your gun]
      boxWind: 0, // [rounds until the spring is wound up, metres he flies then, extra damage, also for whoever he flies into]
      boxKO: 0, // [punches on the same man, seconds between them, share of the time the spring needs]
      // after you
      afterYou: 0, // [seconds you hold, seconds he looks the wrong way, how much more he takes]
      afterGift: 0, // [damage, metres]
      afterAll: 0, // metres
      afterVisit: 0, // seconds
      afterHat: 0, // seconds nobody shoots at you
      // small parts
      wanted: 0, // [metres, rounds everybody there gets]
      gunShouts: 0, // seconds until it can warn you again
      sayBang: 0, // [metres, seconds they duck]
      bungee: 0, // [metres it stretches, damage for whoever is in the way]
      jar: 0, // [damage a coin, coins in the jar]
      stare: 0, // [seconds you look at him without firing, seconds he has no gun]
      seventh: 0, // [pellets, damage of one, half the fan, metres it shoves]
      showOff: 0, // [degrees the next round turns, how much more it does]
      yoyo: 0, // [share of a magazine that a miss brings back, damage on the way back]
      doubleUp: 0, // after a kill two chambers go off with one pull
    },
    units: {
      toyShotgun: [
        ['ToyShotgunPelletCount', 'ToyShotgunDamage', 'ToyShotgunHalfAngleDeg', 'ToyShotgunBeatS', 'ToyShotgunRoundCount'],
        1,
        [
          'Your first hit of a magazine turns the pistol into a copy of his gun for one magazine. A shotgun: pellets',
          'damage of one',
          'half the angle of the fan',
          'seconds between shots',
          'shells',
        ],
      ],
      toySmg: [
        ['ToySmgPelletCount', 'ToySmgDamage', 'ToySmgHalfAngleDeg', 'ToySmgBeatS', 'ToySmgRoundCount'],
        1,
        ['A copy of an SMG or an assault rifle: bullets a shot', 'damage', 'half the angle of the fan', 'seconds between shots', 'rounds'],
      ],
      toyRifle: [
        ['ToyRiflePelletCount', 'ToyRifleDamage', 'ToyRifleHalfAngleDeg', 'ToyRifleBeatS', 'ToyRifleRoundCount'],
        1,
        ['A copy of a rifle: bullets a shot', 'damage', 'half the angle of the fan', 'seconds between shots', 'rounds'],
      ],
      toyMore: [
        ['ToyShotgunPushCm', 'ToySmgStreamShare'],
        [100, 1],
        [
          'The copy can do one thing his gun can’t: the shotgun shoves this far and the rifle goes through everybody',
          'the SMG has two streams, each with this share of the damage',
        ],
      ],
      toyKeep: [
        ['ToyKeepCount', 'ToySetShare'],
        1,
        [
          'So many different copies stay in your coat, and every reload pulls out the next one. You lose them when you die',
          'with a full set every copy does this much more',
        ],
      ],
      toyLaugh: [
        ['ToyLaughS', 'ToyLaughCm'],
        [1, 100],
        ['The man you copy laughs so long that he can’t shoot or walk', 'and so does everybody this close to him'],
      ],
      toyReal: ['ToyRealShare', 1, 'A kill with a copy gives you his real gun for one magazine, half full and this much stronger'],
      rolling: [
        ['BallDamageShare', 'BallRadiusCm', 'BallSizeMax'],
        [1, 100, 1],
        ['Every hit makes the next round this much stronger', 'and this much thicker on every side', 'so many times. A miss and it starts again'],
      ],
      rollThrough: [
        ['BallRollDamage', 'BallRollSpeedCmS', 'BallRollCm'],
        [1, 100, 100],
        ['At its biggest the next round is a ball that rolls through everybody for this', 'how fast', 'how far'],
      ],
      rollHome: [
        ['BallHomeSpeedCmS', 'BallHomeDamage'],
        [100, 1],
        ['After a miss the ball rolls back to you this fast and keeps its size', 'whoever stands in the way takes this and stumbles'],
      ],
      rollAlong: [
        ['BallTakeSize', 'BallTakeCm', 'BallTakeDamage', 'BallTakeLeft'],
        [1, 100, 1, 1],
        [
          'From this size on the ball takes him along',
          'this far',
          'whoever they roll into takes this and rolls along',
          'after that the ball has this size',
        ],
      ],
      boxing: [
        ['GloveCm', 'GloveDamage', 'GloveShoveCm', 'GloveCooldownS'],
        [100, 1, 100, 1],
        [
          'Pull the trigger with an enemy this close and a boxing glove on a spring hits him',
          'for this',
          'and throws him back this far',
          'until it is ready again',
        ],
      ],
      boxTwo: [
        ['GloveSecondDelayS', 'GloveSecondShoveCm'],
        [1, 100],
        ['A second glove comes so much later, for the next man or for the same', 'and throws him this far'],
      ],
      boxGrab: [
        ['GloveGrabCm', 'GloveGrabS'],
        [100, 1],
        [
          'The glove sticks to him from this far away and pulls him to you',
          'he hangs in front of your gun for so long, and stops the rounds of his friends',
        ],
      ],
      boxWind: [
        ['GloveWindRoundCount', 'GloveWindShoveCm', 'GloveWindDamage'],
        [1, 100, 1],
        [
          'Every round you fire winds the spring; so many and it is full',
          'then he flies this far',
          'and takes this much more, just like whoever he flies into',
        ],
      ],
      boxKO: [
        ['PunchKnockoutCount', 'PunchKnockoutS', 'GloveCooldownShare'],
        1,
        [
          'So many punches on the same man and he is out',
          'with no more than this between two of them',
          'the glove is ready again in this share of its time',
        ],
      ],
      afterYou: [
        ['SwapHoldS', 'SwapWrongWayS', 'SwapMarkShare'],
        1,
        [
          'Hold the trigger this long and let go: the hit swaps your places',
          'he looks the wrong way for so long, and his friends shoot at him',
          'and takes this much more',
        ],
      ],
      afterGift: [
        ['SwapGiftDamage', 'SwapGiftCm'],
        [1, 100],
        ['Where you stood lies a present that goes off half a second later', 'this wide'],
      ],
      afterAll: ['SwapAllCm', 100, 'Everybody this close to him changes places too'],
      afterVisit: ['SwapVisitS', 1, 'After so long the swap undoes itself, and he is dizzy for a second'],
      afterHat: ['SwapDisguiseS', 1, 'After a swap you wear his helmet and nobody shoots at you for so long'],
      wanted: [
        ['WantedShareCm', 'WantedRoundCount'],
        [100, 1],
        [
          'The first man a full magazine hits is wanted: his death is paid to whoever did it and to every friend this close to him',
          'in rounds, straight into the magazine',
        ],
      ],
      gunShouts: ['DuckCooldownS', 1, 'The gun shouts DUCK! and the round that would hit you goes over your head, once in so long'],
      sayBang: [
        ['ShoutCm', 'ShoutDuckS'],
        [100, 1],
        ['A reload from empty: you shout BANG! and whoever you look at this close', 'ducks for so long and can’t shoot'],
      ],
      bungee: [
        ['CordCm', 'CordDamage'],
        [100, 1],
        [
          'The first round of a full magazine ties you to the street with a cord this long, and a reload pulls you back',
          'whoever stands in the way takes this and falls over',
        ],
      ],
      jar: [
        ['JarCoinDamage', 'JarCoinMax'],
        1,
        ['Every miss puts a coin in the jar, and the next hit smashes it: extra damage for each coin', 'so many fit in'],
      ],
      stare: [
        ['StareS', 'StareScaredS'],
        1,
        ['Your pointer on him this long without a shot, with an empty gun too, and he drops his gun', 'and needs so long to pick it up again'],
      ],
      seventh: [
        ['MiddlePelletCount', 'MiddlePelletDamage', 'MiddleHalfAngleDeg', 'MiddlePushCm'],
        [1, 1, 1, 100],
        [
          'The reload key with rounds left fires a shotgun shell first, once a magazine: pellets',
          'damage of one',
          'half the angle of the fan',
          'how far it shoves them',
        ],
      ],
      showOff: [
        ['SpinTurnDeg', 'SpinDamageShare'],
        1,
        ['After a kill the next round turns this far to the enemy closest to your pointer', 'and does this much more'],
      ],
      yoyo: [
        ['ThrownCordShare', 'ThrownBackDamage'],
        1,
        [
          'The thrown pistol always comes back on its cord; after a miss it holds this share of a magazine',
          'and whoever it meets on the way back takes this',
        ],
      ],
      doubleUp: ['ChamberDouble', 1, '1: after a kill two chambers go off with one pull'],
    },
    cost: {
      lines: (g, n, shots) =>
        (g.toyShotgun ? 2 : 0) + // the copied shotgun has seven pellets, but only one magazine in three
        (g.toyMore ? 1 : 0) +
        (g.rollAlong ? 0.5 : 0) +
        (g.rollThrough ? 1 : 0) +
        (g.boxing ? 1 : 0) +
        (g.boxTwo ? 0.5 : 0) +
        (g.sayBang ? 1 / shots : 0) +
        (g.seventh ? g.seventh[0] / shots : 0) +
        (g.gunShouts ? 0.2 : 0),
      things: (g) =>
        (g.afterYou ? 1 : 0) + (g.rolling ? 1 : 0) + (g.afterGift ? 1 : 0) + (g.bungee ? 1 : 0) + (g.boxGrab ? 1 : 0) + (g.wanted ? 1 : 0),
    },
    live: {
      // the ball at its biggest: through everybody, up to a wall
      piBall(W, b, dt) {
        const m = b.v * dt,
          w = meet(W.walls, b.x, b.y, Math.cos(b.a), Math.sin(b.a), m + b.r * 0.6),
          l = w ? Math.max(0, w.t - b.r * 0.6) : m,
          x = b.x + Math.cos(b.a) * l,
          y = b.y + Math.sin(b.a) * l;
        for (const f of live(W))
          if (!b.had.has(f) && off(f, b.x, b.y, x, y) < BODY + b.r) {
            b.had.add(f);
            const s = Math.sign(turn(to(b, f) - b.a)) || 1;
            say(W, b.had.size > 2 ? 'STRIKE!' : 'KLONK!', f.x, f.y, 44 + 8 * b.had.size);
            W.harm(f, b.d, b.a, true, 'blast');
            W.fling(f, b.a + s * 1.1, 1.6);
            W.hold(f, 0.5);
            b.r = Math.min(0.75, b.r + 0.08);
            W.sum.hits++;
          }
        b.x = x;
        b.y = y;
        b.gone += l;
        if (w) say(W, 'DOOM!', b.x, b.y, 50);
        return !w && b.gone < b.far;
      },
      // the ball that missed comes back over the street, past everybody's ankles
      piBack(W, b, dt) {
        const me = W.me,
          a = to(b, me),
          d = near(b, me),
          m = Math.min(d, b.v * dt),
          x = b.x + Math.cos(a) * m,
          y = b.y + Math.sin(a) * m;
        for (const f of live(W))
          if (!b.had.has(f) && !f.car && off(f, b.x, b.y, x, y) < BODY + b.r) {
            b.had.add(f);
            say(W, 'OOF!', f.x, f.y, 36);
            W.harm(f, W.g.rollHome ? W.g.rollHome[1] : 10, a);
            f.trip = 0.6;
            f.tripT = W.t + 1;
          }
        b.x = x;
        b.y = y;
        if (d - m > 0.5) return W.t - b.t < 4;
        const q = W.trick;
        if (b.n > (q.ball || 0)) {
          q.ball = b.n;
          say(W, 'TOK!', me.x, me.y + 0.8, 40);
        }
        return false;
      },
      // somebody rolls along with the ball, and takes others with him
      piRide(W, r, dt) {
        const m = Math.min(r.left, r.v * dt),
          l = Math.min(m, until(W, r, r.a, m + 0.3)),
          bump = l < m - 1e-4;
        r.x += Math.cos(r.a) * l;
        r.y += Math.sin(r.a) * l;
        r.left -= m;
        r.turn += l / r.r;
        for (const f of live(W))
          if (!f.car && !r.men.includes(f) && r.men.length < 4 && near(f, r) < r.r + BODY + 0.15) {
            say(W, 'AND YOU!', f.x, f.y, 40);
            W.harm(f, r.d, r.a);
            if (f.hp > 0) r.men.push(f);
          }
        const end = r.left <= 1e-3 || bump;
        r.men = r.men.filter((f, i) => {
          const gone = f.dead || f.hp <= 0,
            p = r.turn + (i * 2 * PI) / Math.max(2, r.men.length);
          if (!gone) {
            f.x = r.x + Math.cos(r.a) * Math.sin(p) * r.r * 0.9;
            f.y = r.y + Math.sin(r.a) * Math.sin(p) * r.r * 0.9;
            f.z = (1 - Math.cos(p)) * r.r * 0.8;
            f.handsUp = 1;
            W.hold(f, 0.1);
          }
          if (gone || end) {
            f.z = 0;
            f.handsUp = 0;
            if (f.post) f.post = [f.x, f.y];
            W.push(f);
            if (!gone) W.hold(f, 0.8);
          }
          return !gone;
        });
        if (bump && r.men.length) {
          say(W, 'SPLAT!', r.x, r.y, 56);
          for (const f of r.men) W.harm(f, r.d, r.a);
        }
        return !end && r.men.length > 0;
      },
      // the pistol on its cord, on the way home
      piYo(W, p, dt) {
        const me = W.me,
          a = to(p, me),
          d = near(p, me),
          m = Math.min(d, 19 * dt),
          x = p.x + Math.cos(a) * m,
          y = p.y + Math.sin(a) * m;
        for (const f of live(W))
          if (!p.had.has(f) && off(f, p.x, p.y, x, y) < BODY + 0.2) {
            p.had.add(f);
            say(W, 'BONK!', f.x, f.y, 40);
            W.harm(f, W.g.yoyo ? W.g.yoyo[1] : 15, a);
            W.hold(f, 0.4);
          }
        p.x = x;
        p.y = y;
        if (d - m > 0.6) return W.t - p.t < 3;
        say(W, 'TWANG!', me.x, me.y + 0.8, 40);
        return false;
      },
      // two men who change places: a quarter of a second in the air, one high and one low
      piHop(W, h) {
        const u = Math.min(1, (W.t - h.t) / 0.24),
          e = u * u * (3 - 2 * u);
        for (const { o, from, to: p } of h.list) {
          const out = o === W.me ? !!o.dead : o.dead || o.hp <= 0;
          o.z = out || u >= 1 ? 0 : Math.sin(u * PI) * (o === W.me ? 1.7 : 0.6);
          if (out) continue;
          o.x = from[0] + (p[0] - from[0]) * e;
          o.y = from[1] + (p[1] - from[1]) * e;
          if (u >= 1) W.push(o);
        }
        return u < 1;
      },
      // the present on your old spot
      piGift(W, p) {
        if (W.t - p.t < 0.5) return true;
        const g = W.g.afterGift;
        if (!g) return false;
        boom(W, W.g, p.x, p.y, { r: g[1], d: g[0], fling: 1.6 });
        W.fx.push({ kind: 'piConfetti', t: W.t, x: p.x, y: p.y });
        say(W, 'SURPRISE!', p.x, p.y + 0.4, 58);
        return false;
      },
      // the cord between you and the spot where you fired your first round
      piCord(W, c) {
        return W.trick.cord === c && !W.me.dead;
      },
      // only for the drawing: what you carry around (the ball on the muzzle, the jar, the copies on your belt)
      piKit: (W) => !W.me.dead,
      // a round that goes over your head
      piOver: (W, b, dt) => {
        b.x += Math.cos(b.a) * b.v * dt;
        b.y += Math.sin(b.a) * b.v * dt;
        return W.t - b.t < 0.35;
      },
    },
    hooks: {
      pellet(W, g, p) {
        const q = W.trick;
        if (g.rolling) {
          const n = Math.min(q.ball || 0, g.rolling[2]);
          q.shotBall = n;
          p.dmg *= 1 + g.rolling[0] * n;
          p.fat = (p.fat || 0) + g.rolling[1] * n;
        }
        if (g.showOff && q.proud) {
          // the gun is still warm from the spin: this one finds somebody
          const at = { x: W.point[0], y: W.point[1] },
            f = nearest(W, at, 99, (z) => sees(W, W.me, z) && Math.abs(turn(to(p, z) - p.a)) < (g.showOff[0] * PI) / 180);
          if (f && !p.li && p.np === 1) {
            const s = to(p, f) - p.a;
            p.a += turn(s);
          }
          p.dmg *= 1 + g.showOff[1];
          q.proudShot = 1;
        }
      },
      shoot(W, g) {
        const q = W.trick,
          me = W.me;
        if (g.rollThrough && (q.ball || 0) >= g.rolling[2]) {
          const [d, v, far] = g.rollThrough;
          W.things.push({
            kind: 'piBall',
            x: me.x + Math.cos(me.aim) * 0.9,
            y: me.y + Math.sin(me.aim) * 0.9,
            a: me.aim,
            v,
            d: (d * g.dmg) / 13,
            far,
            r: ballR(g.rolling[2]) + 0.08,
            gone: 0,
            had: new Set(),
            t: W.t,
          });
          T.kit.flash(W, g);
          say(W, 'RUMBLE!', me.x + 0.9, me.y + 0.6, 50);
          q.ball = 0;
          return true;
        }
        return false;
      },
      rays(W, g, rays) {
        const q = W.trick;
        q.clanged = 0;
        q.shut = null;
        for (const o of rays)
          for (const h of o.hits)
            if (h.shut !== undefined) {
              q.clanged = 1;
              q.shut = h.f;
            }
      },
      got(W, g, got) {
        const q = W.trick,
          u = W.gun;
        if (g.toyShotgun && got.size && (!q.toy || g.toyKeep)) {
          const f = [...got.keys()][0],
            k = his(f);
          if (!q.toy) q.snap = f;
          else if (!q.bag.includes(k)) {
            q.bag.push(k);
            W.fx.push({ kind: 'piTake', t: W.t, x: f.x, y: f.y, toy: k });
            say(W, q.bag.length >= g.toyKeep[0] ? 'FULL SET!' : 'MINE TOO!', f.x, f.y, q.bag.length >= g.toyKeep[0] ? 60 : 44);
          }
        }
        if (g.wanted && got.size && u.fill === 0 && !live(W).some((f) => f.wanted)) {
          const f = [...got.keys()].find((z) => !z.car && z.hp > got.get(z));
          if (f) {
            f.wanted = W.t;
            say(W, 'WANTED!', f.x, f.y, 42);
          }
        }
      },
      after(W, g, rays, got) {
        const q = W.trick,
          me = W.me,
          u = W.gun;
        if (g.rolling && rays.length) {
          const max = g.rolling[2],
            n = q.shotBall || 0,
            o = rays[0],
            f = [...got.keys()].find((z) => z.hp > 0 && !z.car);
          W.fx.push({ kind: 'piRoll', t: W.t, pts: o.pts, r: ballR(n), hit: got.size > 0 });
          if (got.size) q.ball = Math.min(max, n + 1);
          else if (!q.clanged) {
            if (g.rollHome && n > 1 && !W.things.some((t) => t.kind === 'piBack')) {
              const e = o.pts[o.pts.length - 1],
                l = Math.min(13, Math.hypot(e[0] - me.x, e[1] - me.y));
              if (l > 1.5)
                W.things.push({
                  kind: 'piBack',
                  x: me.x + Math.cos(me.aim) * (l - 0.3),
                  y: me.y + Math.sin(me.aim) * (l - 0.3),
                  v: g.rollHome[0],
                  n,
                  r: ballR(n),
                  had: new Set(),
                  t: W.t,
                });
            } else if (n > 2) say(W, 'pfff', me.x + 0.8, me.y + 0.5, 34);
            q.ball = 0;
          }
          if (g.rollAlong && f && n >= g.rollAlong[0]) {
            const a = to(me, f);
            W.things.push({ kind: 'piRide', x: f.x, y: f.y, a, v: 9, left: g.rollAlong[1], d: g.rollAlong[2], r: 0.55, turn: 0, men: [f], t: W.t });
            say(W, 'WHOA-OA!', f.x + 1.3, f.y - 0.6, 54);
            q.ball = g.rollAlong[3];
          }
        }
        if (g.jar && rays.length) {
          const f = [...got.keys()].find((z) => z.hp > 0) || [...got.keys()][0];
          if (f && q.jar) {
            // smash! Everything you ever paid is for him
            W.fx.push({ kind: 'piJar', t: W.t, x: f.x, y: f.y, n: q.jar });
            say(W, q.jar > 2 ? 'KER-CHING!' : 'CHING!', f.x, f.y, 40 + 6 * q.jar);
            W.harm(f, g.jar[0] * q.jar, me.aim, false, 'blast');
            q.jar = 0;
          } else if (!got.size && !q.clanged && (q.jar || 0) < g.jar[1]) {
            q.jar = (q.jar || 0) + 1;
            q.jarT = W.t;
            talk(W, ['#@!', '%&#!', '@#$%!'][q.jar % 3], me);
          }
        }
        if (g.boxWind) {
          q.notch = Math.min(g.boxWind[0], (q.notch || 0) + 1);
          if (q.notch === g.boxWind[0] && q.wound !== 1) {
            q.wound = 1;
            say(W, 'KRRR-CLICK!', me.x, me.y + 0.8, 36);
          } else if (q.notch < g.boxWind[0]) q.wound = 0;
        }
        if (g.afterYou && q.ay && q.ay.go === 2) {
          const f = [...got.keys()].find((z) => !z.car && z.hp > 0) || (q.shut && q.shut.hp > 0 ? q.shut : null);
          if (f && !q.visit) trade(W, f);
        }
        if (g.bungee && !q.cord && u.left >= g.mag && !g.toyNow) {
          q.cord = { kind: 'piCord', x: me.x, y: me.y, t: W.t };
          W.things.push(q.cord);
        }
      },
      clock(W, g) {
        const q = W.trick,
          u = W.gun;
        if (q.ay) q.ay.go = q.ay.t = 0;
        if (q.realFrom) {
          // his real gun jumps into your hand
          const f = q.realFrom;
          q.realFrom = q.snap = null;
          W.fx.push({ kind: 'piTake', t: W.t, x: f.x, y: f.y, toy: his(f), real: 1 });
          toy(W, his(f), 1);
          say(W, 'THE REAL ONE!', W.me.x, W.me.y + 0.9, 50);
        } else if (q.snap) {
          const f = q.snap,
            k = his(f);
          q.snap = null;
          if (g.toyKeep) {
            q.bag = q.bag || [];
            if (!q.bag.includes(k)) q.bag.push(k);
          }
          W.fx.push({ kind: 'piTake', t: W.t, x: f.x, y: f.y, toy: k });
          toy(W, k);
          say(W, 'SAME!', W.me.x, W.me.y + 0.9, 54);
          if (g.toyLaugh)
            for (const z of live(W))
              if (!z.car && (z === f || (near(z, f) < g.toyLaugh[1] && sees(W, f, z)))) {
                W.hold(z, g.toyLaugh[0]);
                W.quiet(z, g.toyLaugh[0]);
                z.laugh = W.t + g.toyLaugh[0];
                z.laughT = W.t;
              }
        }
        if (q.proudShot) q.proud = q.proudShot = 0;
        if (q.doubled) {
          q.doubled = 0;
          u.wait = Math.max(u.wait, 0.12);
        } else if (g.doubleUp && q.twoNow && !u.load) {
          // the next chamber goes off right behind this one
          q.twoNow = 0;
          q.doubled = 1;
          u.wait = 0.05;
          q.second = 1;
          say(W, 'AND THIS!', W.me.x, W.me.y + 0.9, 46);
        }
      },
      reload(W, g, left) {
        const q = W.trick,
          me = W.me,
          dry = left < g.eat;
        if (g.sayBang && dry) {
          const fs = live(W).filter((f) => !f.car && near(f, me) < g.sayBang[0] && Math.abs(turn(to(me, f) - me.aim)) < 1 && sees(W, me, f));
          talk(W, 'BANG!', me, { big: 1, a: me.aim });
          for (const f of fs) {
            W.hold(f, g.sayBang[1]);
            W.quiet(f, g.sayBang[1] + 0.2);
            f.scared = W.t + g.sayBang[1];
          }
        }
        if (g.gunShouts && dry && W.luck() < 0.35) talk(W, SAY.dry[Math.floor(W.luck() * SAY.dry.length)], me, { gun: 1 });
        if (g.bungee && q.cord) snap(W, g);
        q.sevenT = 0;
      },
      loaded(W, g) {
        const q = W.trick,
          u = W.gun;
        if (!q.toy) return;
        const extra = Math.max(0, u.left - W.g.mag),
          i = q.bag ? q.bag.indexOf(q.toy) : -1,
          next = q.bag && q.bag.length ? q.bag[(i + 1) % q.bag.length] : null;
        untoy(W);
        if (next && W.g.toyKeep) {
          toy(W, next);
          u.wait = 0;
        } else {
          u.left = W.g.mag;
          u.fresh = true;
        }
        u.left += extra;
      },
      // R with rounds in it: the shell in the middle goes first
      press(W, g) {
        const q = W.trick,
          me = W.me;
        if (!g.seventh || q.sevenT) return false;
        q.sevenT = 1;
        const [n, d, fan, push] = g.seventh;
        say(W, 'SEVEN!', me.x + 0.6, me.y + 0.9, 58);
        const spread = {
          ...g,
          pellets: n,
          dmg: (d * g.dmg) / 38,
          fan,
          full: 6,
          end: 13,
          min: 0.2,
          reach: 16,
          pierce: 0,
          bounce: 0,
          fat: 0,
          first: 0,
          last: 0,
          lines: [[0, 0]],
          gap: 1,
        };
        fire(W, spread, { x: me.x, y: me.y, a: me.aim, k: 1 });
        for (const f of live(W)) if (f.took && f.took[0] === W.t) W.fling(f, to(me, f), push);
        W.fx.push({ kind: 'piSeven', t: W.t, x: me.x, y: me.y, a: me.aim });
        if (g.wheelPick) W.gun.wait = 0.4;
        else {
          W.reload(g, true);
          q.sevenT = 1;
        }
        return true;
      },
      waits(W) {
        const g = W.g,
          s = W.trick.ay;
        return !!(g.afterYou && s && !s.go && (W.auto ? s.t > 0 : true));
      },
      must: (W) => !!(W.g.afterYou && W.trick.ay && W.trick.ay.go),
      choose(W) {
        const g = W.g,
          q = W.trick,
          s = q.ay;
        if (g.afterYou && s && s.t > 0 && s.f && s.f.hp > 0 && sees(W, W.me, s.f)) {
          W.point = [s.f.x, s.f.y];
          return to(W.me, s.f);
        }
        if (q.grab && q.grab.f.hp > 0) {
          W.point = [q.grab.f.x, q.grab.f.y];
          return to(W.me, q.grab.f);
        }
        return undefined;
      },
      // for a moment they shoot at whoever stands where you stood
      bait: (W, f) => (W.trick.you && W.trick.youT > W.t && W.trick.you !== f && W.trick.you.hp > 0 ? W.trick.you : null),
      block(W, b, x, y) {
        const g = W.g,
          q = W.trick,
          me = W.me;
        if (b.mine) return false;
        if (q.grab && q.grab.f.hp > 0 && off(q.grab.f, b.x, b.y, x, y) < BODY + 0.12) {
          // he is in the way now
          say(W, 'STOP! IT’S ME!', q.grab.f.x, q.grab.f.y, 34);
          W.harm(q.grab.f, b.d * 2, b.a);
          return true;
        }
        if (g.gunShouts && !me.dead && !(q.duckT > W.t)) {
          const far = Math.hypot(b.x - me.x, b.y - me.y);
          if (far < 2.4 && off(me, b.x, b.y, b.x + Math.cos(b.a) * 4, b.y + Math.sin(b.a) * 4) < BODY) {
            q.duckT = W.t + g.gunShouts;
            q.ducks = W.t;
            talk(W, 'DUCK!', me, { gun: 1, big: 1 });
            W.things.push({ kind: 'piOver', x: b.x, y: b.y, a: b.a, v: b.v, t: W.t });
            return true;
          }
        }
        return false;
      },
      kill(W, f) {
        const g = W.g,
          q = W.trick,
          me = W.me;
        f.z = 0;
        f.handsUp = 0;
        if (g.toyReal && q.toy && !f.car) q.realFrom = f;
        if (g.wanted && f.wanted) {
          f.wanted = 0;
          q.paid = 1;
          W.fx.push({ kind: 'piCoins', t: W.t, x: f.x, y: f.y });
          say(W, 'REWARD!', f.x, f.y, 52);
        }
        if (g.gunShouts && !f.car && W.luck() < 0.4) talk(W, SAY.kill[Math.floor(W.luck() * SAY.kill.length)], me, { gun: 1 });
        if (g.showOff) {
          q.proud = 1;
          q.spinT = W.t;
        }
        if (g.doubleUp) q.twoNow = 1;
      },
      // somebody flies back from a punch: into the wall (that is `wallHit`), or into a friend
      shoved(W, f) {
        if (!f.boxBig || W.t - f.boxed > 0.6) return;
        for (const o of live(W))
          if (!f.bumped.has(o) && !o.car && near(o, f) < BODY * 2 + 0.1) {
            f.bumped.add(o);
            say(W, 'KLONK!', o.x, o.y, 48);
            W.harm(o, f.boxBig, to(f, o));
            W.hold(o, 0.9);
            W.fling(o, to(f, o), 1);
          }
      },
      died(W) {
        const q = W.trick;
        if (q.toy) {
          untoy(W);
          full(W, W.g);
        }
        Object.assign(q, { bag: null, ball: 0, notch: 0, jar: 0, stare: null, visit: null, grab: null, cord: null, proud: 0 });
        W.me.z = 0;
      },
      step(W, dt, input = {}) {
        const g = W.g,
          q = W.trick,
          me = W.me,
          u = W.gun;
        if (g.toyKeep && !q.bag) q.bag = [];
        if (
          (g.toyShotgun || g.rolling || g.boxing || g.jar || g.stare || g.showOff || g.afterYou) &&
          !me.dead &&
          !W.things.some((o) => o.kind === 'piKit')
        )
          W.things.push({ kind: 'piKit', x: me.x, y: me.y, t: W.t });
        // down goes the head, and up again
        if (g.gunShouts) me.z = q.ducks && W.t - q.ducks < 0.36 ? -0.5 * Math.sin(((W.t - q.ducks) / 0.36) * PI) : 0;
        for (const f of W.foes)
          if (f.scared) {
            const l = f.scared - W.t;
            f.z = l > 0 && !f.dead ? -0.42 * Math.min(1, l * 8) : 0;
            f.handsUp = l > 0 && !f.dead ? 1 : 0;
            if (l <= 0 || f.dead) f.scared = 0;
          }
        if (q.paid && !q.throw) {
          q.paid = 0;
          if (u.load > 0 || u.left < g.eat) full(W, g);
          u.left = Math.max(u.left, Math.min(g.mag, (u.left || 0) + g.wanted[1]));
        }
        let goal = null; // where the soldier who plays by himself wants to go
        // ---- who blinks first
        if (g.stare) {
          const p = { x: W.point[0], y: W.point[1] },
            f = me.dead ? null : nearest(W, p, 1.3, (z) => !z.car && !(z.meek > W.t - 1.5) && sees(W, me, z));
          if (!f || W.sum.shots !== q.stareN) q.stare = null;
          else if (!q.stare || q.stare.f !== f) q.stare = { f, t: W.t };
          else if (W.t - q.stare.t > g.stare[0]) {
            q.stare = null;
            f.meek = W.t + g.stare[1];
            W.quiet(f, g.stare[1]);
            W.fx.push({ kind: 'piDrop', t: W.t, x: f.x, y: f.y, a: f.aim ?? to(f, me), life: g.stare[1], f });
            talk(W, ['N-NOT ME!', 'I GIVE UP!', 'MUMMY!'][f.slot % 3], f, { up: 1 });
          }
          q.stareN = W.sum.shots;
        }
        for (const f of W.foes)
          if (f.meek) {
            f.handsUp = f.meek > W.t && !f.dead ? 1 : 0;
            if (!f.handsUp) f.meek = 0;
          }
        // ---- the glove
        if (g.boxing && !me.dead) {
          const reach = g.boxGrab ? g.boxGrab[0] : g.boxing[0],
            ready = W.t - (q.punchT ?? -9) > g.boxing[3] * (g.boxKO ? g.boxKO[2] : 1) && !q.grab,
            down = W.auto ? W.trigger : input.fire,
            f = nearest(W, me, reach + (W.auto ? 2.6 : 0), (z) => sees(W, me, z) && (W.auto || Math.abs(turn(to(me, z) - me.aim)) < 0.7)),
            full1 = !g.boxWind || (q.notch || 0) >= g.boxWind[0] || (f && near(me, f) < 2.2);
          if (f && ready && down && near(me, f) < reach && full1) {
            punch(W, f);
            if (g.boxTwo) q.second2 = { t: W.t + g.boxTwo[0], had: f };
            u.wait = Math.max(u.wait, 0.16);
          } else if (f && ready && W.auto && full1) goal = f;
          if (q.second2 && W.t >= q.second2.t) {
            const had = q.second2.had;
            q.second2 = null;
            const o =
              nearest(W, me, reach + 0.6, (z) => z !== had && sees(W, me, z)) || (had.hp > 0 && near(had, me) < 6.5 && sees(W, me, had) ? had : null);
            if (o) punch(W, o, { left: 1, far: g.boxTwo[1] });
          }
          if (q.grab) {
            const f1 = q.grab.f,
              d = near(f1, me);
            if (f1.hp <= 0 || W.t > q.grab.until) {
              if (f1.hp > 0) {
                W.fling(f1, to(me, f1), 1.8);
                if (f1.post) f1.post = [f1.x, f1.y];
              }
              q.grab = null;
              q.punchT = W.t;
            } else {
              // he hangs in front of your gun and goes where it goes
              const l = d > 1.35 ? Math.max(1.25, d - 14 * dt) : 1.25,
                a = d > 1.6 ? to(me, f1) : me.aim,
                free = Math.min(l, until(W, me, a, l + 0.4));
              f1.x = me.x + Math.cos(a) * free;
              f1.y = me.y + Math.sin(a) * free;
              f1.px = f1.py = 0;
              W.push(f1);
            }
          }
        }
        // the bare hand counts along in a title fight
        if (g.boxKO && me.jab === W.t && W.last && q.jabbed !== W.t) {
          q.jabbed = W.t;
          count(W, W.last);
        }
        if (q.ko) {
          const f = q.ko;
          q.ko = null;
          if (f.hp > 0) {
            W.fx.push({ kind: 'piBell', t: W.t, x: f.x, y: f.y });
            say(W, 'K.O.!', f.x, f.y, 74);
            W.harm(f, 200, to(me, f), false, 'blast');
          }
        }
        // ---- after you
        if (g.afterYou) {
          const s = q.ay || (q.ay = { t: 0, go: 0, next: W.t + 0.5, f: null });
          if (W.auto) {
            if (!s.go) {
              if (s.t > 0) {
                if (!s.f || s.f.hp <= 0 || !sees(W, me, s.f) || u.load > 0) s.t = 0;
                else {
                  s.t += dt;
                  if (s.t >= g.afterYou[0] && Math.abs(turn(to(me, s.f) - me.aim)) < 0.05) s.go = 2;
                }
              } else if (W.t > s.next && u.wait < 0.25 && !u.load && u.left >= g.eat && !me.dead && !q.visit) {
                s.f = wants(W);
                if (s.f) s.t = dt;
                else s.next = W.t + 0.3;
              }
            }
          } else if (input.fire && !me.dead && u.load <= 0) {
            if (!s.go) s.t += dt;
          } else if (s.t > 0 && !s.go) s.go = s.t >= g.afterYou[0] ? 2 : 1;
          // the ones who still take him for you
          if (q.you && W.t < q.youT) {
            for (const b of W.things)
              if (b.kind === 'theirs' && !b.mine && b.from !== q.you && b.t > q.youT - g.afterYou[1] - 0.01) {
                Object.assign(b, { mine: 1, k: b.d * 3 });
                if (!(q.heyT > W.t)) {
                  q.heyT = W.t + 1.5;
                  talk(W, 'HEY! IT’S ME!', q.you, { up: 1 });
                }
              }
          } else q.you = null;
          if (q.visit && W.t >= q.visit.until) {
            const v = q.visit;
            q.visit = null;
            const list = [{ o: me, to: v.home }];
            if (v.f.hp > 0 && Math.hypot(v.f.x - v.home[0], v.f.y - v.home[1]) < 3) {
              list.push({ o: v.f, to: v.his });
              W.quiet(v.f, 1.1);
            }
            hop(W, list);
            if (list[1]) W.hold(v.f, 0.9);
            say(W, 'HOME!', v.home[0], v.home[1] + 0.9, 50);
          }
        }
        // ---- the thrown pistol on a cord: it turns around before it is gone
        if (g.yoyo)
          for (const p of W.things)
            if (p.kind === 'junk' && !p.yo && W.t - p.t < 0.05) {
              // it hit somebody. The new one is in your hand already, and this one comes home
              const f = nearest(W, p, 1.2);
              Object.assign(p, { kind: 'piYo', yo: 1, had: new Set(f ? [f] : []) });
            } else if (p.kind === 'tossed') {
              const l = 17 * dt * 1.5;
              if (!p.yo && (p.gone > 8.5 || meet(W.walls, p.x, p.y, Math.cos(p.a), Math.sin(p.a), l + 0.3))) {
                p.yo = 1;
                p.jumps = 0;
                p.had = new Set();
                p.far = 99;
              }
              p.cord = 1;
              if (p.yo) {
                p.a = to(p, me);
                if (Math.hypot(p.x - me.x, p.y - me.y) < 0.8) {
                  p.kind = 'gone';
                  if (q.throw && !W.things.some((o) => o.kind === 'tossed' && o !== p)) {
                    q.throw = 0;
                    Object.assign(u, { left: Math.max(1, Math.round(g.mag * g.yoyo[0])), back: 0, load: 0, wait: 0.12, noTap: 0, fill: 0 });
                    say(W, 'TWANG!', me.x, me.y + 0.8, 44);
                  }
                }
              }
            }
        if (!W.auto || me.dead) return;
        // ---- what the soldier who plays by himself does with it
        if (g.seventh && !q.sevenT && u.wait < 0.05 && !u.load && u.left < g.mag && u.left > 0) {
          const f = nearest(W, me, u.left < 2 ? 7.5 : 4.2, (z) => sees(W, me, z));
          if (f) {
            me.aim = to(me, f);
            W.point = [f.x, f.y];
            T.press(W, g);
          }
        }
        if (g.bungee && q.cord && !u.load && !goal && Math.hypot(me.x - q.cord.x, me.y - q.cord.y) < g.bungee[0] - 0.3) {
          // with a cord on his belt he dares to go closer
          const f = nearest(W, me, 14, (z) => sees(W, me, z));
          if (f && near(f, me) > 3.2) goal = f;
        }
        const roams = g.boxing || g.bungee || g.afterYou;
        if (goal) walk(W, dt, goal);
        else if (roams && !q.visit && !me.px && !me.py) home(W, dt);
      },
    },
  });
  // the cord pulls you back, and whoever stands in between goes down
  function snap(W, g) {
    const q = W.trick,
      me = W.me,
      c = q.cord,
      l = Math.hypot(c.x - me.x, c.y - me.y);
    q.cord = null;
    if (l < 0.8) return;
    W.fx.push({ kind: 'piSnap', t: W.t, a: [me.x, me.y], b: [c.x, c.y] });
    say(W, 'BOINGGG!', me.x, me.y + 0.8, 54);
    for (const f of live(W))
      if (!f.car && off(f, me.x, me.y, c.x, c.y) < BODY + 0.35) {
        W.harm(f, g.bungee[1], to(me, c));
        W.hold(f, 0.8);
      }
    me.px = c.x - me.x;
    me.py = c.y - me.y;
  }
  void N;
  void duck;

  // ================================================================ the cards
  C.PLACES.legs = C.PLACES.legs || 'Legs';
  C.PLACES.helmet = C.PLACES.helmet || 'Helmet';

  C.add('pistol', {
    amps: [
      {
        id: 'pistol-wanted',
        no: 530,
        name: 'Wanted',
        place: 'sight',
        tags: 'first team',
        play: 'Your first hit hangs a poster over his head. From now on everybody on your side is a bounty hunter.',
        gain: 'The first man a full magazine hits is wanted. Take him down, or let a mate do it, and everybody within 20 m gets two rounds, right into the gun',
        price: 'One poster at a time, and only the first hit hangs it',
        see: 'A yellow poster with his face on it, over his head',
        hear: 'tap-tap, and then ka-ching',
        short: () => 'First hit is WANTED. Reward: 2 rounds',
        build: [B, A],
        from: [],
        ops: [
          ['wanted', 'set', [20, 2]],
          ['soft', 'add', 0.04], // my guess: the range has no friends who fill up too
        ],
      },
      {
        id: 'pistol-big-mouth',
        no: 531,
        name: 'Big mouth',
        place: 'grip',
        tags: 'one',
        show: 'fight',
        play: 'Your pistol talks. Mostly about itself. But now and then it shouts DUCK!, and then you had better.',
        gain: 'Once in five seconds you duck by yourself, and the round that had your name on it goes over your head',
        price: 'It can’t keep a secret: everybody within 10 m hears where you are',
        see: 'A pistol with a face, and speech balloons',
        hear: 'DUCK!… MINE!… FEED ME!',
        short: (b) => `It shouts DUCK! once in ${b.gunShouts} s`,
        build: [B, A],
        from: [],
        ops: [
          ['gunShouts', 'set', 5],
          ['soft', 'add', 0.04], // my guess: on the range a round does only 9
        ],
      },
      {
        id: 'pistol-say-bang',
        no: 532,
        name: 'Say bang',
        place: 'barrel',
        tags: 'reload control',
        show: 'fight',
        play: 'Click. Empty. You point it at him anyway and shout BANG! He falls for it every time.',
        gain: 'Run dry, and everybody in front of you within 10 m ducks for a second and can’t shoot',
        price: 'Only when the gun is really empty',
        see: 'Three men who hold their heads, and nobody fired',
        hear: 'click… “BANG!”',
        short: (b) => `Empty? Shout BANG! and they duck, ${b.sayBang[1]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['sayBang', 'set', [10, 1]],
          ['soft', 'add', 0.03], // my guess: worth more when somebody really wants to run at you
        ],
      },
      {
        id: 'pistol-bungee',
        no: 533,
        name: 'Bungee cord',
        place: 'legs',
        tags: 'moving reload',
        play: 'Your first round nails a cord to the street. You run in, you empty the gun in his face, and your reload pulls you out by the trousers.',
        gain: 'A reload snaps you back to where you fired your first round, up to 6 m. Whoever stands in the way takes 25 and falls over',
        price: 'It pulls you back whether you like it or not',
        see: 'A man on a red rubber cord who flies backwards',
        hear: 'BOINGGG',
        short: (b) => `A reload pulls you back, up to ${b.bungee[0]} m`,
        build: [B, A],
        from: [],
        ops: [['bungee', 'set', [6, 25]]],
      },
    ],
    variants: [
      {
        id: 'copycat',
        no: 534,
        nick: 'Copycat',
        tags: 'group one',
        word: ['PEW!', 'PEW-PEW!'],
        name: 'Copycat',
        play: 'You hit him, and your pistol looks at his gun and thinks: I can do that. Now you hold a tiny shotgun, and it works.',
        gain: 'Your first hit turns the pistol into a toy copy of his gun for one magazine: shotgun, SMG or rifle',
        price: 'The copy is weaker than his, and after it you have a pistol again. You take what he carries, good or bad',
        see: 'A ridiculous little shotgun with a red tip',
        hear: 'SHLIP! pew-pew-pew',
        short: () => 'Hit him: copy his gun for one magazine',
        build: [B, A],
        from: [],
        ops: [
          ['toyShotgun', 'set', [7, 9, 7, 0.7, 3]],
          ['toySmg', 'set', [1, 9, 3.5, 0.08, 18]],
          ['toyRifle', 'set', [1, 45, 0.3, 0.6, 4]],
        ],
      },
      {
        id: 'keep-it-rolling',
        no: 538,
        nick: 'RollingBall',
        tags: 'one hold',
        word: ['TOK!', 'DOK!', 'DOOM!'],
        name: 'Keep it rolling',
        play: 'It starts as a pea. Every hit makes the next one bigger, until you fire a bowling ball out of a pistol. One miss, and it’s a pea again.',
        gain: 'Every hit makes the next ball 9% stronger and 10 cm wider, up to seven times',
        price: 'It starts a quarter weaker, and one miss takes it all away',
        see: 'A yellow ball on the muzzle that grows and grows',
        hear: 'tik, tok, TOK, DOK, DOOM',
        short: (b) => `Every hit: a bigger ball, ${Math.round(b.dmg)} to ${Math.round(b.dmg * (1 + b.rolling[0] * b.rolling[2]))}`,
        build: [B, A],
        from: [],
        ops: [
          ['rolling', 'set', [0.09, 0.05, 7]],
          ['dmg', 'mul', 0.75],
        ],
      },
      {
        id: 'boxing-glove',
        no: 542,
        nick: 'BoxingGlove',
        tags: 'close control',
        show: 'come',
        word: ['POW!', 'TAK!'],
        name: 'Boxing glove',
        play: 'From far away it’s a pistol. From close by there’s a boxing glove on a spring under the barrel, and it has been waiting for this.',
        gain: 'Pull the trigger within 3.5 m: 25 damage, he flies 4 m, and a wall behind him does 35 more. Works with an empty gun too',
        price: 'The spring needs 1.2 seconds, and the bullets do an eighth less',
        see: 'A red glove on a long spring, and somebody in the air',
        hear: 'BOING!',
        short: (b) => `Within ${b.boxing[0]} m: BOING, he flies ${b.boxing[2]} m`,
        build: [B, A],
        from: [],
        ops: [
          ['boxing', 'set', [3.5, 25, 4, 1.2]],
          ['wallHit', 'set', 35],
          ['dmg', 'mul', 0.88],
        ],
      },
    ],
    subs: {
      copycat: [
        {
          id: 'better-than-yours',
          no: 535,
          nick: 'BetterThanYours',
          tags: 'group control',
          name: 'Better than yours',
          play: 'You don’t just copy it. You improve it, and he has to watch.',
          gain: 'The copy does one thing more: the shotgun shoves 2 m, the SMG has two streams, the rifle goes through everybody',
          price: 'It’s still a toy',
          short: () => 'Shotgun shoves, SMG ×2, rifle pierces',
          build: [B],
          from: [],
          ops: [['toyMore', 'set', [2, 0.62]]],
        },
        {
          id: 'collector',
          no: 536,
          nick: 'Collector',
          tags: 'reload magazine',
          name: 'Collector',
          play: 'One of each, please. They hang under your coat, and every reload pulls out the next.',
          gain: 'Three different copies stay under your coat, and every reload takes the next. With the full set each does a fifth more',
          price: 'Die, and the collection is gone',
          see: 'Little guns that dangle from his belt',
          hear: 'clatter',
          short: (b) => `Keep ${b.toyKeep[0]} copies, a full set: +${Math.round(b.toyKeep[1] * 100)}%`,
          build: [B, A],
          from: [],
          ops: [['toyKeep', 'set', [3, 0.2]]],
        },
        {
          id: 'laughing-stock',
          no: 537,
          nick: 'LaughingStock',
          tags: 'control group',
          show: 'fight',
          name: 'Laughing stock',
          play: 'He sees what you’re holding. He laughs. His friends laugh. You don’t.',
          gain: 'The man you copy and everybody within 4 m of him laugh for 1.4 seconds: they can’t walk and can’t shoot',
          price: 'Only at the moment you copy',
          see: 'Four men who hold their bellies',
          hear: 'HA HA HA!',
          short: (b) => `They laugh too hard to shoot, ${b.toyLaugh[0]} s`,
          build: [B, A],
          from: [],
          ops: [['toyLaugh', 'set', [1.4, 4]]],
        },
      ],
      'keep-it-rolling': [
        {
          id: 'bowling-night',
          no: 539,
          nick: 'BowlingNight',
          tags: 'group far',
          name: 'Bowling night',
          play: 'At its biggest it doesn’t fly any more. It rolls, right down the middle of the street, and it doesn’t stop for anybody.',
          gain: 'The biggest ball rolls 16 m through everybody, 55 each, and throws them aside',
          price: 'You can walk out of its way, and after it you start with a pea',
          see: 'A ball as high as your knee, and people flying left and right',
          hear: 'RRRUMBLE… KLONK, KLONK, STRIKE!',
          short: (b) => `The biggest rolls through all: ${b.rollThrough[0]} each`,
          build: [B, A],
          from: [],
          ops: [['rollThrough', 'set', [55, 11, 16]]],
        },
        {
          id: 'along-for-the-ride',
          no: 540,
          nick: 'AlongForTheRide',
          tags: 'control group',
          name: 'Along for the ride',
          play: 'He wanted to stop the ball. Now he’s part of it.',
          gain: 'After five hits in a row the ball takes him along, over and over, for 5 m. Whoever they roll into takes 15 and comes too',
          price: 'After that the ball is a marble again',
          see: 'A ball with arms and legs sticking out',
          hear: 'WHOA-oa-OA-oa',
          short: (b) => `Fifth hit: he rolls along for ${b.rollAlong[1]} m`,
          build: [B, A],
          from: [],
          ops: [['rollAlong', 'set', [4, 5, 15, 1]]],
        },
        {
          id: 'ball-return',
          no: 541,
          nick: 'BallReturn',
          tags: 'reload control',
          show: 'run:door',
          name: 'Ball return',
          play: 'You missed. The ball turns around, rolls back to you, and trips everybody it passes. Good ball.',
          gain: 'After a miss the ball rolls back and keeps its size. On the way it does 12 and trips whoever it meets',
          price: 'Until it is back you fire peas',
          see: 'A ball that comes home over the street like a dog',
          hear: 'rrrrrr… TOK',
          short: () => 'A miss rolls back to you, still big',
          build: [B, A],
          from: [],
          ops: [
            ['rollHome', 'set', [10, 12]],
            ['soft', 'add', 0.06], // my guess: the soldier on the range hardly ever misses
          ],
        },
      ],
      'boxing-glove': [
        {
          id: 'one-two',
          no: 543,
          nick: 'OneTwo',
          tags: 'group close',
          show: 'come',
          name: 'One, two',
          play: 'One for him. Two for whoever is laughing.',
          gain: 'A second glove comes right after: for the next man, or for the same one while he is still in the air, 6 m',
          price: 'Nothing extra from far away',
          short: (b) => `A second glove, ${b.boxTwo[1]} m`,
          build: [B, A],
          from: [],
          ops: [['boxTwo', 'set', [0.22, 6]]],
        },
        {
          id: 'sticky-glove',
          no: 544,
          nick: 'StickyGlove',
          tags: 'control close',
          show: 'fight',
          name: 'Sticky glove',
          play: 'Somebody poured glue on it. Now he hangs in front of your gun, and his friends don’t dare to shoot. Most of them.',
          gain: 'The glove reaches 6 m, pulls him to your muzzle and holds him there for 1.3 seconds. Rounds meant for you hit him',
          price: 'It no longer throws anybody back',
          see: 'A man on a spring, right in front of you',
          hear: 'GLOMP!',
          short: (b) => `Pulls him in from ${b.boxGrab[0]} m: he’s your shield`,
          build: [B, A],
          from: [],
          ops: [['boxGrab', 'set', [6, 1.3]]],
        },
        {
          id: 'haymaker',
          no: 545,
          nick: 'Haymaker',
          tags: 'magazine group',
          show: 'come',
          name: 'Haymaker',
          play: 'Every round you fire winds the spring one notch. Krr. Krr. Krr. Then he comes around the corner.',
          gain: 'Eight rounds and the spring is full: he flies 8 m and takes 30 more, and so does everybody he flies into',
          price: 'Punch too early and it is the plain glove',
          see: 'A glove twice as big, and a man who mows down his friends',
          hear: 'krr, krr, krr… KA-BOINGGG!',
          short: (b) => `${b.boxWind[0]} rounds wind it up: he flies ${b.boxWind[1]} m`,
          build: [B, A],
          from: [],
          ops: [['boxWind', 'set', [8, 8, 30]]],
        },
      ],
    },
    recipes: [
      {
        id: 'yo-yo',
        no: 546,
        nick: 'YoYo',
        tags: 'reload close',
        name: 'Yo-yo',
        need: ['pistol-bungee', 'pocketful'],
        play: 'You tied the cord to the pistol. Throw it, and it always comes home.',
        gain: 'The thrown pistol comes back on its cord and does 20 to whoever it meets. After a miss it is still half full',
        price: '',
        short: () => 'The thrown pistol always comes back',
        build: [B, A],
        from: [],
        ops: [['yoyo', 'set', [0.5, 20]]],
      },
      {
        id: 'title-fight',
        no: 547,
        nick: 'TitleFight',
        tags: 'close one',
        show: 'come',
        name: 'Title fight',
        need: ['pistol-empty-hand', 'boxing-glove'],
        play: 'Left, right, and the bell rings. Somebody counts to ten.',
        gain: 'The third punch on the same man within five seconds is a knockout, hand or glove, and the spring is ready two fifths sooner',
        price: '',
        short: (b) => `${b.boxKO[0] === 3 ? 'Third' : b.boxKO[0] + 'th'} punch on the same man: K.O.`,
        build: [B, A],
        from: [],
        ops: [['boxKO', 'set', [3, 5, 0.6]]],
      },
      {
        id: 'the-real-thing',
        no: 548,
        nick: 'RealThing',
        tags: 'one magazine',
        name: 'The real thing',
        need: ['pistol-finders', 'copycat'],
        play: 'You took him out with a toy. Fair is fair: now you get the real one.',
        gain: 'A kill with the copy puts his real gun in your hand, half full and a fifth stronger. Kill with that and you get the next',
        price: '',
        short: (b) => `Kill with the toy: his real gun, +${Math.round(b.toyReal * 100)}%`,
        build: [B, A],
        from: [],
        ops: [['toyReal', 'set', 0.2]],
      },
    ],
  });

  C.add('revolver', {
    amps: [
      {
        id: 'revolver-swear-jar',
        no: 550,
        name: 'Swear jar',
        place: 'pocket',
        tags: 'one luck',
        show: 'run:open',
        play: 'You miss, you swear, you pay. By the time you hit somebody there’s a lot of money in that jar.',
        gain: 'Every miss puts a coin in the jar, up to five. Your next hit smashes it on his head: 10 extra a coin',
        price: 'You have to miss first',
        see: 'A jar of coins on the gun, and a balloon full of #@!',
        hear: '#@!… plink. #@!… plink. KER-CHING!',
        short: (b) => `Every miss: +${b.jar[0]} for the next hit`,
        build: [B, A],
        from: [],
        ops: [['jar', 'set', [10, 5]]],
      },
      {
        id: 'revolver-staring-contest',
        no: 551,
        name: 'Staring contest',
        place: 'sight',
        tags: 'control reload',
        show: 'fight',
        play: 'You look at him. He looks at you, and then into that very big barrel. He blinks first. He doesn’t know it’s empty.',
        gain: 'Keep your pointer on a man for 0.8 seconds without firing, also while you reload: he drops his gun and stands there with his hands up for 2 seconds',
        price: 'One shot, or one look at somebody else, and it starts again',
        see: 'Two big eyes on the gun, and a man with his hands up',
        hear: '…gulp. Clatter',
        short: (b) => `Aim ${b.stare[0]} s, no shot: he drops his gun`,
        build: [B, A],
        from: [],
        ops: [
          ['stare', 'set', [0.8, 2]],
          ['soft', 'add', 0.03], // my guess: on the range they shoot too little to notice it
        ],
      },
      {
        id: 'revolver-seventh',
        no: 552,
        name: 'Number seven',
        place: 'barrel',
        tags: 'close reload',
        play: 'Everybody counts to six. Under the barrel sits number seven, and it’s a shotgun shell.',
        gain: 'R with rounds left: a shell goes off first, 7 pellets of 9, and they fly back 2.5 m. Then you reload',
        price: 'Once for every time you load',
        see: 'A short fat barrel under the long one, and a wide flash',
        hear: '…five, six, SEVEN!',
        short: (b) => `R with rounds left: a shell first, ${b.seventh[0]}×${b.seventh[1]}`,
        build: [B, A],
        from: [],
        ops: [['seventh', 'set', [7, 9, 13, 2.5]]],
      },
      {
        id: 'revolver-show-off',
        no: 553,
        name: 'Show-off',
        place: 'hand',
        tags: 'one group',
        play: 'He drops. You spin the gun around your finger, blow on it, and don’t even look at the next one.',
        gain: 'After a kill the next round turns up to 35 degrees to the man closest to your pointer and does a quarter more',
        price: 'Only that one round',
        see: 'A revolver that spins like a wheel',
        hear: 'fwip-fwip-fwip… BANG',
        short: (b) => `After a kill the next finds its man, +${Math.round(b.showOff[1] * 100)}%`,
        build: [B, A],
        from: [],
        ops: [['showOff', 'set', [35, 0.25]]],
      },
    ],
    variants: [
      {
        id: 'quick-swap',
        no: 554,
        nick: 'AfterYou',
        tags: 'control hold',
        show: 'fight',
        word: ['BANG!'],
        name: 'After you',
        play: 'You hold the trigger, bow a little, and let go. Now you stand where he stood, and he stands in the middle of your friends, looking the wrong way.',
        gain: 'Hold a moment and let go: the hit swaps your places. For 1.2 seconds he faces the wrong way and takes a third more, and everything that flew at you is for him',
        price: 'You stand where he stood, so look who else is there. You fire when you let go, not before',
        see: 'Two men who change places in a puff of dust',
        hear: 'After you! ZWIP',
        short: (b) => `Hold ${b.afterYou[0]} s, let go: you swap places`,
        build: [B, A],
        from: [],
        ops: [['afterYou', 'set', [0.35, 1.2, 0.35]]],
      },
    ],
    subs: {
      'quick-swap': [
        {
          id: 'mind-the-gap',
          no: 555,
          nick: 'LittleSomething',
          tags: 'trap group',
          show: 'fight',
          name: 'A little something',
          play: 'You left a present on your old spot. He gets there just in time to unwrap it.',
          gain: 'Half a second after the swap the present goes off where he stands now: 30, 2.2 m around',
          price: 'Your friends had better not stand next to it',
          see: 'A box with a red ribbon, and then confetti',
          hear: 'tick-tick… SURPRISE!',
          short: (b) => `A present on your old spot: ${b.afterGift[0]}`,
          build: [B, A],
          from: [],
          ops: [['afterGift', 'set', [30, 2.2]]],
        },
        {
          id: 'all-change',
          no: 556,
          nick: 'AllChange',
          tags: 'group control',
          show: 'fight',
          name: 'Musical chairs',
          play: 'The music stops, and everybody sits on the wrong chair.',
          gain: 'Everybody within 5 m of him changes places too, and they all face the wrong way',
          price: 'You don’t choose who ends up where',
          see: 'A whole group that whirls around',
          hear: 'ALL CHANGE!',
          short: (b) => `All within ${b.afterAll} m swap places too`,
          build: [B, A],
          from: [],
          ops: [['afterAll', 'set', 5]],
        },
        {
          id: 'just-visiting',
          no: 557,
          nick: 'JustVisiting',
          tags: 'moving close',
          show: 'fight',
          name: 'Just visiting',
          play: 'You drop in, you shoot whoever is home, and before anybody finds a chair for you, you are gone.',
          gain: 'After 1.6 seconds the swap undoes itself: you are home, and he stands there dizzy for a second',
          price: 'You go home, whether you’re done or not',
          see: 'The same two men, and back again',
          hear: 'ZWIP… bang-bang… ZWIP',
          short: (b) => `After ${b.afterVisit} s you are home again`,
          build: [B, A],
          from: [],
          ops: [['afterVisit', 'set', 1.6]],
        },
      ],
    },
    recipes: [
      {
        id: 'double-or-nothing',
        no: 558,
        nick: 'DoubleOrNothing',
        tags: 'luck group',
        name: 'Double or nothing',
        need: ['revolver-show-off', 'wild-wheel'],
        play: 'The gun spins on your finger, and when it stops, two surprises stick out of it.',
        gain: 'After a kill two chambers go off with one pull, right after each other',
        price: '',
        short: () => 'A kill: the next pull is two surprises',
        build: [B],
        from: [],
        ops: [['doubleUp', 'set', 1]],
      },
      {
        id: 'poker-face',
        no: 559,
        nick: 'PokerFace',
        tags: 'control one',
        show: 'fight',
        name: 'Poker face',
        need: ['revolver-staring-contest', 'quick-swap'],
        play: 'You stand where he stood, with his helmet on. You look straight ahead. You say nothing. Nobody notices.',
        gain: 'After a swap nobody shoots at you for 2.5 seconds. They think you are him',
        price: '',
        see: 'A helmet in the wrong colour',
        hear: 'hm-hm-hmm…',
        short: (b) => `After a swap they don’t shoot you, ${b.afterHat} s`,
        build: [B, A],
        from: [],
        ops: [['afterHat', 'set', 2.5]],
      },
    ],
  });
  if (node) module.exports = C;
})(typeof self !== 'undefined' ? self : globalThis);
