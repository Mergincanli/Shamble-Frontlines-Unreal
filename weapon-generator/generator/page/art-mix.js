// Draws the mixed set of round 3 (set-mix.js): what its cards put on the gun, their pictures, and what they leave on the range.
(function (root) {
  const A = root.ART,
    V = root.VIEW,
    { C, Y, INK, PALE2, r1, box, disc, poly, star, crown, ln, fill, me, foe } = A.KIT,
    PI = Math.PI;

  // ================================================================ on the gun
  const PINK = ['#ff8fb4', '#d4577f', '#ffd0e0'],
    ORANGE = ['#ff7d26', '#c4500f', '#ffb98a'],
    PAPER = ['#f7f1e2', '#cfc5ab', '#ffffff'],
    BOTTLE = ['#3f8f4a', '#276032', '#8fd598'],
    BLACK = ['#23262b', '#121417', '#5a626d'],
    CHROME = ['#cdd5dc', '#8f9aa5', '#ffffff'],
    BONE = ['#f6ecd2', '#cdbd96', '#ffffff'],
    BREAD = ['#e3ac5e', '#b0762f', '#f8d79c'],
    HOLE = '#1d1512',
    FUR = '#a8662f',
    RED = C.shell[0];
  // an ellipse
  const oval = (x, y, a, b) => `M${r1(x - a)} ${r1(y)}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`;
  const heart = (x, y, r) =>
    `M${r1(x)} ${r1(y + r)}C${r1(x - r * 1.9)} ${r1(y - r * 0.2)} ${r1(x - r * 0.9)} ${r1(y - r * 1.35)} ${r1(x)} ${r1(y - r * 0.42)}C${r1(x + r * 0.9)} ${r1(y - r * 1.35)} ${r1(x + r * 1.9)} ${r1(y - r * 0.2)} ${r1(x)} ${r1(y + r)}z`;
  // a point of a small drawing: turned by deg, k times as big, moved to x, y
  const at =
    (x, y, deg = 0, k = 1) =>
    (p, q) => {
      const a = (deg * PI) / 180;
      return [x + (p * Math.cos(a) - q * Math.sin(a)) * k, y + (p * Math.sin(a) + q * Math.cos(a)) * k];
    };
  // many points at once: P([x, y], [x, y]) as a closed shape
  const shape =
    (f) =>
    (...p) =>
      poly(...p.map((q) => f(...q)));
  // a body along a line f(t), w(t) is half its thickness
  const tube = (S, by, f, w, c, n = 18) => {
    const side = (t, k) => {
      const [x, y] = f(t),
        [a, b] = f(t - 0.004),
        [p, q] = f(t + 0.004),
        l = Math.hypot(p - a, q - b) || 1,
        o = w(t) * k;
      return [x - ((q - b) / l) * o, y + ((p - a) / l) * o];
    };
    const edge = (k, from = 0, to = 1) => Array.from({ length: n + 1 }, (_, i) => side(from + ((to - from) * i) / n, k));
    return S.put(by, poly(...edge(-1), ...edge(1).reverse()), c, {
      low: poly(...edge(0.3), ...edge(1).reverse()),
      top: poly(...edge(-0.72, 0.03, 0.97), ...edge(-0.48, 0.03, 0.97).reverse()),
    });
  };
  const line =
    (...p) =>
    (t) => {
      const n = p.length - 1,
        i = Math.min(n - 1, Math.max(0, Math.floor(t * n))),
        u = t * n - i;
      return [p[i][0] + (p[i + 1][0] - p[i][0]) * u, p[i][1] + (p[i + 1][1] - p[i][1]) * u];
    };
  // a dog's bone
  const bone = (S, by, x, y, l, w, deg) => {
    const P = at(x, y, deg),
      q = (a, b) => P(a, b).map(r1).join(' '),
      a = l / 2,
      h = w * 0.36,
      r = w * 0.62,
      arc = (p, b) => `A${r} ${r} 0 1 1 ${q(p, b)}`;
    S.put(by, `M${q(-a, -h)}L${q(a, -h)}${arc(a + w * 0.42, 0)}${arc(a, h)}L${q(-a, h)}${arc(-a - w * 0.42, 0)}${arc(-a, -h)}z`, BONE, {
      low: `M${q(-a, h * 0.2)}L${q(a, h * 0.2)}L${q(a, h)}L${q(-a, h)}z`,
    });
  };
  // an envelope with a red seal
  const envelope = (S, by, x, y, w, h, deg, seal) => {
    const P = at(x, y, deg),
      b = shape(P);
    S.put(by, b([-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]), PAPER, {
      low: b([-w / 2, h / 2], [0, -h * 0.02], [w / 2, h / 2]),
    });
    const l = (p, q) => P(p, q).map(r1).join(' ');
    S.ink(by, `M${l(-w / 2, -h / 2)}L${l(0, h * 0.12)}L${l(w / 2, -h / 2)}`, 2);
    if (seal) S.put(by, heart(...P(0, h * 0.12), h * 0.24), 'shell');
  };
  // a clay pigeon: a flat disc with a ribbed rim, seen a little from above
  const tilted = (x, y, a, b, deg, n = 26) => {
    const P = at(x, y, deg);
    return poly(...Array.from({ length: n }, (_, i) => P(a * Math.cos((i * 2 * PI) / n), b * Math.sin((i * 2 * PI) / n))));
  };
  const pigeon = (S, by, x, y, r, deg, crack) => {
    const P = at(x, y, deg);
    S.put(by, tilted(...P(0, r * 0.13), r, r * 0.42, deg), ORANGE[1]);
    S.put(by, tilted(x, y, r, r * 0.4, deg), ORANGE);
    for (let i = 0; i < 14; i++) {
      const a = (i * 2 * PI) / 14,
        q = (k) =>
          P(r * k * Math.cos(a), r * 0.4 * k * Math.sin(a))
            .map(r1)
            .join(' ');
      S.ink(by, `M${q(0.78)}L${q(0.95)}`, 1.6);
    }
    S.put(by, tilted(...P(0, -r * 0.05), r * 0.68, r * 0.25, deg), ORANGE[1]);
    S.put(by, tilted(...P(0, -r * 0.11), r * 0.6, r * 0.2, deg), ORANGE, { top: tilted(...P(-r * 0.2, -r * 0.16), r * 0.2, r * 0.06, deg) });
    if (crack)
      S.ink(
        by,
        `M${P(-r * 0.1, -r * 0.4)
          .map(r1)
          .join(' ')}L${P(r * 0.08, -r * 0.18)
          .map(r1)
          .join(' ')}L${P(-r * 0.1, r * 0.04)
          .map(r1)
          .join(' ')}L${P(r * 0.12, r * 0.48)
          .map(r1)
          .join(' ')}`,
        3.2,
      );
  };

  (A.ADD.shotgun = A.ADD.shotgun || []).push((S, has, o) => {
    const end = o.x;
    if (has('shotgun-shaken')) {
      // the front of the barrel is the neck of a bottle, and the cork is on its way
      const id = 'shotgun-shaken',
        x = Math.min(end, 412),
        low = has('swallow') || has('firecracker') ? 104 : 56,
        b = (t) => [x - 112 + 118 * t, low];
      tube(S, id, b, (t) => (t < 0.42 ? 19 : 19 - 9 * Math.min(1, (t - 0.42) / 0.28)), BOTTLE, 24);
      S.bar(id, x - 96, low - 13, 34, 26, PAPER, 3);
      S.put(id, star(x - 79, low, 9, 4, 5), 'shell');
      S.bar(id, x - 22, low - 11, 24, 22, 'sun', 4);
      S.put(
        id,
        poly(
          [x + 2, low - 8],
          [x + 12, low - 9],
          [x + 16, low - 15],
          [x + 30, low - 13],
          [x + 33, low],
          [x + 30, low + 13],
          [x + 16, low + 15],
          [x + 12, low + 9],
          [x + 2, low + 8],
        ),
        BREAD,
        {
          low: poly([x + 2, low + 2], [x + 33, low + 2], [x + 30, low + 13], [x + 16, low + 15], [x + 12, low + 9], [x + 2, low + 8]),
        },
      );
      for (const [p, q, r] of [
        [2, -20, 7],
        [11, -29, 5],
        [-6, 18, 6],
        [5, 27, 4.5],
        [20, -26, 3.6],
      ])
        S.ball(id, x + p, low + q, r, PAPER);
      if (low > 60) S.bar(id, x - 90, 78, 8, 16, 'dark', 2).bar(id, x - 40, 78, 8, 18, 'dark', 2);
      S.mark(id, x - 60, low);
    }
    if (has('swallow')) {
      // a brass horn with red lips and a tongue, and the bellows that breathe for it
      const x = Math.min(end + 24, 462),
        y = 56,
        r = (t) => 10 + 6 * t + 29 * t ** 3.4;
      // the bellows
      const n = 4,
        x0 = 316,
        w = 11.5;
      S.put('swallow', `M${x0 + 24} 84q-2 -16 8 -20h12v14q-8 0 -8 8z`, 'brass');
      for (let i = 0; i < n; i++)
        S.put(
          'swallow',
          poly(
            [x0 + 6 + i * w, 88],
            [x0 + 6 + (i + 0.5) * w, 81],
            [x0 + 6 + (i + 1) * w, 88],
            [x0 + 6 + (i + 1) * w, 124],
            [x0 + 6 + (i + 0.5) * w, 131],
            [x0 + 6 + i * w, 124],
          ),
          'shell',
          {
            low: poly([x0 + 6 + (i + 0.5) * w, 81], [x0 + 6 + (i + 1) * w, 88], [x0 + 6 + (i + 1) * w, 124], [x0 + 6 + (i + 0.5) * w, 131]),
          },
        );
      S.bar('swallow', x0 - 3, 78, 10, 56, 'walnut', 3).bar('swallow', x0 + 5 + n * w, 78, 10, 56, 'walnut', 3);
      S.ball('swallow', x0 + 2, 141, 6, 'brass');
      // the horn
      tube(S, 'swallow', (t) => [x - 92 + 92 * t, y], r, 'brass', 26);
      S.put('swallow', oval(x - 92, y, 5, 13), 'sun').put('swallow', oval(x - 80, y, 4, 13), 'brass');
      S.put('swallow', oval(x, y, 14, 46), 'shell', { low: `M${x - 14} ${y}a14 46 0 0 0 28 0a14 33 0 0 1 -28 0z` });
      S.put('swallow', oval(x + 1, y, 8.5, 35.5), HOLE);
      // the tongue
      S.put('swallow', `M${x - 5} ${y + 24}q8 -7 13 2q15 4 13 25q-1 12 -9 12q-8 -1 -8 -14q-1 -14 -9 -25z`, PINK, {
        low: `M${x + 13} ${y + 34}q9 8 8 17q-1 12 -9 12q-6 -1 -7 -8q8 -4 8 -21z`,
      });
      S.mark('swallow', x - 30, y - 14);
      if (o.F) crown(S, o.side, o.F, o.side === 'soviets' ? 312 : 318, 48, 14); // the horn hides the colours of the side, so here they are again
    }
    if (has('big-stomach')) {
      // a belly with a belt that hardly holds
      const x = 222,
        y = 118;
      S.put('big-stomach', `M${x - 10} 88h20v10h-20z`, 'brass');
      S.ball('big-stomach', x, y, 31, 'brass');
      S.put('big-stomach', `M${x - 30.5} ${y + 1}q30 12 61 0l-1.500 11q-29 12 -58 0z`, BLACK);
      S.put('big-stomach', box(x - 9, y + 2, 18, 16, 3) + box(x - 4.5, y + 6.5, 9, 7, 1.5), 'sun', { even: 1 });
      // what is in there
      S.put('big-stomach', `M${x - 17} ${y - 9}q0 -14 15 -14t15 14z`, C.wood).bar('big-stomach', x - 20, y - 10, 36, 5, 'walnut', 2);
      S.mark('big-stomach', x, y - 2);
    }
    if (has('spit-it-back')) {
      const id = 'spit-it-back';
      // two small wings, and the letter with its stamp
      for (const [k, dx] of [
        [1, 190],
        [0.8, 198],
      ])
        S.put(id, `M${dx} 40q${10 * k} -24 ${34 * k} -28q-2 8 -8 11q6 0 9 -2q-3 9 -11 12q5 1 8 0q-7 8 -22 12z`, PAPER);
      envelope(S, id, 172, 36, 58, 35, -8);
      const P = at(172, 36, -8),
        b = shape(P);
      S.put(id, b([10, -14], [25, -14], [25, 2], [10, 2]), 'shell').put(id, star(...P(17.5, -6), 5.5, 2.4, 5), 'sun');
      S.put(id, heart(...P(-6, 4), 7), 'shell');
      S.mark(id, 172, 34);
    }
    if (has('hiccup')) {
      // a bottle of pop, plugged into the gun from below. That explains a lot
      const id = 'hiccup',
        x = 222;
      S.put(id, `M${x - 6.5} 86h13v14q12 5 12 17v33q0 6 -6 6h-25q-6 0 -6 -6v-33q0 -12 12 -17z`, 'glass', {
        low: `M${x + 5} 86h1.500v14q12 5 12 17v33q0 6 -6 6h-7z`,
      });
      S.put(id, `M${x - 18.5} 121q9 -5 18 0t19 0v29q0 6 -6 6h-25q-6 0 -6 -6z`, ORANGE);
      S.bar(id, x - 19.5, 129, 39, 14, 'shell', 2)
        .put(id, star(x, 136, 6.5, 2.8, 5), 'sun')
        .bar(id, x - 9, 87, 18, 7, 'brass', 2);
      S.ball(id, x - 7, 114, 3, PAPER).ball(id, x + 6, 108, 2.4, PAPER);
      for (const [p, q, r] of [
        [30, 100, 5],
        [38, 88, 3.6],
        [31, 116, 3],
      ])
        S.ball(id, x + p, q, r, 'glass');
      S.mark(id, x, 116);
    }
    if (has('shotgun-whoopee')) {
      // it hangs on the butt, and somebody is going to sit on it
      const id = 'shotgun-whoopee',
        x = 74,
        y = 125;
      S.ink(id, `M${x - 4} 96Q${x - 10} 104 ${x + 6} 108`, 3);
      S.put(id, poly([x + 18, y - 9], [x + 38, y - 12], [x + 50, y - 19], [x + 53, y + 9], [x + 40, y + 3], [x + 20, y + 5]), PINK);
      S.ink(id, `M${x + 43} ${y - 13}l2 17M${x + 36} ${y - 10}l1 11`, 2);
      S.put(id, disc(x, y, 25), PINK, { low: `M${x - 25} ${y}a25 25 0 0 0 50 0a25 13 0 0 1 -50 0z`, top: oval(x - 11, y - 12, 7, 4) });
      S.put(id, disc(x, y, 15) + disc(x, y, 12.5), ['#d4577f', '#d4577f', '#d4577f'], { even: 1 });
      S.put(id, `M${x - 4} ${y - 7}h8l-2 9h-4z`, HOLE).put(id, disc(x, y + 6, 2.4), HOLE);
      S.mark(id, x, y);
    }
    if (has('shotgun-over-the-shoulder')) {
      // a black belt around the pump
      const id = 'shotgun-over-the-shoulder',
        x = 283;
      S.put(id, `M${x - 4} 84l-24 34l13 9l22 -36z`, BLACK).put(id, `M${x + 2} 84l12 42l15 -5l-15 -38z`, BLACK);
      S.put(id, `M${x - 24} 112l4 -5l13 9l-4 6z`, 'shell').put(id, `M${x + 11} 115l15 -5l2 6l-15 5z`, 'shell');
      S.bar(id, x - 13, 59, 26, 31, BLACK, 3);
      S.bar(id, x - 11, 76, 22, 18, BLACK, 5);
      S.mark(id, x, 78);
    }
    if (has('fly-fishing')) {
      // a reel at the back, and a silly feathered fly
      const id = 'fly-fishing';
      S.ball(id, 158, 34, 20, 'sun').ball(id, 158, 34, 12, 'walnut').ball(id, 158, 34, 4.5, 'brass');
      S.ink(id, 'M158 34l15 -13', 5).ball(id, 175, 19, 5.5, 'shell');
      S.ink(id, 'M176 42Q250 24 330 42', 2);
      S.mark(id, 158, 34);
    }
    if (has('new-years-eve')) {
      // a string of little crackers
      const id = 'new-years-eve';
      S.ink(id, 'M228 96Q300 122 372 88', 3);
      for (let i = 0; i < 6; i++) {
        const u = (i + 0.5) / 6,
          x = 228 + 144 * u,
          y = 96 * (1 - u) ** 2 + 2 * 122 * u * (1 - u) + 88 * u * u;
        S.ink(id, `M${r1(x)} ${r1(y)}v6`, 2.4);
        S.bar(id, x - 5.5, y + 5, 11, 22, i % 2 ? 'sun' : 'shell', 3).put(id, star(x, y + 32, 6, 2.6, 5), 'sun');
      }
      S.mark(id, 300, 116);
    }
  });

  (A.ADD.semi = A.ADD.semi || []).push((S, has) => {
    if (has('clay-pigeon')) {
      // a spring arm on the handguard, with the next pigeon on it
      const id = 'clay-pigeon',
        two = has('double-trap'),
        one = (x, y, r, deg, by) => {
          tube(S, by, line([x - 36, 51], [x - 8, y + 6]), () => 5, 'steel');
          for (let i = 0; i < 4; i++) S.put(by, oval(x - 32 + i * 6, 48 - i * 4.5, 7.5, 3.2), 'dark');
          pigeon(S, by, x, y, r, deg, has('clay-rain'));
        };
      S.bar(id, 256, 47, two ? 108 : 66, 9, 'dark', 3);
      if (two) one(346, 28, 25, -12, 'double-trap');
      one(two ? 286 : 300, two ? 26 : 27, two ? 27 : 34, -12, id);
      S.mark(id, two ? 284 : 300, 18).mark('double-trap', 348, 24);
    }
    if (has('skeet')) {
      // the big ring sight of a flak gun
      const id = 'skeet',
        x = 398,
        y = 34;
      S.bar(id, x - 4, 50, 8, 12, 'dark', 2);
      S.put(id, disc(x, y, 25) + disc(x, y, 19.5), 'sun', { even: 1 }).put(id, disc(x, y, 12) + disc(x, y, 7.5), 'sun', { even: 1 });
      S.ink(id, `M${x - 19} ${y}h8M${x + 11} ${y}h8M${x} ${y - 19}v8M${x} ${y + 11}v8`, 3);
      S.mark(id, x, y - 20);
    }
    if (has('clay-rain')) {
      // an umbrella. Not for you
      const id = 'clay-rain',
        x = 100,
        y = 36;
      S.ink(id, `M${x} ${y - 20}L${x + 12} 66`, 5);
      S.put(
        id,
        `M${x - 42} ${y + 8}Q${x - 38} ${y - 24} ${x - 1} ${y - 24}Q${x + 38} ${y - 26} ${x + 40} ${y + 2}q-10 -7 -18 1q-10 -8 -20 1q-10 -6 -20 2q-13 -6 -24 2z`,
        'shell',
        {
          low: `M${x + 6} ${y - 24}Q${x + 38} ${y - 26} ${x + 40} ${y + 2}q-10 -7 -18 1q-2 -16 -16 -27z`,
        },
      );
      S.put(id, `M${x - 22} ${y + 6}Q${x - 18} ${y - 18} ${x - 1} ${y - 24}Q${x + 4} ${y - 12} ${x + 2} ${y + 4}q-13 -6 -24 2z`, 'sun');
      S.ball(id, x - 1, y - 25, 3, 'brass').mark(id, x, y - 8);
    }
    if (has('semi-good-boy')) {
      // his collar around the neck of the stock, and his favourite bone
      const id = 'semi-good-boy';
      bone(S, id, 74, 86, 58, 14, -11);
      S.put(id, poly([112, 54], [127, 52], [134, 90], [118, 93]), 'shell', { low: poly([123, 53], [127, 52], [134, 90], [128, 91]) });
      for (let i = 0; i < 3; i++) S.ball(id, 120.5 + i * 2, 61 + i * 11, 2.8, 'sun');
      S.ink(id, 'M127 92v7', 3).ball(id, 128, 108, 10, 'sun').ink(id, 'M124 108h8', 3);
      S.mark(id, 74, 84);
    }
    if (has('semi-bad-news')) {
      // the letter sticks out of the clip, with a broken heart on it
      const id = 'semi-bad-news',
        P = at(190, 30, 7, 0.88),
        b = shape(P);
      S.put(id, b([-27, -19], [27, -19], [27, 22], [-27, 22]), BLACK);
      S.put(id, b([-23, -15], [23, -15], [23, 20], [-23, 20]), PAPER);
      S.put(id, heart(...P(0, 0), 11.5), 'shell');
      const l = (p, q) => P(p, q).map(r1).join(' ');
      S.ink(id, `M${l(0, -7)}L${l(-4, -2)}L${l(4, 3)}L${l(0, 13)}`, 3.4);
      S.mark(id, 190, 28);
    }
    if (has('semi-say-cheese')) {
      // an old press camera: a black box, a chrome dish and a bulb in it
      const id = 'semi-say-cheese',
        x = has('semi-bad-news') ? 136 : 150;
      S.bar(id, x - 24, 30, 42, 25, BLACK, 4);
      S.bar(id, x - 24, 40, 42, 5, 'brass', 1);
      S.ball(id, x + 20, 43, 8, 'steel').ball(id, x + 21, 43, 4, 'glass');
      S.bar(id, x - 15, 22, 7, 12, 'steel', 2);
      S.put(id, `M${x - 12} 8q17 4 17 15t-17 15q-5 -15 0 -30z`, CHROME, { low: `M${x + 5} 23q0 11 -17 15q-3 -7 -3 -13q12 4 20 -2z` });
      S.ball(id, x + 6, 23, 7.5, 'sun');
      S.mark(id, x - 4, 30);
    }
    if (has('whack-a-mole')) {
      // the mallet
      const id = 'whack-a-mole';
      tube(S, id, line([224, 96], [330, 98]), () => 5.5, 'wood');
      S.bar(id, 314, 76, 40, 46, 'shell', 6).bar(id, 310, 72, 48, 11, 'sun', 4).bar(id, 310, 115, 48, 11, 'sun', 4);
      S.ink(id, 'M262 72v20M300 72v20', 4);
      S.mark(id, 334, 98);
    }
    if (has('bird-dog')) {
      // a hunting horn and a feather
      const id = 'bird-dog';
      S.ink(id, 'M262 72L282 90M318 72L300 90', 3);
      S.put(id, disc(290, 106, 21) + disc(290, 106, 12.5), 'brass', { even: 1 });
      tube(
        S,
        id,
        (t) => [286 + 56 * t, 125 - 3 * t],
        (t) => 4 + 13 * t ** 2.6,
        'brass',
        18,
      );
      S.put(id, oval(342, 122, 6, 17), 'sun').put(id, oval(343, 122, 3.4, 12), HOLE);
      S.bar(id, 262, 96, 14, 8, 'sun', 3).bar(id, 284, 84, 12, 9, 'shell', 2);
      S.mark(id, 290, 124);
    }
  });

  (A.ADD.assault = A.ADD.assault || []).push((S, has, o) => {
    const end = o.x;
    if (has('ar-haircut')) {
      // the barrel is the pole of a barber's shop, and the scissors hang on it
      const id = 'ar-haircut',
        x0 = 354,
        x1 = end - 4;
      S.bar(id, x0, 53, x1 - x0, 24, PAPER, 3);
      for (let x = x0 + 3; x < x1 - 14; x += 21) {
        S.put(id, poly([x, 76], [x + 9, 76], [x + 17, 54], [x + 8, 54]), 'shell');
        if (x < x1 - 24) S.put(id, poly([x + 12, 76], [x + 16.5, 76], [x + 24.5, 54], [x + 20, 54]), ['#2f6fd0', '#1d4d99', '#7aa9ef']);
      }
      S.bar(id, x0 - 6, 50, 11, 30, 'brass', 3).bar(id, x1 - 5, 50, 11, 30, 'brass', 3);
      if (!has('disco-ball')) {
        S.ink(id, `M${x0 + 26} 80v8`, 3);
        const P = at(x0 + 26, 112, 20),
          b = shape(P);
        S.put(id, b([-3, 4], [-13, -26], [-6, -28], [4, 0]), CHROME).put(id, b([3, 4], [13, -26], [6, -28], [-4, 0]), CHROME);
        for (const s of [-1, 1]) S.put(id, oval(...P(s * 9, 14), 9, 9) + oval(...P(s * 9, 14), 4.4, 4.4), 'shell', { even: 1 });
        S.ball(id, ...P(0, 1), 3, 'sun');
      }
      if (o.F) crown(S, o.side, o.F, o.side === 'soviets' ? 340 : 424, 55, 20);
      S.mark(id, x0 + 40, 64);
    }
    if (has('disco-ball')) {
      // the ball hangs under the barrel and waits for the music
      const id = 'disco-ball',
        x = 388,
        y = 114,
        r = 29;
      S.ink(id, `M${x} 76v14`, 4).bar(id, x - 6, 80, 12, 8, 'dark', 2);
      S.ball(id, x, y, r, CHROME);
      // the little mirrors, a few of them with a colour in it
      const lat = [-0.62, -0.22, 0.22, 0.62],
        lon = [-0.75, -0.4, 0, 0.4, 0.75],
        P = (u, v) => [x + r * Math.sin(u * PI * 0.5) * Math.cos(v * PI * 0.5), y + r * Math.sin(v * PI * 0.5)];
      const col = { 6: Y, 1: '#ff8fb4', 9: '#7fd8ff', 11: '#7bd35c', 14: Y, 3: '#c39bff' };
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 4; j++) {
          const k = i * 5 + j,
            q = poly(P(lon[j], lat[i]), P(lon[j + 1], lat[i]), P(lon[j + 1], lat[i + 1]), P(lon[j], lat[i + 1]));
          if (col[k]) S.s.push({ by: id, d: q, c: col[k] });
        }
      const L = (a) => 'M' + a.map((p) => p.map(r1).join(' ')).join('L');
      for (const v of lat) S.ink(id, L([-1, -0.5, 0, 0.5, 1].map((u) => P(u, v))), 1.8);
      for (const u of lon) S.ink(id, L([-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].map((v) => P(u, v))), 1.8);
      S.put(id, star(x - 15, y - 17, 11, 3, 4), 'sun').put(id, star(x + 23, y + 12, 8, 2.4, 4), PAPER);
      S.mark(id, x, y);
    }
    if (has('spotlights')) {
      // a stage lamp with its four flaps
      const id = 'spotlights',
        P = at(310, 36, -7, 0.88),
        b = shape(P);
      S.bar(id, 302, 48, 14, 12, 'dark', 2);
      S.put(id, b([26, -16], [44, -27], [44, 27], [26, 16]), 'sun');
      S.put(id, b([18, -17], [30, -26], [34, -22], [24, -13]), BLACK).put(id, b([18, 17], [30, 26], [34, 22], [24, 13]), BLACK);
      S.put(id, b([-24, -13], [-16, -17], [22, -17], [22, 17], [-16, 17], [-24, 13]), 'shell', {
        low: b([-24, 4], [22, 4], [22, 17], [-16, 17], [-24, 13]),
      });
      for (let i = 0; i < 3; i++) S.put(id, b([-12 + i * 9, -11], [-8 + i * 9, -11], [-8 + i * 9, 3], [-12 + i * 9, 3]), BLACK);
      S.mark(id, ...P(0, 0));
    }
    if (has('slow-dance')) {
      // the gramophone
      const id = 'slow-dance';
      S.bar(id, 158, 33, 58, 14, 'walnut', 3).bar(id, 164, 29, 46, 5, BLACK, 2);
      tube(
        S,
        id,
        (t) => [178 + 48 * Math.sin(t * 1.5), 31 - 13 * Math.sin(t * 2.2)],
        (t) => 3 + 11 * t ** 2.2,
        'sun',
        18,
      );
      S.put(id, oval(226, 21, 6, 14.5), 'brass').put(id, oval(227, 21, 3.4, 10), HOLE);
      S.put(id, heart(247, 22, 8.5), 'shell').put(id, heart(265, 15, 6), 'shell');
      S.mark(id, 200, 30);
    }
    if (has('conga')) {
      // the drum, and one maraca
      const id = 'conga',
        x = 306,
        y = 112;
      S.put(id, `M${x - 17} ${y - 27}h34q9 26 -4 52h-26q-13 -26 -4 -52z`, 'shell', { low: `M${x + 4} ${y - 27}h13q9 26 -4 52h-9z` });
      S.put(id, `M${x - 20.5} ${y - 8}h41l0.500 14h-42z`, 'sun');
      for (let i = 0; i < 4; i++) S.put(id, poly([x - 20 + i * 10.4, y + 6], [x - 14.8 + i * 10.4, y - 8], [x - 9.6 + i * 10.4, y + 6]), 'shell');
      S.put(id, oval(x, y - 28, 20, 7), BONE);
      S.mark(id, x, y);
    }
    if (has('ar-toaster')) {
      // two slices of toast stick out of the receiver
      const id = 'ar-toaster',
        x = has('slow-dance') ? 246 : 196,
        k = has('slow-dance') ? 0.8 : 1;
      if (k === 1) {
        for (const [dx, dy] of [
          [15, 1],
          [-11, -3],
        ])
          S.put(id, `M${x + dx - 13} ${41 + dy}v-15q-6 -2 -5 -8q2 -7 18 -7t18 7q1 6 -5 8v15z`, BREAD, {
            top: `M${x + dx - 9} ${38 + dy}v-13q-4 -2 -3 -5q2 -4 12 -4t12 4q1 3 -3 5v13z`,
          });
        S.bar(id, x - 36, 32, 72, 31, CHROME, 9);
        S.bar(id, x - 27, 37, 54, 4.5, BLACK, 2);
        S.bar(id, x + 31, 42, 11, 7, 'shell', 2);
        for (let i = 0; i < 3; i++) S.ink(id, `M${x - 20 + i * 14} 47q4 5 0 10`, 3);
      } else {
        S.put(id, `M${x - 11} 40v-13q-5 -2 -4 -7q2 -6 15 -6t15 6q1 5 -4 7v13z`, BREAD);
        S.bar(id, x - 20, 32, 40, 22, CHROME, 6).bar(id, x - 13, 37, 26, 4, BLACK, 1);
      }
      S.mark(id, x, 30);
    }
    if (has('ar-cover-me')) {
      // a megaphone
      const id = 'ar-cover-me',
        x = has('conga') ? 0 : 296,
        y = 100;
      if (x) {
        S.ink(id, 'M286 80v12M318 80v10', 4);
        tube(
          S,
          id,
          (t) => [x - 26 + 58 * t, y + 2 * t],
          (t) => 7 + 5 * t + 12 * t ** 2.4,
          PAPER,
          18,
        );
        S.put(id, oval(x + 32, y + 2, 8, 25), 'shell').put(id, oval(x + 33, y + 2, 4.5, 18), HOLE);
        S.bar(id, x - 34, y - 9, 11, 18, 'shell', 3).bar(id, x - 12, y + 6, 8, 22, 'dark', 3);
        S.mark(id, x, y);
      } else {
        tube(
          S,
          id,
          (t) => [282 + 50 * t, 40 - 4 * t],
          (t) => 6 + 4 * t + 10 * t ** 2.4,
          PAPER,
          18,
        );
        S.put(id, oval(332, 36, 7, 21), 'shell')
          .put(id, oval(333, 36, 4, 15), HOLE)
          .bar(id, 275, 32, 10, 16, 'shell', 3);
        S.mark(id, 300, 38);
      }
    }
    if (has('shadow-lives-on')) {
      // it peeps over the stock
      const id = 'shadow-lives-on';
      S.put(id, 'M38 62q-4 -44 26 -46q30 0 28 44q-7 7 -14 0q-6 8 -13 0q-7 9 -13 1q-7 6 -14 1z', BLACK);
      S.put(id, oval(56, 34, 6, 8), PAPER).put(id, oval(75, 33, 6, 8), PAPER);
      S.ball(id, 58, 36, 3, HOLE).ball(id, 77, 35, 3, HOLE).mark(id, 65, 28);
    }
    if (has('bald-is-beautiful')) {
      // the shiniest head in the regiment
      const id = 'bald-is-beautiful',
        x = 400,
        y = 36;
      S.put(id, oval(x - 19, y + 4, 5, 7), PINK).put(id, oval(x + 19, y + 4, 5, 7), PINK);
      S.ball(id, x, y, 19, ['#f3b98e', '#c98557', '#ffe9d6']);
      S.ink(id, `M${x - 9} ${y + 6}h5M${x + 4} ${y + 6}h5M${x - 5} ${y + 13}q5 3 10 0M${x - 6} ${y - 18}q-3 -5 1 -8M${x} ${y - 19}q1 -5 5 -6`, 2.6);
      S.put(id, star(x + 9, y - 10, 12, 3.2, 4), 'sun').mark(id, x, y);
    }
  });

  // ================================================================ the pictures on the cards
  const D = A.DRAWN,
    ink = (d, w = 2.4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    bold = (d, c = Y, w = 3) =>
      ink(d, w + 2.8) + `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    dash = (d, w = 2) => `<path d="${d}" fill="none" stroke="${PALE2}" stroke-width="${w + 0.5}" stroke-dasharray="4 4.500" stroke-linecap="round"/>`,
    puff = (x, y, r, c = '#fff') =>
      fill(
        `M${r1(x - r)} ${r1(y + r * 0.5)}a${r1(r * 0.55)} ${r1(r * 0.55)} 0 0 1 ${r1(r * 0.3)} ${r1(-r * 0.95)}a${r1(r * 0.62)} ${r1(r * 0.62)} 0 0 1 ${r1(r * 1.15)} ${r1(-r * 0.1)}a${r1(r * 0.55)} ${r1(r * 0.55)} 0 0 1 ${r1(r * 0.35)} ${r1(r * 1.05)}z`,
        c,
        1.8,
      ),
    WHITE = '#fffaf0',
    CLAY = ORANGE[0],
    BLUE = '#1f6ff0',
    SKIN = '#f3b98e';
  const slug = (x, y, deg = 0, k = 1, c = Y) => {
    const b = shape(at(x, y, deg, k));
    return fill(b([-6, -2.8], [1, -2.8], [5, -1.4], [6, 0], [5, 1.4], [1, 2.8], [-6, 2.8]), c, 1.8);
  };
  const horn = (x, y, k = 1, c = Y) => {
    const n = 10,
      up = Array.from({ length: n + 1 }, (_, i) => [x + (26 * k * i) / n, y - (3 + 14 * (i / n) ** 2.4) * k]),
      dn = up.map(([a, b]) => [a, 2 * y - b]).reverse();
    return (
      fill(poly(...up, ...dn), c, 2.2) + fill(oval(x + 26 * k, y, 5 * k, 18 * k), RED, 2) + fill(oval(x + 26.5 * k, y, 2.8 * k, 13 * k), HOLE, 1)
    );
  };
  const letter = (x, y, w, h, deg = 0, seal = 1) => {
    const P = at(x, y, deg),
      b = shape(P),
      l = (p, q) => P(p, q).map(r1).join(' ');
    return (
      fill(b([-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]), WHITE, 2) +
      ink(`M${l(-w / 2, -h / 2)}L${l(0, h * 0.1)}L${l(w / 2, -h / 2)}`, 1.6) +
      (seal ? fill(heart(...P(0, h * 0.12), h * 0.24), RED, 1.2) : '')
    );
  };
  // his helmet from the side
  const lid = (x, y, r, c = BLUE, deg = 0) => {
    const P = at(x, y, deg),
      b = shape(P),
      arc = Array.from({ length: 11 }, (_, i) => [-r * Math.cos((PI * i) / 10), -r * Math.sin((PI * i) / 10)]);
    return fill(b(...arc, [r * 1.25, r * 0.1], [r * 1.2, r * 0.32], [-r * 1.2, r * 0.32], [-r * 1.25, r * 0.1]), c, 2);
  };
  // a soldier on his back, seen from above: body, two boots and his head
  const lying = (x, y, deg = 0, c = BLUE) => {
    const P = at(x, y, deg),
      l = (p, q) => P(p, q).map(r1).join(' ');
    return (
      bold(`M${l(4, -3)}L${l(15, -6)}M${l(4, 3)}L${l(15, 6)}`, '#163f8c', 4.6) +
      bold(`M${l(-4, 0)}L${l(4, 0)}`, c, 11) +
      bold(`M${l(-2, -7)}L${l(-9, -13)}M${l(-2, 7)}L${l(-9, 13)}`, c, 3.6) +
      fill(disc(...P(-13, 0), 6), SKIN, 2)
    );
  };
  const plate = (x, y, r, deg = -12) => {
    const P = at(x, y, deg);
    let s = fill(tilted(...P(0, r * 0.16), r, r * 0.46, deg), ORANGE[1], 2.2) + fill(tilted(x, y, r, r * 0.44, deg), CLAY, 2);
    for (let i = 0; i < 10; i++) {
      const a = (i * PI) / 5,
        q = (k) =>
          P(r * k * Math.cos(a), r * 0.44 * k * Math.sin(a))
            .map(r1)
            .join(' ');
      s += ink(`M${q(0.8)}L${q(0.94)}`, 1.3);
    }
    return s + fill(tilted(...P(0, -r * 0.07), r * 0.62, r * 0.24, deg), ORANGE[2], 1.6);
  };
  const ball = (x, y, r) => {
    const P = (u, v) => [x + r * Math.sin(u * PI * 0.5) * Math.cos(v * PI * 0.5), y + r * Math.sin(v * PI * 0.5)],
      L = (a) => 'M' + a.map((p) => p.map(r1).join(' ')).join('L'),
      seq = [-1, -0.6, -0.2, 0.2, 0.6, 1];
    let s = fill(disc(x, y, r), '#dfe6ec', 2.4);
    const tile = (u, v, c) => `<path d="${poly(P(u, v), P(u + 0.4, v), P(u + 0.4, v + 0.4), P(u, v + 0.4))}" fill="${c}"/>`;
    s += tile(-0.2, -0.2, Y) + tile(-0.6, -0.6, '#ff8fb4') + tile(0.2, 0.2, '#7fd8ff') + tile(-0.6, 0.2, Y) + tile(0.2, -0.6, '#7bd35c');
    for (const v of [-0.6, -0.2, 0.2, 0.6]) s += ink(L(seq.map((u) => P(u, v))), 1.2);
    for (const u of [-0.6, -0.2, 0.2, 0.6]) s += ink(L(seq.map((v) => P(u, v))), 1.2);
    return s;
  };
  const note = (x, y, k = 1, c = Y) => {
    const d = `M${x} ${y}v${-13 * k}l${8 * k} ${-2.5 * k}v${12 * k}`,
      heads = (r, f) =>
        `<ellipse cx="${x - 2.6 * k}" cy="${y}" rx="${3.2 * k + r}" ry="${2.5 * k + r}" fill="${f}"/><ellipse cx="${x + 5.4 * k}" cy="${y - 3 * k}" rx="${3.2 * k + r}" ry="${2.5 * k + r}" fill="${f}"/>`;
    return (
      ink(d, 2.4 * k + 2.8) +
      heads(1.4, INK) +
      `<path d="${d}" fill="none" stroke="${c}" stroke-width="${2.4 * k}" stroke-linejoin="round"/>` +
      heads(0, c)
    );
  };
  // a dancer from the front: arms up, one leg out
  const dancer = (x, y, s = 1, c = BLUE, head = '#163f8c') =>
    bold(`M${x} ${y}l${-5 * s} 9M${x} ${y}l${8 * s} 6`, '#163f8c', 3.6) +
    bold(`M${x} ${y}v-9`, c, 8) +
    bold(`M${x - 3} ${y - 11}l${-6} ${-9}M${x + 3} ${y - 11}l${7} ${-7}`, c, 3) +
    fill(disc(x, y - 18, 5.4), head, 2);
  const words = (t, x, y, size = 14, c = Y, deg = 0) =>
    `<text x="${x}" y="${y}" transform="rotate(${deg} ${x} ${y})" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="${size}" fill="${c}" stroke="${INK}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const toastP = (x, y, k = 1, deg = 0) => {
    const P = at(x, y, deg, k),
      l = (p, q) => P(p, q).map(r1).join(' '),
      d = (m) =>
        `M${l(-9 * m, 11 * m)}L${l(-9 * m, -2 * m)}Q${l(-14 * m, -5 * m)} ${l(-11 * m, -9 * m)}Q${l(0, -15 * m)} ${l(11 * m, -9 * m)}Q${l(14 * m, -5 * m)} ${l(9 * m, -2 * m)}L${l(9 * m, 11 * m)}z`;
    return fill(d(1), BREAD[0], 2.2) + `<path d="${d(0.68)}" fill="${BREAD[2]}"/>`;
  };
  Object.assign(D, {
    swallow: () =>
      horn(24, 36, 1.35) +
      me(16, 36) +
      slug(96, 22, 152) +
      slug(112, 40, 180) +
      slug(92, 54, 206, 1) +
      dash('M88 26Q76 31 70 33M103 40H76M84 50Q76 44 70 39'),
    'big-stomach': () =>
      horn(30, 34, 1.15) +
      fill(disc(24, 40, 15), Y, 2.4) +
      ink('M9.500 43q14.500 7 29 0', 3) +
      fill(box(20, 41, 8, 7, 1.5), WHITE, 1.6) +
      lid(94, 40, 12, BLUE, -14) +
      dash('M78 38H70') +
      slug(98, 14, 160) +
      slug(98, 62, 200),
    'spit-it-back': () =>
      foe(100, 14, 1) +
      foe(106, 56, 1) +
      bold('M22 32Q44 8 70 12M22 40Q50 62 76 57', Y, 2.6) +
      letter(72, 13, 22, 15, 6) +
      letter(78, 56, 22, 15, -8) +
      me(14, 36),
    hiccup: () =>
      `<ellipse cx="20" cy="63" rx="11" ry="3.600" fill="${PALE2}"/>` +
      dash('M20 57V45') +
      ln(40, 26, 104, 32, 3, WHITE) +
      ln(40, 28, 100, 46, 3, WHITE) +
      ln(38, 22, 88, 4, 3) +
      ln(40, 25, 104, 16, 3) +
      fill(star(33, 27, 11, 5, 8), Y, 2) +
      me(20, 28) +
      words('HIC!', 74, 65, 24, Y, -7),
    'shotgun-whoopee': () =>
      fill(poly([72, 47], [90, 43], [101, 36], [104, 62], [92, 57], [74, 57]), PINK[1], 2.2) +
      fill(oval(50, 54, 30, 12), PINK[0], 2.6) +
      fill('M30 4h26v24q18 1 24 7q4 6 -1 9h-49z', '#2c2622', 2.6) +
      fill('M28 4h30v8h-30z', BLUE, 2) +
      fill('M29 41h53v5h-53z', '#5d6b76', 1.6) +
      words('PFRRT!', 88, 24, 19, Y, 8),
    'shotgun-over-the-shoulder': () =>
      bold('M100 52Q98 12 58 13Q26 14 22 34', Y, 3.2) +
      fill(poly([15, 31], [29, 32], [21, 43]), Y, 2) +
      lying(26, 58, 180) +
      lying(64, 17, -8) +
      me(66, 52),
    'shotgun-shaken': () =>
      fill('M4 30h22q6 0 10 4h14v10h-14q-4 4 -10 4h-22z', BOTTLE[0], 2.2) +
      fill(box(9, 32, 12, 14, 1), WHITE, 1.6) +
      puff(60, 28, 8) +
      puff(66, 44, 7) +
      puff(58, 52, 5) +
      ln(64, 36, 84, 36, 2.4) +
      fill('M80 30h9l3 -4h9v20h-9l-3 -4h-9z', BREAD[0], 2.2) +
      foe(110, 36, 1) +
      dash('M8 60h34M8 12h26'),
    'fly-fishing': () =>
      bold('M18 48L40 20', '#a86c3e', 4) +
      bold('M40 20Q70 -6 92 26', WHITE, 1.4) +
      lying(94, 34, 62) +
      me(16, 52) +
      dash('M88 56Q60 70 34 62') +
      fill(poly([38, 56], [28, 60], [37, 67]), Y, 2),
    'new-years-eve': () => {
      let s = fill(star(60, 36, 17, 9, 9), Y, 2.2);
      for (let i = 0; i < 6; i++) {
        const a = (i * PI) / 3 + 0.4,
          x = 60 + Math.cos(a) * 38,
          y = 36 + Math.sin(a) * 25,
          b = shape(at(x, y, (a * 180) / PI + 90));
        s +=
          dash(`M${r1(60 + Math.cos(a) * 20)} ${r1(36 + Math.sin(a) * 14)}L${r1(x)} ${r1(y)}`, 1.6) +
          fill(b([-3.5, -7], [3.5, -7], [3.5, 7], [-3.5, 7]), RED, 2) +
          fill(star(...at(x, y, (a * 180) / PI + 90)(0, -11), 5, 2, 5), Y, 1.4);
      }
      return s;
    },
    'clay-pigeon': () =>
      dash('M20 46Q46 6 78 16') +
      fill(star(86, 20, 26, 14, 10), Y, 2.2) +
      plate(84, 20, 14) +
      foe(70, 58, 1) +
      foe(100, 58, 1) +
      me(14, 54) +
      ln(27, 47, 62, 30, 2.4, WHITE),
    'double-trap': () =>
      dash('M20 34Q46 2 74 12M20 38Q46 70 74 60') +
      fill(star(86, 15, 18, 10, 9), Y, 2) +
      fill(star(86, 57, 18, 10, 9), Y, 2) +
      plate(85, 15, 11) +
      plate(85, 57, 11) +
      me(14, 36) +
      foe(110, 36, 1),
    skeet: () =>
      dash('M36 13H116') +
      ln(40, 8, 56, 8, 2) +
      ln(44, 18, 56, 18, 2) +
      plate(78, 13, 18, -3) +
      foe(54, 60, 1) +
      foe(104, 58, 1) +
      dash('M24 46H62', 1.6) +
      bold('M79 31v9M79 52v9M64 46h9M85 46h9', WHITE, 2.4) +
      bold(disc(79, 46, 10), WHITE, 2.4) +
      fill(disc(79, 46, 2.6), Y, 1.4) +
      me(12, 46),
    'clay-rain': () => {
      let s = fill(star(60, 12, 13, 7, 9), Y, 2);
      for (const [x, y, d] of [
        [20, 28, 20],
        [38, 34, -30],
        [54, 30, 10],
        [70, 36, 50],
        [86, 28, -15],
        [102, 34, 35],
      ]) {
        const b = shape(at(x, y, d));
        s += dash(`M${x} ${y - 14}V${y - 7}`, 1.6) + fill(b([-6, -3], [4, -5], [6, 3], [-3, 5]), CLAY, 1.8);
      }
      return s + foe(30, 58, 1) + foe(60, 60, 1) + foe(92, 58, 1);
    },
    'semi-good-boy': () => {
      const dog = `M38 34q-8 -4 -12 -14M40 32h28q6 -1 8 -7l3 -6l5 5q8 0 11 5l5 2q0 6 -8 7l-10 1q-2 9 -9 10l4 12h-6l-7 -11h-14l-9 12h-6l5 -16q-3 -6 0 -14z`;
      return (
        bold('M38 36q-9 -6 -10 -16', FUR, 4) +
        fill(dog, FUR, 2.4) +
        fill(poly([78, 20], [72, 34], [80, 33]), '#4a2d14', 1.6) +
        fill(poly([73, 32], [77, 31], [80, 42], [75, 43]), RED, 1.4) +
        fill(disc(88, 26, 1.7), INK, 0.6) +
        fill(box(92, 30, 17, 9, 1.5), Y, 1.8) +
        ink('M97 31v7M103 31v7', 1.6) +
        ln(6, 30, 20, 30, 2.2) +
        ln(2, 42, 18, 42, 2.2) +
        ln(8, 54, 24, 54, 2.2) +
        dash('M30 66H112')
      );
    },
    'semi-bad-news': () =>
      fill(poly([44, 6], [84, 10], [80, 46], [40, 42]), WHITE, 2.4) +
      fill(heart(62, 25, 11), RED, 2) +
      ink('M62 19l-4 5l7 4l-4 8', 2.4) +
      foe(62, 58) +
      fill('M44 52q-5 7 0 9q5 -2 0 -9z', '#7fd8ff', 1.8) +
      fill('M80 52q-5 7 0 9q5 -2 0 -9z', '#7fd8ff', 1.8) +
      fill('M34 42q-4 6 0 8q4 -2 0 -8z', '#7fd8ff', 1.6) +
      fill('M91 42q-4 6 0 8q4 -2 0 -8z', '#7fd8ff', 1.6),
    'semi-say-cheese': () =>
      fill(poly([26, 36], [124, -8], [124, 80]), '#fff6cf', 1.4) +
      fill(star(28, 36, 17, 7, 10), Y, 2.2) +
      me(14, 36) +
      [18, 54].map((y) => foe(92, y) + fill(star(92, y - 2, 9, 3.4, 6), WHITE, 1.6)).join('') +
      fill(poly([44, 48], [62, 44], [66, 62], [48, 66]), WHITE, 2) +
      fill(poly([48, 50], [61, 47], [63, 56], [50, 59]), '#5d6b76', 1.4),
    'whack-a-mole': () =>
      dash('M78 58V34') +
      fill('M58 64q2 -13 20 -13t20 13z', '#8a6a48', 2.2) +
      lying(78, 22, -20) +
      bold('M18 62L42 26', '#a86c3e', 4.6) +
      fill(poly([30, 14], [44, 6], [58, 32], [44, 40]), RED, 2.4) +
      fill(poly([28, 15], [46, 5], [49, 11], [31, 21]), Y, 1.8) +
      fill(poly([41, 34], [57, 26], [60, 32], [44, 42]), Y, 1.8) +
      ln(98, 12, 106, 6, 2.2) +
      ln(102, 24, 112, 24, 2.2),
    'bird-dog': () =>
      plate(86, 16, 16, 12) +
      dash('M58 60Q100 62 92 30') +
      fill(poly([85, 33], [93, 24], [98, 35]), Y, 2) +
      bold('M22 44q-9 -4 -10 -14', FUR, 4) +
      fill('M24 40h22q5 -2 7 -8l3 -6l5 5q7 0 10 5l4 2q0 6 -7 6l-9 1q-2 8 -8 9l3 11h-5l-6 -10h-11l-8 11h-5l4 -14q-2 -6 1 -12z', FUR, 2.4) +
      fill(poly([55, 27], [50, 40], [57, 39]), '#4a2d14', 1.6) +
      fill(disc(63, 32, 1.6), INK, 0.6),
    'disco-ball': () =>
      bold('M60 -2v12', '#aeb9c4', 1.6) +
      ball(60, 24, 15) +
      ln(80, 20, 92, 14, 2.2) +
      ln(40, 20, 28, 14, 2.2) +
      dancer(24, 58) +
      dancer(96, 58, -1) +
      note(48, 62, 1) +
      note(74, 60, 0.8),
    spotlights: () =>
      fill(poly([52, 2], [68, 2], [88, 66], [32, 66]), '#fff1a8', 1.6) +
      fill(poly([50, 0], [70, 0], [66, 9], [54, 9]), RED, 2) +
      dancer(60, 56) +
      words('+33%', 100, 30, 17, Y) +
      note(18, 40, 1),
    'slow-dance': () =>
      fill(star(76, 48, 17, 9, 9), '#ffe38a', 1.8) +
      ln(6, 56, 36, 50, 3) +
      bold('M50 56l-3 11M54 56l3 11M66 56l-3 11M70 56l3 11', '#163f8c', 3.6) +
      bold('M52 54v-9', BLUE, 9) +
      bold('M68 54v-9', BLUE, 9) +
      bold('M50 46q8 6 19 1M70 50q-8 5 -18 1', BLUE, 2.8) +
      fill(disc(54.5, 34, 6), '#163f8c', 2) +
      fill(disc(65.5, 34, 6), '#163f8c', 2) +
      fill(heart(60, 13, 9), RED, 2.2) +
      note(94, 26, 1) +
      note(26, 28, 0.9),
    conga: () =>
      [0, 1, 2, 3].map((i) => (i < 3 ? bold(`M${30 + i * 21} ${40 - (i % 2) * 5}l12 ${i % 2 ? 4 : -4}`, BLUE, 3.4) : '')).join('') +
      [0, 1, 2, 3]
        .map((i) => bold(`M${22 + i * 21} ${46 - (i % 2) * 5}l${i % 2 ? 9 : -8} 12`, '#163f8c', 3.6) + foe(24 + i * 21, 40 - (i % 2) * 5))
        .join('') +
      dash('M96 34Q106 30 106 18') +
      fill(poly([100, 20], [106, 9], [112, 20]), Y, 2) +
      note(16, 20, 0.9) +
      note(58, 18, 0.9),
    'ar-haircut': () =>
      fill(disc(66, 42, 19), SKIN, 2.6) +
      fill(oval(46, 45, 4, 6), SKIN, 2) +
      fill(oval(86, 45, 4, 6), SKIN, 2) +
      ink('M58 45h5M70 45h5M60 53q6 -4 12 0', 2.4) +
      fill(star(74, 30, 9, 2.8, 4), Y, 1.6) +
      lid(92, 13, 11, BLUE, 28) +
      slug(24, 24, 8) +
      slug(10, 24, 8) +
      slug(38, 25, 8) +
      bold('M42 15q5 -5 9 0M51 7q5 -4 8 1M58 17q4 -5 9 -2', '#a8662f', 1.8),
    'ar-toaster': () =>
      toastP(40, 17, 0.95, -14) +
      toastP(76, 12, 0.95, 12) +
      fill(box(26, 36, 64, 32, 9), '#dfe6ec', 2.6) +
      fill(box(36, 41, 44, 5, 2), HOLE, 1) +
      fill(box(88, 48, 9, 7, 2), RED, 2) +
      ln(40, 32, 38, 30, 1.6) +
      words('DING!', 103, 30, 15, Y, 8),
    'ar-cover-me': () =>
      me(18, 48) +
      fill(poly([12, 58], [20, 58], [17, 69], [10, 67]), '#3b3f45', 1.8) +
      fill(box(4, 6, 48, 22, 6) + 'M20 27l-2 10l10 -10z', WHITE, 2.2) +
      words('COVER!', 28, 22, 13, Y) +
      fill(disc(52, 50, 7.5), Y) +
      fill(disc(51, 49, 3.6), WHITE, 1.4) +
      fill(box(58, 48, 12, 3.4, 1), '#5d6b76', 1.6) +
      ln(74, 49, 82, 48, 2.6) +
      ln(87, 47, 93, 46, 2.6) +
      foe(108, 44, 1),
    'shadow-lives-on': () =>
      fill('M44 58q-4 -46 19 -48q23 0 21 48q-6 6 -10 0q-6 6 -10 0q-6 6 -10 0q-5 5 -10 0z', '#23262b', 2.4) +
      fill(oval(57, 28, 4.5, 6), WHITE, 1.4) +
      fill(oval(71, 28, 4.5, 6), WHITE, 1.4) +
      fill(disc(59, 29, 2), HOLE, 0.6) +
      fill(disc(73, 29, 2), HOLE, 0.6) +
      lying(24, 60, 180, '#7d8a4e').replace(/#163f8c/g, '#4d5632') +
      ln(87, 36, 97, 36, 3) +
      foe(108, 36, 1),
    'bald-is-beautiful': () =>
      bold('M22 -2v10', '#aeb9c4', 1.4) +
      ball(22, 17, 10) +
      ln(35, 22, 44, 27, 2.4) +
      fill(disc(66, 38, 17), SKIN, 2.6) +
      ink('M58 40q2 -3 5 0M69 40q2 -3 5 0M60 47q6 5 12 0', 2.4) +
      fill(star(72, 26, 11, 3, 4), Y, 1.8) +
      ln(86, 30, 96, 24, 2.4) +
      ln(88, 42, 100, 44, 2.4) +
      ln(48, 48, 38, 54, 2.4) +
      dancer(106, 60, -1) +
      note(28, 62, 1),
  });
  for (const id of ['shotgun-whoopee', 'hiccup', 'spotlights', 'ar-toaster', 'ar-cover-me', 'disco-ball', 'bald-is-beautiful', 'slow-dance', 'conga'])
    A.STILL.add(id);

  A.KIT.mix = { at, shape, oval, tube, heart, ink, bold, dash, puff, lid, lying, note, dancer, words, slug, WHITE, BLUE, SKIN };

  // ================================================================ on the range
  const View = V.View.prototype,
    TEAM = V.TEAM,
    GUNZ = 1.05,
    GOLD = '#ffcf3a',
    BRASS = '#d9a441',
    BRASS2 = '#ffe08a',
    ROSE = '#ff8fb4',
    FOAM = '#fffdf4',
    STEEL = '#8d949e',
    INKY = '#1b1512',
    LIGHTS = ['#ff5fa2', '#ffcf3a', '#5fd3ff', '#7be36a', '#c08bff', '#ff8a3a'],
    { sin, cos, min, max, hypot, atan2, abs, floor } = Math,
    sit = (u) => max(0, min(1, u));
  // a point next to somebody: f in front of him, q to his side, z up
  const beside = (o, a) => (f, q, z) => [o.x + cos(a) * f - sin(a) * q, o.y + sin(a) * f + cos(a) * q, z + (o.z || 0)];

  const body0 = View.body,
    soldier0 = View.soldier;
  View.body = function (o, W, f) {
    if (!f) return body0.call(this, o, W, f);
    const t = W.t;
    let B;
    if (o.lie > t && !o.dead) {
      // on his back: the same fall as a dead man, and then he gets up again
      const e = min(1, (t - o.lieT) / 0.16, (o.lie - t) / 0.28),
        p = Object.assign(Object.create(Object.getPrototypeOf(o)), o, { dead: t - 0.34 * max(0.01, e), fall: o.lieA || 0 });
      B = body0.call(this, p, W, p);
    } else if (o.dead && o.lie > o.dead) {
      const p = Object.assign(Object.create(Object.getPrototypeOf(o)), o, { dead: o.dead - 0.34, fall: o.lieA || 0 });
      B = body0.call(this, p, W, p);
    } else B = body0.call(this, o, W, f);
    if (B.length < 15) return B;
    const P = beside(o, o.dir),
      arms = (a, b, c, d) => {
        B[8] = ['coat', P(0, 0.2, 1.32), P(...a), 0.15];
        B[9] = ['coat', P(...a), P(...b), 0.13];
        B[10] = ['coat', P(0, -0.2, 1.32), P(...c), 0.15];
        B[11] = ['coat', P(...c), P(...d), 0.13];
      };
    if (!o.dead && !(o.lie > t)) {
      if (o.hug > t) arms([0.3, 0.26, 1.24], [0.6, 0.1, 1.2], [0.3, -0.26, 1.24], [0.6, -0.1, 1.2]);
      else if (o.kick > t) {
        // hands on the shoulders of the one in front, and one leg out: left, right, left, right
        arms([0.3, 0.2, 1.34], [0.62, 0.14, 1.42], [0.3, -0.2, 1.34], [0.62, -0.14, 1.42]);
        const k = floor(t * 3.4) % 2 ? 1 : -1,
          up = abs(sin(t * 3.4 * PI)),
          i = k > 0 ? 0 : 1,
          foot = P(0.1, k * (0.13 + 0.42 * up), 0.08 + 0.36 * up);
        B[i] = ['boot', foot, [foot[0] + cos(o.dir) * 0.12, foot[1] + sin(o.dir) * 0.12, foot[2]], 0.14];
        B[2 + i * 2] = ['dark', P(0, k * 0.1, 0.86), P(0.08, k * 0.24, 0.6), 0.17];
        B[3 + i * 2] = ['dark', P(0.08, k * 0.24, 0.6), foot, 0.14];
      } else if (o.ashamed > t) arms([0.1, 0.4, 1.5], [0.05, 0.14, 1.74], [0.1, -0.4, 1.5], [0.05, -0.14, 1.74]);
      else if (o.reads > t) {
        arms([0.22, 0.24, 1.14], [0.42, 0.16, 1.24], [0.22, -0.24, 1.14], [0.42, -0.16, 1.24]);
        B.length = 15;
      } else if (o.white > t) arms([0.24, 0.26, 1.4], [0.22, 0.06, 1.6], [0.24, -0.26, 1.4], [0.22, -0.06, 1.6]);
      else if (o.laugh > t) {
        // he holds his belly
        arms([0.24, 0.24, 1.08], [0.26, 0.02, 0.98], [0.24, -0.24, 1.08], [0.26, -0.02, 0.98]);
        for (const p of new Set(B.flatMap((q) => [q[1], q[2]]))) p[2] += max(0, p[2] - 0.8) * 0.16 * abs(sin(t * 17));
      }
      if (o.conga && o.kick > t) B.length = 15;
    }
    if (o.bald) {
      // no helmet, no hair, only two tufts above his ears
      B[13] = ['skin', o.dead || o.lie > t ? B[13][1] : P(0, 0, 1.6), o.dead || o.lie > t ? B[13][2] : P(0.01, 0, 1.66), 0.3];
      B[14] = o.dead || o.lie > t ? B[14] : ['belt', P(-0.13, -0.09, 1.56), P(-0.13, 0.09, 1.56), 0.12];
      if (o.dead || o.lie > t) B[14][0] = 'skin';
    }
    if (o.fly && t < o.fly.t + o.fly.s) {
      // over your head: one slow somersault
      const { from, to, s } = o.fly,
        k = (t - o.fly.t) / s,
        a = atan2(to[1] - from[1], to[0] - from[0]),
        c = cos(a),
        d = sin(a),
        x = from[0] + (to[0] - from[0]) * k,
        y = from[1] + (to[1] - from[1]) * k,
        z = 7.6 * k * (1 - k),
        r = 2 * PI * k;
      for (const p of new Set(B.flatMap((q) => [q[1], q[2]]))) {
        const l = (p[0] - o.x) * c + (p[1] - o.y) * d,
          m = -(p[0] - o.x) * d + (p[1] - o.y) * c,
          h = p[2] - 0.35,
          l2 = l * cos(r) + h * sin(r),
          h2 = -l * sin(r) + h * cos(r);
        p[0] = x + c * l2 - d * m;
        p[1] = y + d * l2 + c * m;
        p[2] = max(0.08, h2 + 0.35 + z);
      }
    }
    return B;
  };
  View.soldier = function (o, W, side, mine) {
    soldier0.call(this, o, W, side, mine);
    if (mine) mixMe.call(this, o, W);
    else mixFoe.call(this, o, W, side);
  };

  // a small picture in the air: a heart, a note of music, a tear
  const heartAt = (v, x, y, z, r, c = '#e0301e', w = 3) => {
    const p = v.see(x, y, z),
      k = r * p[2],
      q = [];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * 2 * PI;
      q.push([p[0] + k * 0.0625 * 16 * sin(a) ** 3, p[1] - k * 0.0625 * (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a))]);
    }
    v.poly(q, c, INKY, w);
  };
  const noteAt = (v, x, y, z, r, c) => {
    const p = v.see(x, y, z),
      k = r * p[2];
    for (const [col, w] of [
      [INKY, 5],
      [c, 0],
    ]) {
      v.line([p[0], p[1]], [p[0], p[1] - k * 2.2], col, k * 0.26 + w * v.k);
      v.line([p[0], p[1] - k * 2.2], [p[0] + k * 1.1, p[1] - k * 1.7], col, k * 0.36 + w * v.k);
      v.line([p[0] - k * 0.5, p[1] + 0.1], [p[0] - k * 0.2, p[1]], col, k * 0.8 + w * v.k);
    }
  };
  const helmet = (v, x, y, z, a, col, light, r = 0.2) => {
    const c = v.see(x, y, z),
      k = r * c[2],
      q = v.x;
    q.save();
    q.translate(c[0], c[1]);
    q.rotate(a);
    q.lineWidth = 6 * v.k;
    q.strokeStyle = INKY;
    q.fillStyle = col;
    q.beginPath();
    q.ellipse(0, k * 0.24, k * 1.3, k * 0.42, 0, 0, 7);
    q.stroke();
    q.fill();
    q.beginPath();
    q.arc(0, k * 0.16, k, PI, 0);
    q.closePath();
    q.stroke();
    q.fill();
    q.fillStyle = light;
    q.beginPath();
    q.ellipse(-k * 0.34, -k * 0.34, k * 0.32, k * 0.18, -0.6, 0, 7);
    q.fill();
    q.restore();
  };
  const cloud = (v, x, y, z, r, c, a) =>
    v.fade(a, () => {
      const at = [
        [0, 0, 1],
        [-0.8, 0.1, 0.66],
        [0.8, 0.05, 0.7],
        [0.1, 0.5, 0.74],
      ];
      for (const [p, q, k] of at) v.dot(x + p * r, y + q * r, z, r * k, INKY, 2.6);
      for (const [p, q, k] of at) v.dot(x + p * r, y + q * r, z, r * k, c, 0);
    });

  // ---- what you see on yourself
  function mixMe(o, W) {
    const g = W.g,
      q = W.trick,
      t = W.t,
      P = beside(o, o.aim),
      away = sin(o.aim); // 1 = he looks away from the camera
    if (o.dead) return;
    if (g.fizz) {
      // the bottle, and it boils
      const u = sit((q.fizz || 0) / g.fizz[0]),
        shake = u > 0.4 ? sin(t * 60) * 0.03 * u : 0,
        a = P(0.5, shake, GUNZ),
        b = P(0.86, shake, GUNZ),
        c = P(1.06, shake, GUNZ);
      this.streak(a, b, GUNZ, BOTTLE[0], 13, BOTTLE[2]);
      this.streak(b, c, GUNZ, BOTTLE[0], 7);
      if (u >= 1) this.dot(...P(1.13, shake, GUNZ), 0.085, '#e3ac5e', 2.6);
      const n = floor(u * 8);
      for (let i = 0; i < n; i++) {
        const k = (t * 1.6 + i * 0.37) % 1;
        this.fade(1.2 - k, () =>
          this.dot(...P(1.08 + 0.2 * k, sin(i * 2.4) * 0.16 * (0.4 + k), GUNZ + 0.1 + k * 0.4), 0.05 + 0.035 * (i % 3), FOAM, 2, 2.4),
        );
      }
    }
    if (g.toast && q.row > 4) {
      // the longer you hold it, the hotter it gets
      const u = sit((q.row * g.eat) / g.mag);
      this.fade(0.35 + 0.6 * u, () =>
        this.streak(P(0.4, 0, GUNZ), P(0.4 + 0.5 * u, 0, GUNZ), GUNZ, u > 0.75 && this.blink(t, 9) ? '#fff3b8' : '#ff7d26', 5),
      );
    }
    if (g.swallow) {
      const n = (q.belly || 0) + (q.lids || 0) * 3,
        gulp = sit(1 - (t - (q.gulpT ?? -9)) / 0.18),
        open = q.open ? 1 + 0.07 * sin(t * 26) : W.gun.load > 0 ? 0.55 : 0.86,
        horn = () => {
          const seg = [
              [0.58, 0.055],
              [0.7, 0.075],
              [0.82, 0.11],
              [0.93, 0.16],
              [1.02, 0.22 * open],
              [1.09, 0.28 * open],
            ],
            lips = () => this.dot(...P(1.16, 0, GUNZ), 0.33 * open, '#e0301e', 3),
            brass = () => {
              for (const [f, r] of seg) this.dot(...P(f, 0, GUNZ), r + 0.03, INKY, 0);
              for (const [f, r] of seg) this.dot(...P(f, 0, GUNZ), r, BRASS, 0);
              for (const [f, r] of seg) this.dot(...P(f, 0.35 * r, GUNZ + 0.45 * r), r * 0.34, BRASS2, 0);
            };
          if (away > 0.2) {
            // you see the back of the bell, and the red rim around it
            lips();
            brass();
          } else {
            brass();
            lips();
            this.dot(...P(1.18, 0, GUNZ), 0.21 * open + 0.05 * gulp, HOLE, 0);
          }
        };
      // the belly swells with what is in it
      this.dot(...P(0.42, 0, GUNZ - 0.12), 0.15 + 0.017 * min(16, n) + 0.05 * gulp, '#e0301e', 3);
      this.dot(...P(0.4, -0.05, GUNZ), 0.05, '#ff9a86', 0);
      horn();
      if (n) {
        const c = this.see(...P(0.36, 0, GUNZ + 0.02));
        this.text(String((q.belly || 0) + (q.lids || 0)), c[0], c[1] + 9 * this.k, 26, '#fff', INKY, 'center', 'Bangers, Impact, sans-serif', 400);
      }
      if (q.open) {
        const [far, deg] = g.swallow,
          h = (deg * PI) / 180;
        const tri = [P(1.1, 0, 0.9)];
        for (let i = -4; i <= 4; i++) tri.push([o.x + cos(o.aim + (h * i) / 4) * far, o.y + sin(o.aim + (h * i) / 4) * far, 0.9]);
        this.fade(0.16, () =>
          this.poly(
            tri.map((p) => this.see(...p)),
            '#ffffff',
          ),
        );
        for (let i = 0; i < 15; i++) {
          const k = 1 - ((t * 1.9 + i * 0.381) % 1),
            a = o.aim + h * (((i * 7) % 15) / 7 - 1) * (0.35 + 0.65 * k) * 0.94,
            d = 1.3 + (far - 1.3) * k,
            l = 0.25 + 0.5 * k,
            s = (r) => [o.x + cos(a) * r, o.y + sin(a) * r];
          this.fade(min(1, (1 - k) * 3.4) * 0.95, () => this.path([s(d), s(d + l)], 0.95, '#ffffff', 3 + 4 * k));
        }
      }
    }
    if (g.cheese && W.gun.left < g.eat * 2 && !W.gun.back) {
      const c = this.see(...P(0.3, -0.12, GUNZ + 0.24));
      this.star(c[0], c[1], 15 * this.k, 8, '#fff', INKY, t * 4, 0.55, 2.6);
    }
    if (q.boogie > t) for (let i = 0; i < 2; i++) noteAt(this, o.x + (i ? 0.5 : -0.5), o.y + 0.1, 2 + 0.15 * sin(t * 9 + i * 2), 0.12, GOLD);
  }

  // ---- and on them
  function mixFoe(f, W, side) {
    const t = W.t,
      g = W.g,
      T = TEAM[side];
    if (f.fly && t < f.fly.t + f.fly.s) return;
    const P = beside(f, f.dir);
    if (f.toot > t && !f.dead) {
      const p = P(-0.27, 0, 0.78),
        k = f.v > 0.3 ? 0.03 * sin(t * 22) : 0;
      this.dot(...p, 0.15 + k, ROSE, 2.8);
      this.dot(p[0] - 0.05, p[1], p[2] + 0.06, 0.045, '#ffd9e5', 0);
    }
    if (f.dead) return;
    if (f.bald && !(f.lie > t)) {
      const p = this.see(f.x - 0.05, f.y, 1.78);
      this.dot(f.x - 0.05, f.y, 1.74, 0.045, '#fff', 0, 2);
      if (f.shine > t) {
        for (let i = 0; i < 6; i++) {
          const a = t * 2 + (i * PI) / 3,
            r = 0.36 * p[2];
          this.line([p[0] + cos(a) * r * 0.8, p[1] + sin(a) * r * 0.8], [p[0] + cos(a) * r * 1.8, p[1] + sin(a) * r * 1.8], LIGHTS[i], 5 * this.k);
        }
        this.star(p[0], p[1], 20 * this.k, 4, '#fff', INKY, t * 3, 0.28, 2.4);
      } else if (this.blink(t + f.id, 0.8)) this.star(p[0], p[1], 14 * this.k, 4, '#fff', INKY, 0.4, 0.28, 2);
    }
    if (f.reads > t) {
      const rock = 0.02 * sin(t * 5),
        c = [P(0.4, -0.22, 1.1 + rock), P(0.4, 0.22, 1.1 + rock), P(0.62, 0.22, 1.5 + rock), P(0.62, -0.22, 1.5 + rock)].map((p) => this.see(...p));
      this.poly(c, FOAM, INKY, 4.4);
      const m = [0, 1].map((i) => (c[0][i] + c[1][i] + c[2][i] + c[3][i]) / 4);
      this.star(m[0], m[1], 9 * this.k, 3, '#e0301e', INKY, PI / 6, 0.7, 2);
      // two big tears, one to each side
      for (const s of [-1, 1]) {
        const k = (t * 1.5 + (s > 0 ? 0.5 : 0)) % 1;
        this.fade(1.3 - k, () => this.dot(f.x + s * (0.2 + 0.5 * k), f.y, 1.66 + 0.7 * k - 1.7 * k * k, 0.075, '#8fdcff', 2.4));
      }
    }
    if (f.white > t) {
      const p = this.see(f.x, f.y, 1.66),
        k = sit((f.white - t) * 3);
      this.fade(k, () => this.star(p[0], p[1], 30 * this.k, 9, '#fff', INKY, t * 7, 0.6, 3));
      this.fade(k, () => this.star(p[0], p[1], 13 * this.k, 7, GOLD, null, -t * 7, 0.55));
    }
    if (f.laugh > t) {
      const s = floor(t * 5) % 2 ? 1 : -1,
        p = this.see(f.x + s * 0.55, f.y, 1.9 + 0.1 * sin(t * 20));
      this.text('HA!', p[0], p[1], 30, '#fff', INKY, 'center', 'Bangers, Impact, sans-serif', 400);
    }
    if (f.hug > t && f.partner && f.id < f.partner.id) {
      const x = (f.x + f.partner.x) / 2,
        y = (f.y + f.partner.y) / 2;
      heartAt(this, x, y, 2.25 + 0.08 * sin(t * 6), 0.24 + 0.03 * sin(t * 12), '#ff4f86', 4);
    }
    if (g.discoLight && f.boogie > t) {
      // his own light from above
      const a = this.see(f.x, f.y, 6.5),
        l = this.see(f.x - 0.72, f.y, 0),
        r = this.see(f.x + 0.72, f.y, 0);
      this.fade(0.36, () => this.poly([[a[0] - 14 * this.k, a[1]], [a[0] + 14 * this.k, a[1]], r, l], '#fff3a6'));
    }
    if (f.boogie > t && !(f.hug > t)) {
      const k = (t * 0.9 + f.id * 0.37) % 1;
      this.fade(1.4 - k * 1.4, () => noteAt(this, f.x + 0.45 * sin(k * 6 + f.id), f.y, 1.95 + k * 0.7, 0.11, LIGHTS[f.id % 6]));
    }
  }

  // ---- in his hands
  V.GUNS.push(({ P, back, z, len, ids, out }) => {
    if (ids.includes('disco-ball')) out.push(['steel', P(len - 0.16 - back, 0.02, z - 0.16), P(len - 0.15 - back, 0.02, z - 0.17), 0.2]);
    if (ids.includes('shotgun-over-the-shoulder')) out.push(['boot', P(0.52 - back, 0, z), P(0.56 - back, 0, z), 0.15]);
    if (ids.includes('clay-pigeon')) out.push(['red', P(0.52 - back, 0, z + 0.1), P(0.56 - back, 0, z + 0.1), 0.2]);
    if (ids.includes('ar-cover-me')) out.push(['red', P(0.56 - back, 0.1, z), P(0.62 - back, 0.1, z), 0.14]);
    if (ids.includes('ar-haircut'))
      for (let i = 0; i < 4; i++)
        out.push([i % 2 ? 'red' : 'skin', P(0.52 + i * 0.1 - back, 0, z + 0.01), P(0.58 + i * 0.1 - back, 0, z + 0.01), 0.1]);
    if (ids.includes('semi-good-boy')) out.push(['red', P(0.04 - back, 0, z + 0.02), P(0.07 - back, 0, z + 0.02), 0.14]);
  });

  // a dog that runs: his nose where he goes, four legs, ears that fly
  function dog(o, W) {
    const t = W.t,
      ph = (o.run || 0) * 3.1,
      hop = abs(sin(ph)) * 0.12,
      P = (f, q, z) => [o.x + cos(o.a) * f - sin(o.a) * q, o.y + sin(o.a) * f + cos(o.a) * q, z + hop],
      S = [],
      put = (a, b, w, c) => S.push([this.see(...a), this.see(...b), w, c]);
    const FUR1 = '#a8662f',
      FUR2 = '#6b3d18';
    for (const [f, q, s] of [
      [0.24, 0.1, 0],
      [0.24, -0.1, 0.5],
      [-0.26, 0.1, 2.9],
      [-0.26, -0.1, 3.4],
    ]) {
      const k = sin(ph + s) * 0.26;
      put(P(f, q, 0.3), P(f + k, q, 0.04 - hop + max(0, cos(ph + s)) * 0.12), 0.09, FUR2);
    }
    put(P(-0.34, 0, 0.44), P(-0.56, 0.16 * sin(t * 26), 0.66), 0.075, FUR1);
    put(P(-0.26, 0, 0.42), P(0.24, 0, 0.44), 0.27, FUR1);
    put(P(0.26, 0, 0.5), P(0.34, 0, 0.56), 0.22, '#e0301e');
    put(P(0.42, 0, 0.62), P(0.46, 0, 0.62), 0.25, FUR1);
    put(P(0.56, 0, 0.56), P(0.64, 0, 0.55), 0.13, FUR1);
    put(P(0.36, 0.13, 0.7), P(0.22, 0.24, 0.68 + hop), 0.09, FUR2);
    put(P(0.36, -0.13, 0.7), P(0.22, -0.24, 0.68 + hop), 0.09, FUR2);
    put(P(0.68, 0, 0.58), P(0.69, 0, 0.58), 0.06, INKY);
    for (const [a, b, w] of S) this.line(a, [b[0] + 0.01, b[1]], INKY, w * a[2] + 7 * this.k);
    for (const [a, b, w, c] of S) this.line(a, [b[0] + 0.01, b[1]], c, w * a[2]);
    if (o.has === 'clip') this.streak(P(0.7, -0.17, 0), P(0.7, 0.17, 0), 0.52 + hop, GOLD, 9);
    if (o.has === 'clay') disk.call(this, ...P(0.84, 0, 0.55), 0.26, ph, W);
  }
  // the disc itself, tilted and spinning
  function disk(x, y, z, r, turn, W) {
    const c = this.see(x, y, z),
      q = this.x,
      k = max(r * c[2], 7 * this.k);
    q.save();
    q.translate(c[0], c[1]);
    q.rotate(0.22 * sin(W.t * 5) - 0.1);
    for (const [dy, a, b, f, w] of [
      [k * 0.2, k, k * 0.62, ORANGE[1], 6],
      [0, k, k * 0.6, CLAY, 0],
      [-k * 0.05, k * 0.62, k * 0.36, '#ffd2ad', 2.4],
    ]) {
      q.beginPath();
      q.ellipse(0, dy, a, b, 0, 0, 7);
      if (w) {
        q.lineWidth = w * this.k;
        q.strokeStyle = INKY;
        q.stroke();
      }
      q.fillStyle = f;
      q.fill();
    }
    q.lineWidth = 2 * this.k;
    q.strokeStyle = INKY;
    for (let i = 0; i < 6; i++) {
      const a = turn + (i * PI) / 3;
      q.beginPath();
      q.moveTo(cos(a) * k * 0.72, sin(a) * k * 0.43);
      q.lineTo(cos(a) * k * 0.95, sin(a) * k * 0.57);
      q.stroke();
    }
    q.restore();
  }
  // the mirror ball
  function mirror(x, y, z, r, W, still) {
    const c = this.see(x, y, z),
      q = this.x,
      k = r * c[2],
      t = still ? 0 : W.t;
    q.save();
    q.beginPath();
    q.arc(c[0], c[1], k, 0, 7);
    q.lineWidth = 8 * this.k;
    q.strokeStyle = INKY;
    q.stroke();
    q.fillStyle = '#dfe6ec';
    q.fill();
    q.clip();
    const rows = 6,
      cols = 12;
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        const v = (i / rows - 0.5) * PI,
          v2 = ((i + 1) / rows - 0.5) * PI,
          u = (((j / cols) * 2 * PI + t * 1.5) % (2 * PI)) - PI,
          u2 = u + (2 * PI) / cols;
        if (u < -PI / 2 - 0.3 || u2 > PI / 2 + 0.3) continue;
        const at = (a, b) => [c[0] + k * sin(max(-PI / 2, min(PI / 2, a))) * cos(b), c[1] + k * sin(b)],
          h = (i * 5 + j * 3) % 7;
        this.poly([at(u, v), at(u2, v), at(u2, v2), at(u, v2)], h < 3 ? LIGHTS[(i + j) % 6] : h < 5 ? '#ffffff' : '#aeb9c4', INKY, 1.5);
      }
    q.restore();
    const s = (W.t * 2.2) % 1;
    this.star(c[0] - k * 0.45, c[1] - k * 0.5, k * (0.5 + 0.35 * sin(s * PI)), 4, '#fff', INKY, 0.4, 0.2, 2.4);
  }

  V.MORE.push({
    low(W, o, T) {
      const t = W.t,
        age = t - o.t;
      switch (o.kind) {
        case 'lid':
          this.fade(min(1, (8 - age) * 2), () => {
            const E = TEAM[W.foeSide || 'allies'];
            if (o.v > 1)
              for (let i = 1; i < 4; i++)
                this.fade(0.5 - i * 0.12, () =>
                  this.dot(
                    o.x + cos(atan2(o.y - W.me.y, o.x - W.me.x)) * i * 0.26,
                    o.y + sin(atan2(o.y - W.me.y, o.x - W.me.x)) * i * 0.26,
                    0.04,
                    0.1,
                    FOAM,
                    0,
                  ),
                );
            helmet(this, o.x, o.y, 0.12, sin(o.a) * 0.5, E.coat, E.light, 0.2);
            if (o.v < 0.5) this.lie(o.x, o.y, 0.42, 'rgba(255,255,255,.7)', 2.6, [5, 7]);
          });
          break;
        case 'snapshot':
          // a photo on the street of the face he pulled, on the spot where he stood
          this.fade(min(1, age * 5, (o.stay - age) * 3), () => {
            const E = TEAM[W.foeSide || 'allies'],
              q = (u, v, w, h, c, n) => this.slab(o.x + cos(o.a) * u - sin(o.a) * v, o.y + sin(o.a) * u + cos(o.a) * v, o.a, w, h, 0.03, c, n);
            q(0, 0, 1.05, 1.5, '#fff');
            q(0, 0.14, 0.82, 0.98, '#bfe6ff', 1.6);
            const c = [o.x - sin(o.a) * 0.03, o.y + cos(o.a) * 0.03];
            this.dot(c[0], c[1], 0.04, 0.27, SKIN, 2);
            this.dot(c[0] - sin(o.a) * 0.3, c[1] + cos(o.a) * 0.3, 0.05, 0.25, E.coat, 2);
            this.dot(c[0] + sin(o.a) * 0.08, c[1] - cos(o.a) * 0.08, 0.05, 0.07, INKY, 0);
          });
          break;
        case 'overhead':
          // his shadow on the way down
          if (t < o.at) this.fade(0.45, () => this.dot(o.x, o.y, 0, 0.2 + 0.25 * sit(1 - (o.at - t) * 2), INKY, 0));
          break;
        case 'jumper':
          this.fade(0.3, () => this.dot(o.x, o.y, 0, 0.12, INKY, 0));
          break;
        case 'clay': {
          this.fade(0.85, () => this.lie(o.x, o.y, o.r, '#ff7d26', 4, [12, 9]));
          this.fade(0.35, () => this.dot(o.x, o.y, 0, 0.26, INKY, 0));
          break;
        }
        case 'dud':
          this.fade(min(1, (1.6 - age) * 2.5), () => {
            for (const [a, b, r] of [
              [-0.14, 0, 0.16],
              [0.16, 0.05, 0.14],
              [0.02, -0.17, 0.1],
            ]) {
              const c = this.see(o.x + a * min(1.4, 1 + age * 4), o.y + b, 0.05);
              this.star(c[0], c[1], r * c[2], 3, CLAY, INKY, a * 9, 0.6, 3);
            }
          });
          break;
        case 'mirrorball': {
          if (o.to) break;
          const on = sit((t - o.on) * 5) * (o.fall ? 0.3 : 1),
            r = o.r;
          // the dance floor: a dark ring, and spots of light that turn over the street
          this.fade(0.2 * on, () => {
            const p = [];
            for (let i = 0; i < 40; i++) p.push(this.see(o.x + cos(i * 0.157) * r, o.y + sin(i * 0.157) * r, 0));
            this.poly(p, '#3a1c5e');
          });
          for (let i = 0; i < 26; i++) {
            const ring = i % 3,
              a = t * (ring === 1 ? -0.8 : 0.65) + i * 2.399,
              d = r * (0.24 + 0.33 * ring) * (0.94 + 0.06 * sin(t * 2 + i)),
              c = this.see(o.x + cos(a) * d, o.y + sin(a) * d, 0.01),
              s = (0.17 + 0.07 * ring) * c[2];
            this.fade(0.8 * on, () => {
              this.x.fillStyle = LIGHTS[i % 6];
              this.x.beginPath();
              this.x.ellipse(c[0], c[1], s, s * 0.66, a, 0, 7);
              this.x.fill();
            });
          }
          const cheer = sit(1 - (t - (o.cheer ?? -9)) * 3);
          this.fade(on, () => {
            const p = [];
            for (let i = 0; i <= 40; i++) p.push([o.x + cos(i * 0.157) * r, o.y + sin(i * 0.157) * r]);
            for (let i = 0; i < 40; i += 2) this.path(p.slice(i, i + 2), 0, LIGHTS[(i / 2 + floor(t * 4)) % 6], 7 + 6 * cheer);
          });
          this.fade(0.3, () => this.dot(o.x, o.y, 0, 0.3, INKY, 0));
          if (W.g.discoLight)
            for (const f of W.foes)
              if (f.boogie > t && !f.dead) {
                const c = this.see(f.x, f.y, 0.01);
                this.x.fillStyle = '#fff3a6';
                this.x.beginPath();
                this.x.ellipse(c[0], c[1], 0.78 * c[2], 0.6 * c[2], 0, 0, 7);
                this.x.fill();
              }
          break;
        }
      }
      void T;
    },
    stand(W, o, T, all) {
      if (o.kind === 'dog' && W.t >= o.at) all.push([o.y, () => dog.call(this, o, W)]);
      if (o.kind === 'haunt' && W.t >= o.at - 0.5)
        all.push([
          o.y,
          () => {
            // your shadow stands up, black, with two white eyes
            const t = W.t,
              up = sit((t - o.t) / 0.4),
              left = W.g.haunt ? W.g.haunt[0] - (t - o.t) : 0,
              p = { ...W.me, x: o.x, y: o.y, aim: o.a, vx: 0, vy: 0, z: 0, dead: 0, hit: undefined, walk: 0 },
              B = View.body
                .call(this, p, W, null)
                .map((q) => [q[0], this.see(q[1][0], q[1][1], q[1][2] * up), this.see(q[2][0], q[2][1], q[2][2] * up), q[3]]);
            this.fade(left < 1 ? (this.blink(t, 8) ? 0.35 : 0.8) : 1, () => {
              for (const [, a, b, w] of B) this.line(a, [b[0] + 0.01, b[1]], '#efe6ff', w * a[2] + 8 * this.k);
              for (const [, a, b, w] of B) this.line(a, [b[0] + 0.01, b[1]], '#17141c', w * a[2] + 1.5 * this.k);
              for (const s of [-0.08, 0.08])
                this.dot(o.x + cos(o.a) * 0.14 - sin(o.a) * s, o.y + sin(o.a) * 0.14 + cos(o.a) * s, 1.62 * up, 0.045, '#fff', 0, 2.6);
            });
          },
        ]);
    },
    high(W, o, T) {
      const t = W.t,
        age = t - o.t;
      switch (o.kind) {
        case 'gulped':
          if (o.lid) helmet(this, o.x, o.y, 1, t * 20, TEAM[W.foeSide || 'allies'].coat, TEAM[W.foeSide || 'allies'].light, 0.18);
          else this.streak([o.x - cos(o.a) * 0.45, o.y - sin(o.a) * 0.45], [o.x, o.y], 1, GOLD, 7, '#fff');
          break;
        case 'lidshot': {
          const E = TEAM[W.foeSide || 'allies'],
            tail = [o.x - cos(o.a) * 1.1, o.y - sin(o.a) * 1.1];
          this.fade(0.7, () => this.streak(tail, [o.x, o.y], 1, FOAM, 6));
          helmet(this, o.x, o.y, 1, t * 26, E.coat, E.light, 0.23);
          break;
        }
        case 'letter': {
          const s = sin(o.a),
            c = cos(o.a),
            flap = sin(t * 40) * 0.12;
          for (const q of [-1, 1]) {
            const w = [
              [o.x - s * q * 0.14, o.y + c * q * 0.14],
              [o.x - s * q * 0.46 - c * 0.12, o.y + c * q * 0.46 - s * 0.12],
              [o.x - s * q * 0.16 - c * 0.24, o.y + c * q * 0.16 - s * 0.24],
            ].map((p, i) => this.see(p[0], p[1], 1.1 + (i === 1 ? 0.14 + flap : 0)));
            this.poly(w, '#fff', INKY, 3.4);
          }
          this.slab(o.x, o.y, o.a + PI / 2, 0.52, 0.36, 1.1, FOAM);
          this.dot(o.x, o.y, 1.12, 0.06, '#e0301e', 1.6, 3);
          break;
        }
        case 'cork':
          for (let i = 1; i < 6; i++)
            this.fade(0.9 - i * 0.15, () =>
              this.dot(o.x - cos(o.a) * i * 0.28, o.y - sin(o.a) * i * 0.28, 1 + sin(i * 3 + t * 20) * 0.05, 0.12 - i * 0.012, FOAM, 1.6),
            );
          this.streak([o.x - cos(o.a) * 0.13, o.y - sin(o.a) * 0.13], [o.x + cos(o.a) * 0.08, o.y + sin(o.a) * 0.08], 1, '#e3ac5e', 13);
          break;
        case 'overhead': {
          // a white swoosh along his way
          const y = o.f.fly;
          if (!y || t > o.at) break;
          const k = (t - y.t) / y.s,
            p = [];
          for (let i = 0; i <= 10; i++) {
            const u = max(0, k - 0.45) + (min(k, 0.45) * i) / 10;
            p.push(this.see(y.from[0] + (y.to[0] - y.from[0]) * u, y.from[1] + (y.to[1] - y.from[1]) * u, 0.7 + 7.6 * u * (1 - u)));
          }
          this.fade(0.6, () => {
            for (let i = 0; i < 10; i++) this.line(p[i], p[i + 1], '#fff', (2 + i * 1.7) * this.k);
          });
          if (o.line) {
            // the fishing line, in a long curve from the gun to his belt
            const a = this.see(W.me.x + cos(W.me.aim) * 0.9, W.me.y + sin(W.me.aim) * 0.9, 1.1),
              b = p[10],
              q = this.x;
            for (const [c, w] of [
              [INKY, 7],
              ['#ffe08a', 3],
            ]) {
              q.strokeStyle = c;
              q.lineWidth = w * this.k;
              q.beginPath();
              q.moveTo(a[0], a[1]);
              q.quadraticCurveTo((a[0] + b[0]) / 2, min(a[1], b[1]) - 60 * this.k, b[0], b[1]);
              q.stroke();
            }
          }
          break;
        }
        case 'jumper': {
          const lit = o.at - age < 0.16,
            a = t * 14 + o.no;
          this.streak(
            [o.x - cos(a) * 0.1, o.y - sin(a) * 0.1],
            [o.x + cos(a) * 0.1, o.y + sin(a) * 0.1],
            0.12 + (o.z || 0),
            lit ? '#fff' : '#e0301e',
            11,
          );
          const c = this.see(o.x + cos(a) * 0.2, o.y + sin(a) * 0.2, 0.16 + (o.z || 0));
          this.star(c[0], c[1], (this.blink(t, 12) ? 15 : 10) * this.k, 6, GOLD, INKY, t * 9, 0.45, 2.2);
          break;
        }
        case 'clay': {
          const b = this.see(o.x, o.y, o.z);
          disk.call(this, o.x, o.y, o.z, 0.36, t * 16, W);
          // speed lines, so that you see where it goes
          const m = hypot(o.x1 - o.x0, o.y1 - o.y0) || 1,
            c = (o.x1 - o.x0) / m,
            s = (o.y1 - o.y0) / m;
          for (const q of [-0.22, 0, 0.22])
            this.fade(0.9, () =>
              this.path(
                [
                  [o.x - c * 0.6 - s * q, o.y - s * 0.6 + c * q],
                  [o.x - c * 1.15 - s * q, o.y - s * 1.15 + c * q],
                ],
                o.z,
                '#fff',
                5,
              ),
            );
          // a thin ring that closes: when it is gone, so is your chance
          const u = 1 - age / o.life;
          this.x.strokeStyle = '#fff';
          this.x.lineWidth = 3 * this.k;
          this.x.beginPath();
          this.x.arc(b[0], b[1], (22 + 34 * u) * this.k, 0, 7);
          this.x.stroke();
          break;
        }
        case 'claybit': {
          const u = sit(o.u || 0),
            x = o.x + (o.to[0] - o.x) * u,
            y = o.y + (o.to[1] - o.y) * u,
            z = o.z * (1 - u) + 1.7 * (o.f ? u : 0) + 5.5 * u * (1 - u),
            c = this.see(x, y, z);
          this.star(c[0], c[1], 15 * this.k, 3, CLAY, INKY, t * 11 + o.no, 0.62, 3);
          break;
        }
        case 'mirrorball': {
          const drop = o.fall ? sit((t - o.fall) / 0.22) : 0,
            z = o.to ? 1.4 : 2.7 * (1 - drop * drop) + 0.3,
            a = this.see(o.x, o.y, z),
            b = this.see(o.x, o.y, z + 3.4);
          if (!o.to && !o.fall) {
            this.fade(0.9, () => {
              this.line(a, b, INKY, 7 * this.k);
              this.line(a, b, '#cfd6dc', 3 * this.k);
            });
            // beams that turn
            for (let i = 0; i < 6; i++) {
              const w = t * 0.9 + (i * PI) / 3,
                e = this.see(o.x + cos(w) * o.r * 0.95, o.y + sin(w) * o.r * 0.95, 0),
                e2 = this.see(o.x + cos(w + 0.16) * o.r * 0.95, o.y + sin(w + 0.16) * o.r * 0.95, 0);
              this.fade(0.26, () => this.poly([a, e, e2], LIGHTS[i]));
            }
          }
          mirror.call(this, o.x, o.y, z, o.to ? 0.24 : 0.42, W, o.fall);
          break;
        }
      }
      void T;
    },
    fx(W, e, T) {
      const t = W.t,
        age = t - e.t,
        k = age;
      switch (e.kind) {
        case 'burp': {
          if (age > 0.55) break;
          const n = 5 + min(9, e.n),
            u = age / 0.55,
            e2 = 1 - (1 - u) ** 2.4;
          for (let i = 0; i < n; i++) {
            const a = e.a + (((i * 5) % n) / (n - 1) - 0.5) * 1.15,
              d = 1.1 + (e.r - 0.8) * e2 * (0.55 + (0.45 * ((i * 3) % 4)) / 3);
            cloud(
              this,
              e.x + cos(a) * d,
              e.y + sin(a) * d,
              0.9 + 0.3 * u,
              (0.16 + 0.2 * e2) * (0.8 + 0.1 * (i % 3)),
              i % 3 ? '#fff6dc' : '#f3dfae',
              (1 - u) * 1.7,
            );
          }
          for (let i = 0; i < 3; i++) {
            const r = 1.2 + (e.r - 1.1) * sit(e2 * 1.25 - i * 0.2),
              p = [];
            for (let j = -6; j <= 6; j++) p.push([e.x + cos(e.a + j * 0.1) * r, e.y + sin(e.a + j * 0.1) * r]);
            this.fade((1 - u) * 0.9, () => this.path(p, 0.9, '#fff', 5 - i, 3));
          }
          break;
        }
        case 'lidhop': {
          // a helmet that hops away
          if (age > 0.7) break;
          const E = TEAM[W.foeSide || 'allies'],
            u = age / 0.7,
            d = 1.5 * u;
          this.fade((1 - u) * 3, () =>
            helmet(this, e.x + cos(e.a) * d, e.y + sin(e.a) * d, (e.high ? 1.7 : 1) + 5 * u - 6.4 * u * u, age * 15, E.coat, E.light, 0.22),
          );
          break;
        }
        case 'splat': {
          if (age > 0.45) break;
          const u = age / 0.45,
            c = this.see(e.x, e.y, 0.05);
          this.fade(1.5 - u * 1.5, () => {
            this.star(c[0], c[1], (40 + 55 * u) * this.k, 11, '#fff', INKY, 0.3, 0.62, 5);
            for (let i = 0; i < 8; i++) {
              const a = (i * PI) / 4 + 0.2;
              cloud(this, e.x + cos(a) * (0.5 + u * 0.9), e.y + sin(a) * (0.5 + u * 0.9), 0.1, 0.13, '#d9c39a', 1 - u);
            }
          });
          break;
        }
        case 'foam': {
          if (age > 0.6) break;
          const u = age / 0.6;
          for (let i = 0; i < 22; i++) {
            const a = e.a + (((i * 9) % 22) / 21 - 0.5) * 1.5,
              d = 0.9 + e.r * (1 - (1 - u) ** 2) * (0.35 + 0.65 * (((i * 5) % 11) / 10));
            this.fade((1 - u) * 1.8, () =>
              this.dot(e.x + cos(a) * d, e.y + sin(a) * d, 1 + u * 0.7 - u * u * 1.4 + (i % 3) * 0.12, 0.09 + 0.05 * (i % 4), FOAM, 2.2),
            );
          }
          break;
        }
        case 'toot': {
          const l = e.big ? 0.9 : 0.55;
          if (age > l) break;
          const u = age / l;
          for (let i = 0; i < (e.big ? 6 : 3); i++)
            cloud(
              this,
              e.x + (e.big ? cos(i * 1.05) * (0.2 + u) : (i - 1) * 0.24),
              e.y - 0.1 + (e.big ? sin(i * 1.05) * (0.2 + u) : 0.08 * i),
              0.2 + 0.4 * u,
              (e.big ? 0.2 : 0.09) + 0.1 * u,
              i % 2 ? '#ffd0e0' : ROSE,
              (1 - u) * 1.5,
            );
          break;
        }
        case 'clayline':
          if (age < 0.16) {
            const a = this.see(e.a[0], e.a[1], 1.1),
              b = this.see(e.b[0], e.b[1], e.z);
            for (const [c, w] of [
              [INKY, 14],
              [T.shot, 9],
              [T.glow, 3.4],
            ])
              this.line(a, b, c, w * (1 - age * 4) * this.k);
          }
          break;
        case 'claypop': {
          if (age > 0.5) break;
          const u = age / 0.5,
            c = this.see(e.x, e.y, e.z);
          if (u < 0.55) {
            this.star(c[0], c[1], (70 + 120 * u) * this.k, 13, CLAY, INKY, 0.2, 0.62, 7);
            this.star(c[0], c[1], (44 + 80 * u) * this.k, 11, GOLD, null, 0.5, 0.6);
            this.star(c[0], c[1], 34 * this.k, 9, '#fff', null, 0.9, 0.6);
          }
          for (let i = 0; i < 12; i++) {
            const a = i * 0.524 + 0.2,
              d = 0.4 + 2.6 * (1 - (1 - u) ** 2) * (0.6 + 0.4 * ((i * 5) % 3) * 0.5),
              p = this.see(e.x + cos(a) * d, e.y + sin(a) * d, e.z + 1.2 * u - 2.6 * u * u);
            this.fade((1 - u) * 3, () =>
              this.star(p[0], p[1], (12 + (i % 3) * 4) * this.k, 3, i % 2 ? CLAY : '#ffb98a', INKY, a + age * 16, 0.62, 2.6),
            );
          }
          break;
        }
        case 'crumbs':
          if (age < 0.3)
            for (let i = 0; i < 5; i++) {
              const a = i * 1.26;
              this.fade(1 - age / 0.3, () => this.dot(e.x + cos(a) * age * 2, e.y + sin(a) * age * 2, 1.5 - age * 2, 0.05, CLAY, 1.6, 2.4));
            }
          break;
        case 'goodboy':
          if (age < 0.9)
            for (let i = 0; i < 3; i++)
              this.fade((0.9 - age) * 3, () => heartAt(this, e.x + (i - 1) * 0.34, e.y, 0.9 + age * (1 + i * 0.3), 0.15, '#ff4f86', 3));
          break;
        case 'flashbulb': {
          if (age < 0.3) {
            const u = age / 0.3,
              p = [this.see(e.x + cos(e.a) * 0.5, e.y + sin(e.a) * 0.5, 1.1)];
            for (let i = -6; i <= 6; i++) p.push(this.see(e.x + cos(e.a + i * 0.145) * e.r, e.y + sin(e.a + i * 0.145) * e.r, 0.8));
            this.fade((1 - u) * 0.7, () => this.poly(p, '#ffffff'));
            this.fade((1 - u) * 2, () => this.star(p[0][0], p[0][1], (60 + 30 * u) * this.k, 12, '#fff', INKY, 0.2, 0.5, 5));
          }
          if (age < 1.5) {
            // and the photo comes out
            const u = age / 1.5,
              x = e.x - 0.5 - u * 0.5 + 0.14 * sin(age * 9),
              y = e.y - 0.4 - u * 0.4,
              z = 1.3 * (1 - u) + 0.03;
            this.fade((1.5 - age) * 3, () => {
              this.slab(x, y, 0.3 * sin(age * 7), 0.36, 0.4, z, '#fff');
              this.slab(x, y + 0.04, 0.3 * sin(age * 7), 0.27, 0.24, z + 0.01, age > 0.6 ? TEAM[W.foeSide || 'allies'].coat : '#4b5058', 1);
            });
          }
          break;
        }
        case 'hair': {
          if (age > 0.4) break;
          const u = age / 0.4;
          for (let i = 0; i < 3; i++) {
            const a = e.a + (i - 1) * 0.8 + e.n,
              c = this.see(e.x + cos(a) * u * 0.7, e.y + sin(a) * u * 0.7, 1.75 + u * 0.7 - u * u);
            this.fade((1 - u) * 2, () => {
              const p = [c[0] - 9 * this.k, c[1] + 4 * this.k],
                q = [c[0] + 9 * this.k, c[1] - 5 * this.k];
              this.line(p, q, INKY, 9 * this.k);
              this.line(p, q, i % 2 ? '#8a5a2e' : '#c98a4b', 4.5 * this.k);
            });
          }
          break;
        }
        case 'mirrors': {
          if (age > 0.7) break;
          const u = age / 0.7;
          for (let i = 0; i < 18; i++) {
            const a = i * 0.349 + 0.1,
              d = 0.2 + 2.1 * (1 - (1 - u) ** 2) * (0.45 + 0.55 * (((i * 7) % 10) / 9)),
              z = 0.25 + 2.2 * u * (1 - u) * (1 + (i % 3) * 0.4);
            this.fade((1 - u) * 2.4, () =>
              this.slab(e.x + cos(a) * d, e.y + sin(a) * d, a + age * 9, 0.17, 0.15, z, i % 3 ? LIGHTS[i % 6] : '#fff', 1.8),
            );
          }
          break;
        }
        case 'ouchlove':
          if (age < 0.35) this.fade(1 - age / 0.35, () => heartAt(this, e.x, e.y, 1.9 + age, 0.16 + age * 0.5, '#fff', 3));
          break;
        case 'toast': {
          if (age > 0.9) break;
          const u = age / 0.9;
          for (const s of [-1, 1]) {
            const c = this.see(e.x + s * (0.2 + 0.8 * u), e.y + 0.1, 1.3 + 5.4 * u - 6.2 * u * u),
              r = 17 * this.k,
              a = s * age * 7,
              P = at(c[0], c[1], (a * 180) / PI, r),
              b = [
                [-0.8, 1],
                [-0.8, -0.2],
                [-1.1, -0.55],
                [-0.8, -1],
                [0, -1.15],
                [0.8, -1],
                [1.1, -0.55],
                [0.8, -0.2],
                [0.8, 1],
              ];
            this.fade((1 - u) * 4, () => {
              this.poly(
                b.map((p) => P(...p)),
                '#e3ac5e',
                INKY,
                5,
              );
              this.poly(
                b.map((p) => P(p[0] * 0.66, p[1] * 0.66)),
                '#f8d79c',
              );
            });
          }
          break;
        }
      }
      void T;
      void k;
    },
  });
})(typeof self !== 'undefined' ? self : globalThis);
