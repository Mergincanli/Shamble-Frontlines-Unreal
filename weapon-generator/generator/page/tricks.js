// What a gun does besides a straight line: pellets that hang and come home, balls that burst where you point, wires, coins, moles, snakes, shadows.
// Every trick hangs on something the soldier does anyway: pull, let go, reload, run or stand still. No trick needs a new key.
// range.js calls the hooks, view.js draws `things`. Metres and seconds. A trick is a number or a short list on the gun, so a card sets it like any other number.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    R = root.RULES || (node && require('../../levels/page/rules.js')),
    BODY = R.BODY,
    PI = Math.PI;
  let G = null; // the firing range itself: meetWall, sees, SCENES
  // The numbers of round 2. 0 = the gun does not do it.
  const OWN = {
    // shotgun
    home: 0, // [damage of a pellet on its way home, metres a second, how many can lie outside]
    homeStick: 0, // damage of a pellet that is ripped out of somebody
    homeWalls: 0, // on the way home a wall does not count
    homeLoad: 0, // everybody hit on the way home puts a shell back
    homeAgain: 0, // they fly home and out once more
    lob: 0, // [metres a second, the closest it can open]
    implode: 0, // metres everybody is dragged to the middle
    skips: 0, // [how many more times, metres between them, share of the damage]
    sleep: 0, // [seconds it waits, how close somebody comes, how much stronger]
    hang: 0, // [share of the way, shells that can hang, metres a second]
    hangOrbit: 0, // [radius, damage of a touch]
    hangWire: 0, // [seconds, damage, metres wide]
    hangSteer: 0, // degrees a second they turn after your pointer
    goldAll: 0, // with the golden shell in the cloud every pellet does this much more
    plant: 0, // [share of the damage, pulls it lasts, how many stand at a time]
    plantTurn: 0, // it turns to where you point
    plantTrip: 0, // it fires by itself at whoever crosses its line, once in so many seconds
    kick: 0, // metres every shot throws you back; below 0 it pulls you in
    kickLoad: 0, // shells a hit puts back
    stomp: 0, // [damage where you land, radius]
    hook: 0, // [metres a hit drags him to you, pellets it takes]
    bowl: 0, // damage when he bumps into somebody on the way
    leash: 0, // [metres, seconds] he stays close to where you dropped him
    hookThrow: 0, // the next hit throws him this far away
    // semi-automatic rifle
    clip: 0, // [damage, metres] the empty clip flies out
    clipBack: 0,
    clipTrap: 0, // [seconds it holds him, seconds it lies]
    fakePing: 0, // the next round does this much more
    perfect: 0, // all rounds hit: the new clip takes only so many seconds
    burrow: 0, // [metres a second, radius where it comes up]
    burrowTwice: 0, // share of the damage the second time
    burrowHears: 0, // degrees a second it turns to running feet
    furrow: 0, // [how much slower, seconds]
    web: 0, // [seconds, damage, longest wire]
    webPull: 0, // damage when a reload pulls the wires tight
    webLoop: 0, // damage inside a closed shape
    webMark: 0, // [share, seconds]
    fuse: 0, // what the rounds in somebody do together when you reload, as a share
    fuseJump: 0,
    fuseWall: 0, // radius around a round in a wall
    fusePass: 0, // metres to the next one for what is left over
    // assault rifle
    snake: 0, // [metres a second, degrees a second]
    snakeHeads: 0, // share of the damage of the round that splits off
    snakeGrow: 0, // how many times a round that hits joins the tail again
    snakeCoil: 0, // seconds it curls up where you let go
    swarm: 0, // [seconds until it goes off, damage of each caught round on its way out, metres it reaches, radius of the blast]
    swarmMan: 0,
    swarmWalk: 0, // metres a second after your pointer
    swarmSaw: 0, // share of the damage four times a second, and it never bursts
    leftover: 0, // [damage of an empty magazine, for each round left in it, radius]
    leftTurret: 0, // damage of a round when the magazine fires them itself
    leftChain: 0, // metres to the next magazine it sets off
    leftShot: 0, // how much stronger when you shoot it yourself
    echo: 0, // [seconds later, share of the damage, how many shadows]
    echoAim: 0,
    echoCross: 0, // damage where your line crosses his
    // pistol
    coin: 0, // [how much more the shot off the coin does, metres it reaches, shots a coin takes]
    coinTwo: 0,
    coinSplit: 0,
    coinFlip: 0, // heads: this much more, tails: plain
    coinAll: 0, // the last round off a coin hits everybody the coin sees
    toss: 0, // [damage of the thrown pistol, seconds he staggers]. A hit and the same gun is back in your hand, full; a miss and you have to load it
    tossSpin: 0, // rounds it still fires while it spins on the ground
    wheelPick: 0,
    wheelSame: 0,
    call: 0, // [seconds for a name, most names, metres, seconds between the shots]
    callTwice: 0, // so often you can name the same man
    callCorner: 0, // seconds a name stays when he hides
    callLast: 0, // how much more for every next name
    callFirst: 0, // names that are already there after a second of rest
    // small parts
    brass: 0, // [damage, seconds it stays hot]
    brassMine: 0,
    loadDash: 0, // [share faster, seconds]
    killRun: 0, // the same after a kill
    scout: 0, // [metres, seconds]
    stab: 0, // [damage, metres, seconds between them, shove]
    stabFuse: 0,
    stabPistol: 0,
    runSwap: 0, // share of the reload time while you run
    under: 0, // [pellets, damage, fan]
    finish: 0, // the last round finishes anybody below this health
    take: 0,
    spot: 0, // seconds your team sees whoever you hit
    chargeLeast: 0, // you may let go from this share of the charge on
    bendTo: 0, // degrees the next rounds bend to the first man you hit
    turncoat: 0, // [damage, metres, every so many hits]
  };
  Object.assign(R.DEF, OWN);
  const HOLD = new Set(['hold-tight', 'pistol-all-at-once']), // cards that ask for a held trigger
    near = (a, b) => Math.max(0, Math.hypot(a.x - b.x, a.y - b.y) - (a.big || 0) - (b.big || 0)), // a car is a big circle
    to = (a, b) => Math.atan2(b.y - a.y, b.x - a.x),
    turn = (a) => Math.atan2(Math.sin(a), Math.cos(a)),
    P2 = (p) => ({ x: p[0], y: p[1] }),
    live = (W) => W.foes.filter((f) => f.hp > 0),
    sees = (W, a, b) => G.sees(W.walls, a, b);
  // how close a man is to a straight piece
  function off(f, ax, ay, bx, by) {
    const dx = bx - ax,
      dy = by - ay,
      l = dx * dx + dy * dy,
      t = l ? Math.max(0, Math.min(1, ((f.x - ax) * dx + (f.y - ay) * dy) / l)) : 0;
    return Math.max(0, Math.hypot(f.x - ax - dx * t, f.y - ay - dy * t) - (f.big || 0));
  }
  const say = (W, word, x, y, size = 40) => W.fx.push({ kind: 'word', t: W.t, x, y, z: 0.2, word, tilt: 0.06, size, own: 1 });

  // ---- what a hit of a trick does with the effect of the side
  function side(W, g, f, a, n = 1) {
    W.touch(g, f, a);
    if (g.chain && (!g.every || (W.trick.zap = (W.trick.zap || 0) + 1) % g.every === 0)) {
      let from = f;
      const had = new Set([f]);
      for (let j = 0; j < g.chainN; j++) {
        let b = null,
          bd = g.chainR;
        for (const o of live(W))
          if (!had.has(o) && near(from, o) < bd && sees(W, from, o)) {
            bd = near(from, o);
            b = o;
          }
        if (!b) break;
        had.add(b);
        W.fx.push({ kind: 'zap', t: W.t, j: [from.x, from.y, b.x, b.y] });
        W.harm(b, g.chain * g.chainK ** j * n, to(from, b));
        from = b;
      }
    }
    if (g.carry) {
      const near2 = live(W)
        .filter((o) => o !== f && near(f, o) < 8 && Math.abs(turn(to(f, o) - a)) < ((g.carry[2] + 6) * PI) / 180 && sees(W, f, o))
        .slice(0, g.carry[0]);
      for (const o of near2) {
        W.fx.push({ kind: 'line', t: W.t, a: [f.x, f.y], b: [o.x, o.y] });
        W.harm(o, g.carry[1] * n, to(f, o));
      }
    }
  }
  // a burst: everybody close to the spot, unless a wall is in between
  function boom(W, g, x, y, o) {
    W.fx.push({ kind: 'burst', t: W.t, x, y, r: o.r, ring: o.ring, soft: o.soft });
    let n = 0,
      first = null;
    for (const f of live(W)) {
      const q = Math.max(0, Math.hypot(f.x - x, f.y - y) - f.r);
      if (o.not === f) continue;
      if (q >= o.r || (!o.any && !sees(W, { x, y }, f))) continue;
      const a = Math.atan2(f.y - y, f.x - x);
      n++;
      if (!first) first = [f, a];
      W.harm(f, Math.min(f.car ? 1e9 : o.cap || 99, o.d * (1 - (0.5 * q) / o.r)), a, o.touch, 'blast');
      if (o.fling) W.fling(f, a, o.fling * (1 - (0.6 * q) / o.r));
      if (o.pull && !f.car) {
        const m = Math.min(o.pull, Math.hypot(f.x - x, f.y - y));
        f.px = -Math.cos(a) * m;
        f.py = -Math.sin(a) * m;
      }
    }
    if (n) W.sum.hits++;
    if (first && o.touch) side(W, { ...g, slow: 0, push: 0 }, first[0], first[1], o.n || 1);
    return n;
  }
  // the gun fires from another place: a planted barrel, a shadow, a magazine that stands up
  function fire(W, g, o) {
    const got = new Map(),
      rays = [];
    for (const p of R.pellets(
      o.pellets ? { ...g, pellets: o.pellets } : g,
      o.a,
      { fresh: false, left: 99, run: 1, still: true, gold: false },
      W.luck,
    )) {
      p.x += o.x;
      p.y += o.y;
      p.dmg *= o.k;
      const q = W.trace({ ...g, carry: 0 }, p);
      rays.push({ pts: q.pts, end: q.end, more: [] });
      for (const h of q.hits) got.set(h.f, (got.get(h.f) || 0) + h.d);
    }
    for (const [f, d] of got) {
      // what stands next to you fires with the same pull, so together they stay under the limit of one pull
      const had = o.same && f.took && W.t - f.took[0] < 0.02 ? f.took[1] : 0,
        n = Math.min(d, g.cap - had);
      if (n > 0) W.harm(f, n, to(o, f), true);
      f.took = [W.t, had + n];
    }
    W.fx.push({
      kind: 'shot',
      said: true,
      ghost: o.ghost,
      t: W.t,
      rays,
      jump: [],
      a: o.a,
      x: o.x - Math.cos(o.a) * 0.5,
      y: o.y - Math.sin(o.a) * 0.5,
      dmg: g.dmg * o.k,
      n: rays.length,
      run: 0,
      no: W.gun.shots,
      lines: g.lines,
      gap: g.gap,
      blast: 0,
    });
    return got.size;
  }

  // ---- everything that lies, hangs, flies or stands. A function gets its thing once a step and returns false when it is over
  const LIVE = {
    pellet(W, p) {
      if (p.f) {
        if (p.f.hp <= 0) return false;
        p.x = p.f.x + p.ox;
        p.y = p.f.y + p.oy;
      }
      return W.t - p.t < 20;
    },
    // on its way back to whoever fired it
    home(W, p, dt) {
      const g = W.g,
        goal = p.out ? P2(p.out) : W.me,
        a = to(p, goal),
        d = near(p, goal),
        m = Math.min(d, p.v * dt),
        x = p.x + Math.cos(a) * m,
        y = p.y + Math.sin(a) * m;
      if (!g.homeWalls && G.meetWall(W.walls, p.x, p.y, Math.cos(a), Math.sin(a), m)) return false;
      for (const f of live(W))
        if (!p.had.has(f) && off(f, p.x, p.y, x, y) < BODY + 0.1) {
          p.had.add(f);
          const q = (W.back.get(f) || [0, a])[0];
          W.back.set(f, [q + p.d, a]);
        }
      p.x = x;
      p.y = y;
      p.a = a;
      if (d - m > 0.3) return true;
      if (g.homeAgain && !p.out && !p.again) {
        // out once more, to where it came from
        p.again = 1;
        p.out = p.from;
        p.had = new Set();
        return true;
      }
      return false;
    },
    // a ball over everybody's head that opens where you pointed
    ball(W, b, dt) {
      const d = Math.hypot(b.to[0] - b.x, b.to[1] - b.y),
        m = Math.min(d, b.v * dt),
        a = Math.atan2(b.to[1] - b.y, b.to[0] - b.x),
        w = d > 1e-6 && G.meetWall(W.walls, b.x, b.y, Math.cos(a), Math.sin(a), m + 0.12);
      if (w) {
        b.x += Math.cos(a) * Math.max(0, w.t - 0.12);
        b.y += Math.sin(a) * Math.max(0, w.t - 0.12);
        if (b.bounce) {
          // the Empire's ball goes on after the wall
          b.bounce--;
          b.k *= b.keep;
          const l = d - w.t,
            q = w.n[0] ? PI - a : -a;
          b.to = [b.x + Math.cos(q) * l, b.y + Math.sin(q) * l];
          b.from = [b.x, b.y];
          W.fx.push({ kind: 'pop', t: W.t, x: b.x, y: b.y });
          return true;
        }
      } else {
        b.x += Math.cos(a) * m;
        b.y += Math.sin(a) * m;
        if (d - m > 0.05) return true;
      }
      const g = b.g;
      if (g.sleep) {
        const all = W.things.filter((t) => t.kind === 'sleeper');
        if (all.length > 2) all[0].gone = 1;
        W.things.push({ kind: 'sleeper', x: b.x, y: b.y, t: W.t, g, k: b.k });
        return false;
      }
      open(W, g, b.x, b.y, b.k);
      if (b.skips > 0) {
        const s = g.skips[2];
        W.things.push({
          ...b,
          skips: b.skips - 1,
          k: b.k * s,
          to: [b.x + Math.cos(b.a) * g.skips[1], b.y + Math.sin(b.a) * g.skips[1]],
          from: [b.x, b.y],
        });
      }
      return false;
    },
    sleeper(W, s) {
      const age = W.t - s.t,
        [wait, r, k] = s.g.sleep;
      if (s.gone || age > wait) return false;
      if (s.lit) {
        if (W.t - s.lit < 0.28) return true;
        open(W, s.g, s.x, s.y, s.k * k);
        return false;
      }
      if (age > 0.25 && live(W).some((f) => near(f, s) < r + BODY)) s.lit = W.t;
      return true;
    },
    // pellets that hang in the air until you let go
    hung(W, h, dt) {
      const o = W.g.hangOrbit;
      if (o) {
        h.turn += dt * 7;
        h.x = W.me.x + Math.cos(h.turn) * o[0];
        h.y = W.me.y + Math.sin(h.turn) * o[0];
        for (const f of live(W))
          if (near(f, h) < BODY + 0.18 && W.t - (f.ringT || -1) > 0.22) {
            f.ringT = W.t;
            W.harm(f, o[1] * Math.min(8, W.things.filter((q) => q.kind === 'hung').length) * 0.5, to(W.me, f), true);
          }
      }
      return W.t - h.t < 6;
    },
    dart(W, d, dt) {
      const g = d.g,
        m = d.v * dt;
      if (d.steer) {
        // after your pointer while it flies, until it has passed it
        const p = d.at && d.at.hp > 0 ? d.at : P2(W.point);
        if (!d.past) {
          const q = turn(to(d, p) - d.a),
            s = (d.steer * PI * dt) / 180;
          d.a += Math.max(-s, Math.min(s, q));
          if (near(d, p) < 0.6) d.past = 1;
        }
      }
      const cx = Math.cos(d.a),
        cy = Math.sin(d.a),
        w = G.meetWall(W.walls, d.x, d.y, cx, cy, m),
        l = w ? w.t : m;
      let hit = null,
        ht = 9;
      for (const f of live(W)) {
        if (d.had.has(f)) continue;
        const t = (f.x - d.x) * cx + (f.y - d.y) * cy;
        if (off(f, d.x, d.y, d.x + cx * l, d.y + cy * l) < BODY && t < ht) {
          hit = f;
          ht = t;
        }
      }
      if (hit) {
        const q = (W.back.get(hit) || [0, d.a])[0];
        W.back.set(hit, [q + d.d * R.fall(g, d.gone + Math.max(0, ht)), d.a, 1]);
        d.had.add(hit);
        if (!g.pierce) return false;
        d.d *= g.pierce;
      }
      d.x += cx * l;
      d.y += cy * l;
      d.gone += l;
      if (w) {
        if (d.bounce > 0) {
          d.bounce--;
          d.d *= g.bounceKeep;
          d.a = w.n[0] ? PI - d.a : -d.a;
          return true;
        }
        W.fx.push({ kind: 'tick', t: W.t, x: d.x, y: d.y });
        return false;
      }
      return d.gone < d.far;
    },
    // a wire between two points: whoever crosses it pays once
    wire(W, w) {
      if (W.t > w.until) return false;
      if (W.t - w.t < 0.35) return true; // it has to pull tight first, so it is never a second hit of the same shot
      for (const f of live(W)) {
        if ((f.v || 0) < 0.6 && Math.hypot(f.px, f.py) < 0.05) continue; // standing next to it does nothing, crossing it does
        if ((w.had.get(f) || -9) > W.t - 1.2) continue;
        if (off(f, ...w.a, ...w.b) > BODY) continue;
        w.had.set(f, W.t);
        w.hit = W.t;
        f.trip = w.slow;
        f.tripT = W.t + 0.9;
        if (w.mark) {
          f.mark = W.t + w.mark[1];
          f.markBy = w.mark[0];
        }
        W.harm(f, w.d, f.dir + PI);
      }
      return true;
    },
    barrel(W, b, dt) {
      const g = W.g;
      if (!g.plant || b.left <= 0 || b.gone) return false;
      if (g.plantTurn) {
        const d = turn(Math.atan2(W.point[1] - b.y, W.point[0] - b.x) - b.a),
          m = 6 * dt;
        b.a += Math.abs(d) < m ? d : Math.sign(d) * m;
      }
      if (g.plantTrip && W.t - b.last > g.plantTrip) {
        const o = W.trace({ ...g, carry: 0, pierce: 0, reach: 14 }, { x: b.x, y: b.y, a: b.a, dmg: 1, np: 1 }, true);
        if (o.hits.length) shell(W, g, b);
      }
      return true;
    },
    clip(W, c, dt) {
      const m = 24 * dt,
        g = W.g;
      if (c.back) {
        const a = to(c, W.me),
          x = c.x + Math.cos(a) * m,
          y = c.y + Math.sin(a) * m;
        for (const f of live(W))
          if (!c.had.has(f) && off(f, c.x, c.y, x, y) < BODY + 0.15) {
            c.had.add(f);
            W.harm(f, c.d, a);
          }
        c.x = x;
        c.y = y;
        return near(c, W.me) > 0.6;
      }
      const w = G.meetWall(W.walls, c.x, c.y, Math.cos(c.a), Math.sin(c.a), m),
        l = w ? w.t : m,
        x = c.x + Math.cos(c.a) * l,
        y = c.y + Math.sin(c.a) * l;
      if (!g.clipTrap)
        for (const f of live(W))
          if (!c.had.has(f) && off(f, c.x, c.y, x, y) < BODY + 0.15) {
            c.had.add(f);
            W.harm(f, c.d, c.a);
          }
      c.x = x;
      c.y = y;
      c.gone += l;
      if (!w && c.gone < c.far) return true;
      if (g.clipTrap) {
        W.things.push({ kind: 'trap', x: c.x, y: c.y, t: W.t, d: c.d });
        return false;
      }
      if (g.clipBack) {
        c.back = 1;
        c.had = new Set();
        return true;
      }
      W.fx.push({ kind: 'tick', t: W.t, x: c.x, y: c.y });
      return false;
    },
    trap(W, p) {
      const c = W.g.clipTrap;
      if (!c || W.t - p.t > c[1]) return false;
      const f = live(W).find((o) => near(o, p) < BODY + 0.35);
      if (!f) return true;
      f.held = W.t + c[0];
      say(W, 'SNAP!', p.x, p.y, 44);
      W.harm(f, p.d, f.dir + PI);
      return false;
    },
    // under the ground: walls don't stop it, and everybody sees the ground move
    mole(W, m, dt) {
      const g = m.g;
      if (g.burrowHears) {
        // it turns to whoever runs near it
        let best = null,
          q = 7;
        for (const f of live(W))
          if (f.v > 1.5 && near(f, m) < q) {
            q = near(f, m);
            best = f;
          }
        if (best) m.to = [best.x, best.y];
      }
      const a = Math.atan2(m.to[1] - m.y, m.to[0] - m.x),
        d = Math.hypot(m.to[0] - m.x, m.to[1] - m.y),
        l = Math.min(d, m.v * dt);
      m.x += Math.cos(a) * l;
      m.y += Math.sin(a) * l;
      m.gone += l;
      const p = m.path[m.path.length - 1];
      if (Math.hypot(p[0] - m.x, p[1] - m.y) > 0.4) m.path.push([m.x, m.y]);
      const arrived = g.burrowHears ? d - l < 0.25 : d - l < 0.05;
      if (!arrived && m.gone < 60) return true;
      if (g.furrow) W.things.push({ kind: 'furrow', path: m.path, t: W.t });
      else W.things.push({ kind: 'scar', path: m.path, t: W.t });
      boom(W, g, m.x, m.y, { r: g.burrow[1], d: g.dmg * m.k, any: 1, touch: 1, soft: 1 });
      say(W, 'BUMF!', m.x, m.y, 46);
      if (g.burrowTwice && !m.two)
        W.things.push({
          ...m,
          two: 1,
          k: m.k * g.burrowTwice,
          to: [m.x + Math.cos(m.a) * 3.2, m.y + Math.sin(m.a) * 3.2],
          gone: 0,
          path: [[m.x, m.y]],
        });
      return false;
    },
    scar: (W, s) => W.t - s.t < 1.2,
    furrow(W, s) {
      const f0 = W.g.furrow;
      if (!f0 || W.t - s.t > f0[1]) return false;
      for (const f of live(W))
        for (let i = 0; i + 1 < s.path.length; i++)
          if (off(f, ...s.path[i], ...s.path[i + 1]) < BODY + 0.25) {
            f.trip = f0[0];
            f.tripT = W.t + 0.15;
            break;
          }
      return true;
    },
    // the first round goes where you point, all the others follow its trail
    snake(W, s, dt) {
      const g = s.g;
      let seg = s.seg.filter((q) => q.on);
      if (!seg.length) return W.trick.snake === s && W.t - s.last < 0.3;
      if (s.coil) {
        // curled up where you let go
        const k = W.t - s.coil;
        if (k > g.snakeCoil) return false;
        seg.forEach((q, i) => {
          const a = k * 8 + (i * 2 * PI) / Math.max(8, seg.length),
            r = 0.9 + (i % 3) * 0.22;
          q.x += (s.cx + Math.cos(a) * r - q.x) * Math.min(1, dt * 10);
          q.y += (s.cy + Math.sin(a) * r - q.y) * Math.min(1, dt * 10);
          for (const f of live(W))
            if (near(f, q) < BODY + 0.1 && W.t - (f.coilT || -1) > 0.12) {
              f.coilT = W.t;
              W.harm(f, g.dmg * 0.9, a + PI / 2, true);
            }
        });
        return true;
      }
      // the head is the round that has come furthest
      const L0 = s.L;
      s.L += s.v * dt;
      const head = seg.reduce((a, b) => (b.born < a.born ? b : a));
      if (head !== s.head) {
        // the old head is gone: this one leads from where it is
        const at = L0 - head.born;
        s.head = head;
        s.cut = head.born;
        while (s.path.length > 1 && s.path[s.path.length - 1][2] > at + 1e-6) s.path.pop();
        const p = along(s, at);
        s.path.push([p[0], p[1], at]);
        s.a = p[2];
      }
      if (s.steer && !s.free) {
        const p = s.path[s.path.length - 1],
          d = Math.hypot(W.point[0] - p[0], W.point[1] - p[1]);
        if (d > 0.5) {
          const q = turn(Math.atan2(W.point[1] - p[1], W.point[0] - p[0]) - s.a),
            m = (s.steer * PI * dt) / 180;
          s.a += Math.max(-m, Math.min(m, q));
        }
      }
      const p = s.path[s.path.length - 1],
        m = s.v * dt,
        w = G.meetWall(W.walls, p[0], p[1], Math.cos(s.a), Math.sin(s.a), m + 0.05);
      if (w) {
        if (g.bounce && !head.b) {
          // the Empire's snake turns away from the wall
          head.b = 1;
          s.a = w.n[0] ? PI - s.a : -s.a;
        } else {
          head.on = 0;
          W.fx.push({ kind: 'tick', t: W.t, x: p[0], y: p[1] });
          return true;
        }
      }
      s.path.push([p[0] + Math.cos(s.a) * m, p[1] + Math.sin(s.a) * m, s.L - s.cut]);
      for (const q of seg) {
        const at = s.L - q.born,
          x0 = q.x,
          y0 = q.y;
        if (at < 0) continue;
        const o = along(s, at);
        q.x = o[0];
        q.y = o[1];
        q.a = o[2];
        if (at > 34) q.on = 0;
        for (const f of live(W))
          if ((q.f !== f || W.t - q.ft > 0.4) && off(f, x0 ?? q.x, y0 ?? q.y, q.x, q.y) < BODY + 0.06) {
            q.f = f;
            q.ft = W.t;
            W.harm(f, g.dmg * R.fall(g, at) * (q.k || 1), q.a, true);
            side(W, { ...g, slow: 0, push: 0 }, f, q.a);
            W.sum.hits++;
            W.gun.good++;
            if (g.snakeHeads) spawn(W, g, f, g.dmg * g.snakeHeads, q);
            if (g.snakeGrow && (q.n || 0) < g.snakeGrow) {
              // back to the end of the tail
              q.n = (q.n || 0) + 1;
              q.born = Math.max(...s.seg.filter((z) => z.on).map((z) => z.born)) + 1.2;
              q.x = undefined;
            } else if (g.pierce) q.k = (q.k || 1) * g.pierce;
            else q.on = 0;
            break;
          }
      }
      return true;
    },
    // rounds circle around a magnet, and then it lets go
    magnet(W, m, dt) {
      const [life, per, , r] = m.g.swarm;
      if (m.to) {
        // it is still on its way to the spot
        const l = Math.hypot(m.to[0] - m.x, m.to[1] - m.y),
          k = Math.min(l, 24 * dt);
        if (l > 0.05) {
          m.x += ((m.to[0] - m.x) / l) * k;
          m.y += ((m.to[1] - m.y) / l) * k;
          m.t = W.t;
          return true;
        }
        m.to = null;
        say(W, 'POP!', m.x, m.y, 40);
      }
      if (m.f) {
        if (m.f.hp > 0 || m.f.dead) {
          m.x = m.f.x;
          m.y = m.f.y;
        }
      } else if (W.g.swarmWalk) {
        const a = Math.atan2(W.point[1] - m.y, W.point[0] - m.x),
          d = Math.min(Math.hypot(W.point[0] - m.x, W.point[1] - m.y), W.g.swarmWalk * dt);
        if (!G.meetWall(W.walls, m.x, m.y, Math.cos(a), Math.sin(a), d + 0.3)) {
          m.x += Math.cos(a) * d;
          m.y += Math.sin(a) * d;
        }
      }
      if (W.g.swarmSaw) {
        if (W.t - m.tick > 0.25) {
          m.tick = W.t;
          m.n *= 0.93;
          if (W.t - m.fed > 1.4) m.n -= 2;
          for (const f of live(W))
            if (near(f, m) < r * 0.62 + BODY && sees(W, m, f)) W.harm(f, Math.min(24, m.n * per * W.g.swarmSaw), W.t * 9, true);
        }
        return m.n > 0.5;
      }
      if (W.t - m.t < life) return true;
      const n = Math.round(m.n),
        [d, more] = m.g.swarmBlast;
      boom(W, m.g, m.x, m.y, { r, d: d + more * n, cap: 95, touch: 1, ring: Math.max(6, n), fling: 1.6 });
      say(W, n > 12 ? 'FWROOOSH!' : 'FWUMP!', m.x, m.y, 50 + Math.min(16, n));
      // and everything it caught flies out again, in all directions
      for (let i = 0; i < n; i++) {
        const a = (i * 2 * PI) / n + m.t;
        W.things.push({
          kind: 'dart',
          x: m.x,
          y: m.y,
          a,
          v: 26,
          d: per,
          g: { ...m.g, pierce: 0, full: 99, end: 100 },
          gone: 0,
          far: 8,
          had: new Set(),
          small: 1,
          t: W.t,
        });
      }
      return false;
    },
    // the magazine you dropped, with what you left in it
    leftover(W, m, dt) {
      const g = W.g,
        o = g.leftover,
        age = W.t - m.t;
      if (!o) return false;
      if (m.v > 0) {
        // it still flies
        const l = Math.min(m.v, 11 * dt),
          w = G.meetWall(W.walls, m.x, m.y, Math.cos(m.a), Math.sin(m.a), l + 0.2);
        if (w) m.v = 0;
        else {
          m.x += Math.cos(m.a) * l;
          m.y += Math.sin(m.a) * l;
          m.v -= l;
        }
        return true;
      }
      if (age > 14 || m.gone) return false;
      if (g.leftTurret) {
        if (m.n <= 0) return false;
        if (W.t - (m.last || m.t + 0.3) < 0.16) return true;
        const f = live(W)
          .filter((q) => near(q, m) < 13 && sees(W, m, q))
          .sort((a, b) => near(a, m) - near(b, m))[0];
        if (!f) return true;
        m.last = W.t;
        m.n--;
        m.a = to(m, f);
        fire(W, { ...g, fan: 3, dmg: g.leftTurret, lines: [[0, 0]] }, { x: m.x, y: m.y, a: m.a, k: 1 });
        return true;
      }
      const close = live(W).some((f) => near(f, m) < 1.4 + BODY && sees(W, m, f));
      if ((!close || age < 0.5) && !(m.lit && W.t > m.lit)) return true;
      burstLeft(W, g, m);
      return false;
    },
    // a shadow in ink that does what you did, a moment later
    ghost(W, h) {
      if (W.t < h.at) return true;
      if (h.done) return W.t - h.at < 0.18;
      h.done = 1;
      const g = W.g,
        a = g.echoAim ? Math.atan2(W.point[1] - h.y, W.point[0] - h.x) : h.a;
      h.a = a;
      fire(W, g, { x: h.x, y: h.y, a, k: h.k, ghost: 1 });
      return true;
    },
    coin(W, c) {
      const age = W.t - c.t;
      if (age > 2.2 || c.n <= 0) {
        if (c.n > 0) W.fx.push({ kind: 'tick', t: W.t, x: c.x, y: c.y });
        return false;
      }
      return true;
    },
    // a pistol thrown at somebody's head
    tossed(W, p, dt) {
      const g = W.g,
        m = 17 * dt;
      const w = G.meetWall(W.walls, p.x, p.y, Math.cos(p.a), Math.sin(p.a), m),
        l = w ? w.t : m,
        x = p.x + Math.cos(p.a) * l,
        y = p.y + Math.sin(p.a) * l,
        f = live(W).find((q) => !(p.had && p.had.has(q)) && off(q, p.x, p.y, x, y) < BODY + 0.15);
      p.x = x;
      p.y = y;
      p.gone += l;
      if (f) {
        W.harm(f, g.toss[0] * (p.had && p.had.size ? 0.6 : 1), p.a); // the next heads get a softer knock
        W.hold(f, g.toss[1]);
        say(W, 'BONK!', f.x, f.y, 44);
        W.trick.bonk = (W.trick.bonk || 0) + 1;
        caught(W, g);
        (p.had = p.had || new Set()).add(f);
        const next =
          p.jumps > 0 &&
          live(W)
            .filter((q) => !p.had.has(q) && near(q, p) < 7 && sees(W, f, q))
            .sort((a, b) => near(a, p) - near(b, p))[0];
        if (next) {
          // from head to head
          p.jumps--;
          p.a = to(p, next);
          p.gone = 0;
          return true;
        }
      }
      if (f || w || p.gone > p.far) {
        if (g.tossSpin)
          W.things.push({ kind: 'spinner', x: p.x - Math.cos(p.a) * 0.6, y: p.y - Math.sin(p.a) * 0.6, a: p.a, n: g.tossSpin, last: W.t, t: W.t, g });
        else W.things.push({ kind: 'junk', x: p.x, y: p.y, a: p.a, t: W.t });
        return false;
      }
      return true;
    },
    junk: (W, j) => W.t - j.t < 2.5, // what is left of it
    spinner(W, s, dt) {
      s.a += dt * 9;
      if (s.n <= 0) return W.t - s.last < 0.8;
      if (W.t - s.last < 0.14) return true;
      s.last = W.t;
      s.n--;
      // it spins, and it goes off when somebody is in front of it or not at all
      const f = live(W)
        .filter((q) => near(q, s) < 9 && sees(W, s, q))
        .sort((a, b) => near(a, s) - near(b, s))[0];
      fire(W, { ...s.g, fan: 14, lines: [[0, 0]] }, { x: s.x, y: s.y, a: f ? to(s, f) : s.a, k: 0.5 });
      return true;
    },
    // a round out of an enemy's gun
    theirs(W, b, dt) {
      const m = b.v * dt,
        cx = Math.cos(b.a),
        cy = Math.sin(b.a),
        w = G.meetWall(W.walls, b.x, b.y, cx, cy, m),
        l = w ? w.t : m,
        x = b.x + cx * l,
        y = b.y + cy * l;
      // a trick may catch it, stop it or send it back
      if (T.block(W, b, x, y)) return false;
      if (b.mine) {
        const f = live(W).find((z) => z !== b.from && off(z, b.x, b.y, x, y) < BODY);
        if (f) {
          W.harm(f, b.k || b.d * 2, b.a);
          return false;
        }
      } else if (!W.me.dead && off(W.me, b.x, b.y, x, y) < BODY) {
        W.ouch(b.d, b.from, b.a);
        return false;
      }
      b.x = x;
      b.y = y;
      b.gone += l;
      if (w) W.fx.push({ kind: 'tick', t: W.t, x, y });
      return !w && b.gone < 30;
    },
    brass(W, b) {
      const o = W.g.brass;
      if (!o || W.t - b.t > b.life) return false;
      const f = live(W).find((q) => near(q, b) < BODY + 0.12);
      if (!f) return true;
      W.harm(f, b.d, f.dir + PI);
      f.trip = 0.2;
      f.tripT = Math.max(f.tripT || 0, W.t + 0.3);
      return false;
    },
  };
  // the thrown pistol hit somebody: the same gun is back in his hand, full
  function caught(W, g) {
    const u = W.gun,
      q = W.trick;
    if (!q.throw) return;
    q.throw = 0;
    u.left = g.mag;
    u.back = 0;
    u.load = 0;
    u.wait = 0.12;
    u.noTap = 0;
    u.fresh = true;
    T.loaded(W, g);
  }
  // where on its trail a round is: [x, y, direction]
  function along(s, at) {
    const p = s.path;
    let lo = 0,
      hi = p.length - 1;
    if (at >= p[hi][2] || hi === 0) return [p[hi][0], p[hi][1], s.a];
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (p[m][2] <= at) lo = m;
      else hi = m;
    }
    const a = p[lo],
      b = p[hi],
      k = (at - a[2]) / (b[2] - a[2] || 1);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0])];
  }
  // a round that jumps off somebody to the next one it can see
  function spawn(W, g, f, d, q) {
    const o = live(W)
      .filter((z) => z !== f && near(z, f) < 9 && sees(W, f, z))
      .sort((a, b) => near(a, f) - near(b, f))[0];
    if (!o) return;
    W.things.push({
      kind: 'dart',
      x: f.x,
      y: f.y,
      a: q.a,
      v: 20,
      d,
      g: { ...g, pierce: 0 },
      gone: 0,
      far: 14,
      had: new Set([f]),
      steer: 900,
      at: o,
      small: 1,
      t: W.t,
    });
  }
  const open = (W, g, x, y, k) =>
    boom(W, g, x, y, { r: g.splashR, d: (g.dmg + g.splash) * k, cap: g.cap, ring: 14, touch: 1, n: k, pull: g.implode || 0 });
  function burstLeft(W, g, m) {
    const o = g.leftover;
    boom(W, g, m.x, m.y, { r: o[2] * (m.k || 1), d: Math.min(95, (o[0] + o[1] * m.n) * (m.k || 1)), cap: 95, touch: 1, ring: Math.min(20, 6 + m.n) });
    say(W, m.n > 9 ? 'KA-POW!' : 'PAF!', m.x, m.y, m.n > 9 ? 60 : 42);
    if (g.brassMine)
      for (let i = 0; i < 12; i++) {
        const a = W.luck() * 2 * PI,
          r = 0.8 + W.luck() * 2.4;
        cast(W, g, m.x + Math.cos(a) * r, m.y + Math.sin(a) * r);
      }
    if (g.leftChain)
      for (const q of W.things)
        if (q.kind === 'leftover' && q !== m && !q.gone && !q.lit && near(q, m) < g.leftChain) {
          q.lit = W.t + 0.22;
          q.k = (m.k || 1) * 1.15;
        }
  }
  function cast(W, g, x, y) {
    const all = W.things.filter((t) => t.kind === 'brass');
    if (all.length > 40) all[0].t = -99;
    W.things.push({ kind: 'brass', x, y, t: W.t, d: g.brass[0], life: g.brass[1], a: W.luck() * 6 });
  }
  // a planted barrel fires
  function shell(W, g, b) {
    b.last = W.t;
    b.left--;
    fire(W, g, { x: b.x, y: b.y, a: b.a, k: g.plant[0], same: 1 });
  }
  function put(W, g) {
    const all = W.things.filter((t) => t.kind === 'barrel' && !t.gone);
    if (all.length >= g.plant[2]) all[0].gone = 1;
    const s = all.length % 2 ? 1 : -1,
      a = W.me.aim;
    W.things.push({
      kind: 'barrel',
      x: W.me.x - Math.sin(a) * 0.75 * s,
      y: W.me.y + Math.cos(a) * 0.75 * s,
      a: Math.atan2(W.point[1] - W.me.y - Math.cos(a) * 0.75 * s, W.point[0] - W.me.x + Math.sin(a) * 0.75 * s),
      left: g.plant[1],
      last: W.t,
      t: W.t,
    });
  }
  // everything that hangs flies on to where you point
  function release(W, g) {
    const all = W.things.filter((t) => t.kind === 'hung'),
      q = W.trick;
    q.shells = 0;
    if (!all.length) return;
    let x = 0,
      y = 0;
    for (const h of all) {
      x += h.x / all.length;
      y += h.y / all.length;
    }
    if (W.auto) {
      // he aims a little ahead of somebody who runs
      const f = live(W).sort((a, b) => near(a, P2(W.point)) - near(b, P2(W.point)))[0];
      if (f) {
        const s = Math.min(0.5, Math.hypot(f.x - x, f.y - y) / (g.hangSteer ? 17 : g.hang[2]));
        W.point = [f.x + Math.cos(f.dir) * (f.v || 0) * s, f.y + Math.sin(f.dir) * (f.v || 0) * s];
      }
    }
    const o = g.hangOrbit,
      gold = q.golden ? 1 + g.goldAll : 1;
    q.golden = 0;
    for (const h of all) {
      h.kind = 'gone';
      const k = o ? 0.18 : 0.55, // the cloud keeps its shape and closes a little
        tx = W.point[0] + (h.x - x) * k,
        ty = W.point[1] + (h.y - y) * k;
      W.things.push({
        kind: 'dart',
        x: h.x,
        y: h.y,
        a: Math.atan2(ty - h.y, tx - h.x),
        v: g.hangSteer ? 17 : g.hang[2],
        d: h.d * gold,
        g,
        gone: h.gone,
        far: h.gone + 18,
        had: new Set(),
        steer: g.hangSteer,
        bounce: g.bounce,
        t: W.t,
      });
    }
    W.fx.push({ kind: 'let', t: W.t, x, y });
    say(W, 'WHOOSH!', x, y, 50);
  }
  function sparks(W, g) {
    // the pins go off together
    const mult = g.fuse;
    let any = 0;
    const foes = live(W).filter((f) => f.pins && f.pins.length);
    if (g.fuseJump && foes.length > 1) {
      // the last man you hit gets everybody's pins on top of his own
      const last = foes.reduce((a, b) => (b.pinT > a.pinT ? b : a));
      for (const f of foes)
        if (f !== last) {
          W.fx.push({ kind: 'line', t: W.t, a: [f.x, f.y], b: [last.x, last.y] });
          last.pins.push(...f.pins); // a copy: the others keep theirs
        }
    }
    for (const f of foes) {
      if (!f.pins.length) continue;
      let d = f.pins.reduce((a, b) => a + b, 0) * mult,
        at = f;
      f.pins = [];
      any = 1;
      for (let j = 0; j < 3 && d > 1; j++) {
        const over = d - at.hp;
        W.fx.push({ kind: 'burst', t: W.t, x: at.x, y: at.y, r: 0.9 });
        W.harm(at, d, W.me.aim, true);
        side(W, { ...g, slow: 0, push: 0 }, at, W.me.aim);
        if (!g.fusePass || over <= 1) break;
        const n = live(W)
          .filter((q) => q !== at && near(q, at) < g.fusePass)
          .sort((a, b) => near(a, at) - near(b, at))[0];
        if (!n) break;
        W.fx.push({ kind: 'line', t: W.t, a: [at.x, at.y], b: [n.x, n.y] });
        at = n;
        d = over;
      }
    }
    for (const s of W.things)
      if (s.kind === 'stuck') {
        s.kind = 'gone';
        any = 1;
        boom(W, g, s.x, s.y, { r: g.fuseWall, d: s.d * mult });
      }
    if (any) say(W, 'PING-BOOM!', W.point[0], W.point[1], 60);
    return any;
  }

  // ---- the hooks
  const T = {
    HOLD,
    OWN,
    LIVE,
    MORE: [], // the hooks of the later card sets, see T.add
    use: (range) => (G = range),
    start(W) {
      const g = W.g,
        u = W.gun;
      W.back = new Map();
      for (const f of W.foes || []) f.pins = null;
      if (g.gold) u.gold = Math.floor(W.luck() * (g.mag / g.eat));

      if (g.loads) W.trick.wheel = shuffle(W, g);
    },
    // does this gun want the trigger held right now? Only for the soldier who shoots by himself
    // calling names: the trigger is down and nothing leaves the barrel yet. After letting go the volley always finishes
    waits: (W) => !!W.g.call && !W.trick.rest,
    must: (W) => !!W.g.call && !!W.trick.rest,
    hold(W) {
      const near1 = W.last && W.last.hp > 0 ? near(W.last, W.me) : 9;
      return (W.g.modes || []).some((m) => m.id === 'pistol-all-at-once') ? near1 < 4.5 : near1 > 7;
    },
    speed: (W) => (W.me.fast > W.t ? 1 + W.me.fastBy : 1),
    load(W, g) {
      const q = W.trick;
      if (!q.wheel || !q.wheel.length) q.wheel = shuffle(W, g);
      let i = q.wheel[0];
      if (g.wheelPick && q.wheel.length > 1 && W.auto) {
        // he turns the wheel once if the next chamber suits the moment better
        const a = W.worth(g.loads[q.wheel[0]], W.me.aim),
          b = W.worth(g.loads[q.wheel[1]], W.me.aim);
        if (b > a * 1.05) {
          q.wheel.push(q.wheel.shift());
          i = q.wheel[0];
          W.fx.push({ kind: 'click', t: W.t, x: W.me.x, y: W.me.y });
        }
      }
      q.now = i;
      q.wheel.shift();
      return { ...g.loads[i], mag: g.mag };
    },
    pellet(W, g, p) {
      if (g.fakePing && W.trick.bluff === 1) p.dmg *= 1 + g.fakePing;
      if (g.hang) {
        const d = Math.hypot(W.point[0] - W.me.x, W.point[1] - W.me.y);
        p.max = g.hangWire ? d + 0.4 : g.hangOrbit ? 1.6 : Math.max(1.4, d * g.hang[0]) * (0.86 + 0.28 * W.luck());
      }
      if (g.bendTo && W.trick.tag && W.trick.tag.hp > 0) {
        const f = W.trick.tag,
          d = turn(to(p, f) - p.a);
        if (Math.abs(d) < (g.bendTo * PI) / 180) p.a += d;
      }
    },
    // guns that do not fire a straight line at all
    shoot(W, g) {
      const me = W.me,
        u = W.gun,
        q = W.trick;
      if (g.plant && !W.things.some((t) => t.kind === 'barrel')) put(W, g);
      if (g.lob) {
        let d = Math.max(g.lob[1], Math.min(g.reach, Math.hypot(W.point[0] - me.x, W.point[1] - me.y)));
        g.lines.forEach((l) => {
          const a = me.aim + (Math.abs(l[0]) < 45 ? l[0] * g.gap : l[0]) * R.RAD;
          for (let i = 0; i < g.pellets; i++) {
            const b = a + (g.pellets > 1 ? (i - (g.pellets - 1) / 2) * 0.16 : 0);
            W.things.push({
              kind: 'ball',
              x: me.x + Math.cos(b) * 0.7,
              y: me.y + Math.sin(b) * 0.7,
              a: b,
              from: [me.x, me.y],
              to: [me.x + Math.cos(b) * d, me.y + Math.sin(b) * d],
              v: g.lob[0],
              g,
              k: strong(W, g),
              skips: g.skips ? g.skips[0] : 0,
              bounce: g.bounce,
              keep: g.bounceKeep,
              t: W.t,
            });
          }
        });
        flash(W, g);
        T.after(W, g, [], new Map());
        return true;
      }
      if (g.burrow) {
        const d = Math.min(g.reach, Math.hypot(W.point[0] - me.x, W.point[1] - me.y)),
          x = me.x + Math.cos(me.aim) * 1.1,
          y = me.y + Math.sin(me.aim) * 1.1;
        W.things.push({
          kind: 'mole',
          x,
          y,
          a: me.aim,
          to: [me.x + Math.cos(me.aim) * Math.max(1.4, d), me.y + Math.sin(me.aim) * Math.max(1.4, d)],
          v: g.burrow[0],
          g,
          k: strong(W, g),
          gone: 0,
          path: [[x, y]],
          t: W.t,
        });
        flash(W, g);
        T.after(W, g, [], new Map());
        return true;
      }
      if (g.snake) {
        let s = q.snake;
        if (!s || s.free || s.coil || !W.things.includes(s)) {
          s = q.snake = {
            kind: 'snake',
            g,
            v: g.snake[0],
            steer: g.snake[1],
            path: [[me.x + Math.cos(me.aim) * 0.9, me.y + Math.sin(me.aim) * 0.9, 0]],
            a: me.aim,
            L: 0,
            cut: 0,
            seg: [],
            t: W.t,
          };
          W.things.push(s);
        }
        s.last = W.t;
        const e = { on: 1, born: s.L - (s.head ? 0 : 0), n: 0 };
        s.seg.push(e);
        if (s.seg.length === 1) s.head = e;
        flash(W, g);
        T.after(W, g, [], new Map());
        return true;
      }
      if (g.swarm && u.fill === 0 && !W.things.some((t) => t.kind === 'magnet')) {
        // the first round of a magazine is the magnet grenade
        const d = Math.min(16, Math.hypot(W.point[0] - me.x, W.point[1] - me.y)),
          a = me.aim,
          w = G.meetWall(W.walls, me.x, me.y, Math.cos(a), Math.sin(a), d),
          l = Math.max(0.8, w ? w.t - 0.3 : d),
          to2 = [me.x + Math.cos(a) * l, me.y + Math.sin(a) * l],
          f =
            g.swarmMan &&
            live(W)
              .filter((z) => near(z, P2(to2)) < 1.6)
              .sort((x, y) => near(x, P2(to2)) - near(y, P2(to2)))[0];
        W.things.push({
          kind: 'magnet',
          x: me.x + Math.cos(a) * 0.8,
          y: me.y + Math.sin(a) * 0.8,
          to: f ? null : to2,
          g,
          n: 0,
          t: W.t,
          tick: W.t,
          fed: W.t,
          f: f || null,
        });
        flash(W, g);
        T.after(W, g, [], new Map());
        return true;
      }
      if (g.coin) {
        const c = W.things.filter((t) => t.kind === 'coin'),
          want = g.coinTwo ? 2 : 1;
        if (!c.length && !(q.coinT > W.t)) {
          // the other hand flicks it up; that costs a moment and no round
          const at = q.spot || W.point,
            d = Math.min(6.5, Math.hypot(at[0] - me.x, at[1] - me.y)),
            a = Math.atan2(at[1] - me.y, at[0] - me.x),
            heads = W.luck() < 0.5;
          for (let i = 0; i < want; i++) {
            const b = a + i * 0.28, // the second one a little to the side
              w = G.meetWall(W.walls, me.x, me.y, Math.cos(b), Math.sin(b), d),
              l = w ? Math.max(0.6, w.t - 0.35) : d;
            W.things.push({ kind: 'coin', x: me.x + Math.cos(b) * l, y: me.y + Math.sin(b) * l, t: W.t, n: g.coin[2], heads });
          }
          W.fx.push({ kind: 'click', t: W.t, x: me.x, y: me.y });
          u.left += g.eat; // the clock takes a round, this gives it back
          u.shots--;
          u.fill--;
          W.sum.shots--;
          q.flick = want;
          return true;
        }
        if (c.length && W.auto !== false ? q.aimCoin : c.some((k) => Math.abs(turn(to(me, k) - me.aim)) < 0.13)) {
          const k = c.sort((a, b) => Math.abs(turn(to(me, a) - me.aim)) - Math.abs(turn(to(me, b) - me.aim)))[0];
          if (k && offCoin(W, g, k, c)) {
            T.after(W, g, [], new Map());
            return true;
          }
        }
      }
      if (g.call) return T.name(W, g);
      return false;
    },
    // hold: he names them one after the other. Let go: everybody gets his round
    name(W, g) {
      const q = W.trick,
        me = W.me;
      if (q.rest) {
        // the volley
        const f = q.list.shift();
        if (f && f.foe.hp > 0) {
          const ok = sees(W, me, f.foe),
            a = to(me, f.foe);
          if (ok || (g.callCorner && W.t - f.t < g.callCorner)) {
            const d = g.dmg * R.fall(g, near(me, f.foe)) * (1 + (g.callLast || 0) * f.no) * strong(W, g);
            const mid = ok ? null : bendAround(W, me, f.foe);
            W.fx.push({
              kind: 'shot',
              t: W.t,
              rays: [
                {
                  pts: mid
                    ? [[me.x, me.y], mid, [f.foe.x, f.foe.y]]
                    : [
                        [me.x, me.y],
                        [f.foe.x, f.foe.y],
                      ],
                  end: 'foe',
                  more: [],
                },
              ],
              jump: [],
              a,
              x: me.x,
              y: me.y,
              dmg: g.dmg,
              n: 1,
              run: 0,
              no: W.gun.shots,
              lines: g.lines,
              gap: 1,
              blast: 0,
            });
            f.foe.named = Math.max(0, (f.foe.named || 1) - 1);
            W.harm(f.foe, Math.min(g.cap, d), a, true);
            side(W, { ...g, slow: 0, push: 0 }, f.foe, a);
            W.sum.hits++;
            T.after(W, g, [], new Map([[f.foe, d]]));
          }
        }
        if (!q.list.length) q.rest = 0;
        q.gap = g.call[3];
        return true;
      }
      return true;
    },
    // extra rays that belong to the same pull
    rays(W, g, rays, got, cnt) {
      const me = W.me,
        u = W.gun;
      if (g.under && u.left >= g.mag) {
        const [n, d, fan] = g.under;
        for (let i = 0; i < n; i++) {
          const o = W.trace(
            { ...g, pierce: 0, carry: 0, full: 7, end: 14, min: 0.2, reach: 18 },
            { x: me.x, y: me.y, a: me.aim + ((-fan + (2 * fan * (i + W.luck())) / n) * PI) / 180, dmg: d, np: n },
          );
          rays.push(o);
          for (const h of o.hits) {
            got.set(h.f, (got.get(h.f) || 0) + h.d);
            h.f.from = h.a;
          }
        }
      }
      if (g.hang && !g.hangWire) {
        // whatever hit nobody and no wall stops in the air
        const q = W.trick;
        for (const o of rays) {
          if (o.hits.length || o.end !== 'air') continue;
          const p = o.pts[o.pts.length - 1];
          W.things.push({
            kind: 'hung',
            x: p[0],
            y: p[1],
            a: o.a,
            d: o.dmg,
            gone: Math.hypot(p[0] - me.x, p[1] - me.y),
            t: W.t,
            turn: W.luck() * 2 * PI,
          });
        }
        if (g.goldAll && W.state().gold) q.golden = 1;
        q.shells = (q.shells || 0) + 1;
        q.first = q.shells === 1 ? W.t : q.first;
      }
    },
    got(W, g, got, cnt) {
      const u = W.gun;
      if (g.finish && u.left <= g.eat) for (const [f, d] of got) if (f.hp - d <= g.finish) got.set(f, Math.max(d, f.hp + 1));
      if (g.hook)
        for (const [f] of got) {
          if ((cnt.get(f) || 0) < g.hook[1] && !g.snake) continue;
          const a = to(W.me, f),
            d = near(W.me, f);
          if (g.hookThrow && f.hooked && W.t - f.hooked < 1.6) {
            f.hooked = 0;
            f.px = Math.cos(a) * g.hookThrow;
            f.py = Math.sin(a) * g.hookThrow;
            f.slam = W.t;
            continue;
          }
          const m = Math.max(0, Math.min(g.hook[0], d - 1.3));
          f.px = -Math.cos(a) * m;
          f.py = -Math.sin(a) * m;
          f.hooked = W.t;
          f.bowled = 0;
          if (g.leash) f.peg = [f.x + f.px, f.y + f.py, g.leash[0], W.t + g.leash[1]];
          W.fx.push({ kind: 'rope', t: W.t, f, x: W.me.x, y: W.me.y });
        }
      if (g.fuse) {
        for (const [f, d] of got) {
          (f.pins = f.pins || []).push(d * R.fall(g, 0));
          f.pinT = W.t;
          W.last = f;
          W.fx.push({ kind: 'tick', t: W.t, x: f.x, y: f.y });
        }
        if (got.size) W.sum.hits++;
        got.clear();
      }
      if (g.turncoat && got.size) {
        const q = W.trick;
        q.turn = (q.turn || 0) + 1;
        if (q.turn % g.turncoat[2] === 0) {
          const f = [...got.keys()][0],
            o = live(W)
              .filter((z) => z !== f && near(z, f) < g.turncoat[1] && sees(W, f, z))
              .sort((a, b) => near(a, f) - near(b, f))[0];
          if (o) {
            f.dir = to(f, o);
            W.fx.push({ kind: 'line', t: W.t, a: [f.x, f.y], b: [o.x, o.y], mind: 1 });
            W.harm(o, g.turncoat[0], to(f, o));
          }
        }
      }
    },
    after(W, g, rays, got) {
      const me = W.me,
        u = W.gun,
        q = W.trick;
      if (got.size) u.good++;
      if (q.bluff === 1) q.bluff = 2;
      if (g.home)
        for (const o of rays) {
          let p = null;
          if (o.hits.length && o.end === 'foe') {
            const h = o.hits[o.hits.length - 1];
            if (g.homeStick) p = { x: h.x, y: h.y, f: h.f, ox: h.x - h.f.x, oy: h.y - h.f.y, stick: 1 };
          } else {
            const e = o.pts[o.pts.length - 1],
              l = Math.hypot(e[0] - me.x, e[1] - me.y),
              k = l > 14 ? (12 + 2 * W.luck()) / l : Math.max(0, l - 0.12) / (l || 1);
            p = { x: me.x + (e[0] - me.x) * k, y: me.y + (e[1] - me.y) * k };
            if (o.pts.length > 2) p = { x: e[0] - Math.cos(o.a) * 0.12, y: e[1] - Math.sin(o.a) * 0.12 };
          }
          if (p) W.things.push({ kind: 'pellet', t: W.t, ...p });
        }
      if (g.home) {
        const all = W.things.filter((t) => t.kind === 'pellet');
        for (let i = 0; i < all.length - g.home[2]; i++) all[i].t = -99;
      }
      if (g.hangWire && !g.lob) {
        const [life, d, w] = g.hangWire,
          a = me.aim + PI / 2,
          l = Math.hypot(W.point[0] - me.x, W.point[1] - me.y),
          x = me.x + Math.cos(me.aim) * l,
          y = me.y + Math.sin(me.aim) * l,
          end = (s) => {
            const m = G.meetWall(W.walls, x, y, Math.cos(a) * s, Math.sin(a) * s, w / 2),
              r = m ? m.t : w / 2;
            return [x + Math.cos(a) * s * r, y + Math.sin(a) * s * r];
          };
        const all = W.things.filter((t) => t.kind === 'wire');
        if (all.length > 2) all[0].until = 0;
        W.things.push({ kind: 'wire', barb: 1, a: end(1), b: end(-1), until: W.t + life, t: W.t, d, slow: 0.5, had: new Map() });
      }
      if (g.web) {
        // from the last place a round landed to this one
        const o = rays[0],
          e = o && o.pts[o.pts.length - 1],
          l = e ? Math.hypot(e[0] - me.x, e[1] - me.y) : 0;
        const p = !e ? W.point : o.end === 'air' ? (l > 0 ? W.point : null) : [e[0] - Math.cos(o.a) * 0.08, e[1] - Math.sin(o.a) * 0.08];
        const a = q.knot;
        if (p) {
          if (a && W.t - q.knotT < g.web[0] && Math.hypot(a[0] - p[0], a[1] - p[1]) < g.web[2] && Math.hypot(a[0] - p[0], a[1] - p[1]) > 0.5) {
            W.things.push({ kind: 'wire', web: 1, a, b: p, until: W.t + g.web[0], t: W.t, d: g.web[1], slow: 0.3, had: new Map(), mark: g.webMark });
            const all = W.things.filter((t) => t.kind === 'wire' && t.web && t.until > W.t);
            if (all.length > 5) all[0].until = 0;
            if (g.webLoop) loop(W, g, all);
          }
          q.knot = p;
          q.knotT = W.t;
        }
      }
      if (g.fuseWall)
        for (const o of rays)
          if (o.end === 'wall') {
            const e = o.pts[o.pts.length - 1];
            W.things.push({ kind: 'stuck', x: e[0] - Math.cos(o.a) * 0.15, y: e[1] - Math.sin(o.a) * 0.15, d: o.dmg, t: W.t });
          }
      // (the magnet grenade catches its rounds in round3.js)
      if (g.echo) {
        const [late, k, n] = g.echo;
        for (let i = 1; i <= n; i++) W.things.push({ kind: 'ghost', x: me.x, y: me.y, a: me.aim, at: W.t + late * i, k, t: W.t, no: u.shots });
        if (g.echoCross && rays[0])
          for (const h of W.things)
            if (h.kind === 'ghost' && !h.done && W.t - h.t > 0.25 && Math.hypot(h.x - me.x, h.y - me.y) > 0.4) {
              // two lines that meet in the same man count as crossed too
              const p = rays[0].pts,
                e = p[p.length - 1],
                x = [e[0] + Math.cos(me.aim) * 0.7, e[1] + Math.sin(me.aim) * 0.7],
                c = cross(p[0], x, [h.x, h.y], [h.x + Math.cos(h.a) * 25, h.y + Math.sin(h.a) * 25]);
              if (c && W.t - (q.crossT || 0) > 0.45) {
                q.crossT = W.t;
                boom(W, g, c[0], c[1], { r: 1.7, d: g.echoCross });
                break;
              }
            }
      }
      if (g.brass) {
        const a = me.aim - PI / 2 + (W.luck() - 0.5) * 0.9,
          r = 0.9 + W.luck() * 0.9;
        cast(W, g, me.x + Math.cos(a) * r, me.y + Math.sin(a) * r);
      }
      if (g.scout)
        for (const o of rays)
          if (o.end === 'wall') {
            const e = P2(o.pts[o.pts.length - 1]);
            W.fx.push({ kind: 'knock', t: W.t, x: e.x, y: e.y, r: g.scout[0] });
            for (const f of live(W)) if (near(f, e) < g.scout[0]) f.seen = W.t + g.scout[1];
          }
      if (g.bendTo && got.size && !q.tag) q.tag = [...got.keys()][0];
      if (g.plant) for (const b of W.things) if (b.kind === 'barrel' && b.left > 0) shell(W, g, b);
      if (g.kick) {
        const k = g.kick,
          a = me.aim + (k > 0 ? PI : 0);
        let m = Math.abs(k);
        if (k < 0) {
          const f = live(W)
            .filter((z) => Math.abs(turn(to(me, z) - me.aim)) < 0.25)
            .sort((x, y) => near(x, me) - near(y, me))[0];
          if (f) m = Math.min(m, Math.max(0, near(me, f) - 1.1));
        }
        me.px = Math.cos(a) * m;
        me.py = Math.sin(a) * m;
        q.jump = W.t;
        q.land = W.t + 0.2;
        if (g.kickLoad && got.size) u.left = Math.min(g.mag, u.left + g.kickLoad);
      }
    },
    clock(W, g) {
      const q = W.trick,
        u = W.gun;
      if (q.flick) {
        const f = q.flick;
        q.flick = 0;
        u.wait = 0.25 + 0.2 * f;
      }
      if (g.call) u.wait = q.rest ? q.gap : Math.max(u.wait, 0.25);
      if (g.wheelSame && q.again) {
        q.again = 0;
        q.wheel.unshift(q.now);
      }
    },
    // the moment he starts to reload, with `left` rounds still in the gun
    reload(W, g, left) {
      const u = W.gun,
        q = W.trick,
        me = W.me;
      if (g.home) {
        let n = 0;
        for (const p of W.things)
          if (p.kind === 'pellet') {
            p.kind = 'gone';
            n++;
            if (p.stick) {
              const o = (W.rip = W.rip || new Map()).get(p.f) || [0, to(p.f, me)];
              W.rip.set(p.f, [o[0] + g.homeStick, o[1]]);
            }
            W.things.push({
              kind: 'home',
              x: p.x,
              y: p.y,
              from: [p.x, p.y],
              d: g.home[0],
              v: g.home[1] * (0.85 + 0.3 * W.luck()),
              had: new Set(p.f ? [p.f] : []),
              t: W.t,
            });
          }
        if (W.rip) {
          for (const [f, [d, a]] of W.rip) W.harm(f, Math.min(d, 80), a);
          W.rip = null;
        }
        if (n > 5) say(W, 'SHLUKK!', me.x, me.y + 1, 46);
        q.homed = new Set();
      }
      if (g.plant) put(W, g);
      if (g.clip && left < g.eat) {
        const a = Math.atan2(W.point[1] - me.y, W.point[0] - me.x);
        W.things.push({
          kind: 'clip',
          x: me.x + Math.cos(a) * 0.7,
          y: me.y + Math.sin(a) * 0.7,
          a,
          d: g.clip[0],
          far: g.clipTrap ? Math.max(1.5, Math.min(g.clip[1], Math.hypot(W.point[0] - me.x, W.point[1] - me.y))) : g.clip[1],
          gone: 0.7,
          had: new Set(),
          t: W.t,
        });
        say(W, 'PING!', me.x - 0.9, me.y + 0.4, 58);
      }
      if (g.perfect && left < g.eat && u.good >= g.mag) {
        u.wait = u.load = u.loadAll = g.perfect;
        say(W, 'EIGHT!', me.x, me.y + 0.8, 54);
      }
      if (g.webPull) {
        const all = W.things.filter((t) => t.kind === 'wire' && t.web && t.until > W.t),
          had = new Set();
        for (const w of all) {
          for (const f of live(W))
            if (!had.has(f) && off(f, ...w.a, ...w.b) < 1 + BODY) {
              had.add(f);
              W.harm(f, g.webPull, W.luck() * 6);
            }
          W.fx.push({ kind: 'snap', t: W.t, a: w.a, b: w.b });
          w.until = 0;
        }
        q.knot = null;
      }
      if (g.fuse) sparks(W, g);
      if (g.leftover) {
        const all = W.things.filter((t) => t.kind === 'leftover' && !t.gone);
        if (all.length > 2) all[0].gone = 1;
        const d = Math.min(7, Math.max(1, Math.hypot(W.point[0] - me.x, W.point[1] - me.y) - 0.4));
        W.things.push({ kind: 'leftover', x: me.x, y: me.y, a: Math.atan2(W.point[1] - me.y, W.point[0] - me.x), v: d, n: left, t: W.t });
      }
      if (g.snakeCoil && q.snake) curl(W, g, q.snake);
      if (q.snake) q.snake.free = 1;
      if (g.toss && left < g.eat) {
        // empty: he throws the gun itself. What happens next hangs on whether it hits, see `caught` and the end of T.step
        let a = me.aim;
        if (W.auto) {
          const f = live(W)
            .filter((z) => near(z, me) < 13 && sees(W, me, z))
            .sort((x, y) => near(x, me) - near(y, me))[0];
          if (f) {
            const lead = near(f, me) / 17;
            a = Math.atan2(f.y + Math.sin(f.dir) * (f.v || 0) * lead - me.y, f.x + Math.cos(f.dir) * (f.v || 0) * lead - me.x);
          }
        }
        const n = g.lines.length;
        for (let i = 0; i < n; i++)
          W.things.push({ kind: 'tossed', x: me.x, y: me.y, a: a + (i - (n - 1) / 2) * 0.12, gone: 0, far: 9, jumps: g.tossOn || 0, t: W.t });
        q.throw = u.loadAll;
        u.wait = u.load = u.loadAll = 1.4;
        u.back = 0;
        u.noTap = 1;
        u.plan = null;
      }
      q.tag = null;
      W.running = 0;
    },
    loaded(W, g) {
      const u = W.gun,
        q = W.trick;
      u.fill = 0;
      u.good = 0;
      q.bluff = 0;
      if (g.gold) u.gold = Math.floor(W.luck() * (g.mag / g.eat));
      if (g.loads && u.left >= g.mag) q.wheel = shuffle(W, g);

      if (g.loadDash) {
        W.me.fast = W.t + g.loadDash[1];
        W.me.fastBy = g.loadDash[0];
      }
      q.knot = null;
    },
    // the reload key with rounds left. true = it did something else
    press(W, g) {
      const q = W.trick;
      if (g.fakePing && !q.bluff && W.gun.left < g.mag) {
        q.bluff = 1;
        W.gun.wait = 0.3;
        say(W, 'PING!', W.me.x - 0.9, W.me.y + 0.4, 58);
        return true;
      }
      return false;
    },
    kill(W, f) {
      const g = W.g,
        q = W.trick;
      if (g.killRun) {
        W.me.fast = W.t + g.killRun[1];
        W.me.fastBy = g.killRun[0];
      }
      if (g.wheelSame) q.again = 1;
      if (g.take) W.fx.push({ kind: 'taken', t: W.t, x: f.x, y: f.y, to: W.me });
    },
    // while somebody slides
    shoved(W, f) {
      const g = W.g;
      if (!g.bowl || !f.hooked || W.t - f.hooked > 0.5 || f.bowled) return;
      const o = live(W).find((z) => z !== f && near(z, f) < BODY * 2 + 0.08);
      if (!o) return;
      f.bowled = 1;
      f.px = f.py = 0;
      say(W, 'KLONK!', f.x, f.y, 48);
      const a = to(f, o);
      W.harm(f, g.bowl, a + PI);
      W.harm(o, g.bowl, a);
      o.held = W.t + 0.5;
    },
    // where the soldier who shoots by himself aims. undefined = straight at somebody, like any gun
    choose(W) {
      const g = W.g,
        me = W.me,
        foes = live(W),
        q = W.trick,
        S = W.scene;
      if (g.lob || g.burrow) {
        const v = g.lob ? g.lob[0] : g.burrow[0],
          r = g.lob ? g.splashR : g.burrow[1];
        let best = null,
          bv = 0;
        for (const f of foes) {
          const d = near(me, f),
            lead = Math.min(1.2, d / v),
            p = { x: f.x + Math.cos(f.dir) * (f.v || 0) * lead, y: f.y + Math.sin(f.dir) * (f.v || 0) * lead };
          if (d > g.reach || (g.lob && !sees(W, me, p))) continue;
          let s = 0;
          for (const o of foes) {
            const z = Math.max(
              0,
              Math.hypot(o.x + Math.cos(o.dir) * (o.v || 0) * lead - p.x, o.y + Math.sin(o.dir) * (o.v || 0) * lead - p.y) - BODY,
            );
            if (z < r) s += Math.min(o.hp, (g.dmg + (g.splash || 0)) * (1 - (0.5 * z) / r)) + (o.hp < g.dmg + g.splash ? 25 : 0);
          }
          s += 10 / (1 + d);
          if (s > bv) {
            bv = s;
            best = p;
          }
        }
        if (!best) return null;
        W.point = [best.x, best.y];
        return to(me, best);
      }
      if (g.stomp && foes.length) {
        // turn his back and land in the middle of them, if that hurts more than the shot
        let best = null,
          bv = 0;
        for (const f of foes) {
          const a = to(f, me),
            d = near(f, me);
          if (d > g.kick + 1.2 || d < 1.6 || !sees(W, me, f)) continue;
          const p = { x: me.x - Math.cos(a) * g.kick, y: me.y - Math.sin(a) * g.kick },
            v = foes.reduce((s, o) => s + (near(o, p) < g.stomp[1] ? Math.min(o.hp, g.stomp[0]) + (o.hp <= g.stomp[0] ? 40 : 0) : 0), 0);
          if (v > bv) {
            bv = v;
            best = a;
          }
        }
        if (bv > 170) {
          W.point = [me.x + Math.cos(best) * 6, me.y + Math.sin(best) * 6];
          return best;
        }
      }
      if (g.snake) {
        const s = q.snake && W.things.includes(q.snake) && !q.snake.free ? q.snake : null,
          h = s ? P2(s.path[s.path.length - 1]) : me;
        const f = foes.filter((o) => sees(W, h, o)).sort((a, b) => near(a, h) - near(b, h))[0];
        let p = f || null;
        if (!p && foes.length) {
          const z = foes.slice().sort((a, b) => near(a, h) - near(b, h))[0];
          p = S.gate && h.y < S.gate[1] ? P2(S.gate) : S.turn && h.y < S.turn[1] - 0.6 ? P2(S.turn) : z;
        }
        if (!p) return null;
        W.point = [p.x, p.y];
        const a = to(me, p);
        return sees(W, me, p) ? a : S.gate ? to(me, P2(S.gate)) : to(me, P2(S.turn || [0, 9]));
      }
      if (g.fuse) {
        // somebody with enough rounds in him can wait
        const open1 = foes.filter((f) => sees(W, me, f) && !(f.pins && f.pins.reduce((a, b) => a + b, 0) * g.fuse >= f.hp));
        const n = (f) => (f.pins ? f.pins.length : 0),
          f = open1.sort(
            (a, b) => (g.fuseJump ? n(a) - n(b) : 0) * 4 + near(a, me) - (a === W.last ? 3 : 0) - near(b, me) + (b === W.last ? 3 : 0),
          )[0];
        if (!f && g.fuseWall && foes.length && W.gun.left > 2 && (S.gate || S.turn)) {
          // nobody in sight: he loads the corner they have to pass
          const p = S.gate ? { x: S.gate[0] + 1.1, y: S.gate[1] - 0.95 } : { x: S.turn[0], y: S.turn[1] + 1.7 };
          W.point = [p.x, p.y];
          return to(me, p);
        }
        if (!f) return null;
        W.point = [f.x, f.y];
        return to(me, f);
      }
      if (g.call) {
        const f = foes.filter((o) => sees(W, me, o)).sort((a, b) => near(a, me) - near(b, me))[0];
        if (!f) return null;
        W.point = [f.x, f.y];
        return to(me, f);
      }
      if (g.coin) {
        const c = W.things.filter((t) => t.kind === 'coin');
        q.aimCoin = 0;
        for (const k of c)
          if (sees(W, me, k) && foes.some((f) => near(f, k) < g.coin[1] && sees(W, k, f))) {
            q.aimCoin = 1;
            W.point = [k.x, k.y];
            return to(me, k);
          }
        if (!c.length) {
          // a spot in the air that he sees and that sees somebody, best somebody he can't see himself
          let best = null,
            bv = 0;
          for (const f of foes) {
            const hid = !sees(W, me, f);
            for (let i = -3; i <= 3; i++)
              for (const d of [3.5, 6]) {
                const a = (hid ? PI / 2 : to(me, f)) + i * 0.16,
                  p = { x: me.x + Math.cos(a) * d, y: me.y + Math.sin(a) * d };
                if (!sees(W, me, p) || !sees(W, p, f) || near(p, f) > g.coin[1]) continue;
                const v = 3 + (hid ? 1 : 0) - Math.abs(i) * 0.1 - near(p, f) * 0.05;
                if (v > bv) {
                  bv = v;
                  best = p;
                }
              }
          }
          q.spot = best ? [best.x, best.y] : null;
          if (best) {
            W.point = q.spot;
            return to(me, best);
          }
        }
      }
      return undefined;
    },
    step(W, dt, input) {
      const g = W.g,
        me = W.me,
        u = W.gun,
        q = W.trick;
      // the kick throws him, and on his own he walks back to his spot
      const stay = g.kick < 0 && u.load <= 0 && live(W).some((f) => near(f, me) < 8); // pulled in: he only comes back to load
      if (g.kick && W.auto && !stay && Math.hypot(me.x, me.y) > (input.move?.some((v) => v) ? 1.6 : 0.3) && W.t > (q.land || 0)) {
        const a = Math.atan2(-me.y, -me.x),
          l = Math.min(Math.hypot(me.x, me.y), 6.3 * 0.75 * g.move * dt);
        me.x += Math.cos(a) * l;
        me.y += Math.sin(a) * l;
        me.walk += l;
      }
      if (q.land && W.t >= q.land) {
        q.land = 0;
        if (g.stomp) {
          boom(W, g, me.x, me.y, { r: g.stomp[1], d: g.stomp[0], soft: 1 });
          for (const f of live(W))
            if (near(f, me) < g.stomp[1]) {
              const a = to(me, f);
              f.px = Math.cos(a) * 0.8;
              f.py = Math.sin(a) * 0.8;
            }
        }
        if (g.kick < 0) {
          const f = live(W).find((z) => near(z, me) < 1.35);
          if (f) {
            W.harm(f, 22, to(me, f));
            f.held = W.t + 0.35;
            say(W, 'THUD!', f.x, f.y, 44);
          }
        }
      }
      // let go
      if (g.hang && !g.hangWire && q.shells) {
        const full = q.shells >= g.hang[1],
          close = live(W).some((f) => near(f, me) < 3.4),
          aim = W.auto && live(W).sort((a, b) => near(a, P2(W.point)) - near(b, P2(W.point)))[0],
          enough = aim && W.things.reduce((s, h) => s + (h.kind === 'hung' ? h.d : 0), 0) * 0.75 > aim.hp,
          go = W.auto ? full || close || enough || !live(W).length || (g.hangOrbit ? W.t - q.first > 1.6 : W.t - q.first > 1.7) : !input.fire;
        if (go && u.wait <= g.beat - 0.16) {
          release(W, g);
          u.wait = Math.max(u.wait, 0.12);
        }
      }
      if (g.call) names(W, g, dt, input);
      if (q.snake && !q.snake.free && !q.snake.coil && W.t - q.snake.last > Math.max(0.35, g.beat * 1.6)) {
        if (g.snakeCoil) curl(W, g, q.snake);
        else q.snake.free = 1;
      }
      // the bayonet and the empty hand need no trigger
      if (g.stab && W.t - (q.stabT || -9) > g.stab[2]) {
        const f = live(W)
          .filter((z) => near(z, me) < g.stab[1] + BODY && sees(W, me, z))
          .sort((a, b) => near(a, me) - near(b, me))[0];
        if (f) {
          q.stabT = W.t;
          const a = to(me, f);
          me.jab = W.t;
          me.jabA = a;
          W.harm(f, g.stab[0], a);
          if (g.stab[3]) {
            f.px = Math.cos(a) * g.stab[3];
            f.py = Math.sin(a) * g.stab[3];
          }
          say(W, g.stab[3] ? 'WHAP!' : 'SHUNK!', f.x, f.y, 44);
          if (g.stabFuse) sparks(W, g);
          if (g.stabPistol) {
            q.throw = 1;
            caught(W, g);
            W.fx.push({ kind: 'click', t: W.t, x: me.x, y: me.y });
          }
        }
      }
      // a reload on the run
      if (g.runSwap && u.load > 0 && Math.hypot(me.vx, me.vy) > 0.3) {
        u.wait -= dt * (1 / g.runSwap - 1);
        u.load = Math.max(0, u.load - dt * (1 / g.runSwap - 1));
      }
      // what he does by himself with the reload key
      if (W.auto && u.wait <= dt * 1.01 && !u.back) {
        if (g.fakePing && !q.bluff && u.left === Math.ceil(g.mag / 2)) T.press(W, g);
        if (g.home && u.left <= g.mag - 2 && u.wait <= 0) {
          // he reloads on purpose when enough people stand on the way home
          let d = 0;
          for (const p of W.things)
            if (p.kind === 'pellet')
              for (const f of live(W))
                if (p.f === f ? g.homeStick : off(f, p.x, p.y, me.x, me.y) < BODY + 0.2) d += p.f === f ? g.homeStick : g.home[0];
          if (d >= 45) W.reload(g, false);
        }
        if (g.fuse) {
          const pinned = live(W).filter((f) => f.pins && f.pins.length),
            ready = pinned.filter((f) => f.pins.reduce((a, b) => a + b, 0) * g.fuse >= f.hp),
            more = live(W).some((f) => !ready.includes(f) && sees(W, me, f)),
            sum = pinned.reduce((s, f) => s + f.pins.reduce((a, b) => a + b, 0), 0) * g.fuse;
          if (g.fuseJump && pinned.length > 1 ? sum >= 110 && u.left <= g.mag / 2 : ready.length && (!more || ready.length > 1 || u.left <= 2))
            W.reload(g, true);
          else if (g.fuseWall && W.things.some((s) => s.kind === 'stuck' && live(W).some((f) => near(f, s) < g.fuseWall * 0.7))) W.reload(g, true);
        }
        if (g.leftover && !g.leftTurret && u.left <= Math.min(8, g.mag * 0.3) && u.left > 0) W.reload(g, true);
        if (g.leftTurret && u.left <= g.mag * 0.4 && u.left > 0) W.reload(g, true);
      }
      if (g.leftShot && W.auto)
        for (const m of W.things)
          if (
            m.kind === 'leftover' &&
            m.v <= 0 &&
            !m.lit &&
            !m.gone &&
            W.t - m.t > 0.35 &&
            sees(W, me, m) &&
            live(W).some((f) => near(f, m) < g.leftover[2] + 0.2)
          ) {
            m.lit = W.t;
            m.k = g.leftShot;
            W.fx.push({ kind: 'line', t: W.t, a: [me.x, me.y], b: [m.x, m.y] });
          }
      if (q.throw && !W.things.some((t) => t.kind === 'tossed')) {
        // it hit nobody: he pulls out the same gun, and it is empty
        u.wait = u.load = u.loadAll = q.throw;
        u.back = g.mag;
        u.noTap = 0;
        q.throw = 0;
        W.plan(g);
      }
      if (!W.things.length) return;
      W.back.clear();
      const now = W.things;
      W.things = [];
      const keep = now.filter((t) => t.kind !== 'gone' && (LIVE[t.kind] ? LIVE[t.kind](W, t, dt) !== false : W.t - t.t < 12));
      W.things = [...keep.filter((t) => t.kind !== 'gone'), ...W.things];
      // all pellets that reach somebody in the same moment are one number
      for (const [f, [d, a, dart]] of W.back) {
        W.harm(f, Math.min(d, 120), a, true);
        if (dart) {
          W.sum.hits++;
          side(W, { ...g, slow: 0, push: 0 }, f, a, Math.min(1, d / 40));
        } else if (g.homeLoad && q.homed && !q.homed.has(f)) {
          q.homed.add(f);
          if (u.back) u.back = Math.min(g.mag, u.back + 1);
          else u.left = Math.min(g.mag, u.left + 1);
          W.fx.push({ kind: 'click', t: W.t, x: me.x, y: me.y });
        }
      }
    },
  };
  // the names he calls while the trigger is down
  function names(W, g, dt, input) {
    const q = W.trick,
      me = W.me,
      u = W.gun,
      [each, most, far] = g.call,
      room = Math.min(most, Math.floor(u.left / g.eat));
    q.list = (q.list || []).filter((n) => n.foe.hp > 0);
    if (q.rest || u.wait > 0 || u.load > 0 || u.up < g.raise - 1e-6) return;
    const down = W.auto ? W.trigger : input.fire;
    const free = live(W)
      .filter((f) => near(f, me) < far && Math.abs(turn(to(me, f) - me.aim)) < 0.95 && sees(W, me, f))
      .filter((f) => q.list.filter((n) => n.foe === f).length < (g.callTwice || 1))
      .sort((a, b) => Math.abs(turn(to(me, a) - me.aim)) - Math.abs(turn(to(me, b) - me.aim)) + (near(a, me) - near(b, me)) * 0.02);
    if (down) {
      q.since = q.since || W.t;
      q.time = (q.time || 0) + dt;
      if (g.callFirst && q.idle > 1 && !q.list.length) q.time += each * g.callFirst;
      q.idle = 0;
      while (q.time >= each && q.list.length < room && free.length) {
        q.time -= each;
        const f = free.shift();
        f.named = (f.named || 0) + 1;
        q.list.push({ foe: f, t: W.t, no: q.list.length });
        W.fx.push({ kind: 'click', t: W.t, x: f.x, y: f.y });
      }
      q.time = Math.min(q.time, each * (1 + (g.callFirst || 0)));
    } else q.idle = (q.idle || 0) + dt;
    const enough =
      q.list.length &&
      (q.list.length >= room ||
        (!free.length && q.time >= 0.12) ||
        q.list.reduce((s, n) => s + (n.foe === q.list[0].foe ? g.dmg : 0), 0) >= q.list[0].foe.hp + 20);
    if (q.list.length && (W.auto ? enough : !input.fire)) {
      q.rest = 1;
      q.time = 0;
      q.since = 0;
      u.wait = 0.05;
      q.volley = 1;
    }
    for (const n of q.list) n.foe.named = q.list.filter((m) => m.foe === n.foe).length;
  }
  function curl(W, g, s) {
    const seg = s.seg.filter((q) => q.on && q.x !== undefined);
    if (!seg.length || s.coil) return;
    s.coil = W.t;
    const h = seg.reduce((a, b) => (b.born < a.born ? b : a));
    s.cx = h.x;
    s.cy = h.y;
    s.seg = seg;
  }
  // how much stronger this round is than a plain one: first, last, every third, the gold one
  function strong(W, g) {
    const p = R.pellets({ ...g, fan: 0, lines: [[0, 0]], pellets: 1, dmg: 1 }, 0, W.state(), () => 0.5)[0].dmg;
    return p;
  }
  const shuffle = (W, g) => {
    const a = g.loads.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(W.luck() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  function flash(W, g) {
    const me = W.me;
    W.fx.push({
      kind: 'shot',
      t: W.t,
      rays: [],
      jump: [],
      a: me.aim,
      x: me.x,
      y: me.y,
      dmg: g.dmg,
      n: 1,
      run: W.gun.run,
      no: W.gun.shots,
      lines: g.lines,
      gap: g.gap,
      blast: 0,
    });
  }
  // the shot off a coin
  function offCoin(W, g, k, all) {
    const me = W.me,
      two = g.coinTwo && all.find((c) => c !== k && sees(W, k, c)),
      from = two || k,
      foes = live(W)
        .filter((f) => near(f, from) < g.coin[1] && sees(W, from, f))
        .sort((a, b) => near(a, from) - near(b, from));
    if (!foes.length) return false;
    const last = W.gun.left <= g.eat,
      hit = g.coinAll && last ? foes : foes.slice(0, g.coinSplit || 1),
      m = (1 + g.coin[0]) * (two ? 1 + g.coinTwo : 1) * (g.coinFlip && k.heads ? 1 + g.coinFlip : 1) * strong(W, g);
    k.n--;
    if (two) two.n--;
    const pts = [[me.x, me.y], [k.x, k.y], ...(two ? [[two.x, two.y]] : [])];
    W.fx.push({
      kind: 'shot',
      t: W.t,
      rays: hit.map((f) => ({ pts: [...pts, [f.x, f.y]], end: 'foe', more: [] })),
      jump: [],
      a: to(me, k),
      x: me.x,
      y: me.y,
      dmg: g.dmg,
      n: 1,
      run: 0,
      no: W.gun.shots,
      lines: g.lines,
      gap: 1,
      blast: 0,
    });
    W.fx.push({ kind: 'pop', t: W.t, x: k.x, y: k.y });
    if (g.coinFlip) say(W, k.heads ? 'HEADS!' : 'tails', k.x, k.y, k.heads ? 50 : 30);
    for (const f of hit) {
      W.harm(f, Math.min(g.cap, g.dmg * m * (hit.length > 1 && !(g.coinAll && last) ? 0.5 : 1)), to(from, f), true);
      side(W, { ...g, slow: 0, push: 0 }, f, to(from, f));
    }
    W.sum.hits++;
    W.gun.good++;
    return true;
  }
  // a point from which both of them can be seen, so a round can go around the corner
  function bendAround(W, a, b) {
    for (const r of [1, 2, 3, 4.5])
      for (let i = 0; i < 12; i++) {
        const p = { x: b.x + Math.cos((i * PI) / 6) * r, y: b.y + Math.sin((i * PI) / 6) * r };
        if (sees(W, a, p) && sees(W, p, b)) return [p.x, p.y];
      }
    return null;
  }
  const cross = (a, b, c, d) => {
    const x = b[0] - a[0],
      y = b[1] - a[1],
      u = d[0] - c[0],
      v = d[1] - c[1],
      k = x * v - y * u;
    if (Math.abs(k) < 1e-6) return null;
    const s = ((c[0] - a[0]) * v - (c[1] - a[1]) * u) / k,
      t = ((c[0] - a[0]) * y - (c[1] - a[1]) * x) / k;
    return s > 0.03 && s < 0.99 && t > 0.03 && t < 1 ? [a[0] + x * s, a[1] + y * s] : null;
  };
  // the wires close a shape: everybody inside pays
  function loop(W, g, all) {
    const w = all[all.length - 1];
    for (let i = all.length - 3; i >= 0; i--) {
      const o = all[i];
      if (o.closed) return; // every wire closes one shape
      const near1 = Math.hypot(o.a[0] - w.b[0], o.a[1] - w.b[1]) < 1.5,
        c = near1 ? o.a : cross(w.a, w.b, o.a, o.b);
      if (!c) continue;
      const pts = [c, ...all.slice(i, -1).map((q) => q.b)];
      W.fx.push({ kind: 'shape', t: W.t, pts });
      say(W, 'SHAZAM!', c[0], c[1], 54);
      for (const f of live(W)) {
        let is = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++)
          if (pts[a][1] > f.y !== pts[b][1] > f.y && f.x < ((pts[b][0] - pts[a][0]) * (f.y - pts[a][1])) / (pts[b][1] - pts[a][1]) + pts[a][0])
            is = !is;
        if (is) W.harm(f, g.webLoop, 0);
      }
      for (const q of all.slice(i)) q.closed = 1;
      return;
    }
  }
  // ---- the later card sets bring their own numbers, things and hooks: T.add({ own, hold, live, hooks })
  // A hook gets the same arguments as the one above. Where one answer counts, the first set that gives one wins.
  T.add = (o) => {
    for (const k in o.own || {}) if (k in OWN || k in R.DEF) throw new Error('This number exists already: ' + k);
    for (const k in o.live || {}) if (k in LIVE) throw new Error('This thing exists already: ' + k);
    Object.assign(OWN, o.own);
    Object.assign(R.DEF, o.own);
    Object.assign(LIVE, o.live);
    for (const id of o.hold || []) HOLD.add(id);
    if (o.hooks) T.MORE.push(o.hooks);
  };
  const all = [
      'start',
      'pellet',
      'rays',
      'got',
      'after',
      'clock',
      'reload',
      'loaded',
      'kill',
      'shoved',
      'step',
      'perfect',
      'fumble',
      'landed',
      'died',
    ],
    first = ['shoot', 'press', 'waits', 'must', 'fell', 'block', 'bait'];
  for (const k of all) {
    const own = T[k];
    T[k] = (...a) => {
      if (own) own(...a);
      for (const h of T.MORE) if (h[k]) h[k](...a);
    };
  }
  for (const k of first) {
    const own = T[k];
    T[k] = (...a) => {
      for (const h of T.MORE) {
        const r = h[k] && h[k](...a);
        if (r) return r;
      }
      return own ? own(...a) : false;
    };
  }
  // where he aims: a set may say so, else the tricks above, else straight at somebody
  const chooseOwn = T.choose;
  T.choose = (W) => {
    for (const h of T.MORE) {
      const r = h.choose && h.choose(W);
      if (r !== undefined) return r;
    }
    return chooseOwn(W);
  };
  const speedOwn = T.speed;
  T.speed = (W) => T.MORE.reduce((s, h) => s * (h.speed ? h.speed(W) : 1), speedOwn(W));
  // what is left of the damage before it reaches you
  T.ouch = (W, d, f, a) => T.MORE.reduce((s, h) => (h.ouch && s > 0 ? h.ouch(W, s, f, a) : s), d);

  T.kit = {
    near,
    to,
    turn,
    P2,
    live,
    sees,
    off,
    say,
    side,
    boom,
    fire,
    open,
    strong,
    flash,
    bendAround,
    along,
    cross,
    meet: (...a) => G.meetWall(...a),
    BODY,
    PI,
    R,
  };
  root.TRICKS = T;
  if (node) module.exports = T;
})(typeof self !== 'undefined' ? self : globalThis);
