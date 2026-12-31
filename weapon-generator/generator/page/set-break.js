// Round 3, the BreakRifle: three variants (a pack that ticks, a charge that coughs, a mate in the barrel), eight amps and five recipes.
// First the tricks, then the cards. How it looks is in art-break.js.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    C = root.CARDS || (node && require('../../levels/page/cards.js')),
    T = root.TRICKS || (node && require('./tricks.js'));
  if (node) require('./set-his.js');
  const { B, A, on } = C.KIT3,
    { near, to, turn, P2, live, sees, off, say, side, flash, meet, BODY, PI, nearest } = T.kit;

  const SHARE = 0.4; // of its damage is what a round with a pack on it does by itself
  // a fatter round, Tier 2 and the Joker make every bang of the gun stronger as well
  const power = (W, g) => (g.dmg / 40) * T.kit.strong(W, g);
  // a bang: everybody within o.r who can see the spot. `had` counts what one pull did to a man, so one pull never kills a healthy one
  function bang(W, g, x, y, o) {
    W.fx.push({ kind: 'burst', t: W.t, x, y, r: o.r, ring: o.ring, soft: o.soft });
    let n = 0,
      first = null;
    for (const f of live(W)) {
      const q = Math.max(0, Math.hypot(f.x - x, f.y - y) - f.r);
      if (q >= o.r || o.not === f || !sees(W, { x, y }, f)) continue;
      const a = Math.atan2(f.y - y, f.x - x);
      let d = o.d * (1 - (0.5 * q) / o.r) * (f.car ? o.car || 1 : 1);
      if (!f.car) {
        d = Math.min(95, d);
        if (o.had) {
          d = Math.min(d, 90 - (o.had.get(f) || 0));
          if (d <= 0.5) continue;
          o.had.set(f, (o.had.get(f) || 0) + d);
        }
      }
      n++;
      first = first || [f, a];
      if (o.fling) W.fling(f, o.way === undefined ? a : o.way + turn(a - o.way) * 0.3, o.fling * (1 - (0.5 * q) / o.r));
      if (o.hold) W.hold(f, o.hold);
      hitBy(W, g, f);
      W.harm(f, d, a, true, 'blast');
    }
    if (n) W.sum.hits++;
    if (first && o.zap !== 0) side(W, { ...g, slow: 0, push: 0 }, first[0], first[1], o.zap || 1);
    return n;
  }
  // everybody within a and b who is close to that line throws himself flat
  function duck(W, g, ax, ay, bx, by, had, not) {
    const [r, s] = g.howl;
    let n = 0;
    for (const f of live(W)) {
      if (f.car || had.has(f) || f === not || off(f, ax, ay, bx, by) > r + BODY || f.flatT > W.t) continue;
      if (Math.hypot(f.x - ax, f.y - ay) < 0.4) continue;
      had.add(f);
      flat(W, f, s, Math.atan2(by - ay, bx - ax) + (W.luck() < 0.5 ? 0.7 : -0.7));
      if (!n++) say(W, 'DUCK!', f.x, f.y, 44);
    }
    return n;
  }
  function flat(W, f, s, a) {
    if (f.car) return;
    W.hold(f, s);
    f.flatT = W.t + s;
    if (!W.things.some((o) => o.kind === 'bflat' && o.f === f)) W.things.push({ kind: 'bflat', f, a, t: W.t, x: f.x, y: f.y });
  }
  // the place where somebody lands: never inside a wall
  function ground(W, x, y) {
    const o = { x, y };
    W.push(o);
    return [o.x, o.y];
  }
  // through the wall that stands at x, y, seen in direction a
  function through(W, w, x, y, a) {
    const cx = Math.cos(a),
      cy = Math.sin(a),
      q = w.w,
      tx = cx > 1e-6 ? (q.x1 - x) / cx : cx < -1e-6 ? (q.x0 - x) / cx : Infinity,
      ty = cy > 1e-6 ? (q.y1 - y) / cy : cy < -1e-6 ? (q.y0 - y) / cy : Infinity,
      t = Math.min(tx, ty) + 0.05;
    return [x + cx * t, y + cy * t];
  }
  // as far as the street is free
  const free = (W, x, y, a, l) => {
    const w = meet(W.walls, x, y, Math.cos(a), Math.sin(a), l + 0.25);
    return w ? Math.max(0.1, w.t - 0.25) : l;
  };

  T.add({
    own: {
      // the amps
      canKick: 0, // [damage, metres it flies, seconds he is dizzy, men it hits]
      howl: 0, // [metres beside the round, seconds they lie flat]
      sock: 0, // [seconds a car stands still, damage of the shot that goes backwards, seconds the sock stays]
      teeth: 0, // [seconds until it is in, seconds until there is a new one]
      jawSnap: 0, // [damage, metres, metres he flies, seconds it stays open]
      catchIn: 0, // [seconds after you open the gun, seconds until it works again]
      takeAlong: 0, // [metres, damage, metres a second]
      glassCrack: 0, // [seconds, how wide he shoots in radians, damage of a car that hits somebody]
      // rigged
      rigPack: 0, // [damage, metres, times to a car, seconds it stays on]
      rigToss: 0, // [metres he can throw it, seconds he holds it, times, how much more every time]
      rigLoud: 0, // metres in which nobody can shoot
      rigShake: 0, // [seconds he has to stand still, how much slower he walks]
      // wall cough
      wallCough: 0, // [bombs, damage of each, metres of each, degrees to each side]
      coughBig: 0, // [damage, metres, metres he flies, seconds it takes a breath]
      coughMore: 0, // [so many coughs, seconds between them]
      coughPepper: 0, // [seconds, metres, damage of a sneeze, seconds between them]
      // man in the barrel
      barrelMan: 0, // [damage where he lands, metres, seconds he fights, damage of his shots, seconds he climbs]
      barrelTwo: 0,
      barrelBack: 0, // [seconds he stays, metres he can reach, damage when they land]
      barrelBall: 0, // [so often he bounces, metres from bounce to bounce, share of the damage each time]
      // the recipes
      roundabout: 0, // [metres a second, damage for whoever is in the way]
      airMail: 0, // [damage, metres]
      coughSpread: 0, // [damage, metres]
      mateKnife: 0, // [damage, metres]
      lastFlight: 0, // [damage, metres]
    },
    units: {
      canKick: [
        ['KickedShellDamage', 'KickedShellCm', 'KickedShellDizzyS', 'KickedShellHitCount'],
        [1, 100, 1, 1],
        ['A press in the sweet spot kicks the empty shell away: its damage', 'how far it flies', 'how long he is dizzy', 'how many men it hits'],
      ],
      howl: [
        ['HowlCm', 'HowlS'],
        [100, 1],
        ['Whoever the round passes this close', 'lies flat for so long'],
      ],
      sock: [
        ['SockStallS', 'SockBackfireDamage', 'SockS'],
        1,
        ['A hit stalls an engine for so long', 'the next shot of a soldier goes off in his own face for this much', 'and so long the sock stays in'],
      ],
      teeth: [
        ['TeethLoadS', 'TeethCooldownS'],
        1,
        ['After a kill the next round is in after so long', 'and so long until there is a new one between your teeth'],
      ],
      jawSnap: [
        ['NutcrackerDamage', 'NutcrackerCm', 'NutcrackerPushCm', 'NutcrackerOpenS'],
        [1, 100, 100, 1],
        ['The gun that opens hits whoever stands in front of it', 'this close', 'and throws him back this far', 'so long after the shot'],
      ],
      catchIn: [
        ['CatchWindowS', 'CatchCooldownS'],
        1,
        ['A round that would hit you this soon after you open the gun flies into it and is loaded', 'and so long until it works again'],
      ],
      takeAlong: [
        ['TakeAlongCm', 'TakeAlongDamage', 'TakeAlongSpeedCmS'],
        [100, 1, 100],
        ['Whoever you kill flies this far', 'and does this to everybody he hits', 'how fast'],
      ],
      glassCrack: [
        ['CrackedGlassS', 'CrackedGlassSpreadRad', 'CrackedGlassRamDamage'],
        [1, 1, 1],
        ['A hit cracks the window or the goggles for so long', 'a soldier shoots this far beside it', 'and a car does this to whoever it runs over'],
      ],
      rigPack: [
        ['RigDamage', 'RigCm', 'RigLightVehicleTimes', 'RigS'],
        [1, 100, 1, 1],
        ['The pack does this when it goes off', 'this wide', 'so many times that to a light vehicle', 'and so long it stays on'],
      ],
      rigToss: [
        ['RigTossCm', 'RigTossS', 'RigTossCount', 'RigTossShare'],
        [100, 1, 1, 1],
        ['He throws the pack to a friend this close', 'after so long', 'so many times', 'and every throw makes the bang this much stronger'],
      ],
      rigLoud: ['RigLoudCm', 100, 'So close to the pack nobody can shoot: they hold their ears'],
      rigShake: [['RigShakeS', 'RigSlowShare'], 1, ['Whoever stands still so long shakes the pack off', 'and it makes him this much slower']],
      wallCough: [
        ['CoughBombCount', 'CoughBombDamage', 'CoughBombCm', 'CoughFanDeg'],
        [1, 1, 100, 1],
        ['The charge spits so many bombs', 'each does this', 'this wide', 'this far to each side'],
      ],
      coughBig: [
        ['SneezeDamage', 'SneezeCm', 'SneezePushCm', 'SneezeBreathS'],
        [1, 100, 100, 1],
        ['One bang instead of the bombs', 'this wide', 'it throws everybody this far', 'after a breath of so long'],
      ],
      coughMore: [['CoughCount', 'CoughPauseS'], 1, ['It coughs so often', 'with so long in between']],
      coughPepper: [
        ['PepperS', 'PepperCm', 'PepperDamage', 'PepperSneezeS'],
        [1, 100, 1, 1],
        ['The pepper hangs so long', 'this wide', 'every sneeze does this', 'and comes this often'],
      ],
      barrelMan: [
        ['MateLandDamage', 'MateLandCm', 'MateFightS', 'MateShotDamage', 'MateClimbS'],
        [1, 100, 1, 1, 1],
        [
          'The mate does this where he lands',
          'this wide',
          'so long he fights there',
          'each of his shots does this',
          'so long you hold the trigger while he climbs in',
        ],
      ],
      barrelTwo: ['MatePair', 1, '1: two mates climb in'],
      barrelBack: [
        ['MateReturnS', 'MateGrabCm', 'MateReturnDamage'],
        [1, 100, 1],
        ['The rope pulls him back after so long', 'he brings whoever is this close', 'who takes this when they land'],
      ],
      barrelBall: [
        ['MateBounceCount', 'MateBounceCm', 'MateBounceShare'],
        [1, 100, 1],
        ['He bounces so often', 'this far each time', 'and each bounce keeps this share'],
      ],
      roundabout: [
        ['RoundaboutSpeedCmS', 'RoundaboutDamage'],
        [100, 1],
        ['Tied down with a cracked window he goes round the anchor this fast', 'and does this to whoever is in the way'],
      ],
      airMail: [
        ['AirMailDamage', 'AirMailCm'],
        [1, 100],
        ['Whoever flies away goes off where he lands', 'this wide'],
      ],
      coughSpread: [
        ['CoughSpreadDamage', 'CoughSpreadCm'],
        [1, 100],
        ['Whoever a bomb hits coughs up one of his own', 'to a friend this close'],
      ],
      mateKnife: [
        ['MateKnifeDamage', 'MateKnifeCm'],
        [1, 100],
        ['The mate lands with a knife and does this to the closest man', 'within this distance'],
      ],
      lastFlight: [
        ['LastFlightDamage', 'LastFlightCm'],
        [1, 100],
        ['When you die your mate fires you at whoever did it', 'this wide'],
      ],
    },
    cost: {
      lines: (g) =>
        (g.wallCough ? (g.coughBig ? 1 : g.wallCough[0] * (g.coughMore ? g.coughMore[0] : 1)) : 0) +
        (g.barrelMan ? (g.barrelMan[2] / 0.9) * (g.barrelTwo ? 2 : 1) : 0) +
        (g.canKick ? 1 : 0) +
        (g.coughSpread ? 1 : 0),
      things: (g) =>
        (g.rigPack ? 2 : 0) +
        (g.wallCough ? 1 + (g.coughBig ? 0 : g.wallCough[0]) + (g.coughPepper ? 1 : 0) : 0) +
        (g.barrelMan ? (g.barrelTwo ? 4 : 2) : 0) +
        (g.canKick ? 1 : 0) +
        (g.takeAlong ? 1 : 0) +
        (g.howl ? 2 : 0),
    },
    live: {
      // ---- the empty shell you kicked
      bcan(W, c, dt) {
        if (c.lies) return W.t - c.lies < 1.2;
        const l = c.v * dt,
          w = meet(W.walls, c.x, c.y, Math.cos(c.a), Math.sin(c.a), l + 0.1),
          x = c.x + Math.cos(c.a) * (w ? Math.max(0, w.t - 0.1) : l),
          y = c.y + Math.sin(c.a) * (w ? Math.max(0, w.t - 0.1) : l),
          f = live(W).find((z) => !c.had.has(z) && off(z, c.x, c.y, x, y) < BODY + 0.18);
        c.x = x;
        c.y = y;
        c.gone += l;
        c.v = Math.max(9, c.v - 9 * dt);
        if (f) {
          c.had.add(f);
          c.n--;
          say(W, c.had.size > 1 ? 'TONK!' : 'TOINK!', f.x, f.y, 46);
          W.hold(f, c.dizzy);
          W.harm(f, c.d, c.a, true);
          W.sum.hits++;
          const next = c.n > 0 && nearest(W, c, 7, (z) => !c.had.has(z) && sees(W, c, z));
          if (next) {
            c.a = to(c, next);
            c.gone = Math.min(c.gone, c.far - 8);
            c.v = 15;
          } else c.lies = W.t;
          return true;
        }
        if (w) {
          if (c.hop) c.lies = W.t;
          c.hop = 1;
          c.a = w.n[0] ? PI - c.a : -c.a;
          W.fx.push({ kind: 'tick', t: W.t, x: c.x, y: c.y });
        }
        if (c.gone > c.far) c.lies = W.t;
        return true;
      },
      // whoever lies flat on the street
      bflat(W, o) {
        o.x = o.f.x;
        o.y = o.f.y;
        if (o.f.hp > 0 && o.f.flatT > W.t && !(o.f.dance > W.t) && !(o.f.air > W.t)) {
          o.f.see = 0;
          return true;
        }
        o.f.see = undefined;
        return false;
      },
      // he flies along with the round
      bfly(W, b, dt) {
        const f = b.f,
          m = Math.min(b.far - b.gone, b.v * dt),
          l = free(W, f.x, f.y, b.a, m),
          x = f.x + Math.cos(b.a) * l,
          y = f.y + Math.sin(b.a) * l;
        for (const z of live(W))
          if (!b.mail && !b.had.has(z) && off(z, f.x, f.y, x, y) < BODY * 2 + 0.12) {
            b.had.add(z);
            say(W, ['STRIKE!', 'SPARE!', 'STRIKE!'][(b.had.size - 1) % 3], z.x, z.y, 48);
            W.fling(z, b.a + (W.luck() - 0.5) * 1.2, 1.4);
            W.hold(z, 0.6);
            W.harm(z, b.d, b.a, false, 'blast');
          }
        f.x = b.x = x;
        f.y = b.y = y;
        b.gone += m;
        f.see = 0;
        f.flown = 1;
        if (b.gone < b.far - 0.02 && l > m - 0.02) return true;
        f.see = undefined;
        if (b.mail) {
          const g = W.g;
          say(W, 'SPECIAL DELIVERY!', x, y, 54);
          bang(W, g, x, y, { r: b.mail[1], d: b.mail[0] * b.k, car: 3, fling: 1.8, had: b.had2 });
        } else if (l < m - 0.02) say(W, 'SPLAT!', x, y, 40);
        return false;
      },
      // ---- the pack that ticks on a back or a bonnet
      rig(W, p, dt) {
        const g = W.g,
          f = p.f,
          t = W.t;
        if (p.fly) {
          // one throws it to the other
          const u = (t - p.fly.t) / 0.34;
          p.x = p.fly.x + (f.x - p.fly.x) * Math.min(1, u);
          p.y = p.fly.y + (f.y - p.fly.y) * Math.min(1, u);
          p.z = 1.2 + Math.sin(Math.min(1, u) * PI) * 1.3;
          if (u < 1) return true;
          p.fly = null;
          p.got = t;
          p.hp = f.hp;
          return true;
        }
        if (!f.away) {
          p.x = f.x;
          p.y = f.y;
        }
        if (p.lit) {
          if (t < p.lit) return true;
          const k = p.k * (1 + (g.rigToss ? g.rigToss[3] : 0) * p.n);
          p.done = 1;
          say(W, g.rigShake ? 'DRRRRING!' : 'KA-BOOM!', p.x, p.y, g.rigShake ? 74 : 62);
          if (g.rigShake) W.fx.push({ kind: 'bring', t, x: p.x, y: p.y, r: g.rigPack[1] });
          const had = new Map();
          bang(W, g, p.x, p.y, { r: g.rigPack[1], d: g.rigPack[0] * k, car: g.rigPack[2], fling: 1.6, had, ring: 0, zap: 0 });
          if (g.bounce) {
            // the Empire's pack jumps once more, to whoever is next
            const o = nearest(W, p, 6, (z) => !had.has(z) && sees(W, p, z)),
              a = o ? to(p, o) : W.luck() * 2 * PI,
              l = o ? near(o, p) : free(W, p.x, p.y, a, 1.5);
            W.things.push({
              kind: 'cbomb',
              x: p.x,
              y: p.y,
              x0: p.x,
              y0: p.y,
              x1: p.x + Math.cos(a) * l,
              y1: p.y + Math.sin(a) * l,
              a,
              t,
              fly: 0.4,
              g,
              k,
              r: 1.4,
              d: g.rigPack[0] * 0.5,
              had,
              hop: 0,
              no: 1,
            });
          }
          return false;
        }
        const light = (word) => {
          p.lit = t + 0.12;
          if (word) say(W, word, p.x, p.y, 44);
          return true;
        };
        if (f.away) return false;
        if (f.hp <= 0) return light('');
        if (t - p.got < 0.12) {
          p.hp = f.hp;
          p.v = f.v || 0;
          return true;
        }
        if (f.hp < p.hp - 0.5) return light('');
        p.hp = f.hp;
        // a car that brakes hard, a man who is thrown against something
        if (f.car && p.v > 2.4 && (f.v || 0) < 0.5) return light('SCREECH!');
        p.v = f.v || 0;
        if (Math.hypot(f.px, f.py) > 1) return light('BUMP!');
        if (g.rigToss) {
          const [far, hold, times] = g.rigToss;
          if (t - p.got > hold * 0.82 ** p.n) {
            if (p.n >= times) return light('UH-OH!');
            const o = nearest(W, f, far, (z) => z !== f && !z.car && sees(W, f, z) && !W.things.some((q) => q.kind === 'rig' && q.f === z));
            if (o) {
              say(W, ['CATCH!', 'YOURS!', 'NO, YOURS!', 'NOT ME!'][p.n % 4], f.x, f.y, 42);
              p.fly = { x: f.x, y: f.y, t };
              p.f = o;
              p.n++;
              return true;
            }
          }
        } else {
          const o = live(W).find((z) => z !== f && near(z, f) < BODY * 2 + 0.3);
          if (o) return light('BUMP!');
        }
        if (g.rigLoud) {
          // tick, tock, and everybody runs with his hands on his ears
          if (t - (p.tick || 0) > 0.75) {
            p.tick = t;
            p.tock = !p.tock;
            say(W, p.tock ? 'TICK' : 'TOCK', p.x + (p.tock ? -0.9 : 0.9), p.y + 0.3, 40);
            W.fx.push({ kind: 'btock', t, x: p.x, y: p.y, r: g.rigLoud });
          }
          W.quiet(f, 0.1);
          for (const z of live(W)) {
            const d = near(z, f);
            if (z === f || z.car || d > g.rigLoud || !sees(W, f, z)) continue;
            W.quiet(z, 0.1);
            z.handsUp = 1;
            z.earsT = t + 0.1;
            const a = to(f, z);
            if (W.free(z)) {
              const l = free(W, z.x, z.y, a, 3.2 * dt);
              z.x += Math.cos(a) * l;
              z.y += Math.sin(a) * l;
              z.walk += l;
            }
          }
        }
        if (g.rigShake && !f.car) {
          f.trip = Math.max(g.rigShake[1], f.tripT > t ? f.trip : 0);
          f.tripT = t + 0.1;
          p.still = (f.v || 0) < 0.4 ? (p.still || 0) + dt : 0;
          if (p.still > g.rigShake[0]) {
            say(W, 'PHEW!', f.x, f.y, 38);
            W.things.push({ kind: 'bdud', x: f.x + 0.5, y: f.y - 0.2, t });
            p.done = 1;
            return false;
          }
        }
        if (t - p.t > g.rigPack[3]) return light('');
        return true;
      },
      bdud: (W, d) => W.t - d.t < 1.4,
      // ---- the charge on its way to a wall
      bcharge(W, c, dt) {
        const g = c.g,
          l = Math.min(c.far - c.gone, 34 * dt),
          cx = Math.cos(c.a),
          cy = Math.sin(c.a),
          w = meet(W.walls, c.x, c.y, cx, cy, l),
          m = w ? w.t : l,
          x = c.x + cx * m,
          y = c.y + cy * m;
        let f = null,
          best = 9;
        for (const z of live(W))
          if (off(z, c.x, c.y, x, y) < BODY && near(z, c) < best && !(c.over && c.over.has(z))) {
            best = near(z, c);
            f = z;
          }
        if (g.howl) duck(W, g, c.x, c.y, x, y, c.duck, f);
        if (f) {
          if (W.guards(f, c.a) && !g.breach) W.clang(f, g.dmg, c.a);
          else {
            // it bumps into somebody: a knock on the chest, and it digs in at his feet
            const d = Math.min(90, g.dmg * 0.4);
            c.had.set(f, d);
            W.harm(f, d, c.a, true, 'shot');
          }
          c.x = f.x - cx * (f.r + 0.25);
          c.y = f.y - cy * (f.r + 0.25);
        } else {
          c.x = x;
          c.y = y;
        }
        c.gone += m;
        if (!f && !w && c.gone < c.far - 1e-6) return true;
        const o = {
          kind: 'cougher',
          t: W.t,
          g,
          k: c.k,
          x: c.x - (w ? cx * 0.06 : 0),
          y: c.y - (w ? cy * 0.06 : 0),
          a: c.a,
          wall: w && !f ? 1 : 0,
          on: f && f.car ? f : null, // on a car it sticks and drives along
          n: 0,
          had: c.had,
          next: W.t + 0.34,
        };
        o.out = o.wall ? through(W, w, x, y, c.a) : [c.x, c.y];
        if (g.coughBig) o.next = W.t + 0.2 + g.coughBig[3];
        W.things.push(o);
        say(W, o.wall ? 'TOK!' : 'TUK!', o.x, o.y, 36);
        return false;
      },
      // it sits in the wall, takes a breath and coughs
      cougher(W, c) {
        const g = c.g,
          t = W.t,
          times = g.coughMore ? g.coughMore[0] : 1;
        if (c.on && c.on.hp > 0) {
          c.x = c.on.x - Math.cos(c.a) * 0.7;
          c.y = c.on.y - Math.sin(c.a) * 0.7;
          c.out = [c.on.x, c.on.y];
        }
        if (c.n >= times) return t - c.last < 0.5;
        if (g.coughBig && !c.aah && t - c.t > 0.15) {
          c.aah = 1;
          say(W, 'AAAH…', c.x, c.y + 0.2, 44);
        }
        if (t < c.next) return true;
        c.n++;
        c.last = t;
        c.next = t + (g.coughMore ? g.coughMore[1] : 9);
        const [x, y] = c.out;
        W.fx.push({ kind: 'bpuff', t, x, y, a: c.a, big: !!g.coughBig });
        if (c.wall) W.fx.push({ kind: 'bpuff', t, x: c.x, y: c.y, a: c.a + PI, small: 1 });
        if (g.coughBig) {
          const [d, r, push] = g.coughBig,
            l = free(W, x, y, c.a, c.wall ? 1.5 : 1.1),
            px = x + Math.cos(c.a) * l,
            py = y + Math.sin(c.a) * l;
          say(W, 'TCHOOO!', px, py, 78);
          bang(W, g, px, py, { r, d: d * c.k, car: c.on ? 2 : 3, fling: push, way: c.a, hold: 0.35, had: c.had });
          if (g.bounce) {
            // the Empire's sneeze has an echo
            const m = free(W, px, py, c.a, 2.2);
            W.things.push({
              kind: 'cbomb',
              x: px,
              y: py,
              x0: px,
              y0: py,
              x1: px + Math.cos(c.a) * m,
              y1: py + Math.sin(c.a) * m,
              a: c.a,
              t: W.t,
              fly: 0.35,
              g,
              k: c.k,
              d: d * 0.5,
              had: c.had,
              hop: 0,
              no: 1,
            });
          }
          if (g.coughPepper) pepper(W, g, px, py, c);
          return true;
        }
        say(W, ['COUGH!', 'KOFF!', 'HRMPF!'][(c.n - 1) % 3], x + Math.cos(c.a) * 0.6, y + Math.sin(c.a) * 0.6 + 0.3, 50);
        const [n, , , fan] = g.wallCough,
          turnBy = times > 1 ? [-0.5, 0.5, 0][(c.n - 1) % 3] : 0;
        for (let i = 0; i < n; i++) {
          const s = n > 1 ? (i / (n - 1)) * 2 - 1 : 0,
            a = c.a + turnBy + ((s * fan * PI) / 180) * (0.9 + 0.2 * W.luck()),
            want = (i % 2 ? 1.5 : 2.7) + W.luck() * 0.5 - (c.wall ? 0.2 : 0.7),
            l = free(W, x, y, a, want);
          W.things.push({
            kind: 'cbomb',
            x,
            y,
            x0: x,
            y0: y,
            x1: x + Math.cos(a) * l,
            y1: y + Math.sin(a) * l,
            a,
            t,
            fly: 0.26 + 0.05 * i,
            g,
            k: c.k,
            had: c.had,
            stuck: c.on ? 1 : 0,
            hop: g.bounce ? 1 : 0,
            no: i,
          });
        }
        if (g.coughPepper) pepper(W, g, x + Math.cos(c.a) * free(W, x, y, c.a, 1.6), y + Math.sin(c.a) * free(W, x, y, c.a, 1.6), c);
        return true;
      },
      cbomb(W, b) {
        const g = b.g,
          u = (W.t - b.t) / b.fly;
        b.x = b.x0 + (b.x1 - b.x0) * Math.min(1, u);
        b.y = b.y0 + (b.y1 - b.y0) * Math.min(1, u);
        b.z = 0.9 * (1 - Math.min(1, u)) + Math.sin(Math.min(1, u) * PI) * 0.8 + 0.1;
        if (u < 1) return true;
        const before = g.coughSpread && !b.own ? new Map(live(W).map((f) => [f, f.hp])) : null;
        bang(W, g, b.x, b.y, {
          r: b.r || g.wallCough[2],
          d: (b.d || g.wallCough[1]) * b.k,
          car: b.stuck ? 1.5 : 3,
          had: b.had,
          fling: 0.35,
          zap: b.no === 0 ? 1 : 0,
        });
        if (before)
          for (const [f, hp] of before)
            if (f.hp < hp && f.hp > 0 && !f.car && !(f.coughT > W.t)) {
              // he has it too
              f.coughT = W.t + 3;
              W.things.push({ kind: 'bsick', f, x: f.x, y: f.y, t: W.t, g, k: b.k });
            }
        if (b.hop) {
          // the Empire's bombs go on for one more
          const l = free(W, b.x, b.y, b.a, 1.6);
          W.things.push({
            ...b,
            hop: 0,
            x0: b.x,
            y0: b.y,
            x1: b.x + Math.cos(b.a) * l,
            y1: b.y + Math.sin(b.a) * l,
            t: W.t,
            fly: 0.24,
            d: g.wallCough[1] * 0.5,
            no: 9,
          });
        }
        return false;
      },
      bsick(W, s) {
        const f = s.f,
          g = s.g;
        s.x = f.x;
        s.y = f.y;
        if (f.hp <= 0) return false;
        if (W.t - s.t < 0.6) return true;
        const o = nearest(W, f, g.coughSpread[1], (z) => z !== f && sees(W, f, z)),
          a = o ? to(f, o) : f.dir;
        W.hold(f, 0.4);
        say(W, 'KOFF KOFF!', f.x, f.y, 40);
        W.fx.push({ kind: 'bpuff', t: W.t, x: f.x, y: f.y, a, small: 1 });
        const l = o ? near(f, o) : free(W, f.x, f.y, a, 1.4);
        W.things.push({
          kind: 'cbomb',
          own: 1,
          x: f.x,
          y: f.y,
          x0: f.x,
          y0: f.y,
          x1: f.x + Math.cos(a) * l,
          y1: f.y + Math.sin(a) * l,
          a,
          t: W.t,
          fly: 0.35,
          g,
          k: s.k,
          d: g.coughSpread[0],
          had: new Map([[f, 80]]),
          hop: 0,
          no: 1,
        });
        return false;
      },
      // a cloud of pepper: whoever stands in it sneezes, and his gun goes off
      bpepper(W, p) {
        const [life, r, d, beat] = p.g.coughPepper;
        if (W.t - p.t > life) return false;
        for (const f of live(W)) {
          if (f.car || Math.hypot(f.x - p.x, f.y - p.y) > r) continue;
          f.nextSneeze = f.nextSneeze > W.t - 1.5 ? f.nextSneeze : W.t + 0.25 + W.luck() * 0.4;
          W.quiet(f, 0.3);
          if (W.t < f.nextSneeze) continue;
          f.nextSneeze = W.t + beat * (0.8 + 0.4 * W.luck());
          const a = W.luck() * 2 * PI,
            o = nearest(W, f, 9, (z) => z !== f && sees(W, f, z)),
            b = o && W.luck() < 0.6 ? to(f, o) : a;
          say(W, W.luck() < 0.5 ? 'ACHOO!' : 'HAH-CHOO!', f.x, f.y, 42);
          W.fx.push({ kind: 'bachoo', t: W.t, x: f.x, y: f.y, a: b });
          W.fling(f, a, 0.7);
          W.hold(f, 0.3);
          // the finger was on the trigger
          W.things.push({
            kind: 'theirs',
            x: f.x + Math.cos(b) * 0.75,
            y: f.y + Math.sin(b) * 0.75,
            a: b,
            v: 24,
            d: 9,
            k: 12,
            from: f,
            gone: 0,
            mine: 1,
            t: W.t,
          });
          W.harm(f, d, undefined);
        }
        return true;
      },
      // ---- the mate: he waits beside you, climbs in, flies, fights
      bmate: (W, m, dt) => mateStep(W, m, dt),
      // your own helmet, when nobody wants to climb in
      bhelm(W, h, dt) {
        if (h.lies) return W.t - h.lies < 1.4;
        const l = 24 * dt,
          w = meet(W.walls, h.x, h.y, Math.cos(h.a), Math.sin(h.a), l),
          x = h.x + Math.cos(h.a) * (w ? w.t : l),
          y = h.y + Math.sin(h.a) * (w ? w.t : l),
          f = live(W).find((z) => off(z, h.x, h.y, x, y) < BODY + 0.1);
        if (h.g.howl) duck(W, h.g, h.x, h.y, x, y, h.duck, f);
        h.x = x;
        h.y = y;
        h.gone += l;
        if (f) {
          say(W, 'BONK!', f.x, f.y, 52);
          W.hold(f, 0.35);
          W.harm(f, 30 * h.k, h.a, true, 'shot');
          W.sum.hits++;
          hitBy(W, h.g, f);
        }
        if (f || w || h.gone > 30) h.lies = W.t;
        return true;
      },
    },
    hooks: {
      start(W) {
        if (W.g.barrelMan) W.trick.bm = { climb: 0, late: 0 };
        // another gun in your hands: whoever lay flat, flew or drove in curves is himself again
        for (const f of W.foes || []) {
          if (f.flatT || f.flown) f.see = undefined;
          if (f.wob) f.path = f.wob;
          if (f.earsT) f.handsUp = 0;
          f.flatT = f.flown = f.wob = f.earsT = f.sockT = f.crackT = 0;
        }
        if (W.me.flown) W.me.see = undefined;
        W.me.flown = 0;
      },
      // ---- the shot itself
      shoot(W, g) {
        const me = W.me,
          q = W.trick;
        if (g.wallCough) {
          const d = Math.max(1.6, Math.min(26, Math.hypot(W.point[0] - me.x, W.point[1] - me.y)));
          W.things.push({
            kind: 'bcharge',
            x: me.x + Math.cos(me.aim) * 0.6,
            y: me.y + Math.sin(me.aim) * 0.6,
            a: me.aim,
            far: d - 0.6,
            gone: 0,
            g,
            k: power(W, g),
            had: new Map(),
            duck: new Set(),
            t: W.t,
          });
          flash(W, g);
          T.after(W, g, [], new Map());
          return true;
        }
        if (g.barrelMan) {
          const go = q.bm && q.bm.go;
          if (go === 'man') launch(W, g);
          else
            W.things.push({
              kind: 'bhelm',
              x: me.x + Math.cos(me.aim) * 0.8,
              y: me.y + Math.sin(me.aim) * 0.8,
              a: me.aim,
              gone: 0,
              g,
              k: power(W, g),
              duck: new Set(),
              t: W.t,
            });
          if (q.bm) q.bm.go = 0;
          flash(W, g);
          T.after(W, g, [], new Map());
          return true;
        }
        return false;
      },
      waits: (W) => !!W.g.barrelMan && !(W.trick.bm && W.trick.bm.go),
      must: (W) => !!(W.trick.bm && W.trick.bm.go),
      got(W, g, got, cnt) {
        for (const f of got.keys()) if (cnt.get(f)) hitBy(W, g, f);
        if (g.rigPack)
          for (const [f, d] of got) {
            const p = W.things.find((o) => o.kind === 'rig' && o.f === f && !o.fly);
            if (p || !cnt.get(f)) continue; // the second hit sets it off, see `rig`. Lightning brings no pack of its own
            if (f.hp - d * SHARE <= 0) {
              got.set(f, d * SHARE);
              continue;
            }
            got.set(f, d * SHARE);
            const mine = W.things.filter((o) => o.kind === 'rig');
            if (mine.length > 3) mine[0].lit = W.t;
            W.things.push({ kind: 'rig', f, x: f.x, y: f.y, z: 1.2, t: W.t, got: W.t, hp: f.hp - d * SHARE, v: f.v || 0, n: 0, k: power(W, g) });
            say(W, 'CLICK…', f.x, f.y, 40);
          }
      },
      after(W, g, rays) {
        const me = W.me;
        if (g.howl && rays.length) {
          // the whistle goes on when the round is long gone
          const had = new Set();
          for (const o of rays) {
            for (const h of o.hits) had.add(h.f);
            const n = o.pts.length,
              [x, y] = o.pts[n - 1],
              a = Math.atan2(y - o.pts[n - 2][1], x - o.pts[n - 2][0]),
              l = free(W, x, y, a, 14);
            for (let i = 0; i + 1 < n; i++) duck(W, g, ...o.pts[i], ...o.pts[i + 1], had);
            duck(W, g, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, had);
            W.fx.push({ kind: 'bhowl', t: W.t, x: me.x, y: me.y, a, l: Math.hypot(x - me.x, y - me.y) + l, first: n === 2 });
          }
        }
        if (g.tether && rays[0]) W.fx.push({ kind: 'bbolt', t: W.t, a: [me.x, me.y], b: rays[0].pts[rays[0].pts.length - 1], hit: rays[0].end });
      },
      // ---- what opens and closes in your hands
      reload(W, g) {
        const q = W.trick,
          me = W.me;
        q.openT = W.t;
        if (g.family === 'break') W.fx.push({ kind: 'bcase', t: W.t, x: me.x, y: me.y, a: me.aim + PI - 0.5 + W.luck(), kick: !!g.canKick });
        if (g.jawSnap) q.jawT = W.t + g.jawSnap[3];
      },
      clock(W, g) {
        hurry(W, g);
      },
      perfect(W, g) {
        if (!g.canKick) return;
        const me = W.me;
        let a = Math.atan2(W.point[1] - me.y, W.point[0] - me.x);
        if (W.auto) {
          const f = nearest(W, me, g.canKick[1], (z) => sees(W, me, z));
          if (f) {
            const s = near(f, me) / 17;
            a = Math.atan2(f.y + Math.sin(f.dir) * (f.v || 0) * s - me.y, f.x + Math.cos(f.dir) * (f.v || 0) * s - me.x);
          }
        }
        W.things.push({
          kind: 'bcan',
          x: me.x + Math.cos(a) * 0.5,
          y: me.y + Math.sin(a) * 0.5,
          a,
          v: 20,
          d: g.canKick[0],
          dizzy: g.canKick[2],
          n: g.canKick[3],
          gone: 0,
          far: g.canKick[1],
          had: new Set(),
          t: W.t,
        });
        me.bootT = W.t;
        me.bootA = a;
        say(W, 'PUNT!', me.x, me.y + 0.8, 44);
      },
      ouch(W, d, f, a) {
        const g = W.g,
          u = W.gun,
          q = W.trick;
        if (g.catchIn && u.load > 0 && u.loadAll - u.load < g.catchIn[0] && !(q.catchT > W.t)) {
          q.catchT = W.t + g.catchIn[1];
          u.load = 0;
          u.plan = null;
          u.tried = 1;
          u.wait = Math.min(u.wait, 0.12);
          say(W, 'THANKS!', W.me.x, W.me.y + 0.9, 54);
          W.fx.push({ kind: 'bcatch', t: W.t, x: W.me.x, y: W.me.y, a });
          return 0;
        }
        return d;
      },
      kill(W, f) {
        const g = W.g,
          q = W.trick;
        if (f.flatT) f.see = undefined;
        if (g.teeth && !(q.teethT > W.t)) q.spit = 1;
        if (g.takeAlong && !f.car) {
          // with a parcel on his back he finds his friends by himself
          const pal = g.airMail && nearest(W, f, g.takeAlong[0] + 1, (z) => z !== f && sees(W, f, z)),
            a = pal ? to(f, pal) : (f.fall ?? to(W.me, f));
          W.things.push({
            kind: 'bfly',
            f,
            x: f.x,
            y: f.y,
            a,
            gone: 0,
            far: pal ? Math.max(1, Math.min(g.takeAlong[0], near(pal, f) - 0.5)) : g.takeAlong[0],
            d: g.takeAlong[1],
            v: g.takeAlong[2],
            had: new Set([f]),
            had2: new Map(),
            mail: g.airMail,
            k: g.airMail ? power(W, g) : 1,
            t: W.t,
          });
        }
      },
      died(W, f) {
        const g = W.g,
          me = W.me;
        if (W.trick.bm) W.trick.bm.climb = W.trick.bm.go = 0;
        if (!g.lastFlight || !f || f.hp <= 0) return;
        const [x, y] = ground(W, f.x, f.y);
        say(W, 'MY TURN!', me.x, me.y + 0.8, 54);
        W.things.push({
          kind: 'bmate',
          st: 'fly',
          x: me.x,
          y: me.y,
          x0: me.x,
          y0: me.y,
          x1: x,
          y1: y,
          a: to(me, f),
          dir: to(me, f),
          t: W.t,
          fly: 0.45 + near(me, f) * 0.03,
          z: 1,
          v: 0,
          walk: 0,
          hp: 60,
          hop: 0,
          me: 1,
          land: g.lastFlight,
          g: { ...g, barrelBack: 0, barrelBall: 0, mateKnife: 0, bounce: 0 },
          k: 1,
          had: new Map(),
          duck: new Set(),
        });
        me.see = 0;
        me.flown = 1;
      },
      // they shoot at the mate who came out of the sky
      bait(W, f) {
        if (!W.g.barrelMan) return null;
        return W.things.find((o) => o.kind === 'bmate' && o.st === 'fight' && !o.me && near(o, f) < 6 && sees(W, f, o)) || null;
      },
      block(W, b, x, y) {
        const g = W.g;
        if (b.from && b.from.sockT > W.t && !b.mine && W.t - b.t < 0.06) {
          // the sock is still in there
          const f = b.from;
          f.sockT = 0;
          W.quiet(f, 1.2);
          W.hold(f, 0.8);
          W.fx.push({ kind: 'bpuff', t: W.t, x: f.x, y: f.y, a: f.dir, big: 0 });
          say(W, 'BACKFIRE!', f.x, f.y, 52);
          if (g.sock) W.harm(f, g.sock[1], undefined);
          return true;
        }
        if (b.from && b.from.crackT > W.t && !b.bent && g.glassCrack) {
          b.bent = 1;
          b.a += (W.luck() < 0.5 ? -1 : 1) * g.glassCrack[1] * (0.35 + 0.65 * W.luck());
        }
        if (b.mine) return false;
        for (const o of W.things)
          if (o.kind === 'bmate' && o.st === 'fight' && off(o, b.x, b.y, x, y) < BODY) {
            o.hp -= b.d;
            o.hit = W.t;
            return true;
          }
        return false;
      },
      choose(W) {
        const g = W.g;
        if (g.rigPack) return chooseRig(W, g);
        if (g.wallCough) return chooseCough(W, g);
        if (g.barrelMan) return chooseLanding(W, g);
        return undefined;
      },
      step(W, dt, input) {
        const g = W.g,
          q = W.trick,
          me = W.me,
          t = W.t;
        for (const f of W.foes)
          if (f.earsT && f.earsT <= t) {
            f.earsT = 0;
            f.handsUp = 0;
          }
        if (me.flown && !me.dead) {
          me.flown = 0;
          me.see = undefined;
        }
        hurry(W, g);
        // the gun hangs open: whoever walks into it gets it under the chin
        if (g.jawSnap && q.jawT > t) {
          const f = nearest(W, me, g.jawSnap[1], (z) => !z.car && Math.abs(turn(to(me, z) - me.aim)) < 1.2 && sees(W, me, z));
          if (f) {
            q.jawT = 0;
            const a = to(me, f);
            W.fx.push({ kind: 'bjaw', t, x: me.x, y: me.y, a });
            say(W, 'KRAK-KLONK!', f.x, f.y, 52);
            W.fling(f, a, g.jawSnap[2]);
            W.hold(f, 0.5);
            W.harm(f, g.jawSnap[0], a, false, 'blast');
          }
        }
        if (g.glassCrack || g.roundabout)
          for (const f of live(W)) {
            if (!(f.crackT > t)) {
              if (f.wob) {
                f.path = f.wob;
                f.wob = null;
              }
              continue;
            }
            const rope = g.roundabout && W.things.find((o) => o.kind === 'anchor' && o.f === f);
            if (rope) {
              // he sees nothing and the rope holds him: round and round
              const [v, d] = g.roundabout,
                r = Math.max(f.car ? 2 : 1.3, rope.len * 0.96);
              if (rope.spin === undefined) {
                rope.spin = Math.atan2(f.y - rope.y, f.x - rope.x);
                say(W, 'ROUND WE GO!', f.x, f.y, 50);
              }
              if (rope.len < r) f.peg[2] = rope.len = r;
              f.crackT = Math.max(f.crackT, rope.until);
              rope.spin += (v / r) * dt;
              const x = rope.x + Math.cos(rope.spin) * r,
                y = rope.y + Math.sin(rope.spin) * r,
                l = Math.min(1, (9 * dt) / (Math.hypot(x - f.x, y - f.y) || 1));
              f.x += (x - f.x) * l;
              f.y += (y - f.y) * l;
              if (f.car) {
                f.stop = 0.1;
                f.dir = rope.spin + PI / 2;
              } else W.dance(f, 0.1);
              runOver(W, f, d, rope.spin + PI / 2);
            } else if (f.car) {
              // the driver sees stripes
              if (!f.wob) f.wob = f.path;
              if (!(f.wobT > t)) {
                f.wobT = t + 0.42;
                f.wobS = -(f.wobS || 1);
                const p = f.wob[f.leg] || f.wob[0],
                  a = Math.atan2(p[1] - f.y, p[0] - f.x) + f.wobS * 0.95,
                  z = [f.x + Math.cos(a) * 4.5, f.y + Math.sin(a) * 4.5];
                if (Math.hypot(p[0] - f.x, p[1] - f.y) < 1.2) f.leg = 1 - f.leg;
                f.path = [z, z];
              }
              if (g.glassCrack) runOver(W, f, g.glassCrack[2], f.dir);
            } else if ((f.v || 0) > 0.5) {
              // and a man on foot bumps from left to right
              const a = f.dir + PI / 2,
                s = Math.sin(t * 7 + f.id) * 2.6 * dt;
              f.x += Math.cos(a) * s;
              f.y += Math.sin(a) * s;
            }
          }
        if (g.barrelMan) barrel(W, g, dt, input);
      },
    },
  });

  // what a hit does because of an amp
  function hitBy(W, g, f) {
    if (g.glassCrack) {
      if (!(f.crackT > W.t)) say(W, 'KRISSS!', f.x, f.y + 0.2, 36);
      f.crackT = W.t + g.glassCrack[0];
    }
    if (g.sock) {
      if (!(f.sockT > W.t)) say(W, f.car ? 'PUH-PUH-PFFF…' : 'PLOP!', f.x, f.y - 0.1, f.car ? 48 : 34);
      f.sockT = W.t + g.sock[2];
      if (f.car) {
        f.stop = Math.max(f.stop || 0, g.sock[0]);
        f.stallT = W.t + g.sock[0];
      }
    }
  }
  // the spare one between your teeth
  function hurry(W, g) {
    const q = W.trick,
      u = W.gun;
    if (!q.spit) return;
    if (u.load > g.teeth[0] || (u.wait > g.teeth[0] && g.mag > 90)) {
      q.spit = 0;
      q.teethT = W.t + g.teeth[1];
      u.wait = u.load = g.teeth[0];
      u.loadAll = Math.max(u.loadAll, g.teeth[0]);
      u.plan = null;
      u.tried = 1;
      say(W, 'PTOO!', W.me.x, W.me.y + 0.9, 46);
      W.fx.push({ kind: 'bspit', t: W.t, x: W.me.x, y: W.me.y });
    }
  }
  function runOver(W, f, d, a) {
    for (const z of live(W)) {
      if (z === f || z.car || near(z, f) > BODY * (f.car ? 1.6 : 2) + 0.1 || z.overT > W.t) continue;
      z.overT = W.t + 1.2;
      say(W, f.car ? 'HONK!' : 'BONK!', z.x, z.y, 48);
      W.fling(z, a + (W.luck() - 0.5), 1.8);
      W.hold(z, 0.6);
      W.harm(z, d, a, false, 'blast');
    }
  }
  function pepper(W, g, x, y, c) {
    if (c.pep) {
      c.pep.t = W.t;
      return;
    }
    c.pep = { kind: 'bpepper', x, y, t: W.t, g };
    W.things.push(c.pep);
  }

  // ---- where the soldier who shoots by himself aims
  function chooseRig(W, g) {
    const me = W.me,
      r = g.rigPack[1],
      packs = W.things.filter((o) => o.kind === 'rig'),
      hit = g.dmg;
    let best = null,
      bv = 0;
    for (const f of live(W)) {
      if (!sees(W, me, f)) continue;
      const p = packs.find((o) => o.f === f),
        others = live(W).filter((o) => o !== f && near(o, f) < r),
        blast = others.reduce((s, o) => s + Math.min(o.hp, g.rigPack[0] * (1 - (0.5 * near(o, f)) / r)) + (o.hp < 45 ? 30 : 0), 0);
      let v = 8 / (1 + near(f, me));
      if (p) v += p.lit || p.fly ? 0 : Math.min(f.hp, hit + g.rigPack[0]) + (f.hp <= hit + g.rigPack[0] ? 40 : 0) + blast;
      else v += f.hp <= hit * SHARE ? 20 : 26 + blast * (g.rigToss ? 0.9 : 0.6) + (f.car ? 30 : 0);
      if (v > bv) {
        bv = v;
        best = f;
      }
    }
    if (!best) return null;
    W.point = [best.x, best.y];
    return to(me, best);
  }
  function chooseCough(W, g) {
    const me = W.me,
      out = g.coughBig ? 1.4 : 1.7,
      r = g.coughBig ? g.coughBig[1] : 1.9;
    let best = null,
      bv = 6;
    for (const f of live(W)) {
      const s = near(f, me) / 34 + (f.car ? 0.02 : 0.43),
        p = { x: f.x + Math.cos(f.dir) * (f.v || 0) * s, y: f.y + Math.sin(f.dir) * (f.v || 0) * s },
        a = to(me, p),
        d = Math.hypot(p.x - me.x, p.y - me.y);
      let at;
      if (f.car && sees(W, me, p)) at = [me.x + Math.cos(a) * (d + 1), me.y + Math.sin(a) * (d + 1)];
      else if (sees(W, me, p)) at = [me.x + Math.cos(a) * Math.max(1.6, d - 1.1), me.y + Math.sin(a) * Math.max(1.6, d - 1.1)];
      else {
        // one wall between you and him: that is what this gun is for
        const w = meet(W.walls, me.x, me.y, Math.cos(a), Math.sin(a), d);
        if (!w) continue;
        const [x, y] = through(W, w, me.x + Math.cos(a) * w.t, me.y + Math.sin(a) * w.t, a);
        if (!sees(W, { x, y }, p) || Math.hypot(x - p.x, y - p.y) > 3.4) continue;
        at = [p.x, p.y];
      }
      const c = sees(W, me, p) ? { x: at[0] + Math.cos(a) * out, y: at[1] + Math.sin(a) * out } : p,
        v =
          live(W).reduce((q, o) => q + (Math.hypot(o.x - c.x, o.y - c.y) < r ? Math.min(o.hp, 50) + (o.hp < 50 ? 25 : 0) : 0), 0) +
          14 / (1 + d) +
          (f.car ? 60 : 0);
      if (v > bv) {
        bv = v;
        best = { a, at };
      }
    }
    if (!best) return null;
    W.point = best.at;
    return best.a;
  }
  function chooseLanding(W, g) {
    const me = W.me,
      r = g.barrelMan[1];
    let best = null,
      bv = 0;
    const bm = W.trick.bm || {},
      man = bm.climb > 0 || W.things.some((o) => o.kind === 'bmate' && o.st === 'wait');
    for (const f of live(W)) {
      const d = near(f, me),
        s = man ? 0.5 + d * 0.028 : d / 24;
      if (d > 24 || (!man && !sees(W, me, f))) continue;
      const p = { x: f.x + Math.cos(f.dir) * (f.v || 0) * s, y: f.y + Math.sin(f.dir) * (f.v || 0) * s };
      let v = 10 / (2 + d) + (sees(W, me, f) ? 12 : 0);
      for (const o of live(W)) if (Math.hypot(o.x - p.x, o.y - p.y) < r + (man ? 0.8 : -r + 0.4)) v += 30 + (o.hp < 40 ? 20 : 0);
      if (v > bv) {
        bv = v;
        best = p;
      }
    }
    if (!best) return null;
    W.point = [best.x, best.y];
    return to(me, best);
  }

  // ---- the mate
  const PLACE = (W, i) => {
    const a = W.me.aim;
    return [W.me.x - Math.cos(a) * 0.35 + Math.sin(a) * (i ? -1.05 : 1.05), W.me.y - Math.sin(a) * 0.35 - Math.cos(a) * (i ? -1.05 : 1.05)];
  };
  // he climbs in while you hold the trigger; let go and he flies
  function barrel(W, g, dt, input) {
    const q = W.trick,
      me = W.me,
      u = W.gun,
      bm = (q.bm = q.bm || { climb: 0, late: 0 }),
      want = g.barrelTwo ? 2 : 1,
      here = W.things.filter((o) => o.kind === 'bmate' && (o.st === 'wait' || o.st === 'come' || o.st === 'in'));
    if (me.dead) {
      bm.climb = 0;
      for (const o of here) if (o.st === 'in') o.st = 'wait';
      return;
    }
    // the next one comes running from behind
    if (here.length < want && W.t > bm.late) {
      const i = here.some((o) => o.i === 0) ? 1 : 0,
        far = W.t < 0.5;
      const [x, y] = PLACE(W, i);
      W.things.push({
        kind: 'bmate',
        st: far ? 'wait' : 'come',
        i,
        x: far ? x : x + (i ? -0.6 : 0.6),
        y: far ? y : y - 3.6,
        dir: me.aim,
        v: 0,
        walk: 0,
        hp: 60,
        z: 0,
        t: W.t,
      });
      bm.late = far ? 0 : W.t + 0.5;
    }
    const ready = u.wait <= 0 && u.load <= 0 && u.up >= g.raise - 1e-6,
      down = W.auto ? W.trigger : input.fire,
      men = here.filter((o) => o.st !== 'come');
    if (!ready || bm.go) {
      if (!bm.go) bm.climb = 0;
      return;
    }
    if (down) {
      if (men.length >= want) {
        bm.climb += dt;
        for (const o of men) {
          o.st = 'in';
          o.climb = Math.min(1, bm.climb / g.barrelMan[4]);
        }
        if (bm.climb >= g.barrelMan[4] && !bm.said && !W.auto) {
          bm.said = 1;
          say(W, 'READY!', me.x, me.y + 0.9, 38);
        }
        if (W.auto && bm.climb >= g.barrelMan[4] + 0.08) bm.go = 'man';
      } else {
        bm.idle = (bm.idle || 0) + dt;
        if (W.auto && bm.idle > (here.some((o) => o.st === 'come') ? 1.4 : 0.5)) bm.go = 'helmet'; // nobody there
      }
      bm.held = 1;
    } else if (bm.held) {
      bm.held = 0;
      bm.go = bm.climb >= g.barrelMan[4] ? 'man' : 'helmet';
      if (bm.go === 'helmet') {
        bm.climb = 0;
        for (const o of men) o.st = 'wait';
      }
    }
    if (bm.go) bm.idle = 0;
  }
  function launch(W, g) {
    const me = W.me,
      bm = W.trick.bm,
      men = W.things.filter((o) => o.kind === 'bmate' && o.st === 'in'),
      d = Math.max(2.2, Math.min(24, Math.hypot(W.point[0] - me.x, W.point[1] - me.y))),
      a = me.aim;
    bm.climb = 0;
    bm.said = 0;
    bm.held = 0;
    bm.late = W.t + (g.barrelBack ? 6 : 1.4);
    say(W, g.barrelBall ? 'CANNONBAAALL!' : men.length > 1 ? 'WAAA-AAAH!' : 'WAAAAH!', me.x + Math.cos(a) * 2, me.y + Math.sin(a) * 2, 52);
    men.forEach((m, i) => {
      const s = men.length > 1 ? (i ? -0.8 : 0.8) : 0,
        [x, y] = ground(W, me.x + Math.cos(a) * d - Math.sin(a) * s, me.y + Math.sin(a) * d + Math.cos(a) * s);
      Object.assign(m, {
        st: 'fly',
        x0: me.x + Math.cos(a) * 0.9,
        y0: me.y + Math.sin(a) * 0.9,
        x1: x,
        y1: y,
        a,
        dir: a,
        t: W.t,
        fly: 0.42 + d * 0.026,
        hop: 0,
        g,
        k: power(W, g),
        had: new Map(),
        duck: new Set(),
        hp: 60,
        land: [g.barrelMan[0], g.barrelMan[1]],
      });
    });
  }
  function mateStep(W, m, dt) {
    const g = m.g || W.g,
      t = W.t,
      me = W.me;
    if (!W.g.barrelMan && !m.me) return false;
    if (m.st === 'come' || m.st === 'wait') {
      const [x, y] = PLACE(W, m.i || 0),
        d = Math.hypot(x - m.x, y - m.y),
        v = Math.min(d / dt, m.st === 'come' ? 6.3 : 5),
        a = Math.atan2(y - m.y, x - m.x);
      m.v = d > 0.1 ? v : 0;
      if (d > 0.02) {
        m.x += Math.cos(a) * v * dt;
        m.y += Math.sin(a) * v * dt;
        m.walk += v * dt;
      }
      m.dir = d > 0.3 ? a : me.aim;
      if (d < 0.3) m.st = 'wait';
      m.z = 0;
      return true;
    }
    if (m.st === 'in') {
      m.x = me.x + Math.cos(me.aim) * 1.05;
      m.y = me.y + Math.sin(me.aim) * 1.05;
      m.dir = me.aim;
      return true;
    }
    if (m.st === 'fly') {
      const u = Math.min(1, (t - m.t) / m.fly),
        x = m.x0 + (m.x1 - m.x0) * u,
        y = m.y0 + (m.y1 - m.y0) * u,
        l = Math.hypot(m.x1 - m.x0, m.y1 - m.y0);
      if (g.howl) duck(W, g, m.x, m.y, x, y, m.duck);
      m.x = x;
      m.y = y;
      m.u = u;
      m.z = 1.1 * (1 - u) + Math.sin(u * PI) * Math.min(m.hop ? 1.4 : 4.4, 0.6 + l * 0.24);
      if (u < 1) return true;
      m.z = 0;
      m.hit = 0;
      // he is there
      const [d, r] = m.land,
        k = m.k * (m.hop && g.barrelBall ? g.barrelBall[2] ** m.hop : m.hop ? 0.5 : 1);
      say(
        W,
        m.me ? 'AND ANOTHER THING!' : g.barrelBall ? ['BOWOOMF!', 'BOING!', 'BOING!'][Math.min(2, m.hop)] : m.hop ? 'BOING!' : 'THUMP!',
        x,
        y,
        m.hop ? 48 : 58,
      );
      W.fx.push({ kind: 'bthump', t, x, y, r });
      bang(W, g, x, y, { r, d: d * k, car: 5, soft: 1, fling: 0.5, hold: 0.55, had: m.had, zap: m.hop ? 0 : 1 });
      const more = g.barrelBall ? m.hop < g.barrelBall[0] : g.bounce && !m.hop;
      if (more) {
        // on to the next one he has not met yet
        const far = g.barrelBall ? g.barrelBall[1] : 2.4,
          o = nearest(W, m, far + 1.4, (z) => !m.had.has(z) && sees(W, m, z)),
          b = o ? to(m, o) : m.a,
          s = free(W, x, y, b, o ? Math.min(far + 0.8, near(o, m)) : far * 0.7);
        Object.assign(m, { hop: m.hop + 1, x0: x, y0: y, x1: x + Math.cos(b) * s, y1: y + Math.sin(b) * s, a: b, dir: b, t, fly: 0.34 });
        return true;
      }
      if (m.me) return false;
      m.st = 'fight';
      m.t = t;
      m.next = t + 0.35;
      m.from = t;
      if (g.mateKnife) {
        const f = nearest(W, m, g.mateKnife[1], (z) => sees(W, m, z));
        if (f) {
          const a = to(m, f),
            s = Math.max(0, near(f, m) - 0.7);
          m.x += Math.cos(a) * s;
          m.y += Math.sin(a) * s;
          m.dir = a;
          m.stabT = t;
          say(W, 'AARRR!', m.x, m.y + 0.5, 50);
          W.harm(f, Math.min(90, g.mateKnife[0]), a, false, 'blast');
          if (f.dead) W.gun.wait = W.gun.load = Math.min(W.gun.load, 0.3);
        }
      }
      return true;
    }
    if (m.st === 'fight') {
      const [, , life, d] = g.barrelMan,
        age = t - m.t,
        stay = g.barrelBack ? g.barrelBack[0] : life;
      m.v = 0;
      if (m.hp <= 0 || age > stay) {
        if (g.barrelBack) {
          // the rope: home, with whoever he can hold on to
          const f = nearest(W, m, g.barrelBack[1], (z) => !z.car && sees(W, m, z));
          Object.assign(m, { st: 'back', x0: m.x, y0: m.y, t, f: f || null, fly: 0.36 + near(m, me) * 0.022, hp: 60 });
          say(W, f ? 'GOTCHA!' : 'BYE!', m.x, m.y, 48);
          return true;
        }
        m.st = 'off';
        m.t = t;
        return true;
      }
      const f = nearest(W, m, 12, (z) => sees(W, m, z));
      if (f) {
        m.dir = to(m, f);
        if (t > m.next && d && !g.mateKnife) {
          m.next = t + 0.9;
          m.shotT = t;
          W.fx.push({ kind: 'line', t, a: [m.x + Math.cos(m.dir) * 0.6, m.y + Math.sin(m.dir) * 0.6], b: [f.x, f.y] });
          W.harm(f, d * m.k, m.dir);
        }
      } else m.dir += dt * 2;
      return true;
    }
    if (m.st === 'back') {
      const u = Math.min(1, (t - m.t) / m.fly),
        gx = me.x + Math.cos(me.aim) * 2.4,
        gy = me.y + Math.sin(me.aim) * 2.4;
      m.x = m.x0 + (gx - m.x0) * u;
      m.y = m.y0 + (gy - m.y0) * u;
      m.z = Math.sin(u * PI) * 1.8;
      m.dir = to(m, me);
      const f = m.f;
      if (f && f.hp > 0) {
        f.x = m.x - Math.cos(m.dir) * 0.6;
        f.y = m.y - Math.sin(m.dir) * 0.6;
        f.z = m.z;
        W.hold(f, 0.2);
      }
      if (u < 1) return true;
      m.z = 0;
      m.st = 'come';
      m.i = W.things.some((o) => o !== m && o.kind === 'bmate' && ['wait', 'come', 'in'].includes(o.st) && !o.i) ? 1 : 0;
      m.f = null;
      m.t = t;
      if (f && f.hp > 0) {
        f.z = 0;
        [f.x, f.y] = ground(W, f.x, f.y);
        say(W, 'DELIVERED!', f.x, f.y, 48);
        W.hold(f, 1.3);
        W.harm(f, g.barrelBack[2] * m.k, undefined, false, 'blast');
      }
      return true;
    }
    return t - m.t < 0.45; // he is gone
  }

  // ================================================================ the cards
  C.add('break', {
    amps: [
      {
        id: 'break-kick-the-can',
        no: 285,
        name: 'Kick the can',
        place: 'legs',
        tags: 'reload control',
        play: 'You break the gun open and the empty shell drops in front of your boot. It is as big as a beer can. You know what to do.',
        gain: 'Hit the sweet spot and you kick the shell: 6 damage, dizzy for a second, and on to the next man',
        price: 'Miss the sweet spot and you still lose a second',
        see: 'A brass can that hops from helmet to helmet',
        hear: 'PUNT! toink, tonk',
        short: (b) => `Sweet spot: kick the shell at ${b.canKick[3]} heads`,
        build: [B, A],
        from: [],
        ops: [
          ['canKick', 'set', [6, 14, 1, 2]], // more, and two kicks save a whole round
          ['tries', 'set', 1],
        ],
      },
      {
        id: 'break-howler',
        no: 286,
        name: 'Howler',
        place: 'barrel',
        tags: 'control group',
        show: 'fight',
        play: 'There is a whistle in the muzzle. The round howls through the street, and everybody it passes throws himself flat.',
        gain: 'Whoever the round misses by less than 1.3 m lies on his belly for 0.8 seconds',
        price: 'After that they get up again, and they are angry',
        see: 'A row of men who all dive at once',
        hear: 'FWEEEEEE',
        short: (b) => `Whoever it just misses dives flat, ${b.howl[1]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['howl', 'set', [1.3, 0.8]],
          ['soft', 'add', 0.04], // my guess: the range doesn't see what your team does while they lie flat
        ],
      },
      {
        id: 'break-old-sock',
        no: 287,
        name: 'Old sock',
        place: 'magazine',
        tags: 'control vehicle',
        show: 'fight',
        play: 'Your old sock goes along with the round. It ends up in his exhaust. Or in his gun, and he doesn’t know it yet.',
        gain: 'A hit stalls an engine for 1.6 seconds. A soldier’s next shot goes off in his own face: 25',
        price: 'It takes room: the round does 2 less. After five seconds he has found the sock',
        see: 'A striped sock that hangs out of a gun',
        hear: 'plop… BACKFIRE!',
        short: (b) => `Plugs exhausts and guns: backfire ${b.sock[1]}`,
        build: [B, A],
        from: [],
        ops: [
          ['sock', 'set', [1.6, 25, 5]],
          ['dmg', 'add', -2],
        ],
      },
      {
        id: 'break-in-the-teeth',
        no: 288,
        name: 'One in the teeth',
        place: 'hand',
        tags: 'reload one',
        play: 'You carry the next shell between your teeth, like a cigar. He falls, you spit it in.',
        gain: 'After a kill the next round is in at once',
        price: 'Then your mouth is empty for 12 seconds',
        see: 'A brass shell in the corner of your mouth',
        hear: 'PTOO! clack',
        short: (b) => `Kill: next round in at once, every ${b.teeth[1]} s`,
        build: [B, A],
        from: [],
        ops: [['teeth', 'set', [0.4, 12]]],
      },
      {
        id: 'break-nutcracker',
        no: 289,
        name: 'Nutcracker',
        place: 'grip',
        tags: 'close control',
        show: 'come',
        play: 'The gun breaks open right under his chin. He wanted to come close, so now he knows.',
        gain: 'For a second after your shot the open gun hits whoever comes within 2.4 m: 20, and he flies 2 m back',
        price: 'Only in front of you, and once for every shot',
        see: 'Two iron jaws in the middle of the gun',
        hear: 'KRAK-KLONK!',
        short: (b) => `Opening the gun hits him: ${b.jawSnap[0]}, ${b.jawSnap[1]} m`,
        build: [B, A],
        from: [],
        ops: [['jawSnap', 'set', [20, 2.4, 2, 1]]],
      },
      {
        id: 'break-catch-of-the-day',
        no: 290,
        name: 'Catch of the day',
        place: 'port',
        tags: 'reload close',
        show: 'fight',
        play: 'You open the gun exactly when he fires. His round flies in, you close it, and now it is yours.',
        gain: 'A round that hits you in the first 0.6 seconds of a reload is caught: no damage, and you are loaded',
        price: 'Once in five seconds. Too late and it is just a hit',
        see: 'A little landing net on the side of the gun',
        hear: 'plink… THANKS!',
        short: () => 'Open it as he fires: his round is yours',
        build: [B, A],
        from: [],
        ops: [['catchIn', 'set', [0.6, 5]]],
      },
      {
        id: 'break-take-him-along',
        no: 291,
        name: 'Take him along',
        place: 'trigger',
        tags: 'group one',
        play: 'The round doesn’t stop at him. It picks him up and delivers him to his friends.',
        gain: 'Whoever you kill flies on for 6 m and knocks over everybody in the way, 30 each',
        price: 'Only a kill counts. A wall stops him',
        see: 'A man who flies backwards, and then two more fall',
        hear: 'whooosh… STRIKE!',
        short: (b) => `A kill flies on ${b.takeAlong[0]} m, ${b.takeAlong[1]} to all he hits`,
        build: [B],
        from: [],
        ops: [['takeAlong', 'set', [6, 30, 17]]],
      },
      {
        id: 'break-cracked-glass',
        no: 292,
        name: 'Cracked glass',
        place: 'sight',
        tags: 'control vehicle',
        show: 'car',
        play: 'You shoot the driver’s window. He sees nothing but stripes, and his friends see him coming.',
        gain: 'For 3 seconds a car drives in curves and runs over its own men, 35 each. A soldier shoots wild',
        price: 'Whoever shoots wild can still hit you, by accident',
        see: 'White cracks, and a car that swerves',
        hear: 'KRISSS… HONK!',
        short: (b) => `Driver or soldier sees stripes for ${b.glassCrack[0]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['glassCrack', 'set', [3, 0.55, 35]],
          ['soft', 'add', 0.05], // my guess: there are no cars in the street where the range counts
        ],
      },
    ],
    variants: [
      {
        id: 'rigged',
        no: 273,
        nick: 'Rigged',
        tags: 'control vehicle',
        word: ['THUNK!', 'KLIK!'],
        name: 'Rigged',
        play: 'It hits him, and nothing happens. Then he hears it tick. He has nine seconds, and he must not bump into anything.',
        gain: 'A hit sticks a ticking pack on a man or a car. The next hit or bump sets it off: 44 within 2.4 m, three times that to the car',
        price: 'The round itself does only 16, and the next one takes 30% longer',
        see: 'A pack with a clock and a red lamp, strapped to his coat',
        hear: 'THUNK… tick tick tick',
        short: (b) => `It ticks. Next hit or bump: ${b.rigPack[0]} around`,
        build: [B, A],
        from: [],
        ops: [
          ['rigPack', 'set', [44, 2.4, 3, 9]],
          ['beat', 'mul', 1.3],
        ],
      },
      {
        id: 'wall-cough',
        no: 274,
        nick: 'WallCough',
        tags: 'walls group',
        show: 'stand:door',
        word: ['TOK!', 'THOOK!'],
        name: 'Wall cough',
        play: 'You shoot the wall. The wall has a cold. Everybody on the other side gets it.',
        gain: 'The charge sticks to a wall and coughs five small bombs out of the other side, 17 each. It sticks to a car, too',
        price: 'The wall stays whole and you can’t see who gets it. In the open it digs in where you point',
        see: 'A puff out of the wall, and five little bombs that hop',
        hear: 'tok… COUGH! pop-pop-pop',
        short: (b) => `Coughs ${b.wallCough[0]} bombs through the wall, ${b.wallCough[1]} each`,
        build: [B, A],
        from: [],
        ops: [['wallCough', 'set', [5, 17, 1.3, 38]]],
      },
      {
        id: 'man-in-the-barrel',
        no: 275,
        nick: 'ManCannon',
        tags: 'team group',
        show: 'stand:open',
        word: ['BOOMF!', 'FWOOMP!'],
        name: 'Man in the barrel',
        play: 'Hold the trigger and your mate climbs in. Let go, and he flies over the roofs, lands on somebody, and starts a fight.',
        gain: 'He lands where you point: 25 within 2 m, five times that to a car, and he fights there for 6 seconds',
        price: 'He needs half a second to climb in. Nobody near you? Then your own helmet flies: 30',
        see: 'Two boots that stick out of a barrel, and then a man in the sky',
        hear: 'BOOMF! WAAAAH! THUMP!',
        short: (b) => `Hold, let go: a mate flies there, ${b.barrelMan[0]}`,
        build: [B, A],
        from: [],
        ops: [['barrelMan', 'set', [25, 2, 6, 5, 0.5]]],
      },
    ],
    subs: {
      rigged: [
        {
          id: 'hot-potato',
          no: 276,
          nick: 'HotPotato',
          tags: 'group control',
          name: 'Hot potato',
          play: 'Nobody wants it. He throws it to his friend, his friend throws it to the next, and it ticks faster every time.',
          gain: 'He throws the pack to a friend within 4.5 m, up to four times. Every throw makes the bang 35% stronger',
          price: 'You don’t know who holds it when it goes off. They don’t either',
          see: 'A pack that hops from hand to hand',
          hear: 'CATCH! YOURS! NO, YOURS!',
          short: (b) => `They throw it around, +${Math.round(b.rigToss[3] * 100)}% each time`,
          build: [B],
          from: [],
          ops: [['rigToss', 'set', [4.5, 0.9, 4, 0.35]]],
        },
        {
          id: 'loud-tick',
          no: 277,
          nick: 'LoudTick',
          tags: 'control team',
          show: 'fight:door',
          name: 'Everybody out!',
          play: 'It ticks so loud that you hear it two streets away. His best friends suddenly have to be somewhere else.',
          gain: 'Within 4 m of the pack nobody can shoot: they hold their ears and run. One hit empties a doorway',
          price: 'When it goes off, he is often alone',
          see: 'Men who run away with their hands on their ears',
          hear: 'TICK! TOCK! TICK!',
          short: (b) => `Nobody shoots within ${b.rigLoud} m of it, they run`,
          build: [B],
          from: [],
          ops: [
            ['rigLoud', 'set', 4],
            ['soft', 'add', 0.06], // my guess: a doorway you can walk into is worth more than the range counts
          ],
        },
        {
          id: 'big-one',
          no: 278,
          nick: 'WakeUpCall',
          tags: 'group one',
          name: 'Wake-up call',
          play: 'An alarm clock as big as a suitcase. He can put it down, if he dares to stand still that long.',
          gain: 'The bang does 52 within 3 m, and he walks 20% slower with it',
          price: 'The next one takes another 16% longer. He shakes it off when he stands still for four seconds',
          see: 'A man under a giant alarm clock',
          hear: 'tick… tick… DRRRRING!',
          short: (b) => `${b.rigPack[0]} within ${b.rigPack[1]} m. ${b.rigShake[0]} s still: it falls off`,
          build: [B, A],
          from: [],
          ops: [
            ['rigPack', 'set', [52, 3, 3, 9]],
            ['rigShake', 'set', [4, 0.2]],
            ['beat', 'mul', 1.16],
          ],
        },
      ],
      'wall-cough': [
        {
          id: 'sneeze',
          no: 279,
          nick: 'Sneeze',
          tags: 'control group',
          show: 'stand:door',
          name: 'Sneeze',
          play: 'Aaah… aaaah… The whole street knows what comes now, and nobody has a handkerchief.',
          gain: 'One big sneeze in place of the bombs: 42 within 3 m, and everybody flies 3.5 m',
          price: 'It takes half a second to breathe in',
          see: 'A wall that swells, and men who fly',
          hear: 'AAAH… TCHOOO!',
          short: (b) => `One big one: ${b.coughBig[0]}, throws them ${b.coughBig[2]} m`,
          build: [B],
          from: [],
          ops: [['coughBig', 'set', [42, 3, 3.5, 0.5]]],
        },
        {
          id: 'cough-cough-cough',
          no: 280,
          nick: 'WhoopingCough',
          tags: 'group trap',
          show: 'stand:door',
          name: 'It won’t get better',
          play: 'It coughs. It stops. You think it is over. It isn’t.',
          gain: 'It coughs three times: left, right, and then straight ahead',
          price: 'Three bombs at a time, 12 each, and two seconds until the last one',
          see: 'Three puffs, each to another side',
          hear: 'KOFF… KOFF… HRMPF!',
          short: (b) => `Coughs ${b.coughMore[0]} times, ${b.wallCough[0]} bombs each`,
          build: [B],
          from: [],
          ops: [
            ['coughMore', 'set', [3, 0.8]],
            ['wallCough', 'set', [3, 12, 1.3, 24]],
          ],
        },
        {
          id: 'bless-you',
          no: 281,
          nick: 'BlessYou',
          tags: 'control group',
          show: 'fight',
          name: 'Bless you!',
          play: 'Pepper in the powder. They sneeze with a finger on the trigger, and they stand very close together.',
          gain: 'The cough leaves pepper for 2.4 seconds. Whoever stands in it sneezes, and his gun goes off at his friends for 12',
          price: 'The bombs do only half',
          see: 'A grey cloud with men who jump in it',
          hear: 'ACHOO! bang. HAH-CHOO! bang.',
          short: () => 'Pepper: they sneeze and shoot each other',
          build: [B, A],
          from: [],
          ops: [
            ['coughPepper', 'set', [2.4, 2.2, 3, 1.2]],
            ['wallCough', 'set', [5, 9, 1.3, 38]],
          ],
        },
      ],
      'man-in-the-barrel': [
        {
          id: 'bring-a-friend',
          no: 282,
          nick: 'TwoForOne',
          tags: 'team group',
          name: 'Bring a friend',
          play: 'Two mates in one barrel. It is tight, it smells, and they land back to back.',
          gain: 'Two of them land next to each other, and both fight for 5 seconds',
          price: 'Each lands for 16, and climbing in takes 0.8 seconds',
          see: 'Four boots out of one barrel',
          hear: 'WAAA-AAAH! THU-THUMP!',
          short: (b) => `Two mates at once, ${b.barrelMan[0]} each`,
          build: [B],
          from: [],
          ops: [
            ['barrelTwo', 'set', 1],
            ['barrelMan', 'set', [16, 2, 5, 4, 0.8]],
          ],
        },
        {
          id: 'return-ticket',
          no: 283,
          nick: 'ReturnTicket',
          tags: 'control team',
          name: 'Return ticket',
          play: 'He has a rubber rope around his belly. He says hello, grabs somebody, and comes home.',
          gain: 'After 1.6 seconds, or when he is hurt, the rope pulls him back with the closest man: 50, and dizzy at your feet',
          price: 'He doesn’t stay to fight',
          see: 'Two men on a rubber rope, one of them surprised',
          hear: 'THUMP! GOTCHA! boiiing… DELIVERED!',
          short: (b) => `Comes back with a man within ${b.barrelBack[1]} m`,
          build: [B, A],
          from: [],
          ops: [['barrelBack', 'set', [1.6, 3.4, 50]]],
        },
        {
          id: 'cannonball',
          no: 284,
          nick: 'CannonBall',
          tags: 'group moving',
          name: 'Cannonball!',
          play: 'He pulls up his knees, holds his nose, and hits the street like the deep end of the pool.',
          gain: 'He lands for 36 and bounces on to the next two men, a third less each time',
          price: 'He is so dizzy that he doesn’t fight',
          see: 'A round man who bounces',
          hear: 'CANNONBAAALL! BOING! BOING!',
          short: (b) => `Lands for ${b.barrelMan[0]} and bounces ${b.barrelBall[0]} times`,
          build: [B, A],
          from: [],
          ops: [
            ['barrelMan', 'set', [36, 1.7, 0.3, 0, 0.5]],
            ['barrelBall', 'set', [2, 3.6, 0.68]],
          ],
        },
      ],
    },
    recipes: [
      {
        id: 'merry-go-round',
        no: 293,
        nick: 'MerryGoRound',
        tags: 'control vehicle',
        name: 'Merry-go-round',
        need: ['break-cracked-glass', 'ballista'],
        show: 'car',
        play: 'The driver sees nothing, and the rope holds him. So he drives in circles, straight through his own men.',
        gain: 'Whoever hangs on the rope goes round the anchor and does 32 to everybody in the way',
        price: '',
        see: 'A car that drives circles around an iron hook',
        hear: 'HONK! HONK! HONK!',
        short: (b) => `On the rope he drives circles: ${b.roundabout[1]}`,
        build: [B],
        from: [],
        ops: [['roundabout', 'set', [6.5, 32]]],
      },
      {
        id: 'air-mail',
        no: 294,
        nick: 'AirMail',
        tags: 'group one',
        name: 'Special delivery',
        need: ['break-take-him-along', 'rigged'],
        play: 'He flies to his friends, and he brings something.',
        gain: 'Whoever you kill flies to the next man and goes off there: 25 within 2.2 m',
        price: '',
        see: 'A man in the air with a parcel on his back',
        hear: 'whooosh… SPECIAL DELIVERY!',
        short: (b) => `Kills fly on and go off: ${b.airMail[0]}`,
        build: [B],
        from: [],
        ops: [['airMail', 'set', [25, 2.2]]],
      },
      {
        id: 'its-catching',
        no: 295,
        nick: 'ItsCatching',
        tags: 'group walls',
        show: 'stand:door',
        name: 'It’s catching',
        need: ['break-old-sock', 'wall-cough'],
        play: 'With that sock in the round it was only a matter of time. Now they cough, too.',
        gain: 'Whoever a bomb hits coughs up one of his own for the next man within 4 m: 7',
        price: '',
        see: 'A man who coughs out a little bomb',
        hear: 'KOFF KOFF! pop',
        short: (b) => `Who gets hit coughs a bomb on: ${b.coughSpread[0]}`,
        build: [B],
        from: [],
        ops: [['coughSpread', 'set', [7, 4]]],
      },
      {
        id: 'knife-in-his-teeth',
        no: 296,
        nick: 'SkyPirate',
        tags: 'team close',
        name: 'Knife in his teeth',
        need: ['break-in-the-teeth', 'man-in-the-barrel'],
        play: 'You gave him the shell to hold. He brought his own idea.',
        gain: 'The mate lands with a knife between his teeth: 45 to the closest man. If he falls, you are loaded',
        price: 'He left his gun at home',
        see: 'A flying man with a blade in his mouth',
        hear: 'AARRR!',
        short: (b) => `He lands with a knife: ${b.mateKnife[0]}`,
        build: [B],
        from: [],
        ops: [['mateKnife', 'set', [45, 2.8]]],
      },
      {
        id: 'my-turn',
        no: 297,
        nick: 'LastFlight',
        tags: 'team close',
        name: 'And another thing!',
        need: ['break-headstone', 'man-in-the-barrel'],
        show: 'fight',
        play: 'You are dead, but you are not finished. Your mate loads you and fires you at whoever did it.',
        gain: 'When you die you land on your killer: 70 within 2.2 m',
        price: 'You have to die for it',
        see: 'A dead man with one last appointment',
        hear: 'MY TURN! WAAAAH! THUMP!',
        short: (b) => `You die: you land on your killer, ${b.lastFlight[0]}`,
        build: [B],
        from: [],
        ops: [
          ['lastFlight', 'set', [70, 2.2]],
          ['soft', 'add', 0.04], // my guess: the soldier on the range dies too rarely
        ],
      },
    ],
  });

  // the shared cards on a gun that fires a mate
  on('break', 'piercing-ammo', 'man-in-the-barrel', {
    gain: 'There is a spike on his helmet: he lands a fifth harder, and he doesn’t mind shields',
    price: 'He gets stuck: the next one takes 10% longer',
    ops: [
      ['dmg', 'mul', 1.2],
      ['beat', 'mul', 1.1],
    ],
  });
  on('break', 'break-heavy-round', 'man-in-the-barrel', {
    gain: 'You take your biggest mate: he lands and shoots a quarter harder',
    price: 'The next one takes 15% longer',
    ops: [
      ['dmg', 'mul', 1.25],
      ['beat', 'mul', 1.15],
    ],
  });
  on('break', 'break-heavy-round', 'rigged', {
    gain: 'A quarter more powder: the pack and the round hit harder',
    price: 'The next round takes 15% longer',
    ops: [
      ['dmg', 'mul', 1.25],
      ['beat', 'mul', 1.15],
    ],
  });
  on('break', 'break-heavy-round', 'wall-cough', {
    gain: 'A quarter more powder in every bomb',
    price: 'The next round takes 15% longer',
    ops: [
      ['dmg', 'mul', 1.25],
      ['beat', 'mul', 1.15],
    ],
  });
  if (node) module.exports = C;
})(typeof self !== 'undefined' ? self : globalThis);
