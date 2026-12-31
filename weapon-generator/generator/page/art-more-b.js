// Draws two guns of round 2, the assault rifle and the pistol, with all their parts, and the pictures on their cards.
// Same rules as art.js: a gun is a list of shapes from back to front, x runs from the butt to the muzzle, and the sheet is mirrored at the end.
(function (root) {
  const A = root.ART || (typeof require !== 'undefined' && require('./art.js')),
    { C, Y, INK, PALE, PALE2, r1, box, disc, poly, star, bolt, guard, faction, crown, ln, fill, me, foe, wall, zig, chev, man, cone, clock, rnd } =
      A.KIT;
  const PAPER = ['#e6ddc8', '#c9bda2', '#ffffff'], // the paper colour of the walls on the cards
    BLACK = ['#1d2126', '#101317', '#56616d'], // the ink double
    HOLE = '#1d2126',
    ICE = '#bfeaff',
    PLUM = C.empire[2];

  // ---- small tools
  // the same path somewhere else: moved to x, y, k times as big, turned by deg
  const move = (d, x, y, k = 1, deg = 0) => {
    const a = (deg * Math.PI) / 180,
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
  // pin = the point of the small drawing that lands on x, y
  const stamp = (S, x, y, k, deg, draw, tone, pin = [0, 0]) => {
    const T = new S.constructor(),
      a = (deg * Math.PI) / 180;
    draw(T);
    x -= k * (pin[0] * Math.cos(a) - pin[1] * Math.sin(a));
    y -= k * (pin[0] * Math.sin(a) + pin[1] * Math.cos(a));
    for (const s of T.s) {
      const o = { ...s };
      for (const n of ['d', 'low', 'top', 'line']) if (s[n]) o[n] = move(s[n], x, y, k, deg);
      if (s.line) o.w = Math.max(1.4, s.w * Math.min(1, k * 1.25));
      if (tone) tone(o);
      S.s.push(o);
    }
  };
  // a smooth line through points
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
  // a body along a line f(t), w(t) is half its thickness
  const tube = (S, by, f, w, c, n = 22) => {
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
  // a round-ended bar from one point to another: fingers, bones, drops
  const pill = (x1, y1, x2, y2, w) => {
    const l = Math.hypot(x2 - x1, y2 - y1) || 1,
      a = (-(y2 - y1) / l) * (w / 2),
      b = ((x2 - x1) / l) * (w / 2);
    return `M${r1(x1 - a)} ${r1(y1 - b)}L${r1(x2 - a)} ${r1(y2 - b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x2 + a)} ${r1(y2 + b)}L${r1(x1 + a)} ${r1(y1 + b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x1 - a)} ${r1(y1 - b)}z`;
  };
  // a round, nose forward: o is its middle, l its length, w its thickness
  const round = (S, by, x, y, l, w, deg, c = 'sun') =>
    stamp(S, x, y, 1, deg, (T) => {
      T.put(
        by,
        `M${-l / 2} ${-w / 2}L${l * 0.12} ${-w / 2}Q${l * 0.42} ${-w * 0.4} ${l / 2} 0Q${l * 0.42} ${w * 0.4} ${l * 0.12} ${w / 2}L${-l / 2} ${w / 2}z`,
        c,
        {
          low: `M${-l / 2} ${w * 0.12}L${l * 0.44} ${w * 0.12}Q${l * 0.36} ${w * 0.42} ${l * 0.12} ${w / 2}L${-l / 2} ${w / 2}z`,
        },
      );
      T.put(by, poly([-l / 2 - 1, -w / 2 - 0.6], [-l * 0.3, -w / 2 - 0.6], [-l * 0.3, w / 2 + 0.6], [-l / 2 - 1, w / 2 + 0.6]), 'brass');
    });

  // ---------------------------------------------------------------- the assault rifle
  // three feathers and a brass joint: whatever has it loads while you run
  const wing = (S, by, x, y, k, deg) =>
    stamp(S, x, y, k, deg, (T) => {
      for (const [a, b, q, w] of [
        [-58, -20, -30, -26],
        [-62, -2, -32, -10],
        [-52, 15, -26, 6],
      ])
        T.put(by, `M4 -8Q${q} ${w} ${a} ${b}Q${a + 12} ${b + 12} ${a + 26} ${b + 11}Q${q + 16} ${b + 14} 6 8z`, 'glass', {
          low: `M4 2Q${q} ${w + 14} ${a + 4} ${b + 5}Q${a + 12} ${b + 12} ${a + 26} ${b + 11}Q${q + 16} ${b + 14} 6 8z`,
        });
      T.ball(by, 4, 0, 8, 'brass');
    });
  // a lamp that blinks
  const lamp = (S, by, x, y, r, c = 'shell') => {
    S.put(by, star(x, y, r * 2, r * 1.15, 8), 'sun');
    S.ball(by, x, y, r, c);
  };

  A.DRAW.assault = (S, has, side, F) => {
    const snake = has('snake'),
      swarm = has('swarm'),
      bomb = has('leftovers'),
      ink = has('ink-shadow'),
      under = has('ar-under'),
      big = has('ar-big-curve'),
      end = swarm ? 412 : 446;
    const front = (T) => {
      // barrel and muzzle, then the gas tube, the wooden handguard and the ring sight
      T.bar('', 336, 60, end - 336, 10, 'steel');
      if (!swarm) T.put('', poly([end - 22, 58], [end, 54], [end, 76], [end - 22, 72]), 'dark').ink('', `M${end - 14} 61v8M${end - 7} 60v10`, 2.4);
      T.bar('', 258, 45, 108, 10, 'steel', 3);
      for (let i = 0; i < 4; i++) T.put('', disc(282 + i * 18, 50, 2.2), HOLE);
      T.put('', 'M262 57L338 57Q352 57 352 68Q350 79 338 82L262 82z', 'wood', {
        low: 'M262 74L351 72Q348 80 338 82L262 82z',
        top: poly([268, 60], [338, 60], [342, 62.5], [268, 62.5]),
      });
      for (let i = 0; i < 3; i++) T.put('', move(box(-3, -8, 6, 14, 3), 286 + i * 20, 71, 1, 14), 'dark');
      T.put('', disc(371, 35, 9) + disc(371, 35, 4.5), 'dark', { even: 1 });
      T.put('', poly([360, 43], [380, 43], [386, 56], [386, 74], [360, 74]), 'dark');
    };
    // a black copy of the front of the gun, turned around the receiver. A slim one is only the barrel
    const cast = (by, x, y, deg, k = 1, slim = 0) =>
      stamp(S, x, y, k, deg, (T) =>
        T.put(
          by,
          slim
            ? 'M0 -6L166 -6L188 -11L188 11L166 6L0 6z'
            : 'M0 -17L100 -17L104 -20L120 -20L127 -5L166 -5L188 -11L188 14L166 8L128 8L126 14L96 14Q90 22 78 22L0 22z',
          BLACK,
          { top: slim ? 'M6 -3L164 -3L164 -1L6 -1z' : 'M8 -13L99 -13L99 -10L8 -10zM130 -2L164 -2L164 0L130 0zM8 0L82 0L86 3L8 3z' },
        ),
      );
    // ink that runs down from an edge: list = [where, how long, how wide]
    const drip = (by, x0, x1, y, list) => {
      let d = `M${x0} ${y - 5}L${x1} ${y - 5}L${x1} ${y}`,
        at = x1;
      for (const [x, l, w] of list.slice().reverse()) {
        d += `Q${(at + x + w) / 2} ${y + 1} ${x + w} ${y + 5}L${x + w} ${y + l}A${w} ${w} 0 0 1 ${x - w} ${y + l}L${x - w} ${y + 5}`;
        at = x - w;
      }
      S.put(by, d + `Q${(at + x0) / 2} ${y + 1} ${x0} ${y}z`, BLACK, {
        top: list.map(([x, l, w]) => pill(x - w * 0.3, y + 5, x - w * 0.3, y + Math.max(6, l - 2), 1.8)).join(''),
      });
    };

    // ---- behind the gun
    if (has('tail-first')) {
      // the tail comes out of the back and ends in the rounds that joined it
      const f = through([
        [142, 64],
        [122, 50],
        [106, 34],
        [90, 22],
      ]);
      tube(S, 'tail-first', f, (t) => 11 - 3 * t, 'brass');
      for (const t of [0.3, 0.52, 0.76]) S.put('tail-first', move(poly([-6, 0], [0, -4.5], [6, 0], [0, 4.5]), ...f(t), 1, 45), 'walnut');
      round(S, 'tail-first', 79, 20, 22, 13, 192);
      round(S, 'tail-first', 58, 21, 20, 12, 168);
      round(S, 'tail-first', 40, 28, 18, 11, 146);
      S.mark('tail-first', 62, 20);
    }
    if (ink && !has('crossed-fire')) {
      if (has('three-shadows')) {
        cast('three-shadows', 256, 22, 0, 0.62);
        cast('three-shadows', 256, 35, 0, 0.8);
        cast('ink-shadow', 262, 48, 0, 0.98);
        S.mark('three-shadows', 340, 18).mark('ink-shadow', 296, 40);
      } else {
        const look = has('shadow-looks-along');
        cast('ink-shadow', look ? 260 : 268, 36, look ? -3 : 0);
        if (look) {
          // the shadow has a head, and it looks where you point
          S.put('shadow-looks-along', 'M410 29Q411 9 432 9Q454 10 455 31Q453 50 434 51Q412 50 410 29z', BLACK, {
            top: 'M418 20Q422 13 432 13L432 15.500Q425 16 420.500 22z',
          });
          S.put('shadow-looks-along', 'M420 27L436 32Q437 43 429 43Q420 41 420 27z', 'sun').put(
            'shadow-looks-along',
            'M441 33L453.500 26Q455 41 447 43Q441 42 441 33z',
            'sun',
          );
          S.put('shadow-looks-along', disc(431.5, 36, 2.6), HOLE)
            .put('shadow-looks-along', disc(449.5, 35.5, 2.3), HOLE)
            .mark('shadow-looks-along', 432, 20);
        }
        S.mark('ink-shadow', 320, 26);
      }
    }
    // stock with a flat toe
    S.put('', 'M22 60L124 52L136 54L136 77L112 81Q96 86 92 104L86 110L34 121L24 116z', 'wood', {
      low: 'M24 104L82 94Q90 74 112 69L136 66L136 77L112 81Q96 86 92 104L86 110L34 121L24 116z',
      top: poly([34, 63], [122, 55.5], [122, 58.5], [34, 67]),
    });
    S.put('', poly([12, 57], [25, 58], [27, 121], [17, 123]), 'dark');
    if (has('ar-legs')) {
      // two legs with boots under the barrel
      const x = swarm ? 382 : 388;
      for (const a of [x - 14, x + 26]) {
        S.put('ar-legs', pill(x, 76, a, 142, 8), 'steel');
        S.put('ar-legs', `M${a - 6} 138L${a + 6} 138L${a + 7} 147L${a + 17} 150Q${a + 20} 157 ${a + 14} 157L${a - 7} 157z`, 'sun', {
          low: poly([a - 7, 152], [a + 18, 152], [a + 16, 157], [a - 7, 157]),
        });
      }
      S.bar('ar-legs', x - 9, 69, 18, 12, 'dark').mark('ar-legs', x + 14, 118);
    }
    if (!snake) front(S);
    if (snake) {
      const two = has('two-heads'),
        coil = has('coils-up'),
        ease = (t) => (t < 0.45 ? 0 : (1 - Math.cos(((t - 0.45) / 0.55) * Math.PI)) / 2),
        base = (t) => 66 - 11 * Math.sin(3 * Math.PI * t) * (1 - Math.pow(t, 5)),
        body = (t) => [256 + 150 * t, base(t) + (two ? 16 * ease(t) : 0)],
        by = coil ? 'coils-up' : 'snake';
      const scales = (id, f, list) => {
        for (const t of list) {
          const [x, y] = f(t),
            [p, q] = f(t + 0.01);
          S.put(id, move(poly([-8, 0], [0, -6], [8, 0], [0, 6]), x, y, 1, (Math.atan2(q - y, p - x) * 180) / Math.PI), 'walnut');
        }
      };
      const head = (id, x, y, k, deg) =>
        stamp(S, x, y, k, deg, (T) => {
          T.put(id, 'M4 -8L46 -14L46 22L8 14z', 'shell');
          T.bar(id, 6, -5, 22, 12, 'dark', 3);
          T.put(id, poly([26, 6], [48, 5], [62, -3], [56, 6], [64, 15], [48, 11], [26, 12]), 'soviets');
          T.put(id, 'M-10 9Q6 8 16 9L42 20Q50 26 42 30Q14 32 -10 13z', 'brass', { low: 'M-6 13Q14 26 46 25Q46 29 42 30Q14 32 -10 13z' });
          T.put(id, poly([33, 17], [38, 7], [42, 20]), 'glass');
          T.put(id, 'M-12 -13Q0 -28 22 -27Q42 -26 53 -16Q58 -8 48 -6Q28 -6 14 5Q2 13 -12 14Q-22 0 -12 -13z', 'brass', {
            low: 'M-12 4Q8 4 20 -6Q34 -13 55 -12Q55 -7 48 -6Q28 -6 14 5Q2 13 -12 13z',
          });
          T.put(id, poly([36, -7], [46, -8], [43, 7]), 'glass').put(id, poly([24, -4], [32, -7], [30, 5]), 'glass');
          T.put(id, disc(19, -15, 6.5), 'sun')
            .ink(id, 'M20 -19v8', 3)
            .ink(id, 'M8 -23L27 -19', 3.4);
          T.ink(id, 'M47 -14l1 1', 2.6);
        });
      if (coil) {
        // the body lies in a ring, with lines of speed around it
        S.bar('', 256, 60, 30, 12, 'steel');
        tube(
          S,
          'snake',
          (t) => [328 + 74 * t, 84 - 18 * t],
          (t) => 11,
          'brass',
        );
        const f = (t) => {
          const a = 1.1 + t * Math.PI * 3.6,
            r = 37 - 27 * t;
          return [312 + r * Math.cos(a), 68 + r * Math.sin(a)];
        };
        S.put(by, disc(312, 68, 40), 'walnut');
        tube(S, by, f, (t) => 8.5 - 2.5 * t, 'brass', 48);
        scales(by, f, [0.05, 0.14, 0.23, 0.32, 0.41, 0.5]);
        S.ink(by, 'M268 44Q276 26 294 20M356 92Q348 110 330 116', 3.4).mark('coils-up', 312, 68);
        scales('snake', (t) => [328 + 74 * t, 84 - 18 * t], [0.45, 0.72]);
      } else {
        if (two) {
          const up = (t) => [310 + 86 * t, 66 - 32 * ((1 - Math.cos(t * Math.PI)) / 2)];
          tube(S, 'two-heads', up, () => 10, 'brass');
          scales('two-heads', up, [0.4, 0.62, 0.84]);
          head('two-heads', 396, 36, 0.86, -4);
          S.mark('two-heads', 400, 26);
        }
        tube(S, 'snake', body, (t) => 14 - 2 * t, 'brass', 30);
        scales('snake', body, [0.09, 0.22, 0.35, 0.48, 0.61, 0.74, 0.87]);
      }
      head('snake', 404, two ? 86 : 66, two ? 0.92 : 1.06, two ? 6 : 0);
      S.mark('snake', coil ? 416 : 344, coil ? 60 : 78);
    }
    if (ink) {
      // ink runs over the front and drips from everything
      drip('ink-shadow', 263, 346, 80, [
        [276, 22, 4],
        [292, 40, 5],
        [309, 14, 3.5],
        [326, 31, 4.5],
      ]);
      drip('ink-shadow', 392, 424, 70, [
        [400, 11, 3],
        [413, 22, 4],
      ]);
      drip('ink-shadow', 36, 82, 114, [
        [46, 26, 4.5],
        [60, 12, 3.5],
        [73, 20, 4],
      ]);
      if (has('crossed-fire')) {
        cast('ink-shadow', 256, 32, 17, 1, 1);
        S.mark('ink-shadow', 420, 84);
        S.put('crossed-fire', star(356, 64, 25, 13, 9), 'sun')
          .put('crossed-fire', star(356, 64, 12, 6, 7), 'shell')
          .mark('crossed-fire', 356, 64);
      }
    }
    // grip and trigger
    S.put('', 'M144 80L176 80L167 124Q150 130 134 122z', 'walnut', { low: 'M161 80L176 80L167 124Q158 127 150 126z' });
    S.ink('', 'M147 98l18 3M144 110l18 3', 2);
    if (!has('ar-hungry')) guard(S, 176, 82);
    if (under) {
      // a short fat shotgun barrel with its shell in it
      const y = snake ? 91 : 87;
      S.bar('ar-under', 262, y, 104, 23, 'steel', 5).bar('ar-under', 356, y - 4, 18, 31, 'dark', 4);
      S.bar('ar-under', 318, y + 4, 26, 15, 'shell', 2)
        .bar('ar-under', 310, y + 3, 9, 17, 'brass', 2)
        .mark('ar-under', 365, y + 12);
    }
    // the big bent magazine in front of the trigger
    const m = big ? 'ar-big-curve' : bomb ? 'leftovers' : '',
      mw = big ? 56 : 34,
      mh = big ? 59 : 52,
      mag = (t) => [240 + mw * Math.pow(Math.max(0, t), 1.9), 80 + mh * t];
    if (has('ar-load-on-the-run')) {
      const [x, y] = mag(big ? 0.62 : 0.8);
      wing(S, 'ar-load-on-the-run', x - 14, y, 0.95, 6);
      S.mark('ar-load-on-the-run', x - 54, y + 4);
    }
    if (bomb) {
      // the spare one is strapped to it
      tube(
        S,
        'leftovers',
        (t) => [mag(t)[0] + 30, mag(t)[1] + 3],
        () => 12,
        'shell',
        12,
      );
      tube(
        S,
        'leftovers',
        (t) => [mag(0.93 + t * 0.12)[0] + 30, mag(0.93 + t * 0.12)[1] + 3],
        () => 15,
        'dark',
        2,
      );
    }
    tube(S, m, mag, (t) => 15 + 2 * t, bomb ? 'shell' : 'dark', 12);
    for (const t of big ? [0.24, 0.42, 0.6, 0.78] : [0.36, 0.56, 0.76]) {
      const [x, y] = mag(t),
        [p, q] = mag(t + 0.02),
        l = Math.hypot(p - x, q - y),
        a = (q - y) / l,
        b = (p - x) / l;
      S.ink(m, `M${r1(x - a * 9)} ${r1(y + b * 9)}L${r1(x + a * 10)} ${r1(y - b * 10)}`, 2.2);
    }
    tube(
      S,
      m,
      (t) => mag(0.95 + t * (big ? 0.09 : 0.11)),
      () => 20,
      'dark',
      2,
    );
    S.mark(big ? m : '', ...mag(bomb ? 0.42 : 0.86));
    S.bar('', 220, 76, 44, 13, 'dark', 3);
    // the stamped receiver
    S.put('', 'M128 50L148 44L254 44L268 52L268 76Q268 82 262 82L134 82Q128 82 128 76z', 'steel', {
      low: 'M128 71L268 69L268 76Q268 82 262 82L134 82Q128 82 128 76z',
      top: poly([150, 47], [252, 47], [256, 49.5], [146, 49.5]),
    });
    S.bar('', 232, 35, 20, 10, 'dark', 2);
    if (!has('ar-fat-fifth')) S.bar('', 184, 58, 66, 9, 'dark', 3);
    S.put('', disc(140, 74, 2.4), 'dark').put('', disc(258, 74, 2.4), 'dark');

    // ---- amps
    if (has('ar-hungry')) {
      // the trigger guard is a mouth
      S.put('ar-hungry', 'M174 80L222 80Q226 112 198 114Q172 112 174 80z', 'soviets');
      S.put('ar-hungry', poly([176, 82], [220, 82], [215, 93], [209, 84], [203, 95], [197, 84], [191, 95], [185, 84], [180, 93]), 'glass');
      S.put('ar-hungry', poly([182, 107], [186, 98], [192, 109], [198, 100], [204, 109], [210, 98], [215, 106], [208, 113], [190, 113]), 'glass');
      S.mark('ar-hungry', 199, 92);
    }
    if (has('ar-stay-on-him')) {
      S.bar('ar-stay-on-him', 192, 38, 30, 9, 'dark', 3).bar('ar-stay-on-him', 202, 32, 10, 8, 'dark', 2);
      S.put('ar-stay-on-him', disc(207, 25, 15), 'glass').put('ar-stay-on-him', disc(207, 25, 15) + disc(207, 25, 10), 'dark', { even: 1 });
      S.ink('ar-stay-on-him', 'M207 13v7M207 30v7M195 25h7M212 25h7', 2.6)
        .put('ar-stay-on-him', disc(207, 25, 3.6), 'soviets')
        .mark('ar-stay-on-him', 207, 24);
    }
    if (has('ar-fat-fifth')) {
      for (let i = 0; i < 4; i++) round(S, 'ar-fat-fifth', 172 + i * 11, 65, 20, 7, -90, 'brass');
      round(S, 'ar-fat-fifth', 224, 62, 32, 17, -90);
      S.mark('ar-fat-fifth', 224, 62);
    }
    if (has('ar-hot-brass')) {
      const s = has('tail-first') ? 28 : 0; // the tail of the snake is there
      S.bar('ar-hot-brass', 138, 54, 26, 11, 'shell', 3).put('ar-hot-brass', box(143, 57, 16, 5, 2), 'sun');
      for (const [x, y, a] of [
        [152, 34, -62],
        [132, 22, -20],
        [112, 34, 28],
      ])
        stamp(S, x + s, y, 1, a, (T) => T.bar('ar-hot-brass', -9, -5, 18, 10, 'shell', 2).bar('ar-hot-brass', -10, -6, 5, 12, 'sun', 1.5));
      S.mark('ar-hot-brass', 132 + s, 22);
    }

    // ---- variants
    if (swarm) {
      S.put('swarm', 'M474 27L436 27A38 38 0 0 0 436 103L474 103L474 81L436 81A16 16 0 0 1 436 49L474 49z', 'shell', {
        low: 'M403 84A38 38 0 0 0 436 103L474 103L474 94L436 94Q414 94 403 84zM474 49L436 49Q428 49 424 54Q428 42 438 42L474 42z',
        top: 'M412 46Q420 33 436 32L470 32L470 35L436 35Q422 36 414 48z',
      });
      S.bar('swarm', 458, 27, 16, 22, 'steel', 1).bar('swarm', 458, 81, 16, 22, 'steel', 1);
      for (const [x, y, a] of [
        ...(has('on-his-back') || has('never-lets-go') ? [] : [[448, 65, 0]]),
        [444, 16, 8],
        [412, 22, -32],
        [444, 115, 188],
        [410, 109, 208],
      ])
        round(S, 'swarm', x, y, 21, 10, a);
      S.ink('swarm', 'M390 38Q384 50 384 62M390 96Q385 86 384 78', 3).mark('swarm', 424, 40);
      if (has('on-his-back')) {
        // somebody has it on his back
        S.put('on-his-back', 'M436 82Q438 70 452 70Q468 70 472 82z', 'allies');
        S.put('on-his-back', 'M441 58L465 58Q466 72 453 74Q442 72 441 58z', PAPER);
        S.put('on-his-back', 'M436 60Q436 44 452 44Q467 44 468 58L474 60L474 63L436 63z', 'allies', {
          low: poly([436, 57], [474, 59], [474, 63], [436, 63]),
        });
        S.put('on-his-back', disc(456, 66, 1.4), HOLE)
          .put('on-his-back', disc(463, 66, 1.4), HOLE)
          .ink('on-his-back', 'M457 71h5', 2)
          .mark('on-his-back', 454, 54);
      }
      if (has('never-lets-go')) {
        // a lock between the two poles
        S.ink('never-lets-go', 'M456 60V52Q456 44 464 44Q472 44 472 52V60', 5);
        S.bar('never-lets-go', 446, 58, 30, 26, 'sun', 4)
          .put('never-lets-go', disc(461, 68, 3.6) + poly([459, 69], [463, 69], [464.5, 78], [457.5, 78]), HOLE)
          .mark('never-lets-go', 461, 72);
      }
      if (has('walking-swarm')) {
        // a collar and a leash
        S.ink('walking-swarm', 'M394 74Q360 150 286 142T194 116', 5)
          .bar('walking-swarm', 386, 50, 13, 31, 'sun', 4)
          .ball('walking-swarm', 395, 84, 6, 'brass');
        S.put('walking-swarm', disc(190, 122, 12) + disc(190, 122, 6), 'sun', { even: 1 }).mark('walking-swarm', 340, 138);
      }
      if (has('angry-swarm')) {
        S.put('angry-swarm', 'M401 52L421 60Q420 74 410 74Q400 70 401 52z', 'sun')
          .put('angry-swarm', disc(413, 65, 3), HOLE)
          .ink('angry-swarm', 'M397 46L423 57', 5);
      }
    }
    if (bomb) {
      const [x, y] = mag(0.44),
        turret = has('little-turret'),
        chain = has('daisy-chain');
      if (turret) {
        // it stands on its own legs and has its own barrel
        const t = under ? 122 : y; // the shotgun barrel needs the room above
        for (const d of [`M${x - 8} ${y + 4}L206 124L198 155`, `M${x + 30} ${t + 8}L${x + 60} ${t + 14}L${x + 70} 155`]) S.ink('little-turret', d, 6);
        S.put('little-turret', box(190, 152, 16, 7, 2), 'dark').put('little-turret', box(x + 62, 152, 16, 7, 2), 'dark');
        S.bar('little-turret', x + 30, t - 6, 48, 11, 'steel').bar('little-turret', x + 70, t - 9, 10, 17, 'dark', 2);
        S.put('little-turret', star(x + 96, t - 0.5, 14, 6, 7), 'sun').mark('little-turret', x + 72, t);
      }
      if (chain) {
        // two more on the same wire, under the stock
        S.ink('daisy-chain', `M${x - 6} 128Q190 158 152 142T106 132T58 134`, 3.4);
        for (const [a, b] of [
          [112, 134],
          [62, 138],
        ]) {
          S.put('daisy-chain', poly([a - 9, b - 16], [a + 9, b - 16], [a + 13, b + 14], [a - 5, b + 18]), 'shell', {
            low: poly([a + 1, b - 16], [a + 9, b - 16], [a + 13, b + 14], [a + 5, b + 16]),
          });
          S.put('daisy-chain', disc(a + 2, b, 6), 'sun');
        }
        S.mark('daisy-chain', 112, 136);
      }
      // the strap, and the lamp that blinks
      stamp(S, x + 13, y + 1, 1, 22, (T) => T.bar('leftovers', -30, -5, 60, 11, 'walnut', 3).bar('leftovers', -8, -7, 13, 15, 'brass', 2));
      const [p, q] = mag(0.84);
      if (has('shoot-it')) {
        S.put('shoot-it', disc(p + 8, q, 19), 'sun')
          .put('shoot-it', disc(p + 8, q, 13), 'soviets')
          .put('shoot-it', disc(p + 8, q, 7.5), 'sun')
          .put('shoot-it', disc(p + 8, q, 3), HOLE);
        S.mark('shoot-it', p + 8, q);
      }
      const [lx, ly, lr] = has('shoot-it') || turret ? [p - 17, q + 6, 7] : [p + 28, q + 2, 10.5];
      lamp(S, 'leftovers', lx, ly, lr);
      S.mark('leftovers', lx, ly);
    }
    if (has('long-snake'))
      // the skin goes on over the magazine
      for (const t of [0.33, 0.51, 0.69, 0.87])
        S.put('long-snake', move(poly([-7, 0], [0, -9], [7, 0], [0, 9]), ...mag(t), 1, -18 - 34 * t), 'brass');
    if (has('brass-bomb')) {
      const [x, y] = has('little-turret') ? [0, 130] : mag(0.84);
      for (const [a, b, c] of [
        [54, -14, 20],
        [62, 8, -30],
        [44, 22, 50],
      ])
        stamp(S, x + a, y + b, 1, c, (T) => T.bar('brass-bomb', -8, -4.5, 16, 9, 'shell', 2).bar('brass-bomb', -9, -5.5, 5, 11, 'sun', 1.5));
    }
    if (F) {
      faction(S, side, F, 142, 44, 90, 10);
      const x = snake ? 352 : swarm ? 402 : 428;
      crown(S, side, F, x, snake ? 54 : 60, snake ? 24 : 10);
    }
    return { x: end };
  };
  A.STAR.assault = [74, 78];

  // ---------------------------------------------------------------- the pistols
  // a guard and a trigger, bigger than on a long gun
  const loop = (S, x, y, w, h) => {
    S.put(
      '',
      `M${x} ${y}Q${x + 2} ${y + h} ${x + w * 0.5} ${y + h}Q${x + w} ${y + h} ${x + w} ${y}L${x + w - 8} ${y}Q${x + w - 8} ${y + h - 8} ${x + w * 0.5} ${y + h - 8}Q${x + 9} ${y + h - 8} ${x + 8} ${y}z`,
      'dark',
    );
    S.ink('', `M${x + w * 0.5} ${y}Q${x + w * 0.42} ${y + h * 0.35} ${x + w * 0.62} ${y + h * 0.58}`, 4);
  };
  // the base guns: every side has its own. Each has one small table with the places the parts need.
  // end, y, h = muzzle, top and height of the barrel. trig = trigger. mag = where the last round shows. wing = where the magazine grows a wing.
  // grip = middle of the grip. wheel = middle of the wheel and its size. rec = where the paint of the side goes.
  // crown = where the colour of the side sits, muz = top and height of the part that is dipped in paint
  const PISTOL = {
    none: {
      end: 372,
      long: 468,
      y: 40,
      h: 20,
      trig: [168, 92, 54, 34],
      mag: [216, 62],
      grip: [128, 122],
      wheel: [214, 62, 38],
      rec: [246, 60, 84, 10],
      crown: [372, 40, 20],
      muz: [33, 28],
    },
    soviets: {
      end: 344,
      long: 440,
      y: 40,
      h: 18,
      trig: [180, 82, 50, 32],
      mag: [141, 128],
      wing: [110, 138, 16],
      grip: [146, 100],
      wheel: [248, 58, 38],
      rec: [150, 66, 100, 12],
      crown: [326, 33, 32],
      muz: [30, 38],
    },
    allies: {
      end: 366,
      long: 456,
      y: 38,
      h: 16,
      trig: [184, 80, 52, 34],
      mag: [140, 128],
      wing: [100, 138, 16],
      grip: [146, 100],
      wheel: [252, 58, 38],
      rec: [150, 65, 100, 12],
      crown: [308, 39, 14],
      muz: [30, 36],
    },
    empire: {
      end: 404,
      long: 472,
      y: 46,
      h: 12,
      trig: [170, 74, 54, 40],
      mag: [110, 134],
      wing: [80, 138, 20],
      grip: [128, 100],
      wheel: [246, 58, 37],
      rec: [130, 41, 100, 12],
      crown: [382, 46, 12],
      muz: [44, 16],
    },
  };
  const BASE = {
    // a big revolver: long barrel, six chambers, wooden grip
    none(S, o) {
      S.put('', 'M124 60L110 44Q104 32 116 28L126 31L134 44L142 58z', 'dark', { top: 'M112 33L122 33L124 36L112 36z' });
      S.bar(o.by, 244, 40, o.end - 244, 20, 'steel');
      S.bar('', 244, 32, 122, 9, 'dark', 2);
      if (!o.by) S.put('', poly([344, 33], [360, 21], [367, 21], [367, 33]), 'dark');
      S.bar('', 246, 60, 88, 11, 'dark', 5);
      S.put('', 'M130 74Q130 100 104 128Q90 144 98 151Q120 159 142 151Q146 128 168 102L172 84z', 'wood', {
        low: 'M150 92L172 84L168 102Q146 128 142 151Q132 155 121 155Q124 128 150 92z',
        top: 'M137 84Q136 106 112 132L108 132Q132 104 133 84z',
      });
      S.put('', disc(134, 118, 5), 'brass');
      S.put('', 'M126 60L142 32L250 32L262 42L262 80L240 94L160 96L134 86Q124 76 126 60z', 'steel', {
        low: 'M127 72L262 66L262 80L240 94L160 96L134 86Q128 80 127 72z',
        top: poly([146, 35], [248, 35], [251, 38], [144, 38]),
      });
      loop(S, 168, 93, 54, 33);
      if (o.wheel) return;
      for (const y of [36, 55, 74]) S.bar('', 178, y, 10, 14, 'brass', 2);
      S.bar('', 184, 32, 60, 60, 'steel', 9);
      for (const y of [40, 58, 76]) S.put('', `M206 ${y}L246 ${y}L246 ${y + 9}L206 ${y + 9}Q199 ${y + 4.5} 206 ${y}z`, 'dark');
    },
    // small, blocky, with hardly any barrel
    soviets(S, o) {
      S.bar(o.by, 318, 40, o.end - 318, 18, 'steel');
      S.put('', 'M122 80L182 80L176 143L106 143Q104 138 108 130z', 'amber', {
        low: 'M164 80L182 80L176 143L154 143z',
        top: 'M128 84L132 84L118 130L114 130z',
      });
      S.ink('', 'M124 100l46 2M120 112l49 2M116 124l52 2', 2.2).bar('', 100, 141, 82, 10, 'dark', 3);
      S.put('', 'M118 62L334 62L334 74Q332 83 320 83L178 86L118 86Q112 78 118 62z', 'steel', {
        low: 'M116 76L334 74Q332 83 320 83L178 86L118 86Q114 82 116 76z',
      });
      loop(S, 180, 82, 50, 32);
      S.put('', 'M110 40Q112 30 124 30L326 30Q336 31 336 42L336 65L112 65z', 'dark', {
        low: 'M111 54L336 54L336 65L112 65z',
        top: poly([122, 34], [326, 34], [326, 37], [122, 37]),
      });
      for (let i = 0; i < 5; i++) S.ink('', `M${126 + i * 8} 42l-3 17`, 2.6);
      if (!o.wheel) S.put('', box(222, 36, 40, 13, 2), HOLE).bar('', 226, 39, 32, 7, 'steel', 2);
      S.bar('', 122, 22, 16, 9, 'dark', 2);
      if (!o.by) S.bar('', 318, 23, 9, 8, 'dark', 2);
    },
    // wide, and its slide is open on top so you see the barrel
    allies(S, o) {
      S.bar(o.by, 220, 38, o.end - 220, 16, 'dark');
      S.put('', 'M112 78L182 78L176 142L98 142Q96 134 102 124Q110 104 112 78z', 'dark', { low: 'M164 78L182 78L176 142L152 142z' });
      S.put('', 'M122 90L166 90L160 132L110 132Q118 112 122 90z', 'walnut', { low: 'M154 90L166 90L160 132L144 132z' });
      if (!o.bolt) S.put('', disc(141, 108, 6), 'brass');
      S.bar('', 92, 140, 90, 11, 'steel', 3);
      S.put('', 'M108 60L350 60L350 72Q348 80 338 80L108 82Q100 70 108 60z', 'dark', {
        low: 'M104 73L350 70L350 72Q348 80 338 80L108 82Q104 78 104 73z',
      });
      loop(S, 184, 78, 54, 35);
      S.put('', 'M100 46Q102 30 116 30L222 30L236 50L322 50L332 30L346 30Q356 31 356 42L356 63L102 63z', 'steel', {
        low: 'M101 54L356 54L356 63L102 63z',
        top: 'M114 33L220 33L222 36L114 36zM334 33L346 33L346 36L333 36z',
      });
      for (let i = 0; i < 4; i++) S.ink('', `M${114 + i * 8} 40v17`, 2.6);
      S.bar('', 150, 47, 30, 8, 'dark', 3);
      S.bar('', 110, 22, 16, 9, 'dark', 2);
      if (!o.by) S.bar('', 336, 23, 9, 8, 'dark', 2);
    },
    // a thin long barrel and a slender grip that leans back
    empire(S, o) {
      S.bar(o.by, 250, 46, o.end - 250, 12, 'steel');
      if (!o.by) S.put('', poly([386, 47], [391, 36], [397, 36], [400, 47]), 'dark');
      S.put('', 'M126 66L170 72L128 144L78 138Q100 108 126 66z', 'wood', {
        low: 'M154 70L170 72L128 144L110 142z',
      });
      for (let i = 0; i < 5; i++) S.ink('', `M${125 - i * 8.5} ${82 + i * 12}l31 4`, 2.2);
      S.put('', 'M74 136L132 143L129 154L70 147z', 'steel');
      S.put('', 'M112 60L254 60L252 74Q250 80 240 80L150 84L118 78z', 'dark', { low: 'M115 72L252 70L252 74Q250 80 240 80L150 84L118 78z' });
      loop(S, 170, 77, 52, 36);
      S.bar('', 84, 44, 22, 16, 'dark', 4).ink('', 'M90 47v10M96 47v10', 2.2);
      S.bar('', 102, 40, 158, 24, 'steel', 8).bar('', 252, 38, 14, 27, 'dark', 3).bar('', 132, 30, 14, 11, 'dark', 2);
      if (!o.wheel) S.bar('', 184, 45, 40, 9, 'dark', 4);
    },
  };

  // ---- the other hand. Its middle is 0, 0, it points to the muzzle. In the pose 'hold' something can be put between palm and fingers
  const hand = (S, by, x, y, k, deg, pose, held) =>
    stamp(S, x, y, k, deg, (T) => {
      const skin = 'wood',
        bone = (x1, y1, x2, y2, w) => T.put(by, pill(x1, y1, x2, y2, w), skin, { low: pill(x1 + 1, y1 + w * 0.26, x2, y2 + w * 0.26, w * 0.42) });
      // sleeve and cuff
      T.put(by, poly([-60, 22], [-38, -8], [-20, 10], [-40, 38]), 'dark', { low: poly([-51, 31], [-29, 1], [-20, 10], [-40, 38]) });
      if (pose === 'open') {
        for (const [a, b, c, d] of [
          [4, -10, 20, -36],
          [8, -6, 38, -22],
          [10, 2, 42, -2],
          [6, 10, 34, 16],
        ])
          bone(a, b, c, d, 13);
        T.put(by, 'M-34 0Q-30 -18 -8 -20Q14 -20 16 -2Q18 18 -2 22Q-26 24 -34 0z', skin, { low: 'M-32 6Q-10 20 16 4Q14 20 -2 22Q-24 24 -32 6z' });
        bone(-14, -10, -10, -36, 13);
      } else {
        T.put(by, 'M-36 0Q-30 -20 -8 -23L10 -22L12 24L-6 26Q-28 24 -36 0z', skin, { low: 'M-34 8L12 10L12 24L-6 26Q-26 24 -34 8z' });
        if (held) held(T);
        for (let i = 0; i < 4; i++) bone(-4, -15 + i * 11, [17, 20, 18, 13][i], -15 + i * 11, 12);
        if (pose === 'fist') bone(-18, -8, 6, 3, 13);
        if (pose === 'thumb') bone(-14, -14, -2, -36, 13);
        if (pose === 'hold') bone(-20, -16, 6, -24, 12);
      }
      T.put(by, move(box(-4, -16, 9, 34, 3), -33, 7, 1, 40), 'brass');
    });

  // a bent arrow around x, y: from angle a to angle b, w thick
  const arrow = (x, y, r, a, b, w) => {
    const at = (t, q) => [x + Math.cos(t) * q, y + Math.sin(t) * q],
      s = b > a ? 1 : -1,
      n = 14,
      edge = (q) => Array.from({ length: n + 1 }, (_, i) => at(a + ((b - a) * i) / n, q));
    return poly(...edge(r + w / 2), at(b, r + w * 1.3), at(b + (s * w * 1.9) / r, r), at(b, r - w * 1.3), ...edge(r - w / 2).reverse());
  };
  // a coin with a star on it
  const money = (S, by, x, y, r, c = 'sun', plain = 0) => {
    S.ball(by, x, y, r, c);
    S.put(by, disc(x, y, r * 0.74), c === 'sun' ? C.sun[2] : c);
    if (r > 12 && !plain) S.put(by, star(x, y, r * 0.5, r * 0.22, 5), 'brass');
  };
  const cross = (S, by, x, y, r, w = 6) =>
    S.put(by, pill(x - r, y - r, x + r, y + r, w), 'soviets').put(by, pill(x + r, y - r, x - r, y + r, w), 'soviets');
  // the gun you took from him
  const loot = (S, by, x, y, k, deg) =>
    stamp(S, x, y, k, deg, (T) => {
      T.put(by, poly([-52, -7], [-22, -8], [-22, 4], [-34, 5], [-50, 14]), 'walnut');
      T.put(by, poly([2, 4], [16, 4], [24, 28], [10, 31]), 'shell');
      T.put(by, poly([-18, 4], [-7, 4], [-11, 21], [-21, 19]), 'dark');
      T.bar(by, 18, -6, 32, 7, 'dark', 2).bar(by, -24, -10, 46, 16, 'steel', 3).bar(by, 44, -8, 8, 11, 'dark', 2);
    });

  const sidearm = (S, has, side, F, look) => {
    const G = PISTOL[look],
      long = has('pistol-long-barrel'),
      wheel = has('wild-wheel'),
      coin = has('coin-toss'),
      pocket = has('pocketful'),
      list = has('roll-call'),
      punch = has('pistol-empty-hand'),
      find = has('pistol-finders'),
      end = long ? G.long : G.end,
      [tx, ty, tw, th] = G.trig;
    // ---- behind the gun
    if (has('pistol-quick-draw')) {
      const [x, y] = G.grip;
      S.ink('pistol-quick-draw', `M${x - 52} ${y - 28}h-30M${x - 60} ${y - 12}h-44M${x - 66} ${y + 4}h-26`, 5);
    }
    // the magazine has a wing. On the revolver it grows from the cylinder, so it lies on top of the gun
    const fly = () => {
      if (!has('pistol-load-on-the-run')) return;
      const [x, y, a, k] = look === 'none' ? (wheel ? [178, 37, 6, 0.95] : [198, 50, 7, 1.02]) : [...G.wing, 1.05];
      wing(S, 'pistol-load-on-the-run', x, y, k, a);
      S.mark('pistol-load-on-the-run', x - 42, y - 14);
    };
    if (look !== 'none') fly();
    BASE[look](S, { wheel, end, by: long ? 'pistol-long-barrel' : '', bolt: has('pistol-quick-draw') });
    if (long) {
      const { y, h } = G;
      S.put('pistol-long-barrel', poly([end - 24, y + 1], [end - 10, y - 14], [end - 3, y - 14], [end - 3, y + 1]), 'dark');
      S.bar('pistol-long-barrel', end - 50, y - 3, 9, h + 6, 'brass', 2)
        .bar('pistol-long-barrel', end - 10, y - 3, 10, h + 6, 'dark', 2)
        .mark('pistol-long-barrel', end - 41, y + h / 2);
    }

    if (F) {
      faction(S, side, F, ...G.rec);
      crown(S, side, F, ...(long ? [end - 56, G.y, G.h] : wheel && side === 'allies' ? [368, 31, 14] : G.crown));
    }

    // ---- amps on the gun itself
    if (has('pistol-quick-draw')) {
      const [x, y] = G.grip;
      S.put('pistol-quick-draw', bolt(x - 7, y - 21, 1.15), 'sun').mark('pistol-quick-draw', x, y - 6);
    }
    if (has('pistol-all-at-once')) {
      // a trigger that is far too big, with holes drilled in it
      const x = tx + tw * 0.5,
        y = ty;
      S.put(
        'pistol-all-at-once',
        `M${x - 16} ${y - 8}L${x + 13} ${y - 8}Q${x + 1} ${y + 18} ${x + 18} ${y + 34}L${x + 14} ${y + 47}L${x - 1} ${y + 47}Q${x - 24} ${y + 26} ${x - 16} ${y - 8}z`,
        'shell',
        {
          low: `M${x - 16} ${y - 8}L${x - 9} ${y - 8}Q${x - 15} ${y + 24} ${x + 8} ${y + 47}L${x - 1} ${y + 47}Q${x - 24} ${y + 26} ${x - 16} ${y - 8}z`,
        },
      ).mark('pistol-all-at-once', x, y + 34);
      for (const [a, b, q] of [
        [0, 3, 5],
        [-4, 18, 4.2],
        [2, 32, 3.4],
      ])
        S.put('pistol-all-at-once', disc(x + a, y + b, q), HOLE);
    }
    if (has('pistol-paint')) {
      // the muzzle was dipped in red paint
      const [y, h] = long ? [G.y - 1, G.h + 2] : G.muz,
        x = end + (long ? 1 : 2),
        b = y + h;
      S.put(
        'pistol-paint',
        `M${x - 32} ${y - 2}L${x} ${y - 2}L${x} ${b + 9}A4.5 4.5 0 0 1 ${x - 9} ${b + 9}Q${x - 12} ${b + 3} ${x - 15} ${b + 9}L${x - 15} ${b + 26}A4.5 4.5 0 0 1 ${x - 24} ${b + 26}L${x - 24} ${b + 8}Q${x - 27} ${b + 2} ${x - 34} ${b + 2}Q${x - 26} ${y + h * 0.75} ${x - 35} ${y + h * 0.55}Q${x - 42} ${y + h * 0.3} ${x - 32} ${y - 2}z`,
        'soviets',
        { top: pill(x - 28, y + 3, x - 6, y + 3, 3), low: `M${x - 9} ${y + 6}L${x} ${y + 2}L${x} ${b + 9}A4.5 4.5 0 0 1 ${x - 9} ${b + 9}z` },
      );
      S.put('pistol-paint', `M${x - 19} ${b + 39}Q${x - 13} ${b + 48} ${x - 19} ${b + 50}Q${x - 26} ${b + 48} ${x - 19} ${b + 39}z`, 'soviets').mark(
        'pistol-paint',
        x - 14,
        y + h * 0.5,
      );
    }

    if (look === 'none') fly();

    // ---- variants
    const word = (x, y) => {
      // the last round, with the flash of an exclamation mark
      S.put('pistol-last-word', star(x, y, 19, 11, 9), C.glass[2]);
      round(S, 'pistol-last-word', x, y, 25, 13, -90);
      S.mark('pistol-last-word', x, y);
    };
    if (wheel) {
      const [x, y, r] = G.wheel,
        gold = has('one-is-gold'),
        same = has('same-again'),
        at = (a, q) => [x + Math.cos(a) * q, y + Math.sin(a) * q],
        tone = gold ? ['steel', 'steel', 'steel', 'steel', 'steel', 'sun'] : ['shell', 'allies', 'amber', 'glass', 'empire', 'sun'];
      if (same) tone.splice(0, 6, 'amber', 'allies', 'steel', 'glass', 'shell', 'shell');
      const spot = (i) => at((i * Math.PI) / 3 - Math.PI / 3, r * 0.63);
      S.put('wild-wheel', disc(x, y, r + 5), 'dark').put('wild-wheel', disc(x, y, r), 'glass', {
        top: `M${x - r + 5} ${y - 8}A${r - 5} ${r - 5} 0 0 1 ${x - 8} ${y - r + 5}L${x - 6} ${y - r + 9}A${r - 9} ${r - 9} 0 0 0 ${x - r + 9} ${y - 6}z`,
      });
      if (same)
        S.put('same-again', pill(...spot(4), ...spot(5), 27), 'sun').mark('same-again', (spot(4)[0] + spot(5)[0]) / 2, (spot(4)[1] + spot(5)[1]) / 2);
      for (let i = 0; i < 6; i++) {
        const [p, q] = spot(i),
          id = gold && i === 5 ? 'one-is-gold' : same && i >= 4 ? 'same-again' : 'wild-wheel';
        if (id === 'one-is-gold') S.put(id, star(p, q, 19, 12, 9), C.sun[2]).mark(id, p, q);
        S.ball(id, p, q, id === 'one-is-gold' ? 11 : 9.5, tone[i]);
        S.put(id, disc(p, q, 3.4), id === 'one-is-gold' ? 'brass' : 'dark');
      }
      if (has('turn-the-wheel')) S.put('turn-the-wheel', arrow(x, y, r + 11, -0.95, 0.85, 8), 'sun').mark('turn-the-wheel', ...at(0.4, r + 11));
      S.mark('wild-wheel', ...at(1.9, r));
      S.ball('wild-wheel', x, y, 7, 'brass');
      if (has('pistol-last-word') && look === 'none') word(151, 64);
    } else if (has('pistol-last-word') && look === 'none') word(...G.mag);
    if (has('pistol-last-word') && look !== 'none') word(...G.mag);

    // ---- the other hand: the variant says what it does, an amp for the hand adds to it
    if (coin) {
      const two = has('two-coins'),
        half = has('small-change'),
        head = has('heads-or-tails'),
        x = 384,
        y = 104;
      hand(S, 'coin-toss', 316, 124, 0.98, 8, 'thumb');
      S.ink('coin-toss', 'M334 97Q344 88 357 92', 3.2).mark('coin-toss', 312, 124);
      if (has('bank-job')) S.put('bank-job', star(x, y, 40, 15, 9), 'brass');
      if (head) S.put('heads-or-tails', star(x, y, 31, 21, 12), C.sun[2]);
      if (half) {
        // the coin is broken in two, and there is change
        for (const u of [-1, 1])
          for (const [q, c] of [
            [20, 'sun'],
            [14.5, C.sun[2]],
          ]) {
            const e = q * 0.7071,
              [a, b] = [x + u * 4, y + u * 4],
              zag = [
                [q * 0.2, -q * 0.44],
                [q * 0.02, q * 0.1],
                [-q * 0.32, q * 0.12],
              ],
              list = u > 0 ? zag.reverse() : zag;
            S.put(
              'coin-toss',
              u > 0
                ? `M${r1(a + e)} ${r1(b - e)}A${q} ${q} 0 0 1 ${r1(a - e)} ${r1(b + e)}` +
                    list.map(([m, n]) => `L${r1(a + m)} ${r1(b + n)}`).join('') +
                    'z'
                : `M${r1(a - e)} ${r1(b + e)}A${q} ${q} 0 0 1 ${r1(a + e)} ${r1(b - e)}` +
                    list.map(([m, n]) => `L${r1(a + m)} ${r1(b + n)}`).join('') +
                    'z',
              c,
            );
          }
        money(S, 'small-change', x + 36, y - 12, 10, 'brass');
        money(S, 'small-change', x + 42, y + 14, 10, 'brass');
        money(S, 'small-change', x + 14, y + 34, 10, 'brass');
        S.mark('small-change', x + 40, y + 8);
      } else money(S, 'coin-toss', x, y, 20, 'sun', head);
      if (head) {
        // heads: the coin laughs
        S.put('heads-or-tails', disc(x - 5, y - 4, 2.4) + disc(x + 6, y - 4, 2.4), HOLE)
          .put(
            'heads-or-tails',
            `M${x - 9} ${y + 3}L${x + 10} ${y + 3}Q${x + 7} ${y + 12} ${x} ${y + 12}Q${x - 7} ${y + 12} ${x - 9} ${y + 3}z`,
            'shell',
          )
          .mark('heads-or-tails', x, y - 14);
      }
      if (two) {
        money(S, 'two-coins', 438, 90, 17);
        S.ink('two-coins', 'M408 84Q414 76 420 80', 3.2).mark('two-coins', 438, 90);
      }
    }
    if (pocket) {
      const both = has('left-and-right'),
        k = look === 'empire' ? 0.42 : both ? 0.5 : 0.47,
        deg = both ? 0 : 8,
        x = has('keeps-firing') || has('comes-back-loaded') ? 306 : 318,
        y = both ? 124 : 126;
      if (!both) S.ink('pocketful', 'M276 100Q266 112 267 126', 3.4);
      hand(S, 'pocketful', x, y, 0.95, deg * 0.7, 'hold', (T) =>
        stamp(
          T,
          4,
          -2,
          k / 0.95,
          deg * 0.3,
          (U) => BASE[look](U, { end: G.end, by: '' }),
          (o) => (o.by = 'pocketful'),
          G.grip,
        ),
      );
      S.mark('pocketful', x + 8, y - 10);
      const a = (deg * Math.PI) / 180,
        far = (dx, dy) => [x + 4 + dx * Math.cos(a) - dy * Math.sin(a), y - 2 + dx * Math.sin(a) + dy * Math.cos(a)],
        [mx, my] = far((G.end - G.grip[0]) * k, (G.y + G.h / 2 - G.grip[1]) * k);
      if (!both && !has('comes-back-loaded') && !has('keeps-firing'))
        S.ink('pocketful', `M${mx + 12} ${my - 14}Q${mx + 22} ${my} ${mx + 18} ${my + 15}`, 3.4);
      if (both) {
        S.put('left-and-right', star(mx + 15, my, 17, 7.5, 8), 'sun').mark('left-and-right', mx + 15, my);
        if (end < 450) S.put('left-and-right', star(end + 16, G.y + G.h / 2, 17, 7.5, 8), 'sun');
      }
      if (has('comes-back-loaded'))
        S.put('comes-back-loaded', arrow(mx + 3, Math.min(my + 10, 121), 22, -1.3, 1.65, 9), 'sun').mark(
          'comes-back-loaded',
          mx + 25,
          Math.min(my + 10, 121),
        );
      if (has('keeps-firing')) {
        S.put('keeps-firing', star(mx + 11, my + 2, 15, 7, 8), 'sun').mark('keeps-firing', mx + 12, my + 2);
        round(S, 'keeps-firing', mx + 33, my - 13, 17, 9, -28);
        round(S, 'keeps-firing', mx + 32, my + 19, 17, 9, 36);
        S.ink('keeps-firing', `M${mx - 24} ${my + 22}Q${mx - 18} ${my + 34} ${mx - 4} ${my + 38}`, 3.4);
      }
    }
    const hx = list ? 356 : 340;
    if (punch && !coin && !pocket) {
      hand(S, 'pistol-empty-hand', hx, 120, 1.08, 0, 'fist');
      S.put('pistol-empty-hand', star(hx + 60, 118, 25, 11, 9), 'sun');
      if (!list) S.ink('pistol-empty-hand', `M${hx - 42} 96h-22M${hx - 50} 110h-14`, 3.6);
      S.mark('pistol-empty-hand', hx + 4, 120);
    } else if (punch) {
      // the busy hand wears a knuckle duster
      const [x, y, a] = coin ? [334, 128, 8] : [338, 130, 8];
      stamp(S, x, y, 1, a, (T) => {
        T.put('pistol-empty-hand', 'M-6 -22Q8 -24 10 -14Q14 -8 10 -3Q14 3 10 8Q13 15 8 21Q2 26 -6 24z', 'sun', {
          low: 'M-6 10L10 8Q13 15 8 21Q2 26 -6 24z',
        });
        for (let i = 0; i < 4; i++) T.put('pistol-empty-hand', disc(0, -14 + i * 10.5, 2.6), HOLE);
      });
      S.mark('pistol-empty-hand', x + 4, y + 14);
    }
    if (find && !coin && !pocket) {
      hand(S, 'pistol-finders', hx - 8, 124, 1, 4, 'open');
      loot(S, 'pistol-finders', hx + 71, 116, 0.86, -14);
      S.mark('pistol-finders', hx + 71, 116);
    } else if (find) {
      // the hand is busy, so his gun comes flying over your shoulder
      loot(S, 'pistol-finders', 46, 38, 0.66, 16);
      S.ink('pistol-finders', 'M10 54l12 4M14 66l14 4', 3).mark('pistol-finders', 46, 38);
    }
    if (list) {
      // a list of names on a clip, and a red cross for everybody you called
      const x = 266,
        y = look === 'empire' ? 70 : 76,
        id = 'roll-call';
      stamp(S, x, y, 1, 3, (T) => {
        T.put(id, 'M-29 0L29 0L29 66Q20 60 10 68Q0 76 -10 70Q-20 64 -29 72z', PAPER, {
          low: 'M-29 58Q-18 54 -10 60Q0 66 10 58Q20 50 29 56L29 66Q20 60 10 68Q0 76 -10 70Q-20 64 -29 72z',
        });
        const thrice = has('twice-the-name'),
          grow = has('last-on-the-list'),
          knows = has('around-the-corner');
        if (thrice) T.put('twice-the-name', box(-27, 24, 76, 20, 3), 'sun');
        for (let i = 0; i < 3; i++) if (!(knows && i === 1)) T.ink(id, `M-21 ${15 + i * 19}h${[18, thrice ? 8 : 12, 20][i]}`, 3.4);
        if (thrice) {
          // the same name three times
          cross(T, id, 14, 15, 5, 4.6);
          for (let i = 0; i < 3; i++) cross(T, 'twice-the-name', 2 + i * 18, 34, 4.4, 4.4);
        } else if (grow) {
          cross(T, 'last-on-the-list', 15, 14, 3.4, 3.6);
          cross(T, 'last-on-the-list', 14, 31, 5.5, 5);
          T.put('last-on-the-list', disc(12, 57, 17), 'sun');
          cross(T, 'last-on-the-list', 12, 57, 9, 7);
        } else for (let i = 0; i < 3; i++) if (!(knows && i === 1)) cross(T, id, 14, 15 + i * 19, 5, 4.6);
        T.bar(id, -20, -7, 40, 12, 'brass', 3);
        // the round takes the corner, right off the paper
        if (knows)
          T.put('around-the-corner', poly([-22, 29], [40, 29], [40, 52], [48, 52], [35, 68], [22, 52], [30, 52], [30, 39], [-22, 39]), 'sun', {
            low: poly([-22, 35], [30, 35], [30, 39], [-22, 39]),
          });
      });
      S.mark('twice-the-name', x + 20, y + 35)
        .mark('last-on-the-list', x + 10, y + 58)
        .mark('around-the-corner', x + 32, y + 48);
      if (has('noon-sharp')) {
        // the clip is a watch, and it says twelve
        S.bar('noon-sharp', x - 4, y - 22, 8, 8, 'brass', 2)
          .ball('noon-sharp', x, y - 2, 15, 'brass')
          .put('noon-sharp', disc(x, y - 2, 11), PAPER[2]);
        S.ink('noon-sharp', `M${x} ${y - 1}v-8`, 3.4);
      }
      S.mark('roll-call', x - 18, y + 40);
    }
    // the pistol out of his belt is on its way to you
    if (has('juggler')) {
      stamp(
        S,
        34,
        62,
        0.27,
        -20,
        (U) => BASE[look](U, { end: G.end - 30, by: '' }),
        (o) => (o.by = 'juggler'),
        G.grip,
      );
      S.ink('juggler', 'M14 42Q22 27 38 23', 3.4);
    }
    return { x: end };
  };
  // the magazine pistol of everybody is the Beretta; the revolver is a gun of its own since round 3
  A.DRAW.pistol = (S, has, side, F) => sidearm(S, has, side, F, side === 'none' ? 'allies' : side);
  A.DRAW.revolver = (S, has, side, F) => sidearm(S, has, side, F, 'none');
  A.STAR.revolver = [146, 68];
  A.STAR.pistol = [146, 68];

  // where the page looks when a card has no picture of its own
  A.ZOOM.assault = {
    barrel: [232, 26, 170, 102],
    magazine: [196, 56, 175, 105],
    reload: [150, 60, 165, 99],
    sight: [132, 2, 150, 90],
    load: [150, 26, 120, 72],
    trigger: [130, 50, 130, 78],
    stock: [298, 46, 190, 114],
    port: [84, 4, 130, 78],
  };
  A.ZOOM.revolver = A.ZOOM.pistol = {
    barrel: [262, 0, 214, 128],
    magazine: [140, 16, 150, 90],
    reload: [110, 0, 170, 102],
    trigger: [130, 66, 140, 84],
    grip: [30, 60, 160, 96],
    load: [270, 10, 160, 96],
    hand: [280, 64, 190, 114],
  };

  // ---------------------------------------------------------------- the pictures on the cards
  const red = (x, y, r, w = 4) => ln(x - r, y - r, x + r, y + r, w, C.soviets[0]) + ln(x + r, y - r, x - r, y + r, w, C.soviets[0]),
    you2 = (x, y) =>
      fill(box(x - 1, y - 1.6, 13, 3.4, 1), HOLE, 1.6) +
      fill(disc(x, y, 7.5), HOLE) +
      `<path d="M${x - 3.6} ${y - 1.5}h2.500M${x + 1.5} ${y - 1.5}h2.500" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`, // your ink double
    line = (d, w = 3, c = Y) =>
      `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 2.8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    dash = (d, c = PALE2, w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 5" stroke-linecap="round"/>`,
    stroke = (d, w = 3) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    clip = (x, y, k = 1, deg = 0, c = Y) => fill(move('M-8 -16L8 -16Q8 2 17 13L2 20Q-8 5 -8 -16z', x, y, k, deg), c, 2.2), // a bent magazine
    blink = (x, y, r = 5) => fill(star(x, y, r * 1.9, r * 1.1, 8), Y, 1.5) + fill(disc(x, y, r), C.soviets[0], 1.8),
    gun = (x, y, k = 1, deg = 0, c = Y) =>
      fill(move('M-18 -11L20 -11L20 -3L-2 -3Q-2 3 -8 3L-10 14L-20 14L-17 -2z', x, y, k, deg), c, 2.2) +
      stroke(move('M-13 -7L4 -7', x, y, k, deg), 1.6),
    coinAt = (x, y, r = 9) => fill(disc(x, y, r), Y, 2.2) + fill(disc(x, y, r * 0.62), C.sun[2], 1.4),
    // a row of rounds along a line, the first one is the head
    crawl = (p, n, from = 3, to = 5, on = Y) => {
      const f = through(p);
      return rnd(n, (i) => fill(disc(...f(i / (n - 1)).map(r1), r1(from + ((to - from) * i) / (n - 1))), on, 1.8));
    },
    snout = (x, y, deg = 0) =>
      stroke(move('M11 0L18 0M18 0L22 -3M18 0L22 3', x, y, 1, deg), 1.8) +
      fill(move('M-8 -5Q0 -10 9 -6Q15 0 9 6Q0 10 -8 5z', x, y, 1, deg), Y, 2.2) +
      `<path d="${move('M4 -4.500L4 -3.500M4 3.500L4 4.500', x, y, 1, deg)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    whirl = (x, y, r, n, q = 4, c = Y, turn = 0) =>
      stroke(
        `M${x - r - 7} ${y + 4}A${r + 7} ${r + 7} 0 0 1 ${x - 4} ${y - r - 7}M${x + r + 7} ${y - 4}A${r + 7} ${r + 7} 0 0 1 ${x + 4} ${y + r + 7}`,
        2.4,
      ) + rnd(n, (i) => fill(disc(x + Math.cos(turn + (i * 6.283) / n) * r, y + Math.sin(turn + (i * 6.283) / n) * r, q), c, 1.8)),
    magnet = (x, y, k) => fill(move('M9 -9L0 -9A9 9 0 0 0 0 9L9 9L9 4L1 4A4 4 0 0 1 1 -4L9 -4z', x, y, k), C.shell[0], 1.8),
    wheelAt = (x, y, r, tones) =>
      fill(disc(x, y, r), C.dark[0], 2.4) +
      fill(disc(x, y, r * 0.87), '#e2f6fc', 1.4) +
      tones
        .map((c, i) =>
          fill(
            disc(x + Math.cos((i * Math.PI) / 3 - Math.PI / 3) * r * 0.54, y + Math.sin((i * Math.PI) / 3 - Math.PI / 3) * r * 0.54, r * 0.235),
            c,
            1.8,
          ),
        )
        .join('') +
      fill(disc(x, y, r * 0.14), C.dark[0], 1.4),
    SIX = [C.shell[0], C.allies[0], C.amber[0], C.glass[0], C.empire[0], Y],
    bul = (x, y, w, h, on) =>
      fill(
        `M${x - w / 2} ${y}L${x - w / 2} ${y - h * 0.55}Q${x - w * 0.42} ${y - h * 0.86} ${x} ${y - h}Q${x + w * 0.42} ${y - h * 0.86} ${x + w / 2} ${y - h * 0.55}L${x + w / 2} ${y}z`,
        on ? Y : PALE,
        on ? 2.2 : 1.8,
      ) + fill(box(x - w / 2 - 1, y - h * 0.2, w + 2, h * 0.24, 1), on ? C.brass[0] : PALE, on ? 2 : 1.6),
    hot = (x, y, deg, k = 1) =>
      fill(move(box(-6, -3.4, 12, 6.8, 1), x, y, k, deg), '#ff7a4d', 1.8) + fill(move(box(-7, -4, 4, 8, 1), x, y, k, deg), Y, 1.4),
    // his gun, for the card of the finder
    loot2 = (x, y, k, deg) =>
      [
        'M-52 -7L-22 -8L-22 4L-34 5L-50 14z',
        'M2 4L16 4L24 28L10 31z',
        'M-18 4L-7 4L-11 21L-21 19z',
        'M18 -6L52 -6L52 1L18 1z',
        'M-24 -10L22 -10L22 6L-24 6z',
      ]
        .map((d) => fill(move(d, x, y, k, deg), Y, 2))
        .join(''),
    ring = (x, y, r, w, c = Y) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="${w + 3}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;

  Object.assign(A.DRAWN, {
    // the assault rifle: amps
    'ar-under': () =>
      rnd(6, (i) => ln(28, 36 + (i - 2.5) * 2.4, 88, 36 + (i - 2.5) * 10.5, 1.8)) +
      ln(28, 36, 84, 36, 5.5) +
      me(18, 36) +
      foe(98, 36, 1) +
      foe(93, 15, 1) +
      foe(93, 57, 1),
    'ar-hungry': () =>
      [10, 32, 50, 64, 75].map((x, i) => fill(disc(x, 36, 4.6 + i * 0.7), i > 1 ? Y : PALE, i > 1 ? 2 : 1.6)).join('') +
      fill('M80 34L87 24L91 32L97 21L101 30L107 20L114 30L114 8Q88 6 80 34z', C.shell[0]) +
      fill('M80 38L87 48L91 40L97 51L101 42L107 52L114 42L114 64Q88 66 80 38z', C.shell[0]),
    'ar-load-on-the-run': () => stroke('M10 22h20M6 34h16M12 46h14') + man(66, 36, 1) + clip(40, 55, 0.62, -34, PALE) + clip(102, 32, 0.95, 8),
    'ar-stay-on-him': () =>
      ln(24, 36, 50, 36, 3.4) +
      me(14, 36) +
      ring(82, 36, 25, 4.4) +
      ring(82, 36, 15.5, 2.6) +
      stroke('M82 4v11M82 57v11M50 36h11M103 36h11', 4) +
      foe(82, 36, 1),
    'ar-fat-fifth': () => rnd(4, (i) => bul(14 + i * 15, 54, 9, 32, 0)) + bul(90, 60, 28, 50, 1),
    'ar-legs': () =>
      cone(56, 28, 60, 20, 'none', 1) +
      cone(56, 28, 60, 7, Y) +
      line('M36 32L24 60L16 60M36 32L48 60L56 60', 5) +
      fill(box(4, 20, 40, 14, 3), C.steel[0]) +
      fill(box(42, 23, 14, 8, 2), C.dark[0]),
    'ar-hot-brass': () =>
      ln(26, 14, 112, 14, 3.4, PALE) +
      me(16, 14) +
      hot(26, 46, 20) +
      hot(42, 58, -40) +
      hot(50, 38, 70) +
      hot(84, 58, 15) +
      hot(96, 40, -30) +
      hot(108, 56, 60) +
      foe(68, 48, 2) +
      stroke('M36 34q-4 -4 0 -8M82 38q-4 -4 0 -8', 2.2),
    // its variants
    snake: () =>
      wall(48, 32, 13, 40) +
      crawl(
        [
          [22, 54],
          [34, 40],
          [38, 18],
          [56, 9],
          [73, 20],
          [74, 38],
          [82, 48],
        ],
        14,
        3.2,
        5,
      ) +
      snout(87, 49, -14) +
      me(12, 58) +
      foe(110, 44),
    swarm: () => me(12, 36) + whirl(66, 36, 22, 9, 4.6) + magnet(66, 36, 1.1) + foe(108, 14) + foe(110, 56),
    leftovers: () =>
      dash('M16 50Q30 8 54 24') +
      me(14, 56) +
      `<circle cx="64" cy="40" r="27" fill="none" stroke="${C.soviets[0]}" stroke-width="2.600" stroke-dasharray="6 5"/>` +
      clip(62, 38, 1, 24) +
      blink(66, 42, 6) +
      foe(104, 26) +
      chev(96, 50, 2, INK, -1),
    'ink-shadow': () =>
      ln(26, 18, 92, 32, 3.4, INK) + ln(26, 54, 92, 40, 3.6) + you2(18, 16) + me(18, 56) + dash('M18 28v16', INK, 2.6) + foe(100, 36, 1),
    // snake
    'two-heads': () =>
      crawl(
        [
          [22, 36],
          [32, 29],
          [42, 40],
          [50, 36],
        ],
        5,
        3.4,
        4.6,
      ) +
      crawl(
        [
          [62, 28],
          [70, 14],
          [84, 12],
        ],
        5,
        3.6,
        4.6,
      ) +
      crawl(
        [
          [62, 44],
          [70, 58],
          [84, 60],
        ],
        5,
        3.6,
        4.6,
      ) +
      me(12, 36) +
      foe(56, 36, 1) +
      snout(88, 12, 6) +
      snout(88, 60, -6) +
      foe(111, 14) +
      foe(111, 58),
    'tail-first': () =>
      crawl(
        [
          [24, 58],
          [46, 62],
          [80, 62],
          [104, 44],
          [98, 16],
          [72, 8],
          [52, 20],
        ],
        15,
        3,
        5,
      ) +
      snout(54, 24, 42) +
      me(12, 56) +
      foe(72, 38, 1),
    'coils-up': () => wall(50, 0, 34, 10) + wall(50, 62, 34, 10) + whirl(67, 36, 13, 7, 4.6) + me(12, 36) + ln(22, 36, 38, 36, 3) + foe(102, 36, 1),
    // swarm
    'on-his-back': () =>
      whirl(20, 38, 10, 5, 3, PALE) +
      chev(38, 38, 2) +
      whirl(71, 36, 18, 8, 4.4) +
      foe(71, 36) +
      magnet(71, 19, 0.75) +
      foe(106, 16, 1) +
      foe(106, 57, 1),
    'walking-swarm': () =>
      dash('M30 58Q44 30 62 32') +
      whirl(40, 46, 8, 5, 2.8, PALE) +
      line('M20 56Q50 70 66 44', 2, C.wood[0]) +
      whirl(74, 32, 15, 7, 4.4) +
      magnet(74, 32, 0.8) +
      me(12, 56) +
      fill('M106 8L106 26L110.500 22L114 29L117 27.500L113.500 20.500L119 20z', '#ffffff', 1.8),
    'never-lets-go': () =>
      wall(36, 0, 58, 8) +
      wall(36, 64, 58, 8) +
      rnd(3, (i) => fill(disc(23 + i * 7, 36, 2.6), Y, 1.6)) +
      whirl(66, 36, 19, 10, 4.4) +
      stroke('M61 34v-4q0 -5 5 -5t5 5v4', 3) +
      fill(box(58, 33, 16, 12, 2), Y, 2.2) +
      fill(disc(66, 39, 1.6), INK, 1) +
      me(10, 36) +
      foe(109, 24) +
      foe(109, 50),
    // leftovers
    'little-turret': () =>
      ln(52, 30, 90, 16, 3) +
      ln(52, 32, 90, 32, 3) +
      ln(52, 34, 90, 50, 3) +
      line('M34 40L18 48L14 64M36 42L50 50L54 64', 4, C.dark[2]) +
      clip(34, 32, 1.05, 10) +
      fill(box(40, 27, 18, 9, 2), C.steel[0]) +
      blink(34, 34, 4.5) +
      foe(100, 14, 1) +
      foe(102, 44, 1),
    'daisy-chain': () =>
      line('M18 50Q38 64 56 50T98 48', 2, C.dark[2]) +
      fill(star(18, 38, 15, 8, 9), Y) +
      clip(17, 37, 0.45, 10, C.shell[0]) +
      fill(star(52, 36, 21, 12, 10), Y) +
      clip(51, 35, 0.55, 10, C.shell[0]) +
      fill(star(94, 36, 25, 16, 11), Y) +
      foe(94, 36, 0),
    'shoot-it': () =>
      ln(22, 36, 44, 36, 3.6) +
      fill(star(68, 36, 34, 21, 11), Y) +
      clip(66, 34, 0.9, 10, C.shell[0]) +
      ring(68, 36, 6, 2.4, '#ffffff') +
      me(14, 36) +
      foe(94, 14, 1) +
      foe(98, 56, 1),
    // ink shadow
    'shadow-looks-along': () =>
      dash('M30 14L112 12') +
      ln(26, 20, 90, 44, 3.4, INK) +
      ln(48, 58, 90, 50, 3.6) +
      fill(arrow(18, 16, 52, -0.04, 0.24, 5), Y, 1.8) +
      you2(18, 16) +
      me(40, 60) +
      foe(100, 48, 1),
    'three-shadows': () =>
      [12, 26, 40].map((x, i) => ln(x + 8, 12 + i * 16, 94, 34, 2.6, INK)).join('') +
      ln(66, 58, 95, 42, 3) +
      you2(12, 12) +
      you2(26, 28) +
      you2(40, 44) +
      me(56, 60) +
      foe(104, 36, 1),
    'crossed-fire': () =>
      ln(24, 16, 108, 58, 3.4, INK) +
      ln(24, 56, 108, 14, 3.6) +
      fill(star(66, 36, 24, 13, 10), Y) +
      fill(star(66, 36, 12, 7, 8), '#ff7a4d', 1.8) +
      you2(16, 14) +
      me(16, 58),
    // recipes
    'long-snake': () =>
      foe(38, 24, 1) +
      foe(64, 48, 1) +
      foe(90, 24, 1) +
      crawl(
        [
          [18, 44],
          [27, 30],
          [38, 24],
          [51, 36],
          [64, 48],
          [77, 36],
          [88, 25],
          [98, 34],
        ],
        21,
        2.8,
        4.6,
      ) +
      snout(103, 42, 48) +
      fill(disc(38, 24, 5.4), '#1f6ff0') +
      fill(disc(64, 48, 5.4), '#1f6ff0') +
      fill(disc(90, 24, 5.4), '#1f6ff0') +
      me(10, 50),
    'angry-swarm': () =>
      fill(star(58, 36, 36, 25, 12), Y) +
      whirl(58, 36, 17, 9, 4.8, C.soviets[0]) +
      stroke('M49 30l7 4M67 30l-7 4', 3) +
      fill(disc(54, 38, 2), INK, 1) +
      fill(disc(62, 38, 2), INK, 1) +
      foe(102, 14, 2) +
      foe(104, 58, 2),
    'brass-bomb': () =>
      fill(star(56, 36, 23, 13, 10), Y) +
      clip(55, 35, 0.6, 10, C.shell[0]) +
      rnd(8, (i) => hot(56 + Math.cos(i * 0.785 + 0.39) * 36, 36 + Math.sin(i * 0.785 + 0.39) * 28, i * 45 + 22)) +
      foe(106, 36, 2),
    // factions
    'ar-lightning': A.DRAWN.lightning,
    'ar-cold': () =>
      rnd(3, (i) => ring([18, 52, 96][i], 36, [9.5, 12, 15][i], [1.6, 4, 8][i], ICE) + foe([18, 52, 96][i], 36)) +
      chev(30, 36, 1, PALE2) +
      chev(70, 36, 1, PALE2),
    'ar-mind': () =>
      ln(22, 54, 46, 46, 3.4) +
      ln(66, 38, 94, 22, 4, PLUM) +
      fill(star(74, 34, 9, 4.5, 7), Y, 1.6) +
      me(14, 56) +
      foe(54, 44, 1) +
      fill(move(box(4, -2, 14, 4.4, 1), 54, 44, 1, -30), C.steel[0], 1.6) +
      `<path d="M46 26q0 -9 9 -9t9 8q0 7 -7 7t-6 -6q0 -4 5 -4" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M46 26q0 -9 9 -9t9 8q0 7 -7 7t-6 -6q0 -4 5 -4" fill="none" stroke="${PLUM}" stroke-width="3" stroke-linecap="round"/>` +
      foe(104, 16, 1),

    // the pistols: amps
    'pistol-last-word': () =>
      rnd(5, (i) => fill(disc(12 + i * 11, 12, 4), PALE, 1.6)) +
      fill(star(94, 42, 27, 16, 11), '#ffffff', 2.4) +
      ln(24, 42, 76, 42, 6) +
      me(14, 42) +
      foe(94, 42, 0) +
      fill(box(76, 4, 36, 8, 2), PALE, 1.8) +
      fill(box(76, 4, 9, 8, 2), C.soviets[0], 1.8),
    'pistol-load-on-the-run': () =>
      stroke('M42 20h16M38 30h14') +
      man(82, 36, 1) +
      wheelAt(20, 26, 17, [Y, Y, Y, Y, Y, Y]) +
      [
        [50, 48, 30],
        [62, 62, -25],
        [98, 60, 60],
      ]
        .map(([x, y, a]) => fill(move(box(-6, -3.4, 12, 6.8, 1), x, y, 1, a), C.brass[0], 1.8))
        .join(''),
    'pistol-all-at-once': () =>
      rnd(7, (i) => ln(28 + (i % 3) * 9, 36 + (i - 3) * 2.6 * (1 + (i % 3) * 0.2), 84 - (i % 2) * 14, 36 + (i - 3) * 8.6, 3)) +
      me(16, 36) +
      foe(100, 36, 2),
    'pistol-quick-draw': () =>
      ln(40, 40, 84, 40, 4) +
      fill(star(38, 40, 19, 9, 9), Y) +
      me(16, 40) +
      foe(96, 40, 1) +
      fill(box(100, 38.5, 15, 3.4, 1), C.steel[0], 1.6) +
      clock(66, 13, 8, 0, 0.12),
    'pistol-paint': () =>
      ln(24, 36, 54, 36, 2.4, C.soviets[2]) +
      ln(48, 10, 74, 28, 3.4) +
      ln(48, 62, 74, 44, 3.4) +
      fill('M62 34Q58 20 70 22Q72 10 84 16Q96 10 96 22Q110 22 104 34Q112 46 100 48Q98 62 90 54Q86 68 80 54Q66 60 70 48Q58 46 62 34z', C.soviets[0]) +
      fill(disc(108, 14, 3), C.soviets[0], 1.6) +
      fill(disc(110, 58, 2.6), C.soviets[0], 1.6) +
      me(14, 36) +
      me(40, 8) +
      me(40, 64) +
      foe(84, 36),
    'pistol-empty-hand': () =>
      fill(poly([2, 28], [20, 24], [20, 50], [2, 48]), C.dark[0]) +
      fill('M16 24Q24 14 38 16L46 18L46 56L34 58Q20 58 16 46z', Y) +
      rnd(4, (i) => fill(pill(36, 20.5 + i * 10.5, [51, 54, 52, 47][i], 20.5 + i * 10.5, 10.5), Y, 2)) +
      fill(pill(26, 30, 43, 40, 10), Y, 2) +
      fill(star(72, 36, 18, 8, 9), '#ff7a4d') +
      stroke('M80 22h12M82 50h10', 2.6) +
      foe(100, 36) +
      chev(111, 36, 1),
    'pistol-finders': () =>
      dash('M94 46Q62 -14 26 36', INK, 2.6) +
      loot2(60, 20, 0.62, -10) +
      stroke('M80 10l8 2M80 20l9 4', 2.4) +
      fill('M20 42L21 28L33 36z', Y, 2) +
      me(16, 54) +
      fill(disc(102, 54, 7.5), PALE, 1.8) +
      stroke('M98.500 50.500l7 7M105.500 50.500l-7 7', 2.6),
    // their variants
    'coin-toss': () =>
      wall(76, 34, 12, 38) +
      ln(20, 48, 54, 18, 3.6) +
      ln(62, 16, 98, 40, 3.6) +
      stroke('M44 6q4 -4 9 -3M72 8q-2 -4 -7 -5', 2.2) +
      coinAt(58, 15, 10) +
      me(14, 54) +
      foe(104, 46, 1),
    pocketful: () =>
      gun(34, 54, 0.72, 0, PALE) +
      me(14, 56) +
      gun(66, 28, 1, 35) +
      stroke('M44 14Q52 4 66 4M88 42Q80 54 68 54', 3) +
      dash('M22 44Q32 28 44 26') +
      foe(104, 30, 1),
    'wild-wheel': () => wheelAt(60, 36, 32, SIX),
    'roll-call': () =>
      ln(24, 36, 58, 24, 3) +
      ln(24, 38, 90, 42, 3) +
      ln(24, 40, 58, 58, 3) +
      me(14, 38) +
      foe(66, 24, 0) +
      foe(100, 44, 0) +
      foe(66, 60, 0) +
      red(66, 8, 4.6) +
      red(100, 27, 4.6) +
      red(66, 43, 4.6),
    // coin toss
    'two-coins': () =>
      ln(20, 22, 44, 50, 3) + ln(48, 54, 72, 18, 3.8) + ln(76, 14, 98, 44, 5) + coinAt(47, 55, 9) + coinAt(75, 14, 9) + me(14, 16) + foe(104, 52, 1),
    'small-change': () =>
      ln(24, 36, 48, 36, 4) +
      ln(60, 30, 94, 16, 3) +
      ln(60, 42, 94, 56, 3) +
      fill('M62 26A11 11 0 1 0 48 45L53 38L56 37z', Y) +
      fill('M65 29A11 11 0 0 1 51 48L56 41L59 40z', Y) +
      me(14, 36) +
      foe(103, 15, 1) +
      foe(103, 57, 1),
    'heads-or-tails': () =>
      fill(star(36, 36, 33, 24, 14), Y) +
      fill(disc(36, 36, 19), C.sun[2]) +
      fill(disc(30, 32, 2.2), INK, 1) +
      fill(disc(42, 32, 2.2), INK, 1) +
      fill('M27 39h18q-2 10 -9 10t-9 -10z', C.shell[0], 1.8) +
      fill(disc(92, 36, 19), PALE) +
      fill(disc(92, 36, 13), PALE, 1.6) +
      stroke('M85 36h14', 2.6),
    // pocketful
    'comes-back-loaded': () =>
      dash('M24 40Q56 0 90 22', PALE2, 3) +
      line('M94 50Q66 74 34 58', 4) +
      fill('M22 50L38 49L32 64z', Y, 2) +
      gun(62, 52, 0.95, 200) +
      me(14, 42) +
      foe(102, 34, 1),
    'keeps-firing': () =>
      ln(66, 30, 92, 18, 3) +
      ln(68, 42, 92, 52, 3) +
      ln(42, 30, 26, 20, 3) +
      stroke('M36 50Q42 62 56 63M80 32Q78 14 62 11', 3) +
      gun(56, 38, 0.95, -20) +
      foe(102, 14, 1) +
      foe(102, 56, 1) +
      foe(16, 14, 1),
    'left-and-right': () =>
      ln(46, 12, 92, 16, 3.6) + ln(46, 53, 92, 56, 3.6) + me(12, 36) + gun(32, 18, 0.8, 0) + gun(32, 58, 0.8, 0) + foe(102, 16, 1) + foe(102, 56, 1),
    // wild wheel
    'turn-the-wheel': () => wheelAt(50, 38, 27, SIX) + fill(arrow(50, 38, 36, -1.1, 0.5, 9), Y) + fill('M92 30L112 38L92 46z', PALE, 1.8),
    'same-again': () =>
      ln(34, 42, 84, 42, 5, C.shell[0]) +
      line('M98 26Q84 2 58 6Q36 8 28 20', 3.6) +
      fill('M20 30L22 13L36 22z', Y, 2) +
      fill(disc(20, 46, 14), C.shell[0]) +
      fill(disc(20, 46, 5), C.dark[0], 1.6) +
      foe(98, 42, 2),
    'one-is-gold': () =>
      ln(48, 36, 114, 36, 7) +
      wheelAt(26, 36, 24, [PALE, PALE, PALE, PALE, PALE, PALE]) +
      fill(star(39, 36, 13, 8, 9), Y, 2) +
      foe(76, 36, 1) +
      foe(103, 36, 1),
    // roll call
    'twice-the-name': () =>
      ln(24, 38, 80, 42, 2.8) +
      ln(24, 44, 80, 47, 2.8) +
      ln(24, 50, 80, 52, 2.8) +
      me(14, 44) +
      foe(90, 47, 1) +
      red(70, 15, 5) +
      red(90, 13, 5) +
      red(110, 15, 5),
    'around-the-corner': () => wall(48, 26, 14, 46) + line('M20 52L36 12L76 12L92 40', 3.6) + me(14, 58) + foe(96, 52, 1) + red(108, 32, 5),
    'last-on-the-list': () =>
      foe(16, 52, 0) +
      foe(48, 52, 1) +
      fill(star(94, 52, 19, 12, 10), '#ff7a4d') +
      foe(94, 52, 0) +
      red(16, 34, 3.4, 3) +
      red(48, 28, 6, 4.4) +
      red(94, 18, 11, 7),
    // recipes
    'noon-sharp': () =>
      fill(box(31, 2, 10, 8, 2), C.brass[0]) +
      fill(disc(36, 39, 27), C.brass[0], 2.4) +
      fill(disc(36, 39, 20), '#ffffff', 2) +
      fill('M36 41L31 39L36 21L41 39z', Y, 2) +
      stroke('M36 57v-2M54 39h-2M18 39h2', 2.6) +
      foe(84, 27, 1) +
      foe(103, 57, 1) +
      red(84, 8, 4.6) +
      red(104, 37, 4.6),
    'bank-job': () =>
      ln(20, 56, 48, 42, 3.4) +
      [
        [102, 14],
        [108, 40],
        [84, 58],
        [34, 14],
      ]
        .map(([x, y]) => ln(58, 36, x, y, 3.4))
        .join('') +
      coinAt(58, 36, 13) +
      me(12, 60) +
      foe(102, 13, 1) +
      foe(106, 40, 1) +
      foe(83, 58, 1) +
      foe(32, 14, 1),
    juggler: () =>
      man(60, 45) + stroke('M20 38Q18 16 38 10M82 10Q102 16 100 38', 2.6) + gun(22, 48, 0.72, -60) + gun(60, 11, 0.8, 10) + gun(98, 46, 0.72, 60),
    // factions
    'pistol-spark': () =>
      ln(18, 56, 26, 52, 3) +
      zig(36, 42, 54, 22, C.soviets[2]) +
      zig(62, 20, 82, 44, C.soviets[2]) +
      zig(88, 42, 104, 22, C.soviets[2]) +
      me(10, 60) +
      foe(32, 48, 1) +
      foe(58, 16, 1) +
      foe(84, 48, 1) +
      foe(108, 16, 1),
    'pistol-cold': () =>
      ln(26, 36, 38, 36, 5, ICE) +
      ln(50, 36, 62, 36, 5, ICE) +
      me(14, 36) +
      fill(star(92, 36, 24, 15, 6), ICE) +
      stroke('M92 8v8M92 56v8M116 22l-6 4M116 50l-6 -4', 2.4) +
      foe(92, 36),
    'pistol-bounce': () =>
      wall(28, 0, 38, 9) +
      wall(64, 63, 38, 9) +
      line('M20 48L48 13L82 59L96 38', 3, PLUM) +
      fill(star(48, 13, 8, 4, 8), Y, 1.4) +
      fill(star(82, 59, 8, 4, 8), Y, 1.4) +
      fill(poly([101, 30], [99, 42], [90, 36]), PLUM, 1.8) +
      me(14, 54) +
      foe(107, 20, 1),
  });
  for (const id of ['ar-hungry', 'ar-fat-fifth', 'ar-cold', 'heads-or-tails', 'last-on-the-list', 'wild-wheel', 'juggler']) A.STILL.add(id);
})(typeof self !== 'undefined' ? self : globalThis);
