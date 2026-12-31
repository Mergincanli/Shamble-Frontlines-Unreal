// Draws what the tricks of tricks.js leave in the street: pellets, balls, wires, moles, snakes, coins, shadows. Adds to the View of view.js.
// Everything has a thick outline and one clear shape, so it reads from the game camera. Metres go through see(), line widths are in points of the 1920 frame.
(function (root) {
  const V = root.VIEW.View.prototype,
    TEAM = root.VIEW.TEAM,
    PI = Math.PI,
    INK = '#1b1512',
    GOLD = '#ffcf3a',
    RED = '#e0301e',
    STEEL = '#8d949e',
    DARK = '#3b3f45',
    EARTH = '#8a6a48',
    EARTH2 = '#b08d63',
    PAPER = '#f4eddb';
  // the chambers of the wild wheel, each its own colour
  const LOAD = {
    plain: { shot: '#f4eddb', glow: '#ffffff' },
    big: { shot: '#ff5a3c', glow: '#ffd9b0' },
    pair: { shot: '#ffcf3a', glow: '#fff3b8' },
    push: { shot: '#4f8df5', glow: '#dbe8ff' },
    through: { shot: '#7fd8ff', glow: '#eafcff' },
    burst: { shot: '#ff8a2a', glow: '#ffe2b0' },
    gold: { shot: '#ffcf3a', glow: '#fff3b8' },
    // the twelve of the roulette
    boom: { shot: '#ff8a2a', glow: '#ffe2b0' },
    glove: { shot: '#e0301e', glow: '#ffd9c9' },
    flag: { shot: '#f4eddb', glow: '#ffffff' },
    swap: { shot: '#4f8df5', glow: '#dbe8ff' },
    balloon: { shot: '#ff8fc0', glow: '#ffe6f1' },
    split: { shot: '#ffcf3a', glow: '#fff3b8' },
    dance: { shot: '#7bd35c', glow: '#e6ffd9' },
    boomerang: { shot: '#c9803a', glow: '#ffe0b8' },
    rubber: { shot: '#c566b2', glow: '#ffe3fa' },
    kick: { shot: '#ff5a3c', glow: '#ffd9b0' },
    glue: { shot: '#7fd8ff', glow: '#eafcff' },
  };
  Object.assign(V, {
    // a round thing, `r` in metres but never smaller than a few points
    dot(x, y, z, r, fill, ink = 2.6, least = 3.4) {
      const c = this.see(x, y, z),
        q = this.x,
        p = Math.max(least * this.k, r * c[2]);
      q.beginPath();
      q.arc(c[0], c[1], p, 0, 7);
      if (ink) {
        q.lineWidth = ink * 2 * this.k;
        q.strokeStyle = INK;
        q.stroke();
      }
      q.fillStyle = fill;
      q.fill();
      return [c[0], c[1], p];
    },
    // a streak from one spot to another, with its outline
    streak(a, b, z, color, w, glow) {
      const p = this.see(a[0], a[1], z),
        q = this.see(b[0], b[1], z);
      this.line(p, q, INK, (w + 4.4) * this.k);
      this.line(p, q, color, w * this.k);
      if (glow) this.line(p, q, glow, w * 0.36 * this.k);
    },
    // a ring that lies on the street
    lie(x, y, r, color, w, dash) {
      const q = this.x;
      if (dash) q.setLineDash(dash.map((d) => d * this.k));
      this.ring(x, y, r, color, w);
      q.setLineDash([]);
    },
    // a flat box on the street that points somewhere
    slab(x, y, a, l, w, z, fill, ink = 2.6) {
      const c = Math.cos(a),
        s = Math.sin(a),
        p = [
          [-l, -w],
          [l, -w],
          [l, w],
          [-l, w],
        ].map(([f, q]) => this.see(x + (c * f - s * q) / 2, y + (s * f + c * q) / 2, z));
      this.poly(p, fill, INK, ink * 1.6);
      return p;
    },
    path(pts, z, color, w, ink) {
      if (pts.length < 2) return;
      const q = this.x,
        p = pts.map((m) => this.see(m[0], m[1], z));
      q.lineCap = q.lineJoin = 'round';
      for (const [c, k] of ink
        ? [
            [INK, w + ink],
            [color, w],
          ]
        : [[color, w]]) {
        q.strokeStyle = c;
        q.lineWidth = Math.max(1, k * this.k);
        q.beginPath();
        p.forEach((m, i) => (i ? q.lineTo(m[0], m[1]) : q.moveTo(m[0], m[1])));
        q.stroke();
      }
    },
    fade(a, f) {
      const was = this.x.globalAlpha;
      this.x.globalAlpha = was * Math.max(0, Math.min(1, a));
      f();
      this.x.globalAlpha = was;
    },
    blink: (t, n = 3) => (t * n) % 1 < 0.5,

    // ---- on the street, before the people
    low(W, o, T) {
      for (const m of root.VIEW.MORE) if (m.low) m.low.call(this, W, o, T);
      const age = W.t - o.t,
        t = W.t;
      switch (o.kind) {
        case 'pellet':
          if (!o.f) this.dot(o.x, o.y, 0.05, 0.075, T.shot, 2.2);
          break;
        case 'ball': {
          // everybody sees where it is going to open
          const r = o.g.splashR || 1.6;
          this.fade(0.85, () => this.lie(o.to[0], o.to[1], r, RED, 4, [12, 9]));
          this.fade(0.35, () => this.dot(o.x, o.y, 0, 0.14, INK, 0));
          break;
        }
        case 'sleeper': {
          const on = o.lit ? this.blink(t, 14) : this.blink(age, 1.6);
          this.lie(o.x, o.y, o.g.sleep[1], o.lit ? RED : 'rgba(224,48,30,.55)', o.lit ? 6 : 3, o.lit ? null : [6, 10]);
          this.dot(o.x, o.y, 0.06, 0.24, DARK, 3);
          for (let i = 0; i < 6; i++) this.dot(o.x + Math.cos(i * 1.047) * 0.25, o.y + Math.sin(i * 1.047) * 0.25, 0.06, 0.055, STEEL, 1.6, 2);
          this.dot(o.x, o.y, 0.16, 0.1, on ? '#ff5a3c' : '#7c1111', 2);
          break;
        }
        case 'wire': {
          const slack = age < 0.35 ? 1 - age / 0.35 : 0,
            left = o.until - t,
            hot = o.hit !== undefined && t - o.hit < 0.16,
            n = 8,
            p = [];
          for (let i = 0; i <= n; i++) {
            const u = i / n,
              s = Math.sin(u * PI) * slack * 0.5 + (hot ? Math.sin(u * PI * 3 + t * 90) * 0.12 : 0);
            p.push([o.a[0] + (o.b[0] - o.a[0]) * u + s, o.a[1] + (o.b[1] - o.a[1]) * u]);
          }
          this.fade(left < 0.6 ? left / 0.6 : 1, () => {
            this.fade(0.25, () => this.path(p, 0, INK, 5));
            this.path(p, 0.55, hot ? '#fff' : o.barb ? '#d8d2c4' : '#eafcff', hot ? 6 : 3.4, 4);
            const l = Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]);
            if (o.barb)
              for (let d = 0.25; d < l; d += 0.42) {
                const c = this.see(o.a[0] + ((o.b[0] - o.a[0]) * d) / l, o.a[1] + ((o.b[1] - o.a[1]) * d) / l, 0.55);
                this.star(c[0], c[1], 11 * this.k, 4, PAPER, INK, d * 3, 0.3, 2);
              }
            else for (const e of [o.a, o.b]) this.dot(e[0], e[1], 0.55, 0.07, GOLD, 2.2);
          });
          break;
        }
        case 'scar':
          this.fade(1.2 - age, () => this.path(o.path, 0.02, EARTH, 9, 4));
          break;
        case 'furrow':
          this.fade(W.g.furrow ? (W.g.furrow[1] - age) * 2 : 0, () => {
            this.path(o.path, 0.02, EARTH, 30, 6);
            for (let i = 0; i < o.path.length; i++) {
              const s = i % 2 ? 0.2 : -0.2;
              this.dot(o.path[i][0] + s, o.path[i][1] + s * 0.4, 0.05, 0.11, EARTH2, 2);
            }
          });
          break;
        case 'mole': {
          const m = o.path.slice(-9);
          this.path([...m, [o.x, o.y]], 0.02, EARTH, 12, 5);
          this.lie(o.to[0], o.to[1], o.g.burrow[1], RED, 4, [12, 9]);
          for (let i = 0; i < 5; i++) {
            const a = i * 1.26 + Math.floor(t * 18) * 0.7;
            this.dot(o.x + Math.cos(a) * 0.3, o.y + Math.sin(a) * 0.26, 0.1 + (i % 3) * 0.12, 0.1, i % 2 ? EARTH2 : EARTH, 2.2);
          }
          this.dot(o.x, o.y, 0.14, 0.24, EARTH2, 3);
          break;
        }
        case 'magnet': {
          const r = o.g.swarm[3],
            left = W.g.swarmSaw ? 1 : 1 - age / o.g.swarm[0];
          this.lie(o.x, o.y, W.g.swarmSaw ? r * 0.62 : r, RED, left < 0.35 && this.blink(t, 10) ? 8 : 4, [12, 9]);
          break;
        }
        case 'leftover': {
          const g = W.g,
            lit = o.lit || (g.leftTurret && o.n > 0),
            on = this.blink(age, lit ? 9 : 2.2);
          if (o.v <= 0 && !g.leftTurret) this.lie(o.x, o.y, 1.4, 'rgba(224,48,30,.5)', 3, [6, 10]);
          const z = o.v > 0 ? 0.5 : 0.07,
            a = o.v > 0 ? t * 16 : o.a + 0.6;
          if (g.leftTurret && o.v <= 0) {
            for (const s of [0.5, 2.6, 4.4]) this.streak([o.x, o.y], [o.x + Math.cos(s) * 0.3, o.y + Math.sin(s) * 0.3], 0.12, DARK, 5);
            this.streak([o.x, o.y], [o.x + Math.cos(o.a) * 0.5, o.y + Math.sin(o.a) * 0.5], 0.34, STEEL, 6);
          }
          this.slab(o.x, o.y, a, 0.52, 0.24, z, '#a3271a');
          this.slab(o.x - Math.cos(a) * 0.17, o.y - Math.sin(a) * 0.17, a, 0.1, 0.25, z, GOLD, 1.4);
          this.dot(o.x + Math.cos(a) * 0.12, o.y + Math.sin(a) * 0.12, z + 0.08, 0.06 + Math.min(12, o.n) * 0.004, on ? '#ffe38a' : '#5a1712', 2);
          break;
        }
        case 'trap': {
          const c = this.see(o.x, o.y, 0.05);
          this.star(c[0], c[1], 0.42 * c[2], 9, STEEL, INK, 0.2, 0.66, 3.4);
          this.dot(o.x, o.y, 0.05, 0.2, DARK, 2.4);
          this.dot(o.x, o.y, 0.09, 0.07, this.blink(age, 2) ? '#ff5a3c' : '#7c1111', 1.6);
          break;
        }
        case 'junk':
          this.fade((2.5 - age) * 2, () => this.pistol(o.x, o.y, o.a, 0.06));
          break;
        case 'brass':
          this.fade(Math.min(1, (o.life - age) * 2), () => {
            const x = Math.cos(o.a) * 0.08,
              y = Math.sin(o.a) * 0.08;
            this.streak([o.x - x, o.y - y], [o.x + x, o.y + y], 0.04, this.blink(age + o.a, 2) ? '#ff8a2a' : RED, 6, '#ffe38a');
          });
          break;
        case 'stuck':
          this.dot(o.x, o.y, 1.05, 0.09, this.blink(age, 3) ? '#ff5a3c' : '#7c1111', 2.4);
          break;
      }
    },
    // ---- things that stand between the people: [how far away, draw]
    stand(W, o, T, all) {
      for (const m of root.VIEW.MORE) if (m.stand) m.stand.call(this, W, o, T, all);
      if (o.kind === 'barrel')
        all.push([
          o.y,
          () => {
            const f = [Math.cos(o.a), Math.sin(o.a)];
            if (W.g.plantTrip) {
              const w = root.RANGE.meetWall(W.walls, o.x, o.y, f[0], f[1], 14),
                l = w ? w.t : 14;
              this.path(
                [
                  [o.x, o.y],
                  [o.x + f[0] * l, o.y + f[1] * l],
                ],
                0.5,
                RED,
                2.4,
              );
            }
            for (const s of [0.9, 3, 5.1]) this.streak([o.x, o.y], [o.x + Math.cos(s) * 0.34, o.y + Math.sin(s) * 0.34], 0.2, DARK, 6);
            this.dot(o.x, o.y, 0.5, 0.13, GOLD, 2.6);
            this.streak([o.x - f[0] * 0.3, o.y - f[1] * 0.3], [o.x + f[0] * 0.62, o.y + f[1] * 0.62], 0.62, STEEL, 13, '#c6ccd4');
            // the pulls that are still in it
            for (let i = 0; i < o.left; i++) this.dot(o.x - 0.26 + i * 0.13, o.y - 0.36, 0, 0.045, GOLD, 1.6, 2.4);
          },
        ]);
      if (o.kind === 'spinner') all.push([o.y, () => this.pistol(o.x, o.y, o.a, 0.2)]);
      if (o.kind === 'ghost') {
        // one figure for every place, and only a puddle while you still stand on it
        if (all.some((q) => q[2] && Math.hypot(q[2].x - o.x, q[2].y - o.y) < 0.5)) return;
        const under = Math.hypot(o.x - W.me.x, o.y - W.me.y) < 0.7;
        all.push([o.y, () => (under ? this.lie(o.x, o.y, 0.5 + 0.06 * Math.sin(W.t * 9), INK, 8) : this.inkMan(W, o)), o]);
      }
    },
    pistol(x, y, a, z) {
      const c = Math.cos(a),
        s = Math.sin(a);
      this.streak([x - c * 0.06, y - s * 0.06], [x - c * 0.06 - s * 0.2, y - s * 0.06 + c * 0.2], z, '#a86c3e', 8);
      this.streak([x - c * 0.1, y - s * 0.1], [x + c * 0.34, y + s * 0.34], z, STEEL, 8, '#dfe4ea');
    },
    // the same soldier, made of ink
    inkMan(W, h) {
      const wait = Math.max(0, h.at - W.t),
        o = { x: h.x, y: h.y, aim: h.a, vx: 0, vy: 0, walk: 0 },
        B = this.body(o, W);
      this.fade(wait > 0 ? 0.55 + 0.35 * Math.max(0, 1 - wait) : 1, () => {
        this.lie(h.x, h.y, 0.42 + 0.05 * Math.sin(W.t * 9), INK, 9);
        for (const [, a, b, w] of B) {
          const p = this.see(...a),
            q = this.see(...b);
          this.line(p, [q[0] + 0.01, q[1]], PAPER, w * p[2] + 6.5 * this.k);
        }
        for (const [, a, b, w] of B) {
          const p = this.see(...a),
            q = this.see(...b);
          this.line(p, [q[0] + 0.01, q[1]], '#17120f', w * p[2] + 2.4 * this.k);
        }
      });
    },

    // ---- in the air, over everybody
    high(W, o, T) {
      for (const m of root.VIEW.MORE) if (m.high) m.high.call(this, W, o, T);
      const age = W.t - o.t,
        t = W.t,
        C = Math.cos(o.a || 0),
        Y = Math.sin(o.a || 0);
      switch (o.kind) {
        case 'pellet':
          if (o.f) this.dot(o.x, o.y, 1.15, 0.08, T.shot, 2.2);
          break;
        case 'home':
          this.streak([o.x - C * 0.9, o.y - Y * 0.9], [o.x, o.y], 1.1, T.shot, 6, T.glow);
          break;
        case 'ball': {
          const l = Math.hypot(o.to[0] - o.from[0], o.to[1] - o.from[1]) || 1,
            u = Math.min(1, Math.hypot(o.x - o.from[0], o.y - o.from[1]) / l),
            z = 0.9 + 4 * Math.min(2.4, l * 0.22) * u * (1 - u);
          const c = this.see(o.x - Math.cos(o.a) * 0.2, o.y - Math.sin(o.a) * 0.2, z + 0.14);
          this.star(c[0], c[1], 17 * this.k, 6, GOLD, INK, t * 20, 0.45, 2.4);
          this.dot(o.x, o.y, z, 0.17, o.bounce ? '#993486' : RED, 3);
          this.dot(o.x - 0.05, o.y + 0.05, z + 0.05, 0.045, '#ffd9c9', 0, 1.5);
          break;
        }
        case 'hung':
          this.dot(o.x, o.y, 1.25 + Math.sin(t * 6 + o.turn) * 0.04, 0.09, W.trick.golden ? GOLD : T.glow, 3);
          break;
        case 'theirs': {
          const S = o.mine ? T : TEAM[W.foeSide || 'allies'];
          this.streak([o.x - C * 0.7, o.y - Y * 0.7], [o.x, o.y], 1.2, S.light || S.shot, 7, '#fff');
          break;
        }
        case 'dart':
          this.streak([o.x - C * 0.8, o.y - Y * 0.8], [o.x, o.y], 1.2, T.shot, o.small ? 5 : 7, T.glow);
          break;
        case 'clip': {
          const c = this.see(o.x, o.y, 1.1);
          this.star(c[0], c[1], 26 * this.k, 4, '#f3f6f8', INK, t * 30, 0.36, 3.4);
          break;
        }
        case 'snake':
          this.snake(W, o);
          break;
        case 'magnet': {
          const n = Math.min(18, Math.ceil(o.n)),
            z = 1.15,
            c = this.see(o.x, o.y, o.f ? 2 : z),
            q = this.x,
            r = 0.3 * c[2];
          for (let i = 0; i < n; i++) {
            const a = t * (7 + (i % 3)) + (i * 2 * PI) / n,
              R = 0.7 + (i % 4) * 0.15,
              x = o.x + Math.cos(a) * R,
              y = o.y + Math.sin(a) * R;
            this.streak([x + Math.sin(a) * 0.2, y - Math.cos(a) * 0.2], [x, y], z + ((i % 3) - 1) * 0.12, T.shot, 5);
          }
          for (const [col, w] of [
            [INK, 0.62],
            [RED, 0.4],
          ]) {
            q.strokeStyle = col;
            q.lineWidth = r * w;
            q.lineCap = 'butt';
            q.beginPath();
            q.arc(c[0], c[1], r * 0.72, PI, 2 * PI);
            q.lineTo(c[0] + r * 0.72, c[1] + r * 0.8);
            q.moveTo(c[0] - r * 0.72, c[1]);
            q.lineTo(c[0] - r * 0.72, c[1] + r * 0.8);
            q.stroke();
          }
          break;
        }
        case 'coin': {
          const z = 1.5 + Math.sin(Math.min(1, age * 4) * 1.57) * 0.3,
            c = this.see(o.x, o.y, z),
            q = this.x,
            r = Math.max(9 * this.k, 0.17 * c[2]),
            w = Math.max(0.18, Math.abs(Math.cos(age * 13)));
          this.fade(0.35, () => this.dot(o.x, o.y, 0, 0.1, INK, 0));
          this.star(c[0], c[1], r * 2.1, 8, o.heads && W.g.coinFlip ? '#fff3b8' : 'rgba(255,243,184,.55)', null, t * 3, 0.42);
          q.beginPath();
          q.ellipse(c[0], c[1], r * w, r, 0, 0, 7);
          q.fillStyle = GOLD;
          q.fill();
          q.lineWidth = 4 * this.k;
          q.strokeStyle = INK;
          q.stroke();
          break;
        }
        case 'tossed':
          this.pistol(o.x, o.y, t * 22, 1.3);
          break;
      }
    },
    // the first round is its head, the rest is its tail
    snake(W, s) {
      const seg = s.seg.filter((q) => q.on && q.x !== undefined);
      if (!seg.length) return;
      const z = 0.75;
      if (s.coil) {
        for (const q of seg) this.streak([q.x - Math.cos(q.a) * 0.3, q.y - Math.sin(q.a) * 0.3], [q.x, q.y], z, GOLD, 12);
      } else {
        const at = seg.map((q) => s.L - q.born),
          lo = Math.max(0, Math.min(...at) - 0.7),
          hi = Math.max(...at);
        const p = s.path.filter((q, i) => q[2] >= lo && q[2] <= hi && (i % 2 === 0 || i === s.path.length - 1)).map((q) => [q[0], q[1]]);
        this.fade(0.3, () => this.path(p, 0, INK, 12));
        this.path(p, z, GOLD, 15, 7);
        for (let i = 3; i < p.length - 3; i += 4) this.dot(p[i][0], p[i][1], z, 0.05, '#7a4a28', 0, 3);
      }
      const h = seg.reduce((a, b) => (b.born < a.born ? b : a)),
        a = h.a || 0,
        c = Math.cos(a),
        d = Math.sin(a);
      this.streak([h.x, h.y], [h.x + c * 0.42, h.y + d * 0.42], z + 0.05, RED, 3);
      this.dot(h.x, h.y, z + 0.05, 0.2, GOLD, 3.4);
      this.dot(h.x + c * 0.14, h.y + d * 0.14, z + 0.05, 0.15, GOLD, 0);
      for (const q of [0.1, -0.1]) this.dot(h.x + c * 0.08 - d * q, h.y + d * 0.08 + c * q, z + 0.12, 0.035, INK, 0, 2.4);
    },

    // ---- what somebody carries because of a trick: pins, a name, stars, a rope to a peg
    onFoe(W, f) {
      for (const m of root.VIEW.MORE) if (m.foe) m.foe.call(this, W, f);
      if (f.dead) return;
      const t = W.t;
      if (f.peg && f.peg[3] > t && !f.peg[4]) {
        this.path(
          [
            [f.peg[0], f.peg[1]],
            [f.x, f.y],
          ],
          0.3,
          '#b98f5a',
          4,
          4,
        );
        this.dot(f.peg[0], f.peg[1], 0.05, 0.09, STEEL, 2.4);
      }
      if (f.pins)
        f.pins.slice(0, 9).forEach((_, i) => {
          this.dot(
            f.x + ((i % 3) - 1) * 0.15,
            f.y - 0.1,
            0.8 + Math.floor(i / 3) * 0.24,
            0.07,
            this.blink(t + i * 0.07, 3) ? '#ff5a3c' : '#a3271a',
            2.2,
            4,
          );
        });
      if (f.named) {
        const c = this.see(f.x, f.y, 2.2),
          n = f.named,
          s = 13 * this.k;
        for (let i = 0; i < n; i++) {
          const x = c[0] + (i - (n - 1) / 2) * s * 2.3;
          for (const [col, w] of [
            [INK, 11],
            [RED, 6],
          ]) {
            this.line([x - s * 0.7, c[1] - s * 0.7], [x + s * 0.7, c[1] + s * 0.7], col, w * this.k);
            this.line([x + s * 0.7, c[1] - s * 0.7], [x - s * 0.7, c[1] + s * 0.7], col, w * this.k);
          }
        }
      }
      if (f.held > t)
        for (let i = 0; i < 3; i++) {
          const a = t * 6 + i * 2.09,
            c = this.see(f.x + Math.cos(a) * 0.34, f.y + Math.sin(a) * 0.34, 1.95);
          this.star(c[0], c[1], 11 * this.k, 5, GOLD, INK, a, 0.45, 2);
        }
      if (f.seen > t && root.TRICKS.kit.sees(W, W.me, f)) this.lie(f.x, f.y, 0.62, '#fff', 4, [8, 7]);
    },

    // ---- short things: a rope, a spark, a wire that snaps
    trickFx(W, e, T) {
      for (const m of root.VIEW.MORE) if (m.fx) m.fx.call(this, W, e, T);
      const age = W.t - e.t,
        q = this.x;
      switch (e.kind) {
        case 'zap':
          if (age < 0.22) this.bolt(e.j, 1 - age / 0.22, Math.round(e.t * 60));
          break;
        case 'line':
          if (age < 0.16) {
            const k = 1 - age / 0.16;
            this.streak(e.a, e.b, 1.2, e.mind ? '#c566b2' : T.shot, 8 * k + 1, T.glow);
          }
          break;
        case 'tick':
          if (age < 0.12) {
            const c = this.see(e.x, e.y, 1);
            this.star(c[0], c[1], 15 * this.k * (1 - age * 5), 5, '#fff', INK, e.t * 9, 0.42, 2);
          }
          break;
        case 'let':
          if (age < 0.25) this.fade(1 - age * 4, () => this.lie(e.x, e.y, 0.4 + age * 9, T.glow, 7));
          break;
        case 'rope':
          if (age < 0.4) {
            const a = [e.x, e.y],
              b = [e.f.x, e.f.y];
            this.fade((0.4 - age) * 6, () => {
              this.path([a, b], 1.05, '#b98f5a', 6, 5);
              const c = this.see(e.f.x, e.f.y, 1.05);
              this.star(c[0], c[1], 17 * this.k, 4, STEEL, INK, 0.4, 0.4, 3);
            });
          }
          break;
        case 'knock':
          for (const d of [0, 0.16])
            if (age > d && age < d + 0.55) this.fade((d + 0.55 - age) * 2, () => this.lie(e.x, e.y, (age - d) * 1.8 * e.r, '#fff', 5));
          break;
        case 'snap':
          if (age < 0.26) this.streak(e.a, e.b, 0.6 + age, '#fff', 9 * (1 - age * 3.6));
          break;
        case 'shape':
          if (age < 0.5) {
            const p = e.pts.map((m) => this.see(m[0], m[1], 0.3));
            this.fade(0.75 * (1 - age * 2), () => this.poly(p, GOLD, INK, 6));
          }
          break;
        case 'click':
          if (age < 0.2) this.fade(1 - age * 5, () => this.lie(e.x, e.y, 0.35 + age * 1.6, GOLD, 5));
          break;
        case 'taken':
          if (age < 0.4) {
            const u = age / 0.4,
              x = e.x + (e.to.x - e.x) * u,
              y = e.y + (e.to.y - e.y) * u;
            this.pistol(x, y, age * 20, 1 + Math.sin(u * PI));
          }
          break;
      }
      void q;
    },
    // a burst: a fan of sparks for shot, a cloud of earth for whatever comes out of the ground
    burst(W, e) {
      const age = W.t - e.t;
      if (age > 0.26) return;
      const c = this.see(e.x, e.y, e.soft ? 0.3 : 1),
        k = age / 0.26,
        r = e.r * c[2];
      if (e.soft) {
        this.fade(1 - k * k, () => {
          for (let i = 0; i < 9; i++) {
            const a = i * 0.7 + e.t,
              d = e.r * (0.35 + 0.6 * k) * (0.7 + (i % 3) * 0.15);
            this.dot(e.x + Math.cos(a) * d, e.y + Math.sin(a) * d, 0.3 + (i % 3) * 0.2 * (1 - k), 0.26 * (1.1 - k * 0.6), i % 2 ? EARTH2 : EARTH, 3);
          }
        });
        return;
      }
      if (e.ring) {
        for (let i = 0; i < e.ring; i++) {
          const a = (i * 2 * PI) / e.ring + e.t * 3,
            d = Math.min(1, 0.25 + k * 1.1) * e.r;
          this.fade(1.3 - k, () =>
            this.streak(
              [e.x + Math.cos(a) * d * 0.62, e.y + Math.sin(a) * d * 0.62],
              [e.x + Math.cos(a) * d, e.y + Math.sin(a) * d],
              1,
              TEAM[this.o.side].shot,
              5.5 * (1 - k * 0.5),
            ),
          );
        }
        this.star(c[0], c[1], r * 0.55 * (1 - k * 0.6), 9, '#ffd23f', INK, 1, 0.55);
        this.star(c[0], c[1], r * 0.3 * (1 - k), 7, '#fff', null, 2, 0.5);
        return;
      }
      this.star(c[0], c[1], r * (0.5 + 0.5 * k), 9, k < 0.5 ? '#ffd23f' : '#ff8a2a', INK, 1, 0.55);
      this.star(c[0], c[1], r * 0.5 * (1 - k), 7, '#fff', null, 2, 0.5);
    },
    // he stabs or punches: a short flash of steel in front of him
    jab(W) {
      const me = W.me,
        age = W.t - (me.jab ?? -9);
      if (age > 0.18) return;
      const l = W.g.stab && W.g.stab[3] ? 1 : 1.5,
        u = Math.sin((age / 0.18) * PI),
        c = Math.cos(me.jabA),
        s = Math.sin(me.jabA);
      this.streak(
        [me.x + c * 0.4, me.y + s * 0.4],
        [me.x + c * (0.5 + l * u), me.y + s * (0.5 + l * u)],
        1.15,
        W.g.stab && W.g.stab[3] ? '#a86c3e' : '#eef2f6',
        11,
        '#fff',
      );
    },
  });
  root.VIEW.LOAD = LOAD;
})(self);
