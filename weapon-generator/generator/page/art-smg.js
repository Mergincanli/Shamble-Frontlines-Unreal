// The drawings of set-smg.js: the balloon, the pickpocket's hand, the cardboard double and the whip, on the gun, on the cards and in the street.
// Same rules as art.js: a gun is a list of shapes from back to front, x runs from the butt to the muzzle, and the sheet is mirrored at the end.
(function (root) {
  const A = root.ART,
    V = root.VIEW;
  if (!A || !V) return;
  const { C, Y, INK, PALE, PALE2, r1, box, disc, poly, star, ln, fill, me, foe, chev, rnd } = A.KIT,
    PI = Math.PI,
    COS = Math.cos,
    SIN = Math.sin,
    PAPER = ['#f4f0e4', '#cfc6b2', '#ffffff'],
    CARD = ['#c99a5e', '#a07641', '#e3bd86'], // corrugated cardboard
    PINK = ['#f58fb0', '#cf6488', '#ffd0de'],
    BAG = ['#c79a63', '#9c7340', '#dfb985'],
    HOLE = '#1d2126',
    COAT = '#7d8a4e',
    COAT2 = '#4d5632',
    BLUE = '#1f6ff0',
    BLUE2 = '#6aa5ff',
    SKIN = '#e0a578';

  // ---- small tools
  const move = (d, x, y, k = 1, deg = 0) => {
    // the same path somewhere else: moved to x, y, k times as big, turned by deg
    const a = (deg * PI) / 180,
      c = COS(a) * k,
      s = SIN(a) * k,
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
  const pill = (x1, y1, x2, y2, w) => {
    const l = Math.hypot(x2 - x1, y2 - y1) || 1,
      a = (-(y2 - y1) / l) * (w / 2),
      b = ((x2 - x1) / l) * (w / 2);
    return `M${r1(x1 - a)} ${r1(y1 - b)}L${r1(x2 - a)} ${r1(y2 - b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x2 + a)} ${r1(y2 + b)}L${r1(x1 + a)} ${r1(y1 + b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x1 - a)} ${r1(y1 - b)}z`;
  };
  // a smooth line through points, f(t) with t from 0 to 1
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
  const curve = (p, n = 26) => {
    const f = through(p);
    return (
      'M' +
      Array.from({ length: n + 1 }, (_, i) =>
        f(i / n)
          .map(r1)
          .join(' '),
      ).join('L')
    );
  };
  // a round, nose forward, its middle on x, y
  const roundD = (l, w) =>
    `M${-l / 2} ${-w / 2}L${l * 0.1} ${-w / 2}Q${l * 0.4} ${-w * 0.42} ${l / 2} 0Q${l * 0.4} ${w * 0.42} ${l * 0.1} ${w / 2}L${-l / 2} ${w / 2}z`;
  const capD = (l, w) => `M${-l / 2 - 0.8} ${-w / 2 - 0.6}L${-l * 0.24} ${-w / 2 - 0.6}L${-l * 0.24} ${w / 2 + 0.6}L${-l / 2 - 0.8} ${w / 2 + 0.6}z`;
  const round = (S, by, x, y, l, w, deg, c = 'sun') =>
    S.put(by, move(roundD(l, w), x, y, 1, deg), c).put(by, move(capD(l, w), x, y, 1, deg), 'brass');
  // rounds on a string along a line
  const beads = (S, by, p, n, c = 'sun', from = 0.06, to = 0.94, l = 15, w = 8) => {
    const f = through(p);
    S.ink(by, curve(p), 3);
    for (let i = 0; i < n; i++) {
      const t = from + ((to - from) * i) / (n - 1),
        [x, y] = f(t),
        [a, b] = f(Math.min(1, t + 0.01)),
        [e, g] = f(Math.max(0, t - 0.01));
      round(S, by, x, y, l, w, (Math.atan2(b - g, a - e) * 180) / PI, c);
    }
  };

  // ================================================================ on the gun. The barrel jacket runs from 264 to 372, the muzzle ends at o.x (402)
  // a soldier cut out of a cardboard box: `at` = the middle of his feet
  const dollD =
    'M-9 0L-9 -26L-15 -28L-17 -52Q-17 -62 -8 -63Q-14 -68 -13 -75Q-11 -88 0 -88Q11 -88 13 -75Q14 -68 8 -63Q17 -62 17 -52L30 -52L30 -45L16 -44L15 -28L9 -26L9 0L1 0L0 -20L-1 0z';
  const doll = (S, by, x, y, k, deg) => {
    const m = (d) => move(d, x, y, k, deg);
    S.put(by, m('M-3 -60L3 -60L15 6L9 6z'), 'wood'); // the stick behind him
    S.put(
      by,
      m(
        'M-15 4L-15 -24L-21 -26L-23 -54Q-23 -64 -15 -68Q-19 -72 -18 -78Q-15 -93 0 -93Q15 -93 18 -78Q19 -72 15 -68Q21 -64 22 -58L35 -58L35 -39L22 -38L20 -24L15 -22L15 4z',
      ),
      CARD,
    );
    S.put(by, m('M-9 0L-9 -26L9 -26L9 0L1 0L0 -20L-1 0z'), [COAT2, COAT2, COAT2]);
    S.put(by, m('M-15 -27L-17 -52Q-17 -61 -8 -62L8 -62Q17 -61 17 -52L15 -27z'), [COAT, COAT2, '#a3b06d'], {
      low: m('M-15 -27L-16 -38L16 -38L15 -27z'),
    });
    S.put(by, m('M-9 -64Q-10 -76 0 -76Q10 -76 9 -64Q6 -58 0 -58Q-6 -58 -9 -64z'), [SKIN, SKIN, SKIN]);
    S.ink(by, m('M-4 -69L-4 -68'), 2.6).ink(by, m('M4 -69L4 -68'), 2.6).ink(by, m('M-4 -64Q0 -61 4 -64'), 1.8);
    S.put(by, m('M-13 -73Q-13 -88 0 -88Q13 -88 13 -73z'), [COAT2, '#39401f', COAT]);
    S.put(by, m('M4 -48L31 -51L31 -45L4 -41z'), 'dark');
  };
  const glove = PAPER;

  (A.ADD.smg = A.ADD.smg || []).push((S, has, o) => {
    const end = o.x,
      twin = has('twin-smg') && !has('front-and-back'),
      top = twin ? 40 : 48, // the upper edge of the barrel
      y0 = twin ? 60 : 57, // its middle
      low = twin ? 80 : 66,
      drum = has('long-drum');
    // ---------------------------------------------------------------- balloon
    if (has('balloon')) {
      const b = 'balloon',
        party = has('party-popper');
      // a bicycle pump under the barrel, with a hose to the muzzle
      S.ink(b, 'M366 80Q388 86 390 66', 5);
      S.bar(b, 292, 72, 76, 14, 'brass', 3).bar(b, 280, 76, 14, 6, 'steel', 1).bar(b, 274, 68, 8, 22, 'dark', 3);
      if (has('chain-of-pops')) {
        const s = 'chain-of-pops';
        S.ink(s, 'M404 60Q412 88 420 98M404 60Q398 96 390 112', 2.4);
        for (const [x, y, r, c] of [
          [388, 126, 17, 'glass'],
          [426, 118, 22, 'sun'],
        ])
          S.put(s, `M${x} ${y - r}q${r} 0 ${r} ${r}q0 ${r} ${-r} ${r}q${-r} 0 ${-r} ${-r}q0 ${-r} ${r} ${-r}z`, c, {
            low: `M${x - r} ${y}q0 ${r} ${r} ${r}q${r} 0 ${r} ${-r}q${-r * 0.8} ${r * 0.7} ${-2 * r} 0z`,
            top: disc(x - r * 0.4, y - r * 0.4, r * 0.2),
          }).put(s, poly([x - 4, y - r - 6], [x + 4, y - r - 6], [x + 1, y - r + 1], [x - 1, y - r + 1]), c);
        S.mark(s, 426, 138);
      }
      S.put(b, 'M404 57Q410 44 414 33Q422 11 446 11Q480 13 480 50Q480 87 446 90Q424 90 415 76Q410 66 404 57z', 'shell', {
        low: 'M412 70Q440 82 478 62Q474 88 446 90Q424 90 415 76z',
        top: 'M424 34Q432 20 446 19Q438 26 432 38Q428 44 424 42z',
      });
      S.put(b, poly([396, 49], [407, 54], [407, 60], [396, 65]), 'shell').mark(b, 446, 12);
      if (has('kite')) {
        const s = 'kite';
        S.ink(s, 'M404 62Q396 84 366 92', 2.4);
        S.put(s, poly([344, 88], [380, 110], [360, 150], [318, 122]), 'sun', { low: poly([318, 122], [380, 110], [360, 150]) });
        S.ink(s, 'M344 88L360 150M318 122L380 110', 2.2);
        S.ink(s, 'M360 150Q376 158 390 148Q404 138 418 148', 2.4);
        for (const [x, y] of [
          [384, 151],
          [406, 143],
        ])
          S.put(s, poly([x - 8, y - 6], [x, y], [x - 8, y + 6]), 'shell').put(s, poly([x + 8, y - 6], [x, y], [x + 8, y + 6]), 'shell');
        S.mark(s, 340, 134);
      }
      if (party) {
        const s = 'party-popper';
        S.put(s, poly([296, 108], [366, 92], [372, 136]), 'sun', { low: poly([296, 108], [369, 114], [372, 136]) });
        for (const [a, q] of [
          [0.3, 0.44],
          [0.66, 0.82],
        ])
          S.put(
            s,
            poly([296 + 70 * a, 108 - 16 * a], [296 + 70 * q, 108 - 16 * q], [296 + 76 * q, 108 + 28 * q], [296 + 76 * a, 108 + 28 * a]),
            'shell',
          );
        S.put(s, 'M364 88q12 24 6 52l8 -2q8 -26 -4 -52z', PAPER);
        [
          [392, 98, 'sun', 20],
          [404, 118, 'glass', 50],
          [392, 134, 'shell', 10],
          [420, 104, 'shell', 70],
          [424, 130, 'sun', 35],
          [440, 114, 'glass', 15],
        ].forEach(([x, y, c, d]) => S.put(s, move(box(-5, -3, 10, 6, 1), x, y, 1, d), c));
        S.mark(s, 340, 126);
      }
    }
    // ---------------------------------------------------------------- pickpocket: a white glove on lazy tongs
    if (has('pickpocket')) {
      const b = 'pickpocket',
        n = 4,
        x0 = 292,
        w = 23,
        y = 92,
        h = 14;
      S.bar(b, 278, 74, 20, 32, 'dark', 4);
      for (let i = 0; i < n; i++) {
        const x = x0 + i * w;
        S.put(b, pill(x, y - h, x + w, y + h, 7), 'steel');
      }
      for (let i = 0; i < n; i++) {
        const x = x0 + i * w;
        S.put(b, pill(x, y + h, x + w, y - h, 7), 'brass').put(b, disc(x + w / 2, y, 3), 'dark');
      }
      const hx = x0 + n * w;
      S.put(b, box(hx - 6, y - 17, 13, 34, 5), 'shell', { low: box(hx - 5, y + 3, 11, 13, 4) });
      // a fist, and in it what was his a moment ago
      const up = (by, x, y2, d, k, c) => {
        const m = (q) => move(q, x, y2, k, d);
        S.put(by, m('M-8 -28Q-8 -44 0 -54Q8 -44 8 -28z'), c)
          .put(by, m('M-9.500 -31L9.500 -31L9.500 10L-9.500 10z'), 'brass')
          .ink(by, m('M-9 -25L9 -25'), 2);
      };
      S.put(b, `M${hx + 4} ${y - 13}q10 -9 26 -7q14 3 13 18q0 18 -14 20q-14 2 -25 -7z`, glove);
      if (has('here-you-go-back')) {
        const s = 'here-you-go-back';
        S.put(s, star(hx + 38, y - 20, 34, 20, 11), 'sun');
        up(s, hx + 28, y, -16, 0.92, 'shell');
        up(s, hx + 41, y, 16, 0.92, 'shell');
        S.mark(s, hx + 36, y - 40);
      } else up(b, hx + 33, y, 6, 1, 'sun');
      for (const [q, l] of [
        [-6, 26],
        [5, 28],
        [16, 24],
      ])
        S.put(b, pill(hx + 22, y + q, hx + 22 + l, y + q, 12), glove);
      S.put(b, `M${hx + 4} ${y - 13}q8 -7 18 -5q6 14 2 38q-10 1 -20 -6z`, glove, { low: `M${hx + 4} ${y + 3}q10 6 21 4l-1 13q-10 1 -20 -6z` });
      S.ink(b, `M${hx + 9} ${y - 5}h8M${hx + 9} ${y + 2}h8`, 2).mark(b, hx + 30, y + 26);
      if (has('empty-pockets')) {
        // a trouser pocket, inside out, and the moth that lived in it
        const s = 'empty-pockets';
        S.bar(s, 82, 94, 42, 11, [BLUE, '#154db0', BLUE2], 2);
        S.put(s, 'M87 105Q76 130 86 147Q103 160 120 147Q130 130 119 105z', PAPER, {
          low: 'M80 132Q102 146 126 132Q126 142 120 147Q103 160 86 147Q80 142 80 132z',
        });
        S.ink(s, 'M95 112Q91 126 96 138M111 112Q115 125 110 137', 2.2);
        const [mx, my] = [148, 134];
        for (const q of [-1, 1]) {
          S.put(s, `M${mx} ${my}Q${mx + 18 * q} ${my - 20} ${mx + 21 * q} ${my - 7}Q${mx + 21 * q} ${my + 5} ${mx} ${my + 5}z`, BAG);
          S.put(s, `M${mx} ${my + 3}Q${mx + 15 * q} ${my + 5} ${mx + 12 * q} ${my + 13}Q${mx + 5 * q} ${my + 16} ${mx} ${my + 8}z`, BAG);
          S.ink(s, `M${mx + q} ${my - 6}l${4 * q} -8`, 2);
        }
        S.put(s, box(mx - 2.6, my - 6, 5.2, 18, 2.6), 'dark').mark(s, 103, 150);
      }
      if (has('share-it-out')) {
        const s = 'share-it-out';
        S.ink(s, 'M92 100Q86 108 92 116M128 98Q134 108 128 116', 3);
        for (const [x, d] of [
          [100, -100],
          [111, -86],
          [121, -74],
        ])
          round(S, s, x, 112, 26, 11, d, 'sun');
        S.put(
          s,
          poly([84, 116], [90, 111], [97, 116], [104, 111], [111, 116], [118, 111], [125, 116], [131, 111], [136, 116], [133, 156], [88, 156]),
          BAG,
          {
            low: poly([87, 140], [134, 140], [133, 156], [88, 156]),
          },
        );
        S.ink(s, 'M98 124L96 150M124 124L125 150', 1.8).mark(s, 110, 146);
      }
    }
    // ---------------------------------------------------------------- the cardboard double, hung under the barrel
    if (has('cardboard-double')) {
      const b = 'cardboard-double',
        x = 338,
        y = 157,
        k = 0.94;
      S.ink(b, `M328 ${low}L332 84M350 ${low}L344 84`, 3);
      doll(S, b, x, y, k, 0);
      S.mark(b, x, y - 34);
      if (has('full-of-nails')) {
        const s = 'full-of-nails';
        for (const [a, q, d] of [
          [-20, -50, 200],
          [-19, -34, 170],
          [-16, -10, 165],
          [18, -28, 15],
          [16, -8, 20],
          [-17, -78, 215],
          [16, -82, -40],
        ]) {
          const u = (d * PI) / 180,
            px = x + a * k,
            py = y + q * k,
            ex = px + COS(u) * 17,
            ey = py + SIN(u) * 17;
          S.put(s, pill(px - COS(u) * 3, py - SIN(u) * 3, ex, ey, 4.4), 'steel').put(
            s,
            pill(ex + SIN(u) * 5, ey - COS(u) * 5, ex - SIN(u) * 5, ey + COS(u) * 5, 5),
            'sun',
          );
        }
        S.mark(s, x - 36, y - 50);
      }
      if (has('it-really-fires')) {
        const s = 'it-really-fires';
        S.ink(s, `M214 ${drum ? 88 : 86}Q262 ${drum ? 160 : 146} 330 113`, 3.4).ball(s, 214, drum ? 88 : 86, 5, 'sun');
        S.put(s, star(x + 40, y - 45, 19, 9, 8), 'sun')
          .put(s, star(x + 40, y - 45, 9, 4, 8), '#ffffff')
          .mark(s, x + 44, y - 45);
      }
      if (has('swap-places')) {
        const s = 'swap-places',
          hat = (d) => move(d, x, y - 77 * k, 1, -6);
        S.put(s, hat('M-13 0L-14 -19L14 -19L13 0z'), 'dark', { low: hat('M4 0L5 -19L14 -19L13 0z') }).put(
          s,
          hat('M-13 0L-13.500 -8L13.500 -8L13 0z'),
          'shell',
        );
        S.put(s, hat('M-23 0L23 0L23 5L-23 5z'), 'dark');
        // a wand with a star
        S.put(s, pill(x + 26, y - 14, x + 58, y - 40, 6), 'dark').put(s, pill(x + 52, y - 35, x + 58, y - 40, 6), PAPER);
        S.put(s, star(x + 66, y - 47, 12, 5, 5), 'sun').mark(s, x + 60, y - 42);
      }
    }
    // ---------------------------------------------------------------- the whip: rounds on a string, out of the muzzle and round
    if (has('whip')) {
      const b = 'whip',
        rope = has('skipping-rope'),
        las = has('lasso'),
        path = [
          [404, y0],
          [430, 34],
          [462, 34],
          [474, 62],
          [452, 88],
          [420, 98],
          [398, 114],
          ...(las
            ? [[374, 122]]
            : rope
              ? [[386, 126]]
              : [
                  [384, 132],
                  [360, 140],
                  [336, 130],
                ]),
        ];
      // braided leather around the jacket
      S.bar(b, 292, top - 3, 74, twin ? 44 : 24, 'walnut', 4);
      for (let i = 0; i < 5; i++) S.ink(b, `M${298 + i * 14} ${top - 1}l10 ${twin ? 40 : 20}`, 2.2);
      S.bar(b, 286, top - 5, 8, twin ? 48 : 28, 'brass', 3).bar(b, 364, top - 5, 8, twin ? 48 : 28, 'brass', 3);
      if (rope) {
        const s = 'skipping-rope';
        S.put(s, pill(352, 146, 380, 130, 15), 'shell', { low: pill(354, 150, 381, 135, 6) })
          .put(s, pill(377, 132, 386, 127, 17), 'sun')
          .mark(s, 364, 142);
        S.put(s, pill(306, 128, 334, 112, 15), 'shell', { low: pill(308, 132, 335, 117, 6) }).put(s, pill(331, 114, 340, 109, 17), 'sun');
        S.ink(s, 'M340 109Q356 98 372 104Q390 112 382 128', 3);
      }
      beads(S, b, path, las || rope ? 9 : 12, 'sun', 0.05, las || rope ? 0.97 : 0.93);
      S.mark(b, 470, 44);
      if (las) {
        const s = 'lasso';
        S.ink(s, 'M374 122A34 24 0 1 1 373 118', 8.5).s.push({ by: s, line: 'M374 122A34 24 0 1 1 373 118', w: 4, tone: 1 });
        S.put(s, `M306 122a34 23 0 1 0 68 0a34 23 0 1 0 -68 0zM313 122a27 16 0 1 0 54 0a27 16 0 1 0 -54 0z`, 'wood', { even: 1 });
        S.ball(s, 375, 121, 7, 'brass').mark(s, 340, 143);
      }
      if (has('crack')) {
        const s = 'crack';
        S.put(s, star(326, 122, 28, 14, 10), 'sun')
          .put(s, star(326, 122, 14, 7, 8), '#ffffff')
          .mark(s, 326, 148);
      } else if (!las && !rope) S.put(b, poly([338, 124], [322, 114], [326, 128], [316, 136], [332, 137]), 'shell');
    }

    // ---------------------------------------------------------------- the small ones
    if (has('smg-chewing-gum')) {
      const s = 'smg-chewing-gum',
        y = twin ? 12 : 2;
      S.ink(s, `M196 ${112 + y}q8 12 2 26`, 5);
      S.put(s, `M166 ${98 + y}q2 -14 16 -13q16 -4 20 8q6 12 -4 20q-6 10 -18 6q-14 2 -16 -9q-2 -6 2 -12z`, PINK, {
        low: `M163 ${108 + y}q16 10 38 -4q0 6 -3 9q-6 10 -18 6q-14 2 -17 -11z`,
        top: disc(177, 94 + y, 3.4),
      });
      S.ink(s, `M176 ${103 + y}q5 4 10 1M190 ${97 + y}q4 1 6 -2`, 2)
        .put(s, disc(198, 141 + y, 5), PINK)
        .mark(s, 178, 114 + y);
    }
    if (has('smg-banana')) {
      const s = 'smg-banana',
        [x, y, k, d] = drum ? [246, 104, 0.72, 24] : [250, 62, 1, 0],
        m = (q) => move(q, x, y, k, d);
      S.put(s, m('M-15 0L13 0Q17 34 42 58Q49 66 43 72Q36 76 28 71Q-8 48 -15 0z'), 'sun', { low: m('M0 0L13 0Q17 34 42 58Q49 66 43 72Q8 50 0 0z') });
      S.ink(s, m('M-3 2Q3 40 34 66'), 2);
      S.put(s, m('M37 74L45 68L52 76L46 82z'), [HOLE, HOLE, '#56616d']);
      // half peeled already
      S.put(s, m('M12 62Q-4 62 -10 74Q4 76 24 70z'), 'sun', { low: m('M4 68Q-4 70 -10 74Q4 76 24 70z') });
      if (!drum) S.bar('', 232, 56, 40, 20, 'dark', 4);
      S.mark(s, x + 18 * k, y + 50 * k);
    }
    if (has('smg-dominoes')) {
      const s = 'smg-dominoes';
      [
        [286, 0],
        [302, 13],
        [322, 34],
      ].forEach(([x, d], i) => {
        const m = (q) => move(q, x, top - 1, 1, d);
        S.put(s, m(box(-6, -27, 12, 27, 2)), i === 2 ? 'sun' : PAPER);
        S.ink(s, m('M-5 -13L5 -13'), 1.8);
        for (const [a, q] of [
          [0, -20],
          [-2.6, -9],
          [2.6, -4.5],
        ])
          S.put(
            s,
            disc(
              ...m(`M${a} ${q}`)
                .slice(1)
                .trim()
                .split(/[\s,]+/)
                .map(Number),
              1.7,
            ),
            HOLE,
          );
      });
      S.mark(s, 302, top - 24);
    }
    if (has('smg-just-married')) {
      const s = 'smg-just-married';
      S.ink(s, 'M54 112Q40 118 28 128M56 114Q52 124 54 136M60 112Q74 118 78 126', 2.6);
      for (const [x, y, d, c] of [
        [22, 134, 24, 'shell'],
        [53, 146, -8, 'steel'],
        [80, 134, -26, 'sun'],
      ]) {
        const m = (q) => move(q, x, y, 1, d);
        S.put(s, m(box(-9, -11, 18, 22, 3)), c === 'steel' ? 'steel' : c, { low: m(box(2, -10, 6.5, 20, 2)) });
        S.put(s, m(box(-10, -12, 20, 5, 2)), 'steel').put(s, m(box(-10, 8, 20, 5, 2)), 'steel');
      }
      S.mark(s, 53, 156);
    }
    if (has('smg-high-five')) {
      const s = 'smg-high-five';
      for (const [a, b, q, z] of [
        [193, 25, 185, 17],
        [200, 23, 197, 12.5],
        [207, 23, 208, 12.5],
        [213, 26, 218, 17],
      ])
        S.put(s, pill(a, b, q, z, 7.4), 'sun');
      S.put(s, pill(192, 36, 180, 29, 8), 'sun');
      S.put(s, 'M190 22Q203 17 216 22Q219 36 212 42L194 42Q187 34 190 22z', 'sun', {
        low: 'M189 32Q204 40 217 31Q217 38 212 42L194 42Q190 38 189 32z',
      });
      S.bar(s, 192, 40, 22, 8, [COAT, COAT2, '#a3b06d'], 2).mark(s, 204, 16);
    }
    if (has('smg-dance-for-me')) {
      // a spur for a front sight
      const s = 'smg-dance-for-me',
        x = 356,
        r = twin ? 11 : 14;
      S.put(
        s,
        `M${x - 9} ${top + 4}L${x - 9} ${top - 6}Q${x - 8} ${top - 12} ${x} ${top - 12}Q${x + 9} ${top - 12} ${x + 9} ${top - 6}L${x + 9} ${top + 4}z`,
        'steel',
      );
      S.put(s, star(x + 1, top - 8 - r, r, r / 2, 8), 'sun')
        .put(s, disc(x + 1, top - 8 - r, 3), 'dark')
        .mark(s, x + 1, top - 16 - r);
    }
    if (has('pinata')) for (let i = 0; i < 4; i++) round(S, 'pinata', 452 - i * 14, 104 + (i % 2) * 12, 18, 8, 60 + i * 40, 'sun');
    if (has('very-close-friends') && twin) S.ink('very-close-friends', 'M402 48Q422 60 402 72', 6);
  });

  // ================================================================ the pictures on the cards, 120 x 72
  const stroke = (d, w = 3, c = INK) =>
      `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    line = (d, w = 3, c = Y) => stroke(d, w + 2.8) + stroke(d, w, c),
    dash = (d, c = PALE2, w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 5" stroke-linecap="round"/>`,
    bul = (x, y, deg = 0, k = 1, c = Y) => fill(move(roundD(15, 8), x, y, k, deg), c, 1.8) + fill(move(capD(15, 8), x, y, k, deg), C.brass[0], 1.4),
    // the round soldier in the air
    round2 = (x, y, r, side = [BLUE, BLUE2, '#163f8c']) =>
      fill(pill(x - r * 0.45, y + r * 0.8, x - r * 0.55, y + r * 1.25, r * 0.36), HOLE, 1.8) +
      fill(pill(x + r * 0.45, y + r * 0.8, x + r * 0.65, y + r * 1.2, r * 0.36), HOLE, 1.8) +
      fill(pill(x - r * 0.85, y - r * 0.15, x - r * 1.28, y - r * 0.45, r * 0.32), side[0], 1.8) +
      fill(pill(x + r * 0.85, y - r * 0.15, x + r * 1.28, y - r * 0.45, r * 0.32), side[0], 1.8) +
      fill(disc(x, y, r), side[0], 2.4) +
      `<path d="M${r1(x - r * 0.62)} ${r1(y - r * 0.1)}Q${r1(x - r * 0.6)} ${r1(y - r * 0.6)} ${r1(x - r * 0.1)} ${r1(y - r * 0.68)}" fill="none" stroke="${side[1]}" stroke-width="${r1(r * 0.2)}" stroke-linecap="round"/>` +
      stroke(`M${r1(x - r * 0.95)} ${r1(y + r * 0.3)}Q${x} ${r1(y + r * 0.62)} ${r1(x + r * 0.95)} ${r1(y + r * 0.3)}`, r * 0.16) +
      fill(
        `M${r1(x - r * 0.42)} ${r1(y - r * 0.82)}Q${r1(x - r * 0.4)} ${r1(y - r * 1.32)} ${x} ${r1(y - r * 1.32)}Q${r1(x + r * 0.4)} ${r1(y - r * 1.32)} ${r1(x + r * 0.42)} ${r1(y - r * 0.82)}Q${x} ${r1(y - r * 0.66)} ${r1(x - r * 0.42)} ${r1(y - r * 0.82)}z`,
        side[2],
        1.8,
      ),
    // a man from the front: arms = 'up' | 'down', deg = how far he leans over
    man2 = (x, y, k, deg, o = {}) => {
      const m = (d) => move(d, x, y, k, deg),
        [c, d] = o.tone || [BLUE, '#163f8c'],
        arm = o.up ? ['M-8 -30L-18 -44', 'M8 -30L18 -44'] : o.out ? ['M-8 -30L-20 -32', 'M8 -30L20 -32'] : ['M-8 -30L-13 -16', 'M8 -30L13 -16'],
        leg = o.kick ? ['M-4 -14L-14 -8L-11 0', 'M4 -14L12 -12L15 -3'] : ['M-4 -14L-5 0', 'M4 -14L5 0'];
      const thick = (q, w, col) => stroke(m(q), w * k + 3) + stroke(m(q), w * k, col);
      return (
        leg.map((q) => thick(q, 6, d)).join('') +
        arm.map((q) => thick(q, 5.4, c)).join('') +
        fill(m('M-9 -12L-10 -30Q-10 -36 0 -36Q10 -36 10 -30L9 -12z'), c, 2) +
        fill(m('M-6 -41A6 6 0 1 0 6 -41A6 6 0 1 0 -6 -41z'), SKIN, 1.8) +
        (o.face ? stroke(m('M-2.500 -40L-2.500 -39.500M2.500 -40L2.500 -39.500'), 2) : '') +
        fill(m('M-8 -42Q-8 -52 0 -52Q8 -52 8 -42z'), d, 1.8)
      );
    },
    // you, cut out of a box. Yellow, because the card puts him there
    paper = (x, y, k = 1, deg = 0, c = Y) => {
      const m = (d) => move(d, x, y, k, deg);
      return (
        fill(m('M1 -30L5 -30L14 3L9 3z'), C.wood[0], 1.8) +
        fill(
          m(
            'M-10 2L-10 -14L-14 -15L-15 -34Q-15 -41 -9 -43Q-12 -46 -11 -50Q-9 -60 0 -60Q9 -60 11 -50Q12 -46 9 -43Q14 -41 15 -37L27 -37L27 -28L15 -27L14 -15L10 -14L10 2z',
          ),
          c,
          2.4,
        ) +
        stroke(m('M-10 -47Q0 -43 10 -47M-3 -40L-3 -39M4 -40L4 -39M-3 -35Q0 -32 4 -35M0 -14L0 1'), 1.9)
      );
    },
    can = (x, y, deg, k = 1) => fill(move(box(-6, -7.5, 12, 15, 2), x, y, k, deg), Y, 2) + stroke(move('M-6 -4L6 -4M-6 4L6 4', x, y, k, deg), 1.6),
    bang = (x, y, r, c = Y, n = 9) => fill(star(x, y, r, r * 0.58, n), c, 2) + fill(star(x, y, r * 0.5, r * 0.26, n), '#ffffff', 0),
    bead = (p, n, from = 0.04, to = 0.96, k = 0.72) => {
      const f = through(p);
      return (
        stroke(curve(p), 2.4) +
        rnd(n, (i) => {
          const t = from + ((to - from) * i) / (n - 1),
            [x, y] = f(t),
            [a, b] = f(Math.min(1, t + 0.01)),
            [e, g] = f(Math.max(0, t - 0.01));
          return bul(x, y, (Math.atan2(b - g, a - e) * 180) / PI, k);
        })
      );
    },
    puffs = (x, y) => stroke(`M${x} ${y}q-4 -3 -8 0M${x + 2} ${y - 6}q-3 -4 -8 -3`, 2),
    hand = (x, y, deg, sleeve, k = 1) => {
      const m = (d) => move(d, x, y, k, deg);
      return (
        fill(m('M-7 12L7 12L8 34L-8 34z'), sleeve, 2) +
        [
          [-7, -2, -9, -15],
          [-2.4, -4, -3, -19],
          [2.4, -4, 3, -19],
          [7, -2, 9, -15],
        ]
          .map((p) => fill(m(pill(...p, 5.4)), SKIN, 1.8))
          .join('') +
        fill(m(pill(-7, 8, -15, 0, 5.4)), SKIN, 1.8) +
        fill(m('M-9 -3Q0 -7 9 -3L8 10Q0 15 -8 10z'), SKIN, 1.8)
      );
    },
    note = (x, y, k = 1) =>
      stroke(move('M0 0L0 -13L9 -16L9 -3', x, y, k), 2.6 * k) +
      fill(disc(x - 3 * k, y, 3.6 * k), Y, 1.8) +
      fill(disc(x + 6 * k, y - 3 * k, 3.6 * k), Y, 1.8);

  Object.assign(A.DRAWN, {
    // ---- balloon
    balloon: () =>
      ln(26, 52, 50, 46, 3.6) +
      ln(58, 44, 64, 42.5, 3.6) +
      me(16, 55) +
      `<ellipse cx="86" cy="66" rx="19" ry="4" fill="${PALE2}"/>` +
      round2(86, 32, 20) +
      stroke('M112 26q4 8 0 16M60 22q-4 7 -1 13', 2.6),
    'chain-of-pops': () =>
      bang(60, 36, 27, Y, 11) +
      [
        [-150, 0],
        [-20, 1],
        [80, 2],
      ]
        .map(([d]) => fill(move('M-6 -3Q0 -7 6 -2Q3 4 -4 4z', 60 + COS((d * PI) / 180) * 20, 36 + SIN((d * PI) / 180) * 20, 1.1, d), BLUE, 1.8))
        .join('') +
      chev(86, 30, 1) +
      chev(35, 42, 1, INK, -1) +
      round2(16, 40, 11) +
      round2(105, 31, 11),
    kite: () => {
      const s = 'M19 54Q34 44 44 40';
      return (
        dash('M108 40L78 36') + line('M108 40L98 39', 3, BLUE2) + line(s, 2.4) + me(14, 57) + round2(58, 28, 17) + bang(77, 33, 9) + foe(110, 41)
      );
    },
    'party-popper': () => {
      const bits = [
        [44, 12, Y, 10],
        [70, 8, PINK[0], 50],
        [22, 20, C.glass[0], 70],
        [100, 14, Y, 30],
        [60, 24, C.shell[0], 20],
        [84, 28, Y, 80],
        [34, 38, Y, 45],
        [108, 36, C.glass[0], 15],
        [12, 44, C.shell[0], 60],
        [58, 44, Y, 0],
        [88, 60, PINK[0], 40],
        [32, 62, C.glass[0], 20],
        [112, 62, Y, 65],
        [60, 64, C.shell[0], 80],
      ];
      const hat = (x, y, d) =>
        fill(move('M-8 0L0 -20L8 0Q0 3 -8 0z', x, y, 1, d), Y, 2) +
        stroke(move('M-4 -8L5 -6', x, y, 1, d), 2) +
        fill(disc(...move('M0 -21', x, y, 1, d).slice(1).trim().split(/\s+/).map(Number), 3.2), C.shell[0], 1.6);
      return (
        bits.map(([x, y, c, d]) => fill(move(box(-4.4, -2.6, 8.8, 5.2, 1), x, y, 1, d), c, 1.5)).join('') +
        fill(disc(36, 48, 12), BLUE) +
        fill(disc(38, 46, 6), BLUE2, 1.4) +
        hat(34, 39, -10) +
        fill(disc(82, 46, 12), BLUE) +
        fill(disc(80, 48, 6), BLUE2, 1.4) +
        hat(85, 37, 12)
      );
    },
    // ---- pickpocket
    pickpocket: () =>
      bul(38, 48, 162, 1.05) +
      bul(58, 34, 172, 1.05) +
      bul(79, 33, 188, 1.05) +
      me(16, 54) +
      foe(102, 42, 1) +
      stroke('M44 25Q58 17 72 19M44 25l3 -7M44 25l7 3', 2.8),
    'here-you-go-back': () =>
      stroke('M22 22h20M14 36h26M22 50h20', 3) + fill(star(74, 36, 30, 19, 12), '#fff3b8', 2) + bul(70, 36, 0, 2.6, Y) + foe(110, 36),
    'empty-pockets': () =>
      man2(60, 68, 1.12, 0, { up: 1, face: 1 }) +
      fill('M46 45Q34 46 35 58Q42 63 48 55z', Y, 2) +
      fill('M74 45Q86 46 85 58Q78 63 72 55z', Y, 2) +
      stroke('M95 16v9M95 32v.5M25 16v9M25 32v.5', 4.6),
    'share-it-out': () =>
      dash('M70 20Q46 6 27 22', INK, 2.4) +
      bul(41, 8, -70, 0.9) +
      bul(50, 6, -100, 0.9) +
      fill('M33 14L38 10L43 14L48 10L53 14L58 10L62 14L60 36L35 36z', BAG[0], 2.2) +
      stroke('M42 20L41 32M54 20L55 32', 1.8) +
      me(18, 30) +
      chev(84, 44, 2, INK, -1) +
      me(60, 56) +
      foe(108, 44, 1),
    // ---- the cardboard double
    'cardboard-double': () =>
      dash('M104 28L74 30', PALE2) +
      me(16, 56) +
      paper(50, 66, 1.02, -4) +
      foe(106, 31) +
      stroke('M112 9q0 -6 -7 -6q-7 0 -7 6q0 5 6 7M104.500 20v.4', 4.4),
    'full-of-nails': () => {
      const nail = (x, y, d) => {
        const m = (q) => move(q, x, y, 1, d);
        return line(m('M0 0L15 0'), 2.2, C.steel[2]) + stroke(m('M0 -4.500L0 4.500'), 3.4);
      };
      return (
        paper(28, 66, 0.98, -10) +
        fill('M22 30L33 26L30 36L42 34L30 44L34 52L22 44z', 'var(--panel)', 2) +
        nail(52, 16, -8) +
        nail(48, 33, 2) +
        nail(54, 50, 10) +
        nail(74, 24, -2) +
        nail(76, 42, 6) +
        foe(106, 34, 1)
      );
    },
    'it-really-fires': () =>
      ln(38, 18, 92, 33, 2.8) +
      ln(38, 54, 92, 38, 2.8) +
      ln(28, 36, 90, 36, 4) +
      stroke('M20 40Q24 50 24 52M20 32Q24 22 24 20', 1.8) +
      paper(24, 26, 0.4) +
      paper(24, 71, 0.4) +
      me(16, 36) +
      foe(102, 36, 1),
    'swap-places': () =>
      paper(30, 64, 0.88) +
      man2(90, 64, 0.98, 0, { tone: [COAT, COAT2], up: 1, face: 1 }) +
      line('M44 14Q60 2 76 12', 4) +
      fill('M72 4L84 17L68 19z', Y, 2) +
      line('M76 58Q60 70 46 60', 4) +
      fill('M50 68L38 55L54 53z', Y, 2),
    // ---- the whip
    whip: () =>
      bead(
        [
          [24, 50],
          [40, 56],
          [54, 40],
          [58, 18],
          [76, 10],
          [92, 24],
          [96, 40],
        ],
        11,
        0.06,
        0.9,
        0.8,
      ) +
      me(14, 47) +
      foe(98, 48, 2) +
      stroke('M30 24Q38 10 52 8M30 24l0 -8M30 24l7 -3', 2.6),
    crack: () =>
      bead(
        [
          [22, 56],
          [48, 60],
          [66, 44],
          [56, 26],
          [70, 16],
          [84, 24],
        ],
        9,
        0.05,
        0.93,
        0.8,
      ) +
      bang(92, 30, 20) +
      me(12, 54) +
      foe(108, 48) +
      fill(move('M-14 -3L10 -3L10 1L0 1L-2 7L-7 7L-7 1L-14 1z', 104, 12, 1, 28), C.steel[0], 1.8) +
      stroke('M86 58l4 -4M78 52l1 -6', 0),
    lasso: () =>
      line('M24 52Q40 58 50 44Q54 38 58 36', 3) +
      foe(76, 28) +
      foe(92, 28) +
      foe(84, 42) +
      `<ellipse cx="84" cy="34" rx="27" ry="20" fill="none" stroke="${INK}" stroke-width="7.6"/><ellipse cx="84" cy="34" rx="27" ry="20" fill="none" stroke="${Y}" stroke-width="4"/>` +
      fill(disc(58, 37, 4.6), C.brass[0]) +
      me(14, 50) +
      stroke('M84 4v5M84 64v-5M118 34h-3', 3),
    'skipping-rope': () => {
      const flat = (x, y, d) =>
        fill(move(pill(-9, 0, 5, 0, 10), x, y, 1, d), BLUE, 2) +
        fill(disc(...move('M10 0', x, y, 1, d).slice(1).trim().split(/\s+/).map(Number), 5.4), BLUE2, 1.8);
      return (
        flat(22, 20, 200) +
        flat(100, 20, -30) +
        flat(98, 58, 30) +
        `<ellipse cx="60" cy="37" rx="32" ry="24" fill="none" stroke="${INK}" stroke-width="6.8"/><ellipse cx="60" cy="37" rx="32" ry="24" fill="none" stroke="${Y}" stroke-width="3.8"/>` +
        ln(60, 37, 91, 43, 3) +
        me(60, 37) +
        stroke('M46 22A20 16 0 0 1 72 21M72 21l-1 -7M72 21l-7 1', 2.6)
      );
    },
    // ---- the amps
    'smg-chewing-gum': () => {
      const leg = (x) =>
        stroke(`M${x} 2V40`, 13) +
        stroke(`M${x} 2V40`, 9, '#163f8c') +
        fill(`M${x - 8} 34L${x + 6} 34Q${x + 8} 42 ${x + 18} 43Q${x + 21} 49 ${x + 19} 51L${x - 8} 51z`, HOLE, 2);
      return (
        fill('M20 62Q14 54 28 53Q40 46 60 52Q82 44 96 54Q108 56 102 64Q84 72 60 67Q34 72 20 62z', Y, 2.4) +
        leg(42) +
        leg(74) +
        ['M38 52Q40 58 34 64', 'M52 52Q50 58 54 65', 'M70 52Q72 60 68 66', 'M86 52Q84 58 90 62'].map((d) => line(d, 3)).join('') +
        fill(disc(30, 60, 2.4), C.sun[2], 0) +
        stroke('M102 30l8 -4M104 40l9 0M14 40l-8 0M16 30l-7 -4', 2.6)
      );
    },
    'smg-banana': () =>
      fill('M22 58Q30 40 46 38Q50 30 56 38Q74 42 82 60Q66 54 58 50Q56 62 46 66Q44 56 46 50Q36 52 22 58z', Y, 2.4) +
      fill('M48 39L49 30L55 30L55 39z', HOLE, 1.8) +
      stroke('M50 42Q42 46 36 50M54 42Q62 46 68 52', 1.8) +
      man2(78, 58, 0.8, 58, { kick: 1, up: 1 }) +
      stroke('M66 20q-6 -8 -14 -8M74 12q-3 -6 -9 -8', 2.6),
    'smg-dominoes': () =>
      ln(6, 24, 20, 24, 4) +
      man2(40, 66, 0.98, 58) +
      man2(66, 66, 0.98, 34) +
      man2(92, 66, 0.98, 10) +
      bang(27, 30, 9) +
      stroke('M60 10Q76 2 92 8M92 8l-3 -6M92 8l-7 2', 2.8),
    'smg-just-married': () =>
      stroke('M76 32Q60 24 48 18M74 36Q56 38 40 40M76 42Q62 52 52 58', 2.2) +
      can(42, 15, -20, 1.05) +
      can(30, 40, 12, 1.05) +
      can(46, 60, -8, 1.05) +
      foe(86, 36) +
      chev(100, 36, 2) +
      puffs(28, 14) +
      stroke('M14 34q-4 6 0 12M8 31q-6 9 0 18', 2.4),
    'smg-high-five': () =>
      bang(60, 26, 25, Y, 11) +
      hand(48, 36, 18, COAT) +
      `<g transform="translate(120 0) scale(-1 1)">${hand(48, 36, 18, COAT2)}</g>` +
      stroke('M24 12l6 6M96 12l-6 6M18 28h7M102 28h-7', 2.8),
    'smg-dance-for-me': () =>
      man2(84, 58, 1.02, 0, { up: 1, kick: 1, face: 1 }) +
      ln(6, 50, 48, 64, 2.8) +
      ln(6, 40, 34, 48, 2.8) +
      ln(16, 60, 34, 66, 2.8) +
      [
        [58, 65],
        [106, 66],
        [76, 68],
      ]
        .map(([x, y]) => fill(star(x, y, 7, 3.4, 6), '#ffffff', 1.8))
        .join('') +
      note(20, 24),
    // ---- the recipes
    pinata: () =>
      round2(74, 24, 16) +
      bang(92, 15, 11) +
      bul(50, 34, 160, 0.95) +
      bul(62, 48, 120, 0.95) +
      bul(84, 50, 80, 0.95) +
      bul(102, 44, 40, 0.95) +
      bul(40, 50, 150, 0.95) +
      bul(74, 64, 100, 0.95) +
      me(18, 56),
    'own-best-friend': () =>
      paper(82, 70, 1.02, 5) +
      man2(32, 70, 1.12, 0, { tone: [COAT, COAT2], face: 1 }) +
      stroke('M41 38L56 24', 9.5) +
      stroke('M41 38L56 24', 6.4, COAT) +
      bang(61, 20, 13),
    'cha-cha-cha': () => {
      const step = (x, y, d) =>
        fill(
          move('M-6 0Q-7 -6 0 -5Q8 -5 8 0Q8 4 0 4Q-6 4 -6 0zM-15 0Q-15 -4 -11 -3.500L-9 -3.500L-9 3.500L-11 3.500Q-15 4 -15 0z', x, y, 0.92, d),
          Y,
          1.9,
        );
      return (
        rnd(3, (i) => fill(disc(12 + i * 13, 14, 5), Y, 1.8)) +
        step(26, 42, -60) +
        step(44, 58, 0) +
        step(56, 40, 50) +
        man2(94, 66, 1.04, -8, { up: 1, kick: 1, face: 1 })
      );
    },
    'very-close-friends': () =>
      ln(6, 22, 30, 28, 3) +
      ln(6, 50, 30, 44, 3) +
      foe(48, 36, 1) +
      foe(94, 36) +
      fill('M50 28Q56 33 72 33.500Q86 33 92 28L92 44Q86 39 72 38.500Q56 39 50 44z', Y, 2.2) +
      fill(disc(48, 36, 4.5), BLUE2, 1.4) +
      fill('M71 62Q60 54 63 50Q67 47 71 52Q75 47 79 50Q82 54 71 62z', C.shell[0], 2) +
      chev(108, 36, 1, INK, -1),
  });
  for (const id of ['party-popper', 'empty-pockets', 'smg-high-five', 'smg-chewing-gum', 'skipping-rope']) A.STILL.add(id);

  // ================================================================ in the street
  const View = V.View.prototype,
    BLACK = '#1b1512',
    GOLD = '#ffcf3a',
    WHITE = '#f4eddb',
    STEEL = '#8d949e',
    DARK = '#3b3f45',
    RED = '#e0301e',
    GUM = '#f58fb0',
    TEAM = V.TEAM,
    ease = (t) => 1 - (1 - t) * (1 - t);
  V.LOAD.returned = { shot: '#ff8a2a', glow: '#fff3b8' };
  V.LOAD.nails = { shot: '#c6ccd4', glow: '#ffffff' };
  const lerp = (a, b, k) => a + (b - a) * k,
    // corners cut off, so a string bends and doesn't break
    soften = (p) => {
      const out = [p[0]];
      for (let i = 0; i + 1 < p.length; i++) for (const k of [0.25, 0.75]) out.push([lerp(p[i][0], p[i + 1][0], k), lerp(p[i][1], p[i + 1][1], k)]);
      return out.concat([p[p.length - 1]]);
    },
    // a curve between two spots that hangs through or stands up
    sag = (a, b, n, h) =>
      Array.from({ length: n + 1 }, (_, i) => [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n), lerp(a[2], b[2], i / n) - SIN((i / n) * PI) * h]);

  Object.assign(View, {
    // a line through points that each have their own height
    cord(p, color, w, ink = 4) {
      const q = this.x,
        c = p.map((m) => this.see(...m));
      q.lineCap = q.lineJoin = 'round';
      for (const [col, k] of [
        [BLACK, w + ink],
        [color, w],
      ]) {
        if (k === w + ink && !ink) continue;
        q.strokeStyle = col;
        q.lineWidth = Math.max(1, k * this.k);
        q.beginPath();
        c.forEach((m, i) => (i ? q.lineTo(m[0], m[1]) : q.moveTo(m[0], m[1])));
        q.stroke();
      }
    },
    // the round soldier: a ball with a helmet, two boots and two hands that paddle
    blimp(o, W, side) {
      const T = TEAM[side],
        t = W.t,
        q = this.x,
        k = Math.min(1, (t - (o.airT || 0)) * 3.4),
        hit = t - (o.boing ?? -9),
        fat = 0.34 + 0.27 * (k < 1 ? ease(k) * 1.12 : 1) + (hit < 0.12 ? 0.05 * SIN(hit * 60) : 0) + SIN(t * 5) * 0.012,
        z = (o.z || 0) + (o.kite ? 0.35 : 0),
        c = this.see(o.x, o.y, z + 0.95),
        s = c[2],
        r = fat * s,
        lean = o.kite === 2 ? t * 14 : SIN(t * 2.4 + o.id) * 0.16,
        ink = 5.2 * this.k,
        g = W.g.balloon || [5, 2.5, 45, 2],
        left = o.kite ? 1 : (o.air - t) / g[1];
      // where the pop will reach
      if (!o.kite) this.lie(o.x, o.y, g[3], left < 0.3 && this.blink(t, 9) ? '#fff' : RED, 4, [12, 9]);
      if (!o.kite) {
        // the string he hangs on, down to the street
        this.fade(0.8, () =>
          this.cord(sag([o.x, o.y, Math.max(0.05, z + 0.1)], [o.x + SIN(t * 3) * 0.12, o.y - 0.1, 0.05], 6, -0.04), WHITE, 1.6, 2.4),
        );
      }
      q.save();
      q.translate(c[0], c[1]);
      q.rotate(lean);
      const blob = (x, y, x2, y2, w, col) => {
        this.line([x * r, y * r], [x2 * r + 0.01, y2 * r], BLACK, w * r + ink * 1.3);
        this.line([x * r, y * r], [x2 * r + 0.01, y2 * r], col, w * r);
      };
      const kick = SIN(t * 13) * 0.14;
      blob(-0.4, 0.8, -0.5, 1.28 + kick, 0.34, T.dark);
      blob(0.4, 0.8, 0.52, 1.28 - kick, 0.34, T.dark);
      blob(-0.52, 1.3 + kick, -0.62, 1.34 + kick, 0.34, '#2c2622');
      blob(0.54, 1.3 - kick, 0.64, 1.34 - kick, 0.34, '#2c2622');
      blob(-0.85, -0.1, -1.3, -0.45 + kick * 1.6, 0.27, T.coat);
      blob(0.85, -0.1, 1.3, -0.45 - kick * 1.6, 0.27, T.coat);
      const disc2 = (x, y, a, b, col, edge) => {
        q.beginPath();
        q.ellipse(x * r, y * r, a * r, b * r, 0, 0, 7);
        if (edge) {
          q.lineWidth = edge * 2;
          q.strokeStyle = BLACK;
          q.stroke();
        }
        q.fillStyle = col;
        q.fill();
      };
      disc2(0, 0, 1.02, 0.98, hit < 0.06 ? '#fff' : T.coat, ink);
      if (hit >= 0.06) {
        q.save();
        q.beginPath();
        q.ellipse(0, 0, 1.02 * r, 0.98 * r, 0, 0, 7);
        q.clip();
        disc2(0.28, 0.42, 1.05, 0.95, T.dark);
        disc2(-0.08, -0.1, 1, 0.94, T.coat);
        q.strokeStyle = '#3b2c1c';
        q.lineWidth = 0.17 * r;
        q.beginPath();
        q.ellipse(0, -0.35 * r, 1.25 * r, 0.82 * r, 0, 0.3, 2.85);
        q.stroke();
        q.restore();
        disc2(0, 0.47, 0.1, 0.1, GOLD, ink * 0.3);
        // the light on the rubber
        q.strokeStyle = '#ffffff';
        q.lineWidth = 0.13 * r;
        q.lineCap = 'round';
        q.beginPath();
        q.arc(0, 0, 0.74 * r, PI * 1.06, PI * 1.36);
        q.stroke();
      }
      // cheeks full of air
      disc2(0, -0.86, 0.42, 0.34, SKIN, ink * 0.7);
      disc2(-0.13, -0.84, 0.05, 0.06, BLACK);
      disc2(0.13, -0.84, 0.05, 0.06, BLACK);
      disc2(0, -0.66, 0.07, 0.07, '#7c3b26');
      q.beginPath();
      q.ellipse(0, -1.0 * r, 0.46 * r, 0.4 * r, 0, PI, 2 * PI);
      q.closePath();
      q.lineWidth = ink * 1.4;
      q.strokeStyle = BLACK;
      q.stroke();
      q.fillStyle = T.dark;
      q.fill();
      q.restore();
    },
    // you, cut out of a box: drawn flat, with the painted side to the camera
    paperMan(W, o) {
      const age = W.t - o.t,
        up = Math.min(1, age / 0.16),
        wob = W.t - (o.hit ?? -9),
        lean =
          (wob < 0.5 ? SIN(wob * 38) * 0.16 * (1 - wob * 2) : 0) +
          SIN(W.t * 1.7 + o.x) * 0.02 +
          (age < 0.5 ? SIN(age * 24) * 0.1 * (1 - age * 2) : 0),
        T = TEAM[this.o.side],
        flip = COS(o.a) < 0 ? -1 : 1, // he looks the way you looked
        at = (x, z) => this.see(o.x + x * flip + z * lean, o.y, 0.02 + z * up),
        shape = (p, col, w = 2.6, ink = BLACK) =>
          this.poly(
            p.map((q) => at(...q)),
            col,
            w ? ink : null,
            w,
          );
      // its shadow is as thin as it is
      const sh = (x, z) => this.see(o.x + x + z * 0.55, o.y + z * 0.35, 0);
      this.poly([sh(-0.16, 0), sh(0.16, 0), sh(0.3, 0.7), sh(0.26, 1.2), sh(0, 1.72), sh(-0.26, 1.2), sh(-0.3, 0.7)], '#9c9179');
      // the stick that holds it
      this.cord(
        [
          [o.x + 1.2 * lean, o.y + 0.02, 1.2 * up],
          [o.x + 0.42, o.y + 0.5, 0.02],
        ],
        '#a86c3e',
        6,
        5,
      );
      // the edge of the board, then what is painted on it
      shape(
        [
          [-0.25, 0],
          [-0.25, 0.62],
          [-0.38, 0.68],
          [-0.4, 1.2],
          [-0.3, 1.36],
          [-0.25, 1.4],
          [-0.29, 1.52],
          [-0.25, 1.76],
          [-0.1, 1.88],
          [0.1, 1.88],
          [0.25, 1.76],
          [0.29, 1.52],
          [0.25, 1.4],
          [0.36, 1.3],
          [0.4, 1.2],
          [0.62, 1.2],
          [0.62, 0.94],
          [0.38, 0.92],
          [0.36, 0.66],
          [0.25, 0.62],
          [0.25, 0],
        ],
        CARD[0],
        5.4,
      );
      const mid = [T.coat, T.light, T.dark];
      shape(
        [
          [-0.17, 0.06],
          [-0.17, 0.72],
          [0.17, 0.72],
          [0.17, 0.06],
          [0.03, 0.06],
          [0, 0.5],
          [-0.03, 0.06],
        ],
        mid[2],
        1.8,
      );
      shape(
        [
          [-0.27, 0.72],
          [-0.3, 1.18],
          [-0.2, 1.3],
          [0.2, 1.3],
          [0.3, 1.18],
          [0.27, 0.72],
        ],
        mid[0],
        1.8,
      );
      shape(
        [
          [-0.24, 0.98],
          [-0.26, 1.18],
          [-0.18, 1.26],
          [-0.12, 1.26],
          [-0.14, 0.98],
        ],
        mid[1],
        0,
      );
      shape(
        [
          [-0.14, 1.3],
          [-0.18, 1.5],
          [0.18, 1.5],
          [0.14, 1.3],
          [0, 1.24],
        ],
        SKIN,
        1.8,
      );
      shape(
        [
          [-0.22, 1.5],
          [-0.18, 1.68],
          [-0.07, 1.8],
          [0.07, 1.8],
          [0.18, 1.68],
          [0.22, 1.5],
        ],
        mid[2],
        1.8,
      );
      shape(
        [
          [0.02, 1.0],
          [0.02, 1.1],
          [0.57, 1.14],
          [0.57, 1.03],
        ],
        DARK,
        1.8,
      );
      // he smiles
      for (const x of [-0.07, 0.07]) {
        const c = at(x, 1.44);
        this.line(c, [c[0] + 0.01, c[1]], BLACK, 5 * this.k);
      }
      const m = [at(-0.07, 1.37), at(0, 1.33), at(0.07, 1.37)];
      this.line(m[0], m[1], BLACK, 2.6 * this.k);
      this.line(m[1], m[2], BLACK, 2.6 * this.k);
      for (let i = 0; i < Math.min(9, o.holes); i++) {
        const c = at((((i * 4 + 7) % 11) / 11 - 0.45) * 0.44, 0.3 + (((i * 5 + 7) % 13) / 13) * 1);
        this.line(c, [c[0] + 0.01, c[1]], CARD[2], 12 * this.k);
        this.line(c, [c[0] + 0.01, c[1]], BLACK, 7.5 * this.k);
      }
      if (o.shot && W.t - o.shot < 0.06) {
        const c = at(0.72, 1.09);
        this.star(c[0], c[1], 20 * this.k, 7, GOLD, BLACK, W.t * 9, 0.45, 2.4);
      }
    },
    tin(x, y, z, a, col) {
      const c = COS(a) * 0.17,
        s = SIN(a) * 0.17,
        p = this.see(x - c, y - s, z),
        q = this.see(x + c, y + s, z),
        w = 0.29 * p[2];
      this.line(p, q, BLACK, w + 5 * this.k, 'butt');
      this.line(
        [p[0] - (q[0] - p[0]) * 0.12, p[1] - (q[1] - p[1]) * 0.12],
        [q[0] + (q[0] - p[0]) * 0.12, q[1] + (q[1] - p[1]) * 0.12],
        BLACK,
        w + 5 * this.k,
        'butt',
      );
      this.line(p, q, '#c6ccd4', w, 'butt');
      this.line([lerp(p[0], q[0], 0.22), lerp(p[1], q[1], 0.22)], [lerp(p[0], q[0], 0.78), lerp(p[1], q[1], 0.78)], col, w, 'butt');
    },
    // a peel: four yellow flaps and a brown stem
    peelAt(x, y, a, z = 0.03, k = 1) {
      for (let i = 0; i < 4; i++) {
        const b = a + i * 1.57 + (i % 2 ? 0.25 : 0),
          l = (i % 2 ? 0.34 : 0.42) * k,
          p = [
            [x + COS(b + 1.3) * 0.09 * k, y + SIN(b + 1.3) * 0.09 * k],
            [x + COS(b + 0.32) * l * 0.7, y + SIN(b + 0.32) * l * 0.7],
            [x + COS(b) * l, y + SIN(b) * l],
            [x + COS(b - 0.32) * l * 0.7, y + SIN(b - 0.32) * l * 0.7],
            [x + COS(b - 1.3) * 0.09 * k, y + SIN(b - 1.3) * 0.09 * k],
          ].map((m) => this.see(m[0], m[1], z));
        this.poly(p, i % 2 ? '#ffe07a' : '#ffc928', BLACK, 4);
      }
      this.cord(
        [
          [x, y, z],
          [x + 0.04, y + 0.02, z + 0.24 * k],
        ],
        '#7a4a28',
        5,
        4,
      );
    },
    // chewed gum on the street
    splat(x, y) {
      const c = this.see(x, y, 0),
        q = this.x,
        s = c[2];
      q.beginPath();
      for (let i = 0; i <= 18; i++) {
        const a = (i * 2 * PI) / 18,
          r = 0.46 + 0.09 * SIN(i * 2.6);
        q.lineTo(c[0] + COS(a) * r * s, c[1] + SIN(a) * r * s * 0.55);
      }
      q.closePath();
      q.lineWidth = 6 * this.k;
      q.strokeStyle = BLACK;
      q.stroke();
      q.fillStyle = GUM;
      q.fill();
      this.line([c[0] - 0.24 * s, c[1] + 0.1 * s], [c[0] - 0.14 * s, c[1] + 0.13 * s], '#ffd0de', 4 * this.k);
    },
    // a ring of rope at a height, front half or whole
    hoop(x, y, r, z, color, w, from = 0, to = 7) {
      const q = this.x,
        c = this.see(x, y, z),
        e = this.see(x, y + r, z),
        ry = Math.abs(c[1] - e[1]);
      for (const [col, k] of [
        [BLACK, w + 4.6],
        [color, w],
      ]) {
        q.strokeStyle = col;
        q.lineWidth = k * this.k;
        q.lineCap = 'round';
        q.beginPath();
        q.ellipse(c[0], c[1], r * c[2], ry, 0, from, to);
        q.stroke();
      }
    },
  });

  // who lies on his back is the same man, tipped over. Who is a balloon is something else
  const body0 = View.body,
    soldier0 = View.soldier;
  View.body = function (o, W, f) {
    if (!f || !(o.down > W.t) || o.dead) return body0.call(this, o, W, f);
    const e = Math.min(1, (W.t - o.downT) / 0.14, (o.down - W.t) / 0.2),
      p = Object.assign(Object.create(Object.getPrototypeOf(o)), o, { dead: W.t - 0.34 * Math.max(0.01, e), fall: o.downA || 0 });
    return body0.call(this, p, W, p);
  };
  View.soldier = function (o, W, side, mine) {
    if (!mine && !o.dead && o.blown && o.air > W.t) return this.blimp(o, W, side);
    return soldier0.call(this, o, W, side, mine);
  };

  V.GUNS.push(({ P, back, z, len, ids, W, out }) => {
    if (ids.includes('balloon')) out.push(['red', P(len + 0.1 - back, 0, z), P(len + 0.12 - back, 0, z + 0.02), 0.3 + 0.05 * SIN(W.t * 9)]);
    if (ids.includes('pickpocket'))
      out.push(
        ['steel', P(len - 0.2 - back, 0.06, z - 0.1), P(len + 0.18 - back, 0.06, z - 0.08), 0.05],
        ['skin', P(len + 0.2 - back, 0.06, z - 0.08), P(len + 0.3 - back, 0.06, z - 0.06), 0.13],
      );
    if (ids.includes('cardboard-double')) out.push(['wood', P(-0.3, 0, 0.8), P(-0.3, 0, 1.36), 0.36]); // the next one, folded on his back
    if (ids.includes('whip')) out.push(['wood', P(0.42 - back, 0, z), P(len - 0.04 - back, 0, z), 0.11]);
    if (ids.includes('smg-banana')) out.push(['belt', P(0.32 - back, 0.0, z - 0.05), P(0.36 - back, 0.02, z - 0.3), 0.09]);
  });

  const rope = '#e8c98c',
    PARTY = [GOLD, '#f58fb0', '#7fd8ff', '#ff6b4a', '#7bd35c', '#ffffff'];
  V.MORE.push({
    low(W, o, T) {
      const t = W.t,
        age = t - o.t;
      if (o.kind === 'cardboard' && W.g.cardFires) {
        // a string from your trigger to his
        const m = W.me;
        this.cord(sag([m.x, m.y, 1], [o.x, o.y, 1], 8, 0.5), WHITE, 2, 3);
      }
      if (o.kind === 'banana' && o.k >= 1) this.fade((14 - age) * 2, () => this.peelAt(o.x, o.y, o.a, 0.03, 1.5));
      if (o.kind === 'domino') {
        const f = o.f;
        this.fade(0.9, () =>
          this.streak([o.x, o.y], [lerp(o.x, f.x, Math.min(1, age / 0.2)), lerp(o.y, f.y, Math.min(1, age / 0.2))], 0.1, WHITE, 5),
        );
      }
      if (o.kind === 'gumpair') {
        const [a, b] = o.two;
        for (const f of [a, b]) this.splat(f.x, f.y);
      }
    },
    stand(W, o, T, all) {
      if (o.kind === 'cardboard') all.push([o.y, () => this.paperMan(W, o)]);
      if (o.kind === 'gumpair') {
        const [a, b] = o.two;
        all.push([
          Math.min(a.y, b.y) - 0.01,
          () => {
            const w = 15 + SIN(W.t * 11) * 1.6;
            this.cord(sag([a.x, a.y, 0.95], [b.x, b.y, 0.95], 8, 0.14), GUM, w, 5);
            this.cord(sag([a.x - 0.03, a.y, 1.02], [b.x - 0.03, b.y, 1.02], 8, 0.14), '#ffd0de', w * 0.3, 0);
            for (const f of [a, b]) this.dot(f.x, f.y - 0.12, 0.95, 0.17, GUM, 2.6);
          },
        ]);
      }
    },
    high(W, o, T) {
      const t = W.t,
        age = t - o.t;
      if (o.kind === 'banana' && o.k < 1) {
        // the magazine turns over in the air and opens like a flower
        const z = 0.9 + SIN(o.k * PI) * 1.1 - o.k * 0.8,
          a = t * 19;
        const p = [-1, -0.5, 0, 0.5, 1].map((u) => [
          o.x + COS(a) * u * 0.34 - SIN(a) * (0.16 - u * u * 0.2),
          o.y + SIN(a) * u * 0.34 + COS(a) * (0.16 - u * u * 0.2),
          z,
        ]);
        this.cord(p, '#ffc928', 16, 6);
        this.cord(p.slice(1, 4), '#fff0a8', 4, 0);
        this.dot(p[4][0], p[4][1], z, 0.06, '#7a4a28', 2.4);
      }
      if (o.kind === 'bag') {
        const p = o.to,
          k = Math.min(1, age / 0.42),
          c = this.see(lerp(o.x, p.x, k), lerp(o.y, p.y, k), 1.2 + SIN(k * PI) * 0.9),
          s = 0.19 * c[2],
          a = -0.4 + k * 1.2,
          m = (x, y) => [c[0] + (x * COS(a) - y * SIN(a)) * s, c[1] + (x * SIN(a) + y * COS(a)) * s];
        for (const x of [-0.45, 0.35]) {
          this.line(m(x, -1.1), m(x, -1.7), BLACK, 0.5 * s + 4 * this.k);
          this.line(m(x, -1.1), m(x, -1.7), GOLD, 0.5 * s);
        }
        this.poly(
          [m(-1, -1.1), m(-0.6, -1.35), m(-0.2, -1.1), m(0.2, -1.35), m(0.6, -1.1), m(1, -1.35), m(0.9, 1.1), m(-0.9, 1.1)],
          BAG[0],
          BLACK,
          4.6,
        );
        this.line(m(-0.45, -0.7), m(-0.5, 0.8), BAG[1], 2.4 * this.k);
        this.line(m(0.5, -0.7), m(0.5, 0.8), BAG[1], 2.4 * this.k);
      }
      if (o.kind === 'whip' && o.pts.length > 1) {
        const k = o.off ? Math.min(1, (t - o.off) / 0.2) : 0,
          p = soften(soften(o.pts)),
          n = p.length,
          z = 1.2 - k * 1.1,
          fat = o.fat ? 1.5 : 1;
        this.fade(1 - k * k, () => {
          this.fade(0.22, () => this.path(p, 0.02, BLACK, 7));
          // thin at your hand, thick at the end
          for (const [col, add] of [
            [BLACK, 4.6],
            [T.shot, 0],
          ])
            for (let i = 1; i < n; i++) {
              const a = this.see(p[i - 1][0], p[i - 1][1], z),
                b = this.see(p[i][0], p[i][1], z);
              this.line(a, b, col, ((4 + 5 * (i / n) * (i / n)) * fat + add) * this.k);
            }
          // the rounds on it run outwards
          const s = (t * 9) % 1;
          for (let i = (1 - s) * 7; i < n - 1; i += 7) {
            const j = Math.max(0, Math.floor(i)),
              u = i - j,
              a = p[j],
              b = p[Math.min(n - 1, j + 1)],
              x = lerp(a[0], b[0], u),
              y = lerp(a[1], b[1], u),
              l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
              h = 0.12 + 0.08 * (i / n);
            this.streak(
              [x - ((b[0] - a[0]) / l) * h, y - ((b[1] - a[1]) / l) * h],
              [x + ((b[0] - a[0]) / l) * h, y + ((b[1] - a[1]) / l) * h],
              z,
              '#fff3b8',
              (6 + 4 * (i / n)) * fat,
            );
          }
          const e = this.see(p[n - 1][0], p[n - 1][1], z);
          this.star(e[0], e[1], 19 * fat * this.k, 6, '#fff', BLACK, t * 15, 0.42, 2.8);
          if (o.cracks)
            for (const c of o.cracks) {
              // the bump on its way out
              const j = Math.min(n - 1, Math.round(((t - c.t) / Math.max(0.01, c.at - c.t)) * (n - 1))),
                q = this.see(p[j][0], p[j][1], z);
              this.star(q[0], q[1], 24 * this.k, 7, GOLD, BLACK, t * 20, 0.5, 3);
            }
        });
      }
      if (o.kind === 'noose' && o.now) {
        const m = W.me,
          tight = !!o.tight;
        if (tight && !o.had.size) return;
        this.fade(tight ? (W.g.whipLasso[2] - (t - o.tight)) * 4 : 1, () => {
          const a = Math.atan2(m.y - o.y, m.x - o.x);
          this.cord(sag([m.x, m.y, 1.1], [o.x + COS(a) * o.now, o.y + SIN(a) * o.now, 0.75], 8, tight ? 0.02 : 0.35), rope, 5, 4.4);
          this.hoop(o.x, o.y, o.now + (tight ? 0.2 : 0), 0.75, rope, 7);
          if (tight) for (const z of [0.95, 1.15]) this.hoop(o.x, o.y, o.now + 0.18, z, rope, 7, 0, PI);
        });
      }
    },
    foe(W, f) {
      const t = W.t;
      if (f.dead) return;
      if (f.kite && f.blown) {
        const m = W.me,
          a = m.aim,
          z = (f.z || 0) + 0.35;
        if (f.kite === 1) this.cord(sag([m.x + COS(a) * 0.72, m.y + SIN(a) * 0.72, 1.22], [f.x, f.y, z + 0.05], 8, 0.12), WHITE, 3, 4);
        else
          for (let i = 1; i < 6; i++)
            this.dot(
              f.x - COS(W.trick.kite ? W.trick.kite.a : 0) * i * 0.34,
              f.y - SIN(W.trick.kite ? W.trick.kite.a : 0) * i * 0.34 + SIN(t * 30 + i) * 0.1,
              z + 0.6,
              0.17 - i * 0.02,
              WHITE,
              2,
            );
      }
      if (f.gum > t) {
        // both boots in it, and threads up to his knees
        this.splat(f.x, f.y);
        for (const [x, z] of [
          [-0.2, 0.5],
          [-0.07, 0.38],
          [0.09, 0.44],
          [0.21, 0.52],
        ])
          this.cord(
            [
              [f.x + x * 1.5, f.y - 0.06, 0.02],
              [f.x + x * 0.75, f.y - 0.04, z * 0.55],
              [f.x + x * 0.8 + SIN(t * 9 + x * 9) * 0.02, f.y - 0.02, z],
            ],
            GUM,
            5,
            3.4,
          );
      }
      if (f.cans > t && f.canP) {
        const d = [COS(f.dir), SIN(f.dir)],
          b = [f.x - d[0] * 0.12, f.y - d[1] * 0.12, (f.z || 0) + 0.85],
          jump = f.v > 0.5;
        f.canP.forEach((p, i) => {
          const z = 0.12 + (jump ? Math.abs(SIN(t * 13 + i * 2)) * 0.2 : 0);
          this.cord(sag(b, [p[0], p[1], z], 6, 0.12), WHITE, 1.8, 2.6);
          this.tin(p[0], p[1], z, Math.atan2(p[1] - f.y, p[0] - f.x) + (jump ? SIN(t * 11 + i) * 0.5 : 0), ['#e0301e', '#ffcf3a', '#7bd35c'][i]);
        });
        if (t - (f.clatT || -9) < 0.22) for (const r of [0.3, 0.46]) this.hoop(f.canP[1][0], f.canP[1][1], r + (t - f.clatT), 0.1, '#fff', 2.6);
      }
      if (f.broke > t && W.g.pickpocket) {
        // his pockets, inside out
        const s = [-SIN(f.dir), COS(f.dir)];
        for (const k of [1, -1])
          this.cord(
            [
              [f.x + s[0] * 0.2 * k, f.y + s[1] * 0.2 * k, 0.86],
              [f.x + s[0] * 0.33 * k, f.y + s[1] * 0.33 * k, 0.7],
            ],
            '#fff',
            11,
            4.6,
          );
      }
      if (f.party > t) {
        // a paper hat over the helmet
        const w = SIN(t * 9 + f.id) * 0.05,
          up = f.blown && f.air > t ? (f.z || 0) + 0.2 : f.down > t ? -0.9 : 0,
          p = (x, z) => this.see(f.x + x + w * (z - 1.6), f.y, z + up);
        const [a, b, c] = [p(-0.17, 1.68), p(0.17, 1.68), p(0.02, 2.22)];
        this.poly([a, b, c], GOLD, BLACK, 5);
        this.line([lerp(a[0], c[0], 0.4), lerp(a[1], c[1], 0.4)], [lerp(b[0], c[0], 0.25), lerp(b[1], c[1], 0.25)], RED, 5 * this.k);
        this.dot(f.x + 0.02 + w * 0.6, f.y, 2.24 + up, 0.06, '#f58fb0', 2.2);
      }
      if (f.bare > t) {
        // his gun, over there
        const a = f.bareA,
          x = f.x + COS(a) * 0.95,
          y = f.y + SIN(a) * 0.95,
          k = Math.min(1, (t - (f.bareT || 0)) / 0.3),
          b = a * 2 + (1 - k) * 12;
        this.streak(
          [lerp(f.x, x, k) - COS(b) * 0.32, lerp(f.y, y, k) - SIN(b) * 0.32],
          [lerp(f.x, x, k) + COS(b) * 0.38, lerp(f.y, y, k) + SIN(b) * 0.38],
          0.05 + SIN(k * PI) * 0.9,
          '#4a4e55',
          7,
          STEEL,
        );
      }
      if (f.quiz > t && !(f.air > t)) {
        const s = Math.min(1, (t - (f.quizT || 0)) / 0.09),
          c = this.see(f.x, f.y, 2.12);
        this.text('?', c[0] + SIN(t * 5) * 3 * this.k, c[1], 66 * s + 1, GOLD, BLACK, 'center', 'Bangers, Impact, sans-serif', 400);
      }
    },
    fx(W, e, T) {
      const age = W.t - e.t;
      switch (e.kind) {
        case 'balloonpop': {
          if (age > 0.75) return;
          const S = TEAM[W.foeSide || 'allies'],
            k = ease(Math.min(1, age / 0.4));
          if (age < 0.22) this.fade(1 - age * 4.5, () => this.hoop(e.x, e.y, 0.5 + age * 9, 1.2, '#fff', 8));
          // rags of him, and his helmet, straight up
          for (let i = 0; i < 9; i++) {
            const a = i * 0.7 + e.t * 7,
              d = (0.5 + (i % 3) * 0.42) * k * 1.9,
              c = this.see(e.x + COS(a) * d, e.y + SIN(a) * d, Math.max(0.05, 1.7 + k * 0.5 - age * age * 5 + (i % 2) * 0.2)),
              s = (0.2 - 0.05 * (i % 3)) * c[2],
              b = a * 3 + age * 9;
            this.fade((0.75 - age) * 5, () =>
              this.poly(
                [
                  [c[0] + COS(b) * s, c[1] + SIN(b) * s],
                  [c[0] + COS(b + 1.4) * s * 0.5, c[1] + SIN(b + 1.4) * s * 0.5],
                  [c[0] + COS(b + 2.7) * s * 1.1, c[1] + SIN(b + 2.7) * s * 1.1],
                  [c[0] + COS(b + 4.4) * s * 0.6, c[1] + SIN(b + 4.4) * s * 0.6],
                ],
                i % 3 ? S.coat : S.light,
                BLACK,
                4.4,
              ),
            );
          }
          const h = this.see(e.x, e.y, 2.3 + age * 6 - age * age * 9),
            a = age * 13;
          this.line(
            [h[0] - COS(a) * 12 * this.k, h[1] - SIN(a) * 12 * this.k],
            [h[0] + COS(a) * 12 * this.k, h[1] + SIN(a) * 12 * this.k],
            BLACK,
            34 * this.k,
          );
          this.line(
            [h[0] - COS(a) * 12 * this.k, h[1] - SIN(a) * 12 * this.k],
            [h[0] + COS(a) * 12 * this.k, h[1] + SIN(a) * 12 * this.k],
            S.dark,
            25 * this.k,
          );
          break;
        }
        case 'air': {
          // a gust from the pop into the next one
          if (age > 0.5) return;
          const k = age / 0.5,
            f = e.f;
          for (const s of [-0.18, 0, 0.18]) {
            const a = [lerp(e.a[0], f.x, Math.max(0, k * 1.3 - 0.35)), lerp(e.a[1], f.y, Math.max(0, k * 1.3 - 0.35)) + s],
              b = [lerp(e.a[0], f.x, Math.min(1, k * 1.3)), lerp(e.a[1], f.y, Math.min(1, k * 1.3)) + s];
            this.streak(a, b, 1.1, '#fff', 7);
          }
          break;
        }
        case 'confetti': {
          if (age > 2) return;
          const k = ease(Math.min(1, age / 0.55));
          this.fade((2 - age) * 1.6, () => {
            for (let i = 0; i < 64; i++) {
              const a = i * 2.4 + e.t,
                d = e.r * Math.sqrt((i + 1) / 64) * k,
                z = Math.max(0.02, 1.9 + (i % 5) * 0.28 - age * (0.9 + (i % 4) * 0.35)),
                c = this.see(e.x + COS(a) * d + SIN(age * 4 + i) * 0.12, e.y + SIN(a) * d, z),
                s = (8 + (i % 3) * 2.4) * this.k,
                b = i + (z > 0.03 ? age * (5 + (i % 4)) : 0),
                u = 0.35 + 0.65 * Math.abs(COS(i + (z > 0.03 ? age * 8 : 0)));
              this.poly(
                [
                  [-1, -0.62 * u],
                  [1, -0.62 * u],
                  [1, 0.62 * u],
                  [-1, 0.62 * u],
                ].map(([x, y]) => [c[0] + (x * COS(b) - y * SIN(b)) * s, c[1] + (x * SIN(b) + y * COS(b)) * s]),
                PARTY[i % PARTY.length],
                BLACK,
                2,
              );
            }
          });
          break;
        }
        case 'steal': {
          // from his pocket to yours
          const life = e.rain ? 0.7 : 0.36;
          for (let i = 0; i < e.n; i++) {
            const k = (age - i * 0.05) / life;
            if (k < 0 || k > 1) continue;
            const u = e.rain ? Math.max(0, k * 1.5 - 0.5) : k,
              a = i * 1.05 + e.t * 5,
              out = e.rain ? ease(Math.min(1, k * 2.4)) * 1.1 * (1 - u) : 0,
              x = lerp(e.x, W.me.x, u) + COS(a) * out + (e.rain ? 0 : (i - (e.n - 1) / 2) * 0.26 * SIN(k * PI)),
              y = lerp(e.y, W.me.y, u) + SIN(a) * out,
              z = 1.1 + SIN(k * PI) * (e.rain ? 1.1 : 0.75),
              b = age * 20 + i;
            this.streak([x - COS(b) * 0.15, y - SIN(b) * 0.15], [x + COS(b) * 0.15, y + SIN(b) * 0.15], z, GOLD, 10.5, '#fff0a8');
          }
          break;
        }
        case 'cardbreak':
          if (age < 0.7)
            this.fade((0.7 - age) * 4, () => {
              for (let i = 0; i < 9; i++) {
                const a = i * 0.7 + e.t * 3,
                  d = (0.3 + (i % 4) * 0.3) * ease(Math.min(1, age / 0.4)) * 1.5,
                  c = this.see(e.x + COS(a) * d, e.y + SIN(a) * d, Math.max(0.03, 0.5 + (i % 3) * 0.5 + age * 1.5 - age * age * 7)),
                  s = (0.24 - (i % 3) * 0.05) * c[2],
                  b = a + age * (6 + i);
                this.poly(
                  [0, 1.3, 2.9, 4.6].map((v, j) => [c[0] + COS(b + v) * s * (j % 2 ? 0.6 : 1), c[1] + SIN(b + v) * s * (j % 2 ? 0.6 : 1)]),
                  i % 3 ? CARD[0] : T.coat,
                  BLACK,
                  4,
                );
              }
            });
          break;
        case 'tada':
          if (age < 0.6) {
            for (const [x, y] of [e.a, e.b])
              for (let i = 0; i < 7; i++) {
                const a = i * 0.9,
                  d = 0.25 + ease(Math.min(1, age / 0.35)) * 0.55;
                this.fade((0.6 - age) * 3, () => this.dot(x + COS(a) * d, y + SIN(a) * d, 0.35 + (i % 3) * 0.45, 0.24 * (1 - age), '#fff', 2.8));
              }
            this.fade((0.5 - age) * 3, () => this.cord(sag([...e.a, 1.2], [...e.b, 1.2], 10, -1), GOLD, 7, 5));
            for (const [x, y] of [e.a, e.b])
              for (let i = 0; i < 4; i++) {
                const c = this.see(x + COS(i * 1.57 + age * 4) * (0.5 + age), y + SIN(i * 1.57 + age * 4) * (0.5 + age), 1.6 + age);
                this.star(c[0], c[1], 13 * this.k, 5, GOLD, BLACK, age * 8, 0.42, 2);
              }
          }
          break;
        case 'tip':
          if (age < 0.1) {
            const c = this.see(e.x, e.y, 1.2);
            this.star(c[0], c[1], 34 * this.k * (1 - age * 4), 7, GOLD, BLACK, e.t * 9, 0.45, 3);
          }
          break;
        case 'crack':
          if (age < 0.42) {
            const k = ease(age / 0.42),
              c = this.see(e.x, e.y, 1.1);
            this.fade(1.2 - k, () => {
              this.hoop(e.x, e.y, e.r * (0.5 + k * 0.9), 1.1, '#fff', 7 * (1 - k) + 1);
              for (let i = 0; i < 8; i++) {
                const a = i * 0.785 + e.t,
                  r0 = (0.5 + k) * e.r * c[2],
                  r2 = r0 + 26 * this.k * (1 - k);
                this.line([c[0] + COS(a) * r0, c[1] + SIN(a) * r0 * 0.7], [c[0] + COS(a) * r2, c[1] + SIN(a) * r2 * 0.7], BLACK, 5 * this.k);
              }
            });
          }
          break;
        case 'skip':
          if (age < 0.4) {
            const k = ease(age / 0.4);
            this.fade(1.3 - k, () => {
              this.hoop(e.x, e.y, 0.6 + (e.r - 0.6) * k, 0.18, T.shot, 9 * (1 - k * 0.5));
              this.hoop(e.x, e.y, (0.6 + (e.r - 0.6) * k) * 0.7, 0.18, '#fff', 4, age * 30, age * 30 + 2.4);
            });
          }
          break;
        case 'dust':
          if (age < 0.34) {
            const c = this.see(e.x, e.y, 0.05);
            if (age < 0.1) this.star(c[0], c[1], 20 * this.k, 5, '#fff', BLACK, e.t * 9, 0.4, 2.4);
            this.fade((0.34 - age) * 4, () => {
              for (let i = 0; i < 3; i++)
                this.dot(e.x + (i - 1) * (0.1 + age * 0.6), e.y, 0.08 + age * (1.2 + (i % 2)), 0.11 * (1 - age), '#d8c49a', 2.2);
            });
          }
          break;
        case 'skid':
          if (age < 1.3)
            this.fade((1.3 - age) * 1.6, () => {
              const l = Math.max(0.1, Math.min(1, age / 0.16) * e.l - 1), // up to his boots
                s = [-SIN(e.a) * 0.13, COS(e.a) * 0.13];
              for (const k of [1, -1])
                this.path(
                  [
                    [e.x + s[0] * k, e.y + s[1] * k],
                    [e.x + s[0] * k + COS(e.a) * l, e.y + s[1] * k + SIN(e.a) * l],
                  ],
                  0.02,
                  '#ffe07a',
                  7,
                  4,
                );
            });
          break;
        case 'five':
          if (age < 0.5) {
            // two arms meet in the middle
            const k = age < 0.12 ? age / 0.12 : Math.max(0, 1 - (age - 0.2) / 0.3),
              m = [(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2, 1.85],
              c = this.see(...m);
            if (age > 0.08 && age < 0.34) this.star(c[0], c[1], 62 * this.k * (1.2 - age * 2), 10, GOLD, BLACK, 1, 0.55, 5);
            for (const p of [e.a, e.b]) {
              const x = lerp(p[0], m[0], 0.92 * k),
                y = lerp(p[1], m[1], 0.92 * k),
                z = lerp(1.25, 1.85, k);
              this.cord(
                [
                  [p[0], p[1], 1.25],
                  [x, y, z],
                ],
                T.coat,
                14,
                5,
              );
              this.dot(x, y, z, 0.11, SKIN, 3);
            }
          }
          break;
      }
    },
  });
})(typeof self !== 'undefined' ? self : globalThis);
