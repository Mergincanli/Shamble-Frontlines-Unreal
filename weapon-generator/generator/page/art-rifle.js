// Draws the AMK-9 parts of round 3 and the five bayonet cards: the parts on the gun, the pictures on the cards and what the tricks look like on the range.
// Same rules as art.js: a gun is a list of shapes from back to front, x runs from the butt to the muzzle, and the sheet is mirrored at the end.
(function (root) {
  const A = root.ART;
  if (!A) return;
  const { C, Y, INK, PALE, PALE2, r1, box, disc, poly, star, ln, fill, me, foe, wall, zig, chev, cone, clock, rnd } = A.KIT,
    PI = Math.PI;
  const INKY = ['#1d1726', '#0c0911', '#5f4f92'], // the ink of the holes
    VIOLET = '#7b5cd6',
    WHITE = ['#f7f2e6', '#d3cbb8', '#ffffff'],
    BLADE = ['#dde6ed', '#a4b2bf', '#ffffff'],
    BOOT = ['#e0301e', '#a11c10', '#ff8066'],
    DENIM = ['#4a78b8', '#33568a', '#86aede'],
    IRON = ['#7d8994', '#57626d', '#b4c0ca'],
    DOVE = ['#93a0ae', '#69768a', '#c3ccd6'],
    LEAF = ['#5da24a', '#3d7331', '#94cf7f'],
    RUNG = ['#cf9a56', '#9c6b33', '#efc88c'],
    MARBLES = ['#38b6ff', '#ff5a8a', '#7bd35c', '#ffa22e', '#b58cff'];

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
  // draws something small on its own sheet and sets it down on the big one. behind: under everything that is there already
  const stamp = (S, x, y, k, deg, draw, behind) => {
    const T = new S.constructor(),
      list = [];
    draw(T);
    for (const s of T.s) {
      const o = { ...s };
      for (const n of ['d', 'low', 'top', 'line']) if (s[n]) o[n] = move(s[n], x, y, k, deg);
      if (s.line) o.w = Math.max(1.4, s.w * Math.min(1, k * 1.25));
      list.push(o);
    }
    if (behind) S.s.unshift(...list);
    else S.s.push(...list);
  };
  // a round-ended bar from one point to another: fingers, sticks, drops
  const pill = (x1, y1, x2, y2, w) => {
    const l = Math.hypot(x2 - x1, y2 - y1) || 1,
      a = (-(y2 - y1) / l) * (w / 2),
      b = ((x2 - x1) / l) * (w / 2);
    return `M${r1(x1 - a)} ${r1(y1 - b)}L${r1(x2 - a)} ${r1(y2 - b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x2 + a)} ${r1(y2 + b)}L${r1(x1 + a)} ${r1(y1 + b)}A${w / 2} ${w / 2} 0 0 1 ${r1(x1 - a)} ${r1(y1 - b)}z`;
  };
  // a round, nose forward: x, y is its middle, l its length, w its thickness
  const round = (S, by, x, y, l, w, deg = 0, c = 'sun') =>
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
  const helmet = (S, by, x, y, k = 1, deg = 0, c = 'allies') =>
    stamp(S, x, y, k, deg, (T) => {
      T.put(by, 'M-15 4Q-17 -16 0 -17Q17 -16 15 4z', c, {
        low: 'M-15 4Q-16 -5 -13 -9Q-8 0 15 -2L15 4z',
        top: 'M-8 -10Q-3 -14.5 4 -13.5L3.5 -11Q-2 -12 -6 -8.5z',
      });
      T.bar(by, -19, 2, 38, 7, c, 3);
    });
  // drops that run down from an edge: list = [where, how long, how wide]
  const drip = (S, by, x0, x1, y, list, c) => {
    let d = `M${x0} ${y - 4}L${x1} ${y - 4}L${x1} ${y}`,
      at = x1;
    for (const [x, l, w] of list.slice().reverse()) {
      d += `Q${(at + x + w) / 2} ${y + 1} ${x + w} ${y + 4}L${x + w} ${y + l}A${w} ${w} 0 0 1 ${x - w} ${y + l}L${x - w} ${y + 4}`;
      at = x - w;
    }
    S.put(by, d + `Q${(at + x0) / 2} ${y + 1} ${x0} ${y}z`, c, {
      top: list.map(([x, l, w]) => pill(x - w * 0.3, y + 4, x - w * 0.3, y + Math.max(5, l - 2), 1.6)).join(''),
    });
  };
  // a boot from the side, toe forward. 0, 0 is the ankle
  const boot = (T, by, c = BOOT) => {
    T.put(by, 'M-13 -24L11 -24L12 -3Q15 3 26 5Q35 8 34 17L-14 17L-12 -4z', c, {
      low: 'M-13 9L33 10Q35 13 34 17L-14 17z',
      top: 'M-9 -20L-5 -20L-4 -2L-8 0z',
    });
    T.bar(by, -16, 15, 52, 8, 'dark', 3);
    T.bar(by, -16, 21, 15, 6, 'dark', 2);
    T.bar(by, -15, -28, 28, 7, WHITE, 3);
    for (let i = 0; i < 3; i++) T.ink(by, `M4 ${-16 + i * 7}l9 2`, 2.6);
  };
  // the print of a boot, toe forward
  const print = (x, y, k, deg) => move('M3 -5Q11 -7 14 -1Q14 5 8 5.5L3 5zM-9 -4.4L-1 -5L-1 5L-9 4.4Q-13 0 -9 -4.4z', x, y, k, deg);
  const alarm = (T, by, r) => {
    for (const m of [-1, 1]) {
      T.put(by, pill(m * r * 0.55, r * 0.8, m * r * 0.95, r * 1.35, 5), 'dark');
      T.ball(by, m * r * 0.72, -r * 0.98, r * 0.44, 'brass');
    }
    T.bar(by, -2.5, -r * 1.55, 5, r * 0.6, 'dark', 1);
    T.ball(by, 0, 0, r + 3, BOOT);
    T.put(by, disc(0, 0, r - 1.5), WHITE);
    T.ink(by, `M0 0L0 ${-r * 0.62}M0 0L${r * 0.46} ${r * 0.2}`, 3);
  };
  // the grey pigeon from the side, looking forward. 0, 0 is where its feet stand
  const dove = (T, by) => {
    T.ink(by, 'M-3 -10L-4 0M4 -10L4 0M-9 0h9M0 0h9', 3);
    T.put(by, 'M-14 -16L-38 -8L-37 -1L-12 -9z', DOVE, { low: 'M-37 -5L-12 -12L-12 -9L-37 -1z' });
    T.put(by, 'M10 -34Q18 -24 14 -14Q8 -6 -4 -7Q-18 -9 -22 -18Q-12 -27 0 -27Q4 -34 10 -34z', DOVE, {
      low: 'M15 -18Q10 -6 -4 -7Q-18 -9 -22 -18Q-8 -10 15 -18z',
    });
    T.put(by, 'M1 -30Q3 -44 13 -44Q19 -42 19 -36L16 -24Q8 -20 1 -24z', ['#3f9c7a', '#7a4fa0', '#8fe0c0'], {
      low: 'M1 -28L17 -29L16 -24Q8 -20 1 -24z',
    });
    T.put(by, 'M3 -40Q5 -50 14 -50Q22 -49 21 -41Q12 -35 3 -40z', DOVE);
    T.put(by, 'M20 -46L30 -42L20 -40z', 'sun');
    T.put(by, disc(15, -44, 2.8), 'shell');
    T.put(by, 'M4 -24Q-8 -26 -26 -13Q-12 -8 2 -13z', ['#7b8898', '#566375', '#aab5c2']);
    T.ink(by, 'M-14 -15L-2 -13M-10 -19L2 -17', 2.4);
  };

  // ================================================================ the parts on the gun
  // the amps sit on the stock and under the middle, the variants on the front of the barrel, the sub-variants between them
  (A.ADD.rifle = A.ADD.rifle || []).push((S, has, o) => {
    let id;
    // ---- the ladder comes first, because it hangs behind everything
    id = 'rifle-ladder';
    if (has(id)) {
      stamp(
        S,
        0,
        0,
        1,
        0,
        (T) => {
          for (let i = 0; i < 14; i++) T.bar(id, 24 + i * 34, 17, 7, 24, RUNG, 2);
          T.bar(id, 6, 11, 472, 9, RUNG, 3);
          T.bar(id, 6, 35, 472, 9, RUNG, 3);
        },
        1,
      );
      for (const x of [98, 292]) S.bar(id, x, 7, 10, 62, 'dark', 3).bar(id, x - 2, 24, 14, 9, 'brass', 2);
      S.mark(id, 420, 16);
    }

    // ================ the bayonet
    id = 'bayonet-charge';
    if (has(id)) {
      S.bar(id, 412, 46, 12, 36, 'dark', 3).bar(id, 352, 46, 9, 36, 'dark', 3);
      S.bar(id, 340, 72, 52, 17, 'wood', 6);
      S.ball(id, 353, 80.5, 2.6, 'brass').ball(id, 377, 80.5, 2.6, 'brass');
      S.put(id, 'M398 69L464 69Q479 71 486 81Q472 94 452 94L398 94z', BLADE, {
        low: 'M398 85L482 85Q470 94 452 94L398 94z',
        top: 'M402 72L464 72L470 74L402 74.5z',
      });
      S.ink(id, 'M408 80h42', 2.6);
      S.bar(id, 390, 58, 9, 47, 'brass', 4);
      S.mark(id, 446, 92);
    }
    id = 'charge-together';
    if (has(id)) {
      // a bugle on a red cord
      S.ink(id, 'M236 82Q232 96 246 104M316 82Q322 92 312 102', 3.4);
      S.put(
        id,
        'M246 98Q246 90 256 90L300 90Q310 90 310 100L310 108Q310 118 300 118L256 118Q246 118 246 108zM253 101L253 107Q253 111 259 111L298 111Q303 111 303 107L303 101Q303 97 298 97L259 97Q253 97 253 101z',
        'brass',
        { even: 1 },
      );
      S.put(id, 'M222 100L296 100Q322 98 338 82L344 82L344 130L338 130Q322 112 296 108L222 108z', 'brass', {
        low: 'M222 105L296 105Q324 108 343 122L344 130L338 130Q322 112 296 108L222 108z',
        top: 'M230 101.6L296 101.6L296 103.4L230 103.4z',
      });
      S.bar(id, 214, 98, 10, 12, 'brass', 3);
      S.put(id, pill(262, 118, 258, 134, 7) + pill(268, 118, 270, 136, 7), BOOT);
      S.mark(id, 330, 116);
    }
    id = 'skewer';
    if (has(id)) {
      // three helmets and a tomato
      helmet(S, id, 406, 82, 1.02, 90);
      S.ball(id, 430, 81, 13, BOOT).put(id, star(430, 69, 7, 2.8, 5), LEAF);
      helmet(S, id, 448, 82, 1.02, 90);
      S.mark(id, 431, 94);
    }
    id = 'powder-blade';
    if (has(id)) {
      for (const [x, y] of [
        [404, 98],
        [408, 110],
        [402, 122],
      ])
        S.bar(id, x, y, 52, 12, BOOT, 4);
      S.put(id, pill(424, 92, 424, 136, 6) + pill(436, 92, 436, 136, 6), WHITE);
      S.ink(id, 'M456 116Q470 122 466 108Q464 98 474 100', 3);
      S.put(id, star(475, 101, 11, 5, 8), 'sun').put(id, disc(475, 101, 3.4), WHITE);
      S.mark(id, 430, 134);
    }
    id = 'one-more';
    if (has(id)) {
      // he keeps count on the butt
      for (let i = 0; i < 4; i++) S.put(id, pill(42 + i * 10, 74, 40 + i * 10, 100, 5), 'sun');
      S.put(id, pill(32, 96, 82, 80, 5), 'sun').mark(id, 60, 74);
    }

    // ================ the ink hole: a pen as big as a gun
    id = 'ink-hole';
    if (has(id)) {
      S.ink(id, 'M388 84Q404 84 404 70', 5);
      S.put(id, 'M346 82L384 82Q396 88 396 100L396 116Q396 123 389 123L341 123Q334 123 334 116L334 100Q334 88 346 82z', 'glass', {
        top: 'M340 98Q341 91 348 88L350 90Q345 94 344 100z',
      });
      S.put(id, 'M338 101Q352 96 366 101T392 100L392 115Q392 119 388 119L342 119Q338 119 338 115z', INKY, {
        top: 'M343 104Q354 100 366 104L366 106Q354 102.5 343 106.5z',
      });
      S.bar(id, 345, 64, 40, 9, 'dark', 3).bar(id, 341, 73, 48, 11, 'brass', 3);
      S.bar(id, 396, 43, 26, 30, INKY, 5).bar(id, 418, 41, 8, 34, 'brass', 2);
      S.put(id, 'M426 44Q450 42 464 52L487 58L464 65Q450 74 426 72z', 'brass', {
        low: 'M426 63L482 59.5L464 65Q450 74 426 72z',
        top: 'M430 47Q448 46 460 53L458 55Q446 49 430 50z',
      });
      S.put(id, disc(445, 58, 4), INKY).ink(id, 'M450 58L484 58', 2.2);
      S.put(id, 'M479 62Q489 76 480 81Q470 78 479 62z', INKY, { top: disc(477, 75, 1.6) });
      S.put(id, disc(470, 93, 3.4) + disc(481, 101, 2.4), INKY);
      S.mark(id, 452, 46);
    }
    id = 'trapdoor';
    if (has(id)) {
      // the hatch is open, and somebody just went through
      for (const [x1, x2, y, m] of [
        [262, 252, 116, -1],
        [278, 286, 111, 1],
      ]) {
        S.put(id, pill(x1, 90, x2, y, 13), 'allies', { low: pill(x1 + 3, 90, x2 + 3, y, 6) });
        stamp(S, x2, y + 3, 0.5, m < 0 ? 150 : 24, (T) => {
          T.put(id, 'M-13 -12L11 -12L12 -3Q15 3 26 5Q35 8 34 17L-14 17z', 'dark');
        });
      }
      S.bar(id, 236, 75, 68, 16, RUNG, 2);
      S.put(id, box(244, 80, 52, 11, 1), INKY);
      stamp(S, 303, 88, 1, 52, (T) => {
        T.bar(id, 0, -6, 52, 13, RUNG, 2);
        T.ink(id, 'M17 -6v13M34 -6v13', 2);
        T.bar(id, 2, -9, 15, 6, 'dark', 1);
        T.ink(id, 'M40 -6q0 -8 6 -6', 2.6);
      });
      S.ball(id, 303, 86, 4.6, 'dark');
      S.mark(id, 256, 112);
    }
    id = 'one-size-fits-all';
    if (has(id)) {
      round(S, id, 307, 24, 24, 11, 78, 'sun');
      round(S, id, 323, 22, 25, 14, 92, 'shell');
      round(S, id, 340, 24, 22, 10, 104, 'glass');
      S.put(id, 'M297 35L349 35L331 49L330 60L316 60L315 49z', IRON, {
        low: 'M322 35L349 35L331 49L330 60L322 60z',
        top: 'M303 37L308 37L320 49L320 57L318.500 57L318 50z',
      });
      S.bar(id, 291, 31, 64, 8, IRON, 4);
      S.bar(id, 313, 55, 20, 12, 'dark', 3);
      S.mark(id, 323, 32);
    }
    id = 'pocket-hole';
    if (has(id)) {
      S.put(id, 'M44 78Q46 58 68 58Q92 58 94 78z', INKY);
      S.ink(id, 'M53 74Q56 64 68 64Q82 64 86 74', 0);
      S.put(id, 'M53 78Q55 65 69 65Q83 65 86 78L82 78Q79 69 69 69Q60 69 57 78z', [VIOLET, VIOLET, VIOLET]);
      S.put(id, 'M36 74L100 71L98 106Q92 116 70 120Q46 116 40 108z', DENIM, {
        low: 'M39 102L98 99L98 106Q92 116 70 120Q46 116 40 108z',
        top: 'M38 76L99 73L99 78L38 81z',
      });
      for (let i = 0; i < 4; i++)
        S.put(id, pill(45.5 + i, 87 + i * 7, 46 + i, 89.5 + i * 7, 4) + pill(92.5 - i * 0.3, 84 + i * 7, 92.3 - i * 0.3, 86.5 + i * 7, 4), 'sun');
      S.ball(id, 40, 78, 2.8, 'brass').ball(id, 97, 75, 2.8, 'brass');
      S.put(id, pill(60, 92, 70, 99, 4.4) + pill(70, 99, 80, 91, 4.4), 'sun');
      S.mark(id, 70, 62);
    }

    // ================ the parked rounds: a parking meter, and one round that waits
    id = 'parked-rounds';
    if (has(id)) {
      S.bar(id, 361, 47, 24, 23, 'dark', 4).bar(id, 368, 40, 10, 12, IRON, 2);
      S.put(id, 'M352 34Q350 11 373 11Q396 11 394 34L389 43L357 43z', IRON, {
        low: 'M353 34L394 34L389 43L357 43z',
        top: 'M357 19Q361 14 367 13.500L367 15.500Q362 16.500 359.500 21z',
      });
      S.put(id, 'M358 30Q358 16 373 16Q388 16 388 30z', WHITE);
      S.put(id, 'M373 29L362 22L365 19z', BOOT).ink(id, 'M367 37h12', 3);
      round(S, id, 464, 57.5, 34, 17);
      S.ink(id, 'M451 36q13 -6 26 0M451 79q13 6 26 0', 2.2);
      // the blue sign
      S.ink(id, 'M364 68L364 82M382 68L382 82', 2.6);
      S.bar(id, 355, 80, 36, 36, ['#2f7dc4', '#1f5a94', '#7db8ec'], 5);
      S.put(
        id,
        'M380 87L371 87Q362 87 362 95Q362 103 371 103L374 103L374 110L380 110zM374 92.5L374 97.5L371 97.5Q367.6 97.5 367.6 95Q367.6 92.5 371 92.5z',
        WHITE,
        { even: 1 },
      );
      S.mark(id, 373, 18);
    }
    id = 'conductor';
    if (has(id)) {
      S.put(id, 'M373 47L354 38L354 57z', BOOT, { low: 'M373 47L354 51L354 57z' }).put(id, 'M373 47L392 38L392 57z', BOOT, {
        low: 'M373 47L392 51L392 57z',
      });
      S.bar(id, 368, 42, 10, 11, BOOT, 3);
      // the baton, held up by the band
      S.bar(id, 330, 46, 14, 20, 'dark', 3);
      S.put(id, pill(336, 46, 318, 16, 4.6), WHITE).put(id, pill(338, 50, 332, 40, 10), 'amber');
      for (const [x, y] of [
        [416, 38],
        [442, 32],
      ]) {
        S.put(id, move('M-6 0a6 4.6 0 1 0 12 0a6 4.6 0 1 0 -12 0z', x, y, 1, -18), 'sun');
        S.put(id, `M${x - 4} ${y - 1}L${x - 4} ${y - 17}L${x - 14} ${y - 11}L${x - 13} ${y - 5}L${x - 8} ${y - 9}L${x - 8} ${y - 1}z`, 'sun');
      }
      S.mark(id, 322, 22);
    }
    id = 'red-light-green-light';
    if (has(id)) {
      S.bar(id, 317, 44, 12, 24, 'dark', 2);
      S.bar(id, 307, 11, 32, 42, 'dark', 7);
      S.put(id, star(323, 20, 11, 7.6, 10), 'shell').ball(id, 323, 20, 6.2, BOOT);
      S.ball(id, 323, 33, 5.2, ['#7a5c1a', '#5d4512', '#a5822f']).ball(id, 323, 45, 5.2, ['#2f5f3a', '#21462a', '#4f8a5c']);
      // the round has eyes
      for (const y of [52, 62]) S.put(id, disc(468, y, 5.6), WHITE).put(id, disc(470.4, y, 2.4), INKY);
      S.mark(id, 323, 16);
    }
    id = 'traffic-jam';
    if (has(id)) {
      // four more, bumper to bumper, on wheels
      for (let i = 0; i < 4; i++) {
        const x = 248 + i * 29;
        round(S, id, x, 37, 27, 14, 0, ['shell', 'sun', 'glass', 'sun'][i]);
        S.ball(id, x - 7, 46.5, 4.4, 'dark').ball(id, x + 6, 46.5, 4.4, 'dark');
      }
      // and somebody honks
      S.put(id, 'M296 92L314 92Q326 90 332 80L337 80L337 114L332 114Q326 104 314 102L296 102z', 'brass', {
        low: 'M296 98L314 98Q328 100 337 108L337 114L332 114Q326 104 314 102L296 102z',
      });
      S.put(id, 'M298 97Q298 84 284 85Q270 86 270 97Q270 108 284 109Q298 110 298 97z', 'dark', {
        top: 'M276 92Q279 88 285 88L285 90Q280 90 278 94z',
      });
      S.ink(id, 'M318 80v12', 4);
      S.mark(id, 290, 34);
    }

    // ================ the red boots
    id = 'red-footsteps';
    if (has(id)) {
      S.bar(id, 366, 46, 13, 24, 'dark', 3);
      S.ink(id, 'M372 68Q362 74 366 86M373 68Q384 74 376 88', 3);
      stamp(S, 372, 108, 1.02, 7, (T) => boot(T, id));
      // and somebody walked over the butt
      for (const [x, y, d] of [
        [44, 82, -6],
        [64, 96, -14],
        [88, 78, -12],
        [112, 86, -8],
      ])
        S.put(id, print(x, y, 0.92, d), BOOT);
      S.mark(id, 382, 104);
    }
    id = 'tag-youre-it';
    if (has(id)) {
      S.bar(id, 290, 40, 10, 24, 'dark', 2);
      stamp(S, 304, 32, 0.84, 0, (T) => {
        T.bar(id, -28, -13, 13, 30, BOOT, 4);
        T.put(id, pill(8, -8, 42, -8, 11), WHITE, { low: 'M8 -5L42 -5Q46 -6 47 -8Q47 -2.5 42 -2.5L8 -2.5z' });
        T.put(id, 'M-16 -14L6 -15Q14 -15 14 -8L14 8Q14 17 4 17L-16 16z', WHITE, { low: 'M-16 8L14 6L14 8Q14 17 4 17L-16 16z' });
        T.put(id, pill(-6, -14, 6, -22, 9), WHITE);
        T.ink(id, 'M2 -2h11M2 5h11', 2.4);
      });
      S.mark(id, 336, 20);
    }
    id = 'wet-paint';
    if (has(id)) {
      drip(
        S,
        id,
        236,
        352,
        62,
        [
          [248, 14, 4],
          [268, 26, 5],
          [289, 11, 4],
          [312, 34, 5.4],
          [338, 16, 4.4],
        ],
        BOOT,
      );
      stamp(S, 312, 53, 0.9, 0, (T) => {
        T.put(id, poly([10, -4], [20, 0], [8, -44], [2, -44]), 'amber');
        T.put(id, poly([-24, 0], [-11, -46], [11, -46], [24, 0], [15, 0], [12, -9], [-12, -9], [-15, 0]), 'sun', {
          low: poly([-24, 0], [-21.6, -9], [21.6, -9], [24, 0], [15, 0], [12, -9], [-12, -9], [-15, 0]),
        });
        T.put(id, poly([-3, -40], [3, -40], [2, -24], [-2, -24]) + disc(0, -18, 3), INKY);
      });
      S.mark(id, 312, 12);
    }
    id = 'dont-you-stop';
    if (has(id)) {
      stamp(S, 312, 35, 0.86, 0, (T) => alarm(T, id, 17));
      S.ink(id, 'M283 22q-6 8 -4 18M341 22q6 8 4 18', 2.4);
      S.mark(id, 312, 12);
    }

    // ================ the amps
    id = 'rifle-gossip';
    if (has(id)) {
      // a telephone of two tins
      S.ink(id, 'M50 42Q100 2 150 26T238 30', 2.6);
      const tin = (x, y, deg, m) =>
        stamp(S, x, y, 1, deg, (T) => {
          T.bar(id, -15, -13, 31, 26, IRON, 3);
          T.bar(id, -8, -13, 17, 26, ['#f0c437', '#c4922a', '#ffe79a'], 1);
          T.put(id, disc(0.5, 0, 6), BOOT);
          T.put(id, m > 0 ? 'M15 -14Q22 0 15 14Q10 0 15 -14z' : 'M-15 -14Q-22 0 -15 14Q-10 0 -15 -14z', INKY);
        });
      tin(42, 44, 16, -1);
      tin(254, 32, -6, 1);
      S.bar(id, 249, 44, 10, 20, 'dark', 2);
      S.mark(id, 254, 26);
    }
    id = 'rifle-long-goodbye';
    if (has(id)) {
      // it waves
      S.ink(id, 'M300 80L300 92', 3);
      S.put(id, 'M286 96Q272 80 258 90T228 86Q234 98 228 112Q242 120 256 113T286 104z', WHITE, {
        low: 'M231 106Q244 113 257 107T286 101L286 104Q270 106 256 113T228 112z',
      });
      S.ink(id, 'M280 98Q266 92 254 98M276 103Q262 102 250 106', 1.8);
      round(S, id, 304, 100, 38, 17);
      S.put(id, disc(313, 97, 2), INKY).ink(id, 'M308 103.5q4 -2.4 8 0', 1.8);
      S.put(id, 'M322 106Q328 114 322 118Q316 114 322 106z', 'glass');
      S.mark(id, 246, 88);
    }
    id = 'rifle-paper-plane';
    if (has(id)) {
      S.bar(id, 82, 50, 9, 16, 'dark', 2);
      stamp(S, 88, 36, 0.92, -13, (T) => {
        T.put(id, 'M-46 -20L52 0L-28 6z', WHITE, { low: 'M-46 -20L52 0L-30 -4z' });
        T.put(id, 'M-28 6L52 0L-26 22z', ['#dfe5ec', '#b7c0ca', '#ffffff']);
        T.put(id, 'M-28 6L52 0L-44 16z', WHITE);
        T.ink(id, 'M-24 -10L20 -2M-20 -5L12 0', 1.8);
      });
      S.mark(id, 88, 30);
    }
    id = 'rifle-pigeon';
    if (has(id)) {
      stamp(S, 262, 53, 0.84, 0, (T) => dove(T, id));
      S.mark(id, 262, 26);
    }
    id = 'rifle-lost-marbles';
    if (has(id)) {
      S.bar(id, 192, 78, 32, 9, 'dark', 3);
      S.put(id, 'M194 86L222 86L222 92Q232 95 232 104L232 126Q232 133 225 133L191 133Q184 133 184 126L184 104Q184 95 194 92z', 'glass');
      [
        [194, 125],
        [208, 125],
        [222, 125],
        [201, 113],
        [215, 113],
        [208, 101],
      ].forEach(([x, y], i) => S.ball(id, x, y, 7, [MARBLES[i % 5], ['#1f86c4', '#c73a65', '#56a03c', '#d27d14', '#8a63d6'][i % 5], '#ffffff']));
      S.put(id, 'M188 106Q188 99 194 97L196 99Q192 101 191.500 107L191.500 122L188 122z', '#ffffff');
      S.ball(id, 243, 124, 6.4, [MARBLES[3], '#d27d14', '#ffffff']).ball(id, 257, 132, 6.4, [MARBLES[0], '#1f86c4', '#ffffff']);
      S.mark(id, 208, 92);
    }
    void o;
  });

  // ================================================================ the pictures on the cards
  // 120 x 72, you stand on the left. Yellow is what the card does, blue is the enemy, khaki is you
  const BLUE = ['#1f6ff0', '#6aa5ff', '#163f8c'],
    KHAKI = ['#7d8a4e', '#a3b06d', '#4d5632'];
  const line = (d, w = 3, c = Y) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 2.8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const stroke = (d, w = 2, c = INK) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dash = (d, c = PALE2, w = 2.4) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1 6"/>`;
  const at = (x, y, k, deg, s) => `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${k})">${s}</g>`;
  // a small soldier from the side. pose: arms up | gun | out | down, legs stand | run | kick
  const dude = (x, y, { k = 1, deg = 0, c = BLUE, arms = 'gun', legs = 'stand', boots = '#2c2622', blade = 0, half = 0, look = 1 } = {}) => {
    const L = {
        stand: ['M-3 8L-4 19', 'M3 8L4 19'],
        run: ['M-2 8L-9 13L-15 9', 'M3 8L10 12L7 20'],
        kick: ['M-3 8L-9 17', 'M3 8L13 11'],
        hop: ['M-2 8L-3 19', 'M3 8L10 11L4 15'],
      }[legs],
      F = {
        stand: [
          [-3, 20],
          [5, 20],
        ],
        run: [
          [-16, 8],
          [9, 21],
        ],
        kick: [
          [-9, 19],
          [15, 10],
        ],
        hop: [
          [-2, 20],
          [5, 16],
        ],
      }[legs],
      M = {
        up: ['M-5 -2L-12 -8L-11 -17', 'M5 -2L12 -8L11 -17'],
        out: ['M-5 -2L-14 -6L-19 -1', 'M5 -2L14 -6L19 -11'],
        gun: ['M4 -1L11 3L16 1'],
        down: ['M-5 -1L-9 7', 'M5 -1L9 7'],
        reach: ['M4 -2L18 -3'],
      }[arms];
    return at(
      x,
      y,
      k,
      deg,
      `<g transform="scale(${look} 1)">` +
        (half
          ? ''
          : L.map((d) => line(d, 4.6, c[2])).join('') +
            F.map(([p, q]) => fill(`M${p - 4} ${q + 2.6}L${p - 4} ${q - 2}Q${p + 3} ${q - 3.4} ${p + 5.4} ${q + 2.6}z`, boots, 1.6)).join('')) +
        (arms === 'gun'
          ? stroke('M2 0L27 -1', 5.4) +
            stroke('M8 -0.200L27 -1', 2.4, '#8b9aa4') +
            (blade ? fill('M26 -4L43 -2.500L47 0L43 2L26 2z', blade === 2 ? Y : '#eef3f7', 1.6) + stroke('M26 -7v11', 2.6) : '')
          : '') +
        fill('M-7 9Q-8.500 -7 0 -7Q8.500 -7 7 9z', c[0], 1.8) +
        M.map((d) => line(d, 3.8, c[1])).join('') +
        fill(disc(0.6, -9.6, 4.6), '#e0a578', 1.6) +
        fill('M-7.500 -10Q-8 -19 0 -19Q8 -19 7.500 -10z', c[0], 1.8) +
        fill(box(-9.4, -11.4, 19.4, 3.4, 1.6), c[1], 1.4) +
        '</g>',
    );
  };
  // a hole in the street
  const hole = (x, y, w = 15, h = 6.4) =>
    `<ellipse cx="${x}" cy="${y}" rx="${w + 2.5}" ry="${h + 1.6}" fill="#15101a" stroke="${INK}" stroke-width="1.6"/><ellipse cx="${x}" cy="${y}" rx="${w - 1}" ry="${h - 0.6}" fill="${VIOLET}"/><ellipse cx="${x}" cy="${y + 0.8}" rx="${w - 3.4}" ry="${h - 2}" fill="#0b0710"/>` +
    [
      [-1.35, 0.5],
      [1.3, -0.7],
      [1.42, 0.55],
    ]
      .map(([a, b], i) => `<ellipse cx="${r1(x + a * w)}" cy="${r1(y + b * h)}" rx="${2.4 - i * 0.4}" ry="${1.5 - i * 0.2}" fill="#15101a"/>`)
      .join('');
  // somebody who stands in a hole up to his belly
  const inHole = (x, y, o) =>
    dude(x, y - 8, { ...o, half: 1 }) +
    `<path d="M${x - 14} ${y}A14 6 0 0 0 ${x + 14} ${y}L${x + 14} ${y + 0.5}Q${x} ${y - 3} ${x - 14} ${y + 0.5}z" fill="#0b0710"/>` +
    stroke(`M${x - 15} ${y}A15 6.600 0 0 0 ${x + 15} ${y}`, 3.4, VIOLET) +
    stroke(`M${x - 17} ${y}A17 8 0 0 0 ${x + 17} ${y}`, 2.2, '#15101a');
  const slug = (x, y, k = 1, deg = 0, c = Y) =>
    at(
      x,
      y,
      k,
      deg,
      fill('M-13 -5.500L3 -5.500Q11 -4.500 14.500 0Q11 4.500 3 5.500L-13 5.500z', c, 1.9 / k) +
        fill(box(-14, -6, 6, 12, 1), C.brass[0], 1.7 / k) +
        stroke('M-4 -2.400L4 -2.400', 1.6, '#fff6cf'),
    );
  const hum = (x, y) => stroke(`M${x - 7} ${y - 11}q7 -3.500 14 0M${x - 7} ${y + 11}q7 3.500 14 0`, 1.8);
  const boom = (x, y, r, c = Y, n = 9) => fill(star(x, y, r, r * 0.6, n), c, 2);
  const prints = (list, c = BOOT[0]) => list.map(([x, y, d = 0, k = 0.8]) => fill(print(x, y, k, d), c, 1.5)).join('');
  const bubble = (x, y, w, h, tail, inside = '') =>
    fill(
      `M${x - w} ${y}Q${x - w} ${y - h} ${x} ${y - h}Q${x + w} ${y - h} ${x + w} ${y}Q${x + w} ${y + h} ${x + tail * 3} ${y + h}L${x + tail * 9} ${y + h + 6}L${x - tail * 4} ${y + h - 0.6}Q${x - w} ${y + h} ${x - w} ${y}z`,
      '#ffffff',
      1.8,
    ) + inside;
  const bird = (x, y, k, open, deg = 0) =>
    at(
      x,
      y,
      k,
      deg,
      (open
        ? fill('M-2 -6Q-10 -28 -30 -30Q-24 -20 -27 -15Q-18 -14 -17 -8Q-9 -6 -4 0z', DOVE[0], 1.9) +
          stroke('M-8 -10L-20 -24M-10 -7L-18 -16', 1.6, DOVE[1])
        : '') +
        fill('M-12 -3L-27 4L-24 9L-9 4z', DOVE[1], 1.7) +
        fill('M9 -9Q15 0 9 7Q0 12 -10 6Q-16 1 -14 -3Q-4 -9 9 -9z', DOVE[0], 1.9) +
        (open ? fill('M4 -5Q10 -26 30 -32Q27 -22 30 -17Q22 -14 22 -8Q14 -4 8 2z', DOVE[2], 1.9) : fill('M4 -4Q-6 -7 -17 3Q-6 7 4 3z', DOVE[1], 1.6)) +
        fill('M4 -8Q5 -17 12 -17Q18 -15 16 -7Q10 -3 4 -8z', '#3f9c7a', 1.7) +
        fill(disc(12, -16, 5), DOVE[0], 1.7) +
        fill('M16 -18L23 -15L16 -13.500z', Y, 1.4) +
        fill(disc(13.4, -17, 1.5), '#ff7a2e', 0.8),
    );
  const paper = (x, y, k, deg) =>
    at(
      x,
      y,
      k,
      deg,
      fill('M-20 -10L24 0L-12 3z', '#ffffff', 2) + fill('M-12 3L24 0L-11 11z', '#cfd8e2', 2) + fill('M-12 3L24 0L-19 8z', '#ffffff', 1.8),
    );
  const marble = (x, y, r, i) =>
    fill(disc(x, y, r), MARBLES[i], 1.8) +
    stroke(`M${x - r * 0.5} ${y + r * 0.2}q${r * 0.5} ${r * 0.6} ${r} ${-r * 0.2}`, r * 0.36, '#fff6cf') +
    `<circle cx="${x - r * 0.3}" cy="${y - r * 0.4}" r="${r * 0.2}" fill="#fff"/>`;
  const steps = (x1, y1, x2, y2, w, n) => {
    // a ladder from one point to another
    const l = Math.hypot(x2 - x1, y2 - y1),
      a = (x2 - x1) / l,
      b = (y2 - y1) / l;
    return (
      rnd(n, (i) => {
        const t = (l * (i + 0.5)) / n;
        return line(`M${r1(x1 + a * t)} ${r1(y1 + b * t)}L${r1(x1 + a * t - b * w)} ${r1(y1 + b * t + a * w)}`, 2.4, RUNG[0]);
      }) +
      line(`M${x1} ${y1}L${x2} ${y2}`, 3.4, RUNG[0]) +
      line(`M${r1(x1 - b * w)} ${r1(y1 + a * w)}L${r1(x2 - b * w)} ${r1(y2 + a * w)}`, 3.4, RUNG[0])
    );
  };
  const stars = (x, y, n = 3) => rnd(n, (i) => fill(star(x + (i - (n - 1) / 2) * 11, y - (i % 2) * 5, 5, 2.4, 5), Y, 1.4));
  const knife = (x, y, k, deg, c = '#e6edf3') =>
    at(
      x,
      y,
      k,
      deg,
      fill('M0 -7L58 -7Q70 -4 76 3Q64 9 50 9L0 9z', c, 2.2 / k) +
        stroke('M8 0h40', 2, '#9fb0bd') +
        fill(box(-32, -6, 28, 13, 4), C.wood[0], 2.2 / k) +
        fill(box(-6, -14, 7, 30, 3), C.brass[0], 2.2 / k),
    );
  const pot = (x, y, k, deg = 0) =>
    at(x, y, k, deg, fill('M-13 3Q-14 -13 0 -14Q14 -13 13 3z', BLUE[0], 2) + fill(box(-17, 1, 34, 5.5, 2.4), BLUE[1], 1.8));
  const tick = (x, y, r) =>
    fill(disc(x - r * 0.75, y - r * 0.95, r * 0.42), C.brass[0], 1.8) +
    fill(disc(x + r * 0.75, y - r * 0.95, r * 0.42), C.brass[0], 1.8) +
    fill(disc(x, y, r), BOOT[0], 2) +
    fill(disc(x, y, r * 0.74), '#fff', 1.4) +
    stroke(`M${x} ${y}V${y - r * 0.5}M${x} ${y}L${x + r * 0.36} ${y + r * 0.16}`, 2);

  Object.assign(A.DRAWN, {
    'ink-hole': () =>
      hole(46, 59) +
      hole(86, 59) +
      line('M34 33Q47 34 47 55', 4) +
      line('M87 56Q88 47 96 42', 4) +
      boom(101, 39, 10) +
      dude(104, 24, { deg: 24, arms: 'up', legs: 'kick' }) +
      dude(16, 40, { c: KHAKI }),
    trapdoor: () =>
      dash('M46 56Q66 74 84 62', Y, 3) +
      inHole(28, 52, { arms: 'up' }) +
      boom(92, 60, 14) +
      stroke('M80 6v12M92 2v8M104 6v12', 2.4) +
      dude(92, 34, { deg: 176, arms: 'up', legs: 'kick' }),
    'one-size-fits-all': () =>
      line('M24 12L46 32', 3.4) +
      line('M24 36L44 36', 3.4) +
      line('M24 60L46 40', 3.4) +
      hole(53, 36, 9, 13) +
      hole(78, 36, 9, 13) +
      line('M82 32L99 30M82 36L98 36M82 40L99 42', 3.4) +
      boom(105, 36, 15) +
      foe(105, 36) +
      me(13, 12) +
      me(13, 36) +
      me(13, 60),
    'pocket-hole': () =>
      hole(24, 57) +
      at(
        24,
        44,
        1,
        180,
        line('M-3 -8L-5 6', 5, KHAKI[2]) +
          line('M3 -8L7 5', 5, KHAKI[2]) +
          fill('M-10 11L-10 5Q-3 4 -1 11z', '#2c2622', 1.6) +
          fill('M3 10L4 4Q11 3 13 10z', '#2c2622', 1.6),
      ) +
      stroke('M10 20q-3 6 0 12M38 20q3 6 0 12', 2.2) +
      dash('M42 58Q52 68 60 60', Y, 3) +
      line('M90 38L98 36', 3) +
      boom(101, 34, 10) +
      dude(106, 40, { arms: 'gun' }) +
      inHole(72, 52, { c: KHAKI }),
    'parked-rounds': () =>
      dash('M50 14L92 32') +
      dash('M50 36L88 36') +
      dash('M50 58L92 40') +
      slug(36, 14, 1.1, 14) +
      slug(36, 36, 1.1) +
      slug(36, 58, 1.1, -14) +
      stroke('M14 8q-5 6 0 12M14 30q-5 6 0 12M14 52q-5 6 0 12', 2.2) +
      boom(104, 36, 14) +
      foe(104, 36),
    conductor: () =>
      line('M26 52Q40 4 88 24', 3.2) +
      line('M26 55Q58 28 86 34', 3.2) +
      line('M28 60Q64 66 88 44', 3.2) +
      slug(84, 21, 0.62, 14) +
      slug(84, 34, 0.74, 8) +
      slug(84, 47, 0.88, -28) +
      boom(106, 34, 13) +
      foe(106, 34) +
      line('M12 62L28 30', 3, '#fff') +
      fill(disc(11, 63, 5), C.amber[0], 1.8) +
      fill(disc(22, 20, 4), INK, 0) +
      stroke('M18.500 20V6l-8 4', 2.6),
    'red-light-green-light': () =>
      fill(box(8, 6, 22, 52, 6), '#33383f', 2.2) +
      fill(star(19, 17, 12, 8, 10), '#ff8066', 1.4) +
      fill(disc(19, 17, 6), BOOT[0], 1.6) +
      fill(disc(19, 33, 5.4), '#7a5c1a', 1.6) +
      fill(disc(19, 47, 5.4), '#2f5f3a', 1.6) +
      slug(50, 24, 1.25) +
      fill(disc(55, 19, 4.4), '#fff', 1.6) +
      fill(disc(56.8, 19, 1.9), '#1b1512', 0) +
      fill(disc(55, 28, 4.4), '#fff', 1.6) +
      fill(disc(56.8, 28, 1.9), '#1b1512', 0) +
      line('M72 25L84 29', 3) +
      boom(92, 32, 12) +
      dude(98, 40, { legs: 'run', arms: 'out' }) +
      dude(56, 54, { k: 0.72, arms: 'up', legs: 'hop' }),
    'traffic-jam': () =>
      [0, 1, 2]
        .map(
          (i) =>
            slug(18 + i * 26, 44, 0.92, 0, [Y, '#e8735c', Y][i]) +
            fill(disc(11 + i * 26, 52, 3.6), '#33383f', 1.6) +
            fill(disc(23 + i * 26, 52, 3.6), '#33383f', 1.6),
        )
        .join('') +
      stroke('M10 26l-5 -7M18 24v-9M26 26l5 -7M36 26l-5 -7M44 24v-9M52 26l5 -7', 2.4) +
      stroke('M4 58h78', 2) +
      boom(98, 42, 20, '#ff8a2a', 11) +
      boom(98, 42, 11) +
      dude(100, 16, { k: 0.74, deg: -30, arms: 'up', legs: 'kick' }),
    'red-footsteps': () =>
      prints([
        [12, 62, -8],
        [26, 50, -8],
        [42, 60, -8],
        [56, 48, -8],
        [72, 58, -8],
      ]) +
      fill(star(42, 48, 6, 3, 5), Y, 1.4) +
      fill(star(12, 48, 6, 3, 5), Y, 1.4) +
      boom(88, 58, 8) +
      dude(94, 34, { k: 1.18, arms: 'up', legs: 'hop', boots: '#ff4a34' }),
    'tag-youre-it': () =>
      prints([
        [10, 64, 0, 0.7],
        [22, 57, 0, 0.7],
      ]) +
      dude(40, 40, { k: 1.1, arms: 'reach', legs: 'run', boots: '#ff4a34' }) +
      boom(70, 35, 13) +
      line('M58 36L70 35', 4, BLUE[1]) +
      dude(92, 40, { k: 1.1, arms: 'up', legs: 'run', boots: '#ff4a34' }),
    'wet-paint': () =>
      prints([
        [12, 65, 0, 1],
        [62, 64, 0, 1.05],
        [103, 63, 0, 1.05],
      ]) +
      fill('M18 58L30 14L44 14L56 58L48 58L45 48L29 48L26 58z', Y, 2.2) +
      fill('M34.500 20L39.500 20L38.500 35L35.500 35z', '#1b1512', 0) +
      fill(disc(37, 40.5, 2.8), '#1b1512', 0) +
      fill(star(76, 50, 7, 3.4, 5), Y, 1.5) +
      dude(90, 30, { k: 1.05, deg: -10, arms: 'out', legs: 'kick' }),
    'dont-you-stop': () =>
      boom(60, 42, 31, '#ff8a2a', 12) +
      boom(60, 42, 23, Y, 12) +
      at(
        46,
        42,
        0.74,
        0,
        fill('M-13 -24L11 -24L12 -3Q15 3 26 5Q35 8 34 17L-14 17L-12 -4z', BOOT[0], 2.4) +
          fill(box(-16, 15, 52, 8, 3), '#33383f', 2) +
          fill(box(-15, -29, 28, 8, 3), '#fff', 2),
      ) +
      at(
        66,
        47,
        0.74,
        0,
        fill('M-13 -24L11 -24L12 -3Q15 3 26 5Q35 8 34 17L-14 17L-12 -4z', BOOT[0], 2.4) +
          fill(box(-16, 15, 52, 8, 3), '#33383f', 2) +
          fill(box(-15, -29, 28, 8, 3), '#fff', 2),
      ) +
      tick(60, 17, 10.5) +
      stroke('M42 9q-4 6 0 12M78 9q4 6 0 12', 2.2),
    'rifle-gossip': () =>
      pot(18, 58, 0.95) +
      pot(60, 58, 0.95) +
      pot(102, 58, 0.95) +
      fill(disc(18, 66, 5), '#e0a578', 1.6) +
      fill(disc(60, 66, 5), '#e0a578', 1.6) +
      fill(disc(102, 66, 5), '#e0a578', 1.6) +
      fill(star(18, 46, 9, 5, 8), Y, 1.6) +
      bubble(36, 20, 17, 11, -1, stroke('M27 16h18M27 22h12', 2.2)) +
      bubble(80, 18, 20, 12, 1, fill('M76 10L83 10L81.500 20L77.500 20z', '#e0301e', 0) + fill(disc(79.5, 24.5, 2.4), '#e0301e', 0)),
    'rifle-long-goodbye': () =>
      dash('M30 50Q44 12 78 22', Y, 3) +
      at(20, 58, 0.86, -90, dude(0, 0, { arms: 'down' })) +
      fill('M62 25Q50 8 38 18T14 10Q20 22 12 34Q26 42 38 34T64 31z', '#ffffff', 2) +
      stroke('M56 25Q44 20 32 26M54 30Q42 30 30 32', 1.6, '#b9c3cf') +
      slug(74, 24, 1.25, 8) +
      fill(disc(80, 21, 1.7), '#1b1512', 0) +
      fill('M86 34Q91 42 86 45Q81 42 86 34z', '#8fd0e6', 1.4) +
      dude(106, 44, { k: 0.86, arms: 'up', legs: 'run' }),
    'rifle-paper-plane': () =>
      dash('M26 42L108 22', PALE2, 2.4) +
      `<path d="M108 20Q118 4 100 8" fill="none" stroke="${Y}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/>` +
      dash('M40 22Q28 26 24 36', Y, 3) +
      dude(88, 46, { arms: 'out', legs: 'kick', deg: 8, look: -1 }) +
      boom(80, 32, 8) +
      paper(56, 22, 1.05, 168) +
      dude(14, 48, { k: 0.9, c: KHAKI }),
    'rifle-pigeon': () =>
      dude(76, 52, { k: 1.2, arms: 'out', legs: 'stand' }) +
      bird(76, 36, 1.12, 1) +
      stroke('M20 18l7 3M14 32h9M24 48l6 -3', 2.4, PALE2) +
      fill('M36 14q8 -4 10 4q-7 3 -10 -4z', DOVE[2], 1.4) +
      fill('M110 46q7 -3 7 4q-6 3 -7 -4z', DOVE[2], 1.4) +
      fill('M32 52q8 -4 10 4q-7 3 -10 -4z', DOVE[2], 1.4),
    'rifle-lost-marbles': () =>
      stroke('M22 30q8 -3 14 0M18 40q8 -3 14 0M24 50q6 -2 10 0', 2.4) +
      dude(66, 32, { k: 1.25, deg: -34, arms: 'up', legs: 'kick' }) +
      marble(62, 60, 7, 0) +
      marble(84, 62, 7, 1) +
      marble(38, 63, 6, 3) +
      marble(102, 58, 6, 2) +
      fill(star(100, 26, 7, 3.4, 5), Y, 1.5),
    'rifle-ladder': () =>
      dude(60, 44, { k: 1.12, c: KHAKI, arms: 'up' }) +
      steps(6, 14, 114, 22, 12, 9) +
      stroke('M10 40Q22 58 40 62', 3, Y) +
      boom(108, 26, 9) +
      boom(12, 20, 9) +
      dude(100, 56, { k: 0.8, deg: 74, arms: 'out' }) +
      dude(20, 56, { k: 0.8, deg: -74, arms: 'out' }) +
      stars(100, 44, 2) +
      stars(20, 44, 2),
    'revolving-door': () =>
      `<path d="M60 8A28 28 0 1 1 34 26" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M60 8A28 28 0 1 1 34 26" fill="none" stroke="${Y}" stroke-width="4.600" stroke-linecap="round"/>` +
      fill('M26 32L31 16L44 26z', Y, 2) +
      hole(60, 38, 14, 12) +
      boom(100, 18, 11) +
      foe(100, 18) +
      boom(104, 54, 11) +
      foe(104, 54) +
      boom(18, 54, 11) +
      foe(18, 54),
    'parking-ticket': () =>
      slug(16, 16, 0.9, 10) +
      slug(14, 36, 0.9) +
      slug(16, 56, 0.9, -10) +
      dash('M32 18L52 28', Y, 3) +
      dash('M32 36H50', Y, 3) +
      dash('M32 54L52 44', Y, 3) +
      pot(82, 42, 2) +
      fill(box(62, 52, 40, 16, 5), '#e0a578', 2) +
      at(
        82,
        27,
        1,
        -9,
        fill(box(-12, -15, 24, 32, 2), '#ffffff', 2.2) + fill(box(-12, -15, 24, 9, 2), Y, 1.8) + stroke('M-7 0h14M-7 5h14M-7 10h8', 2),
      ),
    'chicken-dance': () =>
      boom(56, 62, 9) +
      dude(62, 32, { k: 1.25, deg: 10, arms: 'up', legs: 'hop', boots: '#ff4a34' }) +
      bird(28, 58, 0.9, 0, 18) +
      prints([
        [86, 64, 0, 0.8],
        [104, 58, 0, 0.8],
      ]) +
      fill(disc(106, 26, 3.8), INK, 0) +
      stroke('M102.500 26V11l-8 4', 2.6) +
      fill(disc(30, 22, 3.8), INK, 0) +
      stroke('M26.500 22V7l-8 4', 2.6),
    whoopsie: () =>
      `<path d="M92 30A34 21 0 1 1 78 18" fill="none" stroke="${INK}" stroke-width="7.4" stroke-linecap="round"/><path d="M92 30A34 21 0 1 1 78 18" fill="none" stroke="${Y}" stroke-width="4.200" stroke-linecap="round"/>` +
      fill('M70 9L84 14L74 26z', Y, 2) +
      dude(106, 48, { k: 0.8, deg: 60, arms: 'out', legs: 'kick' }) +
      dude(12, 20, { k: 0.74, deg: -56, arms: 'out', legs: 'kick' }) +
      dude(54, 34, { k: 1.05, deg: -16, c: KHAKI, legs: 'kick', blade: 1 }) +
      marble(50, 62, 7, 0),
    // ---- the bayonet cards of set-his.js
    'bayonet-charge': () =>
      stroke('M4 22h14M2 34h12M4 46h14', 3, Y) +
      dude(38, 38, { k: 1.25, c: KHAKI, legs: 'run', blade: 2 }) +
      dude(106, 40, { k: 0.95, arms: 'up', legs: 'run' }),
    'charge-together': () =>
      stroke('M2 22h10M2 40h9M2 58h10', 3, Y) +
      dude(66, 24, { k: 0.86, c: KHAKI, legs: 'run', blade: 1 }) +
      dude(28, 30, { k: 0.86, c: KHAKI, legs: 'run', blade: 1 }) +
      dude(46, 46, { k: 1.05, c: KHAKI, legs: 'run', blade: 2 }) +
      at(104, 58, 0.62, -12, fill('M-20 -3L6 -3Q16 -6 22 -14L22 14Q16 6 6 3L-20 3z', C.brass[0], 2.4)),
    skewer: () =>
      knife(36, 36, 1.05, 0) +
      at(54, 36, 1, 90, fill('M-13 3Q-14 -13 0 -14Q14 -13 13 3z', BLUE[0], 2) + fill(box(-17, 1, 34, 5.5, 2.4), BLUE[1], 1.8)) +
      fill(disc(70, 37, 10), BOOT[0], 2) +
      fill(star(70, 28, 6, 2.6, 5), LEAF[0], 1.4) +
      at(88, 36, 1, 90, fill('M-13 3Q-14 -13 0 -14Q14 -13 13 3z', BLUE[0], 2) + fill(box(-17, 1, 34, 5.5, 2.4), BLUE[1], 1.8)) +
      stroke('M108 20l6 -4M112 34h6M108 50l6 4', 2.4, Y),
    'powder-blade': () =>
      boom(94, 36, 24, '#ff8a2a', 12) +
      boom(94, 36, 15, Y, 12) +
      knife(32, 26, 0.92, 0) +
      rnd(3, (i) => fill(box(38 + (i % 2) * 3, 38 + i * 9, 40, 9, 3), BOOT[0], 1.9)) +
      fill(box(50, 33, 5, 36, 2), '#fff', 1.6) +
      fill(box(62, 33, 5, 36, 2), '#fff', 1.6) +
      stroke('M80 52Q90 58 88 46', 2.4),
    'one-more': () =>
      knife(38, 26, 1.02, 0) +
      [0, 1, 2, 3].map((i) => line(`M${32 + i * 12} 46L${29 + i * 12} 66`, 4)).join('') +
      line('M20 63L78 49', 4) +
      chev(90, 56, 2, INK),
  });
  A.STILL.add('dont-you-stop');
  void [PALE, ln, wall, zig, cone, clock];
  // ================================================================ on the firing range
  // Metres go through see(), line widths are in points of the 1920 frame, like in draw.js
  const VIEW = root.VIEW;
  if (!VIEW) return;
  const RED = '#e0301e',
    GOLD = '#ffcf3a',
    PEN = '#1b1512',
    BLACKINK = '#15101a';
  const ease = (k) => 1 - (1 - k) * (1 - k),
    clamp = (k) => Math.max(0, Math.min(1, k)),
    pop = (k) => (k < 0.7 ? (k / 0.7) * 1.18 : 1.18 - ((k - 0.7) / 0.3) * 0.18);
  // a flat round shape on the street
  function oval(V, x, y, r, fill, ink, w = 3, wob = 0, turn = 0, z = 0) {
    const p = [],
      n = wob ? 40 : 28;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * PI,
        q = r * (1 + wob * (Math.sin(a * 5 + turn) * 0.6 + Math.sin(a * 3 - turn * 2) * 0.4));
      p.push(V.see(x + Math.cos(a) * q, y + Math.sin(a) * q, z));
    }
    V.poly(p, fill, ink, w);
    return p;
  }
  // points around x, y, turned by a: [forward, to the left]
  const local = (V, x, y, a, z, k, list) => {
    const c = Math.cos(a),
      s = Math.sin(a);
    return list.map(([f, q, up = 0]) => V.see(x + (c * f - s * q) * k, y + (s * f + c * q) * k, z + up));
  };
  // a balloon with words
  function balloon(V, x, y, z, text, size = 24, k = 1, right = 1) {
    const c = V.see(x, y, z),
      q = V.x,
      h = size * 0.86 * V.k * k,
      w = (size * 0.3 * text.length + 12) * V.k * k,
      px = c[0] + right * w * 0.7,
      py = c[1] - h * 1.1;
    q.beginPath();
    q.ellipse(px, py, w, h, 0, 0, 7);
    q.moveTo(px - right * w * 0.75, py + h * 0.35);
    q.lineTo(c[0] - right * 2 * V.k, c[1] + h * 0.7);
    q.lineTo(px - right * w * 0.25, py + h * 0.8);
    q.closePath();
    q.lineWidth = 6 * V.k * k;
    q.strokeStyle = PEN;
    q.stroke();
    q.fillStyle = '#fff';
    q.fill();
    V.text(text, px, py + size * 0.05 * V.k, size * k, PEN, null, 'center', 'Bangers, Impact, sans-serif', 400);
  }
  // a fat round, nose forward. It is as long as an arm, so that everybody sees it hang
  function bigRound(V, x, y, a, z, k, color = GOLD) {
    V.poly(
      local(V, x, y, a, z, k, [
        [-0.3, -0.105],
        [0.08, -0.105],
        [0.22, -0.075],
        [0.34, 0],
        [0.22, 0.075],
        [0.08, 0.105],
        [-0.3, 0.105],
      ]),
      color,
      PEN,
      5.4,
    );
    V.poly(
      local(V, x, y, a, z, k, [
        [-0.32, -0.12],
        [-0.2, -0.12],
        [-0.2, 0.12],
        [-0.32, 0.12],
      ]),
      '#b9782a',
      PEN,
      3,
    );
    V.line(
      ...local(V, x, y, a, z, k, [
        [-0.12, 0.045],
        [0.12, 0.045],
      ]),
      '#fff6cf',
      4 * V.k * k,
    );
  }
  // the print of a boot: a sole and a heel
  function sole(V, x, y, a, left, k, fill, ink = 2.6, wet) {
    const m = left ? 1 : -1;
    V.poly(
      local(V, x, y, a, 0, k, [
        [0.02, -0.075],
        [0.13, -0.1 - 0.01 * m],
        [0.23, -0.05 - 0.02 * m],
        [0.25, 0.02 * m],
        [0.23, 0.05 - 0.02 * m],
        [0.13, 0.1 - 0.01 * m],
        [0.02, 0.075],
      ]),
      fill,
      PEN,
      ink,
    );
    V.poly(
      local(V, x, y, a, 0, k, [
        [-0.17, -0.06],
        [-0.05, -0.07],
        [-0.05, 0.07],
        [-0.17, 0.06],
        [-0.2, 0],
      ]),
      fill,
      PEN,
      ink,
    );
    if (wet)
      V.line(
        ...local(V, x, y, a, 0, k, [
          [0.08, 0.035],
          [0.17, 0.03],
        ]),
        '#ffd2c8',
        3.4 * V.k,
      );
  }
  // somebody who goes down into the street or comes up out of it: k = 0 stands, 1 = gone
  function sink(V, W, f, x, y, r, k, mine) {
    const q = V.x,
      c = V.see(x, y, 0),
      rx = r * c[2],
      ry = Math.abs(V.see(x, y - r, 0)[1] - c[1]);
    q.save();
    q.beginPath();
    q.moveTo(c[0] - 400 * V.k, c[1] - 900 * V.k);
    q.lineTo(c[0] - 400 * V.k, c[1]);
    q.lineTo(c[0] - rx, c[1]);
    q.ellipse(c[0], c[1], rx, ry, 0, PI, 0, true);
    q.lineTo(c[0] + 400 * V.k, c[1]);
    q.lineTo(c[0] + 400 * V.k, c[1] - 900 * V.k);
    q.closePath();
    q.clip();
    const o = { ...f, x, y, z: -2 * k, see: undefined, held: 0, dead: 0, hit: undefined, dance: mine ? 0 : W.t + 1, mark: 0, shield: 0 };
    if (mine) V.soldier(o, W, V.o.side, true);
    else V.soldier(o, W, W.foeSide || 'allies');
    q.restore();
  }
  const MARBLE = ['#38b6ff', '#ff5a8a', '#7bd35c', '#ffa22e'];
  // the pigeon from above: open = how far the wings are out
  function pigeon(V, x, y, a, z, open, k = 1) {
    const L = (list) => local(V, x, y, a, z, k, list);
    if (open > 0.05)
      for (const m of [1, -1]) {
        V.poly(
          L([
            [0.14, 0.08 * m],
            [0.2, 0.3 * m * open],
            [0.06, 0.62 * m * open, 0.1],
            [-0.12, 0.6 * m * open, 0.1],
            [-0.14, 0.3 * m * open],
            [-0.12, 0.08 * m],
          ]),
          '#aeb8c4',
          PEN,
          4.6,
        );
        V.line(
          ...L([
            [0.0, 0.2 * m * open],
            [-0.06, 0.52 * m * open, 0.08],
          ]),
          '#5d6875',
          5 * V.k,
        );
      }
    V.poly(
      L([
        [-0.2, -0.05],
        [-0.42, -0.1],
        [-0.42, 0.1],
        [-0.2, 0.05],
      ]),
      '#5d6875',
      PEN,
      4,
    );
    V.poly(
      L([
        [0.2, 0],
        [0.12, 0.13],
        [-0.08, 0.16],
        [-0.26, 0.05],
        [-0.26, -0.05],
        [-0.08, -0.16],
        [0.12, -0.13],
      ]),
      '#8c98a6',
      PEN,
      4.6,
    );
    const h = L([[0.24, 0, 0.12]])[0];
    V.line(L([[0.16, 0, 0.05]])[0], h, PEN, 0.2 * h[2] * k);
    V.line(L([[0.16, 0, 0.05]])[0], h, '#3f9c7a', 0.14 * h[2] * k);
    V.poly(
      L([
        [0.3, -0.03, 0.12],
        [0.42, 0, 0.1],
        [0.3, 0.03, 0.12],
      ]),
      '#ffa22e',
      PEN,
      2.6,
    );
    const e = L([[0.25, 0, 0.14]])[0];
    V.x.beginPath();
    V.x.arc(e[0], e[1], 0.095 * e[2] * k, 0, 7);
    V.x.lineWidth = 4 * V.k;
    V.x.strokeStyle = PEN;
    V.x.stroke();
    V.x.fillStyle = '#6f7d8c';
    V.x.fill();
    for (const m of [1, -1]) {
      const p = L([[0.28, 0.05 * m, 0.17]])[0];
      V.x.beginPath();
      V.x.arc(p[0], p[1], 3.2 * V.k * k, 0, 7);
      V.x.fillStyle = '#ff7a2e';
      V.x.fill();
    }
  }
  const clockAt = (V, x, y, z, k, hand) => {
    const c = V.see(x, y, z),
      q = V.x,
      r = 15 * V.k * k;
    for (const m of [-1, 1]) {
      q.beginPath();
      q.arc(c[0] + m * r * 0.75, c[1] - r * 0.95, r * 0.45, 0, 7);
      q.lineWidth = 5 * V.k;
      q.strokeStyle = PEN;
      q.stroke();
      q.fillStyle = RED;
      q.fill();
    }
    q.beginPath();
    q.arc(c[0], c[1], r, 0, 7);
    q.lineWidth = 9 * V.k;
    q.strokeStyle = PEN;
    q.stroke();
    q.lineWidth = 4.5 * V.k;
    q.strokeStyle = RED;
    q.stroke();
    q.fillStyle = '#fff';
    q.fill();
    V.line(c, [c[0], c[1] - r * 0.6], PEN, 3 * V.k);
    V.line(c, [c[0] + Math.sin(hand) * r * 0.7, c[1] - Math.cos(hand) * r * 0.7], RED, 3 * V.k);
  };

  VIEW.MORE.push({
    low(W, o, T) {
      const t = W.t,
        age = t - o.t;
      switch (o.kind) {
        case 'riHole': {
          if (o.wall) break;
          const k = pop(clamp(age / 0.18)) * clamp((o.until - t) / 0.6),
            r = o.r * k,
            used = o.used !== undefined && t - o.used < 0.25 ? 1 - (t - o.used) / 0.25 : 0,
            open = W.things.filter((h) => h.kind === 'riHole' && !h.gone).length > 1;
          if (r < 0.03) break;
          // splashes around it
          for (let i = 0; i < 6; i++) {
            const a = o.turn + i * 1.13,
              d = o.r * (1.25 + ((i * 7) % 5) * 0.1) * k;
            oval(this, o.x + Math.cos(a) * d, o.y + Math.sin(a) * d, 0.05 + ((i * 3) % 4) * 0.018, BLACKINK);
          }
          oval(this, o.x, o.y, r * 1.12, BLACKINK, PEN, 3, 0.07, o.turn);
          if (open) {
            // both ends are open: a bright rim, and the dark turns
            oval(this, o.x, o.y, r * 0.96, '#6d4bd8', null, 0);
            oval(this, o.x, o.y, r * 0.86, '#0b0710', null, 0);
            for (let j = 0; j < 3; j++) {
              const p = [];
              for (let i = 0; i <= 9; i++) {
                const a = o.turn - t * 2.4 + j * 2.09 + i * 0.22,
                  d = r * (0.8 - i * 0.075);
                p.push([o.x + Math.cos(a) * d, o.y + Math.sin(a) * d]);
              }
              this.path(p, 0, '#8f76e8', 3.6);
            }
          } else {
            const p = [];
            for (let i = 0; i <= 8; i++) {
              const a = 2.1 + i * 0.13;
              p.push([o.x + Math.cos(a) * r * 0.74, o.y + Math.sin(a) * r * 0.74]);
            }
            this.path(p, 0, '#cfc6ea', 5);
          }
          if (used) this.fade(used, () => this.ring(o.x, o.y, o.r * (1.2 + (1 - used) * 0.9), '#fff', 7));
          break;
        }
        case 'riUnder': {
          if (o.hurt && !o.me) {
            // everybody sees where he is going to land
            const k = clamp((age - o.life + 0.9) / 0.9);
            if (k > 0) {
              const a = o.out.wall ? o.out.a + PI : o.f.id * 2.4,
                x = o.out.x + Math.cos(a) * 0.75,
                y = o.out.y + Math.sin(a) * 0.6;
              this.fade(0.25 + k * 0.35, () => oval(this, x, y, 0.15 + 0.35 * k, PEN));
              this.lie(x, y, 0.75 - 0.2 * k, RED, 4, [9, 8]);
            }
          }
          break;
        }
        case 'riParked':
        case 'riSent':
          if (o.x !== undefined) this.fade(0.35, () => oval(this, o.x, o.y, 0.16, PEN));
          break;
        case 'riSteps': {
          const g = o.g,
            keep = g.stepsWet ? g.stepsWet[0] : 2.4;
          for (const p of o.list) {
            const a = t - p.t,
              k = a < 0.12 ? 1.7 - (a / 0.12) * 0.4 : 1.45;
            this.fade(p.used ? 1 - (t - p.used) * 4 : clamp((keep - a) * 1.6), () =>
              sole(this, p.x, p.y, p.a, p.left, p.used ? 1.9 : k, a < 0.12 || p.used ? '#ff7a5c' : RED, 3, g.stepsWet),
            );
          }
          if (g.stepsBang && !o.banged && o.still > 0.15 && o.f.hp > 0 && t < o.until) {
            const k = clamp(o.still / g.stepsBang[0]);
            this.fade(0.18 + 0.2 * k, () => oval(this, o.f.x, o.f.y, g.stepsBang[2] * k, RED));
            this.lie(o.f.x, o.f.y, g.stepsBang[2], RED, 5, [12, 9]);
          }
          break;
        }
        case 'riMarble': {
          const col = MARBLE[o.tone % 4],
            z = 0.12;
          this.fade(0.35, () => oval(this, o.x + 0.07, o.y - 0.03, 0.13, PEN));
          const c = this.dot(o.x, o.y, z, 0.135, col, 3, 7);
          const q = this.x,
            a = t * (1 + o.left * 3) + o.tone;
          q.beginPath();
          q.arc(c[0], c[1], c[2] * 0.62, a, a + 2.1);
          q.lineWidth = c[2] * 0.42;
          q.strokeStyle = '#fff6cf';
          q.stroke();
          q.beginPath();
          q.arc(c[0] - c[2] * 0.35, c[1] - c[2] * 0.4, c[2] * 0.22, 0, 7);
          q.fillStyle = '#fff';
          q.fill();
          break;
        }
        case 'riBye':
        case 'riPlane':
          this.fade(0.3, () => oval(this, o.x, o.y, 0.16, PEN));
          break;
        case 'riTop':
          this.fade(0.55, () => this.lie(W.me.x, W.me.y, W.g.whoops[2] + 0.15, '#fff', 5, [16, 12]));
          break;
      }
      void T;
    },
    stand(W, o, T, all) {
      const t = W.t,
        age = t - o.t,
        me = W.me;
      switch (o.kind) {
        case 'riHole': {
          if (!o.wall) break;
          // a hole in the wall: painted on, never through it
          all.push([
            o.y - 0.3,
            () => {
              const k = pop(clamp(age / 0.18)) * clamp((o.until - t) / 0.6),
                side = Math.abs(Math.cos(o.a)) > 0.75,
                z = side ? 1.25 : 0.72,
                c = this.see(o.x, o.y, z),
                q = this.x,
                rx = o.r * c[2] * k * (side ? 0.5 : 0.95),
                ry = o.r * c[2] * k * (side ? 0.62 : 0.86),
                open = W.things.filter((h) => h.kind === 'riHole' && !h.gone).length > 1;
              for (const [m, col] of open
                ? [
                    [1.14, BLACKINK],
                    [0.98, '#6d4bd8'],
                    [0.84, '#0b0710'],
                  ]
                : [[1.14, BLACKINK]]) {
                q.beginPath();
                q.ellipse(c[0], c[1], rx * m, ry * m, 0, 0, 7);
                q.fillStyle = col;
                q.fill();
              }
              for (const m of [-0.5, 0.1, 0.62])
                this.line([c[0] + rx * m, c[1] + ry * 0.7], [c[0] + rx * m, c[1] + ry * (1.35 + 0.3 * Math.abs(m))], BLACKINK, 6 * this.k);
              if (open)
                for (let j = 0; j < 3; j++) {
                  q.beginPath();
                  q.ellipse(c[0], c[1], rx * (0.62 - j * 0.16), ry * (0.62 - j * 0.16), 0, -t * 2.4 + j * 2, -t * 2.4 + j * 2 + 1.7);
                  q.lineWidth = 3.4 * this.k;
                  q.strokeStyle = '#8f76e8';
                  q.stroke();
                }
            },
          ]);
          break;
        }
        case 'riUnder': {
          const f = o.me ? me : o.f,
            r = 0.62;
          if (age < 0.36) all.push([o.y, () => sink(this, W, f, o.x, o.y, r, ease(age / 0.36), o.me)]);
          else if (o.hurt) {
            // he comes down from above
            const k = (age - o.life + 0.4) / 0.4;
            if (k > 0) {
              const a = o.out.wall ? o.out.a + PI : o.f.id * 2.4,
                x = o.out.x + Math.cos(a) * 0.75,
                y = o.out.y + Math.sin(a) * 0.6;
              all.push([
                y,
                () =>
                  this.soldier(
                    { ...f, x, y, z: 7 * (1 - k * k), see: undefined, dance: t + 1, held: 0, hit: undefined, mark: 0, dead: 0 },
                    W,
                    W.foeSide || 'allies',
                  ),
              ]);
            }
          } else if (age > o.life - 0.2 && !o.out.wall)
            all.push([o.out.y, () => sink(this, W, f, o.out.x, o.out.y, r, 1 - ease(clamp((age - o.life + 0.2) / 0.2)), o.me)]);
          break;
        }
        case 'riParked': {
          all.push([
            o.y,
            () => {
              const g = W.g,
                k = pop(clamp(age / 0.2)),
                full = W.things.filter((z) => z.kind === 'riParked').length >= g.park[0],
                sh = full ? 0.02 : 0.009,
                x = o.x + Math.sin(t * 71 + o.no) * sh,
                y = o.y + Math.cos(t * 63 + o.no * 2) * sh,
                z = 1.24 + Math.sin(t * 3 + o.no) * 0.04,
                a = g.parkWatch ? o.a + Math.sin(t * 1.7 + o.no * 2) * 0.7 : W.point ? Math.atan2(W.point[1] - o.y, W.point[0] - o.x) : o.a;
              // it hums
              const c = this.see(x, y, z);
              this.x.beginPath();
              this.x.arc(c[0], c[1], (0.52 + 0.05 * Math.sin(t * 20)) * c[2], 0, 7);
              this.x.fillStyle = full ? 'rgba(255,207,58,.4)' : 'rgba(255,243,184,.32)';
              this.x.fill();
              for (const m of [-1, 1])
                for (const j of [0, 1]) {
                  const w = ((t * 1.6 + j * 0.5) % 1) * 0.3,
                    b = -a + (m * PI) / 2;
                  this.fade(0.9 - w * 2.6, () => {
                    this.x.beginPath();
                    this.x.arc(c[0], c[1], (0.46 + w) * c[2], b - 0.5, b + 0.5);
                    this.x.lineWidth = 4 * this.k;
                    this.x.strokeStyle = '#fff';
                    this.x.stroke();
                  });
                }
              if (g.parkJam) {
                // headlights, and brake lights at the back
                this.poly(
                  local(this, x, y, a, z, 1, [
                    [0.3, 0.05],
                    [0.95, 0.3],
                    [0.95, -0.3],
                    [0.3, -0.05],
                  ]),
                  'rgba(255,236,150,.5)',
                );
                for (const m of [1, -1]) {
                  const p = local(this, x, y, a, z, 1, [[-0.36, 0.09 * m]])[0];
                  this.x.beginPath();
                  this.x.arc(p[0], p[1], 9 * this.k, 0, 7);
                  this.x.fillStyle = this.blink(t + o.no * 0.13, 2.4) ? '#ff5a3c' : '#a3271a';
                  this.x.fill();
                }
              }
              bigRound(this, x, y, a, z, k * 1.4);
              if (g.parkWatch) {
                // it has eyes
                for (const m of [1, -1]) {
                  const p = local(this, x, y, a, z + 0.08, k, [[0.12, 0.085 * m]])[0],
                    r = 8.5 * this.k * k;
                  this.x.beginPath();
                  this.x.arc(p[0], p[1], r, 0, 7);
                  this.x.fillStyle = '#fff';
                  this.x.fill();
                  this.x.lineWidth = 3 * this.k;
                  this.x.strokeStyle = PEN;
                  this.x.stroke();
                  this.x.beginPath();
                  this.x.arc(p[0] + Math.cos(a) * r * 0.45, p[1] - Math.sin(a) * r * 0.45, r * 0.46, 0, 7);
                  this.x.fillStyle = PEN;
                  this.x.fill();
                }
                const l = this.see(x, y, z + 0.62),
                  r = 9 * this.k;
                this.line([l[0], l[1] - r], [l[0], l[1] + r * 1.4], PEN, r * 3.1);
                for (const [d, col, on] of [
                  [-1, '#ff4a34', 1],
                  [1.3, '#2f5f3a', 0],
                ]) {
                  this.x.beginPath();
                  this.x.arc(l[0], l[1] + d * r, r * (on ? 1 : 0.8), 0, 7);
                  this.x.fillStyle = col;
                  this.x.fill();
                }
              }
              if (g.parkSteer) {
                const p = this.see(x, y, z + 0.5 + Math.sin(t * 5 + o.no) * 0.05),
                  r = 8 * this.k;
                for (const [w, col] of [
                  [6, PEN],
                  [2.4, '#fff'],
                ]) {
                  this.line([p[0] + r, p[1]], [p[0] + r, p[1] - r * 3], col, w * this.k);
                  this.line([p[0] + r, p[1] - r * 3], [p[0] + r * 2.2, p[1] - r * 2.2], col, w * this.k);
                  this.x.beginPath();
                  this.x.ellipse(p[0], p[1], r * 1.1 + (w > 3 ? 2 * this.k : 0), r * 0.8 + (w > 3 ? 2 * this.k : 0), -0.4, 0, 7);
                  this.x.fillStyle = col;
                  this.x.fill();
                }
              }
            },
          ]);
          break;
        }
        case 'riSteps':
          if (o.g.stepsWet && o.list.length && t - o.t > 0.3) {
            // the sign nobody reads
            if (o.sign === undefined) {
              // one sign is enough for a street, and it stands beside the wall, not in it
              const at = [0.55, -0.55].map((d) => ({ x: o.list[0].x + d, y: o.list[0].y + 0.1 })),
                free = (q) => !W.walls.some((w) => q.x > w.x0 - 0.25 && q.x < w.x1 + 0.25 && q.y > w.y0 - 0.1 && q.y < w.y1 + 0.1);
              o.sign = W.things.some((z) => z !== o && z.sign && Math.hypot(z.sign.x - at[0].x, z.sign.y - at[0].y) < 5)
                ? null
                : at.find(free) || null;
            }
            const p = o.sign;
            if (!p) break;
            all.push([
              p.y,
              () => {
                const L = (l) => l.map(([x, z]) => this.see(p.x + x, p.y, z));
                this.poly(
                  L([
                    [-0.24, 0],
                    [-0.13, 0.78],
                    [0.13, 0.78],
                    [0.24, 0],
                  ]),
                  GOLD,
                  PEN,
                  4.6,
                );
                this.poly(
                  L([
                    [-0.11, 0.42],
                    [0, 0.68],
                    [0.11, 0.42],
                  ]),
                  null,
                  PEN,
                  3.4,
                );
                this.line(
                  ...L([
                    [-0.12, 0.26],
                    [0.12, 0.26],
                  ]),
                  PEN,
                  3.4 * this.k,
                );
                this.line(
                  ...L([
                    [-0.14, 0.13],
                    [0.14, 0.13],
                  ]),
                  PEN,
                  3.4 * this.k,
                );
              },
            ]);
          }
          break;
        case 'riBird': {
          const a = o.mode === 'sit' ? me.aim + PI / 2 : o.mode === 'on' ? t * 5 : o.a;
          if (o.mode === 'sit')
            all.push([o.y - 0.4, () => pigeon(this, o.x, o.y, a + Math.sin(t * 2.2) * 0.12, 1.36 + (Math.sin(t * 6) > 0.6 ? 0.04 : 0), 0, 1.12)]);
          else if (o.mode !== 'on') all.push([-99, () => pigeon(this, o.x, o.y, a, 1.9, 0.55 + 0.45 * Math.sin(t * 26), 1.12)]);
          break;
        }
        case 'riFlat': {
          const f = o.f,
            k = Math.min(clamp((t - o.t) / 0.16), clamp((o.until - t) / 0.2));
          all.push([
            f.y + 0.1,
            () => {
              this.soldier({ ...f, dead: t - 0.34 * k, fall: o.a, see: undefined, dance: 0, held: 0 }, W, W.foeSide || 'allies');
            },
          ]);
          break;
        }
        case 'riSkate': {
          const f = o.f;
          all.push([
            f.y,
            () => {
              const wob = Math.sin(t * 13) * 0.5;
              for (const m of [-0.2, 0, 0.2])
                this.streak(
                  [f.x - Math.cos(o.a) * 1.3 - Math.sin(o.a) * m, f.y - Math.sin(o.a) * 1.3 + Math.cos(o.a) * m],
                  [f.x - Math.cos(o.a) * 0.5 - Math.sin(o.a) * m, f.y - Math.sin(o.a) * 0.5 + Math.cos(o.a) * m],
                  0.08,
                  '#fff',
                  2.4,
                );
              this.dot(f.x, f.y, 0.1, 0.13, MARBLE[o.tone % 4], 3, 7);
              // he leans back and waves both arms
              this.soldier(
                {
                  ...f,
                  x: f.x + Math.cos(o.a) * 0.1,
                  z: 0.1,
                  dir: o.a + wob,
                  v: 0,
                  dance: t + 1,
                  see: undefined,
                  held: 0,
                  dead: t - 0.34 * (0.24 + 0.08 * Math.sin(t * 17)),
                  fall: o.a + PI,
                },
                W,
                W.foeSide || 'allies',
              );
            },
          ]);
          break;
        }
      }
      void T;
    },
    high(W, o, T) {
      const t = W.t,
        age = t - o.t;
      switch (o.kind) {
        case 'riSent': {
          if (t < o.at) {
            bigRound(this, o.x, o.y, o.a, 1.24, 1.4 + 0.15 * Math.sin(t * 40));
            break;
          }
          const p = o.trail || (o.trail = []),
            l = p[p.length - 1];
          if (!l || Math.hypot(l[0] - o.x, l[1] - o.y) > 0.25) p.push([o.x, o.y]);
          if (p.length > 26) p.shift();
          this.fade(0.85, () => this.path([...p, [o.x, o.y]], 1.24, T.shot, 9, 5));
          this.path([...p.slice(-8), [o.x, o.y]], 1.24, T.glow, 4);
          bigRound(this, o.x, o.y, o.a, 1.24, 1.4, T.shot === '#ffcf3a' ? GOLD : T.shot);
          break;
        }
        case 'riGossip': {
          if (!o.f) break;
          const k = clamp((t - o.at) / 0.38),
            x = o.x + (o.f.x - o.x) * k,
            y = o.y + (o.f.y - o.y) * k;
          // little dots, so that you see where it came from
          for (let i = 1; i < 7; i++) {
            const u = (k * i) / 7;
            this.dot(o.x + (o.f.x - o.x) * u, o.y + (o.f.y - o.y) * u, 1.9 + Math.sin(u * PI) * 0.8, 0.05, '#fff', 2);
          }
          balloon(this, x, y, 2 + Math.sin(k * PI) * 0.8, 'psst', 27, 1.1);
          break;
        }
        case 'riBye': {
          const p = o.trail || (o.trail = []),
            l = p[p.length - 1];
          if (!l || Math.hypot(l[0] - o.x, l[1] - o.y) > 0.45) p.push([o.x, o.y]);
          if (p.length > 22) p.shift();
          p.forEach((m, i) => i % 2 && this.fade(i / p.length, () => this.dot(m[0], m[1], 1.3, 0.045, '#fff', 2, 3)));
          bigRound(this, o.x, o.y, o.a, 1.3, 1.1);
          // the handkerchief
          const n = 7,
            w = (i, s) => {
              const u = i / (n - 1);
              return [-0.3 - u * 0.62, 0.13 * s + Math.sin(t * 16 - u * 6) * 0.13 * u + 0.12 * s * u, 0.12 + Math.sin(t * 13 - u * 5) * 0.1 * u];
            },
            up = Array.from({ length: n }, (_, i) => w(i, 1)),
            dn = Array.from({ length: n }, (_, i) => w(i, -1)).reverse();
          this.poly(local(this, o.x, o.y, o.a, 1.3, 1.15, [...up, ...dn]), '#fff', PEN, 4.4);
          break;
        }
        case 'riPlane': {
          const z = 1.5 + Math.sin(age * 5) * 0.15,
            L = (l) => local(this, o.x, o.y, o.a, z, 1.35, l);
          const p = o.trail || (o.trail = []);
          if (!p.length || Math.hypot(p[p.length - 1][0] - o.x, p[p.length - 1][1] - o.y) > 0.5) p.push([o.x, o.y]);
          if (p.length > 14) p.shift();
          p.forEach((m, i) => i % 2 && this.fade((0.9 * i) / p.length, () => this.dot(m[0], m[1], 1.45, 0.035, '#fff', 1.6, 2.6)));
          this.poly(
            L([
              [0.42, 0],
              [-0.3, 0.3, 0.06],
              [-0.2, 0.04],
            ]),
            '#fff',
            PEN,
            4.6,
          );
          this.poly(
            L([
              [0.42, 0],
              [-0.3, -0.3, 0.06],
              [-0.2, -0.04],
            ]),
            '#dfe6ee',
            PEN,
            4.6,
          );
          this.poly(
            L([
              [0.42, 0],
              [-0.26, 0.045, 0.02],
              [-0.32, 0, -0.1],
              [-0.26, -0.045, 0.02],
            ]),
            '#fff',
            PEN,
            3.6,
          );
          break;
        }
        case 'riBird':
          if (o.mode === 'on') {
            const f = o.f;
            pigeon(this, f.x, f.y - 0.05, -PI / 2 + Math.sin(t * 9) * 0.5, 1.95 + Math.sin(t * 20) * 0.05, 0.6 + 0.4 * Math.sin(t * 34), 1.25);
            for (let i = 0; i < 3; i++) {
              const u = (t * 1.3 + i * 0.33) % 1,
                a = i * 2.1 + Math.floor(t * 1.3 + i * 0.33);
              this.fade(1 - u, () =>
                this.streak(
                  [f.x + Math.cos(a) * u * 0.9, f.y + Math.sin(a) * u * 0.6],
                  [f.x + Math.cos(a) * u * 0.9 + 0.12, f.y + Math.sin(a) * u * 0.6 + 0.05],
                  1.9 - u * 1.2,
                  '#cfd8e2',
                  4,
                ),
              );
            }
          }
          break;
        case 'riFlat': {
          const f = o.f;
          if (f.hp <= 0) break;
          const h = [f.x + Math.cos(o.a) * 1.3, f.y + Math.sin(o.a) * 1.3];
          for (let i = 0; i < 3; i++) {
            const a = t * 6 + i * 2.09,
              c = this.see(h[0] + Math.cos(a) * 0.34, h[1] + Math.sin(a) * 0.34, 0.55);
            this.star(c[0], c[1], 12 * this.k, 5, GOLD, PEN, a, 0.45, 2);
          }
          break;
        }
        case 'riTop': {
          // the blade draws a white circle
          const me = W.me,
            r = W.g.whoops[2] + 0.12,
            p = Array.from({ length: 22 }, (_, i) => [me.x + Math.cos(me.aim - i * 0.14) * r, me.y + Math.sin(me.aim - i * 0.14) * r]);
          this.fade(0.9, () => this.path(p.slice(0, 15), 1.2, '#fff', 13, 5));
          this.fade(0.5, () => this.path(p.slice(14), 1.2, '#fff', 8));
          break;
        }
      }
    },
    foe(W, f) {
      const t = W.t,
        s = f.steps;
      if (f.dead) return;
      if (s && s.until > t && W.things.includes(s)) {
        // his boots are red now
        if (f.see === undefined)
          for (const q of this.body(f, W, f))
            if (q[0] === 'boot') this.streak(q[1], q[2], q[1][2], '#ff4a34', (0.15 * this.see(...q[1])[2]) / this.k);
        if (s.g.stepsBang && !s.banged && s.still > 0.15)
          clockAt(this, f.x, f.y, 2.45, 1 + 0.12 * Math.sin(t * 40) * clamp(s.still / s.g.stepsBang[0]), (s.still / s.g.stepsBang[0]) * 6.28);
      }
      if (f.gossip > t)
        balloon(
          this,
          f.x,
          f.y,
          1.95,
          ['no!', 'who?', 'haha', 'what?'][(f.id || 0) % 4],
          24,
          pop(clamp((1.5 - (f.gossip - t)) / 0.15)),
          f.id % 2 ? 1 : -1,
        );
      if (f.ticket > t) {
        const c = this.see(f.x, f.y, 1.62),
          q = this.x;
        q.save();
        q.translate(c[0] + 9 * this.k, c[1]);
        q.rotate(0.16 + Math.sin(t * 8 + (f.id || 0)) * 0.08);
        const w = 17 * this.k,
          h = 25 * this.k;
        q.beginPath();
        q.rect(-w / 2, -h / 2, w, h);
        q.lineWidth = 6 * this.k;
        q.strokeStyle = PEN;
        q.stroke();
        q.fillStyle = '#fff';
        q.fill();
        q.fillStyle = RED;
        q.fillRect(-w / 2, -h / 2, w, h * 0.3);
        q.fillStyle = PEN;
        for (const m of [0, 0.2, 0.4]) q.fillRect(-w * 0.34, m * h, w * 0.68, h * 0.08);
        q.restore();
      }
    },
    fx(W, e, T) {
      const age = W.t - e.t;
      switch (e.kind) {
        case 'riWarp':
          if (age < 0.26) {
            const k = 1 - age / 0.26,
              w = e.small ? 0.5 : 1;
            this.fade(k * 1.5, () => {
              if (!e.again) this.streak(e.a, e.b, 0.9, T.shot, (9 * k + 2) * w, T.glow);
              if (e.small || e.again) this.streak(e.c, e.d, 1, T.shot, (9 * k + 2) * w, T.glow);
              for (const p of [e.b, e.c]) {
                const c = this.see(p[0], p[1], 0.3);
                this.star(c[0], c[1], 44 * this.k * (0.6 + age * 3) * w, 8, '#c9b8ff', PEN, e.t * 7, 0.45, 3);
              }
            });
          }
          break;
        case 'riThud':
          if (age < 0.5) {
            const k = age / 0.5;
            this.fade(1 - k, () => {
              this.ring(e.x, e.y, 0.4 + ease(k) * 1.2, '#fff', 9 * (1 - k) + 1);
              for (let i = 0; i < 7; i++) {
                const a = i * 0.9 + e.t;
                this.dot(
                  e.x + Math.cos(a) * (0.4 + k),
                  e.y + Math.sin(a) * (0.4 + k),
                  0.15 + Math.sin(k * PI) * 0.3,
                  0.1 * (1 - k) + 0.03,
                  '#cbb894',
                  2,
                );
              }
            });
          }
          break;
        case 'riPlop':
          if (age < 0.35)
            for (let i = 0; i < 5; i++) {
              const a = i * 1.26;
              this.fade(1 - age / 0.35, () => this.dot(e.x + Math.cos(a) * age, e.y + Math.sin(a) * age, 1.24 - age, 0.07, '#fff', 2));
            }
          break;
        case 'riLamp':
          if (age < 0.3) {
            const c = this.see(e.x, e.y, 1.24);
            this.star(c[0], c[1], 60 * this.k * (1 - age * 2.5), 9, '#ff5a3c', PEN, e.t * 5, 0.5, 3.4);
          }
          break;
        case 'riTag':
          if (age < 0.4) {
            // a red glove that reaches over
            const k = clamp(age / 0.12),
              x = e.a[0] + (e.b[0] - e.a[0]) * k,
              y = e.a[1] + (e.b[1] - e.a[1]) * k;
            this.fade((0.4 - age) * 5, () => {
              this.streak(e.a, [x, y], 1.2, RED, 7);
              this.dot(x, y, 1.2, 0.16, RED, 3.4, 9);
              const c = this.see(x, y, 1.2);
              if (k >= 1) this.star(c[0], c[1], 34 * this.k, 8, '#fff', PEN, e.t * 7, 0.5);
              this.dot(x, y, 1.22, 0.12, '#ff7a5c', 0, 7);
            });
          }
          break;
        case 'riSweep':
          if (age < 0.32) {
            // both ends of the ladder draw a white arc
            const k = ease(age / 0.32);
            this.fade(1.2 - k * 1.2, () => {
              for (const m of [0, PI]) {
                const p = Array.from({ length: 12 }, (_, i) => {
                  const b = e.a + m + k * 2.2 - i * 0.13;
                  return [e.x + Math.cos(b) * e.r, e.y + Math.sin(b) * e.r];
                });
                this.path(p, 1.3, '#fff', 11, 5);
              }
            });
          }
          break;
        case 'riBonk':
          if (age < 0.28) {
            const c = this.see(e.x, e.y, 1.1),
              k = age / 0.28;
            this.star(c[0], c[1], 58 * this.k * (0.7 + k * 0.5) * (1 - k * k), 9, GOLD, PEN, e.t * 7, 0.5, 4);
            this.star(c[0], c[1], 30 * this.k * (1 - k), 9, '#fff', null, e.t * 3, 0.5);
          }
          break;
      }
    },
  });
  // ---- what everybody sees in his hands
  VIEW.GUNS.push(({ P, back, low, z, len, fam, ids, out }) => {
    if (fam !== 'rifle') return;
    const h = z - low;
    if (ids.includes('bayonet-charge')) {
      // a knife as long as an arm, with a cross-piece
      out.push(['wood', P(len - 0.12 - back, 0, h - 0.02), P(len - 0.02 - back, 0, h - 0.02), 0.1]);
      out.push(['drum', P(len + 0.02 - back, -0.1, h), P(len + 0.02 - back, 0.1, h), 0.05]);
      out.push(['steel', P(len + 0.06 - back, 0, h), P(len + 0.5 - back, 0, h), 0.085]);
      out.push(['steel', P(len + 0.5 - back, 0, h), P(len + 0.66 - back, 0.015, h), 0.045]);
    }
    if (ids.includes('rifle-ladder')) {
      // over the shoulder, one end in front and one behind
      const L = 2.25,
        q = -0.34;
      for (const m of [0, 0.3]) out.push(['wood', P(-L, q - m, z + 0.24), P(L, q - m, z + 0.24), 0.07]);
      for (let i = -5; i <= 5; i++) out.push(['wood', P(i * 0.4, q, z + 0.24), P(i * 0.4, q - 0.3, z + 0.24), 0.045]);
    }
    if (ids.includes('ink-hole')) out.push(['steel', P(len - 0.06 - back, 0, h), P(len + 0.14 - back, 0, h), 0.12]);
    if (ids.includes('rifle-gossip')) out.push(['steel', P(len - 0.3 - back, 0, h + 0.08), P(len - 0.18 - back, 0, h + 0.08), 0.13]);
  });
})(typeof self !== 'undefined' ? self : globalThis);
