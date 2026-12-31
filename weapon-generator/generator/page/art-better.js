// Draws the older amps that got a trick of their own in round 3 (set-better.js): on the gun, on the card and on the range.
(function (root) {
  const A = root.ART,
    V = root.VIEW;
  if (!A || !V) return;
  const { C, Y, INK, r1, box, disc, poly, star, ln, fill, me, foe, wall } = A.KIT,
    { oval, tube, ink, bold, dash, puff, lying, note, words, WHITE, BLUE, SKIN } = A.KIT.mix,
    PI = Math.PI,
    WOOD = ['#e0a45c', '#a86c2c', '#f6cf92'],
    CREAM = ['#fff6df', '#d9c9a0', '#ffffff'],
    RUBBER = ['#23262b', '#121417', '#5a626d'],
    PINK = ['#ff8fb4', '#d4577f', '#ffd0e0'],
    RED = C.shell[0],
    HOLE = '#1d1512',
    SKY = '#7fd8ff';
  const add = (f, fn) => (A.ADD[f] = A.ADD[f] || []).push(fn);

  // ================================================================ on the gun
  // a bag of popcorn: striped, with fluff on top
  const fluff = (S, by, list) => {
    for (const [x, y, r] of list) S.put(by, disc(x, y, r), CREAM);
  };
  add('shotgun', (S, has, o) => {
    if (has('long-barrel')) {
      // the nose is wood, and it has seen everything
      const id = 'long-barrel',
        x = o.x - 30,
        y = 40;
      S.put(id, poly([x - 26, y - 9], [x + 26, y - 6], [x + 26, y + 9], [x - 26, y + 12]), WOOD, {
        low: poly([x - 26, y + 5], [x + 26, y + 4], [x + 26, y + 9], [x - 26, y + 12]),
      });
      S.ink(id, `M${x - 12} ${y - 7}v17M${x + 4} ${y - 6}v15`, 2);
      S.ink(id, `M${x + 10} ${y - 7}q2 -10 -2 -14`, 3).put(id, `M${x + 8} ${y - 20}q8 -12 18 -6q-4 11 -18 6z`, '#5a9b57');
      for (const k of [0, 1]) {
        S.put(id, oval(x - 52 + k * 17, y - 17, 9, 11), CREAM);
        S.put(id, disc(x - 49 + k * 17, y - 15, 3.8), HOLE);
      }
      S.mark(id, x, y - 4);
    }
    if (has('big-magazine')) {
      // three more shells, half in, and the plaster that keeps them there
      const id = 'big-magazine',
        x = 150,
        y = 104;
      [
        [0, 6, -14],
        [21, 10, 3],
        [42, 5, 16],
      ].forEach(([dx, dy, d]) => {
        const c = Math.cos((d * PI) / 180),
          s = Math.sin((d * PI) / 180),
          q = (a, b) => [x + dx + a * c - b * s, y + dy + a * s + b * c];
        S.put(id, poly(q(-8, -18), q(8, -18), q(8, 12), q(-8, 12)), 'shell');
        S.put(id, poly(q(-9, 10), q(9, 10), q(9, 20), q(-9, 20)), 'brass');
      });
      S.mark(id, x + 22, y + 14);
    }
    if (has('small-shot')) {
      const id = 'small-shot',
        x = has('fly-fishing') || has('swallow') ? 236 : 206,
        y = 29;
      S.put(id, poly([x - 19, y - 2], [x + 19, y - 2], [x + 14, y + 24], [x - 14, y + 24]), CREAM);
      for (const k of [-11, 0, 11])
        S.put(id, poly([x + k - 3.4, y - 1], [x + k + 3.4, y - 1], [x + k * 0.76 + 2.6, y + 23], [x + k * 0.76 - 2.6, y + 23]), 'shell');
      fluff(S, id, [
        [x - 14, y - 4, 7],
        [x + 13, y - 5, 7],
        [x - 1, y - 8, 9],
        [x + 25, y - 12, 5],
      ]);
      S.mark(id, x, y - 4);
    }
  });
  add('smg', (S, has) => {
    if (has('smg-long-magazine')) {
      // a leather patch where it hits them
      const id = 'smg-long-magazine',
        drum = has('long-drum'),
        x = drum ? 292 : has('twin-smg') ? 280 : 264,
        y = drum ? 122 : 146;
      S.put(id, oval(x, y, 15, 12), WOOD);
      S.ink(id, `M${x - 8} ${y - 5}l4 4m0 -4l-4 4M${x + 4} ${y + 1}l4 4m0 -4l-4 4`, 2);
      S.mark(id, x, y);
    }
    if (has('smg-first-rounds')) {
      // a spool on top, and the thread runs to the muzzle
      const id = 'smg-first-rounds',
        x = 208,
        y = 24;
      S.ink(id, `M${x + 14} ${y + 2}q40 -22 74 4t56 14`, 2.4);
      S.bar(id, x - 15, y - 12, 30, 7, WOOD, 3)
        .bar(id, x - 11, y - 6, 22, 20, CREAM, 2)
        .bar(id, x - 15, y + 13, 30, 7, WOOD, 3);
      S.ink(id, `M${x - 10} ${y - 1}l20 3M${x - 10} ${y + 5}l20 3`, 2);
      S.mark(id, x, y + 2);
    }
    if (has('smg-fast-trigger')) {
      const id = 'smg-fast-trigger',
        x = has('smg-first-rounds') ? 170 : 184,
        y = 25;
      S.ink(id, `M${x - 6} ${y - 6}q-4 -4 0 -8M${x + 6} ${y - 6}q4 -4 0 -8`, 3);
      S.ink(id, `M${x + 14} ${y + 2}q15 0 11 9q-3 5 -13 4`, 4.6);
      S.put(id, poly([x - 16, y - 2], [x + 16, y - 2], [x + 12, y + 19], [x - 12, y + 19]), CREAM);
      S.put(id, oval(x, y - 2, 16, 4.4), '#6b3d18');
      S.mark(id, x, y + 8);
    }
  });
  add('rifle', (S, has, o) => {
    if (has('rifle-push')) {
      // a rubber bumper around the muzzle
      const id = 'rifle-push',
        x = o.x - (has('piercing-rifle') ? 60 : 26),
        y = 57;
      S.put(id, oval(x, y, 13, 21), RUBBER);
      S.put(id, oval(x + 1, y, 6.5, 13), 'sun');
      S.mark(id, x, y);
    }
    if (has('rifle-still')) {
      // a snorkel, for whoever does not breathe
      const id = 'rifle-still';
      tube(
        S,
        id,
        (t) => [112 - 22 * Math.sin(Math.min(1, t * 1.6) * 1.5), 54 - 38 * Math.max(0, t - 0.12) + 8 * Math.sin(t * 3)],
        () => 5.4,
        [Y, '#d99a00', '#fff0a8'],
        14,
      );
      S.bar(id, 82, 15, 18, 9, 'shell', 3);
      S.bar(id, 106, 45, 22, 11, 'dark', 4);
      S.mark(id, 94, 32);
    }
    if (has('rifle-spotter')) {
      // a dummy on a string
      const id = 'rifle-spotter',
        x = 282,
        y = 112;
      S.ink(id, `M${x - 4} 74q-10 12 0 22`, 3);
      S.put(id, disc(x, y + 14, 13) + 'z' + disc(x, y + 14, 7), PINK);
      S.put(id, oval(x, y, 20, 8), PINK);
      S.put(id, oval(x, y - 11, 6.4, 8), WOOD);
      S.mark(id, x, y);
    }
  });
  add('semi', (S, has) => {
    if (has('semi-heavy-ball')) {
      // a tent peg on the barrel, with its bit of rope
      const id = 'semi-heavy-ball';
      S.put(id, poly([296, 96], [392, 92], [410, 98], [392, 104], [296, 106]), 'sun');
      S.put(id, `M300 92v18h-9q-9 -1 -9 -12h7v4h3v-10z`, 'sun');
      S.ink(id, 'M318 82q-7 16 -2 32M328 82q-7 16 -2 32', 4);
      S.mark(id, 352, 98);
    }
  });
  add('assault', (S, has) => {
    if (has('ar-big-curve')) {
      const id = 'ar-big-curve',
        m = (t) => [240 + 56 * Math.pow(t, 1.9), 80 + 59 * t],
        w = (k) => 23 + k;
      for (let i = 0; i < 5; i++) {
        const a = 0.2 + i * 0.155,
          [x0, y0] = m(a),
          [x1, y1] = m(a + 0.0775),
          [x2, y2] = m(a + 0.155),
          t = 0.34 * a;
        const p = (x, y, k, s) => [x + s * w(k) * Math.cos(t), y - s * w(k) * Math.sin(t)];
        S.put(
          id,
          poly(p(x0, y0, -3, -1), p(x0, y0, -3, 1), p(x1, y1, 4, 1), p(x2, y2, -3, 1), p(x2, y2, -3, -1), p(x1, y1, 4, -1)),
          i % 2 ? CREAM : 'shell',
        );
      }
      S.mark(id, ...m(0.55));
    }
  });
  add('revolver', (S, has, o) => {
    if (has('pistol-long-barrel')) {
      // paper stripes, and the end curls up
      const id = 'pistol-long-barrel',
        e = o.x,
        y = 44;
      for (let i = 0; i < 6; i++)
        S.put(
          id,
          poly([e - 78 + i * 13, y - 10], [e - 65 + i * 13, y - 10], [e - 69 + i * 13, y + 10], [e - 82 + i * 13, y + 10]),
          i % 2 ? CREAM : 'shell',
        );
      S.put(id, disc(e + 4, y - 6, 14), 'shell')
        .put(id, disc(e + 4, y - 6, 8), CREAM)
        .put(id, disc(e + 4, y - 6, 3), 'shell');
      S.mark(id, e - 40, y);
    }
  });

  // ================================================================ on the card, 120 x 72
  const corn = (x, y, k = 1) =>
    fill(
      `M${r1(x - 7 * k)} ${r1(y + 3 * k)}a${5 * k} ${5 * k} 0 0 1 ${1 * k} ${-8 * k}a${5.4 * k} ${5.4 * k} 0 0 1 ${10 * k} ${-1 * k}a${5 * k} ${5 * k} 0 0 1 ${3 * k} ${8 * k}a${4.6 * k} ${4.6 * k} 0 0 1 ${-7 * k} ${3 * k}a${4.6 * k} ${4.6 * k} 0 0 1 ${-7 * k} ${-2 * k}z`,
      WHITE,
      2,
    ) + fill(disc(x, y, 2.2 * k), Y, 0.8);
  const boot = (x, y, s = 1) => fill(`M${x} ${y}h${11 * s}v14h${9 * s}q${5 * s} 1 ${5 * s} 8h${-25 * s}z`, '#2a2622', 2.4);
  Object.assign(A.DRAWN, {
    'long-barrel': () =>
      fill(disc(24, 36, 17), SKIN, 2.6) +
      fill(oval(22, 30, 4, 5), '#fff', 1.6) +
      fill(oval(32, 30, 3.6, 5), '#fff', 1.6) +
      fill(disc(23.5, 31, 2), HOLE, 0) +
      fill(disc(33, 31, 1.8), HOLE, 0) +
      ink('M21 46q6 -3 11 0', 2.4) +
      fill(poly([38, 33], [104, 30], [108, 36], [104, 42], [38, 40]), Y, 2.6) +
      ink('M58 32v8M76 31.500v9M92 31v10', 2) +
      ink('M97 30q2 -8 -2 -12', 2.4) +
      fill('M95 18q6 -10 15 -5q-3 10 -15 5z', '#5a9b57', 1.8),
    'big-magazine': () =>
      [0, 1, 2]
        .map((i) => fill(box(16 + i * 15, 8 - (i % 2) * 3, 12, 26, 2), RED, 2.4) + fill(box(15 + i * 15, 28 - (i % 2) * 3, 14, 8, 1.5), Y, 2.4))
        .join('') +
      fill('M8 44q26 -16 54 0v20q-27 9 -54 0z', '#5d6b76', 2.6) +
      ink('M14 50q20 -9 42 0', 2) +
      ink('M69 38h12M72 49h14M69 60h12', 3) +
      foe(101, 48, 1),
    'small-shot': () =>
      wall(100, 0, 14, 72) +
      me(12, 56) +
      dash('M22 50L96 22') +
      corn(92, 22, 1.25) +
      corn(76, 14, 1) +
      corn(64, 28, 0.85) +
      bold('M88 32q-6 14 -14 16', Y, 3) +
      foe(64, 56, 1),
    'smg-long-magazine': () =>
      me(24, 36) +
      fill(poly([34, 28], [70, 24], [73, 42], [34, 44]), Y, 2.6) +
      ink('M44 28l1 15M54 27l1 15M64 26l1 16', 2) +
      fill(star(80, 34, 15, 7, 9), '#fff', 2.2) +
      foe(98, 34) +
      ink('M108 20l6 -5M112 32h7M108 48l6 5', 3),
    'smg-first-rounds': () =>
      boot(26, 22) +
      boot(66, 22) +
      bold('M32 48q8 12 18 0t18 0t18 0', Y, 3.2) +
      bold('M86 48q14 6 14 -12', Y, 3.2) +
      fill('M98 40l4 -34l4 1l-4 33z', '#dfe6ec', 1.8) +
      ink('M8 30q-4 8 0 16M112 34q4 8 0 16', 3),
    'smg-fast-trigger': () =>
      ink('M36 14q-7 -6 0 -12M50 14q7 -6 0 -12', 3) +
      bold('M66 30q18 -2 14 12q-3 8 -18 6', WHITE, 4) +
      fill(poly([18, 20], [68, 20], [61, 62], [25, 62]), WHITE, 2.8) +
      fill(oval(43, 20, 25, 6), '#6b3d18', 2.4) +
      fill('M46 28L34 45h9l-5 13l15 -18h-9l6 -12z', Y, 2) +
      ln(90, 16, 112, 16, 3) +
      ln(86, 36, 112, 36, 3) +
      ln(90, 56, 112, 56, 3),
    'rifle-push': () =>
      foe(48, 38) +
      foe(82, 32) +
      fill(star(65, 34, 13, 6, 9), Y, 2) +
      ink('M12 26h16M8 38h18M12 50h16', 3) +
      ink('M96 14l5 -7M106 26l8 -3M100 48l7 5', 3),
    'rifle-still': () =>
      fill(disc(28, 40, 18), SKY, 2.6) +
      fill('M10 36q2 -20 18 -20t18 18z', '#7d8a4e', 2.4) +
      ink('M20 40h6M33 40h6M24 51q5 -3 9 0', 2.6) +
      fill(box(56, 25, 40, 26, 4), C.brass[0], 2.6) +
      fill('M96 25q18 4 22 13q-4 9 -22 13z', Y, 2.6) +
      ink('M62 14v-6M76 14v-9M90 14v-12', 3.4),
    'rifle-spotter': () =>
      wall(58, 18, 12, 54) +
      foe(92, 50) +
      `<path d="M82 40q-5 7 -9 3M101 41q5 7 9 3" fill="none" stroke="${SKY}" stroke-width="4" stroke-linecap="round"/>` +
      fill(box(62, 3, 52, 22, 6) + 'M84 24l5 10l5 -10z', WHITE, 2.4) +
      words('OUCH!', 88, 20, 15, Y) +
      me(20, 50) +
      ink('M34 40q6 9 0 18M42 34q9 14 0 28', 2.6),
    'semi-heavy-ball': () =>
      fill('M22 58h76l8 12h-92z', '#8d949e', 2.4) +
      fill(oval(60, 58, 25, 8), HOLE, 2.4) +
      bold('M60 56v-16', BLUE, 15) +
      bold('M52 42l-15 -8M68 42l15 -8', BLUE, 4) +
      fill(disc(60, 28, 8), SKIN, 2) +
      fill('M50 26q1 -11 10 -11t10 11z', '#163f8c', 2) +
      fill(box(76, 0, 32, 14, 3), Y, 2.4) +
      bold('M92 14l9 22', '#a86c2c', 4) +
      ink('M44 8l-6 -5M52 5l-2 -5', 3),
    'ar-big-curve': () =>
      fill(box(10, 14, 16, 46, 3), '#3b3f45', 2.6) +
      [0, 1, 2, 3, 4]
        .map((i) =>
          fill(
            poly([26 + i * 11, 18], [31.5 + i * 11, 10], [37 + i * 11, 18], [37 + i * 11, 56], [31.5 + i * 11, 64], [26 + i * 11, 56]),
            i % 2 ? WHITE : Y,
            2.2,
          ),
        )
        .join('') +
      fill(box(81, 14, 13, 46, 3), '#3b3f45', 2.6) +
      note(105, 28, 1) +
      ink('M100 48h14M106 42l-7 6l7 6', 3),
    'pistol-long-barrel': () =>
      fill(poly([6, 40], [30, 36], [30, 48], [6, 46]), '#5d6b76', 2.2) +
      [0, 1, 2, 3].map((i) => fill(box(30 + i * 13, 35, 13, 14, 1), i % 2 ? WHITE : RED, 2.2)).join('') +
      bold('M82 42q22 1 20 -14q-2 -12 -13 -10q-9 3 -6 11q4 6 9 1', Y, 6) +
      ink('M40 24l-3 -9M54 22v-10M68 24l4 -9', 3) +
      foe(108, 58, 1),
  });
  for (const id of ['long-barrel', 'smg-fast-trigger', 'rifle-spotter', 'ar-big-curve']) A.STILL.add(id);

  // ================================================================ on the range
  const sin = Math.sin,
    cos = Math.cos,
    abs = Math.abs,
    GUNZ = 1.05;
  const ahead = (o, a, d, z) => [o.x + cos(a) * d, o.y + sin(a) * d, z];
  // a man goes red, white, blue: how long it is since something happened, 1 to 0
  const since = (W, t, s) => Math.max(0, 1 - (W.t - (t ?? -99)) / s);

  // what grows out of his gun
  V.GUNS.push(({ W, P, back, z, len, ids, out }) => {
    const q = W.trick || {},
      n = q.grown || 0,
      k = since(W, q.noseT, 0.18);
    if (ids.includes('long-barrel') && W.g.liarNose) {
      const l = 0.16 + n * 0.34 + k * 0.1;
      out.push(['nose', P(len - 0.06 - back, 0, z), P(len + l - back, 0, z), 0.1]);
      if (n > 1) out.push(['leaf', P(len + l * 0.7 - back, 0, z + 0.12), P(len + l * 0.7 + 0.08 - back, 0.05, z + 0.2), 0.09]);
    }
    if (ids.includes('pistol-long-barrel') && W.g.blower) {
      const m = 1 + n * 2;
      for (let i = 0; i < m; i++) out.push([i % 2 ? 'paper' : 'red', P(len + i * 0.13 - back, 0, z), P(len + i * 0.13 + 0.09 - back, 0, z), 0.09]);
    }
    if (ids.includes('small-shot')) out.push(['paper', P(0.36 - back, 0, z + 0.14), P(0.37 - back, 0, z + 0.15), 0.17]);
    if (ids.includes('smg-long-magazine'))
      out.push(['nose', P(0.34 - back, 0.34 + 0.22 * since(W, q.elbowT && q.elbowAt.t, 0.25), z), P(0.35 - back, 0.36, z), 0.14]);
    if (ids.includes('rifle-push')) out.push(['steel', P(len - 0.08 - back, 0, z), P(len - 0.06 - back, 0, z), 0.17]);
    if (ids.includes('ar-big-curve')) {
      const s = 0.06 * since(W, q.squeeze, 0.12);
      out.push(
        ['red', P(0.4 - back, 0, z - 0.16), P(0.44 - back, 0, z - 0.2 - s), 0.13],
        ['paper', P(0.45 - back, 0, z - 0.3 - s), P(0.46 - back, 0, z - 0.31 - s), 0.12],
      );
    }
    if (ids.includes('smg-fast-trigger') && W.g.coffee) out.push(['paper', P(0.16 - back, 0, z + 0.16), P(0.16 - back, 0, z + 0.2), 0.13]);
  });

  V.MORE.push({
    high(W, o) {
      if (o.kind !== 'popcorn') return;
      const u = Math.min(1, (W.t - o.t) / Math.max(0.05, o.at - o.t)),
        x = o.x + (o.x1 - o.x) * u,
        y = o.y + (o.y1 - o.y) * u,
        z = 0.15 + 1.5 * sin(u * PI) + 0.8 * u;
      this.fade(0.25, () => this.dot(x, y, 0, 0.12, INK, 0));
      const a = o.s * 6 + W.t * 9;
      for (let i = 0; i < 3; i++) this.dot(x + cos(a + i * 2.1) * 0.09, y + sin(a + i * 2.1) * 0.05, z + sin(a + i * 2.1) * 0.08, 0.13, WHITE, 2.6);
      this.dot(x, y, z, 0.05, Y, 0);
    },
    foe(W, f) {
      const t = W.t,
        g = W.g;
      if (f.dead) return;
      if (f.sewT > t) {
        // a thread around both boots
        const c = [];
        for (let i = 0; i <= 14; i++) c.push([f.x + cos((i / 14) * 2 * PI) * 0.36, f.y + sin((i / 14) * 2 * PI) * 0.26, 0.16 + 0.05 * sin(i * 2.4)]);
        for (const [w, col] of [
          [9, INK],
          [4.6, '#ffffff'],
        ])
          for (let i = 0; i < 14; i++) this.line(this.see(...c[i]).slice(0, 2), this.see(...c[i + 1]).slice(0, 2), col, w * this.k);
        const e = this.see(f.x + 0.36, f.y, 0.2),
          h = this.see(f.x + 0.66, f.y, 0.5 + 0.1 * sin(t * 12));
        this.line(e.slice(0, 2), h.slice(0, 2), INK, 5 * this.k);
      }
      if (g.tentPeg && f.peggyT > t && f.peggy) {
        // broken street around his knees, more with every hit
        const n = 4 + f.peggy * 3,
          r = 0.32 + 0.09 * f.peggy;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * 2 * PI + f.id;
          if (sin(a) > 0.5) continue; // the far side is behind him
          this.dot(
            f.x + cos(a) * r,
            f.y + sin(a) * r * 0.9,
            0.06 + 0.1 * f.peggy * (0.6 + 0.4 * abs(sin(i * 5))),
            0.09 + 0.03 * (i % 3),
            i % 2 ? '#b8b0a0' : '#8d8778',
            2.4,
          );
        }
      }
      if (f.cry > t) {
        // two fountains
        for (const s of [-1, 1])
          for (let i = 0; i < 3; i++) {
            const k = (t * 1.8 + i / 3) % 1;
            this.fade(1.4 - k, () => this.dot(f.x + s * (0.16 + 0.55 * k), f.y, 1.62 + 0.9 * k - 2 * k * k, 0.075, SKY, 2.2));
          }
      }
    },
  });
  const was = V.View.prototype.soldier;
  V.View.prototype.soldier = function (o, W, side, mine) {
    const r = was.call(this, o, W, side, mine);
    if (mine) onMe.call(this, o, W);
    return r;
  };
  function onMe(o, W) {
    const g = W.g,
      q = W.trick,
      t = W.t;
    if (o.dead) return;
    if (g.breath && root.TRICKS.lungs) {
      // he turns blue and swells
      const n = root.TRICKS.lungs(W, g),
        u = n / g.breath[1];
      if (n) {
        const late = t - q.inT > g.breath[4] - 0.8 ? 0.05 * sin(t * 50) : 0;
        for (const s of [-1, 1])
          this.dot(
            o.x + cos(o.aim) * 0.12 - sin(o.aim) * s * (0.1 + 0.1 * u),
            o.y + sin(o.aim) * 0.12 + cos(o.aim) * s * (0.1 + 0.1 * u),
            1.5 + late,
            0.09 + 0.07 * u,
            u > 0.7 ? '#5bb8f0' : '#a9d8f2',
            2.4,
          );
        const a = ahead(o, o.aim, 1.35, GUNZ);
        this.dot(...a, 0.07 + 0.05 * n, Y, 2.6);
      }
    }
    if (g.coffee && q.cups) {
      // steam, more with every cup
      for (let i = 0; i < q.cups; i++) {
        const k = (t * (0.7 + q.cups * 0.12) + i / q.cups) % 1;
        this.fade(0.9 * (1 - k), () => this.dot(o.x + 0.14 * sin(k * 8 + i * 2), o.y, 1.5 + k * 1.1, 0.07 + 0.09 * k, '#ffffff', 1.6));
      }
    }
    if (g.accordion && t - (q.squeeze ?? -9) < 0.12) {
      const c = this.see(o.x + 0.5, o.y, 1.7);
      this.text('♪', c[0], c[1], 34, Y, INK, 'center', 'Bangers, Impact, sans-serif', 400);
    }
  }
  void [puff, lying, star];
})(typeof self !== 'undefined' ? self : globalThis);
