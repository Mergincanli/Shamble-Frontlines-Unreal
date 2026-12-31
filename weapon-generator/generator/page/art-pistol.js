// Draws the cards of set-pistol.js: what sits on the gun, the picture on the card, and what you see of it on the firing range.
// The gun: 480 x 164, x runs from the butt to the muzzle, the sheet is mirrored at the end. The card: 120 x 72. The range: metres through see().
(function (root) {
  const A = root.ART,
    { C, Y, INK, PALE, PALE2, r1, box, disc, poly, star, ln, fill, me, foe, chev, clock, rnd } = A.KIT,
    PI = Math.PI,
    HOLE = '#1d2126',
    PAPER = ['#f4eddb', '#d8ccb0', '#ffffff'],
    GOO = ['#b9d23c', '#8aa324', '#e6f58c'],
    RED = C.shell[0],
    BLUE = '#1f6ff0';

  // ================================================================ small tools
  // the same path somewhere else: moved to x, y, k times as big, turned by deg
  const move = (d, x, y, k = 1, deg = 0) => {
    const a = (deg * PI) / 180,
      c = Math.cos(a) * k,
      s = Math.sin(a) * k,
      n2 = (n) => Math.round(n * 100) / 100,
      t = d.match(/[a-z]|-?\d*\.?\d+/gi),
      out = [];
    let i = 0,
      cmd = '';
    const pair = (rel) => {
      const p = +t[i++],
        q = +t[i++];
      out.push(n2(p * c - q * s + (rel ? 0 : x)), n2(p * s + q * c + (rel ? 0 : y)));
    };
    while (i < t.length) {
      if (/[a-z]/i.test(t[i])) cmd = t[i++];
      const rel = cmd === cmd.toLowerCase();
      if (cmd === 'z' || cmd === 'Z') out.push('z');
      else if (cmd === 'h' || cmd === 'v') {
        const n = +t[i++];
        out.push('l', n2(cmd === 'h' ? n * c : -n * s), n2(cmd === 'h' ? n * s : n * c));
      } else if (cmd === 'a' || cmd === 'A') {
        out.push(cmd, n2(+t[i++] * k), n2(+t[i++] * k), +t[i++] + deg, t[i++], t[i++]);
        pair(rel);
      } else {
        out.push(cmd);
        for (let n = { q: 2, c: 3, s: 2 }[cmd.toLowerCase()] || 1; n--;) pair(rel);
      }
    }
    return out.join(' ');
  };
  // draws something small on its own sheet and sets it down on the big one
  const stamp = (S, x, y, k, deg, draw) => {
    const T = new S.constructor();
    draw(T);
    for (const s of T.s) {
      const o = { ...s };
      for (const n of ['d', 'low', 'top', 'line']) if (s[n]) o[n] = move(s[n], x, y, k, deg);
      if (s.line) o.w = Math.max(1.4, s.w * Math.min(1, k * 1.2));
      S.s.push(o);
    }
  };
  const pill = (x1, y1, x2, y2, w) => {
    const l = Math.hypot(x2 - x1, y2 - y1) || 1,
      a = (-(y2 - y1) / l) * (w / 2),
      b = ((x2 - x1) / l) * (w / 2);
    return `M${r1(x1 - a)} ${r1(y1 - b)}L${r1(x2 - a)} ${r1(y2 - b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x2 + a)} ${r1(y2 + b)}L${r1(x1 + a)} ${r1(y1 + b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x1 - a)} ${r1(y1 - b)}z`;
  };
  // a smooth line through points, and a body along it
  const through = (p) => (t) => {
    const n = p.length - 1,
      i = Math.min(n - 1, Math.max(0, Math.floor(t * n))),
      u = t * n - i,
      at = (j) => p[Math.max(0, Math.min(n, j))],
      f = (k) => {
        const [a, b, c, d] = [at(i - 1)[k], at(i)[k], at(i + 1)[k], at(i + 2)[k]];
        return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)));
      };
    return [f(0), f(1)];
  };
  const edges = (f, w, n = 30) => {
    const side = (t, k) => {
      const [x, y] = f(t),
        [a, b] = f(t - 0.004),
        [p, q] = f(t + 0.004),
        l = Math.hypot(p - a, q - b) || 1,
        o = w(t) * k;
      return [x - ((q - b) / l) * o, y + ((p - a) / l) * o];
    };
    return (k, from = 0, to = 1) => Array.from({ length: n + 1 }, (_, i) => side(from + ((to - from) * i) / n, k));
  };
  const tube = (S, by, f, w, c, n) => {
    const e = edges(f, w, n);
    return S.put(by, poly(...e(-1), ...e(1).reverse()), c, {
      low: poly(...e(0.3), ...e(1).reverse()),
      top: poly(...e(-0.72, 0.03, 0.97), ...e(-0.44, 0.03, 0.97).reverse()),
    });
  };
  // a bent arrow around x, y: from angle a to angle b, w thick, squash = how flat it lies
  const arrow = (x, y, r, a, b, w, squash = 1) => {
    const at = (t, q) => [x + Math.cos(t) * q, y + Math.sin(t) * q * squash],
      s = b > a ? 1 : -1,
      n = 16,
      edge = (q) => Array.from({ length: n + 1 }, (_, i) => at(a + ((b - a) * i) / n, q));
    return poly(...edge(r + w / 2), at(b, r + w * 1.3), at(b + (s * w * 1.9) / r, r), at(b, r - w * 1.3), ...edge(r - w / 2).reverse());
  };
  const rect = (x0, y0, x1, y1) => [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ];

  // ---- the three toy guns, used on the gun, on the cards and on the range. [what it is made of, corners]
  const TOY = {
    shotgun: [
      [
        'wood',
        [
          [-60, -4],
          [-26, -12],
          [-26, 8],
          [-40, 10],
          [-55, 24],
        ],
      ],
      ['steel', rect(-30, -14, 6, 11)],
      ['dark', rect(4, -14, 48, -2)],
      ['dark', rect(4, 0, 48, 11)],
      ['wood', rect(12, 5, 33, 17)],
      ['tip', rect(45, -17, 61, -1)],
      ['tip', rect(45, -1, 61, 14)],
    ],
    smg: [
      ['dark', rect(-54, -8, -28, 0)],
      ['dark', rect(-62, -12, -52, 14)],
      [
        'dark',
        [
          [-4, 6],
          [12, 6],
          [20, 38],
          [4, 41],
        ],
      ],
      [
        'wood',
        [
          [-26, 6],
          [-12, 6],
          [-17, 28],
          [-31, 25],
        ],
      ],
      ['steel', rect(-32, -15, 24, 9)],
      ['dark', rect(22, -9, 46, 2)],
      ['tip', rect(42, -14, 59, 7)],
    ],
    rifle: [
      [
        'wood',
        [
          [-72, -2],
          [-34, -11],
          [14, -11],
          [14, 6],
          [-34, 6],
          [-48, 9],
          [-68, 20],
        ],
      ],
      ['dark', rect(12, -10, 62, -1)],
      ['dark', rect(-16, -18, -8, -9)],
      ['steel', rect(-30, -27, 8, -16)],
      [
        'tip',
        [
          [58, -14],
          [74, -17],
          [74, 6],
          [58, 3],
        ],
      ],
    ],
  };
  const toyOn = (S, by, kind, x, y, k, deg, gold) =>
    stamp(S, x, y, k, deg, (T) => {
      for (const [m, p] of TOY[kind]) {
        const ys = p.map((q) => q[1]),
          c = m === 'tip' ? 'shell' : gold ? (m === 'dark' ? 'brass' : m === 'wood' ? 'wood' : 'sun') : m;
        void ys;
        T.put(by, poly(...p), c);
      }
    });
  const toyPic = (kind, x, y, k, deg, c = Y, tip = RED) =>
    TOY[kind].map(([m, p]) => fill(move(poly(...p), x, y, k, deg), m === 'tip' ? tip : c, 1.8)).join('');

  // ---- the boxing glove: its middle is 0, 0 and it hits to the right
  const GLOVE = 'M-24 -18Q-20 -31 4 -31Q36 -31 37 -1Q37 24 12 28L-20 25Q-27 6 -24 -18z',
    THUMB = 'M-14 -16Q-4 -27 12 -21Q22 -14 13 -5Q2 2 -10 -1z',
    CUFF = 'M-42 -17L-21 -19L-18 25L-40 23Q-44 3 -42 -17z';
  const gloveOn = (S, by, x, y, k, deg, c = 'shell') =>
    stamp(S, x, y, k, deg, (T) => {
      T.put(by, GLOVE, c, {
        low: 'M-24 10Q10 22 37 -4Q37 24 12 28L-20 25Q-24 18 -24 10z',
        top: 'M2 -27Q26 -27 31 -10Q22 -21 0 -22z',
      });
      T.put(by, THUMB, c, { top: 'M-6 -17Q2 -22 9 -18Q2 -17 -4 -12z' });
      T.put(by, CUFF, PAPER, { low: 'M-43 8L-19 10L-18 25L-40 23z' }).ink(by, 'M-36 -6l12 6M-36 2l12 -8M-35 9l11 6M-35 15l11 -7', 2.4);
    });
  const glovePic = (x, y, k, deg = 0, c = Y) =>
    fill(move(CUFF, x, y, k, deg), '#ffffff') + fill(move(GLOVE, x, y, k, deg), c) + fill(move(THUMB, x, y, k, deg), c, 1.8);
  const spring = (S, by, x0, y0, x1, y1, h, n) => {
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n,
        x = x0 + (x1 - x0) * u,
        y = y0 + (y1 - y0) * u;
      S.put(by, pill(x - 3.5, y - h, x + 3.5, y + h, 6.5), 'steel');
    }
  };
  const helmet = (S, by, x, y, k, deg, c) =>
    stamp(S, x, y, k, deg, (T) => {
      T.put(by, 'M-21 6Q-22 -20 0 -20Q22 -20 21 6z', c, { low: 'M-21 -1Q0 5 21 -1L21 6L-21 6z', top: 'M-13 -8Q-10 -15 -2 -16Q-8 -12 -9 -6z' });
      T.put(by, box(-26, 4, 52, 7, 3.5), c);
    });
  // two round eyes that look to the muzzle
  const eyes = (S, by, x, y, r, gap, dx = 0.35, dy = 0) => {
    for (const s of [-1, 1]) {
      S.put(by, disc(x + (s * gap) / 2, y, r), '#ffffff');
      S.put(by, disc(x + (s * gap) / 2 + r * dx, y + r * dy, r * 0.48), HOLE);
    }
  };

  // where things are on the four drawings
  const AT = {
    allies: { y: 38, h: 16, mid: 46, top: 30, under: 80, grip: [146, 100], butt: [118, 148], back: [100, 54], poster: [197, 58] },
    soviets: { y: 40, h: 18, mid: 49, top: 30, under: 83, grip: [146, 100], butt: [118, 148], back: [104, 50], poster: [206, 56] },
    empire: { y: 46, h: 12, mid: 52, top: 40, under: 62, grip: [128, 100], butt: [92, 148], back: [88, 52], poster: [206, 60] },
    revolver: { y: 40, h: 20, mid: 50, top: 40, under: 66, grip: [128, 122], butt: [92, 146], back: [104, 60], poster: [0, 0] },
  };
  const drop = (S, id) => (S.s = S.s.filter((s) => s.by !== id));

  // ================================================================ on the pistol
  (A.ADD.pistol = A.ADD.pistol || []).push((S, has, o) => {
    const look = o.side === 'none' || !AT[o.side] ? 'allies' : o.side,
      G = AT[look],
      end = o.x,
      cat = has('copycat'),
      ball = has('keep-it-rolling'),
      box1 = has('boxing-glove');
    // ---- a hand that already did something here makes room
    if ((cat || box1) && has('pistol-finders')) {
      drop(S, 'pistol-finders');
      const [x, y] = cat ? [450, 58] : [44, 38],
        real = has('the-real-thing');
      if (real) S.put('the-real-thing', star(x, y + 2, 31, 20, 11), 'sun');
      stamp(S, x, y, cat ? 0.48 : 0.56, cat ? -10 : 14, (T) => {
        for (const [m, p] of TOY.smg) T.put('pistol-finders', poly(...p), m === 'tip' ? 'dark' : m);
      });
      S.mark('pistol-finders', x, y);
    }
    if ((cat || box1) && has('pistol-empty-hand')) drop(S, 'pistol-empty-hand');

    // ---- the copycat: ears, a face around the muzzle, a tail, and a paw with the toy
    if (cat) {
      const id = 'copycat',
        x = end - 34,
        y = G.mid,
        fur = 'amber';
      const [bx, by] = G.back,
        tail = through([
          [bx + 6, by + 8],
          [bx - 26, by + 22],
          [bx - 58, by + 10],
          [bx - 66, by - 20],
          [bx - 46, by - 36],
        ]);
      tube(S, id, tail, (t) => 8.5 - 2 * t, fur);
      for (const t of [0.3, 0.45, 0.6, 0.75]) {
        const e = edges(tail, () => 8.2 - 2 * t, 2);
        S.put(id, poly(...e(-1, t, t + 0.055), ...e(1, t, t + 0.055).reverse()), 'walnut');
      }
      // ears first, so that the head lies over them
      for (const s of [-1, 1]) {
        S.put(id, poly([x + s * 25, y - 34 + (s > 0 ? 0 : 0)], [x + s * 27, y - 8], [x + s * 5, y - 22]), fur);
        S.put(id, poly([x + s * 22.5, y - 28], [x + s * 23, y - 15], [x + s * 12, y - 22]), 'shell');
      }
      S.put(
        id,
        `M${x - 29} ${y}Q${x - 29} ${y - 26} ${x} ${y - 26}Q${x + 29} ${y - 26} ${x + 29} ${y}Q${x + 29} ${y + 25} ${x} ${y + 25}Q${x - 29} ${y + 25} ${x - 29} ${y}z`,
        fur,
        {
          low: `M${x - 28} ${y + 8}Q${x} ${y + 24} ${x + 28} ${y + 8}Q${x + 24} ${y + 25} ${x} ${y + 25}Q${x - 24} ${y + 25} ${x - 28} ${y + 8}z`,
        },
      );
      S.ink(id, `M${x} ${y - 25}v9M${x - 9} ${y - 24}v7M${x + 9} ${y - 24}v7`, 3.2);
      eyes(S, id, x, y - 5, 7.5, 24, 0.2, 0.05);
      S.put(id, poly([x - 5, y + 4], [x + 5, y + 4], [x, y + 9.5]), 'shell');
      if (has('laughing-stock')) {
        // he laughs, and so will they
        S.put(
          'laughing-stock',
          `M${x - 17} ${y + 9}Q${x} ${y + 14} ${x + 17} ${y + 9}Q${x + 14} ${y + 26} ${x} ${y + 26}Q${x - 14} ${y + 26} ${x - 17} ${y + 9}z`,
          HOLE,
        );
        S.put('laughing-stock', `M${x - 9} ${y + 22}Q${x} ${y + 16} ${x + 9} ${y + 22}Q${x} ${y + 28} ${x - 9} ${y + 22}z`, 'shell').ball(
          'laughing-stock',
          x,
          y + 5,
          7.5,
          'soviets',
        );
        S.mark('laughing-stock', x, y + 18);
      } else S.ink(id, `M${x} ${y + 10}v4M${x - 9} ${y + 14}q5 6 9 0q4 6 9 0`, 2.4);
      S.ink(id, `M${x - 22} ${y + 6}l-17 -3M${x - 21} ${y + 11}l-16 4M${x + 22} ${y + 6}l17 -3M${x + 21} ${y + 11}l16 4`, 2.2).mark(id, x, y - 20);
      // the paw
      const hold = has('collector') ? 'collector' : id;
      S.put(id, pill(258, G.under + 2, 288, 112, 17), fur, { low: pill(253, G.under + 7, 283, 116, 7) });
      S.put(id, pill(267, 88, 260, 100, 4), 'walnut');
      if (has('collector')) {
        // one of each, on hooks
        S.bar(hold, 272, 100, 186, 8, 'brass', 4);
        for (const [i, k] of [
          [0, 'shotgun'],
          [1, 'smg'],
          [2, 'rifle'],
        ]) {
          const x0 = 304 + i * 62;
          S.ink(hold, `M${x0} 106v14`, 3);
          toyOn(S, hold, k, x0, 130 + (k === 'rifle' ? 4 : k === 'smg' ? -2 : 0), 0.44, 10 - i * 4);
        }
        S.mark(hold, 366, 130);
      } else {
        const better = has('better-than-yours');
        toyOn(S, better ? 'better-than-yours' : id, 'shotgun', 344, 118, better ? 1.02 : 0.86, -5, better);
        if (better) {
          // first prize
          S.put('better-than-yours', poly([318, 126], [310, 156], [320, 150], [326, 158], [332, 130]), 'allies')
            .ball('better-than-yours', 325, 124, 12, 'soviets')
            .put('better-than-yours', star(325, 124, 8, 3.6, 5), '#ffffff');
          S.mark('better-than-yours', 372, 112);
        }
        if (has('laughing-stock')) {
          S.ink('laughing-stock', 'M398 108L436 96', 4.4);
          S.put('laughing-stock', 'M436 98Q452 88 470 98L470 136Q452 126 436 136z', PAPER)
            .ink('laughing-stock', 'M444 112q3 -5 6 0M457 112q3 -5 6 0', 2.6)
            .put('laughing-stock', 'M445 118h17q-1 9 -8.500 9t-8.500 -9z', 'shell');
        }
      }
      stamp(S, 291, 113, 1, 30, (T) => {
        T.ball(id, 0, 0, 13, fur);
        T.ink(id, 'M4 -11q7 2 8 5M8 -3q5 1 5 4M6 5q4 1 3 5', 2.2);
      });
      if (has('pistol-empty-hand')) {
        stamp(S, 291, 113, 0.8, 34, (T) => {
          T.put('pistol-empty-hand', 'M-6 -22Q8 -24 10 -14Q14 -8 10 -3Q14 3 10 8Q13 15 8 21Q2 26 -6 24z', 'sun');
          for (let i = 0; i < 4; i++) T.put('pistol-empty-hand', disc(0, -14 + i * 10.5, 2.6), HOLE);
        });
        S.mark('pistol-empty-hand', 292, 120);
      }
    }

    // ---- a row of balls that grow, and the biggest sits on the muzzle
    if (ball) {
      const id = 'keep-it-rolling',
        bowl = has('bowling-night'),
        ride = has('along-for-the-ride'),
        x = Math.min(end + 27, 424),
        y = G.mid + 6,
        r = 34;
      S.bar(id, 134, G.top - 3, 92, 5, 'brass', 2);
      for (const [px, q] of [
        [142, 3.6],
        [154, 5],
        [169, 6.6],
        [187, 8],
        [208, 9.6],
      ])
        S.ball(id, px, G.top - 1.5 - q, q, 'sun');
      if (has('ball-return')) {
        // the way back runs under the barrel
        const id2 = 'ball-return',
          f = through([
            [end + 34, 100],
            [end + 6, 124],
            [320, 128],
            [268, 120],
            [246, 100],
          ]);
        tube(S, id2, f, () => 12, 'walnut');
        const e = edges(f, () => 7);
        S.put(id2, poly(...e(-1), ...e(1).reverse()), HOLE);
        for (const [t, q] of [
          [0.22, 13],
          [0.5, 10],
          [0.75, 7.5],
        ])
          S.ball(id2, ...f(t), q, 'sun');
        S.put(id2, poly([252, 106], [236, 100], [241, 84], [254, 92]), 'sun').mark(id2, ...f(0.5));
      }
      if (ride) {
        // somebody is in there somewhere
        const id2 = 'along-for-the-ride',
          limb = (x1, y1, x2, y2, c, w = 12) => S.put(id2, pill(x1, y1, x2, y2, w), c);
        limb(x - 14, y + 22, x - 28, y + 46, 'allies', 14);
        S.put(id2, move('M-7 -7L7 -7L8 3L18 6Q20 12 16 13L-7 13z', x - 31, y + 56, 1, 24), 'dark');
        limb(x + 14, y + 24, x + 26, y + 46, 'allies', 14);
        S.put(id2, move('M-7 -7L7 -7L8 3L18 6Q20 12 16 13L-7 13z', x + 30, y + 55, 1, -20), 'dark');
        limb(x + 24, y - 14, x + 48, y - 26, 'allies', 12);
        S.ball(id2, x + 53, y - 29, 7.5, 'wood');
        S.mark(id2, x + 29, y + 50);
      }
      const c = bowl ? 'empire' : 'sun';
      void c;
      S.ball(id, x, y, r, 'sun')
        .put(id, disc(x - 13, y - 13, 6), C.sun[2])
        .mark(id, x + 8, y + 6);
      if (bowl) {
        const id2 = 'bowling-night';
        for (const [a, b] of [
          [4, -13],
          [18, -9],
          [9, 3],
        ])
          S.put(id2, disc(x + a, y + b, 4.6), HOLE);
        // three pins, and they are not going to stand for long
        for (const [px, py, a] of [
          [x - 26, 122, -24],
          [x + 6, 126, 8],
          [x + 38, 120, 34],
        ])
          stamp(S, px, py, 1, a, (T) => {
            T.put(id2, 'M-7 -20Q-8 -32 0 -32Q8 -32 7 -20Q5 -12 8 -4Q14 10 9 26L-9 26Q-14 10 -8 -4Q-5 -12 -7 -20z', PAPER, {
              low: 'M3 -30Q8 -28 7 -20Q5 -12 8 -4Q14 10 9 26L2 26Q8 8 2 -6Q-1 -18 3 -30z',
            });
            T.put(id2, 'M-6.500 -18L6.500 -18L6 -12L-6 -12z', 'shell');
          });
        S.mark(id2, x + 6, 130);
      }
      if (ride) {
        S.put('along-for-the-ride', move('M-19 6Q-20 -18 0 -18Q20 -18 19 6z', x - 6, y - 22, 0.86, -14), 'allies').put(
          'along-for-the-ride',
          move(box(-24, 4, 48, 7, 3.5), x - 6, y - 22, 0.86, -14),
          'allies',
        );
        S.put('along-for-the-ride', disc(x - 8, y - 6, 4) + disc(x + 7, y - 10, 4), '#ffffff').put(
          'along-for-the-ride',
          disc(x - 7, y - 5, 1.8) + disc(x + 8, y - 9, 1.8),
          HOLE,
        );
        S.put('along-for-the-ride', disc(x + 3, y + 6, 6), HOLE);
      }
    }

    // ---- the glove on its spring
    if (box1) {
      const id = 'boxing-glove',
        big = has('haymaker'),
        glue = has('sticky-glove'),
        y = big ? 104 : 98,
        gx = big ? 400 : 394;
      S.put(id, poly([246, G.under - 3], [272, G.under - 3], [272, 112], [246, 112]), 'dark', {
        low: poly([264, G.under - 3], [272, G.under - 3], [272, 112], [264, 112]),
      });
      if (has('one-two')) {
        S.put('one-two', poly([250, 110], [268, 110], [268, 144], [250, 144]), 'dark');
        spring(S, 'one-two', 268, 136, 300, 136, 10, 3);
        gloveOn(S, 'one-two', 336, 134, 0.86, 0, 'soviets');
        S.mark('one-two', 344, 136);
      }
      spring(S, id, 273, y, big ? 344 : 352, y, big ? 15 : 12, big ? 9 : 6);
      if (glue) {
        const id2 = 'sticky-glove';
        helmet(S, id2, 451, 93, 1.08, 84, 'allies');
        S.put(
          id2,
          'M418 74Q436 70 446 78Q452 96 444 112Q436 118 431 112L431 134A5 5 0 0 1 421 134L421 118L414 116L414 146A5 5 0 0 1 404 146L404 122Q398 98 418 74z',
          GOO,
          { top: 'M424 80Q434 77 440 82Q434 84 426 92z' },
        );
      }
      gloveOn(S, id, gx, y, big ? 1.4 : 1, big ? -3 : 0);
      S.mark(id, gx + 8, y);
      if (glue) {
        const id2 = 'sticky-glove';
        S.put(
          id2,
          'M402 70Q420 64 430 74Q437 88 434 104Q428 100 426 110L426 126A4.500 4.500 0 0 1 417 126L417 112Q412 104 410 114A4.500 4.500 0 0 1 401 112Q396 88 402 70z',
          GOO,
          { top: 'M409 74Q419 70 425 78Q417 78 411 88z' },
        ).mark(id2, 420, 92);
      }
      if (big) {
        // a key to wind it up
        const id2 = 'haymaker';
        S.bar(id2, 254, 110, 10, 18, 'steel', 2);
        S.put(id2, `${disc(246, 138, 13)}${disc(272, 138, 13)}${disc(246, 138, 5.5)}${disc(272, 138, 5.5)}`, 'brass', { even: 1 })
          .bar(id2, 252, 126, 14, 13, 'brass', 3)
          .mark(id2, 259, 134);
        S.ink('haymaker', 'M352 146q8 9 18 9M446 66q9 6 11 15', 3.4);
      }
      if (has('pistol-empty-hand')) {
        const x = big ? 436 : 420;
        stamp(S, x, y - 2, big ? 1.2 : 0.95, 0, (T) => {
          T.put('pistol-empty-hand', 'M-6 -22Q8 -24 10 -14Q14 -8 10 -3Q14 3 10 8Q13 15 8 21Q2 26 -6 24z', 'sun');
          for (let i = 0; i < 4; i++) T.put('pistol-empty-hand', disc(0, -14 + i * 10.5, 2.6), HOLE);
        });
        S.mark('pistol-empty-hand', x + 4, y + 10);
      }
      if (has('title-fight')) {
        const x = look === 'empire' ? 226 : 292,
          t = look === 'empire' ? 37 : 34;
        S.put('title-fight', `M${x - 17} ${t}Q${x - 14} ${t - 24} ${x} ${t - 25}Q${x + 14} ${t - 24} ${x + 17} ${t}z`, 'sun', {
          low: `M${x - 17} ${t}L${x - 15.5} ${t - 7}L${x + 15.5} ${t - 7}L${x + 17} ${t}z`,
        }).ball('title-fight', x, t + 3, 4.5, 'shell');
      }
    }

    // ---- the small parts
    if (has('pistol-bungee')) {
      const id = 'pistol-bungee',
        [x, y] = G.butt,
        n = 4,
        l = x - 24,
        pts = [[x, y - 2]];
      for (let i = 1; i <= n * 2; i++) pts.push([x - (l * i) / (n * 2 + 0.5), 148 + (i % 2 ? 9 : -7)]);
      pts.push([20, 146]);
      if (has('yo-yo'))
        tube(
          S,
          'yo-yo',
          through([
            [x + 40, 150],
            [214, 158],
            [262, 152],
            [296, 140],
          ]),
          () => 4,
          'soviets',
          24,
        );
      tube(S, id, through(pts), () => 4, 'soviets', 60);
      if (has('yo-yo')) S.ball('yo-yo', 27, 132, 18, 'sun').ball('yo-yo', 27, 132, 8, 'shell');
      else
        S.put(id, poly([12, 118], [26, 118], [22, 160], [16, 160]), 'steel', { low: poly([20, 118], [26, 118], [22, 160], [18, 160]) }).bar(
          id,
          7,
          112,
          24,
          10,
          'steel',
          3,
        );
      S.mark(id, 52, 148);
    }
    if (has('pistol-big-mouth')) {
      const id = 'pistol-big-mouth',
        [x, y] = G.grip;
      eyes(S, id, x - 2, y - 11, 9, 19);
      S.put(
        id,
        `M${x - 20} ${y + 3}Q${x} ${y - 3} ${x + 18} ${y + 3}Q${x + 17} ${y + 30} ${x - 3} ${y + 30}Q${x - 20} ${y + 30} ${x - 20} ${y + 3}z`,
        HOLE,
      );
      S.put(
        id,
        `M${x - 12} ${y + 24}Q${x - 2} ${y + 14} ${x + 9} ${y + 23}Q${x + 3} ${y + 30} ${x - 3} ${y + 30}Q${x - 10} ${y + 29} ${x - 12} ${y + 24}z`,
        'shell',
      );
      S.put(id, `M${x - 14} ${y + 2}L${x + 12} ${y + 2}L${x + 11} ${y + 8}L${x - 13} ${y + 8}z`, '#ffffff').mark(id, x, y + 14);
      if (!cat) {
        const q = 48,
          p = look === 'empire' ? 94 : 100;
        S.put(
          id,
          `M${q - 26} ${p - 15}Q${q - 26} ${p - 24} ${q - 16} ${p - 24}L${q + 14} ${p - 24}Q${q + 24} ${p - 24} ${q + 24} ${p - 14}L${q + 24} ${p - 6}L${q + 36} ${p}L${q + 23} ${p + 4}Q${q + 21} ${p + 11} ${q + 14} ${p + 11}L${q - 16} ${p + 11}Q${q - 26} ${p + 11} ${q - 26} ${p}z`,
          '#ffffff',
        );
        S.put(id, poly([q - 4, p - 19], [q + 4, p - 19], [q + 2, p - 2], [q - 2, p - 2]) + disc(q, p + 4, 3), 'shell');
      }
    }
    if (has('pistol-wanted')) {
      const id = 'pistol-wanted';
      stamp(S, ...G.poster, 1, -5, (T) => {
        T.put(id, 'M-19 -26L18 -25L20 22L8 25L2 21L-8 26L-20 23z', ['#f2dc9a', '#d6b765', '#fff3cc']);
        T.bar(id, -13, -21, 27, 6, 'shell', 1);
        T.ball(id, 0, 0, 10, 'wood').put(id, 'M-12 -1Q-12 -13 0 -13Q12 -13 12 -1z', 'allies');
        T.ink(id, 'M-11 17h9M3 17h8', 3);
        T.ball(id, 0, -26, 3.6, 'steel');
      });
      S.mark(id, G.poster[0], G.poster[1]);
    }
    if (has('pistol-say-bang')) {
      const id = 'pistol-say-bang',
        [x, y, k] = look === 'allies' ? [286, 27, 1] : look === 'soviets' ? [290, 18, 0.78] : [300, 25, 0.95];
      stamp(S, x, y, k, 0, (T) => {
        T.bar(id, -14, 6, 9, 17, 'steel', 2);
        T.put(id, 'M-30 -6L24 -16L24 15L-30 6z', 'shell', { low: 'M-30 1L24 4L24 15L-30 6z' });
        T.put(id, 'M-12 -9.300L0 -11.600L0 10.500L-12 8.800z', '#ffffff').bar(id, 21, -18, 8, 36, 'sun', 4).bar(id, -38, -7, 10, 14, 'dark', 3);
        T.ink(id, 'M36 -9l11 -5M38 0h13', 3.4);
      });
      S.mark(id, x, y);
    }
  });

  // ================================================================ on the revolver
  // a tin soldier of 40 high. His feet stand on 0, 0 and he bows to the right
  const tin = (S, by, x, y, k, flip, c, hat) =>
    stamp(S, x, y, 1, 0, (T) => {
      const f = flip ? -1 : 1,
        p = (d) => d.map(([a, b]) => [a * f * k, b * k]);
      T.put(
        by,
        poly(
          ...p([
            [-8, 0],
            [8, 0],
            [6, -14],
            [-6, -14],
          ]),
        ),
        'dark',
      );
      T.put(
        by,
        poly(
          ...p([
            [-8, -12],
            [8, -12],
            [15, -30],
            [-1, -34],
          ]),
        ),
        c,
        {
          low: poly(
            ...p(
              f > 0
                ? [
                    [-8, -12],
                    [0, -12],
                    [6, -33],
                    [-1, -34],
                  ]
                : [
                    [8, -12],
                    [0, -12],
                    [9, -32],
                    [15, -30],
                  ],
            ),
          ),
        },
      );
      T.put(by, pill(...p([[7, -26]])[0], ...p([[17, -16]])[0], 6 * k), c);
      T.ball(by, 12 * f * k, -37 * k, 8 * k, 'wood');
      T.put(by, move('M-10 1Q-10 -10 0 -10Q10 -10 10 1z', 12 * f * k, -39 * k, k, 20 * f), hat || c);
    });
  (A.ADD.revolver = A.ADD.revolver || []).push((S, has, o) => {
    const G = AT.revolver,
      end = o.x,
      swap = has('quick-swap');
    if (swap && has('pistol-finders')) drop(S, 'pistol-finders');
    if (swap && has('pistol-empty-hand')) drop(S, 'pistol-empty-hand');
    // the shotgun shell under the barrel
    if (has('revolver-seventh')) {
      const id = 'revolver-seventh',
        y = 68;
      S.put(id, box(250, y, 74, 26, 5), 'dark', { low: box(251, y + 17, 72, 9, 4), top: box(256, y + 4, 60, 3.4, 1) });
      S.bar(id, 316, y - 3, 13, 32, 'brass', 3).put(id, box(326, y + 1, 5, 24, 2), HOLE);
      S.bar(id, 262, y - 2, 9, 30, 'brass', 2).bar(id, 296, y - 2, 9, 30, 'brass', 2);
      S.put(id, box(274, y + 5, 19, 16, 3), 'shell').mark(id, 284, y + 14);
    }
    // ---- a merry-go-round for two under the barrel: one comes, the other goes
    if (swap) {
      const id = 'quick-swap',
        x = 366,
        y = 146,
        all = has('all-change'),
        gift = has('mind-the-gap'),
        visit = has('just-visiting'),
        r = 60,
        plate = (h, c) => S.put(id, `M${x - r} ${y - h}a${r} 11 0 0 0 ${2 * r} 0a${r} 11 0 0 0 ${-2 * r} 0z`, c);
      S.put(id, poly([x - 5, 58], [x + 5, 58], [x + 5, y - 4], [x - 5, y - 4]), 'brass', {
        low: poly([x + 1, 58], [x + 5, 58], [x + 5, y - 4], [x + 1, y - 4]),
      }).bar(id, x - 12, 56, 24, 10, 'dark', 3);
      plate(0, 'walnut');
      plate(6, 'wood');
      S.put(id, arrow(x, y - 4, r - 9, 2.62, 0.62, 6, 0.17), 'sun');
      if (all)
        for (const u of [-1, 1]) {
          tin(S, 'all-change', x + u * 21, y - 15, 1.08, u > 0, 'allies');
          S.mark('all-change', x + 10, y - 40);
        }
      tin(S, id, x + 40, y - 4, 1.3, 1, 'allies');
      if (gift) {
        const id2 = 'mind-the-gap',
          p = x - 34;
        S.bar(id2, p - 18, y - 36, 36, 32, 'shell', 2)
          .bar(id2, p - 21, y - 43, 42, 11, 'soviets', 2)
          .put(id2, box(p - 5, y - 43, 10, 39, 1), 'sun');
        S.put(
          id2,
          `M${p} ${y - 43}Q${p - 24} ${y - 50} ${p - 17} ${y - 62}Q${p - 5} ${y - 64} ${p} ${y - 43}Q${p + 5} ${y - 64} ${p + 17} ${y - 62}Q${p + 24} ${y - 50} ${p} ${y - 43}z`,
          'sun',
        ).mark(id2, p, y - 24);
      } else {
        tin(S, id, x - 40, y - 4, 1.3, 0, ['#7d8a4e', '#5d6838', '#a3b06d'], has('poker-face') ? 'allies' : ['#7d8a4e', '#5d6838', '#a3b06d']);
        if (visit)
          S.bar('just-visiting', x - 84, y - 26, 28, 22, 'amber', 3).ink(
            'just-visiting',
            `M${x - 77} ${y - 26}q7 -11 14 0M${x - 78} ${y - 25}v20M${x - 62} ${y - 25}v20`,
            3,
          );
      }
      if (visit) {
        // a stopwatch: it is only a short visit
        S.bar('just-visiting', x - 4, 72, 8, 8, 'brass', 2)
          .ball('just-visiting', x, 93, 17, 'brass')
          .put('just-visiting', disc(x, 93, 12.5), '#ffffff')
          .ink('just-visiting', `M${x} 93v-8M${x} 93l6 4`, 3)
          .mark('just-visiting', x, 93);
      }
      S.mark(id, x + 44, y - 26);
      if (has('pistol-finders')) {
        stamp(S, 44, 38, 0.56, 14, (T) => {
          for (const [m, p] of TOY.smg) T.put('pistol-finders', poly(...p), m === 'tip' ? 'dark' : m);
        });
        S.mark('pistol-finders', 44, 38);
      }
      if (has('pistol-empty-hand')) {
        // no room for a fist, so the brass knuckles hang on the grip
        stamp(S, 150, 112, 0.95, 24, (T) => {
          T.put('pistol-empty-hand', 'M-6 -22Q8 -24 10 -14Q14 -8 10 -3Q14 3 10 8Q13 15 8 21Q2 26 -6 24z', 'sun');
          for (let n = 0; n < 4; n++) T.put('pistol-empty-hand', disc(0, -14 + n * 10.5, 2.6), HOLE);
        });
        S.mark('pistol-empty-hand', 150, 124);
      }
    }
    if (has('revolver-staring-contest')) {
      const id = 'revolver-staring-contest';
      eyes(S, id, end - 38, 28, 13, 28);
      if (has('poker-face')) {
        const x = end - 34,
          y = 52;
        S.put(
          'poker-face',
          `M${x} ${y}Q${x - 12} ${y - 8} ${x - 22} ${y + 2}Q${x - 28} ${y + 7} ${x - 34} ${y + 2}Q${x - 30} ${y + 15} ${x - 16} ${y + 13}Q${x - 6} ${y + 12} ${x} ${y + 6}Q${x + 6} ${y + 12} ${x + 16} ${y + 13}Q${x + 30} ${y + 15} ${x + 34} ${y + 2}Q${x + 28} ${y + 7} ${x + 22} ${y + 2}Q${x + 12} ${y - 8} ${x} ${y}z`,
          'walnut',
        );
      } else {
        // one eyebrow is up
        S.put(id, pill(end - 66, 20, end - 44, 14, 5), 'walnut').put(id, pill(end - 32, 12, end - 12, 16, 5), 'walnut');
      }
      S.mark(id, end - 24, 30);
    }
    if (has('revolver-show-off')) {
      const id = 'revolver-show-off';
      S.put(id, arrow(196, 108, 38, -0.35, -2.85 + 2 * PI, 9), 'sun', {}).mark(id, 196, 146);
      S.put(id, star(240, 88, 11, 3.6, 4), 'sun').put(id, star(253, 106, 7, 2.6, 4), 'sun');
      if (has('double-or-nothing'))
        for (const [x, y, a, n] of has('pistol-empty-hand') || has('pistol-finders')
          ? [
              [446, 112, -14, 5],
              [462, 141, 12, 6],
            ]
          : [
              [306, 108, -14, 5],
              [334, 132, 12, 6],
            ])
          stamp(S, x, y, 1, a, (T) => {
            T.put('double-or-nothing', box(-14, -14, 28, 28, 6), PAPER, { low: 'M-14 6L14 6L14 9Q14 14 9 14L-9 14Q-14 14 -14 9z' });
            for (const [p, q] of n === 5
              ? [
                  [-7, -7],
                  [7, -7],
                  [0, 0],
                  [-7, 7],
                  [7, 7],
                ]
              : [
                  [-7, -8],
                  [-7, 0],
                  [-7, 8],
                  [7, -8],
                  [7, 0],
                  [7, 8],
                ])
              T.put('double-or-nothing', disc(p, q, 2.7), 'shell');
          });
    }
    if (has('revolver-swear-jar')) {
      const id = 'revolver-swear-jar',
        x = 36,
        y = 122;
      S.ink(id, `M${G.butt[0] - 6} ${G.butt[1] - 4}Q${x + 34} ${y + 14} ${x + 24} ${y - 18}`, 2.8);
      S.put(
        id,
        `M${x - 20} ${y - 18}L${x + 20} ${y - 18}Q${x + 26} ${y - 10} ${x + 26} ${y}L${x + 26} ${y + 28}Q${x + 26} ${y + 36} ${x + 18} ${y + 36}L${x - 18} ${y + 36}Q${x - 26} ${y + 36} ${x - 26} ${y + 28}L${x - 26} ${y}Q${x - 26} ${y - 10} ${x - 20} ${y - 18}z`,
        'glass',
      );
      for (const [a, b] of [
        [-15, 27],
        [1, 28],
        [16, 27],
        [-8, 17],
        [9, 17],
        [-16, 9],
        [1, 7],
      ])
        S.ball(id, x + a, y + b, 8, 'sun');
      S.bar(id, x - 23, y - 28, 46, 12, 'shell', 3).put(id, box(x - 8, y - 30, 16, 4, 1), HOLE);
      S.put(
        id,
        poly([x - 24, y - 62], [x + 26, y - 62], [x + 26, y - 40], [x + 6, y - 40], [x, y - 31], [x - 4, y - 40], [x - 24, y - 40]),
        '#ffffff',
      );
      S.ink(
        id,
        `M${x - 14} ${y - 58}l-2 13M${x - 7} ${y - 58}l-2 13M${x - 18} ${y - 54}h13M${x - 19} ${y - 49}h13M${x + 3} ${y - 58}l5 12M${x + 9} ${y - 58}l-7 12M${x + 18} ${y - 58}v8M${x + 18} ${y - 46}v.5`,
        2.8,
      );
      S.mark(id, x, y + 14);
    }
  });

  // ================================================================ the pictures on the cards
  const stroke = (d, w = 3, c = INK) =>
      `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    band = (d, w = 4, c = Y) => stroke(d, w + 3) + stroke(d, w, c),
    dash = (d, w = 2.4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1 6"/>`,
    gone = (x, y) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${PALE}" stroke="${PALE2}" stroke-width="2" stroke-dasharray="3 3"/>`,
    coil = (x0, y0, x1, y1, h, n, w = 3) => {
      const p = [];
      for (let i = 0; i <= n; i++) p.push([x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n + (i && i < n ? (i % 2 ? -h : h) : 0)]);
      const d = 'M' + p.map((q) => q.map(r1).join(' ')).join('L');
      return stroke(d, w + 3) + stroke(d, w, C.steel[2]);
    },
    bubble = (x, y, w, h, tx, ty, c = '#ffffff') =>
      fill(
        `M${x - w} ${y - h + 5}q0 -5 5 -5h${2 * w - 10}q5 0 5 5v${2 * h - 10}q0 5 -5 5h${-(w - 9)}L${tx} ${ty}L${x - 6} ${y + h}h${-(w - 11)}q-5 0 -5 -5z`,
        c,
      ),
    bang = (x, y, k = 1, c = INK) =>
      `<path d="M${x - 3 * k} ${y - 11 * k}h${6 * k}l${-1.4 * k} ${14 * k}h${-3.2 * k}z" fill="${c}"/><circle cx="${x}" cy="${y + 8 * k}" r="${2.8 * k}" fill="${c}"/>`,
    coin = (x, y, r = 6) => fill(disc(x, y, r), Y, 1.8) + stroke(`M${x} ${y - r * 0.45}v${r * 0.9}`, 1.6),
    face = (x, y, r, laugh) =>
      fill(disc(x, y, r), '#e0a578') +
      fill(`M${x - r - 1} ${y - r * 0.2}Q${x - r} ${y - r * 1.25} ${x} ${y - r * 1.25}Q${x + r} ${y - r * 1.25} ${x + r + 1} ${y - r * 0.2}z`, BLUE) +
      (laugh
        ? stroke(
            `M${x - r * 0.6} ${y + r * 0.16}q${r * 0.2} ${-r * 0.3} ${r * 0.4} 0M${x + r * 0.2} ${y + r * 0.16}q${r * 0.2} ${-r * 0.3} ${r * 0.4} 0`,
            1.8,
          ) + fill(`M${x - r * 0.5} ${y + r * 0.34}h${r}q${-r * 0.08} ${r * 0.5} ${-r * 0.5} ${r * 0.5}t${-r * 0.5} ${-r * 0.5}z`, RED, 1.4)
        : ''),
    present = (x, y, k = 1) =>
      fill(box(x - 11 * k, y - 8 * k, 22 * k, 18 * k, 1.5), Y) +
      fill(box(x - 13 * k, y - 13 * k, 26 * k, 7 * k, 1.5), Y) +
      stroke(`M${x} ${y - 12 * k}v${21 * k}`, 3.2 * k, RED) +
      fill(
        `M${x} ${y - 13 * k}q${-13 * k} ${-1 * k} ${-9 * k} ${-9 * k}q${7 * k} ${-1 * k} ${9 * k} ${9 * k}q${2 * k} ${-10 * k} ${9 * k} ${-9 * k}q${4 * k} ${8 * k} ${-9 * k} ${9 * k}z`,
        RED,
        1.8,
      ),
    die = (x, y, s, deg, n) => {
      const at =
        n === 5
          ? [
              [-1, -1],
              [1, -1],
              [0, 0],
              [-1, 1],
              [1, 1],
            ]
          : [
              [-1, -1],
              [-1, 0],
              [-1, 1],
              [1, -1],
              [1, 0],
              [1, 1],
            ];
      return (
        fill(move(box(-s, -s, 2 * s, 2 * s, s * 0.4), x, y, 1, deg), Y) +
        at.map(([a, b]) => `<path d="${move(disc(a * s * 0.5, b * s * 0.55, s * 0.17), x, y, 1, deg)}" fill="${INK}"/>`).join('')
      );
    };
  Object.assign(A.DRAWN, {
    'pistol-wanted': () =>
      fill(move('M-22 -31L21 -29L23 27L10 30L2 26L-10 31L-23 28z', 42, 37, 1, -4), '#f2dc9a') +
      fill(move(box(-15, -24, 31, 6, 1), 42, 37, 1, -4), RED, 1.4) +
      face(42, 42, 12) +
      stroke('M34 60l8 -.5M47 59h7', 2.4) +
      rnd(4, (i) => coin(88 + (i % 2) * 2, 56 - i * 6, 11)) +
      stroke('M78 22l-5 -6M89 18v-8M100 22l5 -6', 2.8),
    'pistol-big-mouth': () =>
      dash('M44 18L10 12') +
      ln(94, 27, 52, 19, 3, '#ffffff') +
      fill(poly([70, 14], [58, 20], [68, 27]), '#ffffff', 1.8) +
      bubble(27, 34, 17, 12, 24, 54, Y) +
      bang(27, 34, 0.86) +
      me(20, 61) +
      stroke('M34 58l5 4M38 52l6 2', 2.4) +
      foe(104, 30),
    'pistol-say-bang': () =>
      me(12, 38) +
      fill(star(46, 36, 25, 17, 11), Y) +
      bang(46, 37, 1.3) +
      [
        [84, 18],
        [98, 38],
        [82, 58],
      ]
        .map(
          ([x, y]) => foe(x, y) + band(`M${x - 8} ${y - 5}q8 -8 16 0`, 2.4, '#e0a578') + stroke(`M${x + 12} ${y - 4}l5 -3M${x + 13} ${y + 3}h5`, 2.2),
        )
        .join(''),
    'pistol-bungee': () =>
      fill(poly([10, 24], [18, 24], [15.5, 50], [12.5, 50]), C.steel[2]) +
      fill(box(7, 20, 14, 6, 2), C.steel[2]) +
      band('M16 30q6 -9 11 0t11 0t11 0t11 0t11 0', 4) +
      chev(56, 54, 3, INK, -1) +
      me(78, 31) +
      fill(star(97, 32, 7, 3.2, 7), '#ffffff', 1.6) +
      foe(110, 31),
    copycat: () =>
      `<g transform="translate(120 0) scale(-1 1)">${toyPic('shotgun', 48, 21, 0.62, 0, '#6aa5ff', BLUE)}</g>` +
      foe(108, 38) +
      stroke('M40 14Q20 16 19 34', 3) +
      stroke('M12 28l7 8l7 -8', 3) +
      toyPic('shotgun', 48, 54, 0.42, 0) +
      me(16, 54),
    'better-than-yours': () =>
      toyPic('shotgun', 34, 18, 0.42, 0, '#6aa5ff', BLUE) +
      toyPic('shotgun', 54, 47, 0.86, -4) +
      fill(poly([92, 20], [88, 38], [95, 34], [100, 39], [103, 21]), BLUE) +
      fill(disc(97, 17, 10), RED) +
      fill(star(97, 17, 7, 3, 5), '#ffffff', 1.2),
    collector: () =>
      band('M8 16h104', 3, C.brass[0]) +
      ['shotgun', 'smg', 'rifle']
        .map((k, i) => stroke(`M${24 + i * 36} 17v12`, 2.4) + toyPic(k, 24 + i * 36, 42 + (i === 1 ? -4 : 4), 0.27, [60, 8, -58][i]))
        .join(''),
    'laughing-stock': () =>
      face(66, 22, 13, 1) +
      face(98, 38, 14, 1) +
      face(62, 54, 12, 1) +
      stroke('M82 10l5 -5M86 18l7 -2M44 14l-6 -4M112 20l4 -5', 2.4) +
      toyPic('smg', 26, 38, 0.24, 0) +
      me(9, 38),
    'keep-it-rolling': () =>
      me(8, 40) +
      [
        [23, 3],
        [33, 4.6],
        [46, 7],
        [64, 10.5],
      ]
        .map(([x, r]) => fill(disc(x, 40, r), Y))
        .join('') +
      foe(108, 40, 2) +
      fill(disc(90, 39, 16), Y) +
      fill(disc(84, 33, 3.6), C.sun[2], 0) +
      stroke('M60 18h12M54 26h9', 2.4),
    'bowling-night': () =>
      dash('M16 58Q22 50 30 46') +
      fill(disc(44, 38, 20), Y) +
      `<path d="${disc(46, 27, 2.8)}${disc(54, 31, 2.8)}${disc(48, 37, 2.8)}" fill="${INK}"/>` +
      me(12, 61) +
      [
        [74, 22, -30],
        [84, 50, 38],
        [102, 34, 12],
      ]
        .map(
          ([x, y, a]) =>
            fill(move('M-5 -14Q-6 -23 0 -23Q6 -23 5 -14Q4 -8 6 -3Q10 7 7 17L-7 17Q-10 7 -6 -3Q-4 -8 -5 -14z', x, y, 0.92, a), '#6aa5ff') +
            fill(move(box(-5, -13, 10, 5, 1), x, y, 0.92, a), BLUE, 1.2),
        )
        .join(''),
    'along-for-the-ride': () =>
      stroke('M10 24h16M6 38h18M12 52h14', 3) +
      band('M46 54l-10 12M66 56l4 11M80 24l14 -9', 6, BLUE) +
      fill(disc(97, 13, 4.5), '#e0a578') +
      fill(disc(58, 38, 24), Y) +
      fill(disc(58, 40, 10), '#e0a578') +
      fill('M46 38Q46 25 58 25Q70 25 71 38z', BLUE) +
      `<path d="${disc(54.5, 42, 1.7)}${disc(62, 42, 1.7)}${disc(58.5, 47, 2.2)}" fill="${INK}"/>` +
      chev(94, 38, 2),
    'ball-return': () =>
      stroke('M22 26L82 14', 2.6, PALE2) +
      band('M96 22Q112 44 84 54Q62 60 38 50', 4.4) +
      fill(poly([42, 40], [25, 44], [37, 60]), Y) +
      fill(star(70, 55, 15, 9, 9), '#ff7a4d') +
      foe(72, 48) +
      fill(disc(95, 18, 13), Y) +
      fill(disc(90, 13, 3), C.sun[2], 0) +
      me(13, 34),
    'boxing-glove': () =>
      me(12, 38) +
      coil(22, 38, 52, 38, 8, 7) +
      glovePic(72, 38, 0.66) +
      fill(star(101, 34, 17, 8, 9), '#ff7a4d') +
      foe(106, 30) +
      stroke('M90 56h14M94 63h12', 2.6),
    'one-two': () =>
      me(10, 38) +
      coil(20, 32, 40, 22, 6, 5) +
      glovePic(60, 19, 0.54, -8) +
      coil(20, 44, 34, 52, 6, 4) +
      glovePic(52, 54, 0.54, 6) +
      foe(92, 16, 2) +
      foe(84, 54, 2) +
      chev(105, 16, 1) +
      chev(97, 54, 1),
    'sticky-glove': () =>
      me(10, 38) +
      coil(20, 38, 30, 38, 6, 4) +
      glovePic(44, 38, 0.52) +
      fill('M56 26Q64 22 67 30L67 46Q66 54 60 50Q58 56 55 52Q50 36 56 26z', GOO[0]) +
      foe(72, 38) +
      stroke('M82 30l6 -5M83 46l6 4', 2.6) +
      ln(98, 38, 90, 38, 2.4, '#ffffff') +
      foe(110, 38),
    haymaker: () =>
      fill(`${disc(9, 27, 7)}${disc(9, 45, 7)}`, C.brass[0]) +
      `<path d="${disc(9, 27, 2.6)}${disc(9, 45, 2.6)}" fill="${INK}"/>` +
      fill(box(12, 32, 8, 8, 1), C.brass[0]) +
      coil(20, 36, 32, 36, 10, 7) +
      glovePic(60, 36, 0.8, -4) +
      [
        [96, 24],
        [104, 40],
        [111, 56],
      ]
        .map(([x, y], i) => foe(x, y, i ? 0 : 2))
        .join('') +
      stroke('M88 58l7 5M80 8l7 -4', 2.8),
    'yo-yo': () =>
      band('M14 40Q34 6 66 14Q104 24 92 46Q80 62 36 50', 3.4) +
      fill(poly([40, 41], [25, 46], [38, 58]), Y) +
      toyPic('smg', 74, 20, 0.36, 24, Y, C.steel[0]) +
      me(12, 46) +
      foe(106, 52, 1),
    'title-fight': () =>
      glovePic(32, 46, 0.62, -10) +
      fill(star(62, 42, 14, 6.5, 9), '#ff7a4d') +
      foe(74, 44) +
      fill('M84 36Q87 12 100 11Q113 12 116 36z', Y) +
      fill(disc(100, 39, 4), RED) +
      stroke('M80 14l-5 -4M100 5v-3M78 24h-5', 2.6),
    'the-real-thing': () =>
      toyPic('smg', 20, 18, 0.28, -6, PALE, RED) +
      band('M22 34Q24 50 38 50', 3, '#ffffff') +
      fill(poly([36, 43], [47, 50], [36, 57]), '#ffffff', 1.8) +
      toyPic('smg', 80, 34, 0.62, -4, Y, C.steel[0]) +
      fill(star(108, 12, 8, 3, 4), Y, 1.6) +
      fill(star(46, 14, 6, 2.4, 4), Y, 1.6),

    'revolver-swear-jar': () =>
      fill('M44 22L76 22Q82 28 82 36L82 60Q82 67 75 67L45 67Q38 67 38 60L38 36Q38 28 44 22z', '#dff4fb') +
      [
        [48, 60],
        [60, 61],
        [72, 60],
        [54, 51],
        [67, 51],
        [47, 43],
        [60, 42],
      ]
        .map(([x, y]) => coin(x, y, 6.5))
        .join('') +
      fill(box(41, 14, 38, 9, 2), RED) +
      coin(60, 5, 5) +
      bubble(18, 20, 15, 10, 28, 40) +
      stroke('M11 14l-2 11M17 14l-2 11M7 17.500h11M6 21.500h11M23 14v7M23 25.500v.4', 2.2) +
      me(14, 56) +
      foe(105, 44) +
      stroke('M92 26l8 4M94 60l8 -4', 2.4),
    'revolver-staring-contest': () =>
      [28, 56]
        .map((x) => fill(disc(x, 30, 15), '#ffffff') + fill(disc(x + 6, 30, 7), Y) + `<circle cx="${x + 8}" cy="30" r="3.400" fill="${INK}"/>`)
        .join('') +
      band('M14 9l24 -4M48 5l22 5', 3, INK) +
      foe(98, 26) +
      band('M91 20l-7 -11M105 20l7 -11', 3.4, '#e0a578') +
      fill('M112 30q5 7 0 9q-5 -2 0 -9z', '#8fd0e6', 1.4) +
      toyPic('smg', 92, 56, 0.24, 24, C.steel[2], C.steel[0]),
    'revolver-seventh': () =>
      fill(disc(38, 36, 29), C.steel[0]) +
      rnd(6, (i) => {
        const a = (i * PI) / 3 - PI / 2;
        return fill(disc(38 + Math.cos(a) * 19, 36 + Math.sin(a) * 19, 6), PALE, 1.8);
      }) +
      fill(disc(38, 36, 9.5), Y) +
      [-22, -11, 0, 11, 22].map((d) => ln(74, 36 + d * 0.2, 108 - Math.abs(d) * 0.3, 36 + d, 3)).join('') +
      fill(star(70, 36, 12, 6, 8), '#ffffff', 1.8),
    'revolver-show-off': () =>
      fill(arrow(30, 38, 23, -0.5, 4.6, 7), Y) +
      `<g>${fill(move(box(-4, -4, 26, 8, 2), 26, 34, 1, -30), C.steel[2])}${fill(move(disc(0, 0, 7), 28, 34), C.steel[0])}${fill(move(poly([-10, -3], [0, 2], [-8, 16], [-16, 12]), 26, 36, 1, -20), C.wood[0])}</g>` +
      band('M58 22Q86 6 100 34', 4) +
      foe(102, 42, 1) +
      gone(76, 58) +
      stroke('M71.500 53.500l9 9M80.500 53.500l-9 9', 2.6),
    'quick-swap': () =>
      fill(arrow(60, 40, 33, -2.65, -0.6, 7, 0.86), Y) +
      fill(arrow(60, 32, 33, 0.5, 2.55, 7, 0.86), Y) +
      me(22, 36) +
      foe(98, 36) +
      stroke('M108 30l4 -3M108 42l4 3', 2.2),
    'mind-the-gap': () =>
      fill(star(30, 38, 29, 19, 12), '#ff7a4d') +
      present(28, 44, 1.05) +
      foe(48, 20) +
      stroke('M8 14l-4 -4M30 7v-5M58 48l7 3', 2.6) +
      dash('M58 22Q78 12 92 28') +
      me(98, 40),
    'all-change': () => {
      const at = (i, r = 25) => [60 + Math.cos((i * PI * 2) / 5 - 1.57) * r * 1.35, 36 + Math.sin((i * PI * 2) / 5 - 1.57) * r];
      return (
        rnd(5, (i) => fill(arrow(60, 36, 29, (i * PI * 2) / 5 - 1.57 + 0.32, (i * PI * 2) / 5 - 1.57 + 0.78, 5, 0.86), Y, 1.8)) +
        rnd(4, (i) => foe(...at(i))) +
        me(...at(4))
      );
    },
    // this one is not mirrored, so you stand on the right
    'just-visiting': () =>
      band('M98 26Q62 -8 32 22', 4) +
      fill(poly([38, 12], [26, 29], [42, 27]), Y) +
      dash('M32 52Q62 80 94 52') +
      fill(poly([88, 60], [101, 47], [84, 47]), '#ffffff') +
      `<g transform="translate(120 0) scale(-1 1)">${me(14, 38)}</g>` +
      foe(18, 38) +
      clock(62, 39, 10, 0, 0.7),
    'double-or-nothing': () =>
      die(34, 38, 16, -14, 5) + die(70, 30, 16, 12, 6) + foe(106, 18, 2) + foe(104, 56, 2) + stroke('M88 20l7 -2M86 44l8 5', 2.6),
    'poker-face': () =>
      fill(disc(60, 42, 19), '#e0a578') +
      fill('M38 38Q38 12 60 12Q82 12 82 38z', Y) +
      fill(box(34, 34, 52, 7, 3), Y) +
      stroke('M49 47h6M65 47h6', 3) +
      fill('M60 53Q54 49 48 54Q45 56 42 54Q44 61 51 60Q57 59 60 56Q63 59 69 60Q76 61 78 54Q75 56 72 54Q66 49 60 53z', '#5a3a22', 1.4) +
      foe(16, 44) +
      foe(104, 44) +
      [16, 104].map((x) => `<text x="${x}" y="30" text-anchor="middle" font-size="20" font-weight="800" fill="${INK}">?</text>`).join(''),
  });
  for (const id of ['just-visiting', 'poker-face']) A.STILL.add(id);

  // ================================================================ on the firing range
  const VW = root.VIEW;
  if (!VW) return;
  const BLACK = '#1b1512',
    SUN = '#ffc928',
    GLOVE_RED = '#d8321f',
    STEEL = '#8d949e',
    REDC = '#e0301e',
    TOYC = { wood: '#a86c3e', steel: '#8d949e', dark: '#4a4e55', tip: '#ff5a2a' };
  const lerp = (a, b, u) => a + (b - a) * u,
    clamp = (x) => Math.max(0, Math.min(1, x));
  // a toy gun as a flat sign on the screen: s = points of the 1920 frame for 100 of its own units
  function sign(v, kind, px, py, s, o = {}) {
    const k = (s / 100) * v.k,
      c = Math.cos(o.a || 0) * k,
      n = Math.sin(o.a || 0) * k,
      at = ([x, y]) => ((y = o.flip2 ? -y : y), [px + (o.flip ? -1 : 1) * (x * c - y * n), py + x * n + y * c]);
    for (const [, p] of TOY[kind]) v.poly(p.map(at), BLACK, BLACK, 7);
    for (const [m, p] of TOY[kind])
      v.poly(
        p.map(at),
        o.real
          ? { wood: '#ffcf3a', steel: '#ffe58a', dark: '#dd9a12', tip: '#dd9a12' }[m]
          : o.team
            ? { wood: o.team.light, steel: '#e8ecf2', dark: o.team.coat, tip: o.team.coat }[m]
            : TOYC[m],
        BLACK,
        1.8,
      );
  }
  // a speech balloon with its tail at px, py
  function balloon(v, word, px, py, size, o = {}) {
    const x = v.x,
      S = Math.max(size * v.k, 11 * v.d);
    x.font = `400 ${S}px Bangers, Impact, sans-serif`;
    const w = x.measureText(word).width / 2 + S * 0.42,
      h = S * 0.68,
      cx = px + (o.dx || 0) * S,
      cy = py - S * 1.35;
    x.beginPath();
    const r = h * 0.75;
    x.moveTo(cx - w + r, cy - h);
    x.arcTo(cx + w, cy - h, cx + w, cy + h, r);
    x.arcTo(cx + w, cy + h, cx - w, cy + h, r);
    x.lineTo(px + S * 0.42, cy + h);
    x.lineTo(px, py);
    x.lineTo(px - S * 0.3, cy + h);
    x.arcTo(cx - w, cy + h, cx - w, cy - h, r);
    x.arcTo(cx - w, cy - h, cx + w, cy - h, r);
    x.closePath();
    x.lineJoin = 'round';
    x.strokeStyle = BLACK;
    x.lineWidth = 9 * v.k;
    x.stroke();
    x.fillStyle = o.fill || '#ffffff';
    x.fill();
    x.fillStyle = o.ink || BLACK;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(word, cx, cy + S * 0.04);
    x.textBaseline = 'alphabetic';
  }
  // a big red glove at a spot in the world, seen from above; a = where it hits
  function glove(v, x, y, z, a, r, c = GLOVE_RED) {
    const f = [Math.cos(a), Math.sin(a)],
      s = [-f[1], f[0]],
      at = (l, q, h = z) => [x + f[0] * l + s[0] * q, y + f[1] * l + s[1] * q, h],
      see = (p) => v.see(...p);
    const cuff = [at(-1.5 * r, 0), at(-0.95 * r, 0)].map(see),
      fist = [at(-0.45 * r, 0), at(0.25 * r, 0)].map(see),
      th = [at(-0.25 * r, 0.75 * r), at(0.3 * r, 0.7 * r)].map(see),
      m = fist[0][2];
    for (const [w, k] of [
      [5.4 * v.k, 1],
      [0, 0],
    ]) {
      v.line(...th, k ? BLACK : c, 0.7 * r * m + w * 2);
      v.line(...cuff, k ? BLACK : '#f4eddb', 1.25 * r * m + w * 2);
      v.line(...fist, k ? BLACK : c, 1.75 * r * m + w * 2);
    }
    const g = [at(-0.3 * r, 0, z + r * 0.45), at(0.25 * r, 0, z + r * 0.45)].map(see);
    v.line(...g, '#f0705a', 0.55 * r * m);
  }
  function coilOf(v, a, b, z, n, w, color = '#c9d1d9') {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      s = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l],
      p = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        q = i && i < n ? (i % 2 ? w : -w) : 0;
      p.push([lerp(a[0], b[0], u) + s[0] * q, lerp(a[1], b[1], u) + s[1] * q]);
    }
    v.path(p, z, color, 6, 6);
  }
  // the ball: yellow, with a light spot and a stripe that rolls
  function ball(v, x, y, z, r, turn = 0, holes) {
    const [px, py, R] = v.dot(x, y, z, r, SUN, 3.4, 5),
      q = v.x;
    q.save();
    q.beginPath();
    q.arc(px, py, R, 0, 7);
    q.clip();
    q.fillStyle = '#dd9a12';
    q.beginPath();
    q.ellipse(px, py + R * 0.62, R * 1.1, R * 0.6, 0, 0, 7);
    q.fill();
    if (R > 9 * v.k) {
      q.fillStyle = BLACK;
      const n = holes ? 3 : 0;
      for (let i = 0; i < n; i++) {
        const a = turn + i * 0.6,
          h = Math.sin(a);
        if (Math.cos(a) > -0.1) {
          q.beginPath();
          q.arc(px + (i - 1) * R * 0.34, py - h * R * 0.7, R * 0.13, 0, 7);
          q.fill();
        }
      }
    }
    q.restore();
    q.fillStyle = '#fff0a8';
    q.beginPath();
    q.arc(px - R * 0.36, py - R * 0.4, R * 0.24, 0, 7);
    q.fill();
  }
  const radius = (n) => 0.07 + 0.045 * n;
  const puff = (v, x, y, u, r = 1) => {
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + x,
        d = (0.25 + 0.55 * u) * r;
      v.dot(x + Math.cos(a) * d, y + Math.sin(a) * d, 0.35 + 0.5 * u, 0.26 * r * (1 - u), '#fff8e6', 2.4, 0);
    }
  };
  // a yellow arc through the air from a to b, u = how far it has come
  const hop = (v, a, b, u0, u1, h, c, w) => {
    const p = [];
    for (let i = 0; i <= 14; i++) {
      const u = lerp(u0, u1, i / 14);
      p.push(v.see(lerp(a[0], b[0], u), lerp(a[1], b[1], u), 1 + Math.sin(u * PI) * h));
    }
    const x = v.x;
    x.lineCap = x.lineJoin = 'round';
    for (const [col, k] of [
      [BLACK, w + 7],
      [c, w],
    ]) {
      x.strokeStyle = col;
      x.lineWidth = k * v.k;
      x.beginPath();
      p.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
      x.stroke();
    }
    return p[p.length - 1];
  };
  const eyeAt = (v, px, py, r, u) => {
    // an eye that fills up while you stare
    const x = v.x;
    for (const s of [-1, 1]) {
      x.beginPath();
      x.arc(px + s * r * 1.02, py, r, 0, 7);
      x.lineWidth = 7 * v.k;
      x.strokeStyle = BLACK;
      x.stroke();
      x.fillStyle = '#ffffff';
      x.fill();
      x.beginPath();
      x.arc(px + s * r * 1.02, py + r * 0.15, r * (0.25 + 0.5 * u), 0, 7);
      x.fillStyle = SUN;
      x.fill();
      x.beginPath();
      x.arc(px + s * r * 1.02, py + r * 0.15, r * 0.24, 0, 7);
      x.fillStyle = BLACK;
      x.fill();
    }
  };
  const drops = (v, f, t) => {
    for (let i = 0; i < 3; i++) {
      const u = (t * 2.2 + i / 3) % 1,
        a = [-0.5, 0.45, -0.15][i];
      v.fade(1 - u, () => v.dot(f.x + a * (0.7 + u * 0.7), f.y, 1.75 + (f.z || 0) + 0.35 * Math.sin(u * PI), 0.075, '#8fd0e6', 2, 4));
    }
  };

  VW.MORE.push({
    low(W, o) {
      const me = W.me,
        t = W.t;
      if (o.kind === 'piCord') {
        // the peg and the red cord on the street
        const l = Math.hypot(me.x - o.x, me.y - o.y),
          far = W.g.bungee ? l / W.g.bungee[0] : 1,
          n = 18,
          p = [];
        for (let i = 0; i <= n; i++) {
          const u = i / n,
            s = Math.sin(u * PI * 7) * 0.2 * Math.max(0.12, 1 - far);
          p.push([lerp(o.x, me.x, u) + s, lerp(o.y, me.y, u) + s * 0.5]);
        }
        this.fade(0.25, () => this.path(p, 0, BLACK, 9));
        if (l > 0.4) this.path(p, 0.45, REDC, 7, 6);
        this.lie(o.x, o.y, 0.34, BLACK, 7);
        this.lie(o.x, o.y, 0.34, SUN, 4);
        this.streak([o.x, o.y], [o.x + 0.001, o.y + 0.02], 0.3, STEEL, 13, '#eef2f6');
      }
      if (o.kind === 'piBack' || o.kind === 'piBall') {
        this.fade(0.3, () => this.dot(o.x + o.r * 0.6, o.y + o.r * 0.2, 0, o.r * 0.95, BLACK, 0));
        for (let i = 1; i < 4; i++) {
          const a = o.kind === 'piBall' ? o.a : Math.atan2(me.y - o.y, me.x - o.x);
          this.fade(0.7 - i * 0.18, () =>
            this.dot(o.x - Math.cos(a) * i * 0.5 + (i % 2 ? 0.12 : -0.12), o.y - Math.sin(a) * i * 0.5, 0.12, 0.2 - i * 0.03, '#fff8e6', 2, 0),
          );
        }
      }
      void t;
    },
    stand(W, o, T, all) {
      const age = W.t - o.t;
      if (o.kind === 'piBall') all.push([o.y, () => ball(this, o.x, o.y, o.r, o.r, o.gone / o.r, 1)]);
      if (o.kind === 'piBack') all.push([o.y, () => ball(this, o.x, o.y, o.r, o.r, -age * 9, 1)]);
      if (o.kind === 'piRide') all.push([o.y + 0.02, () => ball(this, o.x, o.y, o.r, o.r, o.turn, 1)]);
      if (o.kind === 'piGift')
        all.push([
          o.y - 0.01,
          () => {
            const j = 1 + 0.12 * Math.sin(age * 40) * clamp(age * 2),
              u = clamp(age / 0.12),
              b = (x0, x1, z0, z1, c) =>
                this.poly(
                  [this.see(o.x + x0, o.y, z0), this.see(o.x + x1, o.y, z0), this.see(o.x + x1, o.y, z1), this.see(o.x + x0, o.y, z1)],
                  c,
                  BLACK,
                  5,
                ),
              h = 0.62 * u * j;
            b(-0.36, 0.36, 0, h, REDC);
            b(-0.09, 0.09, 0, h, SUN);
            this.poly(
              [this.see(o.x - 0.42, o.y, h), this.see(o.x + 0.42, o.y, h), this.see(o.x + 0.42, o.y + 0.5, h), this.see(o.x - 0.42, o.y + 0.5, h)],
              '#ff6a55',
              BLACK,
              5,
            );
            this.poly(
              [this.see(o.x - 0.09, o.y, h), this.see(o.x + 0.09, o.y, h), this.see(o.x + 0.09, o.y + 0.5, h), this.see(o.x - 0.09, o.y + 0.5, h)],
              SUN,
            );
            this.dot(o.x - 0.17, o.y + 0.25, h + 0.12, 0.14, SUN, 2.4);
            this.dot(o.x + 0.17, o.y + 0.25, h + 0.12, 0.14, SUN, 2.4);
          },
        ]);
    },
    high(W, o, T) {
      const me = W.me,
        q = W.trick,
        g = W.g,
        t = W.t;
      if (o.kind === 'piOver') this.streak([o.x - Math.cos(o.a) * 0.9, o.y - Math.sin(o.a) * 0.9], [o.x, o.y], 1.95, '#ffffff', 9, REDC);
      if (o.kind === 'piYo') this.pistol(o.x, o.y, t * 22, 1.2);
      if (o.kind === 'piYo' || (o.kind === 'tossed' && o.cord))
        this.path(
          [
            [me.x + 0.15, me.y],
            [o.x, o.y],
          ],
          1.2,
          REDC,
          5,
          5,
        );
      if (o.kind !== 'piKit') return;
      const c = Math.cos(me.aim),
        s = Math.sin(me.aim),
        at = (f, l) => [me.x + c * f - s * l, me.y + s * f + c * l];
      // the ball sits on the muzzle
      if (g.rolling && W.gun.load <= 0) {
        const n = Math.min(q.ball || 0, g.rolling[2]),
          pop = q.ballN !== undefined && n > q.ballN ? 1 : 0;
        q.ballN = n;
        if (pop) q.popT = t;
        const r = radius(n) * (1 + 0.5 * clamp(1 - (t - (q.popT ?? -9)) / 0.12));
        ball(this, ...at(0.72 + r, 0), 1.24, r, 0.4, n > 3);
        if (n === g.rolling[2])
          for (let i = 0; i < 5; i++)
            this.dot(
              ...at(0.72 + r + Math.cos(t * 5 + i * 1.26) * (r + 0.18), Math.sin(t * 5 + i * 1.26) * (r + 0.18)),
              1.24,
              0.045,
              '#ffffff',
              1.8,
              3,
            );
      }
      // the copy in your hands, seen from the side so that everybody can laugh at it
      if (g.toyNow && !me.dead) {
        const pop = 1 + 0.9 * clamp(1 - (t - (q.toyT ?? -9)) / 0.14),
          a = this.see(...at(0.2, -0.16), 1.3),
          b = this.see(...at(1.2, -0.16), 1.3),
          turn = Math.atan2(b[1] - a[1], b[0] - a[0]),
          kick = W.gun.idle < 0.07 ? 0.12 : 0,
          p = this.see(...at((g.real ? 1.12 : 0.98) - kick, -0.12), 1.3);
        if (W.gun.load <= 0) sign(this, g.toyNow, p[0], p[1], (g.real ? 100 : 72) * pop, { a: turn, flip2: Math.cos(turn) < 0, real: g.real });
      }
      // the copies on your belt
      if (q.bag && q.bag.length) {
        q.bag.forEach((k, i) => {
          if (k === q.toy) return;
          const p = this.see(...at(-0.42 - 0.1 * i, (i - 1) * 0.34), 0.62 - 0.1 * i);
          sign(this, k, p[0], p[1], 46, { a: 1.1 + 0.12 * Math.sin(t * 6 + i) });
        });
      }
      // the swear jar on your hip
      if (g.jar) {
        const p = this.see(...at(-0.05, 0.42), 0.78),
          k = this.k * 1.5,
          sh = clamp(1 - (t - (q.jarT ?? -9)) / 0.25) * Math.sin(t * 60) * 3 * k,
          x = p[0] + sh,
          y = p[1];
        this.poly(
          [
            [x - 13 * k, y - 15 * k],
            [x + 13 * k, y - 15 * k],
            [x + 15 * k, y + 15 * k],
            [x - 15 * k, y + 15 * k],
          ],
          '#dff4fb',
          BLACK,
          5,
        );
        for (let i = 0; i < (q.jar || 0); i++) {
          const a = x + ((i % 3) - 1) * 9 * k * (i > 2 ? 0.55 : 1),
            b = y + (9 - (i > 2 ? 8 : 0)) * k;
          this.x.beginPath();
          this.x.arc(a, b, 5.5 * k, 0, 7);
          this.x.fillStyle = SUN;
          this.x.fill();
          this.x.lineWidth = 1.8 * k;
          this.x.strokeStyle = BLACK;
          this.x.stroke();
        }
        this.poly(
          [
            [x - 15 * k, y - 21 * k],
            [x + 15 * k, y - 21 * k],
            [x + 15 * k, y - 14 * k],
            [x - 15 * k, y - 14 * k],
          ],
          REDC,
          BLACK,
          3.4,
        );
      }
      // who hangs on the glove
      if (q.grab && q.grab.f.hp > 0) {
        const f = q.grab.f,
          a = Math.atan2(f.y - me.y, f.x - me.x),
          p = [f.x - Math.cos(a) * 0.42, f.y - Math.sin(a) * 0.42];
        coilOf(this, at(0.45, 0), p, 1.15, Math.max(4, Math.round(Math.hypot(p[0] - me.x, p[1] - me.y) * 5)), 0.13);
        glove(this, p[0], p[1], 1.2, a, 0.3);
        for (let i = 0; i < 4; i++)
          this.dot(p[0] + Math.cos(i * 1.6) * 0.3, p[1] + Math.sin(i * 1.6) * 0.3, 0.95 + (i % 2) * 0.35, 0.09, '#b9d23c', 2.2);
      }
      // after you: two half arrows run around the two of you until they meet
      const ay = q.ay;
      if (g.afterYou && ay && ay.t > 0.04 && !ay.go && !me.dead) {
        const u = clamp(ay.t / g.afterYou[0]),
          l = Math.min(14, Math.hypot(W.point[0] - me.x, W.point[1] - me.y)),
          b = ay.f && ay.f.hp > 0 && W.auto ? [ay.f.x, ay.f.y] : [me.x + c * l, me.y + s * l],
          full = u >= 1;
        for (const p of [[me.x, me.y], b]) {
          this.lie(p[0], p[1], 0.75 + 0.25 * (1 - u), BLACK, 11);
          this.lie(p[0], p[1], 0.75 + 0.25 * (1 - u), full ? '#ffffff' : SUN, 6);
        }
        hop(this, [me.x, me.y], b, 0, u, 1.4, SUN, 5);
        hop(this, b, [me.x, me.y], 0, u, 0.2, '#7fb0ff', 5);
      }
      // his helmet on your head, and a moustache nobody asked for
      if (q.hatT > t && !me.dead) {
        const E = VW.TEAM[W.foeSide || 'allies'],
          p = this.see(me.x, me.y, 1.7 + (me.z || 0)),
          k = this.k;
        this.dot(me.x, me.y, 1.66 + (me.z || 0), 0.25, E.dark, 3);
        this.dot(me.x - 0.04, me.y + 0.04, 1.72 + (me.z || 0), 0.17, E.coat, 0);
        this.poly(
          [
            [p[0], p[1] + 14 * k],
            [p[0] - 20 * k, p[1] + 9 * k],
            [p[0] - 26 * k, p[1] + 17 * k],
            [p[0] - 12 * k, p[1] + 24 * k],
            [p[0], p[1] + 19 * k],
            [p[0] + 12 * k, p[1] + 24 * k],
            [p[0] + 26 * k, p[1] + 17 * k],
            [p[0] + 20 * k, p[1] + 9 * k],
          ],
          '#3b2616',
          BLACK,
          2.4,
        );
      }
      if (g.showOff && q.proud)
        for (let i = 0; i < 3; i++) {
          const p = this.see(...at(0.7 + 0.2 * Math.cos(t * 8 + i * 2.1), 0.28 * Math.sin(t * 8 + i * 2.1)), 1.35);
          this.star(p[0], p[1], 11 * this.k, 4, SUN, BLACK, t * 4 + i, 0.35, 2);
        }
      // your eyes on him
      if (q.stare && q.stare.f.hp > 0 && t - q.stare.t > 0.12) {
        const f = q.stare.f,
          p = this.see(f.x, f.y, 2.35),
          u = clamp((t - q.stare.t) / g.stare[0]);
        eyeAt(this, p[0], p[1], (15 + 9 * u) * this.k, u);
      }
      void T;
    },
    foe(W, f) {
      const g = W.g,
        t = W.t,
        q = W.trick;
      if (f.dead || f.car) return;
      const p = (z) => this.see(f.x, f.y, z + (f.z || 0));
      if (g.toyShotgun && !q.toy && f.hp > 0) {
        // what you would get from him
        const c = p(2.25);
        sign(this, ['shotgun', 'smg', 'rifle'][(f.slot + Math.round(f.born * 60)) % 3], c[0], c[1], 58, { team: VW.TEAM[W.foeSide || 'allies'] });
      }
      if (f.wanted) {
        const u = clamp((t - f.wanted) / 0.12),
          c = p(2.5),
          k = this.k * (u < 1 ? 1.6 - 0.6 * u : 1),
          a = 0.08 * Math.sin(t * 3),
          at = (x, y) => [c[0] + (x * Math.cos(a) - y * Math.sin(a)) * k, c[1] + (x * Math.sin(a) + y * Math.cos(a)) * k];
        this.poly([at(-23, -31), at(23, -31), at(24, 28), at(8, 32), at(0, 27), at(-10, 32), at(-24, 28)], '#f2dc9a', BLACK, 5);
        this.poly([at(-16, -25), at(16, -25), at(16, -17), at(-16, -17)], REDC);
        const h = at(0, 5),
          T = VW.TEAM[W.foeSide || 'allies'];
        for (const [r, col, dy, from, to] of [
          [13, '#e0a578', 0, 0, 7],
          [14, T.coat, -1, PI, 2 * PI],
        ]) {
          this.x.beginPath();
          this.x.arc(h[0], h[1] + dy * k, r * k, from, to);
          this.x.closePath();
          this.x.fillStyle = col;
          this.x.fill();
          this.x.lineWidth = 3 * k;
          this.x.strokeStyle = BLACK;
          this.x.stroke();
        }
      }
      if (f.laugh > t) {
        const n = Math.floor((t - f.laughT) * 7 + f.slot),
          c = p(2.15);
        this.text(
          n % 2 ? 'HA' : 'HA HA',
          c[0] + (n % 3) * 9 * this.k - 9 * this.k,
          c[1] - (n % 2) * 12 * this.k,
          n % 2 ? 60 : 48,
          '#ffffff',
          BLACK,
          'center',
          'Bangers, Impact, sans-serif',
          400,
        );
      }
      if (f.meek > t || f.scared > t) drops(this, f, t + f.slot * 0.2);
    },
    fx(W, e) {
      const age = W.t - e.t,
        me = W.me,
        k = this.k;
      switch (e.kind) {
        case 'piTalk': {
          const life = e.gun ? 0.95 : 0.8;
          if (age > life) return;
          const w = e.who,
            s = age < 0.07 ? 0.4 + (age / 0.07) * 0.8 : age < 0.13 ? 1.2 - ((age - 0.07) / 0.06) * 0.2 : 1,
            p = e.gun
              ? this.see(me.x + Math.cos(me.aim) * 0.55, me.y + Math.sin(me.aim) * 0.55, 1.35 + (me.z || 0))
              : this.see(w.x, w.y, 1.95 + (w.z || 0));
          this.fade((life - age) * 8, () =>
            balloon(this, e.word, p[0] + (e.gun ? 14 * k : 0), p[1], (e.big ? 58 : 36) * s, {
              dx: e.gun ? 1.3 : e.up ? 0.6 : -0.5,
              fill: e.big ? SUN : '#ffffff',
              ink: e.gun && !e.big ? REDC : BLACK,
            }),
          );
          if (e.big && !e.gun && age < 0.28) {
            // the shout goes out in front of you
            for (let i = 0; i < 3; i++) {
              const r = 1.4 + i * 1.5 + age * 16,
                pts = [];
              for (let j = -6; j <= 6; j++) pts.push([e.x + Math.cos(e.a + j * 0.13) * r, e.y + Math.sin(e.a + j * 0.13) * r]);
              this.fade(1 - age * 3.4, () => this.path(pts, 1.1, '#ffffff', 7, 6));
            }
          }
          return;
        }
        case 'piTake': {
          if (age > 0.3) return;
          const u = 1 - (1 - age / 0.3) ** 2,
            p = this.see(lerp(e.x, me.x, u), lerp(e.y, me.y, u), 1.6 + Math.sin(u * PI) * 1.4);
          sign(this, e.toy, p[0], p[1], lerp(70, 40, u), { a: u * 7, real: e.real });
          return;
        }
        case 'piRoll': {
          if (age > 0.2 || !e.pts || e.pts.length < 2) return;
          const u = clamp(age / 0.13);
          let l = 0;
          const seg = e.pts.slice(1).map((p, i) => Math.hypot(p[0] - e.pts[i][0], p[1] - e.pts[i][1]));
          const all = seg.reduce((a, b) => a + b, 0) * u;
          for (let i = 0; i < seg.length; i++) {
            if (l + seg[i] >= all || i === seg.length - 1) {
              const v = clamp((all - l) / (seg[i] || 1));
              if (u < 1)
                ball(this, lerp(e.pts[i][0], e.pts[i + 1][0], v), lerp(e.pts[i][1], e.pts[i + 1][1], v), 1.2, e.r * 1.25, age * 30, e.r > 0.2);
              else if (e.hit) {
                const c = this.see(...e.pts[i + 1], 1.2);
                this.star(c[0], c[1], (18 + e.r * 110) * k, 8, SUN, BLACK, e.t * 9, 0.5);
              }
              break;
            }
            l += seg[i];
          }
          return;
        }
        case 'piPunch': {
          if (age > 0.34) return;
          const u = age < 0.07 ? age / 0.07 : age < 0.15 ? 1 : 1 - (age - 0.15) / 0.19,
            l = 0.75 + (e.l - 0.75) * u,
            r = e.big ? 0.52 : 0.34,
            side = e.left ? 0.26 : W.g.boxTwo ? -0.2 : 0,
            c = Math.cos(e.a),
            s = Math.sin(e.a),
            from = [me.x + c * 0.55 - s * side, me.y + s * 0.55 + c * side],
            to = [me.x + c * l - s * side * (1 - u), me.y + s * l + c * side * (1 - u)];
          if (!e.grab) coilOf(this, from, [to[0] - c * r * 1.3, to[1] - s * r * 1.3], 1.15, 6 + Math.round(e.l * 3), 0.17);
          if (age > 0.05 && age < 0.17) {
            const p = this.see(to[0] + c * r, to[1] + s * r, 1.2);
            this.star(p[0], p[1], (e.big ? 104 : 66) * k, 9, '#ffffff', BLACK, 0.4, 0.5);
            this.star(p[0], p[1], (e.big ? 66 : 40) * k, 9, SUN, null, 0.9, 0.5);
          }
          if (!e.grab) glove(this, to[0], to[1], 1.2, e.a, r, e.left ? '#D41414' : GLOVE_RED);
          return;
        }
        case 'piSwap': {
          if (age > 0.45) return;
          const u = age / 0.45,
            v = clamp(age / 0.2),
            back = clamp((age - 0.14) / 0.26);
          hop(this, e.a, e.b, back, v, e.mine ? 1.7 : 0.6, e.mine ? SUN : '#7fb0ff', 9);
          puff(this, ...e.a, u, 1.2);
          if (age > 0.2) puff(this, ...e.b, (age - 0.2) / 0.25, 1.2);
          return;
        }
        case 'piConfetti': {
          if (age > 0.9) return;
          for (let i = 0; i < 22; i++) {
            const a = i * 2.4,
              d = (0.6 + ((i * 7) % 5) * 0.42) * (1 - Math.exp(-age * 6)),
              z = 0.4 + 2.6 * age * (1 + (i % 3) * 0.3) - 3 * age * age;
            this.fade((0.9 - age) * 4, () =>
              this.slab(
                e.x + Math.cos(a) * d,
                e.y + Math.sin(a) * d,
                a + age * 12,
                0.22,
                0.12,
                Math.max(0.05, z),
                ['#ffc928', '#e0301e', '#4f8df5', '#7bd35c', '#ffffff'][i % 5],
                1.4,
              ),
            );
          }
          return;
        }
        case 'piSnap': {
          if (age > 0.28) return;
          const u = clamp(age / 0.2);
          coilOf(this, e.b, [lerp(e.a[0], e.b[0], u), lerp(e.a[1], e.b[1], u)], 0.9, 12, 0.16, REDC);
          for (const d of [-0.25, 0, 0.25])
            this.fade(1 - age * 3.5, () =>
              this.streak([e.a[0] + d, e.a[1]], [lerp(e.a[0], e.b[0], u * 0.8) + d, lerp(e.a[1], e.b[1], u * 0.8)], 1.2 + d, '#ffffff', 3),
            );
          return;
        }
        case 'piJar':
        case 'piCoins': {
          const life = 0.75;
          if (age > life) return;
          const n = e.kind === 'piJar' ? 4 + e.n * 2 : 9;
          if (e.kind === 'piJar' && age < 0.12) {
            const c = this.see(e.x, e.y, 1.5);
            this.star(c[0], c[1], (36 + 9 * e.n) * k, 9, '#dff4fb', BLACK, 0.3, 0.5);
          }
          for (let i = 0; i < n; i++) {
            const a = i * 2.4 + 0.6,
              d = (0.3 + ((i * 3) % 4) * 0.3) * (1 - Math.exp(-age * 5)) * 1.5,
              z = 1.6 + (2.4 + (i % 3) * 0.8) * age - 6.5 * age * age;
            this.fade((life - age) * 6, () => {
              const [x, y, r] = this.dot(e.x + Math.cos(a) * d, e.y + Math.sin(a) * d, Math.max(0.06, z), 0.13, SUN, 2.4, 6);
              this.line([x, y - r * 0.4], [x, y + r * 0.4], '#b57f28', 2.6 * k);
            });
          }
          return;
        }
        case 'piSeven': {
          if (age > 0.12) return;
          const c = this.see(e.x + Math.cos(e.a) * 1.1, e.y + Math.sin(e.a) * 1.1, 1.1);
          this.star(c[0], c[1], 64 * k * (1 - age * 3), 9, '#ff8a2a', BLACK, 0.3, 0.5);
          this.star(c[0], c[1], 34 * k, 8, '#ffffff', null, 0.8, 0.5);
          return;
        }
        case 'piDrop': {
          if (age > e.life || e.f.dead) return;
          // his gun lies at his feet
          const u = clamp(age / 0.18),
            x = e.x + Math.cos(e.a) * 0.75 * u,
            y = e.y + Math.sin(e.a) * 0.75 * u,
            z = 0.06 + (1 - u) * 1.1,
            a = e.a + 1.1 + (1 - u) * 5;
          this.slab(x, y, a, 0.85, 0.13, z, '#4a4e55', 3);
          this.slab(x - Math.cos(a) * 0.3, y - Math.sin(a) * 0.3, a, 0.3, 0.2, z + 0.03, '#a86c3e', 2);
          return;
        }
        case 'piBell': {
          if (age > 0.6) return;
          const c = this.see(e.x, e.y, 3.5),
            a = Math.sin(age * 50) * 0.3 * (1 - age),
            at = (x, y) => [c[0] + (x * Math.cos(a) - y * Math.sin(a)) * k, c[1] + (x * Math.sin(a) + y * Math.cos(a)) * k];
          for (let i = 0; i < 2; i++) {
            const r = ((age * 2.4 + i * 0.5) % 1) * 90 * k;
            this.x.beginPath();
            this.x.arc(c[0], c[1], 30 * k + r, 0, 7);
            this.x.lineWidth = 4 * k;
            this.x.strokeStyle = '#ffffff';
            this.fade(1 - r / (90 * k), () => this.x.stroke());
          }
          this.poly([at(-32, 22), at(-24, -4), at(-14, -24), at(0, -30), at(14, -24), at(24, -4), at(32, 22)], SUN, BLACK, 6);
          const d = at(0, 28);
          this.x.beginPath();
          this.x.arc(d[0], d[1], 7 * k, 0, 7);
          this.x.fillStyle = REDC;
          this.x.fill();
          this.x.lineWidth = 3 * k;
          this.x.strokeStyle = BLACK;
          this.x.stroke();
          return;
        }
      }
    },
  });

  // ---- in his hands
  VW.GUNS.push(({ W, P, back, low, z, ids, out }) => {
    const g = W.g,
      q = W.trick,
      add = (c, a, b, w) => out.push([c, a, b, w]);
    if (g.toyNow) {
      // the copy is drawn in `high`: from this high up nobody would see how small it is
      out.length = 0;
    }
    // the glove waits under the barrel, and it swells while the spring is wound up
    if (g.boxing && !W.fx.some((e) => e.kind === 'piPunch' && W.t - e.t < 0.34) && !q.grab) {
      const wind = g.boxWind ? Math.min(1, (q.notch || 0) / g.boxWind[0]) : 0,
        r = 0.23 + 0.16 * wind,
        l = 0.72 + 0.05 * wind;
      for (const s of g.boxTwo ? [-0.15, 0.17] : [0]) {
        add('steel', P(0.4 - back, s * 0.5, z - 0.16), P(l - 0.15 - back, s, z - 0.16), 0.09);
        add('skin', P(l - 0.13 - back, s, z - 0.14), P(l - 0.1 - back, s, z - 0.14), r * 0.8);
        add('red', P(l - back, s, z - 0.14), P(l + 0.09 - back, s, z - 0.14), r);
      }
    }
    if (g.seventh) {
      add('drum', P(0.26 - back, 0, z - 0.13), P(0.5 - back, 0, z - 0.13 - low), 0.14);
      if (!q.sevenT) add('red', P(0.5 - back, 0, z - 0.13 - low), P(0.52 - back, 0, z - 0.13 - low), 0.12);
    }
    // the gun spins on his finger
    if (g.showOff && q.spinT !== undefined && W.t - q.spinT < 0.36) {
      out.length = 0;
      const a = (W.t - q.spinT) * 36,
        c = Math.cos(a),
        s = Math.sin(a),
        o = 0.42;
      add('wood', P(o - c * 0.16, -s * 0.16, z), P(o - c * 0.3, -s * 0.3, z), 0.12);
      add('steel', P(o - c * 0.1, -s * 0.1, z), P(o + c * 0.4, s * 0.4, z), 0.085);
    }
    void ids;
  });
})(typeof self !== 'undefined' ? self : globalThis);
