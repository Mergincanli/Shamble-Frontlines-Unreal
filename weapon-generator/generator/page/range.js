// The firing range as pure rules: walls, moving enemies, bounces, lightning, cold. No drawing in here, so the tests can run it without a page.
// Metres and seconds. The shooter starts at 0,0 and looks along +y, away from the camera.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    R = root.RULES || (node && require('../../levels/page/rules.js')),
    T = root.TRICKS || (node && require('./tricks.js')); // what a gun does besides a straight line
  const RUN = 6.3, // the soldier's running speed in the project (STATE.md, 630 cm/s)
    TURN = (1440 * Math.PI) / 180, // his turn while aiming (STATE.md)
    BODY = R.BODY,
    LOWER = 1.2; // after this long without a shot he lowers the gun and has to raise it again
  // what the enemies can do. The last three came with round 3: some cards only mean something when somebody shoots back, hides behind a shield or drives
  const MODES = {
    stand: { max: 5 },
    run: { max: 5 },
    come: { max: 5 },
    fight: { max: 4 },
    shield: { max: 3 },
    car: { max: 3 },
  };
  // my numbers, only for the range: what an enemy shoots at you, a riot shield and a light car
  const THEIRS = { dmg: 9, speed: 24, beat: 1.1, more: 0.7, miss: 0.05, mag: 8, load: 2.4, look: 0.5 },
    SHIELD = 150,
    CAR = { hp: 400, r: 1.15, speed: 4.6 }; // 400 health is the Hornet's start value in the project (Q114)
  const wall = (x0, y0, x1, y1, o) => ({ x0, y0, x1, y1, h: 1.25, ...o });
  const SCENES = {
    open: {
      name: 'In the open',
      walls: [],
      lane: [
        [-6.4, 9],
        [6.4, 9.6],
      ],
      posts: [
        [-1.2, 5],
        [2.2, 7.5],
        [-3.4, 10],
        [1.1, 13],
        [4.2, 16],
        [-1.8, 18.5],
      ],
      paths: [
        [
          [-6, 6],
          [6, 6.6],
        ],
        [
          [5.5, 9.5],
          [-5.5, 10.5],
        ],
        [
          [-5, 14],
          [6, 13],
        ],
        [
          [6.5, 17],
          [-6, 18],
        ],
      ],
      from: [
        [-6, 19],
        [6, 19],
        [0, 20],
        [-7, 14],
        [7, 15],
      ],
    },
    door: {
      name: 'Doorway',
      lane: [
        [-6.6, 4.1],
        [6.6, 4.1],
      ],
      walls: [
        wall(-8.4, 6, -0.75, 6.35),
        wall(0.75, 6, 8.4, 6.35),
        wall(-4.4, 6.35, -4.05, 12.5),
        wall(4.05, 6.35, 4.4, 12.5),
        wall(-4.4, 12.5, 4.4, 12.85),
      ],
      posts: [
        [0.2, 7.6],
        [-0.9, 9.2],
        [1.3, 10.6],
        [-2.6, 8.2],
        [3, 9],
      ],
      paths: [
        [
          [-2.9, 8],
          [2.9, 8.2],
        ],
        [
          [3, 10],
          [-3, 9.6],
        ],
        [
          [-2.4, 11.6],
          [2.4, 11.4],
        ],
      ],
      from: [
        [-3, 11.5],
        [3, 11.5],
        [-3.2, 7.4],
        [3.2, 7.4],
      ],
      gate: [0, 7],
    },
    alley: {
      name: 'Alley',
      lane: [
        [6.4, 12],
        [0.2, 12],
      ],
      walls: [wall(-2.15, -2.6, -1.8, 13.8), wall(1.8, -2.6, 2.15, 10.2), wall(-2.15, 13.8, 7.6, 14.15), wall(2.15, 9.85, 7.6, 10.2)],
      posts: [
        [-0.4, 5],
        [0.6, 8],
        [-0.8, 11.6],
        [3.6, 12.2],
        [5.4, 11.6],
      ],
      paths: [
        [
          [-1.1, 12.6],
          [6.6, 12.3],
        ],
        [
          [6.4, 11.3],
          [0.4, 11.9],
        ],
        [
          [-1, 7],
          [1.1, 9.2],
        ],
      ],
      from: [
        [7, 12],
        [6.6, 11.2],
        [7, 13],
        [6, 12.6],
      ],
      turn: [0, 12],
      cover: [
        [0.3, 0],
        [0, 12],
      ],
    },
  };

  // ---- one straight piece of a shot: what does it meet first?
  function meetWall(walls, x, y, cx, cy, max) {
    let t = max,
      n = null,
      w = null;
    for (const q of walls) {
      let a = -Infinity,
        b = Infinity,
        nx = 0,
        ny = 0;
      if (Math.abs(cx) < 1e-9) {
        if (x < q.x0 || x > q.x1) continue;
      } else {
        const p = (q.x0 - x) / cx,
          r = (q.x1 - x) / cx,
          lo = Math.min(p, r);
        if (lo > a) {
          a = lo;
          nx = cx > 0 ? -1 : 1;
          ny = 0;
        }
        b = Math.min(b, Math.max(p, r));
      }
      if (Math.abs(cy) < 1e-9) {
        if (y < q.y0 || y > q.y1) continue;
      } else {
        const p = (q.y0 - y) / cy,
          r = (q.y1 - y) / cy,
          lo = Math.min(p, r);
        if (lo > a) {
          a = lo;
          nx = 0;
          ny = cy > 0 ? -1 : 1;
        }
        b = Math.min(b, Math.max(p, r));
      }
      if (a > 1e-6 && a <= b && a < t) {
        t = a;
        n = [nx, ny];
        w = q;
      }
    }
    return w && { t, n, w };
  }
  const sees = (walls, a, b) => {
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    return !d || !meetWall(walls, a.x, a.y, (b.x - a.x) / d, (b.y - a.y) / d, d);
  };

  class World {
    constructor(gun, o = {}) {
      this.scene = SCENES[o.scene || 'open'];
      this.walls = this.scene.walls;
      this.mode = o.mode || 'stand'; // stand, run, come
      this.seed = o.seed || 7;
      this.rand = R.rng(this.seed * 31 + 5);
      this.luck = R.rng(this.seed * 13 + 9); // the tricks have their own luck too
      this.place = R.rng(this.seed * 17 + 3); // where enemies turn up has its own luck, so two guns meet the same enemies
      this.hp = o.hp || 100;
      this.hurtAlready = !!o.hurt; // half of the enemies already took damage, like in the counting of rules.js
      this.max = o.max || Math.min(MODES[this.mode].max, this.scene === SCENES.open ? 5 : 4);
      this.nerve = R.rng(this.seed * 19 + 1); // whether he hits the sweet spot
      this.again = o.again !== false;
      this.fx = [];
      this.t = 0;
      this.me = { x: 0, y: 0, vx: 0, vy: 0, aim: Math.PI / 2, walk: 0, px: 0, py: 0, hp: 100 };
      this.point = [0, 8]; // the spot he aims at, not only the direction
      this.things = []; // whatever lies, hangs, flies or stands in the street
      this.foes = [];
      this.sum = { shots: 0, hits: 0, damage: 0, kills: 0, extra: 0, first: null, taken: 0, falls: 0 };
      this.setGun(gun);
      for (let i = 0; i < this.max; i++) this.spawn(i);
    }
    setGun(g) {
      this.g = g;
      this.gun = {
        up: 0,
        spin: 0,
        wait: 0,
        left: g.mag,
        run: 0,
        fresh: true,
        heat: 0,
        shots: 0,
        idle: 9,
        stand: 0,
        load: 0,
        loadAll: 0,
        miles: 0,
        fill: 0,
        good: 0,
      };
      this.trick = {}; // what the tricks of this gun remember
      this.things = [];
      T.start(this);
    }
    spawn(i, late) {
      const S = this.scene,
        n = S.posts.length,
        f = {
          id: ++World.id,
          hp: this.hurtAlready && this.place() < 0.5 ? 60 + 10 * Math.floor(this.place() * 4) : this.hp,
          r: BODY,
          walk: 0,
          dir: -Math.PI / 2,
          cold: 0,
          coldT: 0,
          mark: 0,
          px: 0,
          py: 0,
          born: this.t,
          stop: 0,
        };
      const post = this.mode === 'stand' || this.mode === 'fight' || (this.mode === 'car' && i > 0);
      if (this.mode === 'car' && !i) {
        Object.assign(f, { car: 1, hp: CAR.hp, r: CAR.r, big: CAR.r - BODY, path: S.lane, leg: late ? 0 : 1 });
        [f.x, f.y] = late ? S.lane[1] : S.lane[0];
        f.dir = Math.atan2(S.lane[f.leg][1] - f.y, S.lane[f.leg][0] - f.x);
        f.slot = i;
        this.foes.push(f);
        return;
      }
      if (post) [f.x, f.y] = S.posts[(i + (late ? Math.floor(this.place() * n) : 0)) % n];
      else if (this.mode === 'run') {
        const p = S.paths[i % S.paths.length],
          k = this.place();
        f.path = p;
        f.leg = this.place() < 0.5 ? 0 : 1;
        f.x = late ? p[1 - f.leg][0] : p[0][0] + (p[1][0] - p[0][0]) * k;
        f.y = late ? p[1 - f.leg][1] : p[0][1] + (p[1][1] - p[0][1]) * k;
      } else {
        const p = S.from[late ? Math.floor(this.place() * S.from.length) : i % S.from.length];
        f.x = p[0] + (this.place() - 0.5) * 0.6;
        f.y = p[1] - (late ? 0 : i * 0.7 * (S === SCENES.open ? 1 : 0));
      }
      // nobody appears inside somebody else
      for (let k = 0; k < 6; k++) {
        const o = this.foes.find((q) => q.hp > 0 && Math.hypot(q.x - f.x, q.y - f.y) < 0.8);
        if (!o) break;
        if (post) [f.x, f.y] = S.posts[(S.posts.findIndex((p) => p[0] === f.x && p[1] === f.y) + 1) % n];
        else f.x += o.x > f.x ? -0.9 : 0.9;
      }
      f.slot = i;
      if (this.mode === 'shield') f.shield = SHIELD;
      if (this.mode === 'fight') Object.assign(f, { post: [f.x, f.y], rounds: THEIRS.mag, next: this.t + THEIRS.look + this.place() * 1.2 });
      this.foes.push(f);
    }
    // ---- what can happen to an enemy besides damage. A car does not dance
    free(f) {
      const t = this.t;
      return !(f.held > t || f.dance > t || f.air > t);
    }
    hold(f, s) {
      if (!f.car) f.held = Math.max(f.held || 0, this.t + s);
    }
    dance(f, s) {
      if (!f.car) f.dance = Math.max(f.dance || 0, this.t + s);
    }
    // up in the air like a balloon, bigger and slow, and then he comes down
    float(f, s) {
      if (f.car) return;
      if (!(f.air > this.t)) f.airT = this.t;
      f.air = Math.max(f.air || 0, this.t + s);
      f.r = BODY + 0.18;
    }
    // his gun does nothing for a while
    quiet(f, s) {
      f.quiet = Math.max(f.quiet || 0, this.t + s);
    }
    // he shoots the other way
    turned(f, s) {
      if (!f.car) f.turned = Math.max(f.turned || 0, this.t + s);
    }
    fling(f, a, m) {
      if (f.car) return;
      f.px = Math.cos(a) * m;
      f.py = Math.sin(a) * m;
    }
    // is he behind his shield for something that flies in direction a?
    guards(f, a) {
      return f.shield > 0 && f.hp > 0 && this.free(f) && Math.cos(a - f.dir) < -0.45;
    }
    clang(f, d, a) {
      f.shield -= d;
      f.clang = this.t;
      this.fx.push({ kind: 'clang', t: this.t, x: f.x + Math.cos(f.dir) * 0.55, y: f.y + Math.sin(f.dir) * 0.55, a });
      if (f.shield <= 0) this.fx.push({ kind: 'word', t: this.t, x: f.x, y: f.y, z: 0.2, word: 'KRACK!', tilt: 0.06, size: 44, own: 1 });
    }
    // one round out of an enemy's gun, at you or at whatever he takes for you
    foeShot(f, at, a = Math.atan2(at.y - f.y, at.x - f.x)) {
      const b = a + (this.place() - 0.5) * 2 * THEIRS.miss;
      this.things.push({
        kind: 'theirs',
        x: f.x + Math.cos(b) * 0.75,
        y: f.y + Math.sin(b) * 0.75,
        a: b,
        v: THEIRS.speed,
        d: THEIRS.dmg,
        from: f,
        gone: 0,
        mine: f.turned > this.t, // whoever is turned around hits his own people
        t: this.t,
      });
      f.shotT = this.t;
    }
    // somebody hits you
    ouch(d, f, a = 0) {
      const me = this.me;
      if (me.dead || me.safe > this.t) return;
      d = T.ouch(this, d, f, a);
      if (!(d > 0)) return;
      me.hit = this.t;
      this.sum.taken += Math.min(d, me.hp);
      me.hp -= d;
      if (me.hp > 0.01 || T.fell(this, f, a)) return;
      me.hp = 0;
      me.dead = this.t;
      me.fall = a;
      this.sum.falls++;
      T.died(this, f, a);
    }
    // R a second time while the bar runs: inside the sweet spot the rest goes four times as fast, beside it a second is lost
    tap(g) {
      const u = this.gun,
        s = 1 - u.load / u.loadAll,
        off = Math.abs(s - 0.725);
      u.tried = 1;
      if (off <= g.sweet / 2 + 1e-9) {
        const rest = u.load / g.sweetRate;
        u.wait -= u.load - rest;
        u.load = rest;
        u.spot = this.t;
        this.fx.push({ kind: 'spot', t: this.t, x: this.me.x, y: this.me.y });
        T.perfect(this, g, off);
        return true;
      }
      u.load += g.sweetMiss;
      u.loadAll += g.sweetMiss;
      u.wait += g.sweetMiss;
      u.oops = this.t;
      this.fx.push({ kind: 'oops', t: this.t, x: this.me.x, y: this.me.y });
      T.fumble(this, g);
      return false;
    }
    // does he try it? Only when it pays, or when a card is about it
    plan(g) {
      const u = this.gun;
      u.tried = 0;
      u.plan = null;
      if (!this.auto || g.heat || (R.loadShare(g, u.loadAll) > 0.999 && !g.tries)) return;
      const ok = this.nerve() < R.pressed(g, u.loadAll),
        fine = this.nerve() < Math.min(0.5, ((g.sliver || 0) * u.loadAll) / 0.26); // the thin gold line is much harder
      u.plan = ok ? (fine ? 0.725 : 0.725 + g.sweet * 0.3) : 0.725 + g.sweet / 2 + 0.05;
    }
    // the gun as it is right now: some cards change it when you stand, run or hold the trigger
    now(hold) {
      const g = this.g,
        moving = Math.hypot(this.me.vx, this.me.vy) > 0.3;
      for (const m of g.modes || []) {
        if (T.HOLD.has(m.id)) {
          if (hold) return m.a;
        } else if (m.id === 'running-shot') return moving ? m.a : m.b;
        else return moving ? m.b : m.a;
      }
      return g;
    }
    // follow one pellet through the scene. Returns its path and everybody it hits, and changes nothing.
    trace(g, p, dry) {
      if (p.max) g = { ...g, reach: Math.min(g.reach, p.max) }; // it stops where he points
      const pts = [[p.x, p.y]],
        hits = [],
        more = [];
      let x = p.x,
        y = p.y,
        a = p.a,
        gone = 0,
        k = 1,
        left = g.bounce,
        thin = g.wallPierce ? 1 : 0,
        end = 'air',
        first = null;
      for (let part = 0; part < 6; part++) {
        const cx = Math.cos(a),
          cy = Math.sin(a),
          w = meetWall(this.walls, x, y, cx, cy, g.reach - gone),
          far = w ? w.t : g.reach - gone,
          list = [];
        for (const f of this.foes) {
          if (f.hp <= 0) continue;
          const dx = f.x - x,
            dy = f.y - y,
            t = dx * cx + dy * cy,
            q = Math.abs(dx * cy - dy * cx),
            r = f.r + (p.fat || 0);
          if (t > 0 && q < r) {
            const s = t - Math.sqrt(r * r - q * q);
            if (s < far && !(part && s < 0 && hits.some((h) => h.f === f))) list.push([Math.max(0, s), f]);
          }
        }
        list.sort((m, n) => m[0] - n[0]);
        let stop = null;
        for (const [t, f] of list) {
          const wall = this.guards(f, a);
          if (wall && !g.breach) {
            // the shield takes it
            hits.push({ f, d: 0, shut: p.dmg * k * R.fall(g, gone + t), x: x + cx * t, y: y + cy * t, a, part });
            stop = t;
            break;
          }
          hits.push({ f, d: p.dmg * k * R.fall(g, gone + t) * (wall ? g.breach : 1), x: x + cx * t, y: y + cy * t, a, part });
          if (!first) first = { f, x: x + cx * t, y: y + cy * t, a };
          if (g.carry && hits.length === 1 && p.np === 1 && g.carry.length) {
            const [n, d, fan] = g.carry;
            for (let c = 0; c < n; c++)
              more.push({ x: x + cx * t, y: y + cy * t, a: a + ((-fan + (2 * fan * (c + 0.5)) / n) * Math.PI) / 180, d, f });
          }
          if (!g.pierce) {
            stop = t;
            break;
          }
          k *= g.pierce;
        }
        if (stop !== null) {
          pts.push([x + cx * stop, y + cy * stop]);
          end = 'foe';
          break;
        }
        x += cx * far;
        y += cy * far;
        gone += far;
        pts.push([x, y]);
        if (!w) break;
        end = 'wall';
        if (left > 0) {
          left--;
          k *= g.bounceKeep;
          a = w.n[0] ? Math.PI - a : -a;
          x += w.n[0] * 1e-4;
          y += w.n[1] * 1e-4;
          if (g.bend) {
            // after the wall the arrow bends a few degrees to the nearest enemy it can see
            let best = null,
              by = (g.bend * Math.PI) / 180;
            for (const f of this.foes) {
              if (f.hp <= 0 || !sees(this.walls, { x, y }, f)) continue;
              const q = Math.atan2(f.y - y, f.x - x) - a,
                z = Math.atan2(Math.sin(q), Math.cos(q));
              if (Math.abs(z) < by) {
                by = Math.abs(z);
                best = z;
              }
            }
            if (best !== null) a += best;
          }
          end = 'air';
          continue;
        }
        if (thin) {
          thin = 0;
          k *= g.wallPierce;
          // out on the other side
          const q = w.w,
            tx = cx > 0 ? (q.x1 - x) / cx : cx < 0 ? (q.x0 - x) / cx : Infinity,
            ty = cy > 0 ? (q.y1 - y) / cy : cy < 0 ? (q.y0 - y) / cy : Infinity,
            out = Math.min(tx, ty) + 1e-3;
          x += cx * out;
          y += cy * out;
          gone += out;
          pts.push([x, y]);
          end = 'air';
          continue;
        }
        break;
      }
      // what comes out behind the first enemy
      for (const m of more) {
        const cx = Math.cos(m.a),
          cy = Math.sin(m.a),
          w = meetWall(this.walls, m.x, m.y, cx, cy, 8);
        let t = w ? w.t : 8,
          b = null;
        for (const f of this.foes) {
          if (f === m.f || f.hp <= 0) continue;
          const dx = f.x - m.x,
            dy = f.y - m.y,
            q = dx * cx + dy * cy;
          if (q > 0 && q < t && Math.abs(dx * cy - dy * cx) < f.r) {
            t = q;
            b = f;
          }
        }
        m.to = [m.x + cx * t, m.y + cy * t];
        if (b) hits.push({ f: b, d: m.d, x: m.to[0], y: m.to[1], a: m.a, part: 9 });
      }
      return { pts, hits, more, end, first, a, dry, dmg: p.dmg, fat: p.fat || 0 };
    }
    // what one pull towards an angle would do, for the soldier who aims by himself
    worth(g, aim) {
      const st = this.state(),
        got = new Map(),
        ps = R.pellets(g, aim, { ...st, run: Math.min(st.run, 3) }, () => 0.5);
      let v = 0;
      for (const p of ps) {
        p.x += this.me.x;
        p.y += this.me.y;
        for (const h of this.trace(g, p, true).hits) got.set(h.f, (got.get(h.f) || 0) + (h.d || h.shut * 0.5 || 0) * (h.f.car ? g.toCar : 1));
      }
      for (const [f, d] of got) {
        const q = Math.min(d, g.cap, f.hp);
        v += q + (q >= f.hp ? 40 : 0) + 8 / (1 + Math.hypot(f.x - this.me.x, f.y - this.me.y)) + (f === this.last ? 6 : 0);
      }
      return v;
    }
    state() {
      const u = this.gun;
      return {
        fresh: u.fresh,
        left: u.left,
        run: u.run,
        still: Math.hypot(this.me.vx, this.me.vy) < 0.3,
        gold: u.gold === undefined ? undefined : u.fill === u.gold,
      };
    }
    // where he would aim: straight at people, between two of them, or by way of a wall if his shots bounce
    choose() {
      const own = T.choose(this);
      if (own !== undefined) return own;
      const g = this.now(false),
        me = this.me,
        live = this.foes.filter((f) => f.hp > 0),
        A = [],
        to = (x, y) => Math.atan2(y - me.y, x - me.x);
      for (const f of live) A.push([to(f.x, f.y), sees(this.walls, me, f) || g.wallPierce ? 1 : 0]);
      if (g.lines.length > 1 || g.fan > 5) for (let i = 0; i < live.length; i++) for (let j = 0; j < i; j++) A.push([(A[i][0] + A[j][0]) / 2, 1]);
      // a gun with several barrels: put any one of them on somebody
      if (g.lines.length > 1)
        for (const l of g.lines)
          for (const f of live)
            A.push([to(f.x, f.y) - ((Math.abs(l[0]) < 45 ? l[0] * g.gap : l[0]) * Math.PI) / 180, sees(this.walls, me, f) ? 1 : 0]);
      if (g.bounce) {
        const sides = this.walls.flatMap((w) => [
            [0, w.x0],
            [0, w.x1],
            [1, w.y0],
            [1, w.y1],
          ]),
          flip = (p, s) => (s[0] ? [p[0], 2 * s[1] - p[1]] : [2 * s[1] - p[0], p[1]]);
        for (const f of live)
          for (const s of sides) {
            const p = flip([f.x, f.y], s);
            A.push([to(...p), 1]);
            if (g.bounce > 1) for (const q of sides) if (q !== s) A.push([to(...flip(p, q)), 1]);
          }
      }
      let best = null,
        bv = 4;
      for (const [a, ok] of A) {
        if (!ok) continue;
        const v = this.worth(g, a);
        if (v > bv) {
          bv = v;
          best = a;
        }
      }
      if (best !== null) this.lookAt(best);
      return best;
    }
    // the spot he aims at: the enemy closest to that direction
    lookAt(a) {
      let q = 0.2,
        at = null;
      for (const f of this.foes) {
        if (f.hp <= 0) continue;
        const d = Math.atan2(f.y - this.me.y, f.x - this.me.x) - a,
          z = Math.abs(Math.atan2(Math.sin(d), Math.cos(d)));
        if (z < q) {
          q = z;
          at = f;
        }
      }
      this.point = at ? [at.x, at.y] : [this.me.x + Math.cos(a) * 8, this.me.y + Math.sin(a) * 8];
    }
    hurt(f, d, why, a) {
      if (f.car) d *= why === 'blast' ? 1 : this.g.toCar;
      const q = Math.min(d * (f.mark > this.t ? 1 + (f.markBy || (this.g.mark ? this.g.mark[0] : 0)) : 1), f.hp);
      if (f.markBy && f.mark > this.t) d = q; // the marks of round 2 count for the shooter as well
      if (why !== 'shot' && why !== 'wall') this.sum.trick = (this.sum.trick || 0) + q;
      f.hp -= d;
      f.hit = this.t;
      this.sum.damage += q;
      if (f.hp <= 0.01 && !f.dead) {
        f.dead = this.t;
        f.fall = a ?? this.me.aim;
        f.hp = 0;
        this.sum.kills++;
        if (this.sum.first === null) this.sum.first = this.t;
        this.fx.push({ kind: 'down', t: this.t, x: f.x, y: f.y });
        T.kill(this, f, d);
        if (this.onKill) this.onKill(f);
      }
    }
    // damage that did not come out of the barrel just now: a wire, a mine, a pellet on its way home
    harm(f, d, a, more, why = 'trick') {
      if (f.hp <= 0) return;
      if (a !== undefined && this.guards(f, a) && !this.g.breach) return this.clang(f, d, a);
      this.fx.push({
        kind: 'hurt',
        t: this.t,
        x: f.x,
        y: f.y,
        n: Math.round(Math.min(d * (f.car ? (why === 'blast' ? 1 : this.g.toCar) : 1), f.hp)),
        id: f.id,
      });
      if (more) this.touch(this.g, f, a);
      this.last = f;
      this.hurt(f, d, why, a);
    }
    // what a hit does besides damage: cold, a shove, a mark
    touch(g, f, a) {
      if (g.slow) {
        f.cold = f.coldT > this.t ? Math.min(g.slow[2], f.cold + 1) : 1;
        f.coldT = this.t + g.slow[1];
        f.slow = (g.slow[0] * f.cold) / g.slow[2];
      }
      if (g.push) this.fling(f, a, g.push);
    }
    shoot(hold) {
      let g = this.now(hold);
      const u = this.gun,
        me = this.me;
      if (g.loads) g = T.load(this, g);
      if (T.shoot(this, g)) return this.clock(g, 0);
      const st = this.state(),
        ps = R.pellets(g, me.aim, st, this.rand),
        got = new Map(),
        cnt = new Map(),
        rays = [];
      const more = g.settle && u.stand >= g.settle[1] ? 1 + g.settle[0] : 1;
      let extra = 0,
        off = 0;
      for (const p of ps) {
        p.x += me.x;
        p.y += me.y;
        p.dmg *= more;
        T.pellet(this, g, p);
        const o = this.trace(g, p);
        rays.push(o);
        extra += o.pts.length - 2 + o.more.length;
        for (const h of o.hits) {
          if (h.shut !== undefined) {
            this.clang(h.f, h.shut, h.a);
            continue;
          }
          got.set(h.f, (got.get(h.f) || 0) + h.d);
          cnt.set(h.f, (cnt.get(h.f) || 0) + 1);
          h.f.from = h.a;
          if (h.part) off++;
        }
      }
      T.rays(this, g, rays, got, cnt);
      const jump = [];
      if (g.blast)
        for (const f of this.foes)
          if (f.hp > 0 && Math.hypot(f.x - me.x, f.y - me.y) < g.blast[1] + BODY && sees(this.walls, me, f))
            got.set(f, (got.get(f) || 0) + g.blast[0]);
      if (g.third)
        for (const [f] of [...got])
          if ((cnt.get(f) || 0) >= 2) {
            f.n3 = (f.n3 || 0) + 1;
            if (f.n3 % (g.nth || 3) === 0) {
              got.set(f, got.get(f) + g.third);
              this.fx.push({ kind: 'pop', t: this.t, x: f.x, y: f.y });
            }
          }
      if (g.splash)
        for (const o of rays) {
          const at = o.end === 'air' ? null : o.pts[o.pts.length - 1];
          if (!at) continue;
          this.fx.push({ kind: 'burst', t: this.t, x: at[0], y: at[1], r: g.splashR });
          const far = R.fall(g, Math.hypot(at[0] - me.x, at[1] - me.y));
          for (const f of this.foes) {
            const q = Math.max(0, Math.hypot(f.x - at[0], f.y - at[1]) - BODY);
            const back = { x: at[0] - Math.cos(o.a) * 0.05, y: at[1] - Math.sin(o.a) * 0.05 };
            if (f.hp > 0 && q < g.splashR && sees(this.walls, back, f)) got.set(f, (got.get(f) || 0) + far * g.splash * (1 - (0.5 * q) / g.splashR));
          }
        }
      const every = g.every ? (u.shots + 1) % g.every === 0 : true;
      if (g.chain && every && got.size) {
        const total = ps.length,
          one = [...got].sort((a, b) => b[1] - a[1]).find(([f]) => (cnt.get(f) || 0) >= Math.min(3, total * 0.4));
        let from = one && one[0];
        for (let j = 0; from && j < g.chainN; j++) {
          let b = null,
            bd = g.chainR;
          for (const f of this.foes)
            if (f !== from && f.hp > 0 && (g.chainAll || !got.has(f))) {
              const q = Math.hypot(f.x - from.x, f.y - from.y);
              if (q < bd && sees(this.walls, from, f)) {
                bd = q;
                b = f;
              }
            }
          if (!b) break;
          got.set(b, (got.get(b) || 0) + g.chain * g.chainK ** j);
          jump.push([from.x, from.y, b.x, b.y]);
          from = b;
          extra++;
        }
      }
      if (g.stay)
        for (const f of this.foes) {
          const d = got.get(f);
          if (d) got.set(f, d * (1 + g.stay[0] * Math.min(g.stay[1], f.row || 0)));
          f.row = d ? (f.row || 0) + 1 : 0;
        }
      T.got(this, g, got, cnt);
      let two = 0;
      for (const [f, d] of got) {
        const q = Math.min(d, g.cap),
          a = f.from ?? Math.atan2(f.y - me.y, f.x - me.x);
        two++;
        f.took = [this.t, q];
        this.fx.push({ kind: 'hurt', t: this.t, x: f.x, y: f.y, n: Math.round(Math.min(q * (f.car ? g.toCar : 1), f.hp)), id: f.id });
        if (g.mark && u.fresh) f.mark = this.t + g.mark[1];
        this.touch(g, f, a);
        this.last = f;
        this.hurt(f, q, 'shot', a);
        f.from = undefined;
      }
      this.fx.push({
        kind: 'shot',
        t: this.t,
        rays: rays.map((o) => ({ pts: o.pts, end: o.end, fat: o.fat, more: o.more.map((m) => [m.x, m.y, m.to[0], m.to[1]]) })),
        jump,
        a: me.aim,
        x: me.x,
        y: me.y,
        dmg: g.dmg,
        n: ps.length,
        run: u.run,
        no: u.shots,
        lines: g.lines,
        gap: g.gap,
        blast: g.blast ? g.blast[1] : 0,
        load: g.load,
      });
      T.after(this, g, rays, got);
      if (got.size) this.sum.hits++;
      this.sum.extra += extra;
      this.sum.bounced = (this.sum.bounced || 0) + off;
      return this.clock(g, two);
    }
    // the same clock as in rules.js: how long until the next shot
    clock(g, two) {
      const u = this.gun,
        beat = R.beatOf(g, u.left, u.run);
      this.sum.shots++;
      u.shots++;
      u.fill++;
      u.run++;
      u.idle = 0;
      if (u.run >= g.firstN) u.fresh = false;
      u.left -= g.eat;
      if (g.heat) {
        u.heat += g.heat;
        if (u.heat >= 0.999) {
          u.wait = beat * 0.5 + g.cool;
          u.load = u.loadAll = g.cool;
          u.hot = true;
          u.heat = 0;
          u.run = 0;
        } else u.wait = beat;
        u.left = g.mag;
      } else if (u.left < g.eat) this.reload(g, false);
      else if (g.burst > 1) u.wait = u.shots % g.burst ? g.burstBeat : g.burstRest;
      else u.wait = g.twoFree && two > 1 ? Math.max(0.15, beat * (g.twoFree % 1)) : beat;
      if (g.mag > 90 && !g.heat) {
        // one round a time: the wait is the reload, with the same bar
        u.load = u.loadAll = u.wait;
        u.single = 1;
        this.plan(g);
        T.reload(this, g, 0);
      }
      T.clock(this, g);
      return two;
    }
    reload(g, full) {
      const u = this.gun,
        room = g.mag - Math.max(0, u.left),
        back = g.swap || full ? room : Math.min(room, Math.max(g.loadBy, g.eat, 2)),
        time = g.swap || g.load0 + g.load1 * Math.ceil(back / g.loadBy);
      u.load = u.loadAll = time;
      u.wait = (full ? 0 : g.beat * 0.5) + time;
      u.back = Math.max(0, u.left) + back;
      u.run = 0;
      u.hot = false;
      this.plan(g);
      T.reload(this, g, Math.max(0, u.left));
    }
    step(dt, input = {}) {
      this.t += dt;
      const me = this.me,
        u = this.gun,
        g = this.g;
      if (me.dead) {
        // down for a moment, and then he starts again where he began
        if (this.t - me.dead > 1.4) {
          Object.assign(me, { dead: 0, hp: 100, x: 0, y: 0, px: 0, py: 0, safe: this.t + 0.8 });
          this.things = this.things.filter((o) => o.kind !== 'theirs');
        } else input = { move: [0, 0], aim: me.aim, fire: false };
      }
      // the shooter walks
      const want = input.move || [0, 0],
        len = Math.hypot(...want) || 1,
        slow = u.idle < 0.4 ? 0.75 : 1,
        sp = RUN * g.move * slow * T.speed(this);
      me.vx = (want[0] / len) * sp;
      me.vy = (want[1] / len) * sp;
      me.x += me.vx * dt;
      me.y += me.vy * dt;
      if (me.px || me.py) {
        // his own gun throws him
        const m = Math.min(1, dt * 14);
        me.x += me.px * m;
        me.y += me.py * m;
        me.px *= 1 - m;
        me.py *= 1 - m;
        if (Math.hypot(me.px, me.py) < 0.05) me.px = me.py = 0;
      }
      this.push(me);
      const moving = Math.hypot(me.vx, me.vy) > 0.3;
      me.walk += Math.hypot(me.vx, me.vy) * dt;
      u.stand = moving ? 0 : u.stand + dt;
      if (moving && g.runLoad && u.left < g.mag) {
        u.miles += dt * g.runLoad;
        if (u.miles >= 1) {
          u.miles = 0;
          u.left++;
        }
      }
      // aim
      let to = input.aim,
        fire = input.fire;
      if (to === undefined) {
        this.think = (this.think || 0) - dt;
        if (this.think <= 0) {
          this.goal = this.choose();
          this.think = u.wait > 0.1 ? Math.min(0.1, u.wait - 0.1) : 0; // with a round (nearly) ready he looks again every step
        }
        to = this.goal;
        fire = to !== null && to !== undefined;
      }
      if (input.point) this.point = input.point;
      this.auto = input.aim === undefined;
      this.trigger = !!fire;
      const edge = input.reload && !this.pressing;
      this.pressing = !!input.reload;
      if (edge && u.load > 0 && !u.tried && !g.heat && !u.noTap) this.tap(g);
      else if (this.auto && u.plan && u.load > 0 && !u.tried && 1 - u.load / u.loadAll >= u.plan) this.tap(g);
      if ((g.mag > 90 ? edge : input.reload) && u.wait <= 0 && !g.heat && u.left < (g.mag > 90 ? 1e9 : g.mag))
        T.press(this, g) || (g.mag > 90 ? 0 : this.reload(g, true));
      if (!this.auto && fire && u.back && !g.swap && u.wait > 0) {
        // shell by shell: pull the trigger and you stop with what is already in it
        const n = Math.floor((u.loadAll - u.load - g.load0) / g.load1) * g.loadBy;
        if (n >= Math.max(1, g.eat)) {
          u.back = Math.min(u.back, Math.max(0, u.left) + n);
          u.wait = u.load = 1e-9;
        }
      }
      T.step(this, dt, input);
      if (to !== null && to !== undefined) {
        const d = Math.atan2(Math.sin(to - me.aim), Math.cos(to - me.aim)),
          m = TURN * dt;
        me.aim += Math.abs(d) < m ? d : Math.sign(d) * m;
        if (Math.abs(d) > m) fire = input.aim !== undefined && fire;
      }
      // the gun
      u.idle += dt;
      if (u.wait > 0) {
        u.wait -= dt;
        u.load = Math.max(0, u.load - dt);
        if (u.wait <= 0 && u.single) {
          u.single = 0;
          T.loaded(this, g);
        }
        if (u.wait <= 0 && u.back) {
          u.left = u.back;
          u.fresh = u.left >= g.mag;
          u.back = 0;
          T.loaded(this, g);
        }
        if (u.wait <= 0) u.hot = false;
      }
      const must = T.must(this); // a trick that fires whether the trigger is down or not
      if ((fire || must) && u.wait <= 0) {
        const q = this.now(input.hold);
        if (u.up < q.raise - 1e-6) {
          if (!u.up) u.spin = q.spool || 0;
          u.up += dt;
        } else if (u.spin > 0) u.spin -= dt;
        else if (must || !T.waits(this)) this.shoot(input.hold);
      } else if (!fire) {
        if (u.idle > 0.35) u.run = 0;
        if (u.idle > LOWER) {
          u.up = Math.max(0, u.up - dt * 2);
          if (g.mag <= 90 && u.wait <= 0 && u.left < g.mag && !g.heat && !u.back) this.reload(g, true);
        }
        if (g.heat && u.idle > 1) u.heat = Math.max(0, u.heat - dt * 0.4);
      }
      // the enemies
      for (const f of this.foes) {
        if (f.dead) continue;
        if (f.air && f.air <= this.t) {
          f.air = 0;
          f.z = 0;
          f.r = BODY;
          T.landed(this, f);
          if (f.dead) continue;
        }
        const k = !this.free(f) ? 0 : Math.min(f.coldT > this.t ? 1 - f.slow : 1, f.tripT > this.t ? 1 - f.trip : 1);
        let vx = 0,
          vy = 0;
        if ((this.mode === 'run' || f.car) && f.path) {
          if (f.stop > 0) f.stop -= dt;
          else {
            const p = f.path[f.leg],
              dx = p[0] - f.x,
              dy = p[1] - f.y,
              d = Math.hypot(dx, dy);
            if (d < 0.15) {
              f.leg = 1 - f.leg;
              f.stop = 0.4 + this.place() * 0.5;
            } else {
              const v = f.car ? CAR.speed : RUN;
              vx = (dx / d) * v * k;
              vy = (dy / d) * v * k;
            }
          }
        } else if (this.mode === 'fight' && f.post) {
          // he stays near his spot and shifts from one leg to the other
          vx = (f.post[0] + Math.sin(this.t * 1.7 + f.id) * 0.5 - f.x) * 2 * k;
          vy = (f.post[1] - f.y) * 2 * k;
        } else if (this.mode === 'come' || this.mode === 'shield') {
          // through the door or round the corner first, then straight at you, a bit slower than a sprint
          const S = this.scene,
            goal = S.gate && f.y > S.gate[1] - 0.6 ? S.gate : S.turn && f.x > 1.2 ? S.turn : null,
            tx = goal ? goal[0] : me.x + (f.slot - 2) * 0.35,
            ty = goal ? (S.gate && Math.abs(f.x - goal[0]) < 0.3 ? 5 : goal[1]) : me.y + 1.6,
            dx = tx - f.x,
            dy = ty - f.y,
            d = Math.hypot(dx, dy);
          const v = RUN * (this.mode === 'shield' ? (f.shield > 0 ? 0.3 : 0.6) : 0.6);
          if (d > 0.2) {
            vx = (dx / d) * v * k;
            vy = (dy / d) * v * k;
          }
          if (f.y < me.y + 1.9 && f.y > me.y - 0.5 && Math.abs(f.x - me.x) < 1.4 && !goal && this.free(f)) {
            f.dead = this.t;
            f.away = true;
            this.sum.reached = (this.sum.reached || 0) + 1;
          }
        }
        const p = Math.hypot(f.px, f.py);
        if (p > 0.01) {
          // a push lasts a sixth of a second
          const m = Math.min(1, dt * 14),
            ox = f.x,
            oy = f.y;
          f.x += f.px * m;
          f.y += f.py * m;
          f.px *= 1 - m;
          f.py *= 1 - m;
          if (this.push(f) && g.wallHit && Math.hypot(f.x - ox, f.y - oy) < p * m * 0.7) {
            f.px = f.py = 0;
            this.fx.push({ kind: 'pop', t: this.t, x: f.x, y: f.y });
            this.hurt(f, g.wallHit, 'wall');
          }
          T.shoved(this, f);
        }
        f.x += vx * dt;
        f.y += vy * dt;
        if (f.peg && f.peg[3] > this.t) {
          // on a short leash: he can turn around his peg, not leave it
          const lx = f.x - f.peg[0],
            ly = f.y - f.peg[1],
            l = Math.hypot(lx, ly);
          if (l > f.peg[2]) {
            f.x = f.peg[0] + (lx / l) * f.peg[2];
            f.y = f.peg[1] + (ly / l) * f.peg[2];
          }
        }
        f.v = Math.hypot(vx, vy);
        f.walk += f.v * dt;
        if (f.dance > this.t) f.dir += dt * 11;
        else if (f.air > this.t) {
          f.dir += dt * 1.6;
          f.z = Math.min(1.7, f.z ? f.z + dt * 2.6 : 0.05);
        } else if (f.turned > this.t) f.dir = Math.atan2(f.y - me.y, f.x - me.x);
        else if (f.shield > 0) {
          // the man behind the shield turns slowly, so you can get around him
          const d = Math.atan2(me.y - f.y, me.x - f.x) - f.dir,
            z = Math.atan2(Math.sin(d), Math.cos(d));
          f.dir += Math.sign(z) * Math.min(Math.abs(z), dt * 2.2);
        } else if (f.car) f.dir = f.v > 0.2 ? Math.atan2(vy, vx) : f.dir;
        else f.dir = f.v > 0.2 && this.mode !== 'fight' ? Math.atan2(vy, vx) : Math.atan2(me.y - f.y, me.x - f.x);
        if (this.mode === 'fight') this.shootsBack(f, dt);
        this.push(f);
      }
      for (let i = this.foes.length - 1; i >= 0; i--) {
        const f = this.foes[i];
        if (f.dead && (f.away || this.t - f.dead > 1.3)) {
          this.foes.splice(i, 1);
          if (this.again) this.spawn(f.slot, true);
        }
      }
      if (this.fx.length > 160) this.fx = this.fx.filter((e) => this.t - e.t < 4);
    }
    // the enemy's side of a fight: he looks, he shoots a round about once a second, and after eight he loads
    shootsBack(f, dt) {
      const me = this.me,
        t = this.t;
      if (me.dead || !this.free(f) || f.quiet > t || t - f.born < 0.4) return void (f.look = 0);
      const bait = T.bait(this, f),
        at = bait || (me.hidden > t ? null : me);
      if (f.turned > t) {
        const o = this.foes
          .filter((z) => z !== f && z.hp > 0 && sees(this.walls, f, z))
          .sort((a, b) => Math.hypot(a.x - f.x, a.y - f.y) - Math.hypot(b.x - f.x, b.y - f.y))[0];
        if (t > f.next) {
          f.next = t + THEIRS.beat * 0.6;
          this.foeShot(f, o || f, o ? undefined : f.dir);
        }
        return;
      }
      if (!at || !sees(this.walls, f, at) || f.blind > t) return void (f.look = 0);
      f.look = (f.look || 0) + dt;
      if (f.look < THEIRS.look || t < f.next) return;
      if (f.rounds <= 0) {
        f.rounds = THEIRS.mag;
        this.quiet(f, THEIRS.load);
        this.fx.push({ kind: 'dry', t, x: f.x, y: f.y });
        return;
      }
      f.rounds--;
      f.next = t + THEIRS.beat + this.place() * THEIRS.more;
      this.foeShot(f, at);
    }
    push(o) {
      let hit = false;
      for (const w of this.walls) {
        const nx = Math.max(w.x0, Math.min(o.x, w.x1)),
          ny = Math.max(w.y0, Math.min(o.y, w.y1)),
          dx = o.x - nx,
          dy = o.y - ny,
          d = Math.hypot(dx, dy);
        if (d < 0.38) {
          hit = true;
          if (d > 1e-6) {
            o.x = nx + (dx / d) * 0.38;
            o.y = ny + (dy / d) * 0.38;
          } else o.y = w.y0 - 0.38;
        }
      }
      return hit;
    }
  }
  World.id = 0;
  root.RANGE = { World, SCENES, MODES, THEIRS, SHIELD, CAR, RUN, meetWall, sees };
  T.use(root.RANGE);
  if (node) module.exports = root.RANGE;
})(typeof self !== 'undefined' ? self : globalThis);
