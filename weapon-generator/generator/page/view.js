// Draws the firing range through the game camera of docs/ART_DIRECTION.md: 24.5 m up, 34.7 m behind, aimed 4.5 m ahead at 1.2 m, 13 degrees, 1920 x 1080.
// A soldier comes out about 169 px tall at full size. Everything is drawn from what range.js decided.
(function (root) {
  const CAM = { up: 24.5, back: 34.7, ahead: 4.5, z: 1.2, fov: 13, w: 1920, h: 1080 },
    F = CAM.h / 2 / Math.tan((CAM.fov / 2) * (Math.PI / 180)),
    L = Math.hypot(CAM.ahead + CAM.back, CAM.z - CAM.up),
    fy = (CAM.ahead + CAM.back) / L,
    fz = (CAM.z - CAM.up) / L,
    GUN = 1.24; // height of a barrel
  const INK = '#1b1512',
    LOOK = {
      ground: '#cfc4a8',
      stone: '#c4b797',
      line: '#a99b7b',
      shade: '#9c9179',
      top: '#e9dfc6',
      front: '#b98f6b',
      side: '#a47b5a',
      chalk: '#f4eddb',
    },
    TEAM = {
      none: { coat: '#7d8a4e', light: '#a3b06d', dark: '#4d5632', shot: '#ffcf3a', glow: '#fff3b8', word: '#ffd23f' },
      soviets: { coat: '#D41414', light: '#f0553f', dark: '#7c1111', shot: '#ff5a36', glow: '#ffd9b0', word: '#ff4b2e' },
      allies: { coat: '#1F6FF0', light: '#6aa5ff', dark: '#163f8c', shot: '#7fd8ff', glow: '#eafcff', word: '#7fd8ff' },
      empire: { coat: '#993486', light: '#c566b2', dark: '#5a1c4f', shot: '#e07bd0', glow: '#ffe3fa', word: '#f08fe0' },
    };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

  class View {
    constructor(canvas, o = {}) {
      this.c = canvas;
      this.x = canvas.getContext('2d');
      this.o = { side: 'none', level: 1, words: [], numbers: true, crop: 1, ...o };
      this.marks = [];
    }
    // the part of the 1920 x 1080 frame that this canvas shows: crop 0.5 is the middle half at the same scale
    size(w, h) {
      const d = Math.min(2, root.devicePixelRatio || 1);
      if (this.c.width !== Math.round(w * d) || this.c.height !== Math.round(h * d)) {
        this.c.width = Math.round(w * d);
        this.c.height = Math.round(h * d);
      }
      this.k = Math.max((w * d) / (CAM.w * this.o.crop), (h * d) / CAM.h);
      this.ox = (w * d) / 2 - (CAM.w / 2) * this.k;
      this.oy = (h * d) / 2 - (CAM.h / 2) * this.k;
      this.d = d;
      return this;
    }
    see(x, y, z) {
      const dy = y - this.cy + CAM.back,
        dz = z - CAM.up,
        f = dy * fy + dz * fz,
        s = F / f;
      return [this.ox + (CAM.w / 2 + (x - this.cx) * s) * this.k, this.oy + (CAM.h / 2 - (dy * -fz + dz * fy) * s) * this.k, s * this.k];
    }
    // a point on the screen back to the world, at the height of the barrel
    back(px, py, z = GUN) {
      const X = ((px * this.d - this.ox) / this.k - CAM.w / 2) / F,
        Y = (CAM.h / 2 - (py * this.d - this.oy) / this.k) / F,
        ry = fy + Y * -fz,
        rz = fz + Y * fy,
        t = (z - CAM.up) / rz;
      return [this.cx + X * t, this.cy - CAM.back + ry * t];
    }
    poly(p, fill, stroke, w) {
      const x = this.x;
      x.beginPath();
      p.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
      x.closePath();
      if (fill) {
        x.fillStyle = fill;
        x.fill();
      }
      if (stroke) {
        x.strokeStyle = stroke;
        x.lineWidth = w * this.k;
        x.stroke();
      }
    }
    line(a, b, color, w, cap = 'round') {
      const x = this.x;
      x.strokeStyle = color;
      x.lineWidth = Math.max(0.6, w);
      x.lineCap = cap;
      x.beginPath();
      x.moveTo(a[0], a[1]);
      x.lineTo(b[0], b[1]);
      x.stroke();
    }

    draw(W) {
      const x = this.x,
        me = W.me,
        T = TEAM[this.o.side];
      this.W = W;
      this.cx = me.x * 0.85;
      this.cy = me.y;
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.lineJoin = 'round';
      x.fillStyle = LOOK.ground;
      x.fillRect(0, 0, this.c.width, this.c.height);
      this.ground(W);
      for (const e of W.fx) this.onGround(W, e);
      for (const o of W.things) this.low(W, o, T);
      // shadows, then everything that stands up from far to near
      const all = [];
      for (const w of W.walls) this.wall(w, all);
      for (const f of W.foes) {
        if (f.car) {
          this.car(W, f, all);
          continue;
        }
        this.shadow(this.body(f, W, f));
        all.push([f.y, () => this.soldier(f, W, W.foeSide || 'allies')]);
      }
      const mine = this.body(me, W);
      this.shadow(mine);
      if (!(me.hidden > W.t && W.things.some((o) => o.kind === 'crate'))) all.push([me.y, () => this.soldier(me, W, this.o.side, true)]);
      for (const o of W.things) this.stand(W, o, T, all);
      all.sort((a, b) => b[0] - a[0]).forEach((q) => q[1]());
      for (const o of W.things) this.high(W, o, T);
      const INKED = { ...T, shot: '#2a211c', glow: '#8a7c6c' };
      for (const e of W.fx) if (e.kind === 'shot') this.shot(W, e, e.ghost ? INKED : e.load ? { ...T, ...root.VIEW.LOAD[e.load] } : T);
      this.jab(W);
      for (const e of W.fx) if (e.kind !== 'shot') this.effect(W, e, T);
      for (const f of W.foes) this.onFoe(W, f);
      if (this.o.aim) this.aimLine(W);
      this.hud(W, T);
    }
    ground(W) {
      // paving stones, a kerb for scale, and chalk lines every 5 m
      const x0 = -16,
        x1 = 16,
        y0 = Math.floor(this.cy) - 4,
        y1 = Math.floor(this.cy) + 24;
      const x = this.x;
      x.strokeStyle = LOOK.line;
      x.globalAlpha = 0.35;
      x.lineWidth = 1.4 * this.k;
      x.beginPath();
      for (let y = y0; y <= y1; y += 1.6) {
        const a = this.see(x0, y, 0),
          b = this.see(x1, y, 0);
        x.moveTo(a[0], a[1]);
        x.lineTo(b[0], b[1]);
        for (let q = x0 + (Math.round(y / 1.6) % 2 ? 0 : 1.2); q <= x1; q += 2.4) {
          const c = this.see(q, y, 0),
            d = this.see(q, y + 1.6, 0);
          x.moveTo(c[0], c[1]);
          x.lineTo(d[0], d[1]);
        }
      }
      x.stroke();
      x.globalAlpha = 1;
      for (const m of [5, 10, 15, 20]) {
        const a = this.see(-8.4, m, 0),
          b = this.see(8.4, m, 0);
        x.setLineDash([14 * this.k, 12 * this.k]);
        this.line(a, b, LOOK.chalk, 3 * this.k, 'butt');
        x.setLineDash([]);
        const p = this.see(this.o.crop < 1 ? 3.6 : 7.9, m + 0.15, 0);
        this.text(m + ' m', p[0], p[1], 22, LOOK.chalk, null, 'right');
      }
    }
    text(t, px, py, size, fill, ink, align = 'center', font = 'Barlow, sans-serif', weight = 700) {
      const x = this.x;
      x.font = `${weight} ${Math.max(size * this.k, 10 * this.d)}px ${font}`;
      x.textAlign = align;
      x.textBaseline = 'alphabetic';
      if (ink) {
        x.strokeStyle = ink;
        x.lineWidth = Math.max(size * this.k * 0.2, 2.4 * this.d);
        x.strokeText(t, px, py);
      }
      x.fillStyle = fill;
      x.fillText(t, px, py);
    }
    wall(w, all) {
      // cut into pieces so that people sort in front of it and behind it, drawn at the height the game cuts a wall to
      const n = Math.max(1, Math.ceil((w.y1 - w.y0) / 1)),
        h = w.h;
      const sh = [
        [w.x0, w.y0],
        [w.x1, w.y0],
        [w.x1 + h * 0.55, w.y0 + h * 0.35],
        [w.x1 + h * 0.55, w.y1 + h * 0.35],
        [w.x0 + h * 0.55, w.y1 + h * 0.35],
        [w.x0, w.y1],
      ].map((p) => this.see(p[0], p[1], 0));
      this.poly(sh, LOOK.shade);
      for (let i = 0; i < n; i++) {
        const y0 = w.y0 + ((w.y1 - w.y0) * i) / n,
          y1 = w.y0 + ((w.y1 - w.y0) * (i + 1)) / n;
        all.push([
          y0 + 0.01,
          () => {
            const p = (x, y, z) => this.see(x, y, z),
              right = w.x1 < this.cx;
            if (right || w.x0 > this.cx) {
              const q = right ? w.x1 : w.x0;
              this.poly([p(q, y0, 0), p(q, y1, 0), p(q, y1, h), p(q, y0, h)], LOOK.side);
              this.line(p(q, y0, 0), p(q, y1, 0), INK, 2.4 * this.k, 'butt');
            }
            if (!i) {
              this.poly([p(w.x0, y0, 0), p(w.x1, y0, 0), p(w.x1, y0, h), p(w.x0, y0, h)], LOOK.front, INK, 2.6);
              for (let z = 0.42; z < h; z += 0.42) this.line(p(w.x0, y0, z), p(w.x1, y0, z), 'rgba(27,21,18,.22)', 1.4 * this.k, 'butt');
            }
            this.poly([p(w.x0, y0, h), p(w.x1, y0, h), p(w.x1, y1, h), p(w.x0, y1, h)], LOOK.top);
            for (const q of [w.x0, w.x1]) this.line(p(q, y0, h), p(q, y1, h), INK, 3 * this.k, 'butt');
            if (i === n - 1) this.line(p(w.x0, y1, h), p(w.x1, y1, h), INK, 3 * this.k);
            if (!i) this.line(p(w.x0, y0, h), p(w.x1, y0, h), INK, 3 * this.k);
          },
        ]);
      }
    }

    // ---- a soldier is a handful of thick lines with round ends, in the right place in space
    body(o, W, foe) {
      const t = W.t,
        dead = o.dead ? Math.min(1, (t - o.dead) / 0.34) : 0,
        run = foe ? o.v > 0.3 : Math.hypot(o.vx, o.vy) > 0.3,
        a = foe ? o.dir : o.aim,
        d = [Math.cos(a), Math.sin(a)],
        s = [-d[1], d[0]],
        go = foe ? d : run ? [o.vx / Math.hypot(o.vx, o.vy), o.vy / Math.hypot(o.vx, o.vy)] : d,
        ph = (o.walk / 1.35) * Math.PI,
        sw = run ? Math.sin(ph) * 0.42 : 0,
        up = run ? Math.abs(Math.cos(ph)) * 0.05 : 0;
      const hurt = o.hit !== undefined && t - o.hit < 0.09 ? 0.08 : 0,
        up0 = o.z || 0, // how high he floats
        P = (f, q, z) => [o.x + d[0] * f + s[0] * q - d[0] * hurt * z, o.y + d[1] * f + s[1] * q - d[1] * hurt * z, z + up0],
        leg = (q, k) => {
          const lift = run ? Math.max(0, Math.cos(ph) * k) * 0.22 : 0;
          return [o.x + s[0] * q + go[0] * sw * k, o.y + s[1] * q + go[1] * sw * k, 0.06 + lift + up0];
        };
      const recoil = !foe && W.gun.idle < 0.09 ? 0.07 : 0,
        low = !foe && W.gun.idle > 1.2 && !run ? 0.18 : 0,
        hip = 0.86 + up,
        sh = 1.32 + up;
      const L1 = leg(0.13, 1),
        L2 = leg(-0.13, -1),
        kn = (p, q) => [(p[0] + o.x + s[0] * q) / 2 + go[0] * 0.09, (p[1] + o.y + s[1] * q) / 2 + go[1] * 0.09, 0.5 + up0 + (p[2] - up0) * 0.6];
      let B = [
        ['boot', L1, [L1[0] + go[0] * 0.12, L1[1] + go[1] * 0.12, L1[2]], 0.13],
        ['boot', L2, [L2[0] + go[0] * 0.12, L2[1] + go[1] * 0.12, L2[2]], 0.13],
        ['dark', P(0, 0.1, hip), kn(L1, 0.12), 0.17],
        ['dark', kn(L1, 0.12), L1, 0.14],
        ['dark', P(0, -0.1, hip), kn(L2, -0.12), 0.17],
        ['dark', kn(L2, -0.12), L2, 0.14],
        ['coat', P(0, 0, hip - 0.12), P(0.02, 0, sh - 0.08), 0.42],
        ['belt', P(0.02, -0.14, hip + 0.04), P(0.02, 0.14, hip + 0.04), 0.1],
        ['coat', P(0, 0.2, sh), P(0.2, 0.24, GUN - 0.12), 0.15],
        ['coat', P(0.2, 0.24, GUN - 0.12), P(0.52 - recoil, 0.05, GUN - low), 0.13],
        ['coat', P(0, -0.2, sh), P(0.08, -0.27, GUN - 0.14), 0.15],
        ['coat', P(0.08, -0.27, GUN - 0.14), P(0.26 - recoil, -0.05, GUN - 0.02 - low * 0.5), 0.13],
        ['skin', P(0.04, 0, sh + 0.14), P(0.06, 0, sh + 0.2), 0.22],
        ['hat', P(0, 0, sh + 0.28), P(-0.01, 0, sh + 0.33), 0.33],
        ['hat', P(-0.02, 0, sh + 0.22), P(0.1, 0, sh + 0.235), 0.36],
      ];
      if (foe && (o.dance > t || o.air > t || o.handsUp)) {
        // both arms in the air, and they wave
        const w = Math.sin(t * 14 + (o.id || 0)) * 0.12;
        B[8] = ['coat', P(0, 0.2, sh), P(0.05, 0.36, sh + 0.2), 0.15];
        B[9] = ['coat', P(0.05, 0.36, sh + 0.2), P(0.05 + w, 0.34 + w, sh + 0.52), 0.13];
        B[10] = ['coat', P(0, -0.2, sh), P(0.05, -0.36, sh + 0.2), 0.15];
        B[11] = ['coat', P(0.05, -0.36, sh + 0.2), P(0.05 - w, -0.34 + w, sh + 0.52), 0.13];
      } else if (!foe) B = B.concat(this.guns(W, P, recoil, low));
      else if (!o.bare) {
        B.push(['steel', P(-0.02, 0, GUN - 0.1), P(0.72, 0.03, GUN - 0.1), 0.06]);
        if (o.blade) B.push(['blade', P(0.72, 0.03, GUN - 0.1), P(1.25, 0.03, GUN - 0.1), 0.06]);
      }
      if (o.air > t || o.puff) {
        // blown up: the round belly takes over
        const k = o.puff || Math.min(1, (t - (o.airT || 0)) * 2.4);
        B.push(['coat', P(-0.02, 0, hip + 0.1), P(0.02, 0, sh - 0.12), 0.42 + 0.5 * k]);
      }
      if (dead) {
        // he tips over in the direction of the shot
        const f = [Math.cos(o.fall), Math.sin(o.fall)],
          e = 1 - (1 - dead) * (1 - dead),
          A = (e * Math.PI) / 2;
        for (const q of B)
          for (const p of [q[1], q[2]]) {
            const z = p[2],
              l = (p[0] - o.x) * f[0] + (p[1] - o.y) * f[1],
              k = l * Math.cos(A) + z * Math.sin(A) - l;
            p[0] += f[0] * k;
            p[1] += f[1] * k;
            p[2] = Math.max(0.08, z * Math.cos(A) - l * Math.sin(A) * 0.3);
          }
      }
      return B;
    }
    // the gun shows what is on it: every barrel, a drum, a long or a sawn barrel
    guns(W, P, back, low) {
      const g = W.g,
        o = this.o,
        ids = o.ids || [],
        out = [],
        fam = o.family || 'shotgun',
        len =
          { shotgun: 0.95, smg: 0.78, rifle: 1.2, break: 1.02, semi: 1.08, assault: 0.92, pistol: 0.6, revolver: 0.64 }[fam] *
          (ids.includes('short-barrel') || ids.includes('smg-short-barrel')
            ? 0.72
            : ids.includes('long-barrel') || ids.includes('pistol-long-barrel')
              ? 1.22
              : 1),
        z = GUN - low;
      const small = fam === 'pistol' || fam === 'revolver';
      out.push([
        fam === 'pistol' ? 'steel' : 'wood',
        P((small ? 0.22 : -0.02) - back, -0.02, z - 0.02),
        P((fam === 'semi' ? 0.62 : 0.36) - back, 0, z - 0.01),
        0.1,
      ]);
      for (const l of g.lines) {
        const turn = (Math.abs(l[0]) < 45 ? l[0] * g.gap : l[0]) * (Math.PI / 180),
          q = l[1] * g.gap * 0.42,
          c = Math.cos(turn),
          s = Math.sin(turn),
          st = Math.abs(l[0]) >= 45 ? 0.3 : 0.12;
        out.push([
          'steel',
          P(0.25 - back + c * st, q + s * st, z),
          P(0.25 - back + c * (len - 0.25), q + s * (len - 0.25), z - low),
          fam === 'rifle' ? 0.055 : g.lines.length > 1 ? 0.06 : fam === 'shotgun' || fam === 'break' ? 0.085 : 0.065,
        ]);
      }
      if (ids.includes('drum-automatic') || ids.includes('long-drum'))
        out.push(['drum', P(0.34 - back, 0, z - 0.17), P(0.36 - back, 0, z - 0.17), 0.27]);
      else if (fam === 'smg')
        out.push(['steel', P(0.32 - back, 0, z - 0.05), P(0.34 - back, 0, z - (ids.includes('smg-long-magazine') ? 0.36 : 0.26)), 0.07]);
      if (fam === 'assault') out.push(['drum', P(0.36 - back, 0, z - 0.06), P(0.44 - back, 0, z - 0.3), 0.08]);
      if (ids.includes('semi-bayonet') || ids.includes('bayonet-charge'))
        out.push(['blade', P(len - back, 0, z - low), P(len + 0.32 - back, 0, z - low), 0.035]);
      if (ids.includes('firecracker')) out.push(['drum', P(0.55 - back, 0, z), P(0.78 - back, 0, z - low * 0.6), 0.2]);
      if (ids.includes('swarm') || ids.includes('come-home'))
        out.push(['red', P(len - 0.12 - back, 0, z - low), P(len - 0.06 - back, 0, z - low), 0.2]);
      for (const more of root.VIEW.GUNS) more({ W, P, back, low, z, len, fam, ids, out });
      return out;
    }
    shadow(B) {
      const x = this.x;
      x.strokeStyle = LOOK.shade;
      x.lineCap = 'round';
      for (const [, a, b, w] of B) {
        const p = this.see(a[0] + a[2] * 0.55, a[1] + a[2] * 0.35, 0),
          q = this.see(b[0] + b[2] * 0.55, b[1] + b[2] * 0.35, 0);
        x.lineWidth = w * p[2] * 0.9;
        x.beginPath();
        x.moveTo(p[0], p[1]);
        x.lineTo(q[0] + 0.01, q[1]);
        x.stroke();
      }
    }
    soldier(o, W, side, me) {
      const T = TEAM[side],
        foe = !me,
        B = this.body(o, W, foe ? o : null),
        fade = o.dead ? Math.max(0, Math.min(1, (1.3 - (W.t - o.dead)) * 4)) : 1,
        flash = o.hit !== undefined && W.t - o.hit < 0.07,
        cold = foe && o.coldT > W.t;
      const C = {
          red: '#e0301e',
          boot: '#2c2622',
          dark: T.dark,
          coat: T.coat,
          belt: '#3b2c1c',
          skin: '#e0a578',
          hat: T.dark,
          steel: '#4a4e55',
          wood: '#7a4a28',
          drum: '#3b3f45',
          blade: '#dfe6ec',
          nose: '#e0a45c',
          leaf: '#5a9b57',
          paper: '#fff6df',
        },
        H = { coat: T.light, dark: T.coat, hat: T.coat, steel: '#8d949e', drum: '#7c838d', wood: '#a86c3e', nose: '#f6cf92' };
      const x = this.x;
      x.globalAlpha = fade;
      const S = B.map((q) => {
        const a = this.see(...q[1]),
          b = this.see(...q[2]),
          depth = (q[1][1] + q[2][1]) * 0.5 * fy + (q[1][2] + q[2][2]) * 0.5 * fz;
        return { k: q[0], a, b, w: Math.max(1.2, q[3] * a[2]), depth };
      }).sort((p, q) => q.depth - p.depth);
      if (foe && o.mark > W.t) this.ring(o.x, o.y, 0.55, '#e5261f', 5);
      if (me && W.t < (o.safe || 0)) x.globalAlpha = fade * (Math.floor(W.t * 12) % 2 ? 0.45 : 0.9);
      if (o.see !== undefined) x.globalAlpha = fade * o.see;
      // one thick outline round everybody, then the colours with thin lines between the parts
      const ink = 5.2 * this.k;
      for (const q of S) this.line(q.a, [q.b[0] + 0.01, q.b[1]], cold ? '#7fd8ff' : INK, q.w + ink * (cold ? 1.5 : 1));
      if (cold) for (const q of S) this.line(q.a, [q.b[0] + 0.01, q.b[1]], INK, q.w + ink * 0.7);
      for (const q of S) {
        this.line(q.a, [q.b[0] + 0.01, q.b[1]], INK, q.w + 1.6 * this.k);
        this.line(q.a, [q.b[0] + 0.01, q.b[1]], flash ? '#fff' : C[q.k], q.w);
        if (H[q.k] && !flash)
          this.line([q.a[0] - q.w * 0.2, q.a[1] - q.w * 0.14], [q.b[0] - q.w * 0.2 + 0.01, q.b[1] - q.w * 0.14], H[q.k], q.w * 0.36);
      }
      if (foe && o.shield > 0 && !o.dead) this.shieldOf(W, o, T);
      x.globalAlpha = 1;
    }
    // a tall riot shield in front of him, seen from above and behind: a bent plate that he looks over
    shieldOf(W, o, T) {
      const d = [Math.cos(o.dir), Math.sin(o.dir)],
        s = [-d[1], d[0]],
        shake = W.t - (o.clang ?? -9) < 0.09 ? 0.07 : 0,
        at = (q, z) => {
          const f = 0.5 - Math.abs(q) * 0.45 - shake;
          return this.see(o.x + d[0] * f + s[0] * q, o.y + d[1] * f + s[1] * q, z);
        },
        plate = [at(-0.42, 0.12), at(0, 0.12), at(0.42, 0.12), at(0.42, 1.42), at(0, 1.5), at(-0.42, 1.42)];
      this.poly(plate, shake ? '#ffffff' : '#a9b7c2', INK, 5.5);
      this.poly([at(-0.3, 1.02), at(0.3, 1.02), at(0.3, 1.26), at(-0.3, 1.26)], '#dff4fb', INK, 2.6);
      this.line(at(-0.34, 0.6), at(0.34, 0.6), T.coat, 9 * this.k);
      if (o.shield < 100) this.line(at(-0.2, 0.95), at(0.1, 0.5), INK, 3 * this.k);
      if (o.shield < 50) {
        this.line(at(0.1, 0.5), at(0.3, 0.72), INK, 3 * this.k);
        this.line(at(0.1, 0.5), at(-0.05, 0.2), INK, 3 * this.k);
      }
    }
    // a small open car: a box on four wheels, with its nose where it drives
    car(W, f, all) {
      const T = TEAM[W.foeSide || 'allies'],
        c = Math.cos(f.dir),
        s = Math.sin(f.dir),
        dead = f.dead ? Math.min(1, (W.t - f.dead) / 0.3) : 0,
        at = (l, q, z) => this.see(f.x + c * l - s * q, f.y + s * l + c * q, z),
        flash = f.hit !== undefined && W.t - f.hit < 0.07;
      this.poly(
        [at(-1.75, -0.9, 0), at(1.75, -0.9, 0), at(1.75, 0.9, 0), at(-1.75, 0.9, 0)].map((p) => [p[0] + 26 * this.k, p[1] - 8 * this.k]),
        LOOK.shade,
      );
      all.push([
        f.y,
        () => {
          const col = flash ? '#fff' : dead ? '#4a443e' : T.coat,
            dark = flash ? '#fff' : dead ? '#2f2a26' : T.dark,
            sides = [
              [-1, 'q'],
              [1, 'q'],
            ];
          for (const [l, q] of [
            [1.1, 0.86],
            [-1.1, 0.86],
            [1.1, -0.86],
            [-1.1, -0.86],
          ]) {
            const p = at(l, q, 0.32);
            this.line([p[0] - 1, p[1]], [p[0] + 1, p[1]], INK, 0.78 * p[2]);
            this.line([p[0] - 1, p[1]], [p[0] + 1, p[1]], '#3b3630', 0.62 * p[2]);
            this.line([p[0] - 0.5, p[1]], [p[0] + 0.5, p[1]], '#8d949e', 0.24 * p[2]);
          }
          // the four sides from far to near, then what lies on top
          const box = (l0, l1, w, z0, z1, a, b) => {
            const P = [
              [l0, -w],
              [l1, -w],
              [l1, w],
              [l0, w],
            ];
            for (let i = 0; i < 4; i++) {
              const j = (i + 1) % 4,
                n = [(P[i][0] + P[j][0]) / 2 - (l0 + l1) / 2, (P[i][1] + P[j][1]) / 2],
                look = s * n[0] + c * n[1]; // towards the camera is towards -y
              if (look < 0) this.poly([at(...P[i], z0), at(...P[j], z0), at(...P[j], z1), at(...P[i], z1)], b, INK, 4.4);
            }
            this.poly(
              P.map((p) => at(...p, z1)),
              a,
              INK,
              4.4,
            );
          };
          box(-1.75, 1.75, 0.82, 0.4, 0.92, col, dark);
          if (!dead) box(-0.75, 0.55, 0.7, 0.92, 0.98, '#5a4636', '#3b2c1c');
          this.line(at(0.62, -0.72, 1.32), at(0.62, 0.72, 1.32), INK, 9 * this.k);
          this.line(at(0.62, -0.72, 1.32), at(0.62, 0.72, 1.32), '#8fd0e6', 5 * this.k);
          if (!dead) {
            const d = at(0.1, 0.3, 1.38);
            this.line([d[0] - 1, d[1]], [d[0] + 1, d[1]], INK, 0.5 * d[2]);
            this.line([d[0] - 1, d[1]], [d[0] + 1, d[1]], T.dark, 0.38 * d[2]);
          } else if (W.t - f.dead < 1.3) {
            const p = at(0, 0, 1.2);
            this.star(p[0], p[1], (46 + 30 * dead) * this.k, 9, '#ff8a2a', INK, W.t * 3, 0.55, 5);
            this.star(p[0], p[1], 26 * this.k, 7, '#ffd23f', null, W.t * 5, 0.5);
          }
          // how much it can still take
          if (!f.dead) {
            const p = at(0, 0, 2.1),
              w = 96 * this.k,
              h = 9 * this.k;
            this.x.fillStyle = INK;
            this.x.fillRect(p[0] - w / 2 - 3 * this.k, p[1] - 3 * this.k, w + 6 * this.k, h + 6 * this.k);
            this.x.fillStyle = '#5a5148';
            this.x.fillRect(p[0] - w / 2, p[1], w, h);
            this.x.fillStyle = T.light;
            this.x.fillRect(p[0] - w / 2, p[1], (w * Math.max(0, f.hp)) / root.RANGE.CAR.hp, h);
          }
          void sides;
        },
      ]);
    }
    ring(px, py, r, color, w) {
      const x = this.x,
        c = this.see(px, py, 0);
      x.strokeStyle = color;
      x.lineWidth = w * this.k;
      x.beginPath();
      x.ellipse(c[0], c[1], r * c[2], r * c[2] * -fz, 0, 0, 7);
      x.stroke();
    }
    star(px, py, r, n, fill, ink, turn = 0, in_ = 0.48, w = 3) {
      const p = [];
      for (let i = 0; i < n * 2; i++) {
        const a = turn + (i * Math.PI) / n,
          q = i % 2 ? r * in_ : r * (0.8 + 0.2 * ((i * 7) % 5) * 0.25);
        p.push([px + Math.cos(a) * q, py + Math.sin(a) * q]);
      }
      this.poly(p, fill, ink, w);
    }

    // ---- what stays on the ground: holes, small dark stars where somebody fell
    onGround(W, e) {
      const age = W.t - e.t;
      if (e.kind === 'shot' && age < 3) {
        this.x.globalAlpha = Math.min(1, 3 - age) * 0.8;
        for (const r of e.rays)
          if (r.end === 'wall') {
            const p = r.pts[r.pts.length - 1],
              q = this.see(p[0], p[1], 1.05);
            this.x.fillStyle = INK;
            this.x.beginPath();
            this.x.arc(q[0], q[1], Math.min(6, 2 + e.dmg * 0.06) * this.k, 0, 7);
            this.x.fill();
          }
        this.x.globalAlpha = 1;
      }
    }
    seg(a, b, z = GUN) {
      return [this.see(a[0], a[1], z), this.see(b[0], b[1], z)];
    }
    // a streak that runs along the path in a twentieth of a second and then gets thinner
    shot(W, e, T) {
      const age = W.t - e.t,
        o = this.o,
        energy = o.energy;
      const life = energy ? 0.13 : 0.15;
      if (age > 0.5) return;
      const x = this.x,
        k = Math.max(0, 1 - age / life),
        base = Math.min(15, 3.2 + e.dmg * 0.13);
      if (k > 0)
        for (const r of e.rays) {
          for (let i = 0; i + 1 < r.pts.length; i++) {
            let [a, b] = [r.pts[i], r.pts[i + 1]];
            if (!i) {
              const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
                m = Math.min(0.9, d * 0.5);
              a = [a[0] + ((b[0] - a[0]) / d) * m, a[1] + ((b[1] - a[1]) / d) * m];
            }
            const [p, q] = this.seg(a, b);
            if (energy) this.beam(a, b, p, q, k, T, age);
            else {
              const w = base * this.k * (0.35 + 0.65 * k) * (i ? 0.8 : 1) * (r.fat ? 1.6 : 1) + (r.fat ? 2 * r.fat * p[2] * k * 0.8 : 0);
              this.line(p, q, INK, w + 3.4 * this.k);
              this.line(p, q, T.shot, w);
              if (w > 4 * this.k) this.line(p, q, T.glow, w * 0.36);
            }
            if (i) this.star(p[0], p[1], 15 * this.k, 5, T.glow, INK, i + age * 9, 0.42, 2.4);
          }
          for (const m of r.more) {
            const [p, q] = this.seg([m[0], m[1]], [m[2], m[3]]),
              w = 5 * this.k * (0.4 + 0.6 * k);
            this.line(p, q, INK, w + 3 * this.k);
            this.line(p, q, o.side === 'allies' ? '#dff8ff' : T.shot, w);
          }
        }
      const kl = Math.max(0, 1 - age / 0.22);
      if (kl > 0) for (const j of e.jump) this.bolt(j, kl, e.no);
      // the flash grows with the level: more points, a second colour, a ring
      const kf = Math.max(0, 1 - age / 0.075);
      if (kf > 0) {
        const lv = o.level,
          seen = new Set();
        for (const l of e.lines) {
          const turn = (Math.abs(l[0]) < 45 ? l[0] * e.gap : l[0]) * (Math.PI / 180),
            a = e.a + turn,
            q = l[1] * e.gap,
            key = Math.round(turn * 10) + ':' + Math.round(q * 6);
          if (seen.has(key)) continue;
          seen.add(key);
          const m = this.see(e.x + Math.cos(a) * 0.95 - Math.sin(e.a) * q * 0.5, e.y + Math.sin(a) * 0.95 + Math.cos(e.a) * q * 0.5, GUN),
            r = (13 + Math.min(24, e.dmg * e.n * 0.12) + lv * 2.4) * this.k * (0.6 + 0.4 * kf) * (e.lines.length > 2 ? 0.72 : 1);
          this.star(m[0], m[1], r, 5 + lv, T.shot, INK, e.no * 1.7, 0.45);
          this.star(m[0], m[1], r * 0.55, 5 + lv, '#fff', null, e.no * 1.1, 0.5);
          if (lv >= 5) {
            x.strokeStyle = T.glow;
            x.lineWidth = 3 * this.k;
            x.beginPath();
            x.arc(m[0], m[1], r * (1.9 - kf * 0.7), 0, 7);
            x.stroke();
          }
        }
        if (e.blast) {
          const c = this.see(e.x, e.y, 0.6);
          x.strokeStyle = T.glow;
          x.lineWidth = 9 * this.k * kf;
          x.beginPath();
          x.ellipse(c[0], c[1], e.blast * (1.1 - kf * 0.5) * c[2], e.blast * (1.1 - kf * 0.5) * c[2] * -fz, 0, 0, 7);
          x.stroke();
        }
      }
    }
    beam(a, b, p, q, k, T, age) {
      this.x.globalAlpha = 0.45 * k;
      this.line(p, q, T.shot, 26 * this.k);
      this.x.globalAlpha = 1;
      this.line(p, q, INK, (11 * k + 3) * this.k);
      this.line(p, q, T.shot, 11 * k * this.k);
      this.line(p, q, '#fff', 4 * k * this.k);
      const n = Math.hypot(b[0] - a[0], b[1] - a[1]);
      this.x.strokeStyle = T.light;
      this.x.lineWidth = 3.4 * this.k;
      const an = Math.atan2(q[1] - p[1], q[0] - p[0]);
      for (let d = 0.6 + ((age * 9) % 1); d < n; d += 1.1) {
        const u = d / n;
        this.x.beginPath();
        this.x.ellipse(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, 4 * this.k, 15 * this.k * k, an, 0, 7);
        this.x.stroke();
      }
    }
    bolt(j, k, seed) {
      const a = this.see(j[0], j[1], 1.2),
        b = this.see(j[2], j[3], 1.2),
        dx = b[0] - a[0],
        dy = b[1] - a[1],
        l = Math.hypot(dx, dy) || 1,
        n = Math.max(4, Math.round(l / (26 * this.k))),
        p = [];
      for (let i = 0; i <= n; i++) {
        const s = i && i < n ? (((i * 37 + seed * 13) % 11) / 11 - 0.5) * 34 * this.k : 0;
        p.push([a[0] + (dx * i) / n - (dy / l) * s, a[1] + (dy * i) / n + (dx / l) * s]);
      }
      const x = this.x;
      for (const [c, w] of [
        [INK, 13],
        ['#ff3b1f', 8],
        ['#fff2c9', 3],
      ]) {
        x.strokeStyle = c;
        x.lineWidth = w * this.k * (0.4 + 0.6 * k);
        x.lineCap = 'round';
        x.beginPath();
        p.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
        x.stroke();
      }
    }
    effect(W, e, T) {
      const age = W.t - e.t;
      if (e.kind === 'burst') this.burst(W, e);
      this.trickFx(W, e, T);
      if (e.kind === 'clang' && age < 0.16) {
        const c = this.see(e.x, e.y, 0.9);
        this.star(c[0], c[1], 22 * this.k * (1 - age * 4), 6, '#fff', INK, e.t * 9, 0.4, 2.6);
      }
      if ((e.kind === 'spot' || e.kind === 'oops') && age < 0.5) {
        const c = this.see(e.x, e.y, 0),
          s = age < 0.05 ? age / 0.05 : 1;
        this.x.globalAlpha = Math.min(1, (0.5 - age) * 6);
        this.text(
          e.kind === 'spot' ? 'CLICK!' : 'OOPS',
          c[0],
          c[1] + 84 * this.k,
          (e.kind === 'spot' ? 34 : 27) * s + 1,
          e.kind === 'spot' ? '#8fe070' : '#ff9a80',
          INK,
          'center',
          'Bangers, Impact, sans-serif',
          400,
        );
        this.x.globalAlpha = 1;
      }
      if (e.kind === 'dry' && age < 0.5) {
        const c = this.see(e.x, e.y, 2.1);
        this.text('click', c[0], c[1], 24, '#fff', INK, 'center', 'Bangers, Impact, sans-serif', 400);
      }
      if (e.kind === 'pop' && age < 0.2) {
        const c = this.see(e.x, e.y, 1.1);
        this.star(c[0], c[1], 40 * this.k * (1 - age * 2), 7, '#fff', INK, e.t * 9, 0.4);
      }
      if (e.kind === 'hurt') {
        const c = this.see(e.x, e.y, 1.2);
        if (age < 0.08) this.star(c[0], c[1], 24 * this.k * (1 - age * 4), 6, '#fff', INK, e.t * 7, 0.42);
        if (this.o.numbers && age < 0.7) {
          const p = this.see(e.x, e.y, 2.05 + age * 0.9),
            side = ((e.id * 7 + Math.round(e.t * 60)) % 5) - 2;
          this.x.globalAlpha = Math.min(1, (0.7 - age) * 5);
          this.text(String(e.n), p[0] + side * 9 * this.k, p[1], e.n >= 60 ? 40 : 30, '#fff', INK);
          this.x.globalAlpha = 1;
        }
      }
      if (e.kind === 'down' && age < 0.5) {
        // he is gone: a cross in the style of the enemy's own colour, no word, so it never hides him
        const p = this.see(e.x, e.y, 0.05);
        this.x.globalAlpha = 1 - age * 2;
        this.ring(e.x, e.y, 0.5 + age * 1.6, '#fff', 5);
        this.x.globalAlpha = 1;
        void p;
      }
      if (e.kind === 'word' && age < 0.47 && (!e.own || this.o.wordsOn)) {
        const s =
          age < 0.04 ? (age / 0.04) * 1.27 : age < 0.11 ? 1.27 - ((age - 0.04) / 0.07) * 0.27 : age < 0.41 ? 1 : Math.max(0, 1 - (age - 0.41) / 0.06);
        if (s > 0.02) {
          const c = this.see(e.x, e.y, 2.1 + (e.z || 0)),
            x = this.x;
          x.save();
          x.translate(c[0], c[1]);
          x.rotate(e.tilt);
          x.scale(s, s);
          this.text(e.word, 0, 0, e.size, T.word, INK, 'center', 'Bangers, Impact, sans-serif', 400);
          x.restore();
        }
      }
    }
    // the word of the gun, by the rules of the comic words: a spot in the street, a small tilt, gone in half a second
    say(W, e) {
      const w = this.o.words;
      if (!w.length || !this.o.wordsOn) return;
      if (W.g.beat < 0.2 && e.no % 2) return;
      const live = W.fx.filter((q) => q.kind === 'word' && W.t - q.t < 0.47).length;
      if (live > 2) return;
      const r = ((e.no * 73 + 17) % 100) / 100,
        side = Math.cos(e.a) > 0 ? -1 : 1;
      W.fx.push({
        kind: 'word',
        t: W.t,
        x: e.x + side * (1.5 + r * 0.5),
        y: e.y + 0.3 + r * 0.5,
        z: r * 0.4,
        word: w[e.no % w.length],
        tilt: ((r - 0.5) * 20 * Math.PI) / 180,
        size:
          { smg: 40, shotgun: 58, rifle: 66, break: 70, semi: 54, assault: 40, pistol: 42, revolver: 50 }[this.o.family || 'shotgun'] *
          (0.86 + this.o.level * 0.05),
      });
    }
    aimLine(W) {
      const me = W.me,
        g = W.g,
        o = W.trace({ ...g, carry: 0, pierce: 0 }, { x: me.x, y: me.y, a: me.aim, dmg: 1, np: 1 }, true);
      this.x.globalAlpha = 0.55;
      for (let i = 0; i + 1 < o.pts.length; i++) {
        const [p, q] = this.seg(o.pts[i], o.pts[i + 1]);
        this.line(p, q, '#fff', 5 * this.k);
        this.line(p, q, INK, 2.4 * this.k);
      }
      this.x.globalAlpha = 1;
    }
    hud(W, T) {
      const u = W.gun,
        g = W.g,
        x = this.x,
        me = this.see(W.me.x, W.me.y, 0),
        w = 150 * this.k,
        h = 12 * this.k,
        px = me[0] - w / 2,
        py = me[1] + 34 * this.k;
      const box = (a, b, c, d, f) => {
        x.fillStyle = f;
        x.fillRect(a, b, c, d);
      };
      box(px - 3 * this.k, py - 3 * this.k, w + 6 * this.k, h + 6 * this.k, INK);
      if (u.load > 0) {
        box(px, py, w, h, '#5a5148');
        // the sweet spot: press R there and the rest goes four times as fast
        const spot = !g.heat && !u.tried && !u.noTap;
        if (spot) box(px + w * (0.725 - g.sweet / 2), py, w * g.sweet, h, '#8fe070');
        box(
          px,
          py,
          w * (1 - u.load / u.loadAll),
          h,
          u.hot
            ? '#ff6b3d'
            : u.spot > u.oops || (u.spot && !u.oops)
              ? W.t - u.spot < 0.6
                ? '#8fe070'
                : '#fff'
              : W.t - (u.oops ?? -9) < 1
                ? '#ff9a80'
                : '#fff',
        );
        if (spot) {
          box(px + w * (0.725 - g.sweet / 2), py, w * g.sweet, h * 0.34, '#8fe070');
          if (g.sliver) box(px + w * (0.725 - g.sliver / 2), py - 2 * this.k, Math.max(3 * this.k, w * g.sliver), h + 4 * this.k, '#ffcf3a');
        }
      } else if (g.heat) {
        box(px, py, w, h, '#5a5148');
        box(px, py, w * Math.min(1, u.heat), h, '#ff6b3d');
      } else {
        const n = Math.max(1, Math.round(Math.max(g.mag, u.left) / g.eat)),
          left = Math.round(u.left / g.eat),
          s = w / n,
          hide = g.drawn && !g.wheelPick, // the roulette: nobody knows what comes next
          wheel = g.loads && !hide && (W.trick.wheel || []),
          gold = u.gold === undefined ? -1 : n - 1 - u.gold;
        // the wild wheel shows which rounds are still in it, the golden shell where it sits
        for (let i = 0; i < n; i++) {
          const c =
            wheel && wheel[left - 1 - i] !== undefined ? root.VIEW.LOAD[g.loads[wheel[left - 1 - i]].load].shot : i === gold ? '#fff3b8' : T.shot;
          box(
            px + i * s,
            py,
            Math.max(1, s - (n > 20 ? 1 : 2.4) * this.k),
            h,
            i < left ? (i >= g.mag / g.eat ? '#fff3b8' : hide ? '#f4eddb' : c) : '#5a5148',
          );
          if (hide && i < left) this.text('?', px + (i + 0.5) * s, py + h * 0.95, 15, INK, null);
        }
      }
      if (W.mode === 'fight' || W.mode === 'shield' || W.me.hp < 100) {
        // your own health, only where somebody can hurt you
        const y2 = py + h + 7 * this.k,
          h2 = 9 * this.k,
          hp = Math.max(0, W.me.hp) / 100;
        box(px - 3 * this.k, y2 - 3 * this.k, w + 6 * this.k, h2 + 6 * this.k, INK);
        box(px, y2, w, h2, '#5a5148');
        box(px, y2, w * hp, h2, hp > 0.35 ? '#7bd35c' : '#ff6b3d');
      }
    }
  }
  root.VIEW = { View, CAM, TEAM, F, hex, GUNS: [], MORE: [] }; // GUNS: what later card sets add to the gun in his hands. MORE: their drawing hooks {low, stand, high, fx, foe}
})(self);
