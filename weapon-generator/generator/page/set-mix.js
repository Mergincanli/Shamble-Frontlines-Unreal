// Round 3, the mixed set: a shotgun that swallows, a Garand that throws its own clay pigeons, an assault rifle with a disco ball,
// and new small parts and recipes for the three older families. The tricks first, then the cards. The drawings are in art-mix.js.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    C = root.CARDS || (node && require('../../levels/page/cards.js')),
    T = root.TRICKS || (node && require('./tricks.js'));
  if (node) require('./round3.js');
  const { on, B, A } = C.KIT3,
    { near, to, turn, live, sees, off, say, boom, fire, flash, meet, mate, nearest, BODY, PI } = T.kit;

  // ================================================================ small tools
  // flat on his back for a moment: he can't walk and can't shoot. art-mix.js draws him lying down
  const flat = (W, f, s, a) => {
    if (f.car || f.hp <= 0) return;
    W.hold(f, s);
    f.lieT = W.t;
    f.lie = W.t + s;
    f.lieA = a;
  };
  // is it in front of him, this far and within so many degrees on either side?
  const ahead = (me, p, far, deg) => near(p, me) < far && Math.abs(turn(to(me, p) - me.aim)) < (deg * PI) / 180;
  // so far you can throw something before it meets a wall
  const room = (W, x, y, a, far) => {
    const w = meet(W.walls, x, y, Math.cos(a), Math.sin(a), far + 0.3);
    return Math.max(0.3, w ? w.t - 0.3 : far);
  };
  // who lost health since the last step, by whatever: a round, a mole, a fuse, a snake. `key` keeps the tricks apart
  const hurt = (W, key) =>
    W.foes.filter((f) => {
      const was = f[key] ?? f.hp;
      f[key] = f.hp;
      return !f.car && f.hp > 0 && f.hp < was - 0.5;
    });
  const others = (W, f, p, r) =>
    live(W)
      .filter((z) => z !== f && near(z, p) < r)
      .sort((a, b) => near(a, p) - near(b, p));
  // over your head and down beside you. The rules put him there at once, the drawing lets him fly for `s` seconds
  const over = (W, f, s, d, lies, word) => {
    const me = W.me,
      from = [f.x, f.y],
      sgn = Math.abs(f.x - me.x) > 0.25 ? -Math.sign(f.x - me.x) : W.luck() < 0.5 ? 1 : -1;
    let spot = null;
    for (const [m, q] of [
      [2.1, sgn],
      [2.1, -sgn],
      [1.1, sgn],
    ]) {
      const a = me.aim + PI - q * 1.2;
      if (room(W, me.x, me.y, a, m) >= m - 0.05) {
        spot = [me.x + Math.cos(a) * m, me.y + Math.sin(a) * m];
        break;
      }
    }
    if (!spot) spot = [me.x - Math.cos(me.aim) * 0.6, me.y - Math.sin(me.aim) * 0.6];
    [f.x, f.y] = spot;
    f.px = f.py = 0;
    if (f.post) f.post = spot.slice();
    f.fly = { from, to: spot, t: W.t, s };
    flat(W, f, s + lies, Math.atan2(spot[1] - from[1], spot[0] - from[0]));
    W.things.push({ kind: 'overhead', f, d, x: spot[0], y: spot[1], at: W.t + s, t: W.t, word, line: word === 'SPLAT!' });
  };

  // ================================================================ the tricks: shotgun
  T.add({
    own: {
      swallow: 0, // [metres, degrees to each side, bullets that fit, shortest breath, what a bullet is worth next to a pellet]
      burp: 0, // [damage, metres, metres it shoves]
      junk: 0, // [metres, damage of a helmet, helmets that fit]
      sendBack: 0, // damage of a bullet that goes home to who fired it
      hic: 0, // [pellets, seconds later]
      whoopee: 0, // [seconds, metres, seconds his friends laugh]
      judo: 0, // [metres, damage, seconds he lies there, seconds until the next one]
      fizz: 0, // [metres you run, damage of the cork, seconds he lies there, metres of foam]
      flyFish: 0, // [damage, seconds he lies there]
      crackers: 0, // [how many, damage, metres]
    },
    units: {
      swallow: [
        ['SwallowCm', 'SwallowHalfAngleDeg', 'BellyRoundCount', 'ShortestBreathS', 'SpitDamageShare'],
        [100, 1, 1, 1, 1],
        [
          'Hold the trigger: enemy bullets this close are swallowed',
          'this many degrees to each side',
          'so many fit',
          'the gun breathes in at least so long',
          'each comes back out and does this share of a pellet',
        ],
      ],
      burp: [
        ['BurpDamage', 'BurpCm', 'BurpShoveCm'],
        [1, 100, 100],
        ['The burp itself does this', 'this far in front of you', 'and shoves them back this much'],
      ],
      junk: [
        ['HelmetSuckCm', 'HelmetShotDamage', 'HelmetBellyCount'],
        [100, 1, 1],
        ['The gun also swallows helmets of the fallen from this far', 'a helmet does this when it comes out', 'so many fit'],
      ],
      sendBack: ['ReturnToSenderDamage', 1, 'A swallowed bullet flies home to whoever fired it and does this'],
      hic: [['HiccupPelletCount', 'HiccupDelayS'], 1, ['After every shot a small one follows with so many pellets', 'so much later']],
      whoopee: [
        ['WhoopeeS', 'LaughCm', 'LaughS'],
        [1, 100, 1],
        ['Whoever you hit makes a noise with every step for so long', 'when he falls his friends this close laugh', 'for so long'],
      ],
      judo: [
        ['ThrowCm', 'ThrowDamage', 'ThrowDownS', 'ThrowCooldownS'],
        [100, 1, 1, 1],
        [
          'Whoever comes this close while you pump or load is thrown over your shoulder',
          'takes this',
          'lies there so long',
          'until you can do it again',
        ],
      ],
      fizz: [
        ['FizzRunCm', 'CorkDamage', 'CorkDownS', 'FoamCm'],
        [100, 1, 1, 100],
        ['Run this far and the next shot also fires a cork', 'it does this', 'and he lies there so long', 'the foam shoves everybody this close'],
      ],
      flyFish: [
        ['FlyFishingDamage', 'FlyFishingDownS'],
        1,
        ['The hook throws him over your head and the landing does this', 'he lies there so long'],
      ],
      crackers: [
        ['CrackerCount', 'CrackerDamage', 'CrackerCm'],
        [1, 1, 100],
        ['So many small crackers jump out of the ring', 'each does this', 'this wide'],
      ],
    },
    cost: {
      lines: (g, n, shots) =>
        (g.swallow ? 1.5 : 0) +
        (g.hic ? g.hic[0] : 0) +
        (g.sendBack ? 1 : 0) +
        (g.junk ? 0.5 : 0) +
        (g.fizz ? 0.3 : 0) +
        (g.crackers ? g.crackers[0] / 2 : 0) +
        0 * shots,
      things: (g) => (g.swallow ? 2 : 0) + (g.junk ? 3 : 0) + (g.fizz ? 1 : 0) + (g.crackers ? g.crackers[0] : 0),
    },
    live: {
      // a bullet that has been caught: it turns around and goes into the horn
      gulped(W, b, dt) {
        const m = muzzle(W),
          d = Math.hypot(m[0] - b.x, m[1] - b.y),
          l = Math.min(d, (15 + (W.t - b.t) * 60) * dt),
          a = Math.atan2(m[1] - b.y, m[0] - b.x) + (d > 0.7 ? 0.55 : 0) * b.s;
        b.x += Math.cos(a) * l;
        b.y += Math.sin(a) * l;
        b.a = a;
        if (d - l > 0.25 && W.t - b.t < 0.9) return true;
        const q = W.trick,
          g = W.g;
        if (!g.swallow) return false;
        if (b.lid) q.lids = Math.min(g.junk ? g.junk[2] : 0, (q.lids || 0) + 1);
        else {
          q.belly = Math.min(g.swallow[2], (q.belly || 0) + 1);
          (q.wrote = q.wrote || []).push(b.from);
        }
        q.gulpT = W.t;
        if (!(q.gulpW > W.t)) {
          q.gulpW = W.t + 0.3;
          say(W, b.lid ? 'GLOMP!' : 'GULP!', W.me.x + 1.1, W.me.y + 0.5, 34 + Math.min(16, (q.belly || 0) * 2));
        }
        return false;
      },
      // the helmet of somebody who doesn't need it any more
      lid(W, l, dt) {
        const g = W.g,
          q = W.trick;
        if (!g.junk || W.t - l.t > 8) return false;
        if (
          q.open &&
          (q.lids || 0) + W.things.filter((o) => o.kind === 'gulped' && o.lid).length < g.junk[2] &&
          ahead(W.me, l, g.junk[0], 40) &&
          sees(W, W.me, l)
        ) {
          // it slides over the street, faster and faster
          l.v = Math.min(13, (l.v || 1) + 16 * dt);
          const a = to(l, W.me);
          l.x += Math.cos(a) * l.v * dt;
          l.y += Math.sin(a) * l.v * dt;
          l.a += dt * l.v * 2;
          if (near(l, W.me) < 1.7) {
            W.things.push({ kind: 'gulped', lid: 1, x: l.x, y: l.y, s: 1, a, t: W.t });
            return false;
          }
        } else l.v = Math.max(0, (l.v || 0) - 20 * dt);
        return true;
      },
      // and out again
      snapshot: (W, o) => W.t - o.t < o.stay,
      lidshot(W, l, dt) {
        const m = 19 * dt,
          w = meet(W.walls, l.x, l.y, Math.cos(l.a), Math.sin(l.a), m),
          x = l.x + Math.cos(l.a) * m,
          y = l.y + Math.sin(l.a) * m,
          f = live(W).find((z) => off(z, l.x, l.y, x, y) < BODY + 0.2);
        l.x = x;
        l.y = y;
        l.gone += m;
        if (f) {
          say(W, 'CLONK!', f.x, f.y, 46);
          W.harm(f, l.d, l.a);
          W.hold(f, 0.6);
          W.fx.push({ kind: 'lidhop', t: W.t, x: f.x, y: f.y, a: l.a });
        } else if (w) W.fx.push({ kind: 'lidhop', t: W.t, x: l.x, y: l.y, a: l.a + PI });
        return !f && !w && l.gone < 16;
      },
      // a letter: it knows where it has to go
      letter(W, l, dt) {
        if (!l.f || l.f.hp <= 0) return false;
        const a = to(l, l.f),
          d = turn(a - l.a),
          m = 17 * dt;
        l.a += Math.max(-9 * dt, Math.min(9 * dt, d));
        const w = meet(W.walls, l.x, l.y, Math.cos(l.a), Math.sin(l.a), m);
        if (w) {
          W.fx.push({ kind: 'tick', t: W.t, x: l.x, y: l.y });
          return false;
        }
        l.x += Math.cos(l.a) * m;
        l.y += Math.sin(l.a) * m;
        if (near(l, l.f) < BODY + 0.25) {
          if (l.f.shield > 0) l.f.shield = Math.min(l.f.shield, 40);
          W.harm(l.f, l.d, l.a, false, 'blast');
          W.fx.push({ kind: 'pop', t: W.t, x: l.x, y: l.y });
          return false;
        }
        return W.t - l.t < 2;
      },
      // the moment he comes down
      overhead(W, o) {
        if (W.t < o.at) return true;
        if (o.f.hp > 0) {
          W.fx.push({ kind: 'splat', t: W.t, x: o.x, y: o.y });
          say(W, o.word, o.x, o.y + 0.4, 50);
          W.harm(o.f, o.d, undefined, false, 'blast');
        }
        return false;
      },
      cork(W, c, dt) {
        const m = 30 * dt,
          w = meet(W.walls, c.x, c.y, Math.cos(c.a), Math.sin(c.a), m),
          x = c.x + Math.cos(c.a) * m,
          y = c.y + Math.sin(c.a) * m,
          f = live(W).find((z) => off(z, c.x, c.y, x, y) < BODY + 0.15);
        c.x = x;
        c.y = y;
        c.gone += m;
        if (f) {
          say(W, 'BONK!', f.x, f.y, 48);
          W.harm(f, c.d, c.a, false, 'blast');
          W.fling(f, c.a, 1.2);
          flat(W, f, c.s, c.a);
        }
        return !f && !w && c.gone < 24;
      },
      // a little cracker that hops between their boots
      jumper(W, j, dt) {
        const age = W.t - j.t;
        if (age >= j.at) {
          boom(W, W.g, j.x, j.y, { r: j.r, d: j.d });
          if (j.no % 2 === 0) say(W, ['PAF!', 'PIF!', 'PAF!'][(j.no / 2) % 3], j.x, j.y, 34);
          return false;
        }
        const h = 0.22; // one hop
        if (age > j.hop) {
          j.hop += h;
          const f = nearest(W, j, 4, (z) => sees(W, j, z)),
            a = f && W.luck() < 0.75 ? to(j, f) + (W.luck() - 0.5) * 0.5 : W.luck() * 6.28;
          j.a = a;
          j.l = Math.min(room(W, j.x, j.y, a, 1.3), f ? Math.max(0.2, near(j, f)) : 1.3);
        }
        j.x += (Math.cos(j.a) * j.l * dt) / h;
        j.y += (Math.sin(j.a) * j.l * dt) / h;
        j.z = Math.abs(Math.sin(((age % h) / h) * PI)) * 0.7;
        return true;
      },
    },
    hooks: {
      // nothing leaves the barrel as long as it breathes in
      waits: (W) => !!W.g.swallow && !W.trick.spit,
      must: (W) => !!W.g.swallow && !!W.trick.spit,
      block(W, b) {
        const g = W.g,
          q = W.trick;
        if (!g.swallow || !q.open || b.mine) return false;
        const flying = W.things.filter((o) => o.kind === 'gulped' && !o.lid).length;
        if ((q.belly || 0) + flying >= g.swallow[2] || !ahead(W.me, b, g.swallow[0], g.swallow[1])) return false;
        W.things.push({ kind: 'gulped', x: b.x, y: b.y, a: b.a, from: b.from, s: W.luck() < 0.5 ? 1 : -1, t: W.t });
        return true;
      },
      rays(W, g, rays, got, cnt) {
        const q = W.trick,
          me = W.me;
        if (!g.swallow) return;
        const n = q.belly || 0;
        if (g.sendBack) {
          // letters don't go out through the fan, see `after`
        } else
          for (let i = 0; i < n; i++) {
            const fan = Math.max(2, g.fan * 0.9),
              o = W.trace(g, {
                x: me.x,
                y: me.y,
                a: me.aim + ((-fan + (2 * fan * (i + W.luck())) / n) * PI) / 180,
                dmg: g.dmg * g.swallow[4],
                np: g.pellets,
              });
            rays.push(o);
            for (const h of o.hits) {
              if (h.shut !== undefined) {
                W.clang(h.f, h.shut, h.a);
                continue;
              }
              got.set(h.f, (got.get(h.f) || 0) + h.d);
              cnt.set(h.f, (cnt.get(h.f) || 0) + 1);
              h.f.from = h.a;
            }
          }
        const r = g.burp[1] + n * 0.1;
        for (const f of live(W))
          if (ahead(me, f, r, 40) && sees(W, me, f)) {
            got.set(f, (got.get(f) || 0) + g.burp[0]);
            W.fling(f, to(me, f), g.burp[2] * (1 + n * 0.08));
          }
        W.fx.push({ kind: 'burp', t: W.t, x: me.x, y: me.y, a: me.aim, r, n });
        if (!g.sendBack && (n > 2 || q.lids))
          say(W, n > 5 ? 'BUUUURP!' : 'BUURP!', me.x + Math.cos(me.aim) * 2, me.y + Math.sin(me.aim) * 2 + 0.5, 44 + n * 2);
      },
      after(W, g, rays, got) {
        const q = W.trick,
          me = W.me;
        if (g.swallow) {
          const n = q.belly || 0;
          if (g.sendBack && n) {
            say(W, 'RETURN TO SENDER!', me.x - 0.4, me.y - 0.2, 40);
            // two letters fit in his mailbox and the neighbours get the rest, so one pull never kills a healthy man
            const box = new Map(),
              fits = (z) => (box.get(z) || 0) < 2;
            q.wrote.forEach((from, i) => {
              const f = from && from.hp > 0 && fits(from) ? from : nearest(W, me, 14, (z) => fits(z) && sees(W, me, z));
              if (f) box.set(f, (box.get(f) || 0) + 1);
              if (f) W.things.push({ kind: 'letter', x: me.x, y: me.y, a: me.aim + (i - (n - 1) / 2) * 0.35, f, d: g.sendBack, t: W.t });
            });
          }
          for (let i = 0; i < (q.lids || 0); i++) {
            const a = me.aim + (i - (q.lids - 1) / 2) * 0.14;
            W.things.push({ kind: 'lidshot', x: me.x + Math.cos(a) * 1.2, y: me.y + Math.sin(a) * 1.2, a, d: g.junk[1], gone: 0, t: W.t });
          }
          if (g.hic) q.hics = [W.t + g.hic[1], g.hic[0] + n];
          q.belly = q.lids = q.spit = q.breath = q.ripe = 0;
          q.wrote = [];
        }
        if (g.fizz && q.fizz >= g.fizz[0]) {
          const [, d, s, r] = g.fizz;
          q.fizz = 0;
          W.things.push({ kind: 'cork', x: me.x + Math.cos(me.aim) * 0.9, y: me.y + Math.sin(me.aim) * 0.9, a: me.aim, d, s, gone: 0, t: W.t });
          W.fx.push({ kind: 'foam', t: W.t, x: me.x, y: me.y, a: me.aim, r });
          say(W, 'POP!', me.x + Math.cos(me.aim) * 1.4 - 0.8, me.y + Math.sin(me.aim) * 1.4, 60);
          for (const f of live(W)) if (ahead(me, f, r, 45) && sees(W, me, f)) W.fling(f, to(me, f), 1.8);
        }
        if (g.flyFish && g.hook)
          for (const f of got.keys())
            if (f.hooked === W.t && f.hp > 0 && !f.car && near(f, me) < 13) {
              f.hooked = 0;
              // the line follows him through the air, see art-mix.js
              W.fx = W.fx.filter((e) => e.kind !== 'rope' || e.f !== f || e.t !== W.t);
              over(W, f, 0.55, g.flyFish[0], g.flyFish[1], 'SPLAT!');
              if (g.leash) f.peg = [f.x, f.y, g.leash[0], W.t + g.leash[1]];
              else f.peg = null;
            }
      },
      kill(W, f) {
        const g = W.g;
        if (g.junk && !f.car) {
          const all = W.things.filter((o) => o.kind === 'lid');
          if (all.length >= 3) all[0].t = -99;
          W.things.push({ kind: 'lid', x: f.x + Math.cos(f.fall) * 0.9, y: f.y + Math.sin(f.fall) * 0.9, a: 0, t: W.t });
        }
        if (g.whoopee && f.toot > W.t) {
          f.toot = 0;
          W.fx.push({ kind: 'toot', t: W.t, x: f.x, y: f.y, big: 1 });
          say(W, 'PFFFRRRT!', f.x, f.y, 50);
          for (const z of others(W, f, f, g.whoopee[1]))
            if (!z.car && sees(W, f, z)) {
              W.hold(z, g.whoopee[2]);
              z.laugh = W.t + g.whoopee[2];
            }
        }
      },
      died(W) {
        const q = W.trick;
        q.belly = q.lids = q.fizz = q.spit = 0;
        q.wrote = [];
        q.open = false;
      },
      step(W, dt, input) {
        const g = W.g,
          q = W.trick,
          me = W.me,
          u = W.gun;
        if (g.swallow) {
          const down = !me.dead && (W.auto ? W.trigger : input.fire),
            [far, deg, fits, least] = g.swallow;
          const was = q.open;
          q.open = down && !q.spit && !u.back && u.load <= 0;
          if (q.open) {
            q.breath = (q.breath || 0) + dt;
            if (u.wait <= 0 && u.up >= g.raise - 1e-6) q.ripe = (q.ripe || 0) + dt;
            if (W.auto && q.ripe > 0 && q.breath >= least) {
              // he waits a little longer while there is something on its way to his mouth
              const food = W.things.some(
                  (b) => (b.kind === 'theirs' && !b.mine && ahead(me, b, far + 5, deg)) || b.kind === 'gulped' || (b.kind === 'lid' && b.v > 0),
                ),
                close = live(W).some((f) => near(f, me) < 3.2);
              if (!food || close || (q.belly || 0) >= fits || q.ripe > 0.6) q.spit = 1;
            }
          } else if (was && !W.auto && !input.fire && !u.back && u.load <= 0 && !me.dead) q.spit = 1;
          else if (!q.spit) q.breath = q.ripe = 0;
        }
        if (q.hics && W.t >= q.hics[0]) {
          const n = q.hics[1];
          q.hics = null;
          if (!me.dead) {
            q.hop = W.t;
            fire(W, { ...g, fan: g.fan * 1.6, lines: [[0, 0]] }, { x: me.x, y: me.y, a: me.aim + (W.luck() - 0.5) * 0.3, k: 1, pellets: n });
            say(W, 'HIC!', me.x - 1.1, me.y + 0.9, 50);
          }
        }
        if (g.whoopee) {
          for (const f of hurt(W, 'hpToot')) {
            if (!(f.toot > W.t)) f.tootAt = f.walk + 0.4;
            f.toot = W.t + g.whoopee[0];
          }
          for (const f of live(W)) {
            if (!(f.toot > W.t) || f.walk < f.tootAt) continue;
            f.tootAt = f.walk + 1.9;
            W.fx.push({ kind: 'toot', t: W.t, x: f.x, y: f.y });
            say(W, ['PFRRT!', 'PRRT!', 'FRRP!', 'PFFT!'][Math.floor(W.luck() * 4)], f.x, f.y - 0.6, 36);
          }
        }
        if (g.judo && !me.dead && (u.wait > 0.12 || u.load > 0) && !(q.judoT > W.t)) {
          const f = nearest(W, me, g.judo[0], (z) => !z.car && !(z.lie > W.t) && sees(W, me, z));
          if (f) {
            q.judoT = W.t + g.judo[3];
            say(W, 'HAI-YAH!', me.x - 0.6, me.y + 1, 48);
            over(W, f, 0.42, g.judo[1], g.judo[2], 'THUD!');
          }
        }
        if (g.fizz) {
          const v = Math.hypot(me.vx, me.vy);
          if (me.dead) q.fizz = 0;
          else if (v > 0.3) {
            const was = q.fizz || 0;
            q.fizz = Math.min(g.fizz[0], was + v * dt);
            q.flatT = W.t;
            if (was < g.fizz[0] && q.fizz >= g.fizz[0]) say(W, 'FZZZ!', me.x - 0.9, me.y + 0.7, 36);
          } else if (q.fizz && W.t - (q.flatT || 0) > 3) q.fizz = 0;
        }
        if (g.crackers && g.lob) {
          // the ball is gone, so the ring has opened there
          for (const b of q.balls || [])
            if (!W.things.includes(b) && (b.kind === 'ball' ? !g.sleep : b.lit)) {
              const n = b.kind === 'ball' && b.skips < (g.skips ? g.skips[0] : 0) ? 2 : g.crackers[0];
              for (let i = 0; i < n; i++)
                W.things.push({
                  kind: 'jumper',
                  no: i,
                  x: b.x,
                  y: b.y,
                  z: 0,
                  a: (i * 2 * PI) / n,
                  l: 1.1,
                  hop: 0.22,
                  at: 0.3 + i * 0.13,
                  d: g.crackers[1],
                  r: g.crackers[2],
                  t: W.t,
                });
            }
          q.balls = W.things.filter((o) => o.kind === 'ball' || o.kind === 'sleeper');
        }
        if (q.hop !== undefined) {
          // the hop of a hiccup
          const k = (W.t - q.hop) / 0.26;
          me.z = k < 1 ? Math.sin(k * PI) * 0.35 : 0;
          if (k >= 1) q.hop = undefined;
        }
      },
    },
  });
  // the mouth of the horn
  const muzzle = (W) => [W.me.x + Math.cos(W.me.aim) * 1.15, W.me.y + Math.sin(W.me.aim) * 1.15];

  // ================================================================ the tricks: Garand
  T.add({
    own: {
      clay: 0, // [damage, metres of the blast, seconds in the air, metres it flies]
      clayN: 0, // so many more at a time
      clayCross: 0, // metres it crosses on either side of the spot you point at
      clayRain: 0, // [shards, damage, metres]
      cheese: 0, // [metres, seconds he sees white, seconds your team sees him]
      dog: 0, // [metres he runs, how many he bowls over, seconds they lie there, damage]
      badNews: 0, // seconds he stands there and reads
      whack: 0, // [seconds in the air, share more he takes up there]
      birdDog: 0, // seconds in the air when the dog has brought it back
    },
    units: {
      clay: [
        ['ClayDamage', 'ClayBlastCm', 'ClayFlightS', 'ClayThrowCm'],
        [1, 100, 1, 100],
        ['A reload from empty tosses a clay pigeon: shoot it in the air and it does this', 'this wide', 'it stays up so long', 'and flies this far'],
      ],
      clayN: ['ClayExtraCount', 1, 'So many more clay pigeons at a time'],
      clayCross: ['SkeetHalfWidthCm', 100, 'The clay pigeon crosses the street over your pointer, this far to either side'],
      clayRain: [
        ['ClayShardCount', 'ClayShardDamage', 'ClayShardCm'],
        [1, 1, 100],
        ['It breaks into so many shards', 'each does this to whoever it falls on', 'they fall on people this close'],
      ],
      cheese: [
        ['PhotoFlashCm', 'PhotoBlindS', 'PhotoLiesS'],
        [100, 1, 1],
        ['Your last round flashes: whoever looks at you from this close sees white', 'for so long', 'and his photo lies where he stood for so long'],
      ],
      dog: [
        ['DogRunCm', 'DogBowlCount', 'DogDownS', 'DogDamage'],
        [100, 1, 1, 1],
        ['The dog fetches your empty clip from this far', 'bowls over so many on the way there and back', 'they lie there so long', 'and take this'],
      ],
      badNews: ['LetterS', 1, 'The first man you hit with a new clip gets a letter: he reads it for so long and does not shoot'],
      whack: [['WhackAirS', 'WhackShare'], 1, ['Whoever the round comes up under flies up for so long', 'and takes this much more up there']],
      birdDog: ['SecondPigeonS', 1, 'The dog brings the clay pigeon back and it goes up again for so long'],
    },
    cost: {
      lines: (g, n, shots) =>
        (g.clay ? (1 + g.clayN + (g.clayRain ? 1 : 0)) / shots : 0) + (g.birdDog ? 1 / shots : 0) + (g.dog ? 0.3 : 0) + (g.cheese ? 1 / shots : 0),
      things: (g) => (g.clay ? 1 + g.clayN : 0) + (g.clayRain ? g.clayRain[0] : 0) + (g.dog ? 1 : 0) + (g.cheese ? 1 : 0),
    },
    live: {
      clay(W, c) {
        const u = (W.t - c.t) / c.life;
        if (c.gone) return false;
        if (u >= 1) {
          W.things.push({ kind: 'dud', x: c.x1, y: c.y1, a: c.a, t: W.t });
          return false;
        }
        c.x = c.x0 + (c.x1 - c.x0) * u;
        c.y = c.y0 + (c.y1 - c.y0) * u;
        c.z = 1.3 + c.up * 4 * u * (1 - u);
        return true;
      },
      dud: (W, d) => W.t - d.t < 1.6,
      // a piece of the clay pigeon on its way down to somebody's helmet
      claybit(W, b) {
        const u = (W.t - b.t) / b.s;
        b.u = u;
        if (b.f && b.f.hp > 0) b.to = [b.f.x, b.f.y];
        if (u < 1) return true;
        const f = nearest(W, { x: b.to[0], y: b.to[1] }, BODY + 0.25);
        if (f) {
          W.harm(f, b.d, undefined, false, 'blast');
          say(W, 'TOK!', f.x, f.y, 32);
        }
        W.fx.push({ kind: 'crumbs', t: W.t, x: b.to[0], y: b.to[1] });
        return false;
      },
      // he fetches the empty clip, there and back, straight through everybody's legs
      dog(W, o, dt) {
        const g = W.g,
          me = W.me;
        if (!g.dog || W.t - o.t > 6) return false;
        if (W.t < o.at) return true;
        const goal = o.back ? me : o,
          tx = o.back ? me.x : o.to[0],
          ty = o.back ? me.y : o.to[1],
          l = Math.hypot(tx - o.x, ty - o.y),
          m = Math.min(l, (o.back ? 9.5 : 12) * dt),
          a = Math.atan2(ty - o.y, tx - o.x);
        void goal;
        if (l > 0.05) {
          if (meet(W.walls, o.x, o.y, Math.cos(a), Math.sin(a), m + 0.1)) return false; // you left, so he finds his own way home
          o.x += Math.cos(a) * m;
          o.y += Math.sin(a) * m;
          o.a = a;
          o.run = (o.run || 0) + m;
        }
        for (const f of live(W))
          if (!f.car && o.n < g.dog[1] && !o.had.has(f) && near(f, o) < BODY + 0.45) {
            o.had.add(f);
            o.n++;
            say(W, ['WOOF!', 'OOF!', 'WAF!'][o.n % 3], f.x, f.y, 46);
            W.fling(f, a + (turn(to(o, f) - a) > 0 ? 0.9 : -0.9), 0.5);
            flat(W, f, g.dog[2], a + PI);
            W.harm(f, g.dog[3], undefined, false, 'blast');
          }
        if (!o.back && l < 0.3) {
          o.back = 1;
          o.t = W.t;
          o.has = g.birdDog && W.g.clay ? 'clay' : 'clip';
        } else if (o.back && l < 0.9) {
          W.fx.push({ kind: 'goodboy', t: W.t, x: o.x, y: o.y });
          if (o.has === 'clay' && !me.dead && !W.things.some((c) => c.kind === 'clay')) {
            toss(W, g, [{ a: me.aim, d: g.clay[0], r: g.clay[1] }], g.birdDog);
            say(W, 'AGAIN!', me.x + 0.9, me.y + 0.6, 46);
          } else say(W, 'GOOD BOY!', me.x + 0.8, me.y + 0.7, 36);
          return false;
        }
        return true;
      },
    },
    hooks: {
      // as long as the pigeon is in the air there is one round, and it is for the pigeon
      waits: (W) => !!W.trick.clayShot && W.things.some((o) => o.kind === 'clay'),
      reload(W, g, left) {
        if (left >= g.eat) return;
        const me = W.me;
        if (g.dog && !W.things.some((o) => o.kind === 'dog')) {
          const a = me.aim,
            l = room(W, me.x, me.y, a, Math.max(3, Math.min(g.dog[0], Math.hypot(W.point[0] - me.x, W.point[1] - me.y) + 1)));
          W.things.push({
            kind: 'dog',
            x: me.x,
            y: me.y,
            a,
            to: [me.x + Math.cos(a) * l, me.y + Math.sin(a) * l],
            had: new Set(),
            n: 0,
            at: W.t + 0.12,
            t: W.t,
          });
        }
        if (!g.clay) return;
        const list = [];
        for (let i = 0; i <= g.clayN; i++) list.push({ a: me.aim + (g.clayN ? (i / g.clayN - 0.5) * 0.5 : 0), d: g.clay[0], r: g.clay[1] });
        toss(W, g, list, g.clay[2]);
        say(W, 'PING!', me.x - 0.9, me.y + 0.4, 58);
      },
      choose(W) {
        const c = W.trick.clayShot && aimClay(W);
        if (c) {
          W.point = [c.x, c.y];
          return to(W.me, c);
        }
        if (!W.g.badNews || !live(W).some((f) => f.reads > W.t)) return undefined;
        // somebody is reading, so his friends come first
        const f = nearest(W, W.me, 22, (z) => !(z.reads > W.t) && !z.car && sees(W, W.me, z));
        if (!f) return undefined;
        W.point = [f.x, f.y];
        return to(W.me, f);
      },
      after(W, g) {
        // the last round of the clip takes a picture
        if (g.cheese && W.gun.left < g.eat * 2 && g.mag < 90) {
          const me = W.me,
            [far, s, stay] = g.cheese;
          W.fx.push({ kind: 'flashbulb', t: W.t, x: me.x, y: me.y, a: me.aim, r: far });
          say(W, 'CHEESE!', me.x + 1, me.y + 0.7, 52);
          for (const f of live(W))
            if (!f.car && ahead(me, f, far, 50) && sees(W, me, f)) {
              f.blind = f.white = W.t + s;
              // the photo stays where he stood and doesn't follow him
              W.things.push({ kind: 'snapshot', x: f.x - 0.35, y: f.y - 0.85, a: (W.luck() - 0.5) * 0.7, stay, t: W.t });
              f.trip = 0.55;
              f.tripT = W.t + s;
              f.look = 0;
            }
        }
      },
      loaded(W) {
        W.trick.mail = 1; // a new clip, a new letter
      },
      landed(W, f) {
        if (f.whack) {
          f.whack = 0;
          flat(W, f, 0.4, f.dir);
        }
      },
      died(W) {
        W.trick.clayShot = 0;
      },
      step(W, dt, input) {
        const g = W.g,
          q = W.trick,
          me = W.me;
        if (g.clay && q.clayShot) {
          const all = W.things.filter((o) => o.kind === 'clay');
          if (!all.length) q.clayShot = 0;
          else if (!me.dead) {
            let pull = false;
            const c = aimClay(W);
            if (W.auto) pull = c && ripe(W, c);
            else {
              pull = input.fire && !q.clayDown;
              q.clayDown = input.fire;
            }
            if (pull) {
              q.clayShot--;
              const a = W.auto ? to(me, c) + (q.clayOk ? 0 : 0.09) : me.aim,
                hit = all.find((o) => {
                  const l = near(o, me);
                  return (
                    Math.abs(turn(to(me, o) - a)) < Math.max(0.04, 0.55 / Math.max(1, l)) && (g.clayCross || sees(W, me, o)) && (q.clayOk || !W.auto)
                  );
                });
              me.aim = a;
              const l = hit ? near(hit, me) : 16;
              W.fx.push({
                kind: 'clayline',
                t: W.t,
                a: [me.x + Math.cos(a) * 0.9, me.y + Math.sin(a) * 0.9],
                b: [me.x + Math.cos(a) * l, me.y + Math.sin(a) * l],
                z: hit ? hit.z : 2.2,
              });
              flash(W, g);
              if (hit) burstClay(W, g, hit);
              else {
                q.clayOk = true;
                say(W, 'MISSED!', me.x + 1, me.y + 0.8, 36);
              }
            }
          }
        }
        if (g.badNews) {
          if (q.mail === undefined) q.mail = 1;
          for (const f of hurt(W, 'hpMail'))
            if (f.reads > W.t) {
              // that was enough reading
              f.reads = 0;
              f.held = Math.min(f.held, W.t + 0.2);
            } else if (q.mail) {
              q.mail = 0;
              f.reads = W.t + g.badNews;
              W.hold(f, g.badNews);
              say(W, ['OH NO…', 'MY MARY…', 'THE BAKER?!'][Math.floor(W.luck() * 3)], f.x, f.y + 0.7, 38);
            }
        }
        if (g.whack && g.burrow) {
          for (const m of q.moles || [])
            if (!W.things.includes(m) && !m.told) {
              m.told = 1;
              for (const f of live(W))
                if (!f.car && Math.hypot(f.x - m.x, f.y - m.y) < g.burrow[1] + BODY) {
                  W.float(f, g.whack[0]);
                  f.r = BODY;
                  f.whack = W.t + g.whack[0];
                  f.mark = f.whack;
                  f.markBy = g.whack[1];
                  f.whackHp = f.hp;
                }
            }
          for (const f of W.foes)
            if (f.whack && f.whackHp - f.hp > 3) {
              f.whackHp = f.hp;
              say(W, 'WHACK!', f.x, f.y + 0.6, 60);
            }
          q.moles = W.things.filter((o) => o.kind === 'mole');
        }
      },
    },
  });
  // which one he looks at: the pigeon he still has a round for
  const aimClay = (W) => W.things.filter((o) => o.kind === 'clay').sort((a, b) => a.t + a.life - b.t - b.life)[0];
  // is this the best moment? He looks along its path and counts heads
  function ripe(W, c) {
    const age = W.t - c.t,
      worth = (u, late) => {
        const p = { x: c.x0 + (c.x1 - c.x0) * u, y: c.y0 + (c.y1 - c.y0) * u };
        let v = 0;
        for (const f of live(W)) {
          const q = Math.hypot(f.x + Math.cos(f.dir) * (f.v || 0) * late - p.x, f.y + Math.sin(f.dir) * (f.v || 0) * late - p.y) - BODY;
          if (q < c.r && sees(W, p, f)) v += Math.min(f.hp, c.d * (1 - (0.5 * Math.max(0, q)) / c.r)) + (f.hp <= c.d * 0.7 ? 30 : 0);
        }
        return v;
      };
    if (age < 0.24) return false;
    if (age > c.life - 0.16) return true;
    const now = worth(age / c.life, 0);
    let best = 0;
    for (let t = age + 0.05; t < c.life - 0.1; t += 0.05) best = Math.max(best, worth(t / c.life, t - age) - (t - age) * 14);
    return now >= best && (now > 0 || age > c.life * 0.6);
  }
  function burstClay(W, g, c) {
    const u = W.gun;
    c.gone = 1;
    W.fx.push({ kind: 'claypop', t: W.t, x: c.x, y: c.y, z: c.z, r: c.r });
    boom(W, g, c.x, c.y, { r: c.r, d: c.d, cap: 95, ring: 12, touch: 1, fling: 0.8 });
    say(W, 'KA-BOOM!', c.x, c.y, 58);
    if (g.clayRain) {
      const [n, d, r] = g.clayRain,
        at = others(W, null, c, r).filter((f) => sees(W, c, f));
      for (let i = 0; i < n; i++) {
        const f = at.length && i < at.length * 3 ? at[i % at.length] : null,
          a = W.luck() * 6.28,
          l = 0.8 + W.luck() * r * 0.6;
        W.things.push({
          kind: 'claybit',
          x: c.x,
          y: c.y,
          z: c.z,
          f,
          to: f ? [f.x, f.y] : [c.x + Math.cos(a) * l, c.y + Math.sin(a) * l],
          s: 0.45 + i * 0.07,
          d,
          no: i,
          t: W.t,
        });
      }
    }
    if (u.back) {
      // the new clip is in at once
      u.left = u.back;
      u.back = 0;
      u.load = 0;
      u.wait = 0.12;
      u.fresh = u.left >= g.mag;
      W.fx.push({ kind: 'click', t: W.t, x: W.me.x, y: W.me.y });
      T.loaded(W, g);
    }
  }
  // up they go, and there is one round in the chamber for each of them
  function toss(W, g, list, s) {
    const me = W.me,
      q = W.trick;
    list.forEach((o, i) => {
      let p = [me.x + Math.cos(me.aim) * 0.6, me.y + Math.sin(me.aim) * 0.6],
        e;
      if (g.clayCross) {
        // over the whole street, right above the spot you point at
        const b = o.a + (PI / 2) * (W.luck() < 0.5 ? 1 : -1);
        p = [W.point[0] - Math.cos(b) * g.clayCross, W.point[1] - Math.sin(b) * g.clayCross];
        e = [W.point[0] + Math.cos(b) * g.clayCross, W.point[1] + Math.sin(b) * g.clayCross];
      } else {
        const l = room(W, me.x, me.y, o.a, g.clay[3]);
        e = [me.x + Math.cos(o.a) * l, me.y + Math.sin(o.a) * l];
      }
      W.things.push({
        kind: 'clay',
        x: p[0],
        y: p[1],
        z: 1.3,
        x0: p[0],
        y0: p[1],
        x1: e[0],
        y1: e[1],
        a: o.a,
        up: 0.9,
        life: s + i * 0.12,
        d: o.d,
        r: o.r,
        t: W.t,
      });
    });
    q.clayShot = list.length;
    q.clayOk = W.luck() < 0.8; // nobody hits them all
    q.clayDown = !W.auto; // let go first, then pull
  }

  // ================================================================ the tricks: assault rifle
  T.add({
    own: {
      disco: 0, // [seconds, metres, seconds until the next one, metres you throw it, damage when it comes down, metres]
      discoLight: 0, // share more whoever dances takes
      discoPair: 0, // share of a hit the partner feels
      conga: 0, // [metres a second, share of a hit that goes on to the one behind him]
      bald: 0, // [hits in a row, seconds with his hands on his head, share more he takes from then on]
      shiny: 0, // metres around a bald dancer
      toast: 0, // [share of the reload that is left when you never let go, the same when you did]
      cover: 0, // [metres, seconds between the rounds, damage]
      haunt: 0, // [seconds, share of the damage]
    },
    units: {
      disco: [
        ['DiscoS', 'DiscoCm', 'DiscoCooldownS', 'DiscoThrowCm', 'DiscoFallDamage', 'DiscoFallCm'],
        [1, 100, 1, 100, 1, 100],
        [
          'The reload key with rounds in throws a mirror ball that hangs there so long',
          'everybody this close dances and cannot shoot, friends too',
          'until you can do it again',
          'as far as you can throw it',
          'when it comes down it does this',
          'this wide',
        ],
      ],
      discoLight: ['SpotlightShare', 1, 'Whoever dances takes this much more'],
      discoPair: ['SlowDanceShare', 1, 'Two who dance next to each other hold on: each feels this share of what the other takes'],
      conga: [
        ['CongaCmS', 'CongaShare'],
        [100, 1],
        ['Dancers line up and the first one walks to your pointer this fast', 'and the one behind him feels this share of every hit'],
      ],
      bald: [
        ['HaircutHits', 'HaircutS', 'BaldShare'],
        1,
        [
          'So many hits in a row and he is bald',
          'he holds his head for so long and does not shoot',
          'and takes this much more from everybody from then on',
        ],
      ],
      shiny: ['ShinyHeadCm', 100, 'A bald dancer is a mirror ball too: whoever is this close to him dances along'],
      toast: [
        ['ToastReloadShare', 'ColdReloadShare'],
        1,
        ['Empty the magazine without letting go and the reload takes this share of its time', 'let go once and it takes this'],
      ],
      cover: [
        ['CoverCm', 'CoverBeatS', 'CoverDamage'],
        [100, 1, 1],
        ['While you reload the closest friend within this distance fires for you', 'one round in so many seconds', 'and each does this'],
      ],
      haunt: [['HauntS', 'HauntShare'], 1, ['When you die your shadow stays so long and keeps shooting', 'for this share of your damage']],
    },
    cost: {
      lines: (g) => (g.cover ? 1.5 : 0) + (g.disco ? 0.4 : 0) + (g.haunt ? 0.5 : 0),
      things: (g) => (g.disco ? 1 : 0) + (g.haunt ? 1 : 0),
    },
    live: {
      mirrorball(W, o, dt) {
        const g = W.g;
        if (!g.disco) return false;
        if (o.to) {
          // it still flies
          const l = Math.hypot(o.to[0] - o.x, o.to[1] - o.y),
            k = Math.min(l, 15 * dt);
          if (l > 0.06) {
            o.x += ((o.to[0] - o.x) / l) * k;
            o.y += ((o.to[1] - o.y) / l) * k;
            o.t = W.t;
            return true;
          }
          o.to = null;
          o.on = W.t;
          say(W, 'BOOGIE!', o.x, o.y + 1.2, 56);
        }
        if (o.fall) {
          if (W.t < o.fall + 0.22) return true;
          W.fx.push({ kind: 'mirrors', t: W.t, x: o.x, y: o.y });
          boom(W, g, o.x, o.y, { r: g.disco[5], d: g.disco[4], cap: 95 });
          say(W, 'KLIRRR!', o.x, o.y, 54);
          return false;
        }
        const all = live(W).filter((f) => !f.car),
          on2 = all.filter((f) => Math.hypot(f.x - o.x, f.y - o.y) < o.r && sees(W, o, f));
        if (g.shiny)
          for (const b of [...on2])
            if (b.bald) {
              b.shine = W.t + 0.1;
              for (const f of all) if (!on2.includes(f) && near(f, b) < g.shiny && sees(W, b, f)) on2.push(f);
            }
        if (g.conga) for (const f of all) if (f.conga === o && !on2.includes(f)) on2.push(f); // they left the ring, but not the party
        if (W.t - o.on > o.life) {
          o.fall = W.t;
          return true;
        }
        for (const f of on2) {
          W.dance(f, 0.1);
          f.boogie = W.t + 0.1;
          if (g.discoLight) {
            f.mark = Math.max(f.mark || 0, W.t + 0.1);
            f.markBy = g.discoLight;
          }
        }
        if (Math.hypot(W.me.x - o.x, W.me.y - o.y) < o.r && !W.me.dead) W.trick.boogie = W.t + 0.1;
        if (g.discoPair) couples(W, g, o, on2, dt);
        if (g.conga) conga(W, g, o, on2, dt);
        return true;
      },
      // your shadow, after you have gone
      haunt(W, h) {
        const g = W.g;
        if (!g.haunt || W.t - h.t > g.haunt[0]) return false;
        if (W.t < h.at || W.t - h.last < g.beat * 1.6) return true;
        const f = nearest(W, h, 22, (z) => sees(W, h, z));
        if (!f) return true;
        h.last = W.t;
        h.a = to(h, f);
        fire(W, g, { x: h.x, y: h.y, a: h.a, k: g.haunt[1], ghost: 1 });
        return true;
      },
    },
    hooks: {
      // you can dance or you can shoot
      waits: (W) => W.trick.boogie > W.t,
      press(W, g) {
        const q = W.trick;
        if (!g.disco || q.discoT > W.t) return false;
        const me = W.me,
          a = Math.atan2(W.point[1] - me.y, W.point[0] - me.x),
          l = room(W, me.x, me.y, a, Math.min(g.disco[3], Math.hypot(W.point[0] - me.x, W.point[1] - me.y)));
        q.discoT = W.t + g.disco[2];
        W.things.push({
          kind: 'mirrorball',
          x: me.x + Math.cos(a) * 0.6,
          y: me.y + Math.sin(a) * 0.6,
          to: [me.x + Math.cos(a) * l, me.y + Math.sin(a) * l],
          r: g.disco[1],
          life: g.disco[0],
          more: 0,
          t: W.t,
        });
        W.gun.wait = Math.max(W.gun.wait, 0.35);
        return true;
      },
      reload(W, g, left) {
        const u = W.gun,
          me = W.me,
          q = W.trick;
        if (g.toast) {
          const hot = left < g.eat && (q.row || 0) >= g.mag / g.eat - 1e-6,
            k = hot ? g.toast[0] : g.toast[1];
          q.ding = hot;
          u.wait -= u.load * (1 - k);
          u.load *= k;
          u.loadAll *= k;
        }
        if (g.cover && u.load > 0.5) {
          const s = W.luck() < 0.5 ? 1 : -1,
            x = me.x + Math.cos(me.aim + (s * PI) / 2) * 1.5,
            y = me.y + Math.sin(me.aim + (s * PI) / 2) * 1.5;
          let last = W.t + 0.12;
          say(W, 'COVER ME!', me.x - 0.7, me.y + 1, 44);
          mate(W, {
            x,
            y,
            dir: me.aim,
            covers: 1,
            until: W.t + u.load,
            think(m) {
              if (W.me.dead || !W.g.cover || (W.gun.load <= 0 && W.t > m.t + 0.1)) return false;
              const f = (W.last && W.last.hp > 0 && sees(W, m, W.last) && W.last) || nearest(W, m, 20, (z) => sees(W, m, z));
              if (!f) return true;
              m.dir = to(m, f);
              if (W.t - last >= W.g.cover[1]) {
                last = W.t;
                fire(
                  W,
                  { ...W.g, fan: 1.5, dmg: W.g.cover[2], lines: [[0, 0]], pierce: 0, bounce: 0 },
                  { x: m.x, y: m.y, a: m.dir, k: 1, pellets: 1 },
                );
              }
              return true;
            },
          });
        }
      },
      after(W) {
        W.trick.row = (W.trick.row || 0) + 1;
      },
      loaded(W, g) {
        const q = W.trick;
        q.row = 0;
        if (q.ding) {
          q.ding = 0;
          W.fx.push({ kind: 'toast', t: W.t, x: W.me.x, y: W.me.y });
          say(W, 'DING!', W.me.x + 0.9, W.me.y + 0.8, 52);
        }
        void g;
      },
      died(W, f, a) {
        const g = W.g,
          me = W.me;
        if (!g.haunt) return;
        void f;
        const b = (a || 0) + PI / 2,
          l = room(W, me.x, me.y, b, 1.4) >= 1.35 ? 1.4 : -1.4;
        W.things = W.things.filter((o) => o.kind !== 'haunt');
        W.things.push({ kind: 'haunt', x: me.x + Math.cos(b) * l, y: me.y + Math.sin(b) * l, a: me.aim, at: W.t + 0.5, last: 0, t: W.t });
        say(W, 'NOT ME!', me.x + Math.cos(b) * l, me.y + Math.sin(b) * l + 0.6, 44);
      },
      step(W, dt) {
        const g = W.g,
          q = W.trick,
          me = W.me,
          u = W.gun;
        if (g.bald) {
          const [n, s, more] = g.bald;
          for (const f of hurt(W, 'hpHair')) {
            if (f.bald) continue;
            f.snip = W.t - (f.snipT || -9) < 1 ? f.snip + 1 : 1;
            f.snipT = W.t;
            if (f.snip > 1) W.fx.push({ kind: 'hair', t: W.t, x: f.x, y: f.y, a: f.snip * 2, n: f.snip });
            if (f.snip < n) continue;
            f.bald = W.t;
            f.ashamed = W.t + s;
            W.hold(f, s);
            W.fx.push({ kind: 'lidhop', t: W.t, x: f.x, y: f.y, a: to(me, f), high: 1 });
            say(W, 'SNIP SNAP!', f.x, f.y + 0.7, 50);
          }
          // no helmet, so everybody hits him harder. In the light of the ball that number counts
          for (const f of live(W))
            if (f.bald && !(g.discoLight && f.boogie > W.t)) {
              f.mark = W.t + 9;
              f.markBy = more;
            }
        }
        if (g.toast && u.idle > 0.4) q.row = Math.min(q.row || 0, 0);
        if (q.boogie > W.t) me.aim += dt * 10;
        if (g.disco && W.auto && !me.dead && !u.back && u.load <= 0 && !(q.discoT > W.t) && u.left < g.mag) {
          // the spot with the most feet, and not his own
          let best = null,
            bv = 1.5;
          const all = live(W).filter((f) => !f.car);
          for (const a of all)
            for (const b of all) {
              const p = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
                d = near(p, me);
              if (d < g.disco[1] + 0.6 || d > g.disco[3] || !sees(W, me, p)) continue;
              const v = all.reduce((s, f) => s + (Math.hypot(f.x - p.x, f.y - p.y) < g.disco[1] - 0.3 && sees(W, p, f) ? 1 : 0), 0) - d * 0.01;
              if (v > bv) {
                bv = v;
                best = p;
              }
            }
          if (best) {
            W.point = [best.x, best.y];
            T.press(W, g);
          }
        }
      },
    },
  });
  // two and two: they shuffle towards each other, hold on, and turn
  function couples(W, g, o, list, dt) {
    const left = new Set(list.filter((f) => !(f.partner && f.partner.hp > 0 && list.includes(f.partner))));
    for (const f of [...left]) {
      if (!left.has(f)) continue;
      left.delete(f);
      f.partner = null;
      const p = [...left].sort((a, b) => near(a, f) - near(b, f))[0];
      if (!p || near(p, f) > 5) continue;
      left.delete(p);
      f.partner = p;
      p.partner = f;
      f.felt = f.hp;
      p.felt = p.hp;
      say(W, 'AWWW!', (f.x + p.x) / 2, (f.y + p.y) / 2 + 0.4, 38);
    }
    for (const f of list) {
      const p = f.partner;
      if (!p || !list.includes(p) || p.partner !== f) continue;
      if (f.felt - f.hp > 0.5 && p.hp > 0) {
        const d = (f.felt - f.hp) * g.discoPair;
        f.felt = f.hp;
        W.fx.push({ kind: 'ouchlove', t: W.t, x: (f.x + p.x) / 2, y: (f.y + p.y) / 2 });
        W.harm(p, d);
        p.felt = p.hp;
      }
      if (f.id > p.id) continue;
      const d = Math.hypot(p.x - f.x, p.y - f.y) || 1,
        a = to(f, p) + dt * 2.4,
        l = d + (0.62 - d) * Math.min(1, dt * 3.4),
        x = (f.x + p.x) / 2,
        y = (f.y + p.y) / 2;
      [f.x, f.y] = [x - (Math.cos(a) * l) / 2, y - (Math.sin(a) * l) / 2];
      [p.x, p.y] = [x + (Math.cos(a) * l) / 2, y + (Math.sin(a) * l) / 2];
      if (l < 1) {
        f.hug = p.hug = W.t + 0.1;
        f.hugA = a;
        p.hugA = a + PI;
      }
    }
  }

  // hands on the shoulders of the one before you, and the first one walks to where you point
  function conga(W, g, o, list, dt) {
    const row = (o.row = (o.row || []).filter((f) => list.includes(f)));
    for (const f of list)
      if (!row.includes(f)) {
        row.push(f);
        f.conga = o;
        f.felt = f.hp;
        if (row.length === 2) say(W, 'CONGA!', f.x, f.y + 0.8, 54);
      }
    if (!row.length) return;
    // without a hand on the mouse they wander through the middle in a wide curve
    const goal = W.auto
        ? [(W.me.x + o.x) / 2 + Math.sin((W.t - o.on) * 1.5 + 0.6) * 4, (W.me.y + o.y) / 2 + Math.cos((W.t - o.on) * 1.5 + 0.6) * 0.8]
        : W.point,
      walk = (f, x, y, m, stop) => {
        const l = Math.hypot(x - f.x, y - f.y);
        if (l <= stop) return;
        const a = Math.atan2(y - f.y, x - f.x),
          k = Math.min(l - stop, m);
        f.dir = a;
        if (meet(W.walls, f.x, f.y, Math.cos(a), Math.sin(a), k + 0.3)) return;
        f.x += Math.cos(a) * k;
        f.y += Math.sin(a) * k;
        f.walk += k;
        f.post = f.post && [f.x, f.y];
      };
    row.forEach((f, i) => {
      f.kick = W.t + 0.1;
      if (i) walk(f, row[i - 1].x, row[i - 1].y, g.conga[0] * 2 * dt, 0.95);
      else walk(f, goal[0], goal[1], g.conga[0] * dt, 0.6);
      f.linked = i ? row[i - 1] : null;
    });
    // what hits one goes on to the one behind him
    const felt = row.map((f) => Math.max(0, f.felt - f.hp));
    row.forEach((f, i) => {
      if (felt[i] > 0.5 && row[i + 1]) W.harm(row[i + 1], felt[i] * g.conga[1]);
    });
    for (const f of row) f.felt = f.hp;
  }

  // ================================================================ the cards
  C.add('shotgun', {
    amps: [
      {
        id: 'shotgun-whoopee',
        no: 584,
        name: 'Whoopee cushion',
        place: 'pocket',
        tags: 'team walls',
        show: 'run',
        play: 'You hit him, and from then on every step he takes goes PFRRT. Good luck sneaking through that alley.',
        gain: 'Whoever you hit toots with every step for 6 seconds, also behind a wall. When he falls, his friends within 4 m laugh for a second and forget to shoot',
        price: 'Whoever stands still makes no noise. 3% less damage',
        see: 'PFRRT! in small letters, step by step along the other side of a wall',
        hear: 'PFRRT… PFRRT… PFRRT',
        short: (b) => `Every step he takes toots, ${b.whoopee[0]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['whoopee', 'set', [6, 4, 1]],
          ['dmg', 'mul', 0.97],
          ['soft', 'add', 0.05], // my guess: the range gives nothing for knowing where he is
        ],
      },
      {
        id: 'shotgun-over-the-shoulder',
        no: 585,
        name: 'Over the shoulder',
        place: 'hand',
        tags: 'close control',
        show: 'come',
        play: 'He thought you were busy loading. Now he lies behind you and looks at the sky.',
        gain: 'Whoever comes within 2.5 m while you pump or load flies over your shoulder: 25, and he lies there for 1.3 seconds. A shield doesn’t help him',
        price: 'Once in four seconds. And now he is behind you',
        see: 'A man who flies over your head in an arc',
        hear: 'HAI-YAH! … THUD',
        short: (b) => `Too close while you load: he flies, ${b.judo[1]}`,
        build: [B, A],
        from: [],
        ops: [['judo', 'set', [2.5, 25, 1.3, 4]]],
      },
      {
        id: 'shotgun-shaken',
        no: 586,
        name: 'Shaken',
        place: 'barrel',
        tags: 'moving one',
        play: 'You run, the bubbles rise, the whole gun trembles. Then you pull, and the cork has to go somewhere.',
        gain: 'Run 12 m and the next shot also fires a cork: 35, and he is on his back for a second. The foam shoves everybody within 3 m',
        price: 'Stand still for three seconds and the fizz is gone',
        see: 'White foam at the muzzle, and a cork as big as a fist',
        hear: 'FZZZ… POP! … BONK',
        short: (b) => `Run ${b.fizz[0]} m, and the cork pops: ${b.fizz[1]}`,
        build: [B, A],
        from: [],
        ops: [['fizz', 'set', [12, 35, 1, 3]]],
      },
    ],
    variants: [
      {
        id: 'swallow',
        no: 580,
        nick: 'Swallow',
        tags: 'hold close',
        show: 'fight',
        word: ['HUP!', 'BLORP!'],
        name: 'Swallow',
        play: 'Hold the trigger and the barrel breathes in. Their bullets go in, GULP. Let go and they all come back out, with a burp.',
        gain: 'Hold: every bullet that comes at you within 6 m is swallowed, up to 8. Let go: each one comes back as two pellets, and the burp shoves everybody within 3.4 m. The horn keeps the pellets closer together',
        price: 'It fires when you let go. While you reload the mouth is shut',
        see: 'A brass horn on a red bellows. Bullets turn around in the air and vanish in it',
        hear: 'HHHUUUH… GULP… BUURP!',
        short: (b) => `Hold: eats ${b.swallow[2]} bullets. Let go: burp`,
        build: [B, A],
        from: [],
        ops: [
          ['swallow', 'set', [6, 32, 8, 0.1, 2]],
          ['burp', 'set', [20, 3.4, 1.2]],
          ['fan', 'mul', 0.85],
          ['beat', 'mul', 0.88],
          ['cap', 'set', 99],
          ['soft', 'add', 0.05], // my guess: the range hardly counts that you stay alive
        ],
      },
    ],
    subs: {
      swallow: [
        {
          id: 'big-stomach',
          no: 581,
          nick: 'BigStomach',
          tags: 'hold group',
          show: 'fight',
          name: 'Eats everything',
          play: 'Bullets are only the starter. The helmet of the man you just shot slides over the street, into the horn, and out again.',
          gain: 'The belly holds 14 bullets, and three helmets of the fallen from up to 9 m away. A helmet comes out as a helmet: 33, and he sees stars',
          price: 'You have to look at the helmet while you hold',
          see: 'A helmet that slides over the paving stones by itself',
          hear: 'GLOMP… CLONK!',
          short: (b) => `Eats helmets too, spits them: ${b.junk[1]}`,
          build: [B, A],
          from: [],
          ops: [
            ['swallow', 'set', [6, 32, 14, 0.1, 2]],
            ['junk', 'set', [9, 33, 3]], // three on one head stay under 100
          ],
        },
        {
          id: 'spit-it-back',
          no: 582,
          nick: 'ReturnToSender',
          tags: 'hold around',
          show: 'fight',
          name: 'Return to sender',
          play: 'Every bullet is a letter, and it says who sent it. You open the mailbox, and they all fly home.',
          gain: 'Each swallowed bullet flies back by itself to whoever fired it: 34, wherever you look. Two fit in his mailbox, his neighbours get the rest',
          price: 'Nobody writes, nothing to send back',
          see: 'White envelopes that each fly to another man',
          hear: 'flap-flap-flap… POW',
          short: (b) => `Each bullet flies home to its owner: ${b.sendBack}`,
          build: [B, A],
          from: [],
          ops: [
            ['sendBack', 'set', 34],
            ['burp', 'set', [22, 3.4, 1.4]],
          ],
        },
        {
          id: 'hiccup',
          no: 583,
          nick: 'Hiccup',
          tags: 'hold luck',
          name: 'Hiccup',
          play: 'It ate too fast. After every burp the gun hiccups, goes off once more, and you hop.',
          gain: 'A third of a second after every shot a small one follows for free: 3 pellets, and one more for every bullet it ate',
          price: 'HIC! You don’t really choose where it goes',
          see: 'You hop, and a second, wider flash comes after the first',
          hear: 'BUURP… HIC!',
          short: (b) => `Then it hiccups: ${b.hic[0]} pellets more`,
          build: [B, A],
          from: [],
          ops: [['hic', 'set', [3, 0.35]]],
        },
      ],
    },
    recipes: [
      {
        id: 'fly-fishing',
        no: 587,
        nick: 'FlyFishing',
        tags: 'control one',
        name: 'Fly fishing',
        need: ['shotgun-over-the-shoulder', 'grapnel'],
        play: 'You cast, he bites, and he goes over your head in one long arc. SPLAT. No reeling.',
        gain: 'The hook throws him over your head from up to 13 m away: 20, and he lies next to you like a fish for 1.2 seconds',
        price: 'You only catch who you hit, and then he lies next to you',
        see: 'A man at the end of a line, high over your head',
        hear: 'fwiiieeet… SPLAT!',
        short: (b) => `Hooked: over your head, SPLAT, ${b.flyFish[0]}`,
        build: [B],
        from: [],
        ops: [['flyFish', 'set', [20, 1.2]]],
      },
      {
        id: 'new-years-eve',
        no: 588,
        nick: 'NewYearsEve',
        tags: 'group around',
        name: 'New Year’s Eve',
        need: ['shotgun-shaken', 'firecracker'],
        play: 'The ring opens and six little ones jump out. They hop around between the boots until the last one has gone off.',
        gain: 'Six small crackers jump out of every ring and go off one by one: 5 each, a metre around',
        price: 'They hop where they like',
        see: 'Six red crackers that hop between their boots',
        hear: 'PIF! PAF! PAF! PIF!',
        short: (b) => `${b.crackers[0]} little crackers hop out, ${b.crackers[1]} each`,
        build: [B, A],
        from: [],
        ops: [['crackers', 'set', [6, 5, 1]]],
      },
    ],
  });

  C.add('semi', {
    amps: [
      {
        id: 'semi-good-boy',
        no: 599,
        name: 'Good boy',
        place: 'stock',
        tags: 'reload group',
        play: 'PING, and there goes your clip. The dog thinks you threw it for him. He has never been so happy, and he doesn’t look where he runs.',
        gain: 'Every empty reload he fetches the clip, up to 13 m out and back. He bowls over the first three in his way: 12, and they lie there for a second',
        price: 'He runs in a straight line, so aim before you empty your clip',
        see: 'A brown dog that races through their legs, with your clip in his mouth',
        hear: 'PING! … WOOF! OOF! OOF!',
        short: (b) => `Empty: the dog bowls over ${b.dog[1]} of them`,
        build: [B, A],
        from: [],
        ops: [['dog', 'set', [13, 3, 1, 12]]],
      },
      {
        id: 'semi-bad-news',
        no: 601,
        name: 'Bad news',
        place: 'load',
        tags: 'first one control',
        play: 'With every clip comes a letter from home. His Mary has married the baker. He has to read that twice.',
        gain: 'The first man you hit with a new clip stands there and reads for 2.5 seconds. He doesn’t walk and he doesn’t shoot',
        price: 'Hit him again and he puts the letter away. So shoot his friends first',
        see: 'A soldier with a white letter, and two blue tears that fly off him',
        hear: 'flap… “Oh no.” … snif',
        short: (b) => `First hit: he stops to read, ${b.badNews} s`,
        build: [B, A],
        from: [],
        ops: [
          ['badNews', 'set', 2.5],
          ['soft', 'add', 0.04], // my guess: one man less who shoots at your team
        ],
      },
      {
        id: 'semi-say-cheese',
        no: 600,
        name: 'Say cheese',
        place: 'sight',
        tags: 'reload control',
        show: 'fight',
        play: 'The last round of the clip takes a picture. He sees white, and you have all the time in the world to reload.',
        gain: 'Your last round flashes: whoever stands within 12 m in front of you sees nothing for 1.4 seconds, and his photo lies where he stood for three',
        price: 'Only the last round, so you have to get there',
        see: 'A white cone, and a photo of everybody who was in it on the street',
        hear: 'PAF! … bzzzt',
        short: (b) => `Last round blinds them for ${b.cheese[1]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['cheese', 'set', [12, 1.4, 3]],
          ['soft', 'add', 0.04], // my guess: the range sees half of it
        ],
      },
    ],
    variants: [
      {
        id: 'clay-pigeon',
        no: 595,
        nick: 'ClayPigeon',
        tags: 'reload group',
        word: ['KLAK!', 'KRAK!'],
        name: 'Clay pigeon',
        play: 'PING says the clip, and a clay pigeon jumps out of the gun. One round is still in the chamber, and it is for the pigeon.',
        gain: 'Every empty reload tosses it up, over their heads. Shoot it in the air: a blast of 45 within 2.6 m, right where it is, and the new clip is in at once',
        price: 'Seven rounds and one for the pigeon, each a tenth weaker. Miss it and you load 40% longer',
        see: 'An orange disc that sails over the street, and then a big orange star',
        hear: 'PING! … PULL! … KA-BOOM',
        short: (b) => `Shoot the pigeon: ${b.clay[0]}, and a new clip`,
        build: [B, A],
        from: [],
        ops: [
          ['clay', 'set', [45, 2.6, 1.2, 11]],
          ['mag', 'add', -1],
          ['swap', 'mul', 1.4],
          ['dmg', 'mul', 0.9],
        ],
      },
    ],
    subs: {
      'clay-pigeon': [
        {
          id: 'double-trap',
          no: 596,
          nick: 'DoubleTrap',
          tags: 'group reload',
          name: 'Double trap',
          play: 'Two of them, one to the left and one to the right, and two rounds in the chamber. Show-off.',
          gain: 'Two clay pigeons at a time, 28 each. One hit is enough for the new clip',
          price: 'Each blast is a little smaller: 2.2 m',
          see: 'Two orange discs, one to the left and one to the right',
          hear: 'PULL! … KA-BOOM, KA-BOOM',
          short: (b) => `Two pigeons at once, ${b.clay[0]} each`,
          build: [B, A],
          from: [],
          ops: [
            ['clayN', 'set', 1],
            ['clay', 'set', [28, 2.2, 1.2, 11]],
          ],
        },
        {
          id: 'skeet',
          no: 597,
          nick: 'Skeet',
          tags: 'far group',
          name: 'Skeet',
          play: 'It no longer comes out of your gun. It crosses the whole street, right over the spot you point at, and you wait for it.',
          gain: 'The pigeon flies over your pointer, however far away that is, and the blast is a bit wider: 45 within 3 m',
          price: 'It is up for one second, and it is fast',
          see: 'An orange disc that shoots across from one side of the street to the other',
          hear: 'fwiiip… KA-BOOM',
          short: (b) => `It crosses over your pointer, ${b.clay[0]}`,
          build: [B, A],
          from: [],
          ops: [
            ['clayCross', 'set', 6],
            ['clay', 'set', [45, 3, 1, 11]],
          ],
        },
        {
          id: 'clay-rain',
          no: 598,
          nick: 'ClayRain',
          tags: 'group around',
          name: 'Clay rain',
          play: 'You hit it, it breaks, and everybody underneath looks up. That was a mistake.',
          gain: 'The pigeon breaks into nine shards that come down on whoever stands within 6 m: 9 each, up to three on one head',
          price: 'The blast itself does 25 within 2.2 m',
          see: 'Orange shards that come down one after the other, each on a helmet',
          hear: 'KRAK! … TOK, TOK, TOK',
          short: (b) => `${b.clayRain[0]} shards rain down, ${b.clayRain[1]} each`,
          build: [B, A],
          from: [],
          ops: [
            ['clayRain', 'set', [9, 9, 6]],
            ['clay', 'set', [25, 2.2, 1.2, 11]],
          ],
        },
      ],
    },
    recipes: [
      {
        id: 'whack-a-mole',
        no: 602,
        nick: 'WhackAMole',
        tags: 'control one',
        name: 'Whack-a-mole',
        need: ['semi-heavy-ball', 'mole'],
        play: 'The mole comes up, he goes up with it, and he hangs there just long enough. WHACK!',
        gain: 'Whoever the mole comes up under flies into the air for a second, and takes a quarter more up there',
        price: 'He has to stand still long enough for the mole',
        see: 'A man who flies up out of a molehill, with his arms in the air',
        hear: 'BUMF! … WHACK!',
        short: (b) => `Up he goes: +${Math.round(b.whack[1] * 100)}% while he flies`,
        build: [B],
        from: [],
        ops: [['whack', 'set', [0.9, 0.25]]],
      },
      {
        id: 'bird-dog',
        no: 603,
        nick: 'BirdDog',
        tags: 'reload group',
        name: 'Bird dog',
        need: ['semi-good-boy', 'clay-pigeon'],
        play: 'He was born for this. You shoot the pigeon, he brings it back in one piece, and he wants to see it again.',
        gain: 'The dog brings the clay pigeon back and it goes up a second time, with a round in the chamber for it',
        price: 'He needs to come home with it first',
        see: 'The dog runs home with an orange disc in his mouth, and up it goes again',
        hear: 'WOOF! … AGAIN! … KA-BOOM',
        short: (b) => `He brings it back: one more pigeon, ${b.clay[0]}`,
        build: [B],
        from: [],
        ops: [['birdDog', 'set', 1.2]],
      },
    ],
  });

  C.add('assault', {
    amps: [
      {
        id: 'ar-haircut',
        no: 614,
        name: 'Haircut',
        place: 'barrel',
        tags: 'one hold',
        play: 'You keep it on him. First his helmet goes, then his hair. He grabs his head with both hands and wants to go home.',
        gain: 'Five hits in a row and he is bald: he holds his head for 1.3 seconds and doesn’t shoot. From then on he takes a fifth more from everybody',
        price: 'Wait a second in between and you start again at his helmet. Once per man',
        see: 'A pink bald head between all those helmets',
        hear: 'SNIP SNIP SNIP SNAP!',
        short: (b) => `${b.bald[0]} hits in a row: he’s bald and ashamed`,
        build: [B, A],
        from: [],
        ops: [['bald', 'set', [5, 1.3, 0.2]]],
      },
      {
        id: 'ar-toaster',
        no: 615,
        name: 'Toaster',
        place: 'port',
        tags: 'hold reload',
        play: 'You keep the trigger down until it is really, really hot. DING! The next magazine pops up by itself.',
        gain: 'Empty the whole magazine without letting go, and the reload is 40% shorter',
        price: 'Let go once and the reload takes a tenth longer',
        see: 'Two slices of toast that jump out of the gun',
        hear: 'DING!',
        short: (b) => `Empty it in one go: reload ${Math.round(100 - b.toast[0] * 100)}% shorter`,
        build: [B, A],
        from: [],
        ops: [['toast', 'set', [0.6, 1.1]]],
      },
      {
        id: 'ar-cover-me',
        no: 616,
        name: 'Cover me!',
        place: 'hand',
        tags: 'team reload',
        play: 'You shout it, like in every film. This time somebody really does it.',
        gain: 'While you reload, the closest friend within 8 m fires for you: three rounds a second, 5 each, and they cost him nothing',
        price: 'No friend, no cover. And they hear you shout too',
        see: 'A friend who steps up next to you and holds the trigger',
        hear: 'COVER ME! … TATATATA',
        short: (b) => `You reload, a friend fires, ${b.cover[2]} each`,
        build: [B, A],
        from: [],
        ops: [['cover', 'set', [8, 0.3, 5]]],
      },
    ],
    variants: [
      {
        id: 'disco-ball',
        no: 610,
        nick: 'Disco',
        tags: 'control group',
        show: 'fight',
        word: ['TAK-TAK!', 'TSS-TAK!'],
        name: 'Disco ball',
        play: 'You throw it, it hangs, the music starts. For four seconds nobody can help it. Your friends can’t either.',
        gain: 'R with rounds in: everybody within 4 m of the ball dances for four seconds and can’t shoot or hide behind a shield. Then it comes down for 35',
        price: 'Stand too close and you dance too. Once in 12 seconds',
        see: 'Coloured lights that turn over the street, and people with their arms in the air',
        hear: 'untz untz untz… KLIRRR',
        short: (b) => `R: they dance for ${b.disco[0]} s and can’t shoot`,
        build: [B, A],
        from: [],
        ops: [
          ['disco', 'set', [4, 4, 12, 12, 35, 1.8]],
          ['soft', 'add', 0.05], // my guess: a dance floor is worth more to a whole team
        ],
      },
    ],
    subs: {
      'disco-ball': [
        {
          id: 'spotlights',
          no: 611,
          nick: 'Spotlight',
          tags: 'group team',
          show: 'fight',
          name: 'Spotlights',
          play: 'Every dancer gets his own light. It is a lovely moment for him, and a very short one.',
          gain: 'Whoever dances stands in a beam of light and takes a third more from everybody',
          price: 'Only while the music plays',
          see: 'A yellow beam from above on every man who dances',
          hear: 'klik, klik, untz untz',
          short: (b) => `Dancers stand in the light: +${Math.round(b.discoLight * 100)}%`,
          build: [B, A],
          from: [],
          ops: [['discoLight', 'set', 0.33]],
        },
        {
          id: 'slow-dance',
          no: 612,
          nick: 'SlowDance',
          tags: 'group one',
          show: 'fight',
          name: 'Slow dance',
          play: 'The lights go down, they look at each other, and they hold on. You feel bad about it. A little.',
          gain: 'Dancers find a partner and hold on to each other. Hit one and the other feels 70% of it',
          price: 'You need two of them at the ball',
          see: 'Two men who hold each other, and a red heart above them',
          hear: 'AWWW!',
          short: (b) => `They dance in pairs: hit one, hit both`,
          build: [B, A],
          from: [],
          ops: [['discoPair', 'set', 0.7]],
        },
        {
          id: 'conga',
          no: 613,
          nick: 'Conga',
          tags: 'steer group',
          show: 'fight',
          name: 'Conga',
          play: 'Hands on the shoulders of the one before you, and off they go. Where to? Wherever you point.',
          gain: 'The dancers line up and walk to your pointer, out of the ring and out of their cover. Hit one and half of it goes on to the one behind him',
          price: 'You lead the line with the pointer you also shoot with',
          see: 'A row of men with their hands on each other’s shoulders, one leg out',
          hear: 'CONGA! … dum dum dum dum DUM',
          short: () => 'They line up and walk to your pointer',
          build: [B, A],
          from: [],
          ops: [['conga', 'set', [3, 0.5]]],
        },
      ],
    },
    recipes: [
      {
        id: 'shadow-lives-on',
        no: 617,
        nick: 'NobodyToldIt',
        tags: 'around team',
        show: 'fight',
        name: 'Nobody told your shadow',
        need: ['ar-headstone', 'ink-shadow'],
        play: 'You are dead. Your shadow hasn’t noticed.',
        gain: 'When you die your shadow stays where it was and goes on shooting for seven seconds, for 60% of your damage',
        price: 'It stays on its spot, and it aims no better than you did',
        see: 'A pitch-black you with two white eyes, next to your headstone',
        hear: 'NOT ME! … tak tak tak',
        short: (b) => `You die, your shadow fights on for ${b.haunt[0]} s`,
        build: [B],
        from: [],
        ops: [['haunt', 'set', [7, 0.6]]],
      },
      {
        id: 'bald-is-beautiful',
        no: 618,
        nick: 'BaldIsBeautiful',
        tags: 'control group',
        show: 'fight',
        name: 'Bald is beautiful',
        need: ['ar-haircut', 'disco-ball'],
        play: 'The light falls on his bald head, and now there are two mirror balls. He has never been this popular.',
        gain: 'A bald dancer is a mirror ball too: whoever comes within 4.5 m of him dances along, also outside the ring',
        price: 'You have to shave him first',
        see: 'A bald head that throws coloured light all around it',
        hear: 'untz untz… TING!',
        short: (b) => `Bald heads are disco balls too, ${b.shiny} m`,
        build: [B],
        from: [],
        ops: [['shiny', 'set', 4.5]],
      },
    ],
  });
  // seven rounds in the clip with the pigeon gun
  on('semi', 'semi-countdown', 'clay-pigeon', { gain: 'The last round does a quarter more', ops: [['climb', 'set', [-0.12, 0.065]]] });
  if (node) module.exports = C;
})(typeof self !== 'undefined' ? self : globalThis);
