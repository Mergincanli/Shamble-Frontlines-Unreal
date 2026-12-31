// Draws the BreakRifle of round 3: the gun, all its parts, the pictures on its cards and what its tricks look like on the range.
// Same rules as art.js: a gun is a list of shapes from back to front, x runs from the butt to the muzzle, and the sheet is mirrored at the end.
(function (root) {
  const A = root.ART;
  if (!A) return;
  const { C, Y, INK, PALE, PALE2, r1, box, disc, poly, star, faction, crown, ln, fill, me, foe, wall, zig, chev, cone, clock, rnd } = A.KIT,
    PI = Math.PI,
    HOLE = '#1d2126',
    ICE = '#bfeaff',
    WHITE = ['#f4ead2', '#d8c9a4', '#ffffff'],
    PAPER = ['#e6ddc8', '#c9bda2', '#ffffff'],
    ROPE = ['#d9b878', '#a98647', '#f3dfae'],
    IRON = ['#4b545c', '#333a41', '#79848d'],
    OLIVE = ['#7d8a4e', '#5b6637', '#a3b06d'],
    SKIN = ['#e3a77c', '#bd7f56', '#f6cba8'],
    GUM = ['#e06a78', '#b0444f', '#f59aa4'],
    SPUD = ['#d39a4c', '#a06f2c', '#edc488'];

  // ---- small tools, the same as in art-more-b.js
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
  // the same path, looking the other way
  const flip = (d) => {
    let i = 0;
    return d.replace(/-?\d*\.?\d+/g, (n) => (i++ % 2 ? n : String(-n)));
  };
  // draws something small on its own sheet and sets it down on the big one
  const stamp = (S, x, y, k, deg, draw) => {
    const T = new S.constructor();
    draw(T);
    for (const s of T.s) {
      const o = { ...s };
      for (const n of ['d', 'low', 'top', 'line']) if (s[n]) o[n] = move(s[n], x, y, k, deg);
      if (s.line) o.w = Math.max(1.4, s.w * Math.min(1, k * 1.25));
      S.s.push(o);
    }
  };
  const pill = (x1, y1, x2, y2, w) => {
    const l = Math.hypot(x2 - x1, y2 - y1) || 1,
      a = (-(y2 - y1) / l) * (w / 2),
      b = ((x2 - x1) / l) * (w / 2);
    return `M${r1(x1 - a)} ${r1(y1 - b)}L${r1(x2 - a)} ${r1(y2 - b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x2 + a)} ${r1(y2 + b)}L${r1(x1 + a)} ${r1(y1 + b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x1 - a)} ${r1(y1 - b)}z`;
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
  // a rope or a pipe along points, w is half its thickness
  const rope = (S, by, pts, w, c, n = 30) => {
    const f = through(pts),
      side = (t, k) => {
        const [x, y] = f(t),
          [a, b] = f(Math.max(0, t - 0.004)),
          [p, q] = f(Math.min(1, t + 0.004)),
          l = Math.hypot(p - a, q - b) || 1;
        return [x - ((q - b) / l) * w * k, y + ((p - a) / l) * w * k];
      },
      edge = (k) => Array.from({ length: n + 1 }, (_, i) => side(i / n, k));
    return S.put(by, poly(...edge(-1), ...edge(1).reverse()), c, { low: poly(...edge(0.25), ...edge(1).reverse()) });
  };
  const loop = (x, y, r, w) => disc(x, y, r) + disc(x, y, r - w);
  // the fat brass shell of this gun, nose forward
  const shell = (S, by, x, y, k, deg, c = 'shell') =>
    stamp(S, x, y, k, deg, (T) => {
      T.put(by, 'M10 -11L20 -11Q36 -9 42 0Q36 9 20 11L10 11z', c, { low: 'M10 4L38 4Q32 9 20 11L10 11z' });
      T.bar(by, -30, -13, 44, 26, 'brass', 3).bar(by, -34, -15, 7, 30, 'brass', 2);
    });

  // ================================================================ the gun
  // Broad butt, a high square block, a hinge as thick as a thumb and a muzzle with three open windows.
  // it is drawn around y = 56 and set down a bit lower, so that there is room for what sits on top
  const DOWN = 15;
  A.DRAW.break = (S, has, side, F) => {
    const T = new S.constructor(),
      o = rifle(T, has, side, F);
    stamp(S, 0, DOWN, 1, 0, (Q) => (Q.s = T.s));
    for (const id in T.at) S.mark(id, T.at[id][0], T.at[id][1] + DOWN);
    return o;
  };
  const rifle = (S, has, side, F) => {
    const man = has('man-in-the-barrel'),
      cough = has('wall-cough'),
      rig = has('rigged'),
      bow = has('ballista'),
      end = man ? 410 : cough ? 436 : rig ? 462 : 430;

    // ---- the stock, one for every side
    if (side === 'soviets') {
      S.put('', 'M24 60L108 52Q128 52 142 60L142 92Q128 94 118 102L74 112L32 128Q22 96 24 60zM52 78L56 104L84 96L102 84L98 74z', 'amber', {
        even: 1,
        low: 'M26 112L52 106L56 104L84 96L102 84L142 80L142 92Q128 94 118 102L74 112L32 128Q28 120 26 112z',
        top: 'M36 65L108 57L108 60L36 69z',
      });
    } else if (side === 'allies') {
      S.put('', 'M24 58L142 58L142 74L24 76z', 'dark', { low: 'M24 68L142 66L142 74L24 76z', top: 'M34 61L132 61L132 64L34 64z' });
      S.put('', 'M24 104L88 92L112 72L132 72L104 104L30 124z', 'dark', { low: 'M27 114L98 98L126 72L132 72L104 104L30 124z' });
      S.bar('', 46, 48, 66, 13, 'steel', 6);
    } else if (side === 'empire') {
      S.put('', 'M20 70Q50 40 100 52Q126 54 142 60L142 92Q112 88 96 104Q74 126 34 132Q56 108 48 92Q40 80 20 70z', ['#5b2a52', '#3d1a38', '#8f4d83'], {
        low: 'M34 132Q56 108 50 98Q84 104 104 84Q120 76 142 80L142 92Q112 88 96 104Q74 126 34 132z',
        top: 'M44 62Q68 50 100 57L100 60Q70 54 48 65z',
      });
      S.ink('', 'M62 74Q86 62 118 70', 2.2);
    } else {
      S.put('', 'M24 60L104 53Q126 53 142 60L142 92Q128 93 116 101L74 111L32 127Q22 96 24 60z', 'walnut', {
        low: 'M26 111L72 97L112 82L142 78L142 92Q128 93 116 101L74 111L32 127Q28 120 26 111z',
        top: 'M36 65L104 58L104 61L36 69z',
      });
      S.ink('', 'M50 78Q74 70 104 72M58 90Q78 84 92 82', 2);
    }
    if (side !== 'empire') {
      S.put('', box(9, 54, 17, 76, 6), 'dark', { low: 'M9 104L26 104L26 124Q26 130 20 130L15 130Q9 130 9 124z' });
      S.ink('', 'M13 70h9M13 82h9M13 94h9M13 106h9', 2.2);
    } else
      S.put('', 'M10 62L24 66Q46 80 54 94Q60 110 38 134L28 136Q48 108 38 94Q30 80 10 74z', 'brass', {
        low: 'M28 136Q48 108 40 98L54 94Q60 110 38 134z',
      });

    // ---- the lever under the block
    rope(
      S,
      '',
      [
        [150, 88],
        [149, 108],
        [157, 123],
        [176, 128],
        [195, 122],
        [204, 107],
        [206, 88],
      ],
      3.6,
      'steel',
    );
    S.ink('', 'M178 90q-3 10 5 18', 4.5);

    // ---- barrel, fore-end and brake
    if (man) pipe(S, has, side);
    else {
      S.bar('', 204, 42, 178, 28, 'steel', 4);
      S.bar('', 212, 37, 20, 38, 'dark', 4).bar('', 322, 39, 13, 34, 'dark', 3);
      if (side === 'empire')
        S.put('', 'M214 70L330 70Q338 74 330 84L318 94L236 98Q214 98 214 84z', ['#5b2a52', '#3d1a38', '#8f4d83'], {
          low: 'M214 84L330 84L318 94L236 98Q214 98 214 84z',
        });
      else
        S.put(
          '',
          'M214 70L324 70Q334 72 330 82Q326 94 314 94L236 98Q214 98 214 84z',
          side === 'soviets' ? 'amber' : side === 'allies' ? 'dark' : 'walnut',
          {
            low: 'M214 84L329 84Q326 94 314 94L236 98Q214 98 214 84z',
          },
        );
      for (let i = 0; i < 5; i++) S.ink('', `M${240 + i * 17} 77l-4 13`, 2.6);
      if (!cough && !rig) brake(S, side, bow || has('piercing-ammo'));
    }

    // ---- the block: a square iron box with a brass seam where it breaks open
    S.bar('', 196, 40, 13, 48, 'brass', 3);
    S.put('', 'M134 44Q134 34 144 34L194 34Q201 34 201 42L201 90Q201 96 194 96L142 96Q134 96 134 88z', 'steel', {
      low: 'M134 76L201 76L201 90Q201 96 194 96L142 96Q134 96 134 88z',
      top: 'M145 38L192 38L192 42L145 42z',
    });
    S.put('', box(145, 50, 40, 20, 4), 'dark', { top: box(149, 53, 32, 2.6, 1) });
    for (const [x, y] of [
      [140, 88],
      [195, 88],
    ])
      S.put('', disc(x, y, 2.6), 'dark');
    // the latch, and the hinge pin
    if (!has('break-cracked-glass'))
      S.put('', 'M140 35L146 20Q150 15 158 18L166 23L160 29L156 28L158 35z', 'dark', { top: 'M146 24L150 20L160 23L159 25L151 23L148 27z' });
    S.ball('', 214, 88, 11, 'steel').ink('', 'M209 85l10 6', 3);

    // ---- what the other cards put on it
    if (rig) rigged(S, has);
    if (cough) coughing(S, has);
    if (bow) ballista(S, has, end, man || cough || rig);
    if (has('piercing-ammo') && !man && !cough && !rig)
      S.put('piercing-ammo', bow ? 'M446 46L479 56L446 66z' : 'M424 48L446 48L478 57L446 66L424 66z', 'sun', {
        low: bow ? 'M446 58L472 58L446 66z' : 'M424 59L470 59L446 66L424 66z',
      }).mark('piercing-ammo', 452, 54);
    amps(S, has, { man, cough, rig, bow, end });

    if (F) {
      S.put(F, poly([160, 72], [174, 72], [164, 94], [150, 94]), side);
      S.put(F, poly([180, 72], [190, 72], [180, 94], [170, 94]), side);
      S.mark(F, 170, 84);
      if (man || cough || rig) crown(S, side, F, side === 'soviets' ? 372 : 366, man ? 30 : 42, man ? 54 : 28);
      else if (side === 'soviets') for (let i = 0; i < 3; i++) S.bar(F, 344 + i * 11, 40 - i, 7, 32 + 2 * i, 'soviets', 3);
      else if (side === 'allies') S.bar(F, 344, 38, 24, 36, 'allies', 4).bar(F, 349, 47, 14, 18, 'glass', 3);
      else S.put(F, 'M338 42L372 26L372 42zM338 70L372 86L372 70z', 'empire');
    }
    return { x: end };
  };

  // the muzzle: square with three windows, a drum, a flat plate or fins
  function brake(S, side) {
    if (side === 'soviets') {
      S.bar('', 372, 28, 58, 56, 'dark', 12);
      for (const [x, y] of [
        [387, 43],
        [387, 69],
        [401, 56],
        [415, 43],
        [415, 69],
      ])
        S.put('', disc(x, y, 5.6), HOLE);
    } else if (side === 'allies') {
      S.put('', 'M370 38L388 28L432 28L432 84L388 84L370 74z', 'steel', {
        low: 'M370 66L432 66L432 84L388 84L370 74z',
        top: 'M388 32L428 32L428 35L388 35z',
      });
      for (let i = 0; i < 2; i++) S.put('', `M${392 + i * 19} 40L${405 + i * 19} 40L${399 + i * 19} 72L${386 + i * 19} 72z`, HOLE);
    } else if (side === 'empire') {
      S.bar('', 372, 44, 58, 24, 'steel', 4);
      for (let i = 0; i < 4; i++)
        S.put('', `M${374 + i * 14} 56L${382 + i * 14} 24L${388 + i * 14} 24L${385 + i * 14} 56L${388 + i * 14} 88L${382 + i * 14} 88z`, 'brass', {
          low: `M${374 + i * 14} 56L${385 + i * 14} 56L${388 + i * 14} 88L${382 + i * 14} 88z`,
        });
    } else {
      S.bar('', 372, 31, 54, 50, 'dark', 5);
      for (let i = 0; i < 3; i++) S.put('', box(379 + i * 15, 39, 9, 34, 4), HOLE);
      S.bar('', 421, 27, 11, 58, 'steel', 4);
    }
  }

  // ---- Ballista: a bow on the barrel, a hook in the muzzle and the rope on your hip
  function ballista(S, has, end, busy) {
    const by = 'ballista',
      chain = has('ship-chain');
    if (!busy) {
      S.bar(by, end - 4, 51, 26, 10, 'wood', 2);
      S.put(by, 'M446 30L456 28Q472 42 476 56Q472 70 456 84L446 82Q458 70 456 61L446 61L446 51L456 51Q458 42 446 30z', 'steel', {
        low: 'M476 56Q472 70 456 84L446 82Q458 70 456 61L446 61L446 56z',
      });
    }
    // the bow, seen a little from the side
    S.ink(by, 'M300 6L236 55L300 108', 3.4);
    S.put(by, 'M344 40Q344 14 298 2L294 10Q326 22 330 48L330 66Q326 92 294 102L298 112Q344 98 344 72z', 'wood', {
      low: 'M344 60L344 72Q344 98 298 112L294 102Q326 92 330 66L330 60z',
      top: 'M338 40Q334 22 306 10L304 12Q330 24 334 42z',
    });
    S.ball(by, 298, 5, 6, 'brass').ball(by, 298, 108, 6, 'brass').bar(by, 325, 42, 22, 28, 'brass', 4);
    if (chain) {
      const c = 'ship-chain';
      for (let i = 0; i < 6; i++) {
        const x = 226 + i * 19,
          y = 112 + Math.sin((i / 5) * PI) * 22;
        S.put(c, i % 2 ? box(x - 3, y - 6, 17, 12, 6) + box(x + 1, y - 2, 9, 4, 2) : box(x - 6, y - 9, 22, 18, 9) + box(x, y - 4, 10, 8, 4), 'sun', {
          even: 1,
        });
      }
      S.mark(c, 280, 132);
    } else {
      rope(
        S,
        by,
        [
          [284, 112],
          [306, 98],
          [322, 80],
          [330, 66],
        ],
        3.4,
        ROPE,
      );
      for (const q of [27, 19, 11]) S.put(by, loop(262, 114, q, 8), ROPE, { even: 1 });
      S.put(by, box(258, 86, 8, 57, 3), 'dark');
    }
    S.mark(by, 338, 20);
    if (has('tied-together')) {
      const t = 'tied-together';
      // two iron cuffs on one chain
      S.ink(t, 'M352 122L386 128', 5);
      for (const [x, y] of [
        [338, 118],
        [400, 130],
      ])
        S.put(t, disc(x, y, 17) + disc(x, y, 9), 'sun', { even: 1 }).bar(t, x - 5, y - 21, 10, 9, 'brass', 2);
      S.mark(t, 400, 128);
    }
    if (has('zipline')) {
      const z = 'zipline';
      S.ink(z, 'M262 16L262 40M240 40L284 40', 6);
      S.bar(z, 238, 35, 16, 11, 'sun', 5).bar(z, 270, 35, 16, 11, 'sun', 5);
      S.ball(z, 262, 14, 14, 'sun').ball(z, 262, 14, 5, 'dark').mark(z, 262, 14);
    }
    if (has('winch')) {
      const w = 'winch';
      S.put(w, star(262, 112, 31, 25, 12), 'sun')
        .put(w, disc(262, 112, 18), 'brass')
        .put(w, disc(262, 112, 6), 'dark');
      S.ink(w, 'M262 112L304 122', 8).bar(w, 298, 116, 13, 24, 'sun', 5).mark(w, 262, 112);
    }
  }

  // ---- Rigged: the next pack sits in a cup on the muzzle and ticks already
  function rigged(S, has) {
    const by = 'rigged',
      spud = has('hot-potato'),
      big = has('big-one'),
      loud = has('loud-tick');
    S.put(by, 'M366 44L384 40L404 24L410 24L410 90L404 90L384 74L366 70z', 'dark', { low: 'M366 62L410 62L410 90L404 90L384 74L366 70z' });
    if (big) {
      const b = 'big-one';
      S.ink(b, 'M418 88L408 104M452 88L462 104', 7);
      S.put(b, 'M404 30Q400 8 424 8Q430 14 428 20z', 'brass').put(b, 'M466 30Q470 8 446 8Q440 14 442 20z', 'brass');
      S.ink(b, 'M435 20L435 8M428 7h14', 5);
      S.ball(b, 435, 56, 38, 'shell').put(b, disc(435, 56, 28), WHITE);
      for (let i = 0; i < 12; i++)
        S.ink(
          b,
          `M${r1(435 + Math.sin((i * PI) / 6) * 24)} ${r1(56 - Math.cos((i * PI) / 6) * 24)}L${r1(435 + Math.sin((i * PI) / 6) * 20)} ${r1(56 - Math.cos((i * PI) / 6) * 20)}`,
          i % 3 ? 1.8 : 3,
        );
      S.ink(b, 'M435 56L435 37M435 56L449 63', 4.4)
        .put(b, disc(435, 56, 4), 'dark')
        .mark(b, 435, 40)
        .mark(by, 400, 80);
    } else {
      if (spud) {
        const p = 'hot-potato';
        S.ink(p, 'M424 16q-6 -6 0 -12M442 14q-6 -6 0 -12M458 20q-5 -5 1 -10', 3);
        S.put(p, 'M402 56Q400 28 430 24Q462 20 470 46Q478 76 452 90Q420 100 408 84Q402 74 402 56z', SPUD, {
          low: 'M404 70Q430 82 472 60Q472 80 452 90Q420 100 408 84Q404 78 404 70z',
        });
        S.ink(p, 'M412 48q4 -3 7 0M456 36q4 -1 6 3M418 84q4 3 8 1', 2.4).mark(p, 456, 34);
      } else {
        for (const [y, k] of [
          [26, 0],
          [66, 2],
          [46, 1],
        ])
          S.bar(by, 404, y, 58, 20, 'shell', 5).bar(by, 455, y + 1, 8, 18, WHITE, 3) && k;
        S.ink(by, 'M414 26v60', 6).ink(by, 'M462 56q12 -4 10 -18', 3);
      }
      S.ball(by, 436, 56, 17, 'brass')
        .put(by, disc(436, 56, 12.5), WHITE)
        .ink(by, 'M436 56L436 47M436 56L443 59', 3.2);
      S.ink(by, 'M444 24L448 10', 2.6).ball(by, 449, 8, 5, 'sun').mark(by, 436, 56);
      if (loud) {
        const l = 'loud-tick';
        S.put(l, 'M424 36Q412 26 414 12L396 4Q398 -2 408 0L446 2Q454 6 446 12Q432 18 434 36z', 'sun', {
          low: 'M424 36Q414 26 418 12L446 12Q432 18 434 36z',
        });
        S.put(l, 'M396 4Q398 -4 420 -1Q448 0 450 6Q444 12 420 11Q396 10 396 4z', 'brass').mark(l, 422, 10);
        S.ink(l, 'M386 2l-9 -5M385 14h-11M388 24l-9 6', 3);
      }
    }
    if (has('air-mail')) {
      const w = 'air-mail';
      S.put(w, 'M420 84Q398 88 384 110Q398 106 404 108Q398 114 398 120Q414 112 432 96z', WHITE)
        .put(w, box(414, 80, 44, 26, 3), PAPER)
        .ink(w, 'M436 80v26M414 92h44', 3)
        .put(w, box(442, 83, 12, 9, 1), 'shell')
        .mark(w, 436, 94);
    }
  }

  // ---- Wall cough: the muzzle has a face, and the face has a cold
  function coughing(S, has) {
    const by = 'wall-cough',
      sneeze = has('sneeze');
    // the scarf
    S.put(by, 'M344 78L372 76L374 128L362 122L352 130L342 122z', 'shell', { low: 'M343 108L373 108L374 128L362 122L352 130L342 122z' });
    S.put(by, poly([343, 90], [373, 88], [373, 98], [343, 100]), WHITE);
    // the ice bag on his head
    S.put(by, 'M378 24Q366 8 384 4Q392 -4 404 2Q424 0 422 14Q424 22 416 26z', ['#8fd0e6', '#5aa3c0', '#e2f6fc'], {
      top: 'M382 12Q386 6 394 6L394 9Q388 10 385 14z',
    }).bar(by, 394, -4, 14, 8, 'brass', 3);
    // the head: an iron pot with a big open mouth
    S.put(by, 'M362 56Q360 20 398 20Q426 20 432 40L432 44L426 84Q412 94 394 92Q362 88 362 56z', IRON, {
      low: 'M363 66Q392 80 428 70L426 84Q412 94 394 92Q366 88 363 66z',
      top: 'M374 38Q382 26 398 25L398 28Q384 30 378 40z',
    });
    S.put(by, sneeze ? 'M418 62Q440 58 442 72Q440 90 416 86Q408 74 418 62z' : 'M414 64Q440 60 440 74Q438 88 414 84Q408 74 414 64z', HOLE);
    S.put(by, 'M414 80Q424 74 434 82Q426 88 414 84z', GUM);
    // the eyes
    if (sneeze) S.ink(by, 'M388 40l14 6l-14 6M418 38l-7 6l8 5', 4);
    else {
      S.put(by, disc(398, 46, 11), WHITE).put(by, disc(420, 45, 8), WHITE);
      S.put(by, 'M387 46A11 11 0 0 1 409 46L387 46zM412 45A8 8 0 0 1 428 45z', IRON).ink(by, 'M401 51v1M422 50v1', 5.5);
      S.ink(by, 'M386 32l14 -4', 3.4);
    }
    S.ball(by, 434, 54, 10, 'soviets').put(by, 'M438 64q6 8 0 11q-7 -2 0 -11z', C.glass, {});
    S.put(by, 'M350 38L370 34L374 90L352 92Q344 66 350 38z', 'shell', { low: 'M347 66L372 64L374 90L352 92Q347 80 347 66z' });
    S.put(by, poly([347, 52], [371, 48], [372, 58], [346, 62]), WHITE).put(by, poly([348, 74], [373, 72], [374, 81], [350, 84]), WHITE);
    S.mark(by, 398, 46);
    if (sneeze) {
      // a feather, right under the nose
      S.put('sneeze', 'M450 56Q446 34 460 16Q470 4 478 6Q482 22 474 40L466 38L470 48L460 58L454 52z', 'sun', {
        low: 'M452 58Q466 34 478 6Q482 22 474 40L466 38L470 48L460 58z',
      })
        .ink('sneeze', 'M446 70Q458 40 472 14', 2.6)
        .mark('sneeze', 464, 34);
    }
    if (has('cough-cough-cough')) {
      const c = 'cough-cough-cough';
      // the thermometer, and three bottles that don't help
      S.put(c, pill(424, 78, 474, 94, 9), WHITE)
        .ball(c, 474, 94, 8, 'soviets')
        .ink(c, 'M436 82L462 90', 2.6);
      for (let i = 0; i < 3; i++)
        S.bar(c, 232 + i * 20, 14, 18, 28, 'sun', 4)
          .bar(c, 236 + i * 20, 6, 10, 9, 'dark', 2)
          .put(c, box(235 + i * 20, 22, 12, 12, 1), WHITE);
      S.mark(c, 260, 24);
    }
    if (has('bless-you')) {
      const p = 'bless-you',
        x = has('break-howler') ? -26 : 0;
      S.put(p, move('M276 42L280 20Q274 14 282 6L306 6Q314 14 308 20L312 42z', x, 0), 'sun', {
        low: move('M297 6L306 6Q314 14 308 20L312 42L298 42z', x, 0),
      });
      S.bar(p, 280 + x, 15, 28, 7, 'brass', 3).ball(p, 294 + x, 0, 7, 'brass');
      if (!x)
        for (const [a, b] of [
          [326, 14],
          [336, 24],
          [330, 30],
          [342, 12],
          [348, 20],
        ])
          S.put(p, disc(a, b, 2.6), 'dark');
      S.mark(p, 294 + x, 30);
    }
    if (has('its-catching')) {
      // the sock has it, too
      const k = 'its-catching';
      S.put(k, 'M372 120Q368 100 386 100Q402 98 404 112Q414 114 412 124Q404 134 386 132Q374 130 372 120z', 'sun', {
        low: 'M373 122Q392 126 412 120Q408 132 386 132Q374 130 373 122z',
      });
      S.put(k, disc(410, 116, 6), 'soviets')
        .ink(k, 'M386 110l8 3l-8 3', 3)
        .ink(k, 'M392 126q8 3 14 -1', 3)
        .mark(k, 392, 112);
    }
  }

  // ---- Man in the barrel: a drain pipe with somebody in it
  function pipe(S, has, side) {
    const by = 'man-in-the-barrel',
      two = has('bring-a-friend'),
      ball = has('cannonball'),
      back = has('return-ticket');
    // his boots stick out of the hatch
    const boot = (id, x, deg, way) => {
      const f = (d) => (way < 0 ? flip(d) : d);
      stamp(S, x, two ? 33 : 31, two ? 0.92 : 1, deg, (T) => {
        T.put(id, box(-6, -20, 12, 24, 3), OLIVE);
        T.put(id, f('M-8 -14L-8 -29Q-8 -33 -3 -33L16 -32Q23 -30 21 -24L8 -20L8 -14z'), 'dark', { top: f('M-4 -30L14 -29L14 -27L-4 -27z') }).put(
          id,
          f('M-9 -32L18 -36L23 -31L-9 -28z'),
          'brass',
        );
      });
    };
    boot(by, two ? 238 : 252, two ? -8 : -14, -1);
    boot(by, two ? 256 : 290, two ? 6 : 14, two ? -1 : 1);
    if (two) {
      boot('bring-a-friend', 298, -6, 1);
      boot('bring-a-friend', 317, 8, 1);
      S.mark('bring-a-friend', 305, 6);
    }
    // the people, before the rim
    if (two) face(S, 'bring-a-friend', 428, 74, 0.86, 14, {});
    face(S, by, two ? 430 : 426, two ? 34 : 50, two ? 0.9 : 1.08, two ? -10 : -4, { ball, knife: has('knife-in-his-teeth') });
    S.bar(by, 206, 28, 196, 58, 'steel', 6);
    S.put(by, 'M222 28Q222 20 232 20L336 20Q344 20 344 28z', 'dark');
    for (const x of [226, 292, 352]) {
      S.bar(by, x, 23, 13, 68, 'dark', 4);
      S.put(by, disc(x + 6.5, 32, 2.6) + disc(x + 6.5, 82, 2.6), 'brass');
    }
    S.put(
      '',
      'M240 88L340 88Q348 90 344 98Q340 106 330 106L254 108Q240 106 240 98z',
      side === 'soviets' ? 'amber' : side === 'allies' ? 'dark' : side === 'empire' ? ['#5b2a52', '#3d1a38', '#8f4d83'] : 'walnut',
      { low: 'M240 98L344 98Q340 106 330 106L254 108Q240 106 240 98z' },
    );
    S.bar(by, 396, 19, 15, 76, 'brass', 5);
    // his hands on the rim
    for (const y of two ? [22, 88] : [28, 80]) {
      S.put(by, box(393, y - 7, 24, 14, 7), SKIN).ink(by, `M400 ${y - 5}v9M407 ${y - 5}v9`, 1.8);
    }
    S.mark(by, 432, 46);
    if (ball) {
      S.put('cannonball', star(300, 57, 17, 8, 5), 'sun').mark('cannonball', 300, 57);
      S.put(
        'cannonball',
        'M242 40L278 40L272 48L242 48zM242 66L272 66L278 74L242 74zM322 40L388 40L388 48L328 48zM328 66L388 66L388 74L322 74z',
        'soviets',
      );
    }
    if (back) {
      const b = 'return-ticket';
      rope(
        S,
        b,
        [
          [412, 84],
          [428, 108],
          [404, 128],
          [372, 118],
          [342, 122],
          [312, 136],
          [280, 122],
          [256, 134],
          [228, 124],
          [206, 98],
        ],
        4,
        'sun',
        48,
      );
      S.put(b, poly([342, 114], [386, 104], [392, 128], [348, 138]), PAPER)
        .ink(b, 'M356 111l5 24', 2.2)
        .put(b, poly([366, 116], [380, 113], [382, 121], [368, 124]), 'shell')
        .mark(b, 368, 122);
    }
  }
  // a man who is not sure about this. x, y is the middle of his head, he looks to the right
  function face(S, by, x, y, k, deg, o) {
    stamp(S, x, y, k, deg, (T) => {
      T.put(by, 'M-24 -6Q-24 26 0 26Q22 26 22 2L22 -8z', SKIN, { low: 'M-24 6Q-8 20 21 8Q18 26 0 26Q-22 26 -24 6z' });
      T.put(by, disc(4, 0, 8.5) + disc(19, -1, 6.5), WHITE).ink(by, 'M7 0v0.500M21 -1v0.500', 4.6);
      T.put(by, pill(20, 6, 27, 8, 8), SKIN);
      if (o.knife) {
        T.put(by, 'M4 14Q16 12 24 15L22 20Q12 18 4 19z', HOLE);
        T.put('knife-in-his-teeth', 'M-20 24L-4 18L34 12Q30 22 16 23L-16 32z', 'sun', { low: 'M-4 22L32 15Q28 22 16 23L-16 32L-20 26z' }).mark(
          'knife-in-his-teeth',
          14,
          18,
        );
      } else T.put(by, 'M6 13Q16 10 22 14Q22 23 14 23Q6 22 6 13z', HOLE);
      if (o.ball) {
        T.put('cannonball', 'M-28 0Q-30 -32 0 -33Q24 -32 27 -9L-6 -8L-10 10L-26 12z', 'soviets', {
          top: 'M-18 -18Q-12 -27 0 -28L0 -25Q-10 -24 -15 -16z',
        }).put('cannonball', 'M-14 -30L-4 -33L-4 -8L-12 6z', WHITE);
        T.put('cannonball', 'M-6 -10L27 -11L27 -5L-6 -4z', 'dark');
      } else {
        T.put(by, 'M-30 -5Q-30 -32 0 -33Q24 -32 26 -10L30 -6L30 -3L-30 1z', OLIVE, {
          low: 'M-30 -8Q0 -14 26 -12L30 -6L30 -3L-30 1z',
          top: 'M-18 -20Q-12 -28 0 -29L0 -26Q-10 -25 -15 -18z',
        });
        T.ink(by, 'M-22 0Q-16 22 2 25', 2.6);
      }
    });
  }

  // ---- the amps, each on its own spot
  function amps(S, has, o) {
    const up = o.man ? -14 : 0;
    if (has('break-kick-the-can')) {
      const k = 'break-kick-the-can',
        q = o.man ? 6 : 0;
      S.put(
        k,
        `M232 ${94 + q}L254 ${91 + q}L259 ${114 + q}L286 ${120 + q}Q294 ${124 + q} 292 ${134 + q}L240 ${135 + q}Q233 ${134 + q} 233 ${126 + q}z`,
        'sun',
        { low: `M233 ${124 + q}L292 ${126 + q}L292 ${134 + q}L240 ${135 + q}Q233 ${134 + q} 233 ${126 + q}z` },
      )
        .ink(k, `M254 ${101 + q}l-9 2M256 ${108 + q}l-9 3`, 2.4)
        .bar(k, 231, 133 + q, 63, 7, 'dark', 3);
      shell(S, k, 330, 119 + q, 0.6, -28, 'brass');
      S.ink(k, `M298 ${113 + q}l11 -4M300 ${124 + q}l9 0M301 ${135 + q}l9 4`, 3.2).mark(k, 262, 122 + q);
    }
    if (has('break-howler')) {
      const h = 'break-howler',
        x = o.man ? 28 : o.cough ? 14 : 0;
      const at = (d) => move(d, x, up);
      S.put(h, at('M282 40L282 16Q282 6 294 6L346 6L346 20L318 20Q320 40 300 42Q286 44 282 40z'), 'sun', {
        low: at('M282 28L319 28Q318 40 300 42Q286 44 282 40z'),
      });
      S.put(h, disc(300 + x, 28 + up, 7), HOLE).put(h, box(308 + x, 3 + up, 9, 10, 1), HOLE);
      if (!o.cough) S.ink(h, at(o.man ? 'M354 6q6 6 0 14' : 'M356 4q9 8 0 18M367 -1q14 13 0 28'), 3.2);
      S.mark(h, 304 + x, 16 + up);
    }
    if (has('break-old-sock')) {
      const s = 'break-old-sock',
        x = o.cough ? -30 : o.bow ? 10 : 0;
      S.put(
        s,
        `M${336 + x} 74L${362 + x} 74L${362 + x} 108Q${364 + x} 116 ${378 + x} 122Q${392 + x} 132 ${382 + x} 142Q${366 + x} 150 ${348 + x} 138Q${334 + x} 126 ${336 + x} 108z`,
        WHITE,
        {
          low: `M${337 + x} 120Q${356 + x} 136 ${386 + x} 132Q${388 + x} 138 ${382 + x} 142Q${366 + x} 150 ${348 + x} 138Q${338 + x} 130 ${337 + x} 120z`,
        },
      );
      for (const y of [84, 98, 112]) S.put(s, `M${336 + x} ${y}L${362 + x} ${y - 2}L${362 + x} ${y + 5}L${336 + x} ${y + 7}z`, 'sun');
      S.put(s, disc(380 + x, 131, 8), 'sun')
        .put(s, box(333 + x, 68, 32, 10, 4), 'sun')
        .ink(s, `M${346 + x} 128l5 -4M${352 + x} 133l5 -4`, 2.2)
        .mark(s, 350 + x, 96);
    }
    if (has('break-in-the-teeth')) {
      const t = 'break-in-the-teeth';
      shell(S, t, 92, 32, 0.72, -10);
      S.put(t, 'M56 24Q58 6 78 6Q98 6 100 24L92 30L64 30z', GUM).put(t, 'M56 42Q58 58 78 58Q98 58 100 42L92 37L64 37z', GUM);
      for (let i = 0; i < 4; i++) S.put(t, box(60 + i * 9.4, 21, 9, 11, 2.5), 'sun').put(t, box(60 + i * 9.4, 36, 9, 10, 2.5), 'sun');
      S.mark(t, 78, 30);
    }
    if (has('merry-go-round')) {
      const m = 'merry-go-round';
      S.bar(m, 257, 82, 9, 54, 'brass', 3).put(m, 'M218 102L262 74L306 102Q295 112 284 102Q273 112 262 102Q251 112 240 102Q229 112 218 102z', 'sun', {
        low: 'M262 74L306 102Q295 112 284 102z',
      });
      S.put(m, 'M240 102L262 74L262 102Q251 112 240 102z', 'shell');
      S.put(m, 'M271 130L271 122L281 122L284 115L295 115L299 123L304 124L304 130z', 'allies')
        .put(m, disc(279, 131, 4) + disc(297, 131, 4), HOLE)
        .bar(m, 224, 133, 76, 8, 'shell', 3)
        .mark(m, 262, 92);
    }
    if (has('my-turn')) {
      const m = 'my-turn',
        x = has('cannonball') ? 252 : 300;
      S.put(
        m,
        `M${x - 14} 44Q${x - 34} 28 ${x - 44} 40Q${x - 38} 44 ${x - 40} 50Q${x - 30} 50 ${x - 28} 58Q${x - 20} 56 ${x - 14} 64zM${x + 14} 44Q${x + 34} 28 ${x + 44} 40Q${x + 38} 44 ${x + 40} 50Q${x + 30} 50 ${x + 28} 58Q${x + 20} 56 ${x + 14} 64z`,
        WHITE,
      );
      S.put(m, `M${x - 14} 76L${x - 14} 50Q${x - 14} 36 ${x} 36Q${x + 14} 36 ${x + 14} 50L${x + 14} 76z`, 'sun', {
        low: `M${x + 5} 37Q${x + 14} 40 ${x + 14} 50L${x + 14} 76L${x + 5} 76z`,
      })
        .ink(m, `M${x - 7} 47h14M${x - 7} 54h14M${x - 4} 61h8`, 2.6)
        .mark(m, x, 52);
    }
    if (has('break-nutcracker')) {
      const n = 'break-nutcracker';
      S.put(n, 'M184 36L188 18Q208 4 232 14L238 34L230 28L224 38L217 28L210 38L203 28L196 38z', 'sun', {
        low: 'M184 36L186 26L236 26L238 34L230 28L224 38L217 28L210 38L203 28L196 38z',
      });
      S.put(n, 'M184 98L190 118Q208 130 230 120L238 100L230 107L224 97L217 107L210 97L203 107L196 97z', 'sun', {
        low: 'M186 106L190 118Q208 130 230 120L235 108z',
      });
      S.mark(n, 212, 18);
    }
    if (has('break-catch-of-the-day')) {
      const c = 'break-catch-of-the-day',
        free = !has('break-cracked-glass'),
        x = (o.man || has('zipline')) && free ? 176 : has('break-nutcracker') ? 264 : 250,
        y = o.man ? 14 : 18;
      S.ink(c, `M${x - 12} ${y + 12}L${x - 34} ${y + 38}`, 8);
      S.put(c, `M${x - 20} ${y - 2}Q${x - 16} ${y + 26} ${x + 6} ${y + 26}Q${x + 26} ${y + 24} ${x + 24} ${y - 4}z`, PAPER).ink(
        c,
        `M${x - 12} ${y + 2}L${x + 4} ${y + 24}M${x} ${y}L${x + 14} ${y + 20}M${x + 12} ${y}L${x - 10} ${y + 18}M${x + 22} ${y + 2}L${x} ${y + 24}`,
        1.6,
      );
      S.put(
        c,
        `M${x - 6} ${y + 14}L${x + 6} ${y + 8}Q${x + 14} ${y + 6} ${x + 16} ${y + 9}Q${x + 14} ${y + 14} ${x + 8} ${y + 16}L${x - 3} ${y + 20}z`,
        'brass',
      );
      S.put(c, `M${x - 24} ${y - 2}a26 9 0 1 0 52 0a26 9 0 1 0 -52 0zM${x - 17} ${y - 2}a19 5 0 1 0 38 0a19 5 0 1 0 -38 0z`, 'sun', { even: 1 }).mark(
        c,
        x + 2,
        y + 10,
      );
    }
    if (has('break-take-him-along')) {
      const t = 'break-take-him-along';
      S.ink(t, 'M160 118Q150 114 140 120', 3);
      S.put(t, 'M92 114L134 107L147 119L138 135L98 142z', 'sun', { low: 'M96 130L143 125L138 135L98 142z' }).put(t, disc(137, 120, 3.4), HOLE);
      S.ink(t, 'M100 122l22 -3M102 130l14 -2', 2.4)
        .put(t, poly([120, 124], [129, 123], [130, 132], [122, 133]), 'shell')
        .mark(t, 114, 124);
    }
    if (has('break-cracked-glass')) {
      const g = 'break-cracked-glass';
      S.bar(g, 148, 26, 12, 12, 'dark', 2).bar(g, 186, 26, 12, 12, 'dark', 2);
      S.bar(g, 132, 10, 58, 18, 'sun', 4)
        .put(g, disc(200, 17, 18), 'sun')
        .put(g, disc(200, 17, 13), ['#e2f6fc', '#8fd0e6', '#ffffff']);
      S.ink(g, 'M202 15L193 6M202 15L211 9M202 15L206 28M202 15L189 21M196 9L190 13M207 22L212 18', 2.2).mark(g, 200, 17);
    }
  }
  A.STAR.break = [118, 87];
  A.BADGE.break = A.BADGE.break || [48, 105, 31, -4];
  A.ZOOM.break = {
    barrel: [282, 0, 200, 120],
    load: [340, 28, 142, 86],
    magazine: [286, 40, 170, 102],
    legs: [212, 70, 160, 90],
    hand: [18, 8, 150, 90],
    grip: [136, 0, 170, 134],
    port: [180, 6, 150, 90],
    trigger: [78, 74, 150, 90],
    sight: [110, 0, 150, 90],
  };

  // ================================================================ the pictures on the cards, 120 x 72
  // blue is the enemy, khaki is you and yours, yellow is what the card brings
  const BLUE = ['#1f6ff0', '#154db0', '#6aa5ff'],
    line = (d, w = 3, c = Y) =>
      `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 2.8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    dash = (d, c = PALE2, w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 5" stroke-linecap="round"/>`,
    stroke = (d, w = 3, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    flat = (d, c) => `<path d="${d}" fill="${c}"/>`,
    pow = (x, y, r, c = Y, n = 9) => fill(star(x, y, r, r * 0.62, n), c, 2.2),
    street = (y = 66) => stroke(`M4 ${y}h112`, 2.4, PALE2),
    // a head with a helmet, he looks to the right. eyes: '' wide shut x mad down · mouth: o flat grin wavy bite
    mug = (x, y, k = 1, o = {}) => {
      const c = o.c || BLUE,
        deg = o.deg || 0,
        at = (d) => move(d, x, y, k, deg),
        e = o.eyes || '',
        m = o.mouth || 'flat',
        white = (a, b, r) => fill(at(disc(a, b, r)), '#fff', 1.3 * Math.min(1, k)),
        px = o.look ? o.look[0] : 1.4,
        py = o.look ? o.look[1] : 0.2;
      let s = fill(at('M-9 -3Q-10 9 0 10.500Q10 9 10 -3z'), SKIN[0], 1.9);
      if (m === 'o') s += fill(at('M0 4.200Q4.500 2.200 6.800 4.200Q7 8.800 3.400 9Q0 8.600 0 4.200z'), HOLE, 0.6);
      if (m === 'flat') s += stroke(at('M1 6.400L6.600 5.900'), 1.7);
      if (m === 'grin') s += fill(at('M-2 3.800Q3 5.400 8 3.200Q7.600 8.400 3 8.600Q-1.600 8.200 -2 3.800z'), '#fff', 1.3);
      if (m === 'wavy') s += stroke(at('M-1 6.600Q0.500 4.800 2 6.400Q3.500 7.800 5 6.200Q6 5.200 7.400 6'), 1.6);
      if (e === 'x') s += stroke(at('M-3 -2.500L1 1.500M1 -2.500L-3 1.500M4.400 -2.500L8 1.500M8 -2.500L4.400 1.500'), 1.7);
      else if (e === 'shut') s += stroke(at('M-3.500 -2L0.500 0L-3.500 2M8.600 -2L5 0L8.600 2'), 1.8);
      else {
        const big = e === 'wide' ? 1.3 : 1;
        s += white(-0.8, -0.6, 3.1 * big) + white(6, -0.8, 2.7 * big);
        s += flat(at(disc(-0.8 + px, -0.6 + py, 1.35)), INK) + flat(at(disc(6 + px * 0.8, -0.8 + py, 1.25)), INK);
        if (e === 'mad') s += stroke(at('M-4.600 -4L1.600 -2M9.400 -4L4.800 -2.200'), 2);
      }
      s += o.nose ? fill(at(disc(9.6, 2.4, 3)), C.soviets[0], 1.4) : fill(at(disc(9.6, 2.2, 1.9)), SKIN[2], 1.2);
      if (!o.bare) {
        s +=
          fill(at('M-12.500 -3Q-12.500 -14 0 -14.500Q11 -14 11.500 -4.600L13.600 -3L13 -1.800L-12.500 -1z'), c[0], 2) +
          flat(at('M-8 -8Q-5.500 -11.800 0 -12.200L0 -10.800Q-4.500 -10.400 -6.500 -7z'), c[2]);
      }
      return s;
    },
    // a whole little man. Everything is counted from his hip. o: neck, a (elbow and hand of each arm), l (knee and foot of each leg)
    guy = (x, y, k, o = {}) => {
      const c = o.c || BLUE,
        [nx, ny] = o.neck || [0, -14],
        L = o.l || [
          [-3, 8, -5, 17],
          [3, 8, 5, 17],
        ],
        R = o.a || [
          [-7, -7, -8, 1],
          [7, -7, 9, 0],
        ],
        p = (a, b) => `${r1(x + a * k)} ${r1(y + b * k)}`,
        leg = ([a, b, q, w]) =>
          line(`M${p(0, 0)}L${p(a, b)}L${p(q, w)}`, 4.6 * k, c[1]) +
          fill(pill(x + q * k, y + w * k, x + (q + (o.back ? -3.5 : 3.5)) * k, y + w * k, 5.4 * k), HOLE, 1),
        arm = ([a, b, q, w]) =>
          line(`M${p(nx, ny + 3)}L${p(a, b)}L${p(q, w)}`, 3.8 * k, c[0]) + fill(disc(x + q * k, y + w * k, 2.8 * k), SKIN[0], 1.5);
      return (
        arm(R[0]) +
        leg(L[0]) +
        leg(L[1]) +
        line(`M${p(0, -1)}L${p(nx, ny + 3)}`, 9.5 * k, c[0]) +
        (o.mid || '') +
        mug(x + (nx + (o.head ? o.head[0] : 1)) * k, y + (ny - 8 + (o.head ? o.head[1] : 0)) * k, 0.92 * k, { c, ...o.face }) +
        (o.over || '') +
        arm(R[1])
      );
    },
    RUN = {
      l: [
        [-7, 6, -15, 5],
        [8, 5, 7, 15],
      ],
      a: [
        [-9, -8, -12, 0],
        [9, -8, 14, -13],
      ],
      neck: [3, -14],
    },
    FLY = {
      neck: [14, -2],
      l: [
        [-9, -3, -19, -2],
        [-9, 5, -18, 9],
      ],
      a: [
        [20, -12, 30, -14],
        [21, 8, 31, 5],
      ],
      head: [6, 6],
    },
    LIE = {
      neck: [14, 1],
      l: [
        [-9, 0, -18, 2],
        [-9, 4, -18, 5],
      ],
      a: [
        [20, 5, 13, 8],
        [23, 6, 27, 4],
      ],
      head: [6, 6],
    },
    OWN = { c: OLIVE },
    // the pack: three sticks and a clock
    pack = (x, y, k = 1, deg = 0) =>
      [-6, 0, 6].map((q) => fill(move(box(-12, q - 3, 24, 6, 2), x, y, k, deg), C.shell[0], 1.8)).join('') +
      fill(move(box(-2, -10.5, 4, 21, 1), x, y, k, deg), HOLE, 1) +
      fill(disc(x, y, 6.8 * k), Y, 2) +
      fill(disc(x, y, 4.7 * k), '#fff', 1.2) +
      stroke(move('M0 0L0 -3.400M0 0L2.600 1.200', x, y, k), 1.5),
    tock = (x, y, r, a = 0) =>
      stroke(
        [0, 1, 2]
          .map(
            (i) =>
              `M${r1(x + Math.cos(a + (i - 1) * 0.55) * r)} ${r1(y + Math.sin(a + (i - 1) * 0.55) * r)}L${r1(x + Math.cos(a + (i - 1) * 0.55) * (r + 6))} ${r1(y + Math.sin(a + (i - 1) * 0.55) * (r + 6))}`,
          )
          .join(''),
        2.6,
      ),
    // the brass shell of the gun, nose forward
    big = (x, y, k = 1, deg = 0, c = Y) =>
      fill(move('M9 -9.500Q26 -9 33 0Q26 9 9 9.500z', x, y, k, deg), c, 2.2) +
      fill(move(box(-22, -11, 33, 22, 2), x, y, k, deg), C.brass[0], 2.2) +
      fill(move(box(-26, -13, 6, 26, 2), x, y, k, deg), C.brass[1], 2.2),
    bomb = (x, y, r = 5, c = Y) => fill(disc(x, y, r), c, 2) + stroke(`M${x + r * 0.5} ${y - r * 0.9}q2 -4 5 -3`, 1.8),
    puff = (x, y, k = 1, c = '#fff') =>
      fill(move('M-10 5Q-16 4 -14 -2Q-14 -8 -7 -8Q-3 -14 3 -10Q11 -12 12 -4Q17 1 11 6Q4 10 -1 6Q-6 9 -10 5z', x, y, k), c, 2),
    truck = (x, y, k = 1, deg = 0, o = {}) => {
      const at = (d) => move(d, x, y, k, deg);
      return (
        fill(at('M-30 8L-30 -8L-4 -8L-1 -20L16 -20L22 -7L32 -5L32 8z'), o.c || BLUE[0], 2.4) +
        fill(at('M2 -17L14 -17L18.500 -7L0 -7z'), o.glass || '#e2f6fc', 1.8) +
        (o.crack ? stroke(at('M9 -12L5 -17M9 -12L16 -13M9 -12L12 -7M9 -12L1 -10M9 -12L13 -17'), 1.6) : '') +
        flat(at('M-30 3h62v5h-62z'), BLUE[1]) +
        fill(at(disc(-17, 9, 7.5)), HOLE, 2) +
        fill(at(disc(20, 9, 7.5)), HOLE, 2) +
        fill(at(disc(-17, 9, 3)), o.hub || PALE, 1.4) +
        fill(at(disc(20, 9, 3)), o.hub || PALE, 1.4)
      );
    },
    sock = (x, y, k = 1, deg = 0) =>
      fill(move('M-7 -16L7 -16L7 2Q8 7 15 10Q22 16 15 20Q4 23 -4 16Q-8 11 -7 2z', x, y, k, deg), '#f4ead2', 2) +
      [-15, -8, -1].map((q) => fill(move(`M-7 ${q}L7 ${q}L7 ${q + 4}L-7 ${q + 4}z`, x, y, k, deg), Y, 1.2)).join('') +
      fill(move(disc(14, 15, 4.5), x, y, k, deg), Y, 1.2),
    anchor = (x, y, k = 1) =>
      line(move('M0 -14L0 8M-6 -9L6 -9M-10 0Q-9 9 0 9Q9 9 10 0', x, y, k), 3.4 * k, C.steel[2]) + fill(disc(x, y - 17 * k, 3.6 * k), Y, 1.8);

  Object.assign(A.DRAWN, {
    // ---- the older cards of this gun
    'piercing-ammo': () =>
      mug(92, 34, 1.25, { eyes: 'wide', mouth: 'o', look: [-2.4, 0.6], deg: -6 }) +
      fill('M58 8L76 8Q80 36 76 66L58 66Q52 36 58 8z', C.steel[0], 2.6) +
      fill('M61 17L72 17L72 25L60 25z', '#8fd0e6', 1.8) +
      stroke('M57 30l-6 -6M56 44l-7 5M64 30l3 -5', 2.4) +
      fill('M8 33L70 32L88 37L70 42L8 41z', Y, 2.4) +
      flat('M9 38L82 38L70 41L9 40z', C.sun[1]),
    ballista: () =>
      street() +
      anchor(18, 55, 1) +
      line('M18 40Q44 22 78 44', 3.6) +
      guy(82, 46, 1.02, { ...RUN, face: { eyes: 'wide', mouth: 'o', look: [-2.2, 0.4] }, neck: [6, -13], over: line('M77 41L87 45', 3.4) }) +
      stroke('M102 30l8 -5M104 42h9', 2.6),
    'tied-together': () =>
      street() +
      guy(44, 48, 1, {
        neck: [7, -13],
        face: { eyes: 'x', mouth: 'o' },
        l: [
          [-6, 7, -12, 16],
          [2, 9, 0, 17],
        ],
        a: [
          [-4, -4, -11, 2],
          [12, -4, 14, 4],
        ],
      }) +
      `<g transform="translate(120 0) scale(-1 1)">${guy(42, 48, 1, {
        neck: [7, -13],
        face: { eyes: 'x', mouth: 'wavy' },
        l: [
          [-6, 7, -12, 16],
          [2, 9, 0, 17],
        ],
        a: [
          [-4, -4, -11, 2],
          [12, -4, 14, 4],
        ],
      })}</g>` +
      line('M38 42Q60 50 84 42M38 47Q60 55 84 47', 3) +
      pow(61, 14, 9) +
      stroke('M46 8l-4 -4M76 8l4 -4', 2.6),
    zipline: () =>
      line('M6 14L112 50', 3) +
      guy(42, 38, 1, {
        ...OWN,
        neck: [-13, 0],
        l: [
          [10, 2, 20, 4],
          [10, 8, 20, 12],
        ],
        a: [
          [-10, -8, -6, -13],
          [-6, -9, 0, -11],
        ],
        head: [-3, 0],
        face: { eyes: 'mad', mouth: 'grin' },
      }) +
      fill(disc(40, 25, 5), Y, 2) +
      pow(74, 47, 13) +
      mug(92, 42, 1.15, { eyes: 'x', mouth: 'o', deg: 24 }) +
      stroke('M14 34h-9M16 44H6M20 54h-9', 2.6),
    winch: () =>
      street() +
      fill(star(22, 40, 21, 17, 10), Y, 2.4) +
      fill(disc(22, 40, 11.5), C.brass[0], 2) +
      fill(disc(22, 40, 4), HOLE, 1.4) +
      line('M22 40L10 22', 4, C.steel[2]) +
      fill(box(3, 14, 12, 9, 3), C.walnut[0], 2) +
      line('M36 54L62 57', 3.2) +
      guy(88, 55, 0.96, {
        neck: [-13, 2],
        l: [
          [8, 2, 18, 3],
          [8, 5, 18, 7],
        ],
        back: 1,
        head: [-5, 5],
        a: [
          [-20, 6, -26, 2],
          [-3, 9, 6, 10],
        ],
        face: { eyes: 'wide', mouth: 'wavy', look: [-2, 0] },
      }) +
      stroke('M96 38l8 -3M100 46h9', 2.6),
    'ship-chain': () =>
      street() +
      truck(82, 36, 0.98, -17) +
      rnd(5, (i) =>
        fill(
          i % 2 ? box(8 + i * 10, 47 - i * 1.4, 13, 7, 3.5) : box(8 + i * 10, 44 - i * 1.4, 14, 13, 6) + box(12.5 + i * 10, 48.5 - i * 1.4, 5, 4, 2),
          Y,
          2.2,
        ),
      ).replaceAll('<path ', '<path fill-rule="evenodd" ') +
      line('M8 66L8 42', 5, C.steel[2]) +
      stroke('M110 14l5 -6M114 24l5 -1', 2.6),
    'break-lightning': () =>
      truck(38, 48, 0.86, 0) +
      big(20, 22, 0.62, 24, C.soviets[0]) +
      pow(44, 33, 8) +
      zig(50, 30, 82, 18, C.soviets[2]) +
      zig(50, 38, 98, 54, C.soviets[2]) +
      mug(92, 16, 0.92, { eyes: 'x', mouth: 'wavy' }) +
      mug(107, 54, 0.92, { eyes: 'x', mouth: 'wavy' }),
    'break-cold': () =>
      street(64) +
      truck(56, 40, 1.24, 0, { glass: ICE, hub: ICE }) +
      mug(66, 25, 0.82, { eyes: 'wide', mouth: 'wavy', bare: 1 }) +
      fill('M54 20Q54 11 66 11Q77 11 77 20L77 23L54 23z', BLUE[0], 2) +
      fill(disc(66, 10, 3), '#fff', 1.6) +
      fill('M22 62Q24 48 36 44Q48 46 50 62zM68 62Q70 48 82 44Q94 46 96 62z', ICE, 2.2) +
      fill('M30 24L34 34L37 24L42 32L45 24zM92 36L96 45L99 36z', ICE, 1.6) +
      stroke('M104 16v14M98 19.500l12 7M110 19.500l-12 7', 2.6, C.allies[0]),
    'break-bounce': () =>
      wall(46, 0, 30, 10) +
      wall(34, 26, 24, 40) +
      line('M12 48L58 13L92 42', 4.4, C.empire[2]) +
      fill('M100 49L85 46L95 34z', C.empire[2], 2) +
      pow(58, 12, 8) +
      mug(108, 54, 0.86, { eyes: 'wide', mouth: 'o', look: [-2, -1] }) +
      me(10, 52),

    // ---- rigged
    rigged: () =>
      street() +
      guy(66, 48, 1.12, {
        l: [
          [-6, 8, -5, 16],
          [7, 6, 6, 16],
        ],
        a: [
          [-9, -16, -14, -21],
          [10, -8, 16, -14],
        ],
        neck: [2, -14],
        face: { eyes: 'wide', mouth: 'wavy', look: [-2.4, 0.8] },
      }) +
      pack(48, 38, 1.05, 82) +
      stroke('M28 22l-7 -5M25 34h-9M28 46l-7 4', 2.8) +
      stroke('M94 34q3 3 0 6M101 31q6 6 0 12', 2.4),
    'hot-potato': () =>
      dash('M30 26Q60 -8 92 24', INK, 2.6) +
      guy(20, 52, 0.94, {
        a: [
          [-8, -16, -10, -23],
          [10, -14, 13, -22],
        ],
        l: [
          [-4, 6, -7, 13],
          [4, 6, 5, 13],
        ],
        face: { eyes: 'wide', mouth: 'grin' },
      }) +
      `<g transform="translate(120 0) scale(-1 1)">${guy(20, 52, 0.94, {
        a: [
          [-9, -14, -14, -19],
          [9, -6, 15, -12],
        ],
        l: [
          [-4, 6, -7, 13],
          [4, 6, 5, 13],
        ],
        face: { eyes: 'wide', mouth: 'o', look: [1.4, -1.6] },
      })}</g>` +
      fill('M46 24Q44 12 56 9Q72 5 77 17Q80 31 66 34Q50 37 46 24z', SPUD[0], 2.4) +
      fill(disc(62, 21, 6.6), Y, 2) +
      fill(disc(62, 21, 4.4), '#fff', 1.2) +
      stroke('M62 21v-3M62 21l2.400 1.200', 1.5) +
      stroke('M52 5q-3 -2 0 -5M72 4q3 -2 0 -5M61 48l0 6M56 50l-3 5M66 50l3 5', 2.4),
    'loud-tick': () =>
      street() +
      guy(60, 48, 0.92, {
        a: [
          [-8, -19, -7, -22],
          [9, -18, 8, -22],
        ],
        face: { eyes: 'shut', mouth: 'o' },
      }) +
      pack(48, 40, 0.8, 84) +
      [
        [18, -1],
        [102, 1],
      ]
        .map(
          ([x, d]) =>
            `<g transform="translate(${x} 0) scale(${d} 1)">${guy(0, 50, 0.84, {
              ...RUN,
              a: [
                [-5, -20, -3, -23],
                [12, -19, 9, -23],
              ],
              face: { eyes: 'shut', mouth: 'o' },
            })}</g>`,
        )
        .join('') +
      line('M37 14q-6 7 0 14M83 14q6 7 0 14', 3) +
      line('M60 6v-3M50 8l-2 -3M70 8l2 -3', 2.4),
    'big-one': () =>
      street() +
      guy(60, 56, 0.9, {
        l: [
          [-9, 3, -9, 10],
          [9, 3, 9, 10],
        ],
        a: [
          [-15, -11, -15, -26],
          [15, -11, 15, -26],
        ],
        neck: [0, -8],
        face: { eyes: 'wide', mouth: 'wavy', look: [0, -1.8] },
        head: [0, 4],
      }) +
      fill('M43 12Q39 1 50 2Q55 4 54 8zM77 12Q81 1 70 2Q65 4 66 8z', C.brass[0], 2.2) +
      fill(disc(60, 19, 15.8), Y, 2.6) +
      fill(disc(60, 19, 11.2), '#fff', 1.8) +
      stroke('M60 19V11M60 19l5 3M60 10v0M69 19h0M60 28v0M51 19h0', 2.6) +
      tock(60, 20, 30, 0) +
      tock(60, 20, 30, PI),
    'air-mail': () =>
      street() +
      dash('M8 58Q34 14 62 24', INK, 2.6) +
      guy(56, 30, 1.04, { ...FLY, face: { eyes: 'x', mouth: 'o' } }) +
      fill('M50 14L28 2Q26 12 34 16Q26 18 28 26L50 26z', '#fff', 2.2) +
      pack(58, 20, 0.86, -8) +
      `<g transform="translate(120 0) scale(-1 1)">${mug(16, 56, 0.9, { eyes: 'wide', mouth: 'o', look: [1.6, -1.6] })}</g>` +
      stroke('M8 24h12M4 36h14', 2.6),

    // ---- wall cough
    'wall-cough': () =>
      fill('M40 0L62 0L62 24Q70 26 71 36Q70 46 62 48L62 72L40 72L40 48Q34 46 33 36Q34 26 40 24z', '#e6ddc8', 2.6) +
      stroke('M40 14h22M40 60h22M50 0v14M52 60v12', 1.8) +
      stroke('M43 31l6 2M60 31l-6 2', 2.2) +
      fill(disc(46, 36, 2.4), INK, 0) +
      fill(disc(56, 36, 2.4), INK, 0) +
      fill(disc(53, 42, 4.4), C.soviets[0], 1.8) +
      fill('M58 40Q68 37 71 44Q68 52 59 49Q56 45 58 40z', HOLE, 1.6) +
      line('M6 36h16', 3.6) +
      fill(disc(29, 36, 5.6), Y, 2.2) +
      stroke('M74 38l5 -4M76 44h6M74 50l5 4', 2.4) +
      bomb(90, 20, 5.6) +
      bomb(102, 32, 5.6) +
      bomb(92, 44, 5.6) +
      bomb(108, 52, 5.6) +
      bomb(88, 62, 5.6),
    sneeze: () =>
      fill('M12 0L30 0Q44 18 42 36Q44 54 30 72L12 72z', '#e6ddc8', 2.6) +
      stroke('M12 13h23M12 60h24', 1.8) +
      stroke('M18 24l8 4l-8 4M40 24l-7 4l7 4', 2.6) +
      fill(disc(37, 36, 5.6), C.soviets[0], 2) +
      fill('M30 44Q44 40 47 50Q44 60 31 56Q27 50 30 44z', HOLE, 1.6) +
      fill('M46 50L88 22L82 38L102 38L86 50L104 68L78 62L66 70L64 58z', Y, 2.4) +
      guy(84, 33, 0.98, {
        neck: [9, -8],
        l: [
          [-8, 1, -16, 6],
          [0, 9, -7, 14],
        ],
        a: [
          [1, -15, -4, -21],
          [17, -10, 25, -15],
        ],
        face: { eyes: 'x', mouth: 'o', deg: 14 },
        head: [3, 3],
      }) +
      stroke('M56 14l-6 -5M66 8l-2 -5', 2.6),
    'cough-cough-cough': () =>
      fill('M4 0h20v18q8 4 8 18t-8 18v18h-20z', '#e6ddc8', 2.6) +
      stroke('M4 11h20M4 62h20', 1.8) +
      stroke('M11 27l5 2M25 27l-4 2', 2.2) +
      fill(disc(14, 32.5, 2.2), INK, 0) +
      fill(disc(23, 32.5, 2.2), INK, 0) +
      fill(disc(29, 38, 5), C.soviets[0], 2) +
      fill('M18 43Q28 42 30 47Q26 53 18 50z', HOLE, 1.4) +
      dash('M36 36L46 24M36 46L58 56M38 41L74 37', INK, 2.4) +
      puff(54, 16, 0.86) +
      puff(70, 58, 0.86) +
      puff(88, 35, 1.05, Y) +
      bomb(70, 8, 4.4) +
      bomb(74, 20, 4.4) +
      bomb(88, 64, 4.4) +
      bomb(92, 54, 4.4) +
      bomb(110, 26, 4.4) +
      bomb(108, 38, 4.4) +
      bomb(108, 50, 4.4),
    'bless-you': () =>
      fill(
        'M14 56Q2 52 8 40Q4 24 20 22Q24 6 42 10Q56 -2 70 8Q90 2 98 16Q116 18 112 36Q120 52 104 58Q90 70 76 62Q56 72 42 62Q26 68 14 56z',
        '#cfc6b2',
        2.4,
      ) +
      rnd(14, (i) => fill(disc(14 + ((i * 37) % 94), 14 + ((i * 23) % 46), 1.7), INK, 0)) +
      mug(34, 36, 1.2, { eyes: 'shut', mouth: 'o', nose: 1, deg: 16 }) +
      `<g transform="translate(120 0) scale(-1 1)">${mug(34, 40, 1.2, { eyes: 'shut', mouth: 'o', nose: 1, deg: -10 })}</g>` +
      line('M52 40L66 30', 3) +
      line('M68 46L54 54', 3) +
      pow(60, 14, 8) +
      stroke('M50 22l-4 -5M72 22l4 -5', 2.4),
    'its-catching': () =>
      mug(26, 38, 1.35, { eyes: 'shut', mouth: 'o', nose: 1, deg: 8 }) +
      stroke('M44 40l7 -3M45 46h8M44 52l7 3', 2.4) +
      dash('M56 42Q70 20 86 32', INK, 2.4) +
      bomb(66, 27, 6.6) +
      mug(98, 42, 1.25, { eyes: 'wide', mouth: 'wavy', look: [-2.4, -0.6] }) +
      fill('M12 53Q26 62 40 52L43 60Q28 70 12 62z', C.shell[0], 2.2) +
      sock(24, 10, 0.44, -70),

    // ---- man in the barrel
    'man-in-the-barrel': () =>
      dash('M30 44Q58 -4 92 18', INK, 2.6) +
      fill(move('M-22 -11L14 -13L14 13L-22 11z', 20, 54, 1, -38), C.steel[0], 2.6) +
      fill(move('M10 -15L17 -15L17 15L10 15z', 20, 54, 1, -38), Y, 2.2) +
      puff(38, 36, 0.62) +
      guy(66, 20, 0.98, { ...FLY, ...OWN, face: { eyes: 'wide', mouth: 'o' }, neck: [13, 1], head: [6, 5] }) +
      `<g transform="translate(120 0) scale(-1 1)">${mug(16, 58, 0.9, { eyes: 'wide', mouth: 'o', look: [1.2, -2] })}</g>` +
      stroke('M88 40l3 7M80 42v7', 2.4),
    'bring-a-friend': () =>
      fill('M4 14L60 14L60 58L4 58z', C.steel[0], 2.6) +
      flat('M5.500 44h53v12.500h-53z', C.steel[1]) +
      fill('M18 11h8v50h-8z', C.dark[0], 2) +
      mug(76, 24, 1.2, { ...OWN, eyes: 'wide', mouth: 'grin' }) +
      mug(74, 50, 1.2, { ...OWN, eyes: 'mad', mouth: 'flat', look: [-0.4, -1.6] }) +
      fill('M54 8h10v56h-10z', Y, 2.4) +
      line('M98 20h14M99 34h16M98 48h14', 3),
    'return-ticket': () =>
      street() +
      line('M8 46Q18 34 28 46Q36 56 44 42Q50 34 56 40', 3.6) +
      `<g transform="translate(120 0) scale(-1 1)">${guy(52, 40, 0.98, {
        neck: [-12, -4],
        ...OWN,
        l: [
          [9, -2, 17, -6],
          [9, 5, 18, 5],
        ],
        a: [
          [-20, -7, -23, 2],
          [-6, -13, 2, -17],
        ],
        face: { eyes: 'mad', mouth: 'grin' },
        back: 1,
        head: [-5, 0],
      })}</g>` +
      guy(98, 46, 0.94, {
        neck: [-9, -9],
        l: [
          [8, 0, 16, 4],
          [6, 7, 12, 14],
        ],
        a: [
          [-13, 0, -20, 2],
          [3, -14, 12, -18],
        ],
        face: { eyes: 'wide', mouth: 'o' },
        back: 1,
      }) +
      fill(poly([10, 14], [40, 6], [44, 20], [14, 28]), Y, 2.2) +
      stroke('M22 11l4 14M29 14l9 -2.500', 1.8),
    cannonball: () =>
      street(68) +
      dash('M6 22Q22 -6 38 48Q56 6 74 50Q86 24 96 34', INK, 2.6) +
      pow(38, 60, 9) +
      pow(74, 60, 9) +
      fill(disc(97, 30, 18), Y, 2.6) +
      stroke('M84 36Q96 30 110 38M90 42Q98 36 106 44', 2.2) +
      mug(99, 24, 1, { c: ['#d41414', '#9c0d0d', '#f0604c'], eyes: 'shut', mouth: 'grin' }) +
      fill(pill(88, 43, 106, 43, 5.4), SKIN[0], 1.8) +
      stroke('M36 14l-3 -6M50 10l3 -6', 2.4),
    'knife-in-his-teeth': () =>
      mug(56, 36, 2.1, { ...OWN, eyes: 'mad', mouth: 'grin' }) +
      fill('M34 52L50 48L50 58L36 62Q30 58 34 52z', C.walnut[0], 2.2) +
      fill('M50 47L98 42Q108 42 112 34Q112 54 94 57L50 58.500z', Y, 2.4) +
      flat('M51 54L98 50Q106 48 110 42Q108 53 94 55.600L51 57z', C.sun[1]) +
      stroke('M10 20l12 4M8 36h12M10 52l12 -4', 2.8),
    'my-turn': () =>
      dash('M30 50Q58 4 88 40', INK, 2.6) +
      fill('M6 68L6 46Q6 34 18 34Q30 34 30 46L30 68z', '#b9b3a5', 2.4) +
      stroke('M13 44h10M13 50h10M15 56h6', 2.4) +
      stroke('M2 68h34', 2.6) +
      guy(56, 22, 0.98, { ...FLY, ...OWN, face: { eyes: 'x', mouth: 'grin' } }) +
      line(poly2(56, 5, 9), 2.6) +
      `<g transform="translate(120 0) scale(-1 1)">${mug(16, 54, 1.05, { eyes: 'wide', mouth: 'o', look: [1.4, -1.8] })}</g>`,

    // ---- the amps
    'break-kick-the-can': () =>
      street(68) +
      fill('M4 10L22 8L30 38L54 48Q62 52 60 62L16 62Q8 62 8 52z', OLIVE[0], 2.6) +
      fill('M12 36L29 33L32 39L54 48Q62 52 60 62L16 62Q8 62 8 52z', C.walnut[0], 2.4) +
      fill('M8 60h54v6h-54z', HOLE, 1.6) +
      stroke('M24 40l-8 3M29 47l-8 3', 2.2) +
      pow(68, 48, 10, '#fff') +
      big(86, 30, 0.74, -32) +
      stroke('M70 12l-5 -6M60 22l-7 -4', 2.8) +
      mug(108, 58, 0.72, { eyes: 'wide', mouth: 'o', look: [-1.8, -1.6] }),
    'break-howler': () =>
      street() +
      line('M4 12h12', 3) +
      big(30, 14, 0.62) +
      line('M54 6q6 8 0 16M64 3q9 11 0 22M75 1q11 13 0 26', 3) +
      guy(28, 56, 0.86, { ...LIE, face: { eyes: 'shut', mouth: 'wavy' } }) +
      guy(82, 56, 0.86, { ...LIE, face: { eyes: 'wide', mouth: 'o', look: [-1, -2.2] } }),
    'break-old-sock': () =>
      street() +
      `<g transform="translate(120 0) scale(-1 1)">${truck(50, 42, 1.12)}</g>` +
      fill(box(20, 42, 16, 8, 2), C.steel[0], 2) +
      sock(17, 44, 0.86, 62) +
      puff(52, 14, 0.7) +
      puff(70, 8, 0.5) +
      stroke('M34 30l-4 -6M26 32l-7 -4', 2.4),
    'break-in-the-teeth': () =>
      mug(44, 34, 2.05, { ...OWN, eyes: 'mad', mouth: 'none' }) +
      fill('M42 42Q56 40 66 41L66 55Q54 58 42 52z', HOLE, 2) +
      big(78, 48, 0.86, 6) +
      rnd(4, (i) => fill(box(46 + i * 5.4, 40.5, 5.4, 6, 1.4), '#fff', 1.3) + fill(box(46 + i * 5.4, 50, 5.4, 5.4, 1.4), '#fff', 1.3)),
    'break-nutcracker': () =>
      line('M6 22L50 38', 11, C.steel[0]) +
      line('M50 38L12 62', 11, C.walnut[0]) +
      fill(disc(50, 38, 6.5), Y, 2.2) +
      fill('M52 34L82 8Q92 4 96 14L88 24L84 19L80 27L75 23L71 31L66 28L58 40z', Y, 2.4) +
      fill('M54 44L92 58Q98 66 88 70L78 66L79 60L70 63L69 56L61 58z', Y, 2.4) +
      pow(98, 38, 15, '#fff') +
      mug(100, 36, 1.05, { eyes: 'x', mouth: 'o', deg: 26 }),
    'break-catch-of-the-day': () =>
      line('M114 22H78', 2.6, C.shell[2]) +
      line('M112 34h-22', 2.6, PALE) +
      fill('M24 22Q26 62 50 62Q70 60 72 22z', '#e6ddc8', 2.2) +
      stroke('M30 26L54 60M42 24L66 50M56 24L68 36M66 26L44 60M54 24L32 48M40 24L28 38', 1.6) +
      fill(move('M-12 -5L4 -5Q12 -4 15 0Q12 4 4 5L-12 5z', 50, 44, 1, 200), C.shell[0], 2) +
      fill('M18 20a30 9 0 1 0 60 0a30 9 0 1 0 -60 0zM26 20a22 5 0 1 0 44 0a22 5 0 1 0 -44 0z', Y, 2.2).replace(
        '<path ',
        '<path fill-rule="evenodd" ',
      ) +
      line('M22 26L6 62', 6, C.walnut[0]) +
      stroke('M46 6l-3 -5M60 5l3 -5', 2.4),
    'break-take-him-along': () =>
      street(68) +
      stroke('M4 22h14M2 34h12M6 46h12', 2.8) +
      guy(36, 34, 1.08, {
        neck: [12, 1],
        l: [
          [-9, -5, -17, -10],
          [-9, 3, -18, 3],
        ],
        a: [
          [16, -11, 25, -15],
          [18, 9, 27, 10],
        ],
        face: { eyes: 'x', mouth: 'o' },
        head: [5, 7],
      }) +
      pow(72, 38, 12) +
      [
        [84, 44, 26],
        [100, 33, 46],
        [103, 58, 8],
      ]
        .map(
          ([x, y, deg]) =>
            fill(move('M-4 -12Q-4 -6 -7 0Q-10 10 -5 15L5 15Q10 10 7 0Q4 -6 4 -12z', x, y, 1, deg), '#fff', 2.2) +
            fill(move('M-5 -9L5 -9L5.500 -6L-5.500 -6z', x, y, 1, deg), Y, 1.2) +
            mug(x + Math.sin((deg * PI) / 180) * 17, y - Math.cos((deg * PI) / 180) * 17, 0.62, { eyes: 'wide', mouth: 'o', deg, look: [-1.6, 0] }),
        )
        .join(''),
    'break-cracked-glass': () =>
      fill('M18 6L102 6L114 62L6 62z', BLUE[0], 2.8) +
      fill('M26 13L94 13L103 55L17 55z', '#e2f6fc', 2.4) +
      mug(82, 41, 1.3, { eyes: 'x', mouth: 'o' }) +
      fill('M62 60Q64 48 78 50Q88 52 90 60z', HOLE, 2.2) +
      line('M46 30L34 14M46 30L66 14M46 30L72 28M46 30L62 54M46 30L38 55M46 30L20 44M46 30L23 24', 2) +
      line('M34 22L30 34L38 45L52 46L61 36L57 22L46 18z', 1.6) +
      pow(46, 30, 9),
    'merry-go-round': () =>
      stroke('M10 46a50 20 0 1 0 100 0a50 20 0 1 0 -100 0', 2.4, PALE2) +
      line('M60 46L60 12', 4, C.steel[2]) +
      fill('M32 20L60 2L88 20Q81 27 74 20Q67 27 60 20Q53 27 46 20Q39 27 32 20z', Y, 2.4) +
      fill('M46 20L60 2L74 20Q67 27 60 20Q53 27 46 20z', C.shell[0], 1.8) +
      fill('M60 3l0 -3l8 2l-8 2z', C.shell[0], 1.2) +
      line('M60 44Q74 38 84 46', 3) +
      truck(94, 48, 0.62, 8, { crack: 1 }) +
      guy(22, 40, 0.74, {
        neck: [-9, -8],
        l: [
          [9, 0, 17, -4],
          [6, 6, 14, 10],
        ],
        a: [
          [-2, -16, 6, -20],
          [-16, 0, -20, 6],
        ],
        face: { eyes: 'x', mouth: 'o' },
        back: 0,
      }) +
      stroke('M42 66l-8 -2l5 -6', 2.8),
  });
  // a halo
  function poly2(x, y, r) {
    return `M${x + 14 - r} ${y}a${r} ${r * 0.32} 0 1 0 ${2 * r} 0a${r} ${r * 0.32} 0 1 0 ${-2 * r} 0z`;
  }
  void chev;
  void cone;
  void clock;
  void ln;
  void foe;

  // ================================================================ on the range
  const V = root.VIEW;
  if (!V) return;
  const K = '#1b1512',
    GOLD = '#ffcf3a',
    BRASS = '#e8b04a',
    RED = '#e0301e',
    STEEL = '#8d949e',
    DARK = '#3b3f45',
    CREAM = '#f4eddb',
    P2 = PI * 2;
  // somebody who doesn't stand upright: tipped by `lean` over towards `a`, his belt at height z
  const tipped = (v, W, o, a, lean, z, pose) => {
    const B = v.body({ x: o.x, y: o.y, dir: a, v: 0, walk: 0, id: o.id, bare: 1, hit: o.hit }, W, { bare: 1 }),
      f = [Math.cos(a), Math.sin(a)],
      s = [-f[1], f[0]],
      at = (l, q, h) => [o.x + f[0] * l + s[0] * q, o.y + f[1] * l + s[1] * q, h];
    if (pose === 'fly' || pose === 'flat') {
      // arms to the front, or over his head
      const w = pose === 'fly' ? Math.sin(W.t * 22 + (o.id || 0)) * 0.1 : 0,
        r = pose === 'fly' ? 0.62 : 0.42;
      B[8] = ['coat', at(0, 0.2, 1.32), at(0.02, 0.3, 1.5), 0.15];
      B[9] = ['coat', at(0.02, 0.3, 1.5), at(w, pose === 'fly' ? 0.3 : 0.12, 1.32 + r), 0.13];
      B[10] = ['coat', at(0, -0.2, 1.32), at(0.02, -0.3, 1.5), 0.15];
      B[11] = ['coat', at(0.02, -0.3, 1.5), at(-w, pose === 'fly' ? -0.3 : -0.12, 1.32 + r), 0.13];
    }
    const C = Math.cos(lean),
      S = Math.sin(lean),
      done = new Set();
    for (const q of B)
      for (const p of [q[1], q[2]]) {
        if (done.has(p)) continue;
        done.add(p);
        const l = (p[0] - o.x) * f[0] + (p[1] - o.y) * f[1],
          h = p[2] - 0.86,
          l2 = l * C + h * S;
        p[0] += f[0] * (l2 - l);
        p[1] += f[1] * (l2 - l);
        p[2] = Math.max(0.05, z + h * C - l * S);
      }
    return B;
  };
  // draws a list of thick lines as if it was a soldier
  const figure = (v, W, o, side, B, tone) => {
    v.body = () => B;
    v.soldier({ dir: 0, v: 0, walk: 0, hit: o.hit }, W, side);
    delete v.body;
    void tone;
  };
  const cloud = (v, x, y, z, r, n, seed, fill, ink = 3) => {
    const at = Array.from({ length: n }, (_, i) => {
      const a = seed + i * 2.4,
        q = r * 0.62 * Math.sqrt((i + 0.5) / n);
      return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8, z + Math.sin(a * 1.7) * r * 0.25, r * (0.42 + 0.16 * Math.sin(seed * 3 + i * 1.9))];
    });
    for (const [a, b, c, q] of at) v.dot(a, b, c, q + 0.03, K, ink, 2);
    for (const [a, b, c, q] of at) v.dot(a, b, c, q, fill, 0, 2);
  };
  const clockFace = (v, x, y, z, r, rim, t, hands = 1) => {
    const c = v.dot(x, y, z, r, rim, 2.6, 6),
      q = c[2] * 0.7;
    v.x.beginPath();
    v.x.arc(c[0], c[1], q, 0, 7);
    v.x.fillStyle = '#fff';
    v.x.fill();
    if (hands)
      for (const [a, l, w] of [
        [t, 0.9, 2.4],
        [t / 7 + 2, 0.55, 3],
      ])
        v.line([c[0], c[1]], [c[0] + Math.sin(a) * q * l, c[1] - Math.cos(a) * q * l], K, w * v.k);
    return c;
  };
  const ring3 = (v, x, y, r, c, w, dash) => v.lie(x, y, r, c, w, dash);
  // the pack, wherever it is
  const packAt = (v, W, g, x, y, z, k, t) => {
    if (g.rigShake) {
      const j = Math.sin(t * 34) * 0.02,
        c = clockFace(v, x + j, y, z + 0.1, 0.33 * k, RED, t * 6),
        q = c[2];
      for (const s of [-1, 1]) {
        v.x.beginPath();
        v.x.ellipse(c[0] + s * q * 0.62, c[1] - q * 1.02, q * 0.46, q * 0.34, s * 0.6, 0, 7);
        v.x.fillStyle = BRASS;
        v.x.fill();
        v.x.lineWidth = 4 * v.k;
        v.x.strokeStyle = K;
        v.x.stroke();
      }
      return;
    }
    if (g.rigToss) {
      const c = v.see(x, y, z),
        q = v.x,
        r = 0.21 * k * c[2];
      q.beginPath();
      q.ellipse(c[0], c[1], r * 1.25, r, -0.35, 0, 7);
      q.lineWidth = 5 * v.k;
      q.strokeStyle = K;
      q.stroke();
      q.fillStyle = '#c98f42';
      q.fill();
      q.beginPath();
      q.ellipse(c[0] - r * 0.35, c[1] - r * 0.3, r * 0.4, r * 0.25, -0.35, 0, 7);
      q.fillStyle = '#edc488';
      q.fill();
      for (const s of [-0.5, 0.1, 0.7]) {
        const h = ((t * 1.7 + s) % 1) * r * 1.6;
        v.line([c[0] + s * r, c[1] - r * 1.1 - h * 0.6], [c[0] + s * r + Math.sin(t * 9 + s * 5) * 3 * v.k, c[1] - r * 1.4 - h], '#fff', 3 * v.k);
      }
      // two worried eyes, and a fuse
      for (const e of [-0.32, 0.38]) {
        q.beginPath();
        q.arc(c[0] + e * r, c[1] + r * 0.05, r * 0.27, 0, 7);
        q.fillStyle = '#fff';
        q.fill();
        q.lineWidth = 1.6 * v.k;
        q.strokeStyle = K;
        q.stroke();
        q.beginPath();
        q.arc(c[0] + (e + 0.08 * Math.sin(t * 9)) * r, c[1] + r * 0.08, r * 0.12, 0, 7);
        q.fillStyle = K;
        q.fill();
      }
      v.line([c[0] + r * 0.5, c[1] - r * 0.8], [c[0] + r * 0.95, c[1] - r * 1.35], K, 3.4 * v.k);
      v.star(c[0] + r * 0.98, c[1] - r * 1.4, r * (v.blink(t, 7) ? 0.62 : 0.4), 6, '#ff8a2a', K, t * 9, 0.45, 2);
      return;
    }
    for (const s of [-1, 1, 0]) v.streak([x + s * 0.12 * k, y], [x + s * 0.12 * k + 0.001, y], z - 0.17 * k, '#c8402c', 1);
    for (const s of [-1, 0, 1]) {
      const a = v.see(x + s * 0.13 * k, y, z - 0.18 * k),
        b = v.see(x + s * 0.13 * k, y, z + 0.18 * k);
      v.line(a, b, K, 0.14 * k * a[2] + 5 * v.k, 'butt');
      v.line(a, b, '#d8432e', 0.12 * k * a[2], 'butt');
    }
    clockFace(v, x, y - 0.03, z, 0.13 * k, GOLD, t * 6);
    v.dot(x + 0.16 * k, y, z + 0.3 * k, 0.05 * k, v.blink(t, 4) ? '#ff5a3c' : '#7c1111', 2, 3.4);
  };
  const band = (v, a, b, sag, c, w) => {
    const n = 14,
      p = Array.from({ length: n + 1 }, (_, i) => {
        const u = i / n;
        return v.see(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u - Math.sin(u * PI) * sag);
      });
    for (const [col, k] of [
      [K, w + 4],
      [c, w],
    ])
      for (let i = 0; i < n; i++) v.line(p[i], p[i + 1], col, k * v.k);
  };
  const helmet = (v, x, y, z, T, turn = 0) => {
    const c = v.see(x, y, z),
      q = v.x,
      r = Math.max(8 * v.k, 0.21 * c[2]);
    q.save();
    q.translate(c[0], c[1]);
    q.rotate(turn);
    for (const [col, w] of [
      [K, 6 * v.k],
      [T.coat, 0],
    ]) {
      q.beginPath();
      q.arc(0, 0, r, PI, 0);
      q.lineTo(r * 1.25, r * 0.15);
      q.lineTo(-r * 1.1, r * 0.15);
      q.closePath();
      if (w) {
        q.lineWidth = w;
        q.strokeStyle = col;
        q.stroke();
      }
      q.fillStyle = col;
      q.fill();
    }
    q.beginPath();
    q.arc(-r * 0.3, -r * 0.45, r * 0.2, 0, 7);
    q.fillStyle = T.light;
    q.fill();
    q.restore();
  };

  V.MORE.push({
    low(W, o, T) {
      const t = W.t,
        g = W.g;
      if (o.kind === 'rig' && !o.fly && !o.done && g.rigPack) {
        // how far it reaches
        const hot = o.lit || this.blink(t, 2 + o.n * 1.5);
        ring3(this, o.x, o.y, g.rigPack[1], hot ? RED : 'rgba(224,48,30,.35)', hot ? 4 : 3, [10, 9]);
      }
      if (o.kind === 'anchor' && o.spin !== undefined) ring3(this, o.x, o.y, Math.max(1.3, o.len * 0.96), 'rgba(27,21,18,.5)', 5, [16, 10]);
      if (o.kind === 'cbomb') this.fade(0.4, () => this.dot(o.x, o.y, 0, 0.09, K, 0));
      if (o.kind === 'bmate' && (o.st === 'fly' || o.st === 'back')) {
        this.fade(0.35, () => this.dot(o.x, o.y, 0, 0.32, K, 0));
        if (o.st === 'fly' && o.land) {
          // the street already knows where
          ring3(this, o.x1, o.y1, o.land[1] * (1.4 - 0.4 * (o.u || 0)), T.shot, 5, [12, 8]);
          this.fade(0.25 + 0.3 * (o.u || 0), () => this.dot(o.x1, o.y1, 0, 0.3 + 0.4 * (o.u || 0), K, 0));
        }
      }
      if (o.kind === 'bhelm' && o.lies) helmet(this, o.x, o.y, 0.1, T, 2.6 + Math.sin((t - o.lies) * 16) * 0.5 * Math.max(0, 1 - (t - o.lies) * 1.4));
      if (o.kind === 'bdud') {
        this.fade((1.4 - (t - o.t)) * 3, () => clockFace(this, o.x, o.y, 0.2, 0.3, RED, 5));
      }
      if (o.kind === 'bcan' && o.lies) {
        const a = o.a + (t - o.lies) * 6 * Math.max(0, 1 - (t - o.lies));
        this.fade((1.2 - (t - o.lies)) * 4, () =>
          this.streak(
            [o.x - Math.cos(a) * 0.13, o.y - Math.sin(a) * 0.13],
            [o.x + Math.cos(a) * 0.13, o.y + Math.sin(a) * 0.13],
            0.08,
            BRASS,
            9,
            '#ffe9b8',
          ),
        );
      }
      if (o.kind === 'bpepper') {
        const life = o.g.coughPepper[0],
          k = Math.min(1, (t - o.t) * 5) * Math.min(1, (life - (t - o.t)) * 2);
        this.fade(0.75 * k, () => cloud(this, o.x, o.y, 0.2, o.g.coughPepper[1] * 0.9, 9, 1.3 + (t - o.t) * 0.3, '#9c9078', 3));
        ring3(this, o.x, o.y, o.g.coughPepper[1] * k, 'rgba(90,80,64,.7)', 4, [8, 10]);
      }
    },

    stand(W, o, T, all) {
      const t = W.t,
        g = W.g;
      if (o.kind === 'bflat') all.push([o.y, () => figure(this, W, o.f, W.foeSide || 'allies', tipped(this, W, o.f, o.a, 1.5, 0.16, 'flat'))]);
      if (o.kind === 'bfly' && o.f.see === 0)
        all.push([
          o.f.y,
          () => {
            const f = o.f,
              u = o.gone / o.far,
              z = 0.35 + Math.sin(Math.min(1, u) * PI) * 0.75;
            this.fade(0.35, () => this.dot(f.x, f.y, 0, 0.3, K, 0));
            for (const q of [-0.3, 0, 0.3])
              this.streak(
                [f.x - Math.cos(o.a) * (1.9 - Math.abs(q)) - Math.sin(o.a) * q, f.y - Math.sin(o.a) * (1.9 - Math.abs(q)) + Math.cos(o.a) * q],
                [f.x - Math.cos(o.a) * 1.1 - Math.sin(o.a) * q, f.y - Math.sin(o.a) * 1.1 + Math.cos(o.a) * q],
                z,
                '#fff',
                3,
              );
            figure(this, W, f, W.foeSide || 'allies', tipped(this, W, f, o.a + PI, -1.25 + Math.sin(t * 18) * 0.12, z, 'fly'));
            if (o.mail) packAt(this, W, { ...g, rigShake: 0, rigToss: 0 }, f.x, f.y, z + 0.25, 1, t);
          },
        ]);
      if (o.kind === 'rig' && !o.fly && !o.done) {
        const f = o.f,
          c = Math.cos(f.dir),
          s = Math.sin(f.dir),
          k = (f.car ? 1.8 : 1.35) * (o.lit ? 1.25 : 1 + 0.07 * Math.sin(t * 16));
        // strapped on him where you can see it, or on the bonnet
        const x = f.x + (f.car ? c * 1.05 : 0.16),
          y = f.y + (f.car ? s * 1.05 : -0.2);
        all.push([f.y - (f.car ? 0.9 : 0.05), () => packAt(this, W, g, x, y, f.car ? 1.2 : 1.05, k, t)]);
      }
      if (o.kind === 'cougher') {
        all.push([
          o.y - 0.02,
          () => {
            const w = o.next - t,
              swell = o.n >= (g.coughMore ? g.coughMore[0] : 1) ? 0 : Math.max(0, 1 - w / (g.coughBig ? 0.65 : 0.34)),
              j = swell > 0.4 ? Math.sin(t * 60) * 0.03 : 0;
            if (o.wall) {
              // the wall swells on the other side, too
              const [x, y] = o.out;
              if (swell)
                this.dot(x - Math.cos(o.a) * 0.1 + j, y - Math.sin(o.a) * 0.1, 0.95, 0.12 + 0.3 * swell * (g.coughBig ? 1.7 : 1), '#e6ddc8', 3);
              if (swell) this.dot(x + Math.cos(o.a) * 0.16 * swell + j, y + Math.sin(o.a) * 0.16 * swell, 0.95, 0.09 + 0.06 * swell, RED, 2.6);
            }
            this.dot(o.x + j, o.y, o.wall ? 0.95 : o.on ? 1.1 : 0.15, 0.15 * (1 + 0.5 * swell), GOLD, 2.8, 6);
            this.dot(
              o.x + j - Math.cos(o.a) * 0.14,
              o.y - Math.sin(o.a) * 0.14,
              o.wall ? 0.97 : o.on ? 1.2 : 0.24,
              0.08 * (1 + 0.7 * swell),
              RED,
              2,
              4,
            );
          },
        ]);
      }
      if (o.kind === 'bmate') {
        const side = this.o.side;
        if (o.st === 'in') return;
        all.push([
          o.y - (o.st === 'wait' ? 0.02 : 0),
          () => {
            if (o.st === 'fly' || o.st === 'back') {
              const ball = g.barrelBall && !o.me,
                up = o.st === 'back';
              if (g.barrelBack && !o.me) band(this, [W.me.x, W.me.y, 0.9], [o.x, o.y, o.z + 0.2], up ? 0 : 0.9, GOLD, 6);
              if (ball) {
                const c = this.dot(o.x, o.y, o.z + 0.35, 0.36, T.coat, 3.4),
                  a = t * 16,
                  r = c[2];
                this.line(
                  [c[0] - Math.cos(a) * r * 0.7, c[1] - Math.sin(a) * r * 0.7],
                  [c[0] - Math.cos(a + 1) * r * 0.75, c[1] - Math.sin(a + 1) * r * 0.75],
                  '#2c2622',
                  r * 0.5,
                );
                this.x.beginPath();
                this.x.arc(c[0] + Math.cos(a) * r * 0.5, c[1] + Math.sin(a) * r * 0.5, r * 0.52, 0, 7);
                this.x.fillStyle = RED;
                this.x.fill();
                this.x.lineWidth = 4 * this.k;
                this.x.strokeStyle = K;
                this.x.stroke();
                return;
              }
              const lean = up ? 1.1 : 1.35 + (o.u || 0) * 0.5;
              if (!up)
                for (const q of [-0.34, 0.1, 0.4])
                  this.fade(0.8, () =>
                    this.streak(
                      [o.x - Math.cos(o.a) * 2 - Math.sin(o.a) * q, o.y - Math.sin(o.a) * 2 + Math.cos(o.a) * q],
                      [o.x - Math.cos(o.a) * 1.15 - Math.sin(o.a) * q, o.y - Math.sin(o.a) * 1.15 + Math.cos(o.a) * q],
                      o.z + 0.35,
                      '#fff',
                      3,
                    ),
                  );
              figure(this, W, o, side, tipped(this, W, o, up ? o.dir : o.a, lean, o.z + 0.35, 'fly'));
              if (g.mateKnife && !up)
                this.streak(
                  [o.x + Math.cos(o.a) * 1 - Math.sin(o.a) * 0.25, o.y + Math.sin(o.a) * 1 + Math.cos(o.a) * 0.25],
                  [o.x + Math.cos(o.a) * 1 + Math.sin(o.a) * 0.3, o.y + Math.sin(o.a) * 1 - Math.cos(o.a) * 0.3],
                  o.z + 0.3,
                  '#e8eef2',
                  6,
                );
              return;
            }
            const age = t - o.t;
            this.fade(o.st === 'off' ? 1 - age / 0.45 : 1, () => {
              if (o.st === 'fight') {
                ring3(this, o.x, o.y, 0.5, T.shot, 4);
                if (g.barrelBack) band(this, [W.me.x, W.me.y, 0.9], [o.x, o.y, 0.9], 0.6, GOLD, 5);
              }
              this.soldier({ x: o.x, y: o.y, dir: o.dir, v: o.v || 0, walk: o.walk || 0, id: 3, hit: o.hit, handsUp: o.st === 'off' }, W, side);
              if (o.stabT !== undefined && t - o.stabT < 0.3) {
                const u = Math.sin(((t - o.stabT) / 0.3) * PI);
                this.streak(
                  [o.x + Math.cos(o.dir) * 0.35, o.y + Math.sin(o.dir) * 0.35],
                  [o.x + Math.cos(o.dir) * (0.6 + 0.7 * u), o.y + Math.sin(o.dir) * (0.6 + 0.7 * u)],
                  1.1,
                  '#e8eef2',
                  9,
                  '#fff',
                );
              }
              if (o.shotT !== undefined && t - o.shotT < 0.05) {
                const c = this.see(o.x + Math.cos(o.dir) * 0.85, o.y + Math.sin(o.dir) * 0.85, 1.05);
                this.star(c[0], c[1], 20 * this.k, 6, T.glow, K, t * 9, 0.42, 2.4);
              }
              if (o.st === 'fight') {
                // how much he can still take
                const c = this.see(o.x, o.y, 2.05),
                  w = 44 * this.k;
                this.x.fillStyle = K;
                this.x.fillRect(c[0] - w / 2 - 2 * this.k, c[1] - 2 * this.k, w + 4 * this.k, 9 * this.k);
                this.x.fillStyle = T.light;
                this.x.fillRect(c[0] - w / 2, c[1], (w * Math.max(0, o.hp)) / 60, 5 * this.k);
              }
            });
          },
        ]);
      }
    },

    high(W, o, T) {
      const t = W.t,
        g = W.g,
        age = t - o.t;
      if (o.kind === 'rig' && o.fly) packAt(this, W, g, o.x, o.y, o.z, 1.35, t);
      if (o.kind === 'bcan' && !o.lies) {
        const a = o.a + t * 24,
          z = 0.95 + Math.sin(age * 9) * 0.25;
        this.streak([o.x - Math.cos(o.a) * 0.8, o.y - Math.sin(o.a) * 0.8], [o.x, o.y], z, '#fff3b8', 3);
        this.streak(
          [o.x - Math.cos(a) * 0.17, o.y - Math.sin(a) * 0.17],
          [o.x + Math.cos(a) * 0.17, o.y + Math.sin(a) * 0.17],
          z,
          BRASS,
          12,
          '#ffe9b8',
        );
      }
      if (o.kind === 'bcharge') {
        const c = Math.cos(o.a),
          s = Math.sin(o.a);
        this.streak([o.x - c * 1.2, o.y - s * 1.2], [o.x, o.y], 1.05, T.shot, 5, T.glow);
        this.dot(o.x, o.y, 1.05, 0.15, GOLD, 3, 6);
        this.dot(o.x + c * 0.15, o.y + s * 0.15, 1.05, 0.075, RED, 2, 3.6);
      }
      if (o.kind === 'cbomb') {
        const c = this.dot(o.x, o.y, o.z, 0.12, DARK, 3, 6);
        this.star(c[0] + c[2] * 0.8, c[1] - c[2] * 1.1, 9 * this.k, 5, this.blink(age, 14) ? '#fff' : '#ff8a2a', null, age * 20, 0.4);
        this.dot(o.x - 0.03, o.y, o.z + 0.05, 0.035, '#fff', 0, 1.6);
      }
      if (o.kind === 'bsick') {
        const k = 0.09 + 0.1 * Math.min(1, age / 0.6);
        this.dot(o.x + Math.cos(o.f.dir) * 0.22, o.y + Math.sin(o.f.dir) * 0.22, 1.5, k, RED, 2.6, 4);
      }
      if (o.kind === 'bpepper') {
        const [life, r] = o.g.coughPepper,
          k = Math.min(1, age * 5) * Math.min(1, (life - age) * 2);
        this.fade(0.16 * k, () =>
          [0, 2.1, 4.2].map((a) => this.dot(o.x + Math.cos(a + age) * r * 0.4, o.y + Math.sin(a + age) * r * 0.4, 1, r * 0.55, '#c9bda2', 0)),
        );
        for (let i = 0; i < 18; i++) {
          const a = i * 2.4 + age * 0.8,
            q = r * 0.8 * Math.sqrt((i + 0.5) / 18);
          this.fade(k, () => this.dot(o.x + Math.cos(a) * q, o.y + Math.sin(a) * q, 0.5 + ((i * 0.37 + age) % 1) * 1.1, 0.03, K, 0, 2.2));
        }
      }
      if (o.kind === 'bhelm' && !o.lies) {
        this.streak([o.x - Math.cos(o.a) * 0.9, o.y - Math.sin(o.a) * 0.9], [o.x - Math.cos(o.a) * 0.3, o.y - Math.sin(o.a) * 0.3], 1.1, '#fff', 4);
        helmet(this, o.x, o.y, 1.1, T, t * 14);
      }
    },

    fx(W, e, T) {
      const age = W.t - e.t,
        c = Math.cos(e.a || 0),
        s = Math.sin(e.a || 0);
      if (e.kind === 'bbolt' && age < 0.22) {
        // the big bolt with the hook in front, and the rope behind it
        const u = Math.min(1, age / 0.07),
          x = e.a[0] + (e.b[0] - e.a[0]) * u,
          y = e.a[1] + (e.b[1] - e.a[1]) * u,
          l = Math.hypot(e.b[0] - e.a[0], e.b[1] - e.a[1]) || 1,
          a = Math.atan2(e.b[1] - e.a[1], e.b[0] - e.a[0]),
          k = Math.min(1, l * u);
        this.fade((0.22 - age) * 9, () => {
          this.streak(e.a, [x, y], 1.02, W.g.ownChain ? STEEL : '#d9b878', 3.4);
          this.streak([x - Math.cos(a) * k, y - Math.sin(a) * k], [x, y], 1.05, '#a86c3e', 8);
          for (const q of [-1, 1])
            this.streak(
              [x + Math.cos(a) * 0.1, y + Math.sin(a) * 0.1],
              [x - Math.cos(a + q * 0.8) * 0.36, y - Math.sin(a + q * 0.8) * 0.36],
              1.05,
              '#dfe4ea',
              6,
            );
        });
      }
      if (e.kind === 'bhowl' && age < 0.4) {
        // the whistle: three arcs that run down the street
        const at = 1 + (e.l * age) / 0.4;
        this.fade((0.4 - age) * 5, () => {
          for (let i = 0; i < 4; i++) {
            const r = at - i * 0.7;
            if (r < 0.8) continue;
            const p = [-0.75, -0.4, 0, 0.4, 0.75].map((q) => [
              e.x + c * r + (Math.cos(e.a + q) - 1 * c) * 0.9,
              e.y + s * r + (Math.sin(e.a + q) - 1 * s) * 0.9,
            ]);
            this.path(p, 1.1, i ? '#fff' : GOLD, 5 - i, 3.4);
          }
        });
      }
      if (e.kind === 'btock' && age < 0.5) this.fade(1 - age * 2, () => ring3(this, e.x, e.y, 0.5 + (e.r - 0.5) * age * 2, GOLD, 7));
      if (e.kind === 'bring' && age < 0.55)
        for (let i = 0; i < 3; i++)
          if (age > i * 0.1) this.fade(1 - (age - i * 0.1) * 2.2, () => ring3(this, e.x, e.y, 0.4 + (age - i * 0.1) * 9, '#fff', 8));
      if (e.kind === 'bpuff' && age < 0.42) {
        const u = age / 0.42,
          k = e.big ? 1.9 : e.small ? 0.55 : 1;
        this.fade((1 - u) * 2.4, () => {
          if (e.big && age < 0.2) {
            const p = [
              [0.1, 0],
              [2.6, -1.5],
              [2.1, -0.5],
              [3.4, 0],
              [2.1, 0.5],
              [2.6, 1.5],
            ].map(([f, q]) => this.see(e.x + (c * f - s * q) * (0.5 + 3 * age), e.y + (s * f + c * q) * (0.5 + 3 * age), 0.95));
            this.poly(p, GOLD, K, 6);
          }
          for (const q of [-0.45, 0.45, 0])
            cloud(
              this,
              e.x + Math.cos(e.a + q) * (0.35 + 1.3 * u) * k,
              e.y + Math.sin(e.a + q) * (0.35 + 1.3 * u) * k,
              0.95,
              (0.26 + 0.3 * u) * k,
              5,
              q * 4,
              '#fff',
              2.6,
            );
        });
      }
      if (e.kind === 'bachoo' && age < 0.25)
        for (const q of [-0.5, 0, 0.5])
          this.streak(
            [e.x + Math.cos(e.a + q) * (0.35 + age * 3), e.y + Math.sin(e.a + q) * (0.35 + age * 3)],
            [e.x + Math.cos(e.a + q) * (0.6 + age * 4), e.y + Math.sin(e.a + q) * (0.6 + age * 4)],
            1.45,
            '#fff',
            5,
          );
      if (e.kind === 'bcase' && age < (e.kick ? 1.35 : 0.75)) {
        // the empty shell falls out: as big as a beer can
        const u = Math.min(1, age / 0.4),
          far = e.kick ? 0.55 : 0.9,
          a = e.kick ? W.me.aim - 0.5 : e.a,
          x = (e.kick ? W.me.x : e.x) + Math.cos(a) * far * u,
          y = (e.kick ? W.me.y : e.y) + Math.sin(a) * far * u,
          z = 0.08 + (1 - u) * 1 + Math.sin(u * PI) * 0.4,
          r = e.kick && u === 1 ? 0.5 : age * 15;
        if (e.kick && W.me.bootT > e.t) return;
        this.fade(((e.kick ? 1.35 : 0.75) - age) * 5, () =>
          this.streak([x - Math.cos(r) * 0.13, y - Math.sin(r) * 0.13], [x + Math.cos(r) * 0.13, y + Math.sin(r) * 0.13], z, BRASS, 10, '#ffe9b8'),
        );
      }
      if (e.kind === 'bcatch' && age < 0.3) {
        const p = this.see(W.me.x + Math.cos(W.me.aim) * 0.4, W.me.y + Math.sin(W.me.aim) * 0.4, 1.1);
        this.star(p[0], p[1], (46 - age * 60) * this.k, 9, GOLD, K, e.t * 7, 0.5, 4);
        this.star(p[0], p[1], (24 - age * 40) * this.k, 6, '#fff', null, e.t * 5, 0.5);
      }
      if (e.kind === 'bspit' && age < 0.18) {
        const u = age / 0.18,
          a = W.me.aim,
          f = 0.15 + 0.25 * u;
        this.streak(
          [W.me.x + Math.cos(a) * f, W.me.y + Math.sin(a) * f],
          [W.me.x + Math.cos(a) * (f + 0.2), W.me.y + Math.sin(a) * (f + 0.2)],
          1.55 - 0.45 * u + Math.sin(u * PI) * 0.35,
          BRASS,
          11,
          '#ffe9b8',
        );
      }
      if (e.kind === 'bjaw' && age < 0.3) {
        const o = Math.max(0, 1 - age / 0.07) * 0.9 + 0.08;
        for (const q of [-1, 1]) {
          const a = e.a + q * o,
            p = [];
          for (const [f, w] of [
            [0.5, 0],
            [0.8, 0.34],
            [1.9, 0.3],
            [2.1, -0.04],
            [1.85, 0.1],
            [1.65, -0.06],
            [1.45, 0.1],
            [1.25, -0.06],
            [1.05, 0.1],
            [0.85, -0.06],
          ])
            p.push(this.see(W.me.x + Math.cos(a) * f - Math.sin(a) * w * q, W.me.y + Math.sin(a) * f + Math.cos(a) * w * q, 1));
          this.fade((0.3 - age) * 9, () => this.poly(p, GOLD, K, 6));
        }
      }
      if (e.kind === 'bthump' && age < 0.45) {
        const u = age / 0.45;
        this.fade(1 - u, () => {
          ring3(this, e.x, e.y, e.r * (0.3 + 0.9 * u), '#fff', 9);
          for (let i = 0; i < 7; i++) {
            const a = (i * P2) / 7 + e.t;
            cloud(
              this,
              e.x + Math.cos(a) * e.r * (0.35 + 0.6 * u),
              e.y + Math.sin(a) * e.r * (0.35 + 0.6 * u),
              0.12 + 0.2 * u,
              0.2 + 0.12 * u,
              3,
              i,
              '#e6d9bd',
              2.4,
            );
          }
        });
      }
      void T;
    },

    foe(W, f) {
      const t = W.t,
        c = Math.cos(f.dir),
        s = Math.sin(f.dir),
        at = (l, q, z) => this.see(f.x + c * l - s * q, f.y + s * l + c * q, z);
      if (f.dead) return;
      if (f.crackT > t) {
        const m = f.car ? at(0.62, 0, 1.3) : at(0.14, 0, 1.6),
          r = (f.car ? 0.62 : 0.3) * m[2];
        for (const [col, w] of [
          [K, 5],
          ['#fff', 2.4],
        ])
          for (let i = 0; i < 7; i++) {
            const a = i * 0.9 + f.id;
            this.line([m[0], m[1]], [m[0] + Math.cos(a) * r * (0.6 + 0.4 * ((i * 3) % 2)), m[1] + Math.sin(a) * r * 0.7], col, w * this.k);
          }
        this.star(m[0], m[1], 9 * this.k, 6, '#fff', K, 0, 0.5, 2);
      }
      if (f.sockT > t || f.stallT > t) {
        // the sock hangs out of it, stripes and all
        const p = f.car ? at(-1.85, 0.4, 0.62) : at(0.74, 0.03, 0.95),
          k = p[2] * (f.car ? 0.4 : 0.3),
          j = Math.sin(t * 7 + f.id) * 0.14,
          q = this.x;
        q.save();
        q.translate(p[0], p[1]);
        q.rotate(j);
        for (const w of [1, 0]) {
          q.beginPath();
          q.moveTo(-k * 0.28, 0);
          q.lineTo(k * 0.28, 0);
          q.lineTo(k * 0.28, k * 0.8);
          q.quadraticCurveTo(k * 0.95, k * 0.95, k * 0.7, k * 1.35);
          q.quadraticCurveTo(-k * 0.2, k * 1.5, -k * 0.28, k * 0.85);
          q.closePath();
          if (w) {
            q.lineWidth = 6 * this.k;
            q.strokeStyle = K;
            q.stroke();
          } else {
            q.fillStyle = CREAM;
            q.fill();
          }
        }
        q.fillStyle = RED;
        for (const y of [0.12, 0.42, 0.72]) q.fillRect(-k * 0.28, k * y, k * 0.56, k * 0.15);
        q.restore();
      }
      if (f.stallT > t)
        for (let i = 0; i < 3; i++) {
          const u = (t * 1.1 + i / 3) % 1;
          this.fade(1 - u, () => cloud(this, f.x + c * 1.3 + Math.sin(i * 9) * 0.3, f.y + s * 1.3, 1 + u * 1.3, 0.2 + 0.25 * u, 4, i, '#5a5148', 2));
        }
    },
  });

  // ---- the gun in his hands: it really breaks open while he loads
  V.GUNS.push(({ W, P, back, low, z, len, fam, ids, out }) => {
    if (fam !== 'break') return;
    const has = (id) => ids.includes(id),
      u = W.gun,
      g = W.g,
      t = W.t,
      x = u.load > 0 ? 1 - u.load / (u.loadAll || 1) : 1,
      open = u.load > 0 ? Math.min(1, x * 7, (1 - x) * 7) : 0,
      H = (f) => z - low * Math.min(1, f / len) - Math.max(0, f - 0.3) * 0.85 * open, // the barrel hangs down
      F = (f) => 0.3 + (f - 0.3) * (1 - 0.22 * open) - back,
      Q = (f, q = 0, h = 0) => P(F(f), q, H(f) + h);
    const barrel = out.find((o) => o[0] === 'steel');
    if (barrel) {
      barrel[1] = Q(0.3);
      barrel[2] = Q(len);
      barrel[3] = 0.1;
    }
    out.push(['drum', P(0.18 - back, 0, z), P(0.3 - back, 0, z), 0.17]);
    if (open > 0.4) out.push(['wood', P(0.3 - back, 0, z + 0.03), P(0.34 - back, 0, z + 0.03), 0.13]);
    out.push(['wood', Q(0.42, 0, -0.05), Q(0.62, 0, -0.05), 0.1]);
    if (has('man-in-the-barrel')) {
      const bm = W.trick.bm || {},
        c = Math.min(1, (bm.climb || 0) / (g.barrelMan ? g.barrelMan[4] : 0.5));
      if (barrel) barrel[3] = 0.26;
      out.push(['wood', Q(len - 0.03), Q(len + 0.02), 0.34]);
      if (bm.climb > 0) {
        // only his boots are left
        const l = 0.75 * (1 - c) + 0.2;
        for (const q of has('bring-a-friend') ? [-0.16, -0.05, 0.06, 0.17] : [-0.09, 0.09]) {
          const k = Math.sin(t * 26 + q * 40) * 0.12;
          out.push(['dark', Q(len, q), Q(len + l, q * 1.5, k), 0.13], ['boot', Q(len + l, q * 1.5, k), Q(len + l + 0.05, q * 1.5, k + 0.13), 0.13]);
        }
      }
    } else if (has('wall-cough')) {
      out.push(['drum', Q(len - 0.02), Q(len + 0.03), 0.3], ['red', Q(len + 0.18, 0, 0.05), Q(len + 0.19, 0, 0.05), 0.11]);
      out.push(['red', Q(len - 0.22), Q(len - 0.2), 0.19], ['red', Q(len - 0.22, 0.05), Q(len - 0.24, 0.12 + Math.sin(t * 5) * 0.04, -0.34), 0.08]);
    } else if (has('rigged')) {
      if (!(u.load > 0 && x < 0.75))
        out.push(
          ['red', Q(len - 0.02, -0.07), Q(len + 0.2, -0.07), 0.13],
          ['red', Q(len - 0.02, 0.07), Q(len + 0.2, 0.07), 0.13],
          ['skin', Q(len + 0.08, 0, 0.12), Q(len + 0.1, 0, 0.12), 0.13],
        );
      else out.push(['drum', Q(len - 0.06), Q(len + 0.02), 0.2]);
    } else out.push(['drum', Q(len - 0.14), Q(len), 0.18]);
    if (has('piercing-ammo') && !has('wall-cough') && !has('man-in-the-barrel') && !has('rigged') && !(u.load > 0))
      out.push(['wood', Q(len), Q(len + 0.26), 0.045]);
    if (has('ballista')) {
      const b = u.load > 0 ? 0.04 : 0.16; // the string is pulled when it is loaded
      for (const q of [-1, 1])
        out.push(
          ['wood', Q(0.78), Q(0.66, q * 0.24), 0.08],
          ['wood', Q(0.66, q * 0.24), Q(0.5, q * 0.42), 0.065],
          ['belt', Q(0.5, q * 0.42), Q(0.5 - b, 0, 0.03), 0.02],
        );
      if (!(u.load > 0))
        out.push(
          ['steel', Q(len), Q(len + 0.22), 0.05],
          ['steel', Q(len + 0.22), Q(len + 0.08, 0.13), 0.045],
          ['steel', Q(len + 0.22), Q(len + 0.08, -0.13), 0.045],
        );
    }
    if (has('break-nutcracker')) for (const h of [0.13, -0.13]) out.push(['wood', Q(0.32, 0, h), Q(0.46, 0, h * 0.7), 0.075]);
    if (has('break-howler')) out.push(['wood', Q(len - 0.34, 0, 0.13), Q(len - 0.2, 0, 0.13), 0.08]);
    if (has('break-cracked-glass')) out.push(['drum', P(0.12 - back, 0, z + 0.15), P(0.34 - back, 0, z + 0.15), 0.1]);
    if (has('break-old-sock')) {
      const w = Math.sin(t * 5) * 0.05;
      out.push(
        ['skin', Q(len - 0.3, 0.05), Q(len - 0.3 + w, 0.1, -0.26), 0.09],
        ['red', Q(len - 0.3 + w, 0.1, -0.28), Q(len - 0.2 + w, 0.1, -0.3), 0.09],
      );
    }
    if (has('break-in-the-teeth') && !(W.trick.teethT > t))
      out.push(['wood', P(0.18, 0, 1.49), P(0.36, 0, 1.47), 0.1], ['red', P(0.36, 0, 1.47), P(0.42, 0, 1.46), 0.07]);
  });
  void PALE;
  void PALE2;
})(typeof self !== 'undefined' ? self : globalThis);
