// Draws round 2 for two families: the new shotgun variants on top of the old shotgun, and the whole semi-automatic rifle, with their card pictures.
(function (root) {
  const A = root.ART || (typeof require !== 'undefined' && require('./art.js')),
    {
      C,
      Y,
      INK,
      PALE,
      PALE2,
      r1,
      box,
      disc,
      poly,
      star,
      guard,
      faction,
      crown,
      wire,
      ln,
      fill,
      me,
      foe,
      wall,
      zig,
      dots,
      chev,
      hull,
      man,
      clock,
      rnd,
    } = A.KIT;
  const HOLE = '#1d2126', // a dark opening, the same tone as the old guns use
    CREAM = [C.sun[2], C.brass[2], '#fffbe0'];

  // ---- more pieces for guns
  // a point on a curve of three or four points
  const bez = (p, t) => {
    let q = p;
    while (q.length > 1) q = q.slice(1).map((b, i) => [q[i][0] + (b[0] - q[i][0]) * t, q[i][1] + (b[1] - q[i][1]) * t]);
    return q[0];
  };
  // a curved bar that may get thinner. Returns the outline and its shaded half
  const bend = (p, w1, w2 = w1, n = 14) => {
    const a = [],
      b = [],
      m = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        [x, y] = bez(p, t),
        [x1, y1] = bez(p, Math.max(0, t - 0.01)),
        [x2, y2] = bez(p, Math.min(1, t + 0.01)),
        l = Math.hypot(x2 - x1, y2 - y1) || 1,
        w = (w1 + (w2 - w1) * t) / 2,
        nx = (-(y2 - y1) / l) * w,
        ny = ((x2 - x1) / l) * w;
      a.push([x + nx, y + ny]);
      b.push([x - nx, y - ny]);
      m.push([x + nx * 0.2, y + ny * 0.2]);
    }
    return { d: poly(...a, ...b.slice().reverse()), low: poly(...a, ...m.slice().reverse()), up: poly(...b, ...m.slice().reverse()) };
  };
  const rope = (S, by, p, c, w1, w2, up) => {
    const o = bend(p, w1, w2);
    return S.put(by, o.d, c, { low: up ? o.up : o.low });
  };
  const rod = (S, by, x1, y1, x2, y2, w, c) =>
    rope(
      S,
      by,
      [
        [x1, y1],
        [(x1 + x2) / 2, (y1 + y2) / 2],
        [x2, y2],
      ],
      c,
      w,
    );
  // a box that is turned around its middle. u runs along it, v across
  const turned = (cx, cy, deg) => {
    const c = Math.cos((deg * Math.PI) / 180),
      s = Math.sin((deg * Math.PI) / 180);
    return (u, v) => [cx + u * c - v * s, cy + u * s + v * c];
  };
  const slab = (S, by, cx, cy, w, h, deg, c) => {
    const q = turned(cx, cy, deg);
    return S.put(by, poly(q(-w / 2, -h / 2), q(w / 2, -h / 2), q(w / 2, h / 2), q(-w / 2, h / 2)), c, {
      low: poly(q(-w / 2, h * 0.12), q(w / 2, h * 0.12), q(w / 2, h / 2), q(-w / 2, h / 2)),
    });
  };
  const ring = (S, by, x, y, R, r, c) => S.put(by, disc(x, y, R) + disc(x, y, r), c, { even: 1 });
  // a loose shell with its brass foot at the back
  const shell = (S, by, cx, cy, w, h, deg, c) => {
    slab(S, by, cx, cy, w, h, deg, c);
    const q = turned(cx, cy, deg);
    return S.put(
      by,
      poly(q(-w / 2 - 2, -h / 2 - 1.5), q(-w / 2 + w * 0.26, -h / 2 - 1.5), q(-w / 2 + w * 0.26, h / 2 + 1.5), q(-w / 2 - 2, h / 2 + 1.5)),
      'brass',
    );
  };
  const coil = (S, by, x1, x2, y, r, n, c) => {
    const s = (x2 - x1) / n;
    S.put(by, box(x1, y - r * 0.55, x2 - x1, r * 1.1, 2), HOLE);
    for (let i = 0; i < n; i++) rod(S, by, x1 + s * (i + 0.24), y + r, x1 + s * (i + 0.76), y - r, Math.min(8, s * 0.66), c);
  };
  const arrow = (S, by, x, y, deg, k, c = 'sun') => {
    const q = turned(x, y, deg); // the point lies at x, y
    return S.put(
      by,
      poly(q(0, 0), q(-12 * k, -11 * k), q(-12 * k, -5 * k), q(-24 * k, -5 * k), q(-24 * k, 5 * k), q(-12 * k, 5 * k), q(-12 * k, 11 * k)),
      c,
      {
        low: poly(q(0, 0), q(-24 * k, 0), q(-24 * k, 5 * k), q(-12 * k, 5 * k), q(-12 * k, 11 * k)),
      },
    );
  };
  const horseshoe = (cx, cy, R, r, x2) =>
    `M${r1(x2)} ${cy - R}H${r1(cx)}A${R} ${R} 0 0 0 ${r1(cx)} ${cy + R}H${r1(x2)}V${cy + r}H${r1(cx)}A${r} ${r} 0 0 1 ${r1(cx)} ${cy - r}H${r1(x2)}z`;
  // a door knocker as a sight: you knock on walls with it. y is where it stands
  const knocker = (S, by, x, y) => {
    S.bar(by, x - 11, y - 5, 22, 6, 'dark', 2).put(by, `M${x - 13} ${y - 4}V${y - 22}q0 -13 13 -14q13 1 13 14V${y - 4}z`, 'shell', {
      low: `M${x + 5} ${y - 4}V${y - 34}q8 3 8 12V${y - 4}z`,
    });
    ring(S, by, x, y - 15, 9.5, 5, 'sun')
      .ball(by, x, y - 26, 4.6, 'brass')
      .mark(by, x, y - 24);
  };
  const pinHead = (S, by, x, y, deg, len = 13, r = 5.4) => {
    const q = turned(x, y, deg); // x, y is where the pin goes in
    S.ink(by, `M${r1(x)} ${r1(y)}L${q(0, -len).map(r1).join(' ')}`, 2.6);
    return S.ball(by, ...q(0, -len - r * 0.6).map(r1), r, 'shell');
  };
  // a barb of a wire: a star of four points on its side
  const cross = (x, y, r) => {
    const q = turned(x, y, 45);
    return poly(q(0, -r), q(r * 0.28, -r * 0.28), q(r, 0), q(r * 0.28, r * 0.28), q(0, r), q(-r * 0.28, r * 0.28), q(-r, 0), q(-r * 0.28, -r * 0.28));
  };
  const drop = (S, test) => (S.s = S.s.filter((s) => !test(s)));
  const SIDE = { lightning: 'soviets', 'cold-prism': 'allies', bounce: 'empire' };
  // the crown of a side moves when a new variant covers the place where the old gun wears it
  const recrown = (S, x, y, h) => {
    const id = Object.keys(SIDE).find((k) => S.s.some((s) => s.by === k));
    if (!id) return;
    const paint = S.s.filter((s) => s.by === id).slice(0, 2); // the two stripes on the receiver stay
    drop(S, (s) => s.by === id && !paint.includes(s));
    delete S.at[id];
    crown(S, SIDE[id], id, x, y, h);
  };

  // ---- the shotgun of round 2, on top of the old drawing
  A.MORE.shotgun = (S, has, { x0, end, topY, h, L, cut, long }) => {
    const wide = has('wide-barrel'),
      tight = has('tight-barrel'),
      nose = wide ? 19 : tight ? 14 : 2; // how far the mouth sticks out

    if (has('come-home')) {
      const x2 = end + (nose > 2 ? -12 : cut ? 24 : 10),
        cx = x2 - (cut ? 30 : 36),
        cy = 64;
      const brick = has('wall-to-wall');
      if (!brick || !cut) recrown(S, brick ? cx - 82 : cx - 32, topY, h);
      if (has('wall-to-wall')) {
        // the barrel goes straight through a lump of wall
        const wx = cut ? 216 : cx - 80;
        for (let i = 0; i < 5; i++) {
          let x = wx + (i === 0 ? 4 : 0);
          for (const b of i % 2 ? [17, 17] : i === 0 ? [18, 8] : [9, 17, 8]) (S.bar('wall-to-wall', x, 19 + i * 17, b, 17, 'amber', 1.5), (x += b));
        }
        S.put('wall-to-wall', star(wx + 17, 55, 14, 8, 8), 'sun')
          .put('wall-to-wall', disc(wx + 17, 55, 4.5), HOLE)
          .mark('wall-to-wall', wx + 17, 25);
      }
      if (has('brings-a-shell')) {
        S.bar('brings-a-shell', 246, 90, 50, 7, 'dark', 2);
        shell(S, 'brings-a-shell', 271, 105, 38, 17, 0, 'sun');
        S.put('brings-a-shell', poly([302, 97], [310, 97], [302, 105], [310, 113], [302, 113], [294, 105]), 'sun').mark('brings-a-shell', 286, 108);
      }
      S.put('come-home', horseshoe(cx, cy, 38, 19, x2), 'shell', {
        low: `M${x2} ${cy + 27}H${cx}A27 27 0 0 1 ${cx - 27} ${cy}L${cx - 38} ${cy}A38 38 0 0 0 ${cx} ${cy + 38}H${x2}z`,
        top: `M${x2 - 18} ${cy - 34}H${cx}q-17 1 -26 14l3 2q8 -12 23 -12H${x2 - 18}z`,
      })
        .bar('come-home', x2 - 14, cy - 39, 16, 21, 'steel', 2)
        .bar('come-home', x2 - 14, cy + 18, 16, 21, 'steel', 2)
        .mark('come-home', cx - 28, cy - 12);
      if (has('ripped-out')) {
        // claws that pull the pellets out again
        for (const s of [-1, 1]) {
          const y = cy + s * 28;
          rope(
            S,
            'ripped-out',
            [
              [x2, y - s * 1],
              [x2 + 21, y + s * 1],
              [x2 + 19, y - s * 15],
              [x2 - 2, y - s * 23],
            ],
            'sun',
            14,
            3,
            s > 0,
          );
          S.put('ripped-out', poly([x2 + 9, y - s * 9], [x2 - 4, y - s * 9], [x2 + 11, y - s * 17]), 'sun');
        }
        S.mark('ripped-out', ...(has('big-magazine') ? [x2 - 8, 26] : [x2 + 8, cy + 26]));
      } else
        for (const [a, b] of [
          [8, -33],
          [7, -22],
          [8, 23],
          [7, 34],
        ])
          S.ball('come-home', x2 + a, cy + b, 5.4, 'sun');
      if (brick && cut) recrown(S, end + 12, topY, h);
      if (has('round-trip'))
        S.put(
          'round-trip',
          poly([260, 32], [276, 20], [276, 27], [312, 27], [312, 20], [328, 32], [312, 44], [312, 37], [276, 37], [276, 44]),
          'sun',
          { low: poly([260, 32], [328, 32], [312, 44], [312, 37], [276, 37], [276, 44]) },
        );
    }

    if (has('firecracker')) {
      const mx = end + (cut ? 14 : long ? 2 : 6),
        cy = 50,
        R = 24,
        x1 = mx - (cut ? 68 : 88);
      drop(S, (s) => s.by === 'wide-barrel' || s.by === 'tight-barrel');
      delete S.at['wide-barrel'];
      delete S.at['tight-barrel'];
      const nap = has('sleeper'),
        lamp = (by, x, y) => {
          S.bar(by, x - 5, y - 3, 10, 6, 'dark', 1.5).ball(by, x, y - 7, 6, 'shell');
        };
      // the ball looks out of the mouth
      S.ball('firecracker', mx + 6, cy, 19, nap ? 'dark' : 'shell');
      if (nap) {
        for (const [a, b] of [
          [21, -8],
          [22, 6],
        ])
          S.ball('sleeper', mx + a + 2, cy + b, 3.6, 'steel');
      }
      S.put('firecracker', poly([x1, cy - 9], [x1 + 18, cy - R], [mx, cy - R], [mx, cy + R], [x1 + 18, cy + R], [x1, cy + 13]), 'steel', {
        low: poly([x1, cy + 5], [x1 + 18, cy + 9], [mx, cy + 9], [mx, cy + R], [x1 + 18, cy + R], [x1, cy + 13]),
        top: poly([x1 + 18, cy - R + 5], [mx - 16, cy - R + 5], [mx - 16, cy - R + 9], [x1 + 16, cy - R + 9]),
      }).bar('firecracker', x1 + 20, cy - R - 3, 9, 2 * R + 6, 'brass', 2);
      if (wide)
        S.put(
          'wide-barrel',
          poly([mx - 26, cy - R], [mx - 2, cy - R - 13], [mx + 5, cy - R - 13], [mx + 5, cy + R + 13], [mx - 2, cy + R + 13], [mx - 26, cy + R]),
          'brass',
          {
            low: poly([mx - 26, cy + 8], [mx + 5, cy + 12], [mx + 5, cy + R + 13], [mx - 2, cy + R + 13], [mx - 26, cy + R]),
          },
        ).mark('wide-barrel', mx - 2, cy - R - 5);
      else if (tight)
        S.put(
          'tight-barrel',
          poly([mx - 26, cy - R - 3], [mx - 14, cy - R - 3], [mx + 8, cy - 14], [mx + 8, cy + 14], [mx - 14, cy + R + 3], [mx - 26, cy + R + 3]),
          'dark',
          {
            low: poly([mx - 26, cy + 8], [mx + 8, cy + 6], [mx + 8, cy + 14], [mx - 14, cy + R + 3], [mx - 26, cy + R + 3]),
          },
        ).mark('tight-barrel', mx - 12, cy - R + 1);
      else if (cut) {
        S.put(
          'short-barrel',
          poly(
            [mx - 10, cy - R - 2],
            [mx, cy - R - 3],
            [mx - 4, cy - 14],
            [mx + 4, cy - 5],
            [mx - 2, cy + 6],
            [mx + 3, cy + 14],
            [mx - 1, cy + R + 3],
            [mx - 10, cy + R + 2],
          ),
          'dark',
        );
        delete S.at['short-barrel'];
        S.mark('short-barrel', mx - 5, cy - R + 2);
      } else S.bar('firecracker', mx - 11, cy - R - 4, 13, 2 * R + 8, 'dark', 3);
      recrown(S, mx - 24, cy - R, 2 * R);
      S.mark('firecracker', mx + 14, cy + 3);
      if (nap) {
        lamp('sleeper', mx + 12, cy - 18);
        for (const x of [244, 280]) {
          S.bar('sleeper', x - 3, 84, 6, 12, 'dark', 1.5).ball('sleeper', x, 108, 14, 'dark');
          for (const a of [150, 90, 30])
            S.ball('sleeper', x + 15 * Math.cos((a * Math.PI) / 180), 108 + 15 * Math.sin((a * Math.PI) / 180), 3.4, 'steel');
          S.ball('sleeper', x, 106, 5.4, 'shell');
        }
        S.mark('sleeper', 281, 112);
      } else {
        rope(
          S,
          'firecracker',
          [
            [mx + 10, cy - 17],
            [mx + 15, cy - 30],
            [mx, cy - 30],
          ],
          'amber',
          5,
        );
        S.put('firecracker', star(mx - 5, 20, 10.5, 5, 7), 'sun');
      }
      if (has('closing-ring')) {
        const x = x1 + 48;
        S.bar('closing-ring', x - 20, cy - R - 3, 7, 2 * R + 6, 'sun', 2).bar('closing-ring', x + 13, cy - R - 3, 7, 2 * R + 6, 'sun', 2);
        arrow(S, 'closing-ring', x, cy + 6, -90, 1.4).mark('closing-ring', x - 6, cy + 24);
        arrow(S, 'closing-ring', x, cy - 6, 90, 1.4);
      }
      if (has('skipping-stone')) {
        S.ink('skipping-stone', 'M254 104Q271 132 286 108Q300 128 313 106', 3.4);
        S.ball('skipping-stone', 252, 104, 13, 'sun')
          .ball('skipping-stone', 286, 104, 10, 'sun')
          .ball('skipping-stone', 314, 103, 7.4, 'sun')
          .mark('skipping-stone', 312, 102);
      }
    }

    if (has('hang-fire')) {
      const xb = end - (cut ? 6 : nose > 2 ? 34 : 20),
        xa = Math.max(232, xb - 172),
        gold = has('jackpot'),
        by = gold ? 'jackpot' : 'hang-fire',
        mid = (xa + xb) / 2,
        wheel = has('ring-around');
      if (!cut) recrown(S, xb - 16, topY, h);
      const hang = (x, y, r = 6.6) => S.ball(by, x, y, r, gold ? 'sun' : 'steel');
      if (has('barbed-wire'))
        rope(
          S,
          'barbed-wire',
          [
            [xa, 21],
            [mid - 20, 40],
            [mid + 20, 14],
            [xb, 32],
          ],
          'steel',
          6,
        );
      if (wheel) {
        ring(S, 'ring-around', mid, 46, 21, 13, 'sun');
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3 + 0.52;
          hang(mid + 25 * Math.cos(a), 46 + 25 * Math.sin(a), 7);
        }
        S.mark('ring-around', mid, cut ? 71 : 27);
      }
      const n = Math.round((xb - xa - 36) / 18);
      for (let i = 0; i <= n; i++) {
        const x = xa + 18 + (i * (xb - xa - 36)) / n;
        if (wheel && Math.abs(x - mid) < 38) continue;
        if (has('barbed-wire') && i % 2) S.put('barbed-wire', cross(x, 27, 13), 'sun');
        else hang(x, [32, 19, 34, 23, 30, 18][i % 6]);
      }
      S.mark('barbed-wire', mid - 14, 18);
      for (const x of [xa, xb]) {
        S.bar('hang-fire', x - 14, 42, 28, 9, 'dark', 2);
        for (let i = 0; i < 2; i++) S.bar('hang-fire', x - 11 + i, 34 - i * 8, 22 - 2 * i, 8, i ? 'dark' : 'brass', 3);
        if (x === xb && has('follow-the-finger')) continue;
        S.ball('hang-fire', x, 18, 8, 'glass');
      }
      if (has('follow-the-finger')) {
        // a hand that points the way
        S.bar('follow-the-finger', xb - 20, 10, 8, 19, 'shell', 2)
          .put('follow-the-finger', box(xb - 12, 10, 22, 20, 6), 'sun', { low: box(xb - 11, 22, 20, 7, 3) })
          .bar('follow-the-finger', xb + 1, 11, 25, 9, 'sun', 4)
          .ink('follow-the-finger', `M${xb + 1} 24h8`, 2.2)
          .mark('follow-the-finger', xb + 8, 16);
      }
      S.mark('hang-fire', xa, 26);
    }

    if (has('planted-barrel')) {
      const x = 246,
        three = has('three-of-them'),
        hub = three ? 134 : 116;
      let legs = null;
      for (const [a, b] of [
        [54, 0],
        [28, 154],
        [58, 156],
        [92, 154],
      ].slice(1)) {
        rod(S, 'planted-barrel', x + 52, hub, x + a, b - 3, 7, 'dark');
        S.bar('planted-barrel', x + a - 7, b - 6, 14, 7, 'brass', 2);
      }
      if (has('braced')) {
        // the old legs step aside
        drop(S, (s) => s.by === 'braced');
        legs = cut ? [x + 124, 110] : [end - 24, 84];
        S.at.braced = [legs[0], legs[1] + 28];
      }
      const barrel = (by, y, w, t) => {
        S.bar(by, x, y, w, t, 'steel', 3)
          .bar(by, x - 7, y - 2, 13, t + 4, 'dark', 3)
          .bar(by, x + w - 8, y - 3, 11, t + 6, 'brass', 2);
      };
      S.bar('planted-barrel', x + 14, 84, 9, 16, 'dark', 2).bar('planted-barrel', x + 62, 84, 9, 16, 'dark', 2);
      if (three) {
        barrel('three-of-them', 126, 84, 13);
        barrel('three-of-them', 110, 97, 13);
        S.mark('three-of-them', x + 90, 132);
      }
      if (legs)
        S.ink('braced', `M${legs[0]} ${legs[1]}l-17 42M${legs[0]} ${legs[1]}l18 42`, 6).bar(
          'braced',
          legs[0] - (cut ? 32 : 8),
          legs[1] - 6,
          cut ? 40 : 17,
          10,
          'dark',
        );
      barrel('planted-barrel', 94, 110, three ? 13 : 19);
      S.mark('planted-barrel', x + 40, three ? 100 : 104);
      if (has('turning-mount')) {
        S.put('turning-mount', star(x + 52, 125, 19, 14, 10), 'sun')
          .ball('turning-mount', x + 52, 125, 8, 'brass')
          .mark('turning-mount', x + 52, 128);
      }
      if (has('tripwire')) {
        const t = Math.min(end + 34, x + 190);
        rod(S, 'tripwire', x + 112, 104, t, 122, 5, 'shell');
        S.put('tripwire', poly([t - 6, 110], [t + 6, 110], [t + 6, 134], [t, 152], [t - 6, 134]), 'wood', {
          low: poly([t, 110], [t + 6, 110], [t + 6, 134], [t, 152]),
        })
          .ball('tripwire', t, 122, 6, 'shell')
          .mark('tripwire', t, 142);
      }
    }

    if (has('kicker')) {
      // a second barrel on top, with a second mouth
      const own = cut ? 'short-barrel' : long ? 'long-barrel' : 'kicker';
      drop(S, (s) => s.by === 'wide-barrel' || (s.by === '' && s.d === box(end - 9, topY - 7, 5, 8, 2)));
      if (long) drop(S, (s) => s.d === box(end - 14, topY - 12, 6, 13, 2));
      S.bar('kicker', x0 - 4, 31, end - x0 + 4, 16, 'steel', 3).bar('kicker', 208, 28, 16, 21, 'dark', 3);
      for (const y of [31, topY]) {
        const t = y === 31 ? 16 : h;
        if (wide) {
          S.put(
            'wide-barrel',
            poly([end - 22, y], [end + 12, y - 7], [end + 18, y - 7], [end + 18, y + t + 5], [end + 12, y + t + 5], [end - 22, y + t]),
            'brass',
            {
              low: poly([end - 22, y + t * 0.6], [end + 18, y + t * 0.7], [end + 18, y + t + 5], [end + 12, y + t + 5], [end - 22, y + t]),
            },
          );
        } else if (tight) {
          if (y === 31)
            S.bar('tight-barrel', end - 26, 28, 22, 20, 'dark').put(
              'tight-barrel',
              poly([end - 4, 30], [end + 14, 35], [end + 14, 43], [end - 4, 47]),
              'steel',
            );
        } else {
          S.bar('kicker', end - 12, y - 3, 17, t + 5, 'brass', 3).put('kicker', box(end - 4, y, 4, t - 1, 1), HOLE);
        }
      }
      if (long) S.bar('long-barrel', end - 14, 20, 6, 9, 'dark', 2).bar('long-barrel', end - 34, 28, 9, 37, 'dark', 2);
      if (own === 'short-barrel') S.bar(own, end - 24, 29, 8, 35, 'dark', 2);
      recrown(S, end - (nose > 2 ? 28 : 16), 31, 31);
      // and a pressed spring where the stock was
      const thin = has('light-stock');
      if (!thin) {
        drop(S, (s) => s.by === '' && /^M(24 66|14 64)L/.test(s.d || ''));
        S.put('', poly([92, 61], [112, 58], [132, 60], [132, 84], [112, 88], [92, 97]), 'wood', {
          low: poly([92, 86], [112, 77], [132, 75], [132, 84], [112, 88], [92, 97]),
          top: poly([96, 64], [110, 62], [110, 65], [96, 67]),
        });
        S.s.unshift(S.s.pop()); // the wood goes behind the receiver
      }
      if (thin) S.mark('kicker', x0 + 20, 38);
      else S.mark('kicker', 66, 79);
      const cy = thin ? 70 : 79,
        r = thin ? 15 : 21,
        jet = has('pulled-in') ? 10 : 0; // room for the jets behind it
      coil(S, 'kicker', (thin ? 50 : 44) + jet, thin ? 102 : 88, cy, r, jet ? 3 : 4, 'brass');
      S.bar('kicker', thin ? 100 : 86, cy - r - 4, 8, 2 * r + 8, 'dark', 2);
      if (has('boots-first')) {
        // a boot with its sole to the back
        S.put('boots-first', 'M52 58H22V126q18 10 27 0q5 -10 -1 -24l4 -8z', 'walnut', {
          low: 'M52 82H38q-6 8 -4 20q3 18 -12 24q18 10 27 0q5 -10 -1 -24l4 -8z',
        })
          .ink('boots-first', 'M36 98l9 4M33 107l11 3M33 116l11 1', 3)
          .put('boots-first', 'M25 54H12V78H17V92H12Q9 114 13 130H25z', 'dark')
          .ink('boots-first', 'M12 100h6M11 109h6M12 118h6', 2.4)
          .bar('boots-first', 46, 53, 9, 44, 'sun', 3)
          .mark('boots-first', 34, 112);
      } else {
        S.bar('kicker', 36 + jet, thin ? 50 : 54, 10, thin ? 46 : 58, 'dark', 2);
        if (has('pulled-in')) {
          for (const y of thin ? [61, 84] : [67, 98]) {
            S.put('pulled-in', poly([34, y - 9], [21, y - 7], [25, y - 3], [9, y], [25, y + 3], [21, y + 7], [34, y + 9]), 'sun', {
              low: poly([34, y - 4], [24, y], [34, y + 4]),
            }).put('pulled-in', poly([48, y - 7], [42, y - 8], [31, y - 13], [31, y + 13], [42, y + 8], [48, y + 7]), 'steel', {
              low: poly([48, y + 1], [31, y + 4], [31, y + 13], [42, y + 8], [48, y + 7]),
            });
          }
          S.mark('pulled-in', thin ? 30 : 38, thin ? 60 : 98);
        } else
          S.put('kicker', thin ? 'M38 48H26q-9 24 0 50h12z' : 'M38 50H25q-10 32 0 66h13z', 'shell', {
            low: thin ? 'M38 78H22q1 10 4 20h12z' : 'M38 90H21q1 13 4 26h13z',
          });
      }
      if (has('loaded-in-the-air')) {
        // a shell that flies in by itself
        shell(S, 'loaded-in-the-air', 78, 36, 38, 16, 0, 'sun');
        for (const [a, b, c, d] of [
          [64, 10, 16, 0],
          [58, 18, 17, 0],
        ])
          S.put('loaded-in-the-air', `M${a + 22} 32Q${a + 2} 30 ${a - 4} ${b}Q${a + 16} ${b - 2} ${a + 30} 30z`, 'glass');
        S.mark('loaded-in-the-air', 82, 36);
      }
    }

    if (has('grapnel')) {
      const x = end + (nose > 2 ? nose - 4 : 0),
        reel = 248;
      rope(
        S,
        'grapnel',
        [
          [reel + 30, 118],
          [end - 50, 122],
          [end - 26, 96],
          [x + 2, 66],
        ],
        'amber',
        6,
      );
      if (has('throw-him-back')) {
        const g = cut ? 226 : end - 128;
        S.bar('throw-him-back', g - 5, 14, 9, 36, 'dark', 2);
        coil(S, 'throw-him-back', g + 3, g + 32, 28, 9, 4, 'steel');
        S.bar('throw-him-back', g + 30, 17, 11, 23, CREAM, 2)
          .put('throw-him-back', `M${g + 40} 14h20q14 2 14 15t-14 14h-20z`, 'shell', { low: `M${g + 40} 33h33q-2 9 -13 10h-20z` })
          .put('throw-him-back', `M${g + 44} 11q12 -5 18 2q2 9 -7 9q-10 0 -11 -11z`, 'shell')
          .mark('throw-him-back', g + 58, 22);
      }
      for (const s of [-1, 1]) {
        const y = 55;
        rope(
          S,
          'grapnel',
          [
            [x + 10, y],
            [x + 27, y + s * 26],
            [x + 6, y + s * 45],
            [x - 18, y + s * 30],
          ],
          'steel',
          11,
          4,
          s < 0,
        );
        S.put('grapnel', poly([x - 22, y + s * 26], [x - 4, y + s * 28], [x - 8, y + s * 44]), 'steel');
      }
      S.bar('grapnel', x - 3, 49, 17, 12, 'steel', 3)
        .ball('grapnel', x + 12, 55, 8, 'brass')
        .mark('grapnel', x + 18, 32);
      // the reel
      S.bar('grapnel', reel + 14, 82, 9, 12, 'dark', 2).bar('grapnel', reel + 2, 94, 34, 30, 'amber', 2);
      for (let i = 0; i < 4; i++) S.ink('grapnel', `M${reel + 6 + i * 8} 122l5 -26`, 2.2);
      S.bar('grapnel', reel - 5, 90, 9, 38, 'dark', 3)
        .bar('grapnel', reel + 34, 90, 9, 38, 'dark', 3)
        .ink('grapnel', `M${reel + 43} 109h9v16`, 5)
        .bar('grapnel', reel + 46, 122, 13, 12, 'wood', 4);
      if (has('bowling')) {
        const pin = (a) => {
          S.put('bowling', `M${a - 4} 12q4 -5 8 0q1 6 -1 11q5 7 5 14q0 7 -3 11h-10q-3 -4 -3 -11q0 -7 5 -14q-2 -5 -1 -11z`, CREAM).put(
            'bowling',
            box(a - 3.6, 19, 7.2, 4, 1),
            'shell',
          );
        };
        const p = cut ? 266 : 312;
        pin(p + 16);
        pin(p);
        S.ball('bowling', p - 31, 35, 13, 'dark');
        for (const [a, b] of [
          [-27, 28],
          [-22, 33],
          [-29, 35],
        ])
          S.put('bowling', disc(p + a, b, 2), C.steel[2]);
        S.mark('bowling', p + 16, 22);
      }
      if (has('short-leash')) {
        const c = cut ? 226 : end - 78;
        S.bar('short-leash', c, 41, 15, 46, 'shell', 4);
        for (let i = 0; i < 3; i++) S.put('short-leash', disc(c + 7.5, 50 + i * 14, 3.4), 'sun');
        const k = cut ? 306 : c + 7;
        rope(
          S,
          'short-leash',
          cut
            ? [
                [c + 10, 86],
                [c + 40, 88],
                [k, 92],
              ]
            : [
                [c + 7, 86],
                [c + 7, 92],
                [k, 98],
              ],
          'dark',
          5,
        );
        S.put('short-leash', poly([k - 9, 98], [k + 9, 98], [k + 9, 108], [k + 5, 110], [k, 146], [k - 5, 110], [k - 9, 108]), 'sun', {
          low: poly([k, 98], [k + 9, 98], [k + 9, 108], [k + 5, 110], [k, 146]),
        }).mark('short-leash', k, 104);
      }
    }

    // the four new amps
    if (has('hot-shells')) {
      S.put('hot-shells', box(156, 43, 30, 9, 2), HOLE).put('hot-shells', star(168, 28, 18, 11, 9), 'sun');
      shell(S, 'hot-shells', 168, 28, 23, 12, -38, 'shell').mark('hot-shells', 170, 28);
    }
    if (has('load-and-go')) {
      // a shell that jumps in at the gate, with speed behind it
      const q = turned(218, 98, -30);
      S.put('load-and-go', poly(q(-16, 2), q(18, -4), q(16, 12), q(-14, 12)), 'dark');
      shell(S, 'load-and-go', 218, 98, 30, 14, -30, 'shell');
      for (const a of [0, 12])
        S.put('load-and-go', poly(q(-33 - a, -9), q(-26 - a, -9), q(-18 - a, 0), q(-26 - a, 9), q(-33 - a, 9), q(-25 - a, 0)), 'sun');
      S.mark('load-and-go', ...(has('drum-automatic') ? [216, 92] : [230, 90]));
    }
    if (has('golden-shell')) {
      S.bar('golden-shell', 165.5, 52, 14, 33, 'sun', 3).bar('golden-shell', 164.5, 75, 16, 11, 'brass', 2);
      const four = has('four-barrel'),
        drum = has('drum-automatic');
      if (!cut && !four && !drum && !has('hard-shells') && !has('come-home') && !has('firecracker')) {
        const y = has('slug-gun') ? 72 : 69;
        S.put('golden-shell', box(320, y - 2, 38, 13, 3), HOLE);
        S.bar('golden-shell', 326, y + 0.5, 28, 8, 'sun', 2).bar('golden-shell', 322, y, 8, 9, 'brass', 1);
        S.mark('golden-shell', 340, 76);
      } else S.mark('golden-shell', 172, has('hold-tight') || has('two-at-a-time') ? 54 : 88);
    }
    if (has('knock-knock')) knocker(S, 'knock-knock', 136, has('rear-barrel') ? 46 : 49);
    if (has('shell-carpet')) {
      for (const [x, y, a, c] of [
        [258, 142, 12, 'shell'],
        [286, 150, -16, 'shell'],
        [316, 143, 24, 'shell'],
      ])
        shell(S, 'shell-carpet', x, y, 24, 11, a, c);
      S.mark('shell-carpet', 288, 146);
    }
    return has('grapnel') ? { x: end + nose + 12 } : has('firecracker') ? { x: end + 16 } : null;
  };

  // ---- the semi-automatic rifle: dark wood nearly up to the muzzle, a clip of eight in the open top, nothing under it
  A.DRAW.semi = (S, has, side, F) => {
    const ping = has('loud-ping'),
      mole = has('mole'),
      web = has('spider-wire'),
      fuse = has('long-fuse'),
      end = 428;

    // what the round goes through: a straight barrel, or a neck that dives into the street
    if (mole) {
      if (has('twice-up')) {
        rope(
          S,
          'twice-up',
          [
            [356, 82],
            [386, 86],
            [398, 96],
            [398, 116],
          ],
          'steel',
          13,
        );
        S.bar('twice-up', 384, 108, 28, 9, 'dark', 3).put('twice-up', poly([386, 116], [410, 116], [399, 150]), 'sun', {
          low: poly([396, 116], [410, 116], [399, 150]),
        });
        S.ink('twice-up', 'M388 124l18 -5M392 134l12 -5', 2.4).mark('twice-up', 398, 132);
      }
      rope(
        S,
        'mole',
        [
          [372, 61],
          [436, 58],
          [450, 74],
          [446, 106],
        ],
        'steel',
        17,
        17,
      );
    } else {
      S.bar('', 370, 56, end - 370, 10, 'steel', 3);
      S.bar('', 372, 69, 40, 12, 'steel', 4).bar('', 406, 66, 9, 17, 'dark', 2);
    }
    // front sight between two ears
    const fs = mole ? 384 : 404;
    if (side !== 'allies')
      S.put('', poly([fs - 9, 57], [fs - 9, 45], [fs - 5, 40], [fs - 2, 50], [fs + 2, 50], [fs + 5, 40], [fs + 9, 45], [fs + 9, 57]), 'dark');

    // stock
    const breeze = has('semi-second-wind');
    S.put(
      '',
      poly(
        [18, 72],
        [100, 64],
        [122, 68],
        [138, 66],
        [244, 64],
        [374, 66],
        [374, 84],
        [246, 95],
        [206, 98],
        [146, 96],
        [128, 100],
        [118, 106],
        [106, 98],
        [84, 110],
        [30, 138],
        [20, 133],
      ),
      'walnut',
      {
        low: poly(
          [20, 122],
          [84, 98],
          [106, 87],
          [118, 94],
          [128, 88],
          [146, 85],
          [206, 87],
          [246, 85],
          [374, 77],
          [374, 84],
          [246, 95],
          [206, 98],
          [146, 96],
          [128, 100],
          [118, 106],
          [106, 98],
          [84, 110],
          [30, 138],
          [20, 133],
        ),
        top: poly([30, 75], [98, 68], [98, 71], [30, 79]),
      },
    );
    S.put('', poly([10, 70], [22, 71], [22, 137], [14, 138]), 'dark');
    if (breeze) {
      // a wing on the wood
      for (const [a, b, c] of [
        [62, 108, 0],
        [54, 92, 1],
        [50, 76, 2],
      ])
        S.put(
          'semi-second-wind',
          `M108 ${72 + c}Q${a + 26} ${b - 26 + c * 4} ${a - 22 + c * 4} ${b - 32 + c * 2}Q${a - 6} ${b - 4} 106 ${90 - c * 4}z`,
          'sun',
        ).mark('semi-second-wind', 70, 82);
    }

    // clip, rounds and whatever is stuck in the top
    const cx = 187,
      heavy = has('semi-heavy-ball'),
      tracer = has('semi-tracer-first'),
      count = has('semi-countdown');
    const rounds = () => {
      const n = heavy ? 3 : 4,
        t = heavy ? 11 : 8,
        x = 167;
      for (let i = 0; i < n; i++) {
        const y = 28 + i * (t + 0.6),
          by = heavy ? 'semi-heavy-ball' : tracer && !i ? 'semi-tracer-first' : '';
        if (heavy) S.ball(by, x + 40, y + 5.5, 8.6, 'dark');
        else S.put(by, `M${x + 30} ${y + 0.8}q14 .4 19 3.2q-5 3 -19 3.4z`, by ? 'sun' : 'amber');
        S.bar(by, x, y, 32, t, by && !heavy ? 'sun' : 'brass', 2);
      }
      S.put(ping ? 'loud-ping' : '', poly([160, 27], [176, 27], [176, 33], [171, 37], [171, 60], [160, 60]), 'steel', {
        low: poly([160, 44], [171, 44], [171, 60], [160, 60]),
      });
      if (tracer)
        S.put('semi-tracer-first', 'M208 26q12 -11 32 -9q-10 4 -11 8q9 0 14 5q-10 0 -15 6q-14 6 -21 -2z', 'shell')
          .put('semi-tracer-first', 'M208 29q8 -5 16 -5q-5 3 -4 7q-6 3 -12 1z', 'sun')
          .mark('semi-tracer-first', 224, 28);
      S.mark('semi-heavy-ball', 208, 40);
    };
    if (!ping) rounds();

    // receiver, open at the top
    S.put('', poly([134, 56], [140, 50], [160, 50], [164, 58], [212, 58], [216, 50], [238, 50], [244, 56], [244, 72], [134, 72]), 'steel', {
      low: poly([134, 65], [244, 65], [244, 72], [134, 72]),
    });
    S.bar('', 206, 62, 20, 7, 'dark', 3).bar('', 220, 58, 9, 13, 'steel', 3);
    if (ping) {
      // the clip is a star with sharp points, and the rounds sit in the middle
      S.put('loud-ping', star(cx, 51, 41, 26, 8), [C.steel[2], C.steel[0], C.glass[2]], {
        low: `M${cx - 27} 56h54l1 6l-9 14l-19 8l-19 -8l-9 -14z`,
      });
      if (has('eight-for-eight')) {
        for (let i = 0; i < 8; i++) S.ball('eight-for-eight', cx + 34 * Math.cos((i * Math.PI) / 4), 50 + 34 * Math.sin((i * Math.PI) / 4), 6, 'sun');
        S.mark('eight-for-eight', cx - 34, 50);
      }
      rounds();
      S.mark('loud-ping', cx, 84);
    }
    // handguard over the barrel, with its bands
    S.put('', poly([242, 52], [366, 54], [366, 68], [242, 69]), 'walnut', {
      low: poly([242, 62], [366, 63], [366, 68], [242, 69]),
      top: poly([250, 55], [358, 56.5], [358, 58.5], [250, 57.5]),
    });
    S.bar('', 306, 49, 9, 44, 'dark', 2).bar('', 364, 51, 11, 37, 'steel', 3);
    guard(S, 150, 97);
    // rear sight
    const eye = has('semi-knock');
    if (eye) knocker(S, 'semi-knock', 143, 52);
    else {
      S.bar('', 141, 43, 9, 9, 'dark', 2);
      ring(S, '', 145.5, 38, 7, 3, 'dark');
    }

    // ---- amps
    if (has('semi-bayonet')) {
      const y = mole ? 48 : 76,
        x = mole ? 396 : 414;
      S.bar('semi-bayonet', x - 32, y - 5, 30, 11, 'wood', 4)
        .put('semi-bayonet', poly([x + 4, y - 9], [x + 44, y - 8], [x + 63, y + 7], [x + 40, y + 9], [x + 4, y + 9]), 'steel', {
          low: poly([x + 4, y + 2], [x + 58, y + 3], [x + 63, y + 7], [x + 40, y + 9], [x + 4, y + 9]),
          top: poly([x + 8, y - 5], [x + 42, y - 4], [x + 47, y - 0.5], [x + 8, y - 1.5]),
        })
        .bar('semi-bayonet', x - 4, y - 14, 9, 28, 'brass', 3)
        .mark('semi-bayonet', x + 30, y);
    }
    if (count)
      for (let i = 0; i < 8; i++)
        S.ball('semi-countdown', 138 + i * 9 + i * i * 0.45, 82, 2.4 + i * 0.6, i === 7 ? 'sun' : 'brass').mark('semi-countdown', 214, 82);
    if (has('semi-thumb-first')) {
      // a thumb that presses the clip down
      const t = 25;
      S.put('semi-thumb-first', `M${cx - 21} 9.500h19q15 2 17 ${t - 9}q0 7 -8 7h-14q-5 0 -8 -5l-10 -6z`, 'sun', {
        low: `M${cx - 14} ${t - 1}l6 4q3 4 8 4h7q8 0 8 -7z`,
      })
        .put('semi-thumb-first', `M${cx + 1} 13q9 1 10 9h-9z`, CREAM)
        .bar('semi-thumb-first', cx - 32, 9.5, 11, 16, 'shell', 2)
        .mark('semi-thumb-first', cx - 6, 18);
    }
    if (has('semi-on-the-beat')) {
      ring(S, 'semi-on-the-beat', 172, 113, 26, 19.5, 'sun');
      for (const a of [0, 90, 180]) {
        const q = turned(172, 113, a);
        S.put('semi-on-the-beat', poly(q(16, 0), q(31, -6), q(31, 6)), 'dark');
      }
      S.mark('semi-on-the-beat', 172, 134);
    }

    // ---- variants
    if (ping) {
      if (has('fake-ping'))
        S.bar('fake-ping', 58, 61, 48, 8, 'dark', 3)
          .put('fake-ping', 'M62 61q2 -24 20 -25q18 1 20 25z', 'brass', {
            low: 'M62 61q1 -6 3 -11h34q2 4 3 11z',
            top: 'M70 48q3 -7 9 -8l1 3q-5 1 -7 6z',
          })
          .bar('fake-ping', 76, 27, 12, 10, 'sun', 3)
          .mark('fake-ping', 82, 50);
      if (has('snap-trap')) {
        // jaws that hang open under the wood
        const x = 272,
          y = 112,
          at = (s, r, g) => [x + s * r * Math.sin((g * Math.PI) / 180), y + 10 - r * Math.cos((g * Math.PI) / 180)];
        S.bar('snap-trap', x - 5, 88, 10, 12, 'dark', 2);
        for (const s of [-1, 1]) {
          for (const g of [52, 84, 116, 148]) S.put('snap-trap', poly(at(s, 31, g - 15), at(s, 14, g + 3), at(s, 31, g + 15)), 'sun');
          rope(S, 'snap-trap', [at(s, 30, 8), at(s, 44, 48), at(s, 44, 106), at(s, 34, 158)], 'steel', 10, 8, s < 0);
        }
        S.bar('snap-trap', x - 14, 92, 28, 11, 'dark', 3).mark('snap-trap', x, 118);
      }
      if (has('church-bell'))
        S.ink('church-bell', 'M338 84v12', 6)
          .ball('church-bell', 338, 146, 7, 'dark')
          .put('church-bell', 'M338 94q15 1 17 20q1 17 11 26v5h-56v-5q10 -9 11 -26q2 -19 17 -20z', 'brass', {
            low: 'M312 137l-2 3v5h56v-5l-2 -3z',
            top: 'M330 102q-4 5 -4 16l4 0q0 -10 3 -15z',
          })
          .mark('church-bell', 338, 122);
    }
    if (mole) {
      // the drill at the end of the neck
      S.bar('mole', 424, 102, 42, 11, 'dark', 3).put('mole', poly([426, 112], [466, 112], [450, 158]), 'steel', {
        low: poly([446, 112], [466, 112], [450, 158]),
        top: poly([431, 114], [437, 114], [447, 146]),
      });
      S.ink('mole', 'M430 122l31 -8M435 134l23 -8M441 146l14 -6', 3).mark('mole', 446, 84);
      if (has('loose-ground')) {
        rod(S, 'loose-ground', 222, 106, 292, 106, 8, 'wood');
        S.bar('loose-ground', 214, 98, 9, 17, 'dark', 3).bar('loose-ground', 288, 100, 12, 13, 'dark', 2);
        S.put('loose-ground', 'M298 92h26q18 4 30 15q-12 11 -30 15h-26z', 'sun', { low: 'M298 107h56q-12 11 -30 15h-26z' }).mark(
          'loose-ground',
          320,
          108,
        );
      }
      if (has('hears-footsteps')) {
        // an ear on the wood
        S.put('hears-footsteps', 'M338 58q22 0 22 23q0 11 -9 18q-3 13 -13 13q-9 0 -9 -9q-13 -6 -13 -23q1 -22 22 -22z', 'sun', {
          low: 'M320 92q8 -2 14 2q12 6 17 5q-3 13 -13 13q-9 0 -9 -9q-6 -3 -9 -11z',
        })
          .ink('hears-footsteps', 'M326 82q-1 -14 12 -14q12 1 11 12q-1 7 -8 8q-5 2 -3 8M338 76q4 1 3 6', 3)
          .mark('hears-footsteps', 338, 86);
      }
    }
    if (web) {
      const x = 286,
        y = 104,
        loop = has('semi-bayonet') ? [394, 91] : [419, 74];
      // the wire from the spider to the muzzle
      rope(S, 'spider-wire', [[x + 16, y + 6], [350, y + 22], [390, 104], loop], 'steel', 5);
      ring(S, 'spider-wire', ...loop, 8, 3.6, 'steel');
      if (has('close-the-shape')) {
        S.put('close-the-shape', poly([366, 96], [396, 148], [336, 148]) + poly([366, 115], [380, 139], [352, 139]), 'sun', { even: 1 }).mark(
          'close-the-shape',
          366,
          144,
        );
      }
      if (has('little-bells'))
        for (const [a, b] of [
          [330, 124],
          [362, 124],
          [394, 112],
        ])
          S.bar('little-bells', a - 3, b - 12, 6, 7, 'dark', 1.5)
            .ball('little-bells', a, b, 10, 'sun')
            .ink('little-bells', `M${a} ${b + 1}v8`, 2.6)
            .ball('little-bells', a, b + 1, 2.4, 'dark')
            .mark('little-bells', 362, 126);
      if (has('harp-string')) {
        for (const [a, b] of [
          [328, 118],
          [342, 118],
          [356, 116],
          [380, 108],
        ])
          rod(S, 'harp-string', a, 86 - (a - 328) * 0.06, a, b, 4, 'brass');
        S.mark('harp-string', 342, 100);
      }
      // eight legs hold the wood, four of them show
      for (const [a, b] of [
        [-30, -50],
        [-14, -24],
        [12, 22],
        [26, 46],
      ]) {
        const p = [
          [x + a * 0.3, y - 4],
          [x + a * 1.5, y + 2],
          [x + b, y - 30],
          [x + b * 0.8, 48],
        ];
        rope(S, 'spider-wire', p, 'dark', 8, 5);
      }
      S.ball('spider-wire', x + 8, y + 6, 21, 'dark')
        .put('spider-wire', poly([x + 1, y - 4], [x + 16, y - 4], [x + 11, y + 6], [x + 16, y + 17], [x + 1, y + 17], [x + 6, y + 6]), 'shell')
        .ball('spider-wire', x - 19, y + 4, 12, 'dark')
        .ball('spider-wire', x - 24, y + 1, 3.2, 'sun')
        .ball('spider-wire', x - 15, y, 3.2, 'sun')
        .mark('spider-wire', x - 8, y + 4);
      if (has('pull-it-tight')) {
        S.ball('pull-it-tight', x + 8, y + 6, 8, 'sun');
        rod(S, 'pull-it-tight', x + 8, y + 6, x + 34, y + 34, 8, 'sun');
        S.ball('pull-it-tight', x + 38, y + 38, 9, 'shell').mark('pull-it-tight', x + 34, y + 36);
      }
    }
    if (fuse) {
      // a red box with a plunger on the wood, red pins in the side, and a fuse up to the muzzle
      rope(
        S,
        'long-fuse',
        [
          [290, 42],
          [322, 14],
          [342, 66],
          [386, 30],
        ],
        'amber',
        6,
      );
      S.put('long-fuse', star(390, 28, 12, 5.5, 8), 'sun');
      S.bar('long-fuse', 263, 20, 7, 16, 'steel', 1).bar('long-fuse', 246, 12, 41, 9, 'dark', 4);
      S.bar('long-fuse', 244, 32, 46, 24, 'shell', 3).bar('long-fuse', 252, 40, 30, 7, 'sun', 1).mark('long-fuse', 266, 40);
      for (const a of has('semi-countdown') ? [262, 288] : [226, 252, 280]) pinHead(S, 'long-fuse', a, 90, a % 4 ? -16 : 14, 11, 6.2);
      if (has('all-on-the-last')) {
        // a rag doll, and it has all the pins
        const x = 334;
        S.ink('all-on-the-last', `M${x} 86v10`, 4);
        S.put('all-on-the-last', `M${x - 10} 115l-19 -4q-6 5 0 11l17 5l-5 22q4 7 11 3l6 -13l6 13q7 4 11 -3l-5 -22l17 -5q6 -6 0 -11l-19 4z`, 'sun', {
          low: `M${x - 9} 130h18l7 19q-4 7 -11 3l-6 -13l-6 13q-7 4 -11 -3z`,
        })
          .ball('all-on-the-last', x, 105, 12, 'sun')
          .ink('all-on-the-last', `M${x - 6} 102l4 4m0 -4l-4 4M${x + 3} 102l4 4m0 -4l-4 4`, 2);
        for (const [a, b, c] of [
          [-6, 124, -60],
          [6, 122, 48],
          [0, 134, 118],
          [-10, 142, -112],
          [22, 116, 20],
        ])
          pinHead(S, 'all-on-the-last', x + a, b, c, 9, 4.8);
        S.mark('all-on-the-last', x, 126);
      }
      if (has('walls-too')) {
        for (let i = 0; i < 3; i++) {
          let x = 314;
          for (const w of i % 2 ? [11, 24, 13] : [24, 24]) (S.bar('walls-too', x, 98 + i * 15, w, 15, 'amber', 1.5), (x += w));
        }
        pinHead(S, 'walls-too', 316, 108, -90, 10, 6);
        pinHead(S, 'walls-too', 316, 130, -78, 10, 6);
        S.mark('walls-too', 340, 122);
      }
      if (has('passed-on')) {
        rope(
          S,
          'passed-on',
          [
            [322, 128],
            [340, 90],
            [368, 90],
            [384, 118],
          ],
          'brass',
          6,
        );
        S.put('passed-on', star(316, 124, 20, 11, 9), 'sun')
          .put('passed-on', star(388, 122, 14, 7.5, 8), 'sun')
          .mark('passed-on', 316, 126);
      }
      if (has('pin-and-push')) {
        for (const x of [424, 438, 452]) pinHead(S, 'pin-and-push', x, 71, -8, 8, 5);
        S.put('pin-and-push', star(470, 83, 10, 4.5, 7), 'sun');
      }
    }
    if (F) {
      // the paint goes where nothing else sits
      const busy = ping || count,
        spot = !busy ? [134, 72, 80, 12] : web || fuse ? [26, 98, 60, 15] : [238, 70, 66, 14];
      faction(S, side, F, ...spot);
      crown(S, side, F, mole ? 396 : end - 8, mole ? 54 : 56, 11);
    }
    return { x: has('semi-bayonet') || mole ? 474 : end };
  };
  A.STAR.semi = [123, 84];
  A.ZOOM.semi = {
    barrel: [300, 20, 180, 108],
    magazine: [128, 14, 140, 84],
    reload: [118, 4, 140, 84],
    stock: [4, 46, 180, 108],
    load: [140, 14, 110, 66],
    trigger: [96, 54, 150, 90],
    sight: [70, 8, 150, 90],
  };

  // ---- card pictures, 120 x 72
  const RED = C.shell[0],
    STEEL2 = C.steel[2],
    DARK = C.dark[0],
    GOLD = C.brass[0],
    GLOW = '#fff3b8', // the pale yellow that the old pictures use for light
    WOOD = C.wood[0];
  // a line of any shape, with ink around it
  const path = (d, w = 3, c = Y) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 2.6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const inkLine = (d, w = 3, c = INK) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tip = (x, y, deg, k = 1, c = Y) => {
    const q = turned(x, y, deg);
    return fill(poly(q(0, 0), q(-9 * k, -6.5 * k), q(-9 * k, 6.5 * k)), c);
  };
  // a line that ends in an arrow. deg is the direction of the point
  const shoot = (d, x, y, deg, w = 3, c = Y, k = 1) => path(d, w, c) + tip(x, y, deg, k, c);
  const hoop = (x, y, r, w = 3, c = Y) => path(disc(x, y, r), w, c);
  const faint = (d, w = 2.4) => `<path d="${d}" fill="none" stroke="${PALE2}" stroke-width="${w}" stroke-dasharray="4.5 5" stroke-linecap="round"/>`;
  const gone = (x, y, r = 7.5) => `<path d="${disc(x, y, r)}" fill="${PALE}" stroke="${PALE2}" stroke-width="2"/>`; // where somebody was
  const big = (x, y, r) => fill(disc(x, y, r), '#1f6ff0', 2.4) + fill(disc(x + r * 0.14, y - r * 0.12, r * 0.5), '#6aa5ff', 1.6);
  const pellet = (x, y, r = 4, c = Y) => fill(disc(x, y, r), c, 1.8);
  const lying = (x, y, deg, k = 1, c = Y) => {
    const q = turned(x, y, deg);
    return (
      fill(poly(q(-11 * k, -6 * k), q(12 * k, -6 * k), q(12 * k, 6 * k), q(-11 * k, 6 * k)), c) +
      fill(poly(q(-14 * k, -7 * k), q(-6 * k, -7 * k), q(-6 * k, 7 * k), q(-14 * k, 7 * k)), GOLD)
    );
  };
  // a planted barrel from above: three legs and a short barrel that looks along deg
  const gunpost = (x, y, deg = 0, k = 1, c = Y) => {
    const q = turned(x, y, deg),
      leg = (a, b) => {
        const p = q(a * k, b * k);
        return inkLine(`M${r1(x)} ${r1(y)}L${p.map(r1).join(' ')}`, 4 * k) + fill(disc(p[0], p[1], 2.4 * k), DARK, 1.4);
      };
    return (
      leg(-13, -9) +
      leg(-13, 9) +
      leg(5, 14) +
      leg(5, -14) +
      fill(poly(q(-9 * k, -5 * k), q(13 * k, -5 * k), q(13 * k, 5 * k), q(-9 * k, 5 * k)), c) +
      fill(poly(q(11 * k, -6.5 * k), q(16 * k, -6.5 * k), q(16 * k, 6.5 * k), q(11 * k, 6.5 * k)), GOLD)
    );
  };
  const pin = (x, y, deg, k = 1) => {
    const q = turned(x, y, deg),
      h = q(0, -11 * k);
    return inkLine(`M${r1(x)} ${r1(y)}L${h.map(r1).join(' ')}`, 2.6) + fill(disc(h[0], h[1], 4.6 * k), RED, 1.8);
  };
  const blast = (x, y, r, n = 10, c = Y) => fill(star(x, y, r, r * 0.62, n), c);
  const spark = (x, y, r = 9) => fill(star(x, y, r, r * 0.45, 8), Y, 1.6);
  // an arrow that runs around a middle, from one angle to the other
  const around = (cx, cy, r, a1, a2, w) => {
    const at = (a) => [r1(cx + r * Math.cos((a * Math.PI) / 180)), r1(cy + r * Math.sin((a * Math.PI) / 180))],
      s = Math.sign(a2 - a1),
      p = at(a1),
      q = at(a2),
      e = at(a2 + s * 14);
    return shoot(`M${p.join(' ')}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${q.join(' ')}`, e[0], e[1], a2 + s * 97, w);
  };
  // a zigzag through the points of a list
  const jag = (p) => 'M' + p.map((q) => q.join(' ')).join('L');
  const bell = (x, y, k, c = Y) =>
    fill(disc(x, y + 15 * k, 4.4 * k), DARK) +
    fill(
      `M${r1(x)} ${r1(y - 18 * k)}q${r1(12 * k)} 0 ${r1(13 * k)} ${r1(16 * k)}q0 ${r1(9 * k)} ${r1(6 * k)} ${r1(12 * k)}v${r1(5 * k)}h${r1(-38 * k)}v${r1(-5 * k)}q${r1(6 * k)} ${r1(-3 * k)} ${r1(6 * k)} ${r1(-12 * k)}q${r1(1 * k)} ${r1(-16 * k)} ${r1(13 * k)} ${r1(-16 * k)}z`,
      c,
      2.4,
    );
  const throwing = (x, y, r = 12) =>
    fill(star(x, y, r, r * 0.56, 8), Y, 2.2) + fill(box(x - r * 0.3, y - r * 0.22, r * 0.6, r * 0.44, 1), 'var(--panel)', 1.6); // the clip as a star
  const stones = (x, y, k = 1) =>
    blast(x, y, 20 * k, 9) +
    [
      [-19, -13, 5],
      [20, -14, 4.6],
      [-22, 9, 4],
      [21, 11, 5.4],
      [2, -23, 4.6],
    ]
      .map(([a, b, r]) =>
        fill(
          poly([x + (a - r) * k, y + b * k], [x + a * k, y + (b - r) * k], [x + (a + r) * k, y + (b + 1) * k], [x + (a + 1) * k, y + (b + r) * k]),
          '#e6ddc8',
          1.8,
        ),
      )
      .join('');
  const knock =
    // a shot at a wall, a ring where it lands, and a man behind it who shows
    () =>
      ln(26, 36, 52, 36, 3.4) +
      me(18, 36) +
      wall(58, 4, 12, 64) +
      inkLine('M48 22q-8 14 0 28M40 16q-11 20 0 40', 3.2) +
      fill(disc(95, 36, 15), GLOW, 2.4) +
      hoop(95, 36, 15, 2.6) +
      foe(95, 36);

  Object.assign(A.DRAWN, {
    // shotgun, amps
    'hot-shells': () =>
      lying(48, 50, -8, 1.1, RED) +
      lying(80, 56, 14, 1.1, RED) +
      lying(20, 57, 20, 1.1, RED) +
      rnd(3, (i) => path(`M${22 + i * 30} ${40 - (i % 2) * 6}q-5 -6 0 -11t0 -11`, 2.6)) +
      foe(104, 40, 1),
    'load-and-go': () => hull(12, 12, 16, 34, 1) + shoot('M20 66V60', 20, 52, -90, 4) + inkLine('M42 24h16M36 38h18M44 52h14', 3.4) + man(80, 36, 1),
    'golden-shell': () =>
      fill(star(60, 36, 33, 20, 12), GLOW, 2) + rnd(6, (i) => hull(i < 3 ? 4 + i * 15 : 75 + (i - 3) * 15, 24, 11, 26, 0)) + hull(51, 14, 18, 43, 1),
    'knock-knock': knock,
    // shotgun, variants
    'come-home': () =>
      wall(104, 4, 12, 64) +
      shoot('M100 16Q64 8 31 27', 27, 29, 152, 3) +
      shoot('M100 56Q64 64 31 45', 27, 43, 208, 3) +
      shoot('M100 36H32', 27, 36, 180, 3) +
      pellet(101, 16) +
      pellet(101, 36) +
      pellet(101, 56) +
      me(14, 36) +
      foe(66, 36, 1),
    firecracker: () =>
      blast(92, 46, 25, 11) +
      wall(52, 30, 11, 38) +
      faint('M20 48Q46 -14 86 34', 3) +
      fill(disc(48, 13.5, 7.5), RED) +
      path('M50 6q4 -5 8 -2', 1.6, GOLD) +
      me(14, 54) +
      foe(85, 40, 2) +
      foe(101, 54, 2),
    'hang-fire': () =>
      me(14, 36) +
      [
        [44, 24],
        [58, 18],
        [72, 26],
        [38, 38],
        [52, 34],
        [66, 40],
        [44, 52],
        [59, 54],
        [74, 52],
      ]
        .map(([x, y]) => pellet(x, y, 5))
        .join('') +
      chev(84, 36, 2) +
      foe(110, 36),
    'planted-barrel': () => ln(28, 15, 88, 32, 3.4) + ln(44, 56, 88, 40, 3.4) + me(20, 13) + gunpost(28, 56, -14) + foe(98, 36, 1),
    kicker: () =>
      gone(62, 36) +
      blast(82, 36, 14, 10) +
      foe(104, 36, 1) +
      shoot('M50 36H38', 30, 36, 180, 5, Y, 1.2) +
      inkLine('M34 20h18M34 52h18', 3) +
      me(14, 36),
    grapnel: () =>
      gone(108, 36) +
      faint('M96 36H84', 3) +
      path('M26 36H58', 3, WOOD) +
      foe(72, 36, 1) +
      path('M56 36q0 -17 17 -17q9 0 11 6M56 36q0 17 17 17q9 0 11 -6', 3.4) +
      me(16, 36) +
      chev(48, 14, 2, INK, -1) +
      chev(48, 58, 2, INK, -1),
    // homecoming
    'ripped-out': () =>
      shoot('M72 25L42 15', 35, 13, 198, 3.4) +
      shoot('M66 36H40', 33, 36, 180, 3.4) +
      shoot('M72 47L42 57', 35, 59, 162, 3.4) +
      me(12, 36) +
      big(88, 36, 20) +
      spark(74, 24, 8) +
      spark(69, 36, 8) +
      spark(74, 48, 8),
    'wall-to-wall': () =>
      wall(38, 3, 16, 66) +
      rnd(3, (i) => shoot(`M112 ${18 + i * 18}H30`, 25, 18 + i * 18, 180, 3) + spark(56, 18 + i * 18, 8)) +
      foe(88, 36, 1) +
      me(12, 36),
    'brings-a-shell': () => shoot('M112 36H46', 40, 36, 180, 3.4) + foe(82, 36, 1) + hull(10, 13, 20, 46, 1),
    // firecracker
    'closing-ring': () =>
      faint(disc(60, 36, 32), 3) +
      hoop(60, 36, 14, 4) +
      [0, 90, 180, 270]
        .map((a) => {
          const q = turned(60, 36, a);
          return shoot(`M${q(-33, 0).map(r1).join(' ')}L${q(-26, 0).map(r1).join(' ')}`, ...q(-17, 0), a, 4.4);
        })
        .join('') +
      foe(54, 33) +
      foe(66, 40),
    'skipping-stone': () =>
      faint('M10 54Q22 6 34 34Q48 0 68 40Q82 18 97 42', 3) +
      blast(36, 44, 22, 11) +
      blast(74, 46, 15, 9) +
      blast(104, 48, 10, 8) +
      foe(36, 44, 0) +
      me(9, 60),
    sleeper: () =>
      faint(disc(42, 38, 31), 3) +
      rnd(8, (i) => fill(disc(42 + 17 * Math.cos(i * 0.785), 38 + 17 * Math.sin(i * 0.785), 3.6), STEEL2, 1.6)) +
      fill(disc(42, 38, 16), DARK, 2.6) +
      fill(disc(42, 38, 7), RED) +
      pellet(40, 36, 1.6, C.shell[2]) +
      foe(102, 38) +
      chev(88, 38, 2, INK, -1),
    // hang fire
    'ring-around': () =>
      faint(disc(66, 36, 24), 3) +
      rnd(8, (i) => pellet(66 + 24 * Math.cos(0.7 + i * 0.698), 36 + 24 * Math.sin(0.7 + i * 0.698), 5)) +
      around(66, 36, 38, 145, 212, 3.4) +
      me(66, 36) +
      foe(91, 36, 1),
    'barbed-wire': () =>
      wall(50, 0, 30, 9) +
      wall(50, 63, 30, 9) +
      me(14, 36) +
      path('M58 10V62M72 10V62', 2.4) +
      rnd(4, (i) => path(`M${54 + (i % 2) * 14} ${14 + i * 13}l8 8m0 -8l-8 8`, 2)) +
      foe(94, 36, 1) +
      chev(114, 36, 1, INK, -1),
    'follow-the-finger': () =>
      wall(42, 26, 16, 46) +
      path('M22 48Q34 12 62 12Q92 12 98 38', 2.6) +
      [
        [50, 8],
        [62, 16],
        [74, 9],
        [84, 20],
        [93, 24],
      ]
        .map(([x, y]) => pellet(x, y, 4.6))
        .join('') +
      me(18, 56) +
      foe(98, 54, 1),
    // planted barrel
    'turning-mount': () =>
      ln(24, 36, 42, 36, 3.4) +
      ln(62, 36, 80, 36, 3.4) +
      me(14, 36) +
      foe(52, 36, 1) +
      gunpost(95, 36, 180) +
      around(92, 36, 27, -62, -135, 3.4) +
      around(92, 36, 27, 62, 135, 3.4),
    tripwire: () =>
      ln(38, 36, 104, 36, 3, RED) +
      wall(104, 6, 12, 60) +
      gunpost(24, 36) +
      spark(44, 36, 11) +
      foe(76, 36, 1) +
      inkLine('M70 8l6 6l6 -6M76 58v8', 3),
    'three-of-them': () =>
      rnd(3, (i) => ln(38, 13 + i * 23, 92, 26 + i * 10, 2.8)) + rnd(3, (i) => gunpost(24, 13 + i * 23, 10 - i * 10, 0.72)) + foe(102, 36, 2),
    // kicker
    'pulled-in': () =>
      gone(14, 36) +
      inkLine('M28 26h20M26 36h26M28 46h20', 3.4) +
      blast(94, 36, 22, 11) +
      me(70, 36) +
      foe(94, 36, 1) +
      shoot('M40 60H66', 72, 60, 0, 3.4),
    'boots-first': () =>
      fill('M18 58q42 -13 84 0q-42 15 -84 0z', Y, 2.4) +
      spark(24, 60, 10) +
      spark(96, 60, 10) +
      fill('M48 4h22v28q6 6 17 8q6 3 5 12H48z', C.walnut[0], 2.6) +
      fill(box(46, 50, 47, 7, 2), DARK, 2.4) +
      fill(box(46, 3, 26, 8, 2), Y) +
      inkLine('M62 22h8M62 30h9', 2.6) +
      foe(12, 40) +
      foe(108, 40),
    'loaded-in-the-air': () =>
      `<ellipse cx="42" cy="66" rx="20" ry="3.4" fill="${PALE2}"/>` +
      man(42, 32, 1) +
      lying(94, 18, 180, 1) +
      lying(98, 42, 180, 1) +
      shoot('M76 18H74', 65, 18, 180, 3) +
      shoot('M80 42H78', 69, 42, 180, 3),
    // grapnel
    bowling: () =>
      path('M22 36H62', 2.8, WOOD) +
      faint('M112 36H86', 3) +
      blast(60, 34, 22, 10) +
      foe(74, 38, 0) +
      foe(54, 24, 0) +
      foe(50, 50, 0) +
      me(14, 36) +
      chev(100, 16, 2, INK, -1),
    'short-leash': () =>
      faint(disc(54, 36, 31), 3) +
      path('M54 36Q66 46 82 28', 3, WOOD) +
      foe(84, 26) +
      fill('M46 26h16v7h-4l-4 22l-4 -22h-4z', Y, 2.4) +
      inkLine('M96 14l8 -6M102 20l9 -3', 3),
    'throw-him-back': () =>
      shoot('M92 14H50', 44, 14, 180, 2.6, PALE) +
      wall(106, 4, 12, 64) +
      shoot('M44 48H84', 88, 48, 0, 6) +
      me(16, 36) +
      blast(98, 44, 17, 9) +
      foe(96, 44, 0),
    // recipes
    'round-trip': () =>
      wall(108, 4, 9, 64) +
      shoot('M22 26Q60 4 100 20', 105, 23, 22, 3) +
      shoot('M102 36H32', 27, 36, 180, 3) +
      shoot('M22 46Q60 68 100 52', 105, 49, -22, 3) +
      me(14, 36) +
      foe(66, 36, 1),
    jackpot: () =>
      fill(star(60, 36, 35, 27, 14), GLOW, 2) +
      [
        [38, 22],
        [33, 38],
        [42, 53],
        [82, 22],
        [87, 38],
        [78, 53],
      ]
        .map(([x, y]) => pellet(x, y, 5.6))
        .join('') +
      hull(51, 14, 18, 43, 1),
    'shell-carpet': () =>
      [
        [16, 14, 20],
        [44, 12, -14],
        [73, 16, 8],
        [22, 36, -24],
        [52, 36, 12],
        [14, 59, 10],
        [43, 60, -8],
        [73, 58, 22],
      ]
        .map(([x, y, a]) => lying(x, y, a, 0.86, RED))
        .join('') +
      foe(92, 36, 2) +
      chev(112, 36, 1, INK, -1),

    // semi-automatic, amps
    'semi-bayonet': () =>
      foe(96, 36, 1) +
      fill('M36 28l40 1q12 3 18 8q-8 6 -18 7l-40 -1z', Y, 2.6) +
      inkLine('M42 36h36', 2) +
      fill(box(30, 22, 7, 28, 2), GOLD) +
      fill(box(18, 31, 14, 10, 2), WOOD) +
      me(14, 36),
    'semi-countdown': () =>
      dots([
        [7, 2.6],
        [15, 3.4],
        [25, 4.4],
        [37, 5.4],
        [51, 6.4],
        [67, 7.4],
        [84, 8.2],
        [105, 11.5, 1],
      ]),
    'semi-on-the-beat': () =>
      fill('M44 8h28l14 48H30z', WOOD, 2.6) +
      fill('M50 16h16l8 28H42z', 'var(--panel)', 2) +
      path('M58 48L78 8', 3.4) +
      fill(disc(72, 20, 5.6), Y) +
      fill(box(26, 55, 64, 10, 2), C.walnut[0], 2.4) +
      inkLine('M92 14q8 10 6 24M102 8q10 14 7 34M24 14q-8 10 -6 24M14 8q-10 14 -7 34', 3),
    'semi-heavy-ball': () =>
      ln(26, 36, 50, 36, 4) +
      me(16, 36) +
      gone(74, 36) +
      fill(disc(58, 36, 11), Y, 2.6) +
      foe(94, 36, 1) +
      chev(108, 36, 1) +
      inkLine('M80 14h12M80 58h12', 3),
    'semi-tracer-first': () =>
      path('M26 22Q62 10 88 30', 2.4) +
      path('M26 50Q62 62 88 42', 2.4) +
      ln(26, 36, 84, 36, 6, RED) +
      ln(30, 36, 80, 36, 1.4) +
      me(16, 36) +
      foe(100, 36, 2),
    'semi-second-wind': () => gone(16, 54) + inkLine('M12 50l8 8m0 -8l-8 8', 2.6) + inkLine('M36 22h20M30 36h22M38 50h16', 3.4) + man(82, 36, 1),
    'semi-knock': knock,
    // semi-automatic, variants
    'loud-ping': () => ln(26, 36, 98, 36, 2.6) + me(14, 36) + foe(46, 36, 1) + foe(74, 36, 1) + throwing(104, 36, 15),
    mole: () =>
      path(
        jag([
          [24, 40],
          [32, 31],
          [40, 43],
          [48, 31],
          [58, 43],
          [68, 32],
          [80, 40],
        ]),
        3.4,
      ) +
      wall(48, 6, 14, 60) +
      stones(94, 38, 0.9) +
      foe(94, 38, 2) +
      me(14, 36),
    'spider-wire': () =>
      wall(26, 0, 84, 8) +
      wall(26, 64, 84, 8) +
      path('M36 10L52 62L70 10L88 62L102 10M52 62L36 10M44 36H95', 2) +
      [
        [36, 10],
        [52, 62],
        [70, 10],
        [88, 62],
        [102, 10],
      ]
        .map(([x, y]) => pellet(x, y, 3.4))
        .join('') +
      foe(70, 36, 1) +
      me(12, 36),
    'long-fuse': () =>
      pin(22, 24, -34) + pin(34, 20, 6) + pin(46, 27, 44) + big(34, 40, 17) + chev(58, 38, 1) + blast(94, 38, 25, 11) + foe(94, 38, 2),
    // loud ping
    'fake-ping': () =>
      faint('M20 44Q26 6 44 14', 3) +
      throwing(48, 18, 11) +
      ln(26, 52, 76, 52, 7) +
      me(16, 52) +
      wall(98, 0, 12, 40) +
      foe(90, 52, 1) +
      chev(112, 54, 1, INK, -1),
    'snap-trap': () => {
      const jaw = (s) => {
        let o = '';
        for (const a of [30, 60, 90, 120, 150]) {
          const t = (g, r) => [62 + s * r * Math.sin((g * Math.PI) / 180), 36 - r * Math.cos((g * Math.PI) / 180)];
          o += fill(poly(t(a - 11, 27), t(a, 14), t(a + 11, 27)), Y, 1.8);
        }
        return o + path(`M${62 + s * 6} 7A29 29 0 0 ${s > 0 ? 1 : 0} ${62 + s * 6} 65`, 5, STEEL2);
      };
      return jaw(-1) + jaw(1) + foe(62, 36) + me(12, 36);
    },
    'eight-for-eight': () =>
      rnd(
        8,
        (i) =>
          fill(star(13 + (i % 4) * 16, 24 + Math.floor(i / 4) * 24, 8.6, 5, 8), Y, 1.8) +
          fill(disc(13 + (i % 4) * 16, 24 + Math.floor(i / 4) * 24, 2.6), '#1f6ff0', 1),
      ) +
      chev(74, 36, 1) +
      clock(101, 36, 13, 0, 0.66),
    // mole
    'twice-up': () =>
      path(
        jag([
          [22, 38],
          [30, 30],
          [38, 42],
          [46, 34],
        ]),
        3.4,
      ) +
      path(
        jag([
          [66, 36],
          [72, 42],
          [80, 31],
          [88, 38],
        ]),
        3.4,
      ) +
      stones(54, 38, 0.74) +
      stones(98, 38, 0.8) +
      foe(98, 38, 2) +
      me(12, 38),
    'loose-ground': () => {
      const d = jag([
        [24, 44],
        [36, 28],
        [48, 44],
        [62, 24],
        [76, 42],
        [92, 22],
        [112, 30],
      ]);
      return path(d, 9) + inkLine(d, 4) + me(12, 48) + foe(76, 36) + inkLine('M68 8v8M76 6v8M84 8v8', 3);
    },
    'hears-footsteps': () =>
      path(
        jag([
          [22, 52],
          [32, 60],
          [42, 50],
          [54, 58],
          [62, 44],
          [72, 46],
          [74, 32],
          [84, 32],
        ]),
        3.4,
      ) +
      tip(94, 27, -28, 1.1) +
      me(12, 52) +
      [
        [34, 18],
        [46, 26],
        [58, 14],
        [70, 20],
        [82, 8],
      ]
        .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="2.8" fill="${PALE2}"/>`)
        .join('') +
      foe(106, 16, 1),
    // spider wire
    'pull-it-tight': () =>
      faint('M20 25Q60 -8 100 25M20 47Q60 80 100 47', 3) +
      ln(18, 28, 102, 28, 3) +
      ln(18, 44, 102, 44, 3) +
      tip(8, 28, 180) +
      tip(8, 44, 180) +
      tip(112, 28, 0) +
      tip(112, 44, 0) +
      foe(60, 36, 2),
    'close-the-shape': () =>
      fill('M62 8L104 60H22z', GLOW, 0) +
      path('M62 8L104 60H22z', 4) +
      pellet(62, 9, 5.4) +
      pellet(103, 60, 5.4) +
      pellet(23, 60, 5.4) +
      foe(62, 32) +
      foe(50, 48) +
      foe(75, 47),
    'little-bells': () =>
      path('M8 14Q60 26 112 12', 2.4, STEEL2) +
      path('M60 18v4', 3, GOLD) +
      bell(60, 41, 0.92) +
      inkLine('M32 28q-9 12 -2 26M22 24q-13 16 -4 36M88 28q9 12 2 26M98 24q13 16 4 36', 3.2),
    // long fuse
    'all-on-the-last': () =>
      gone(16, 12) +
      gone(12, 58) +
      gone(48, 62) +
      shoot('M26 14Q50 16 66 25', 70, 27, 24, 2.6) +
      shoot('M22 55Q42 48 62 42', 67, 40, -14, 2.6) +
      shoot('M56 58Q66 56 74 51', 78, 48, -36, 2.6) +
      pin(84, 22, -30) +
      pin(95, 18, 0) +
      pin(106, 22, 30) +
      blast(95, 40, 20, 10) +
      foe(95, 40, 0),
    'walls-too': () =>
      blast(66, 36, 32, 12) + wall(52, 2, 16, 68) + pin(52, 18, -90) + pin(52, 36, -90) + pin(52, 54, -90) + foe(80, 36, 2) + me(12, 36),
    'passed-on': () =>
      gone(26, 48) + pin(20, 42, -34) + pin(32, 42, 34) + shoot('M30 26Q52 -4 78 22', 83, 28, 50, 4) + blast(94, 46, 22, 11) + foe(94, 46, 2),
    // recipes
    'church-bell': () => bell(60, 28, 1.05) + path('M24 56Q60 78 96 56', 3.4) + tip(17, 51, 216, 1.1) + tip(103, 51, -36, 1.1),
    'pin-and-push': () =>
      blast(84, 36, 28, 12) +
      pin(78, 28, -30) +
      pin(90, 27, 24) +
      pin(98, 36, 72) +
      big(86, 38, 13) +
      fill('M32 30l32 0q10 2 14 7q-6 5 -14 6l-32 0z', STEEL2, 2.4) +
      fill(box(27, 24, 7, 25, 2), GOLD) +
      me(14, 36),
    'harp-string': () =>
      path('M40 12V58M52 18V52M64 21V45M76 21V38M86 21V32', 2.2) +
      path('M30 66L94 30Q92 16 78 20Q56 26 44 12Q34 4 28 12L30 66', 5, GOLD) +
      inkLine('M14 24q-6 12 0 24M106 16q8 14 0 30', 3.2),
    // semi-automatic, sides
    'semi-lightning': () =>
      rnd(4, (i) => pellet(12 + i * 13, 11, i === 3 ? 6 : 4, i === 3 ? Y : PALE)) +
      ln(24, 46, 42, 46, 4) +
      zig(52, 44, 76, 26, C.soviets[2]) +
      zig(82, 26, 104, 50, C.soviets[2]) +
      me(14, 46) +
      foe(48, 46, 1) +
      foe(79, 24, 1) +
      foe(105, 52, 1),
  });
  A.DRAWN['semi-prism'] = A.DRAWN['rifle-prism'];
  A.DRAWN['semi-bounce'] = A.DRAWN.bounce;
  // these run in time from left to right
  for (const id of ['load-and-go', 'golden-shell', 'semi-countdown', 'long-fuse', 'eight-for-eight', 'semi-second-wind', 'passed-on'])
    A.STILL.add(id);
})(typeof self !== 'undefined' ? self : globalThis);
