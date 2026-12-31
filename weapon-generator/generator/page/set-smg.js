// Round 3, the SMG: a gun that blows people up like balloons, one that empties their pockets, one that leaves a cardboard you behind, and one with its rounds on a string.
// First what they do on the firing range, then the cards. The drawings are in art-smg.js. Numbers 440 to 479.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    R = root.RULES || (node && require('../../levels/page/rules.js')),
    C = root.CARDS || (node && require('../../levels/page/cards.js')),
    T = root.TRICKS || (node && require('./tricks.js'));
  if (node) require('./round3.js');
  const { near, to, turn, live, sees, off, say, side, boom, fire, flash, meet, mate, nearest, BODY, PI } = T.kit,
    { B, A } = C.KIT3,
    COS = Math.cos,
    SIN = Math.sin,
    HIS = 8, // rounds an enemy carries on the range
    HIS_LOAD = 2.4; // seconds he needs for a new magazine there

  // ================================================================ small tools
  // flat on his back for a moment. art-smg.js tips him over
  const lie = (W, f, s, a) => {
    if (f.car) return;
    W.hold(f, s);
    f.down = W.t + s;
    f.downT = W.t;
    f.downA = a;
  };
  // his legs do this much less for so long; the strongest one counts
  const drag = (W, f, share, s) => {
    if (f.tripT > W.t + 0.001 && f.trip > share) return;
    f.trip = share;
    f.tripT = Math.max(f.trip === share ? f.tripT || 0 : 0, W.t + s);
  };
  const kinds = (W, k) => W.things.filter((o) => o.kind === k && !o.gone);
  // the doubles have their own list: while a round is in the air the street is being counted, and W.things is empty
  const cards = (W) => (W.trick.cards || []).filter((o) => !o.gone && W.t - o.live < 0.2);
  // the friend next to you. He stands on the range because two cards need one
  const pal = (W) => W.things.find((o) => o.pal);
  function callPal(W) {
    if (pal(W)) return;
    mate(W, {
      pal: 1,
      x: W.me.x - 1.7,
      y: W.me.y - 0.1,
      shots: 0,
      last: 0,
      think(m, dt) {
        const me = W.me,
          d = Math.hypot(me.x - 1.7 - m.x, me.y - 0.1 - m.y);
        m.v = 0;
        if (d > 1.4 || (m.back && d > 0.2)) {
          // he comes along when you walk away
          const a = Math.atan2(me.y - 0.1 - m.y, me.x - 1.7 - m.x),
            l = Math.min(d, 5 * dt);
          m.back = 1;
          m.x += COS(a) * l;
          m.y += SIN(a) * l;
          m.v = 5;
          m.walk += l;
        } else m.back = 0;
        const f = W.last && W.last.hp > 0 && sees(W, m, W.last) ? W.last : nearest(W, m, 20, (z) => sees(W, m, z));
        if (f) m.dir += Math.max(-9 * dt, Math.min(9 * dt, turn(to(m, f) - m.dir)));
        if (m.shots > 0 && f && W.t - m.last > 0.1) {
          m.last = W.t;
          m.shots--;
          const g = W.g;
          m.dir = to(m, f);
          fire(W, { ...g, dmg: m.d, fan: 2, chain: 0, slow: 0, pierce: 0, carry: 0, lines: [[0, 0]] }, { x: m.x, y: m.y, a: m.dir, k: 1 });
        }
        return true;
      },
    });
  }

  // ================================================================ balloon
  // more air in him. At the last hit he goes up
  function pump(W, g, f, n, a) {
    if (f.car || f.hp <= 0 || f.air > W.t) return;
    f.pump = (f.pump || 0) + n;
    f.pumpT = W.t;
    if (f.pump >= g.balloon[0] - 1e-6) up(W, g, f, a);
  }
  function up(W, g, f, a) {
    f.pump = g.balloon[0];
    f.blown = 1;
    f.wind = a;
    f.gum = 0;
    W.float(f, g.balloon[1]);
    say(W, 'FWOOP!', f.x, f.y, 46);
    const q = W.trick;
    if (g.balloonKite && !(q.kite && q.kite.f.blown && q.kite.f.hp > 0)) {
      // this one you keep, on a string
      q.kite = { f, t: W.t, n: 0 };
      f.kite = 1;
      f.air = W.t + 30;
    }
  }
  function pop(W, g, f) {
    if (!f.blown) return;
    const x = f.x,
      y = f.y,
      [, , d0, r, shove] = g.balloon,
      q = W.trick,
      d = f.kite ? g.balloonKite[2] : d0;
    f.blown = f.pump = f.puff = f.kite = 0;
    f.air = 0;
    f.z = 0;
    f.r = BODY;
    if (f.post) f.post = [x, y];
    if (q.kite && q.kite.f === f) q.kite = null;
    say(W, 'POP!', x, y, 62);
    W.fx.push({ kind: 'balloonpop', t: W.t, x, y, r });
    W.harm(f, d, undefined, false, 'blast');
    if (f.hp > 0) lie(W, f, 0.7, W.luck() * 6.28);
    boom(W, g, x, y, { r, d: d * 0.8, soft: 0, fling: shove, not: f });
    if (g.balloonOn) {
      const [m, k] = g.balloonOn;
      for (const o of live(W))
        if (o !== f && !o.car && near(o, { x, y }) < m && sees(W, { x, y }, o)) {
          W.fx.push({ kind: 'air', t: W.t, a: [x, y], f: o });
          pump(W, g, o, g.balloon[0] * k, to({ x, y }, o));
        }
    }
    if (g.balloonParty) {
      const [m, s] = g.balloonParty;
      W.fx.push({ kind: 'confetti', t: W.t, x, y, r: m });
      say(W, 'SURPRISE!', x, y + 0.9, 44);
      for (const o of live(W))
        if (o !== f && !o.car && near(o, { x, y }) < m && sees(W, { x, y }, o)) {
          o.party = W.t + s;
          o.wild = W.t + 0.2 + W.luck() * 0.3;
        }
    }
    if (g.balloonLoad && !g.heat) {
      W.gun.left = Math.max(W.gun.left, Math.min(g.mag, W.gun.left + g.balloonLoad));
      W.fx.push({ kind: 'steal', t: W.t, x, y, n: g.balloonLoad, rain: 1 });
    }
  }
  // the string snaps, and the air goes out where air goes out
  function letGo(W, g) {
    const k = W.trick.kite;
    if (!k || k.fly) return;
    k.fly = W.t;
    k.f.kite = 2;
    k.to = W.point.slice();
    if (W.auto) {
      const f = live(W)
        .filter((z) => z !== k.f && sees(W, k.f, z))
        .sort((a, b) => near(a, W.me) - near(b, W.me))[0];
      if (f) k.to = [f.x, f.y];
    }
    k.a = Math.atan2(k.to[1] - k.f.y, k.to[0] - k.f.x);
    say(W, 'PFFFRRRT!', k.f.x, k.f.y, 46);
  }
  function balloons(W, g, dt) {
    const q = W.trick,
      me = W.me,
      k = q.kite;
    for (const f of live(W)) {
      if (f.air > W.t && f.blown) {
        f.puff = 0;
        if (!f.kite && f.wind !== undefined) {
          // he drifts up the street, away from whoever blew him up
          f.x += COS(f.wind) * 0.9 * dt;
          f.y += SIN(f.wind) * 0.9 * dt;
        }
        continue;
      }
      if (!f.pump) continue;
      if (W.t - f.pumpT > 3) f.pump = Math.max(0, f.pump - dt * 3); // nobody blows any more, and he gets thin again
      f.puff = (f.puff || 0) + ((0.6 * f.pump) / g.balloon[0] - (f.puff || 0)) * Math.min(1, dt * 14);
      if (f.puff < 0.01) f.puff = 0;
    }
    if (!k) return;
    const f = k.f;
    if (f.hp <= 0 || !f.blown) return void (q.kite = null);
    f.r = -9; // your own rounds go past under his boots
    f.air = W.t + 30;
    if (k.fly) {
      // off he goes, in curls
      const d = Math.hypot(k.to[0] - f.x, k.to[1] - f.y),
        a = Math.atan2(k.to[1] - f.y, k.to[0] - f.x) + SIN((W.t - k.fly) * 26) * Math.min(1.25, d * 0.5),
        m = Math.min(d, 15 * dt);
      f.x += COS(a) * m;
      f.y += SIN(a) * m;
      f.dir += dt * 25;
      if (d < 0.6 || W.t - k.fly > 1.3) pop(W, g, f);
      return;
    }
    if (W.t - k.t > g.balloonKite[0] || me.dead) return letGo(W, g);
    // he hangs in front of your gun and swings to whoever shot last
    const side2 = k.side && W.t - k.sideT < 1.2 ? k.side : turn(me.aim + 0.5),
      x = me.x + COS(side2) * 1.75,
      y = me.y + SIN(side2) * 1.75,
      s = Math.min(1, dt * 9);
    f.x += (x - f.x) * s;
    f.y += (y - f.y) * s;
  }

  // ================================================================ pickpocket
  function rob(W, g, got, cnt) {
    const u = W.gun,
      q = W.trick,
      [take, most] = g.pickpocket;
    for (const f of got.keys()) {
      if (!cnt.has(f) || f.car || f.broke > W.t) continue;
      if (f.loot === undefined || f.loot <= 0) f.loot = HIS;
      const room = Math.max(0, Math.floor(g.mag * most) - u.left),
        n = Math.min(take, f.loot, g.heat ? 0 : room);
      f.loot -= Math.min(take, f.loot);
      if (f.rounds !== undefined) f.rounds = f.loot;
      u.left += n;
      if (n) W.fx.push({ kind: 'steal', t: W.t, x: f.x, y: f.y, n });
      if (g.pickShare && n) {
        q.shared = (q.shared || 0) + n;
        while (q.shared >= g.pickShare[0]) {
          q.shared -= g.pickShare[0];
          if (pal(W)) W.things.push({ kind: 'bag', t: W.t, x: W.me.x, y: W.me.y, to: pal(W) });
        }
      }
      if (f.loot > 0) continue;
      // his gun says click
      f.broke = W.t + HIS_LOAD;
      if (f.rounds !== undefined) f.rounds = HIS;
      W.quiet(f, HIS_LOAD);
      W.fx.push({ kind: 'dry', t: W.t, x: f.x, y: f.y });
      if (g.pickHands && f.hp - got.get(f) > 0) {
        const [s, more] = g.pickHands;
        f.handsUp = W.t + s;
        f.mark = W.t + s + 0.4;
        f.markBy = more;
        drag(W, f, 1, s);
        say(W, 'HANDS UP!', f.x, f.y, 44);
      }
    }
  }

  // ================================================================ cardboard double
  function standUp(W, g) {
    const me = W.me,
      all = cards(W),
      s = Math.hypot(me.x, me.y) > 0.8 ? (turn(Math.atan2(-me.y, -me.x) - me.aim) > 0 ? 1 : -1) : (W.trick.cardSide = -(W.trick.cardSide || 1)),
      a = me.aim + 0.75 * s,
      w = meet(W.walls, me.x, me.y, COS(a), SIN(a), 2),
      l = Math.max(0.5, Math.min(1.6, w ? w.t - 0.35 : 1.6));
    if (all.length >= g.cardboard[1]) breakIt(W, g, all[0], null);
    const o = {
      kind: 'cardboard',
      x: me.x + COS(a) * l,
      y: me.y + SIN(a) * l,
      a: me.aim,
      hp: g.cardboard[0],
      holes: 0,
      fool: new Map(),
      t: W.t,
      live: W.t,
    };
    W.things.push(o);
    W.trick.cards = all.concat(o);
    if (W.mode !== 'fight') {
      // where nobody shoots back the closest one who sees it falls for it
      const f = nearest(W, me, 17, (z) => !z.car && sees(W, z, o) && !(z.quiz > W.t));
      if (f) o.victim = f;
    }
  }
  function fooled(W, g, f) {
    if (!f || f.hp <= 0 || f.car) return;
    f.mark = W.t + g.cardboard[3];
    f.markBy = g.cardboard[2];
    f.quiz = W.t + g.cardboard[3];
    f.quizT = f.quizT && W.t - f.quizT < 3 ? f.quizT : W.t;
    if (f.quizT === W.t) say(W, 'HUH?', f.x + 1.3, f.y - 0.3, 40);
  }
  function breakIt(W, g, o, by) {
    if (o.gone) return;
    o.gone = 1;
    W.fx.push({ kind: 'cardbreak', t: W.t, x: o.x, y: o.y });
    if (!g.cardNails) return;
    const f = (by && by.hp > 0 && by) || nearest(W, o, 14, (z) => sees(W, o, z));
    say(W, 'KRA-TINGG!', o.x, o.y, 52);
    if (f) {
      fire(
        W,
        { ...g, dmg: g.cardNails[1], fan: 10, chain: 0, slow: 0, lines: [[0, 0]] },
        { x: o.x, y: o.y, a: to(o, f), k: 1, pellets: g.cardNails[0] },
      );
      W.fx[W.fx.length - 1].load = 'nails';
    }
  }

  // ================================================================ whip
  // the string hangs behind your aim: what is further out still points where you aimed a moment ago
  const aimAt = (w, t) => {
    const h = w.hist;
    let i = h.length - 1;
    while (i > 0 && h[i][0] > t) i--;
    const a = h[i],
      b = h[Math.min(h.length - 1, i + 1)];
    return b[0] > a[0] && t > a[0] ? a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]) : a[1];
  };
  function string(W, w) {
    const me = W.me,
      v = W.g.whip[1],
      p = [[me.x + COS(me.aim) * 0.8, me.y + SIN(me.aim) * 0.8]];
    for (let d = 1.3; d <= w.len + 1e-6; d += 0.5) {
      const a = aimAt(w, W.t - d / v),
        q = [me.x + COS(a) * d, me.y + SIN(a) * d],
        b = p[p.length - 1],
        l = Math.hypot(q[0] - b[0], q[1] - b[1]);
      if (l > 1e-6) {
        const m = meet(W.walls, b[0], b[1], (q[0] - b[0]) / l, (q[1] - b[1]) / l, l + 0.05);
        if (m) {
          p.push([b[0] + ((q[0] - b[0]) / l) * Math.max(0, m.t - 0.05), b[1] + ((q[1] - b[1]) / l) * Math.max(0, m.t - 0.05)]);
          w.stop = 1;
          return p;
        }
      }
      p.push(q);
    }
    w.stop = 0;
    return p;
  }
  function lash(W, g) {
    const me = W.me,
      q = W.trick;
    let w = q.whip;
    if (!w || w.off || !W.things.includes(w)) {
      w = q.whip = {
        kind: 'whip',
        t: W.t,
        len: 1,
        hist: [[W.t, me.aim]],
        touch: new Map(),
        close: new Set(),
        n: 0,
        pts: [],
        low: me.aim,
        high: me.aim,
        way: 0,
      };
      W.things.push(w);
    }
    w.last = W.t;
    w.n++;
    const st = W.state(),
      p = R.pellets({ ...g, fan: 0, lines: [[0, 0]], pellets: 1 }, me.aim, st, () => 0.5)[0],
      got = new Map(),
      cnt = new Map(),
      [, , k0, k1] = g.whip;
    p.x += me.x;
    p.y += me.y;
    T.pellet(W, g, p); // fat fifths, first rounds and the like count on a string as well
    w.fat = p.fat;
    for (const [f, k] of w.touch) {
      if (f.hp <= 0) continue;
      const a = to(me, f);
      if (W.guards(f, a)) {
        W.clang(f, p.dmg, a);
        continue;
      }
      got.set(f, p.dmg * (k0 + (k1 - k0) * k * k * k));
      cnt.set(f, 1);
      if (k > 0.86) W.fx.push({ kind: 'tip', t: W.t, x: f.x, y: f.y });
    }
    w.touch.clear();
    if (g.hotFeet) for (const f of w.close) if (!got.has(f)) shy(W, g, f);
    w.close.clear();
    flash(W, g);
    T.got(W, g, got, cnt);
    if (got.size) {
      W.sum.hits++;
      const f = [...got.keys()][0];
      side(W, { ...g, slow: 0, push: 0 }, f, to(me, f));
      for (const [z, d] of got) W.harm(z, Math.min(g.cap, d), to(me, z), true, 'shot');
    }
    T.after(W, g, [], got);
  }
  // he turned his aim around: a moment later the bump arrives at the tip
  function crackAt(W, g, w, a) {
    const q = W.trick;
    if (!g.whipCrack || q.crackT > W.t) return;
    q.crackT = W.t + g.whipCrack[3];
    w.cracks = (w.cracks || []).concat({ at: W.t + w.len / g.whip[1], t: W.t, a, l: w.len });
  }
  const spin = (W, w) => w.hist[w.hist.length - 1][1] - aimAt(w, W.t - 1);
  function jump(W, g) {
    const [r, d, s, wait] = g.whipRope,
      me = W.me;
    W.trick.ropeT = W.t + wait;
    W.fx.push({ kind: 'skip', t: W.t, x: me.x, y: me.y, r });
    say(W, 'JUMP!', me.x, me.y + 1, 58);
    for (const f of live(W))
      if (near(f, me) < r && !f.car && sees(W, me, f)) {
        W.harm(f, d, undefined, false, 'blast');
        if (f.hp > 0) lie(W, f, s, to(me, f) + PI);
      }
  }
  // let go: the loop at the end pulls tight
  function noose(W, g) {
    const me = W.me,
      a = Math.atan2(W.point[1] - me.y, W.point[0] - me.x),
      d = Math.min(g.whip[0], Math.hypot(W.point[0] - me.x, W.point[1] - me.y)),
      w = meet(W.walls, me.x, me.y, COS(a), SIN(a), d),
      l = w ? Math.max(0.5, w.t - 0.3) : d;
    W.trick.ropeT = W.t + 1.6;
    W.things.push({ kind: 'noose', t: W.t, x: me.x + COS(a) * l, y: me.y + SIN(a) * l, r: g.whipLasso[0], had: new Set() });
    say(W, 'YEE-HAW!', me.x + COS(a) * l, me.y + SIN(a) * l + 0.8, 54);
  }

  // ================================================================ the small ones
  // a round went past his ear or into the ground at his feet
  function shy(W, g, f) {
    if (f.car || !W.free(f) || f.hopT > W.t) return;
    f.hop = (f.hop || 0) + 1;
    W.fx.push({ kind: 'dust', t: W.t, x: f.x + (W.luck() - 0.5) * 0.7, y: f.y - 0.15 - W.luck() * 0.25 });
    if (f.hop < g.hotFeet[0]) return;
    f.hop = 0;
    f.hopT = W.t + g.hotFeet[2] + 2.8;
    W.dance(f, g.hotFeet[2]);
    say(W, 'DANCE!', f.x, f.y, 50);
  }
  // whoever falls takes the next one along
  function topple(W, g, f, a, n) {
    if (n <= 0) return;
    const o = nearest(W, f, g.domino[0], (z) => z !== f && !z.car && !(z.down > W.t) && Math.abs(turn(to(f, z) - a)) < 1.1 && sees(W, f, z));
    if (o) W.things.push({ kind: 'domino', f: o, a: to(f, o), n: n - 1, at: W.t + 0.2, t: W.t, x: f.x, y: f.y });
  }
  function peel(W, g) {
    const me = W.me,
      all = kinds(W, 'banana'),
      d = Math.max(1.6, Math.min(W.g.bananaMag[3], Math.hypot(W.point[0] - me.x, W.point[1] - me.y) - 1.2)),
      a = Math.atan2(W.point[1] - me.y, W.point[0] - me.x) + (W.luck() - 0.5) * 0.3,
      w = meet(W.walls, me.x, me.y, COS(a), SIN(a), d),
      l = w ? Math.max(0.4, w.t - 0.35) : d;
    if (all.length > 1) all[0].gone = 1;
    W.things.push({ kind: 'banana', x: me.x, y: me.y, from: [me.x, me.y], to: [me.x + COS(a) * l, me.y + SIN(a) * l], a: W.luck() * 6.28, t: W.t });
  }
  function slapHands(W, g) {
    const q = W.trick,
      u = W.gun,
      me = W.me;
    const p = !(q.fiveT > W.t) && pal(W),
      own = g.fiveYourself && !(q.fiveOwn > W.t) && cards(W).sort((a, b) => near(a, me) - near(b, me))[0],
      o = p && near(p, me) < g.highFive[0] ? p : own && near(own, me) < g.highFive[0] ? own : null;
    if (!o) return;
    if (o === p) q.fiveT = W.t + g.highFive[2];
    else q.fiveOwn = W.t + g.fiveYourself;
    u.load = u.loadAll = Math.min(u.load, g.highFive[1]);
    u.wait = u.load + 0.02;
    u.tried = 1;
    u.plan = null;
    u.noTap = 1;
    if (o === p) Object.assign(p, { shots: 4, d: 5 }); // his gun is full as well, and he shows it
    W.fx.push({ kind: 'five', t: W.t, a: [me.x, me.y], b: [o.x, o.y] });
    say(W, 'HIGH FIVE!', (me.x + o.x) / 2, (me.y + o.y) / 2 + 0.7, 50);
  }

  T.add({
    own: {
      // balloon
      balloon: 0, // [hits until he goes up, seconds he hangs there, damage of the pop, metres, metres it shoves]
      balloonOn: 0, // [metres, share of the hits everybody near a pop gets]
      balloonKite: 0, // [seconds he hangs on your string, rounds of theirs he stops, damage of his pop]
      balloonParty: 0, // [metres, seconds they shoot at nothing]
      balloonLoad: 0, // rounds that fall out of him when he pops
      // pickpocket
      pickpocket: 0, // [rounds a hit takes, how many times your magazine you can hold]
      pickBack: 0, // rounds above your own magazine do this much more
      pickHands: 0, // [seconds with his hands up, how much more he takes]
      pickShare: 0, // [so many stolen rounds make a bag, rounds a mate fires from it, damage of each]
      // cardboard double
      cardboard: 0, // [health, how many stand, how much more a fooled man takes, seconds]
      cardNails: 0, // [nails, damage of each]
      cardFires: 0, // share of your damage
      cardSwap: 0, // R with rounds in: you change places, and he hands you a full gun
      // whip
      whip: 0, // [metres, metres a second a bump runs along it, share of the damage at your hand, share at the tip]
      whipCrack: 0, // [damage, metres, seconds his gun is out of his hands, seconds between two]
      whipLasso: 0, // [metres of the loop, damage, seconds they are tied]
      whipRope: 0, // [metres, damage, seconds they lie, seconds between two]
      // amps
      lastGum: 0, // the last round glues him to the street until you have loaded
      gumPair: 0, // [metres to the next man, share of a hit the other one feels, seconds longer than your reload]
      bananaMag: 0, // [metres he slides, seconds he lies, damage, metres you throw it at most]
      domino: 0, // [metres, damage, seconds he lies, how many go down in a row]
      tinCans: 0, // [how much slower, seconds]
      highFive: 0, // [metres to a mate, seconds the reload still takes, seconds until the next one]
      fiveYourself: 0, // your cardboard double has a hand too: seconds until the next one
      hotFeet: 0, // [near misses, metres, seconds he dances]
      chaCha: 0, // seconds he dances when three rounds of one burst hit him
    },
    units: {
      balloon: [
        ['BalloonHitCount', 'BalloonFloatS', 'BalloonPopDamage', 'BalloonPopCm', 'BalloonShoveCm'],
        [1, 1, 1, 100, 100],
        [
          'After so many hits, or at the hit that would kill him, he goes up like a balloon',
          'he hangs there so long, unless a hit pops him sooner',
          'the pop does this to him, and four fifths of it to the others',
          'this wide',
          'and shoves them this far',
        ],
      ],
      balloonOn: [
        ['BalloonChainCm', 'BalloonChainShare'],
        [100, 1],
        ['A pop pumps up everybody this close', 'by this share of the hits it takes'],
      ],
      balloonKite: [
        ['KiteS', 'KiteBlockCount', 'KitePopDamage'],
        1,
        [
          'The first one hangs on a string in front of you for so long',
          'and stops so many rounds before the string snaps',
          'when he lands he pops for this much',
        ],
      ],
      balloonParty: [
        ['ConfettiCm', 'ConfettiBlindS'],
        [100, 1],
        ['The pop throws confetti this far', 'and whoever stands in it shoots at nothing for so long'],
      ],
      balloonLoad: ['BalloonRoundCount', 1, 'So many rounds fall out of a pop and into your gun'],
      pickpocket: [
        ['StealRoundCount', 'StealMagazineShare'],
        1,
        ['Every hit moves so many rounds from his gun to yours', 'you can hold this many times your magazine'],
      ],
      pickBack: ['StolenRoundShare', 1, 'Rounds above your own magazine do this much more damage'],
      pickHands: [['HandsUpS', 'HandsUpShare'], 1, ['Whoever you emptied stands with his hands up for so long', 'and takes this much more damage']],
      pickShare: [
        ['BagRoundCount', 'BagShotCount', 'BagDamage'],
        1,
        ['Every so many stolen rounds a bag flies to the closest mate', 'he fires so many extra rounds from it', 'each does this'],
      ],
      cardboard: [
        ['DoubleHealth', 'DoubleCount', 'DoubleFooledShare', 'DoubleFooledS'],
        1,
        [
          'Every reload leaves a cardboard you with this much health',
          'at most so many stand',
          'whoever shoots at one takes this much more',
          'for so long',
        ],
      ],
      cardNails: [['DoubleNailCount', 'DoubleNailDamage'], 1, ['When it breaks so many nails fly at whoever did it', 'each does this']],
      cardFires: ['DoubleShotShare', 1, 'The double fires along with you with this share of your damage'],
      cardSwap: ['DoubleSwap', 1, '1: the reload key with rounds in changes places with your double, and your gun is full'],
      whip: [
        ['WhipCm', 'WhipWaveCmS', 'WhipHandShare', 'WhipTipShare'],
        [100, 100, 1, 1],
        [
          'The rounds hang on a string of at most this length',
          'a turn of your aim runs along it this fast',
          'at your hand a touch does this share of the damage',
          'and at the tip this',
        ],
      ],
      whipCrack: [
        ['CrackDamage', 'CrackCm', 'CrackDisarmS', 'CrackCooldownS'],
        [1, 100, 1, 1],
        ['Turn your aim back and the tip cracks', 'this wide', 'whoever it hits can’t fire for so long', 'until it cracks again'],
      ],
      whipLasso: [
        ['LassoCm', 'LassoDamage', 'LassoTiedS'],
        [100, 1, 1],
        ['Let go and a loop this wide pulls tight where you point', 'it does this', 'and ties them for so long'],
      ],
      whipRope: [
        ['SkippingRopeCm', 'SkippingRopeDamage', 'SkippingRopeDownS', 'SkippingRopeCooldownS'],
        [100, 1, 1, 1],
        ['Turn a full circle and everybody this close falls over', 'it does this', 'and they lie there for so long', 'until the next one'],
      ],
      lastGum: ['GumLastRound', 1, '1: the last round of a magazine glues him to the spot until you have loaded'],
      gumPair: [
        ['GumPairCm', 'GumPairShare', 'GumPairS'],
        [100, 1, 1],
        [
          'The gum also catches the closest man within this distance',
          'each feels this share of what the other takes',
          'until so long after your reload',
        ],
      ],
      bananaMag: [
        ['BananaSlideCm', 'BananaDownS', 'BananaDamage', 'BananaThrowCm'],
        [100, 1, 1, 100],
        [
          'Whoever runs over your empty magazine slides this far',
          'lies there for so long',
          'and takes this',
          'you drop it in front of whoever you aim at, at most this far away',
        ],
      ],
      domino: [
        ['DominoCm', 'DominoDamage', 'DominoDownS', 'DominoCount'],
        [100, 1, 1, 1],
        [
          'Whoever you kill falls against the next one within this distance',
          'who takes this',
          'lies there for so long',
          'and so many can go down in a row',
        ],
      ],
      tinCans: [
        ['TinCanSlowShare', 'TinCanS'],
        1,
        ['The first man you hit with a magazine drags tin cans and is this much slower', 'for so long, and everybody hears where he is'],
      ],
      highFive: [
        ['HighFiveCm', 'HighFiveReloadS', 'HighFiveCooldownS'],
        [100, 1, 1],
        ['Start a reload this close to a mate', 'and both your guns are full after so long', 'until you can do it again'],
      ],
      fiveYourself: ['HighFiveDoubleCooldownS', 1, 'Your cardboard double counts as a mate too, once in so long'],
      hotFeet: [
        ['NearMissCount', 'NearMissCm', 'NearMissDanceS'],
        [1, 100, 1],
        ['So many near misses', 'this close to him', 'and he dances for so long'],
      ],
      chaCha: ['BurstDanceS', 1, 'Three hits out of one burst and he dances for so long'],
    },
    cost: {
      lines: (g) =>
        (g.whip ? 4 : 0) + // the string in pieces
        (g.cardFires ? g.cardboard[1] : 0) +
        (g.cardNails ? g.cardNails[0] / Math.max(1, g.mag * 2) : 0) +
        (g.pickShare ? g.pickShare[1] / g.pickShare[0] : 0) +
        (g.balloon ? 0.2 : 0),
      things: (g) =>
        (g.cardboard ? g.cardboard[1] : 0) +
        (g.whip ? 1 : 0) +
        (g.whipLasso ? 1 : 0) +
        (g.bananaMag ? 2 : 0) +
        (g.domino ? 1 : 0) +
        (g.pickShare ? 1 : 0) +
        (g.gumPair ? 1 : 0) +
        (g.balloonKite ? 1 : 0),
    },
    live: {
      cardboard(W, o) {
        const g = W.g;
        if (o.gone || !g.cardboard) return false;
        o.live = W.t;
        const f0 = o.victim;
        if (f0 && W.t - o.t > 0.45) {
          o.victim = null;
          if (sees(W, f0, o)) fooled(W, g, f0);
        }
        for (const f of live(W)) {
          if (near(f, o) > 0.75 || (f.v || 0) < 0.3) continue;
          if (f.car) {
            breakIt(W, g, o, f);
            return false;
          }
          if ((o.fool.get(f) || 0) < 0) continue;
          // he runs up to it and hits it with his gun
          o.fool.set(f, -1);
          W.hold(f, 0.6);
          fooled(W, g, f);
          o.hit = W.t;
          o.holes++;
          o.hp -= 25;
          if (o.hp <= 0) {
            breakIt(W, g, o, f);
            return false;
          }
        }
        return true;
      },
      // a brown paper bag on its way to a mate
      bag(W, b) {
        const p = b.to;
        if (W.t - b.t < 0.42) return true;
        const [, n, d] = W.g.pickShare;
        p.shots = Math.min(15, p.shots + n);
        p.d = d;
        W.fx.push({ kind: 'click', t: W.t, x: p.x, y: p.y });
        return false;
      },
      banana(W, b) {
        const g = W.g,
          age = W.t - b.t,
          k = Math.min(1, age / 0.38);
        if (b.gone || !g.bananaMag || age > 14) return false;
        b.k = k;
        b.x = b.from[0] + (b.to[0] - b.from[0]) * k;
        b.y = b.from[1] + (b.to[1] - b.from[1]) * k;
        if (k < 1) return true;
        const f = live(W).find((z) => !z.car && (z.v || 0) > 0.8 && near(z, b) < 0.62 && W.free(z));
        if (!f) return true;
        const [far, s, d] = g.bananaMag;
        say(W, 'WHOOPS!', f.x, f.y, 52);
        W.fx.push({ kind: 'skid', t: W.t, x: f.x, y: f.y, a: f.dir, l: far });
        W.fling(f, f.dir, far);
        W.harm(f, d, undefined, false, 'blast');
        if (f.hp > 0) lie(W, f, s, f.dir + PI);
        return false;
      },
      domino(W, o) {
        const f = o.f,
          g = W.g;
        if (f.hp <= 0 || !g.domino) return false;
        if (W.t < o.at) return true;
        say(W, 'KLONK!', f.x, f.y, 46);
        lie(W, f, g.domino[2], o.a);
        W.fx.push({ kind: 'tick', t: W.t, x: f.x, y: f.y });
        W.harm(f, g.domino[1], o.a, false, 'blast');
        if (f.hp > 0) topple(W, g, f, o.a, o.n);
        return false;
      },
      // two men in one piece of gum
      gumpair(W, p, dt) {
        const [a, b] = p.two;
        if (a.hp <= 0 || b.hp <= 0 || W.t > p.until) return false;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > 0.95) {
          const m = Math.min(d - 0.95, 7 * dt),
            q = to(b, a);
          b.x += COS(q) * m;
          b.y += SIN(q) * m;
        }
        for (const [x, y] of [
          [a, b],
          [b, a],
        ])
          if (p.hp.get(x) - x.hp > 0.5) {
            const q = (p.hp.get(x) - x.hp) * p.share;
            p.hp.set(x, x.hp);
            W.harm(y, q, undefined);
            p.hp.set(y, y.hp);
          }
        return true;
      },
      // the string itself. It lives as long as you fire
      whip(W, w, dt) {
        const g = W.g,
          me = W.me;
        if (!g.whip) return false;
        if (w.off) return W.t - w.off < 0.2;
        const v = g.whip[1],
          h = w.hist,
          a = h[h.length - 1][1] + turn(me.aim - h[h.length - 1][1]),
          goal = Math.max(3, Math.min(g.whip[0], Math.hypot(W.point[0] - me.x, W.point[1] - me.y) + 0.3));
        h.push([W.t, a]);
        while (h.length > 2 && h[1][0] < W.t - 1.2) h.shift();
        w.len = w.len < goal ? Math.min(goal, w.len + v * dt) : Math.max(goal, w.len - v * 1.5 * dt);
        const old = w.pts,
          p = (w.pts = string(W, w)),
          n = p.length - 1;
        // whoever the string crosses between two looks
        for (const f of live(W)) {
          if (near(f, me) > w.len + 1.2) continue;
          let best = -1,
            close = 9;
          for (let i = 1; i <= n; i++) {
            const d = Math.min(off(f, ...p[i - 1], ...p[i]), old[i] ? off(f, ...old[i], ...p[i]) : 9);
            close = Math.min(close, d);
            if (d < BODY + 0.12 + (w.fat || 0)) best = Math.max(best, w.stop && i === n ? 0.6 : Math.min(1, (0.8 + i * 0.5) / Math.max(4, w.len)));
          }
          if (best >= 0) w.touch.set(f, Math.max(w.touch.get(f) || 0, best));
          else if (g.hotFeet && close < BODY + g.hotFeet[1]) w.close.add(f);
        }
        // did he turn his aim around?
        w.high = Math.max(w.high, a);
        w.low = Math.min(w.low, a);
        if (w.way >= 0 && a < w.high - 0.14) {
          if (w.way && w.high - w.from > 0.32) crackAt(W, g, w, w.high);
          w.from = w.high;
          w.way = -1;
          w.low = a;
        } else if (w.way <= 0 && a > w.low + 0.14) {
          if (w.way && w.from - w.low > 0.32) crackAt(W, g, w, w.low);
          w.from = w.low;
          w.way = 1;
          w.high = a;
        }
        if (w.cracks)
          w.cracks = w.cracks.filter((c) => {
            if (W.t < c.at) return true;
            const m = meet(W.walls, me.x, me.y, COS(c.a), SIN(c.a), c.l),
              l = m ? m.t - 0.1 : c.l,
              x = me.x + COS(c.a) * l,
              y = me.y + SIN(c.a) * l,
              [d, r, s] = g.whipCrack;
            say(W, 'CRACK!', x, y, 60);
            W.fx.push({ kind: 'crack', t: W.t, x, y, r });
            let n = 0;
            for (const f of live(W))
              if (near(f, { x, y }) < r + BODY && sees(W, { x: x - COS(c.a) * 0.05, y: y - SIN(c.a) * 0.05 }, f)) {
                n++;
                W.quiet(f, s);
                if (f.car) continue;
                f.bare = W.t + s;
                f.bareT = W.t;
                f.bareA = 0.1 + W.luck() * 6.1;
              }
            if (!n) W.trick.crackT = W.t + 0.1; // nobody there: it may crack again right away
            boom(W, g, x, y, { r, d });
            return false;
          });
        if (g.whipRope && !(W.trick.ropeT > W.t) && Math.abs(spin(W, w)) > 2 * PI * 0.94) jump(W, g);
        // the trigger is up or the magazine is empty: the string falls
        if (W.t - w.last > Math.max(0.17, g.beat * 1.7) || me.dead || W.gun.load > 0) {
          w.off = W.t;
          if (g.whipLasso && w.n > 3 && !me.dead && !(W.trick.ropeT > W.t)) noose(W, g);
        }
        return true;
      },
      noose(W, o) {
        const g = W.g,
          age = W.t - o.t,
          k = Math.min(1, Math.max(0, age - 0.12) / 0.4);
        if (!g.whipLasso) return false;
        o.now = o.r * (1 - k) + 0.5 * k;
        for (const f of live(W)) {
          if (f.car) continue;
          const d = near(f, o);
          if (!o.had.has(f)) {
            if (age > 0.3 || d > o.r || !sees(W, o, f)) continue;
            o.had.add(f);
          }
          if (d > o.now) {
            const a = to(o, f);
            f.x = o.x + COS(a) * o.now;
            f.y = o.y + SIN(a) * o.now;
          }
          drag(W, f, 1, 0.06);
          W.quiet(f, 0.1);
        }
        if (k >= 1 && !o.tight) {
          o.tight = W.t;
          for (const f of o.had)
            if (f.hp > 0) {
              W.harm(f, g.whipLasso[1], undefined, false, 'blast');
              if (f.hp > 0) f.tied = W.t + g.whipLasso[2];
            }
          if (o.had.size) say(W, 'YOINK!', o.x, o.y, 50);
        }
        return !o.tight || (W.t - o.tight < (o.had.size ? g.whipLasso[2] : 0.15) && [...o.had].some((f) => f.hp > 0));
      },
    },
    hooks: {
      start(W) {
        if (W.g.highFive || W.g.pickShare) callPal(W);
        for (const f of W.foes || [])
          Object.assign(f, { pump: 0, puff: 0, blown: 0, kite: 0, loot: undefined, broke: 0, cans: 0, gum: 0, quiz: 0, party: 0, hop: 0 });
      },
      shoot(W, g) {
        if (!g.whip) return false;
        lash(W, g);
        return true;
      },
      pellet(W, g, p) {
        // his own rounds, with interest
        if (g.pickBack && W.gun.left > g.mag) {
          p.dmg *= 1 + g.pickBack;
          W.trick.hotBack = 1;
        }
      },
      got(W, g, got, cnt) {
        const u = W.gun,
          q = W.trick,
          me = W.me;
        if (g.balloon) {
          const now = [];
          for (const [f, d] of [...got]) {
            if (f.car) continue;
            const a = f.from ?? to(me, f);
            if (f.air > W.t && f.blown) {
              // on the way up your rounds bounce off him, after that he pops
              got.delete(f);
              if (W.t - f.airT > 0.55) now.push(f);
              else {
                f.x += COS(a) * 0.12;
                f.y += SIN(a) * 0.12;
                f.boing = W.t;
              }
              continue;
            }
            const more = f.mark > W.t ? 1 + (f.markBy || 0) : 1,
              last = f.hp - d * more <= 0.01;
            if (last) f.hp > 1.5 ? got.set(f, (f.hp - 1) / more) : got.delete(f);
            pump(W, g, f, last ? 99 : cnt.has(f) ? 1 : 0, a);
          }
          q.pops = now;
        }
        if (g.pickpocket) rob(W, g, got, cnt);
        if (g.tinCans && !q.wed && got.size) {
          const f = [...got.keys()].find((z) => z.hp - got.get(z) > 0 && !z.car && !(z.cans > W.t));
          if (f) {
            q.wed = 1;
            f.cans = W.t + g.tinCans[1];
            f.canP = null;
            f.clat = W.t + 0.3;
            say(W, 'JUST MARRIED!', f.x, f.y, 34);
          }
        }
        if (g.lastGum && got.size && (g.heat ? u.heat + g.heat >= 0.999 : u.left <= g.eat)) {
          const f = [...got.keys()].find((z) => z.hp - got.get(z) > 0 && !(z.air > W.t));
          if (f) {
            q.gum = { f, t: W.t };
            say(W, 'SPLOTCH!', f.x, f.y, 44);
            const o = g.gumPair && nearest(W, f, g.gumPair[0], (z) => z !== f && !z.car && sees(W, f, z));
            if (o && !f.car) {
              for (const z of kinds(W, 'gumpair')) z.until = 0;
              W.things.push({
                kind: 'gumpair',
                two: [f, o],
                share: g.gumPair[1],
                until: W.t + g.swap + g.gumPair[2],
                hp: new Map([
                  [f, f.hp - got.get(f)],
                  [o, o.hp - (got.get(o) || 0)],
                ]),
                t: W.t,
              });
            }
          }
        }
        if (g.chaCha && g.burst > 1) {
          const i = u.shots % g.burst;
          if (!i || !q.cha) q.cha = new Map();
          for (const f of got.keys()) {
            const n = (q.cha.get(f) || 0) + 1;
            q.cha.set(f, n);
            if (n === 3 && !f.car && f.hp - got.get(f) > 0) {
              W.dance(f, g.chaCha);
              f.cha = W.t;
              say(W, 'CHA-CHA-CHA!', f.x, f.y, 46);
            }
          }
        }
      },
      after(W, g, rays) {
        const q = W.trick;
        if (q.pops) {
          for (const f of q.pops) pop(W, g, f);
          q.pops = null;
        }
        if (q.hotBack) {
          q.hotBack = 0;
          const e = W.fx[W.fx.length - 1];
          if (e && e.kind === 'shot') {
            e.load = 'returned';
            for (const o of e.rays) o.fat = Math.max(o.fat || 0, 0.04);
          }
        }
        if (g.hotFeet)
          for (const o of rays) {
            if (o.hits.length) continue;
            const [a, b] = o.pts,
              f = live(W)
                .filter((z) => !z.car && off(z, ...a, ...b) < BODY + g.hotFeet[1] && sees(W, W.me, z))
                .sort((x, y) => off(x, ...a, ...b) - off(y, ...a, ...b))[0];
            if (f) shy(W, g, f);
          }
        if (g.cardFires)
          for (const o of cards(W)) {
            if (W.t - o.t < 0.3) continue;
            o.a = Math.atan2(W.point[1] - o.y, W.point[0] - o.x);
            o.shot = W.t;
            fire(W, g, { x: o.x, y: o.y, a: o.a, k: g.cardFires, same: 1 });
          }
      },
      clock(W, g) {
        const u = W.gun;
        if (g.heat && u.hot && u.load === u.loadAll && u.load > 0) {
          // a gun that never reloads gets hot instead, and that counts
          if (g.bananaMag) peel(W, g);
          if (g.cardboard) standUp(W, g);
          W.trick.wed = 0;
        }
      },
      reload(W, g, left) {
        if (g.highFive) slapHands(W, g);
        if (g.bananaMag && left < g.eat) peel(W, g);
        if (g.cardboard) standUp(W, g);
      },
      loaded(W) {
        W.trick.wed = 0;
        W.gun.noTap = 0;
      },
      kill(W, f) {
        const g = W.g;
        if (g.domino && !f.car) topple(W, g, f, f.fall, g.domino[3]);
        f.puff = f.kite = f.blown = f.cans = f.gum = 0;
        f.handsUp = 0;
      },
      landed(W, f) {
        if (f.blown && W.g.balloon) {
          f.z = 1.5;
          pop(W, W.g, f);
        }
      },
      // what stops a round of theirs
      block(W, b, x, y) {
        const g = W.g,
          me = W.me;
        if (b.mine) return false;
        const k = W.trick.kite;
        if (k && !k.fly && k.f.hp > 0 && W.t - k.t > 0.3 && off(me, b.x, b.y, x, y) < 1.5 && Math.abs(turn(b.a + PI - me.aim)) < 1.5) {
          // his friend's round hits him in the back of the trousers
          k.n++;
          k.side = b.a + PI;
          k.sideT = W.t;
          k.f.boing = W.t;
          say(W, k.n % 2 ? 'OW!' : 'STOP IT!', k.f.x, k.f.y, 40);
          W.fx.push({ kind: 'tick', t: W.t, x: k.f.x, y: k.f.y });
          if (k.n >= g.balloonKite[1]) letGo(W, g);
          return true;
        }
        if (g.cardboard)
          for (const o of cards(W))
            if (off(o, b.x, b.y, x, y) < 0.42) {
              o.hp -= b.d;
              o.hit = W.t;
              o.holes++;
              const f = b.from;
              if (f) {
                o.fool.set(f, (o.fool.get(f) || 0) - 1);
                fooled(W, g, f);
              }
              if (o.hp <= 0) breakIt(W, g, o, f);
              return true;
            }
        return false;
      },
      // who does he take for you? Six out of ten fall for a new double, and after two rounds they know
      bait(W, f) {
        if (!W.g.cardboard) return null;
        let best = null;
        for (const o of cards(W)) {
          if (!o.fool.has(f)) o.fool.set(f, W.luck() < 0.6 ? 2 : 0);
          if (o.fool.get(f) > 0 && sees(W, f, o)) best = o;
        }
        return best;
      },
      press(W, g) {
        if (!g.cardSwap) return false;
        const me = W.me,
          o = cards(W).find((z) => !z.used && W.t - z.t > 0.4);
        if (!o) return false;
        const p = [me.x, me.y];
        W.fx.push({ kind: 'tada', t: W.t, a: p, b: [o.x, o.y] });
        [me.x, me.y] = [o.x, o.y];
        [o.x, o.y] = p;
        o.used = 1;
        o.fool.clear();
        me.px = me.py = 0;
        me.safe = Math.max(me.safe || 0, W.t + 0.35);
        for (const f of live(W)) f.look = 0; // where did he go?
        W.gun.left = g.mag;
        W.gun.wait = 0.18;
        W.gun.fill = 0;
        W.gun.fresh = true;
        T.loaded(W, g);
        say(W, 'TA-DAA!', me.x, me.y + 0.9, 56);
        return true;
      },
      step(W, dt) {
        const g = W.g,
          q = W.trick,
          me = W.me,
          u = W.gun;
        if (g.balloon) balloons(W, g, dt);
        if (q.gum) {
          const { f, t } = q.gum;
          if (f.hp <= 0 || f.air > W.t || (u.load <= 0 && W.t - t > 0.25)) {
            f.gum = 0;
            q.gum = null;
          } else {
            f.gum = W.t + 0.1;
            f.px = f.py = 0;
            drag(W, f, f.car ? 0.6 : 1, 0.05);
          }
        }
        for (const f of W.foes) {
          if (f.handsUp && f.handsUp < W.t) f.handsUp = 0;
          if (f.bare && f.bare < W.t) f.bare = 0;
          if (f.party > W.t) {
            // he sees paper and nothing else, and he fires anyway
            f.blind = Math.max(f.blind || 0, W.t + 0.05);
            drag(W, f, 0.7, 0.05);
            if (W.mode === 'fight' && f.hp > 0 && W.t > f.wild) {
              f.wild = W.t + 0.4;
              const a = W.luck() * 6.28;
              f.dir = a;
              W.foeShot(f, { x: f.x + COS(a), y: f.y + SIN(a) });
              W.things[W.things.length - 1].mine = 1;
            }
          }
          if (f.tied > W.t) {
            drag(W, f, 1, 0.05);
            W.quiet(f, 0.1);
          }
          if (f.cans > W.t && f.hp > 0) {
            drag(W, f, g.tinCans ? g.tinCans[0] : 0.2, 0.05);
            // three cans on strings hop along behind him
            const c = f.canP || (f.canP = [0, 1, 2].map((i) => [f.x - 0.5 + i * 0.3, f.y - 0.4]));
            c.forEach((p, i) => {
              const l = 0.75 + (i % 2) * 0.3,
                x = p[0] - f.x - (i - 1) * 0.12,
                y = p[1] - f.y,
                d = Math.hypot(x, y) || 1;
              if (d > l) {
                p[0] -= (x / d) * (d - l);
                p[1] -= (y / d) * (d - l);
              }
            });
            if (W.t > f.clat && f.v > 0.5) {
              f.clat = W.t + 0.75 + W.luck() * 0.3;
              f.clatT = W.t;
              say(W, W.luck() < 0.5 ? 'CLONK!' : 'KLING!', c[1][0], c[1][1] - 0.3, 34);
            }
          }
        }
        // what he does by himself
        if (
          W.auto &&
          !me.dead &&
          g.cardSwap &&
          u.load <= 0 &&
          u.left <= Math.max(g.eat * 3, g.mag * 0.25) &&
          cards(W).some((o) => !o.used && W.t - o.t > 0.5)
        )
          T.press(W, g);
        if (W.auto && !me.dead && g.cardSwap && Math.hypot(me.x, me.y) > 2.2) {
          const a = Math.atan2(-me.y, -me.x);
          me.x += COS(a) * 3 * dt;
          me.y += SIN(a) * 3 * dt;
          me.walk += 3 * dt;
        }
      },
      // where the soldier who shoots by himself aims
      choose(W) {
        const g = W.g,
          me = W.me;
        if (g.whip) return swing(W, g);
        if (!g.balloon) return undefined;
        // he lets a balloon hang until it is worth a pop, or until there is nobody else
        const foes = live(W).filter((f) => sees(W, me, f) && !f.kite && near(f, me) < g.reach),
          wait = (f) =>
            f.air > W.t && f.blown && (W.t - f.airT < 0.6 || !live(W).some((o) => o !== f && !(o.air > W.t) && near(o, f) < g.balloon[3] + 0.2));
        let best = null,
          bv = 0;
        for (const f of foes) {
          const v = wait(f) ? (W.t - f.airT < 0.6 ? 0 : 0.5) : f.air > W.t ? 200 : W.worth(g, to(me, f)) + (f.pump || 0) * 6;
          if (v > bv) {
            bv = v;
            best = f;
          }
        }
        if (!best) return null;
        W.point = [best.x, best.y];
        return to(me, best);
      },
    },
  });

  // how he swings the whip by himself: at one man he makes it curl, between two he sweeps
  function swing(W, g) {
    const me = W.me,
      q = W.trick,
      v = g.whip[1],
      seen = live(W)
        .filter((f) => near(f, me) < g.whip[0] + 0.6 && sees(W, me, f))
        .map((f) => {
          const s = Math.min(0.5, near(f, me) / v),
            p = { x: f.x + (f.v > 0.3 ? COS(f.dir) * f.v * s : 0), y: f.y + (f.v > 0.3 ? SIN(f.dir) * f.v * s : 0) };
          return { f, a: to(me, p), d: Math.max(1, Math.hypot(p.x - me.x, p.y - me.y)) };
        })
        .sort((a, b) => a.d - (a.f === W.last ? 2 : 0) - b.d + (b.f === W.last ? 2 : 0));
    const point = (a, d) => {
      W.point = [me.x + COS(a) * d, me.y + SIN(a) * d];
      return a;
    };
    if (q.spinT && W.t - q.spinT < 0.56) return point(q.spinA + (W.t - q.spinT) * 12.6, 7);
    q.spinT = 0;
    if (!seen.length) return null;
    const one = seen[0];
    if (
      g.whipRope &&
      !(q.ropeT > W.t) &&
      W.gun.left > 6 * g.eat &&
      W.gun.load <= 0 &&
      seen.filter((o) => o.d < g.whipRope[0] - 0.6).length > (W.t % 8 < 4 ? 1 : 0)
    ) {
      q.spinT = W.t;
      q.spinA = me.aim;
      return point(me.aim, 7);
    }
    const two = seen.find((o) => o !== one && Math.abs(turn(o.a - one.a)) > 0.12 && Math.abs(turn(o.a - one.a)) < 1.3),
      wide = two ? turn(two.a - one.a) : 0;
    if (g.whipCrack) {
      // on him, out, and back: where he turns around on him it cracks
      const k = W.t % (g.whipCrack[3] + 0.06),
        out = 0.46 * (two ? Math.sign(wide) : 1),
        z = k < 0.12 ? k / 0.12 : k < 0.24 ? 2 - k / 0.12 : k < 0.32 ? (k - 0.24) * 4.4 : k < 0.4 ? (0.4 - k) * 4.4 : 0;
      return point(one.a + out * z + (k > 0.4 ? SIN(W.t * 11) * Math.min(0.06, 0.3 / one.d) : 0), one.d + 0.2);
    }
    if (g.whipLasso) {
      // the loop has to lie around as many as possible
      let best = [one.a, one.d],
        n = 1;
      for (const o of seen)
        if (o !== one && Math.hypot(o.f.x - one.f.x, o.f.y - one.f.y) < g.whipLasso[0] * 1.7) {
          best = [one.a + turn(o.a - one.a) / 2, (one.d + o.d) / 2];
          n++;
          break;
        }
      if (n > 1 && W.gun.left <= g.eat * 2) return point(...best);
    }
    if (two && Math.abs(wide) < 0.9) {
      const z = 0.5 - 0.5 * COS(W.t * 6.4);
      return point(one.a - Math.sign(wide) * 0.05 + (wide + Math.sign(wide) * 0.1) * z, one.d + (two.d - one.d) * z + 0.2);
    }
    return point(one.a + SIN(W.t * 11) * Math.min(0.09, 0.42 / one.d), one.d + 0.2);
  }

  // ================================================================ the cards
  C.add('smg', {
    amps: [
      {
        id: 'smg-chewing-gum',
        no: 456,
        name: 'Chewed gum',
        place: 'grip',
        tags: 'reload control',
        show: 'run',
        play: 'You keep it in your cheek until the last round of the magazine. Then it goes along.',
        gain: 'The last round of a magazine glues him to the street until you have loaded',
        price: 'Miss with the last round and you chew for nothing',
        see: 'Pink threads between his boots and the street',
        hear: 'SPLOTCH',
        short: () => 'Last round: he sticks until you’ve loaded',
        build: [B, A],
        from: [],
        ops: [['lastGum', 'set', 1]],
      },
      {
        id: 'smg-banana',
        no: 457,
        name: 'Banana magazine',
        place: 'magazine',
        tags: 'reload trap',
        show: 'come',
        play: 'It is called a banana magazine. Nobody told them how true that is.',
        gain: 'Your empty magazine flies up to 7 m, right in front of him. Who runs over it slides 2.5 m and lies there for 1.2 seconds',
        price: 'Only an empty magazine, and two in the street at most',
        see: 'A yellow peel on the paving, and then a pair of boots in the air',
        hear: 'WHOOPS… thud',
        short: (b) => `Empty magazine = banana peel, ${b.bananaMag[1]} s down`,
        build: [B, A],
        from: [],
        ops: [['bananaMag', 'set', [2.5, 1.2, 25, 7]]],
      },
      {
        id: 'smg-dominoes',
        no: 458,
        name: 'Dominoes',
        place: 'barrel',
        tags: 'group control',
        show: 'come:door',
        play: 'You don’t shoot the group. You shoot the one in front, and let him do the rest.',
        gain: 'Whoever you kill falls against the next one within 2.6 m: 25 damage, flat for 0.8 seconds, up to three in a row',
        price: 'They have to stand behind him',
        see: 'A row of men that tips over, one after the other',
        hear: 'KLONK, klonk, klonk',
        short: (b) => `A kill knocks over the next, ${b.domino[1]}`,
        build: [B],
        from: [],
        ops: [['domino', 'set', [2.6, 25, 0.8, 3]]],
      },
      {
        id: 'smg-just-married',
        no: 459,
        name: 'Just married',
        place: 'stock',
        tags: 'first team',
        show: 'run',
        play: 'Congratulations. The whole street hears where you are going.',
        gain: 'The first man each magazine hits drags tin cans for six seconds: a fifth slower, and he clonks behind every wall',
        price: 'One wedding a magazine',
        see: 'Three tin cans on strings that hop along behind him',
        hear: 'clonk, clonk, kling',
        short: (b) => `First hit: tin cans on his boots, ${b.tinCans[1]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['tinCans', 'set', [0.2, 6]],
          ['soft', 'add', 0.03], // my guess: the range pays nothing for hearing somebody behind a wall
        ],
      },
      {
        id: 'smg-high-five',
        no: 460,
        name: 'High five',
        place: 'hand',
        tags: 'team reload',
        play: 'Your hand is out, his hand is out. Neither of you has to look.',
        gain: 'Start a reload within 2.5 m of a mate: CLAP, and both your guns are full in 0.8 seconds',
        price: 'Once in 18 seconds, and alone you wave at nobody',
        see: 'Two hands and a white star between them',
        hear: 'CLAP',
        short: () => 'Reload next to a mate: both guns full',
        build: [B, A],
        from: [],
        ops: [['highFive', 'set', [2.5, 0.8, 18]]],
      },
      {
        id: 'smg-dance-for-me',
        no: 461,
        name: 'Dance for me',
        place: 'sight',
        tags: 'control far',
        show: 'fight',
        play: 'You don’t aim at him. You aim at his boots, and you smile.',
        gain: 'Three rounds that just miss a man and he hops for 1.2 seconds: no steps, no shots',
        price: 'Then he has the rhythm: the same man only once in four seconds',
        see: 'Dust at his feet, and two knees that go up and down',
        hear: 'pting, pting, pting… DANCE!',
        short: (b) => `${b.hotFeet[0]} near misses: he dances for ${b.hotFeet[2]} s`,
        build: [B, A],
        from: [],
        ops: [['hotFeet', 'set', [3, 0.6, 1.2]]],
      },
    ],
    variants: [
      {
        id: 'balloon',
        no: 440,
        nick: 'Balloon',
        tags: 'control group',
        word: ['PFFT!', 'FWIP-FWIP!'],
        name: 'Balloon',
        play: 'Every hit blows him up a bit, and the fifth lifts him off the street, round as a barrel. Now you only need a pin.',
        gain: 'Five hits, or the hit that would kill him, and he floats for 2.5 seconds. He can’t shoot, and your next hit pops him: 50 within 2.2 m',
        price: 'Rounds do an eighth less, and on the way up they bounce off him',
        see: 'A fat round soldier over the roofs of the cars, with his boots kicking',
        hear: 'pfft, pfft, FWOOP… POP!',
        short: (b) => `${b.balloon[0]} hits and he floats, one more: POP!`,
        build: [B, A],
        from: [],
        ops: [
          ['balloon', 'set', [5, 2.5, 50, 2.2, 1.8]],
          ['dmg', 'mul', 0.88],
        ],
      },
      {
        id: 'pickpocket',
        no: 444,
        nick: 'Pickpocket',
        tags: 'magazine control',
        show: 'fight',
        word: ['SNATCH!', 'YOINK!'],
        name: 'Pickpocket',
        play: 'Why carry rounds when he carries them for you? His magazine gets lighter, yours gets heavier, and then his gun says click.',
        gain: 'Every hit takes two rounds out of his gun and puts them in yours, up to two full magazines. An empty man has to reload',
        price: 'Your own magazine holds half, and rounds do a third less',
        see: 'Little brass rounds that fly from him to you',
        hear: 'tak-ting, tak-ting… click?',
        short: (b) => `Every hit steals ${b.pickpocket[0]} of his rounds`,
        build: [B, A],
        from: [],
        ops: [
          ['pickpocket', 'set', [2, 2]],
          ['mag', 'mul', 0.5],
          ['dmg', 'mul', 0.68],
        ],
      },
      {
        id: 'cardboard-double',
        no: 448,
        nick: 'PaperMan',
        tags: 'reload around',
        show: 'fight',
        word: ['BRAT!', 'TAK-TAK!'],
        name: 'Cardboard double',
        play: 'You reload, and next to you stands you. Flat, brown at the back, with a stick, and very brave.',
        gain: 'Every reload leaves a cardboard you, two at most. Whoever falls for it gets a big ? and takes a third more for three seconds',
        price: 'It breaks after 60 damage, and after two rounds he knows',
        see: 'Two of you, and one of them wobbles',
        hear: 'fwup… HUH?',
        short: (b) => `Reload: a cardboard you. Fooled: +${Math.round(b.cardboard[2] * 100)}%`,
        build: [B, A],
        from: [],
        ops: [['cardboard', 'set', [60, 2, 0.33, 3]]],
      },
      {
        id: 'whip',
        no: 452,
        nick: 'Whip',
        tags: 'hold group',
        word: ['FWIP!', 'WHIP-CRACK!'],
        name: 'Whip',
        play: 'Your rounds hang on a string. You swing your aim, the string comes after it, and the end of it comes last and hits hardest.',
        gain: 'The string cuts through everybody it passes. At the tip a touch does 70% more',
        price: 'It is 15 m long and no longer, and near your hand it does a fifth less',
        see: 'A long yellow line that curls through the street',
        hear: 'fwip-fwip-WHIP-CRACK!',
        short: (b) => `Rounds on a string: swing it, tip ×${b.whip[3]}`,
        build: [B, A],
        from: [],
        ops: [['whip', 'set', [15, 36, 0.8, 1.7]]],
      },
    ],
    subs: {
      balloon: [
        {
          id: 'chain-of-pops',
          no: 441,
          nick: 'PopPopPop',
          tags: 'group',
          name: 'Pop, pop, pop',
          play: 'He pops, and all that air has to go somewhere. It goes into his friends.',
          gain: 'A pop pumps up everybody within 3.5 m by half',
          price: 'Alone he is just one pop',
          short: (b) => `A pop pumps up all within ${b.balloonOn[0]} m`,
          build: [B],
          from: [],
          ops: [['balloonOn', 'set', [3.5, 0.5]]],
        },
        {
          id: 'kite',
          no: 442,
          nick: 'Kite',
          tags: 'control close',
          show: 'fight',
          name: 'Kite',
          play: 'You tie a string to his boot and take him for a walk, and his friends shoot him in the trousers. Then the string snaps.',
          gain: 'He hangs in front of you for four seconds and stops four rounds. Then he shoots off to where you point and pops there, 75',
          price: 'One kite at a time',
          short: (b) => `On your string he stops ${b.balloonKite[1]} rounds`,
          build: [B, A],
          from: [],
          ops: [['balloonKite', 'set', [4, 4, 75]]],
        },
        {
          id: 'party-popper',
          no: 443,
          nick: 'PartyPopper',
          tags: 'control group',
          show: 'fight',
          name: 'Party popper',
          play: 'It rains paper. Everybody has a hat on, and nobody knows who invited you.',
          gain: 'The pop throws confetti: everybody within 4.5 m stumbles about and shoots at nothing for two seconds, sometimes at a friend',
          price: 'It is louder than you',
          short: (b) => `Confetti: all within ${b.balloonParty[0]} m shoot wild`,
          build: [B, A],
          from: [],
          ops: [
            ['balloonParty', 'set', [4.5, 2]],
            ['soft', 'add', 0.04], // my guess: the range pays little for men who shoot past you
          ],
        },
      ],
      pickpocket: [
        {
          id: 'here-you-go-back',
          no: 445,
          nick: 'ReturnedMail',
          tags: 'magazine one',
          show: 'fight',
          name: 'I believe these are yours',
          play: 'His rounds don’t like you. They want to go home, fast.',
          gain: 'Every round above your own magazine glows and does a quarter more',
          price: 'Your own rounds stay plain',
          short: (b) => `Stolen rounds do +${Math.round(b.pickBack * 100)}%`,
          build: [B, A],
          from: [],
          ops: [['pickBack', 'set', 0.25]],
        },
        {
          id: 'empty-pockets',
          no: 446,
          nick: 'HandsUp',
          tags: 'control one',
          show: 'fight',
          name: 'Empty pockets',
          play: 'Click. He looks at his gun, he looks at you, and up go the hands.',
          gain: 'Whoever you emptied stands with his hands up for 1.2 seconds and takes a fifth more',
          price: 'You need four hits first',
          short: (b) => `Empty him: hands up ${b.pickHands[0]} s, +${Math.round(b.pickHands[1] * 100)}%`,
          build: [B, A],
          from: [],
          ops: [['pickHands', 'set', [1.2, 0.2]]],
        },
        {
          id: 'share-it-out',
          no: 447,
          nick: 'RobinHood',
          tags: 'team magazine',
          show: 'fight',
          name: 'Share it out',
          play: 'You take from him and give to your friend. In a brown paper bag, so it looks honest.',
          gain: 'Every twelve stolen rounds make a bag for the closest mate: he fires three extra rounds of 4 at once',
          price: 'Nobody near you, no bag',
          short: (b) => `Every ${b.pickShare[0]} stolen: a bag for your mate`,
          build: [B, A],
          from: [],
          ops: [['pickShare', 'set', [12, 3, 4]]],
        },
      ],
      'cardboard-double': [
        {
          id: 'full-of-nails',
          no: 449,
          nick: 'NailMan',
          tags: 'trap around',
          show: 'fight',
          name: 'Full of nails',
          play: 'He shoots you to pieces. The pieces shoot back.',
          gain: 'When a double breaks or makes room for a new one, ten nails fly at whoever did it, 7 each',
          price: 'It breaks after 30 damage already',
          short: (b) => `It breaks: ${b.cardNails[0]} nails fly back, ${b.cardNails[1]} each`,
          build: [B, A],
          from: [],
          ops: [
            ['cardNails', 'set', [10, 7]],
            ['cardboard', 'set', [30, 2, 0.33, 3]],
          ],
        },
        {
          id: 'it-really-fires',
          no: 450,
          nick: 'PuppetShow',
          tags: 'hold team',
          show: 'fight',
          name: 'It really fires',
          play: 'A string runs from your trigger to his. Now it is three against one.',
          gain: 'Every double fires along with you where you point, for a tenth of your damage',
          price: 'Shoot the double and that gun is gone',
          short: (b) => `The doubles fire along, ${Math.round(b.cardFires * 100)}% each`,
          build: [B, A],
          from: [],
          ops: [['cardFires', 'set', 0.1]],
        },
        {
          id: 'swap-places',
          no: 451,
          nick: 'TaDaa',
          tags: 'moving reload',
          show: 'fight',
          name: 'Ta-daa!',
          play: 'He aims at you, he fires, and it goes thup. You wave from the other side, with a full gun.',
          gain: 'R with rounds in: you change places with your double, and he had a full magazine for you',
          price: 'Once per double, so every second reload is a real one',
          short: () => 'R: swap with your double, full magazine',
          build: [B, A],
          from: [],
          ops: [['cardSwap', 'set', 1]],
        },
      ],
      whip: [
        {
          id: 'crack',
          no: 453,
          nick: 'WhipCrack',
          tags: 'control one',
          show: 'fight',
          name: 'Crack!',
          play: 'You swing out, you jerk back, and a moment later the tip says it out loud. His gun lies on the street.',
          gain: 'Turn your aim around and the tip cracks at that spot: 40 within 1.4 m, and he can’t fire for 1.5 seconds',
          price: 'Swing too small and nothing happens. Once in 0.8 seconds',
          short: (b) => `Jerk back: the tip cracks, ${b.whipCrack[0]}, gun gone`,
          build: [B, A],
          from: [],
          ops: [['whipCrack', 'set', [40, 1.4, 1.5, 0.8]]],
        },
        {
          id: 'lasso',
          no: 454,
          nick: 'Lasso',
          tags: 'group control',
          name: 'Lasso',
          play: 'You let go of the trigger, and the loop goes tight around three men who didn’t know each other that well.',
          gain: 'Let go: a loop of 2.8 m closes where you point, pulls everybody into one heap, 10 each, and ties them for a second',
          price: 'Four rounds on the string first',
          short: (b) => `Let go: a loop pulls them together, ${b.whipLasso[1]}`,
          build: [B, A],
          from: [],
          ops: [['whipLasso', 'set', [2.8, 10, 1]]],
        },
        {
          id: 'skipping-rope',
          no: 455,
          nick: 'SkippingRope',
          tags: 'around control',
          show: 'come',
          name: 'Skipping rope',
          play: 'You turn on your heel, the string goes round, and nobody jumps in time.',
          gain: 'Turn a full circle while you fire: everybody within 8 m falls over, 30 damage, and lies there for 1.2 seconds',
          price: 'You look away for half a turn. Once in three seconds',
          short: (b) => `Turn a circle: all within ${b.whipRope[0]} m fall over`,
          build: [B, A],
          from: [],
          ops: [['whipRope', 'set', [8, 30, 1.2, 3]]],
        },
      ],
    },
    recipes: [
      {
        id: 'pinata',
        no: 462,
        nick: 'Pinata',
        tags: 'magazine group',
        name: 'Piñata',
        need: ['smg-long-magazine', 'balloon'],
        play: 'Somebody filled him with sweets. The sweets are nine millimetres.',
        gain: 'Every pop rains four rounds into your gun',
        price: 'A full gun is full',
        short: (b) => `Every pop: +${b.balloonLoad} rounds for you`,
        build: [B, A],
        from: [],
        ops: [['balloonLoad', 'set', 4]],
      },
      {
        id: 'own-best-friend',
        no: 463,
        nick: 'BestFriend',
        tags: 'reload team',
        name: 'Your own best friend',
        need: ['smg-high-five', 'cardboard-double'],
        play: 'Nobody around? You give yourself a high five. He never says no.',
        gain: 'Your cardboard double counts as a mate too: reload next to it and your gun is full in 0.8 seconds',
        price: 'Once in 15 seconds. His hand is flat, so it stings',
        short: () => 'High five your own double',
        build: [B],
        from: [],
        ops: [['fiveYourself', 'set', 15]],
      },
      {
        id: 'cha-cha-cha',
        no: 464,
        nick: 'ChaChaCha',
        tags: 'control one',
        name: 'Cha-cha-cha',
        need: ['smg-dance-for-me', 'burst-smg'],
        play: 'Three rounds, three steps, and he can’t help it.',
        gain: 'Hit him with three rounds of one burst and he does the cha-cha-cha for 0.9 seconds',
        price: 'Two out of three is no dance',
        short: (b) => `3 hits in a burst: he dances ${b.chaCha} s`,
        show: 'fight',
        build: [B],
        from: [],
        ops: [['chaCha', 'set', 0.9]],
      },
      {
        id: 'very-close-friends',
        no: 465,
        nick: 'CloseFriends',
        tags: 'group control',
        name: 'Very close friends',
        need: ['smg-chewing-gum', 'twin-smg'],
        play: 'Two barrels, two chews, one very long thread. Those two are going to share everything.',
        gain: 'The gum also catches the closest man within 5 m, pulls him in, and each feels 70% of what the other takes, until three seconds after your reload',
        price: 'The last round of the magazine has to hit',
        short: (b) => `Gum for two: share ${Math.round(b.gumPair[1] * 100)}% of the hits`,
        build: [B, A],
        from: [],
        ops: [['gumPair', 'set', [5, 0.7, 3]]],
      },
    ],
  });
  if (node) module.exports = C;
})(typeof self !== 'undefined' ? self : globalThis);
