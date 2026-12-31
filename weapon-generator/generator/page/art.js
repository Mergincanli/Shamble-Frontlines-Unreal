// Draws every gun, card and symbol as inked SVG. Nothing here is a loaded picture: a gun is drawn from the same part list the rules use.
// We look at the left side of the gun from the game camera, so the muzzle points left and the TYPE-69's side magazine hangs towards us.
// Inside, x runs from the butt (0) to the muzzle (480); the whole gun is mirrored once at the end.
(function (root) {
  const P = root.PARTS || (typeof require !== 'undefined' && require('./parts.js'));
  const C = {
    steel: ['#5d6b76', '#414c56', '#8b9aa4'],
    dark: ['#3a444d', '#2a3239', '#5c6a75'],
    wood: ['#b0703c', '#83502a', '#d69a61'],
    walnut: ['#8f5733', '#693d24', '#b87b4c'],
    amber: ['#cf7f2a', '#9c5a1b', '#eeab57'],
    brass: ['#e8b04a', '#b57f28', '#ffdc92'],
    shell: ['#c8402c', '#962a1c', '#e8735c'],
    sun: ['#ffc928', '#dd9a12', '#fff0a8'],
    glass: ['#8fd0e6', '#5aa3c0', '#e2f6fc'],
    soviets: ['#d41414', '#9c0d0d', '#f0604c'],
    allies: ['#1f6ff0', '#154db0', '#7fb0ff'],
    empire: ['#993486', '#6c205e', '#cf7fc0'],
  };
  const r1 = (n) => Math.round(n * 10) / 10;
  const box = (x, y, w, h, r = 3) => {
    r = Math.min(r, w / 2, h / 2);
    return `M${r1(x + r)} ${r1(y)}h${r1(w - 2 * r)}q${r} 0 ${r} ${r}v${r1(h - 2 * r)}q0 ${r} ${-r} ${r}h${r1(-(w - 2 * r))}q${-r} 0 ${-r} ${-r}v${r1(-(h - 2 * r))}q0 ${-r} ${r} ${-r}z`;
  };
  const disc = (x, y, r) => `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
  const poly = (...p) => 'M' + p.map((q) => q.map(r1).join(' ')).join('L') + 'z';

  // a gun is a list of shapes from back to front. by = the part that put it there, '' = the plain gun
  class Sheet {
    constructor() {
      this.s = [];
      this.at = {}; // where a label of this part points to
    }
    put(by, d, c, o = {}) {
      this.s.push({ by, d, c: C[c] || c, ...o });
      return this;
    }
    bar(by, x, y, w, h, c, r = 3) {
      return this.put(by, box(x, y, w, h, r), c, {
        low: box(x + 0.5, y + h * 0.62, w - 1, h * 0.38, Math.min(r, h * 0.19)),
        top: h > 8 ? box(x + 3, y + h * 0.18, Math.max(2, w - 6), Math.max(1.6, h * 0.13), 1) : '',
      });
    }
    ball(by, x, y, r, c) {
      return this.put(by, disc(x, y, r), c, {
        low: `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 0 0 ${2 * r} 0a${r} ${r1(r * 0.55)} 0 0 1 ${-2 * r} 0z`,
        top: disc(x - r * 0.35, y - r * 0.4, r * 0.18),
      });
    }
    ink(by, d, w = 2.4) {
      this.s.push({ by, line: d, w });
      return this;
    }
    mark(id, x, y) {
      if (id && !this.at[id]) this.at[id] = [x, y];
      return this;
    }
  }

  // ---- shared pieces
  const guard = (S, x, y) => {
    S.s.push({ by: '', d: `M${x} ${y}q2 24 22 24t20 -24h-6q-1 17 -14 17t-15 -17z`, c: C.dark });
    S.ink('', `M${x + 19} ${y}q-1 8 4 12`, 3);
  };
  const strap = (S, by, x1, y1, x2, y2) =>
    S.ink(by, `M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 46} ${x2} ${y2}`, 5).mark(by, (x1 + x2) / 2, Math.max(y1, y2) + 22);
  const faction = (S, side, id, x, y, w, h) => {
    // paint on the receiver, and one thing on the barrel that shows from above
    S.put(id, poly([x + w * 0.3, y + 2], [x + w * 0.52, y + 2], [x + w * 0.38, y + h - 2], [x + w * 0.16, y + h - 2]), side);
    S.put(id, poly([x + w * 0.62, y + 2], [x + w * 0.74, y + 2], [x + w * 0.6, y + h - 2], [x + w * 0.48, y + h - 2]), side);
  };
  const crown = (S, side, id, x, y, h) => {
    if (side === 'soviets') {
      for (let i = 0; i < 3; i++) S.bar(id, x - 16 - i * 13, y - 4 - i, 7, h + 8 + 2 * i, 'soviets', 3);
      S.mark(id, x - 24, y - 4);
    } else if (side === 'allies') {
      S.put(id, poly([x - 46, y - 1], [x - 36, y - 17], [x - 18, y - 17], [x - 8, y - 1]), 'glass', {
        low: poly([x - 27, y - 1], [x - 18, y - 17], [x - 8, y - 1]),
      }).mark(id, x - 27, y - 12);
    } else {
      S.put(id, poly([x - 44, y - 1], [x - 34, y - 14], [x - 6, y - 5], [x - 6, y - 1]), 'empire');
      S.put(id, poly([x - 44, y + h + 1], [x - 34, y + h + 14], [x - 6, y + h + 5], [x - 6, y + h + 1]), 'empire').mark(id, x - 30, y - 8);
    }
  };
  const wire = (S, by, x, y) => {
    S.s.push({ by, d: `M${x} ${y}L${x - 82} ${y - 2}L${x - 92} ${y + 44}L${x - 80} ${y + 46}L${x - 72} ${y + 8}L${x} ${y + 12}z`, c: C.dark });
    S.mark(by, x - 78, y + 14);
  };

  // art-more-a.js and art-more-b.js add the guns and pictures of round 2 to these lists
  const MORE = {},
    STAR = { shotgun: [102, 72], smg: [104, 66], rifle: [118, 70] }; // where the star of a recipe sits
  const DRAW = {
    shotgun(S, has, side, F) {
      const slug = has('slug-gun'),
        four = has('four-barrel'),
        drum = has('drum-automatic'),
        cut = has('short-barrel'),
        long = has('long-barrel'),
        L = cut ? 92 : long ? 236 : 192, // length in front of the receiver
        x0 = 214,
        end = x0 + L,
        by = cut ? 'short-barrel' : long ? 'long-barrel' : '',
        sub = ['side-barrels', 'rear-barrel', 'open-fan'].find(has);
      if (has('running-shot')) strap(S, 'running-shot', 60, 104, Math.min(end - 20, 330), 84);
      // stock
      if (has('light-stock')) wire(S, 'light-stock', 128, 66);
      else {
        S.put('', poly([24, 66], [112, 58], [132, 60], [132, 84], [112, 88], [74, 106], [30, 124], [22, 118]), 'wood', {
          low: poly([25, 104], [74, 90], [112, 76], [132, 74], [132, 84], [112, 88], [74, 106], [30, 124], [22, 118]),
          top: poly([34, 71], [110, 63], [110, 66], [34, 75]),
        });
        S.put('', poly([14, 64], [26, 65], [26, 123], [18, 124]), 'dark');
      }
      // barrels, from the back of the picture to the front
      if (sub === 'rear-barrel') {
        S.bar('rear-barrel', 28, 40, 128, 12, 'steel').bar('rear-barrel', 18, 37, 16, 18, 'brass').mark('rear-barrel', 40, 40);
      }
      let topY = 48,
        h = 14;
      if (four) {
        const n = sub === 'side-barrels' ? 2 : sub === 'rear-barrel' ? 3 : 4;
        if (sub === 'open-fan') {
          for (const [a, i] of [
            [-9, 0],
            [9, 4],
            [-4.5, 1],
            [4.5, 3],
            [0, 2],
          ]) {
            const y = 54 + i * 7,
              t = Math.tan((a * Math.PI) / 180),
              q = (x, o) => [x, y + t * (x - x0) + o];
            S.put('open-fan', poly(q(x0, -5), q(end, -5), q(end, 5), q(x0, 5)), 'steel', { low: poly(q(x0, 1), q(end, 1), q(end, 5), q(x0, 5)) });
            S.put('open-fan', poly(q(end - 8, -7), q(end + 2, -7), q(end + 2, 7), q(end - 8, 7)), 'brass');
          }
          S.mark('open-fan', end - 6, 40);
          topY = 40;
          h = 40;
        } else {
          topY = 46;
          for (let i = 0; i < n; i++) {
            S.bar(i ? 'four-barrel' : 'four-barrel', x0 - 4, 46 + i * 12, L + 4, 11, 'steel');
            S.bar('four-barrel', end - 8, 45 + i * 12, 10, 13, 'brass', 2);
          }
          h = n * 12;
          S.bar('four-barrel', x0 + L * 0.72, 43, 9, h + 7, 'dark', 2);
          if (sub === 'side-barrels') {
            // one towards us, one away
            S.bar('side-barrels', x0 + 34, 24, 15, 24, 'steel').bar('side-barrels', x0 + 31, 18, 21, 9, 'brass', 2);
            S.ball('side-barrels', x0 + 41, 86, 14, 'steel')
              .put('side-barrels', disc(x0 + 41, 86, 7), '#1d2126')
              .mark('side-barrels', x0 + 41, 100);
          }
        }
        S.mark('four-barrel', x0 + L * 0.6, 60);
      } else if (slug) {
        h = 21;
        topY = 46;
        S.bar('slug-gun', x0 - 4, 46, L + 4, 21, 'steel', 4);
        for (let i = 0; i < 3; i++) S.bar('slug-gun', x0 + 30 + i * 20, 43, 8, 27, 'dark', 2);
        S.bar('slug-gun', end - 22, 41, 26, 31, 'dark', 4).mark('slug-gun', end - 12, 44);
        if (!cut) S.ink('slug-gun', `M${end - 15} 48v17M${end - 7} 48v17`, 3);
        S.bar('', x0 - 4, 71, Math.min(L - 26, 150), 12, 'steel');
      } else {
        S.bar(by, x0 - 4, topY, L + 4, h, 'steel', 3);
      }
      if (!four && !slug) {
        // the tube under the barrel, and the big or short magazine
        const tube = has('big-magazine') ? L + 22 : has('hard-shells') ? L * 0.56 : L - 24;
        if (!drum) {
          const m = has('big-magazine') ? 'big-magazine' : has('hard-shells') ? 'hard-shells' : '';
          S.bar(m, x0 - 4, 67, tube, 14, 'steel').bar(m, x0 + tube - 12, 65, 13, 18, m === 'hard-shells' ? 'shell' : 'brass', 3);
          S.mark(m, x0 + tube - 6, 82);
          if (m === 'big-magazine') S.bar(m, x0 + L * 0.8, 45, 8, 38, 'dark', 2);
        }
      } else if (has('big-magazine')) {
        S.bar('big-magazine', 146, 90, 62, 22, 'steel').bar('big-magazine', 200, 88, 12, 26, 'brass').mark('big-magazine', 176, 112);
      } else if (has('hard-shells')) {
        S.bar('hard-shells', 172, 90, 34, 22, 'steel').bar('hard-shells', 198, 88, 12, 26, 'shell').mark('hard-shells', 190, 112);
      }
      if (has('nearly-empty') && !drum) {
        S.put('nearly-empty', box(x0 + 14, 70, 34, 8, 3), '#1d2126').bar('nearly-empty', x0 + 17, 71.5, 9, 5, 'shell', 1);
      }
      // muzzle
      if (has('tight-barrel'))
        S.bar('tight-barrel', end - 26, topY - 4, 22, h + 8, 'dark')
          .put('tight-barrel', poly([end - 4, topY - 2], [end + 14, topY + h * 0.22], [end + 14, topY + h * 0.78], [end - 4, topY + h + 2]), 'steel')
          .mark('tight-barrel', end - 4, topY);
      if (has('wide-barrel'))
        S.put(
          'wide-barrel',
          poly(
            [end - 22, topY],
            [end + 14, topY - 13],
            [end + 19, topY - 13],
            [end + 19, topY + h + 13],
            [end + 14, topY + h + 13],
            [end - 22, topY + h],
          ),
          'brass',
          {
            low: poly(
              [end - 22, topY + h * 0.6],
              [end + 19, topY + h * 0.7],
              [end + 19, topY + h + 13],
              [end + 14, topY + h + 13],
              [end - 22, topY + h],
            ),
          },
        ).mark('wide-barrel', end + 2, topY - 6);
      if (cut)
        S.put(
          'short-barrel',
          poly(
            [end - 6, topY - 1],
            [end + 2, topY - 1],
            [end - 1, topY + h * 0.3],
            [end + 4, topY + h * 0.5],
            [end, topY + h * 0.8],
            [end + 3, topY + h + 1],
            [end - 6, topY + h + 1],
          ),
          'dark',
        ).mark('short-barrel', end - 4, topY);
      if (long)
        S.bar('long-barrel', end - 14, topY - 12, 6, 13, 'dark', 2)
          .bar('long-barrel', end - 34, topY - 2, 9, h + 4, 'dark', 2)
          .mark('long-barrel', end - 20, topY - 8);
      if (!cut && !long && !has('tight-barrel') && !has('wide-barrel') && !four && !slug) S.bar('', end - 9, topY - 7, 5, 8, 'brass', 2);
      // the pump
      if (!drum) {
        const y = four ? 44 + h : 63;
        S.bar('', 252, y, 62, four ? 20 : 24, 'wood', 6);
        for (let i = 0; i < 4; i++) S.ink('', `M${264 + i * 13} ${y + 5}v${four ? 11 : 15}`, 2.2);
      } else S.bar('drum-automatic', 250, 60, 70, 18, 'wood', 6);
      if (has('braced')) {
        const y = drum && !cut ? 58 : 78; // the drum gun has no tube under its barrel
        S.ink('braced', `M${end - 46} ${y + 6}l-20 ${122 - y}M${end - 46} ${y + 6}l22 ${122 - y}`, 6)
          .bar('braced', end - 54, y, 17, 10, 'dark')
          .mark('braced', end - 48, y + 22);
      }
      // the drum
      if (drum) {
        const big = has('big-magazine') ? 41 : has('hard-shells') ? 27 : 34,
          b = has('big-magazine') ? 'big-magazine' : has('hard-shells') ? 'hard-shells' : 'drum-automatic';
        S.bar('drum-automatic', 196, 78, 28, 22, 'dark');
        S.ball(b, 210, 92 + big * 0.6, big, 'steel')
          .mark(b, 210, 92 + big)
          .mark('drum-automatic', 236, 100);
        const s = ['settling-drum', 'growing-fan', 'four-and-pause'].find(has),
          cy = 92 + big * 0.6;
        if (s === 'four-and-pause')
          for (let i = 0; i < 4; i++)
            S.ball(
              s,
              210 + Math.cos((i * Math.PI) / 2 + 0.78) * big * 0.55,
              cy + Math.sin((i * Math.PI) / 2 + 0.78) * big * 0.55,
              big * 0.24,
              'shell',
            );
        else {
          for (let i = 0; i < 8; i++)
            S.put(
              s || b,
              disc(210 + Math.cos((i * Math.PI) / 4) * big * 0.68, cy + Math.sin((i * Math.PI) / 4) * big * 0.68, big * 0.11),
              s ? 'sun' : 'dark',
            );
        }
        S.ball(s || b, 210, cy, big * 0.26, s ? 'brass' : 'dark').mark(s, 210, cy);
        if (s === 'settling-drum') for (let i = 0; i < 4; i++) S.bar(s, end - 74 + i * 13, topY - 4, 6, h + 8, 'brass', 2);
        if (s === 'growing-fan')
          S.put(s, poly([end - 60, topY - 1], [end - 24, topY - 8], [end - 24, topY + h + 8], [end - 60, topY + h + 1]), 'brass');
      }
      // receiver, shells on its side, trigger
      S.put('', poly([124, 48], [212, 48], [220, 56], [220, 82], [208, 92], [128, 92], [122, 84]), 'steel', {
        low: poly([122, 76], [220, 74], [220, 82], [208, 92], [128, 92], [122, 84]),
        top: poly([130, 52], [208, 52], [210, 54.5], [130, 54.5]),
      });
      guard(S, 146, 92);
      S.mark('first-shell', 206, 60).mark('last-shell', 146, 60).mark('hold-tight', 166, 104);
      const load = ['small-shot', 'heavy-load', 'darts', 'three-balls', 'breaker'].find(has),
        n = has('hard-shells') ? 3 : 5,
        tone = {
          'small-shot': ['#5a9b57', '#3d7340', '#93c98c'],
          'heavy-load': ['#33383f', '#1f2327', '#606a74'],
          darts: ['#cfd6da', '#98a4ab', '#ffffff'],
          'three-balls': ['#e07a24', '#a8540f', '#ffb06a'],
          breaker: ['#9b8a6a', '#6f6149', '#c9b994'],
        };
      for (let i = 0; i < n; i++) {
        const w = n === 3 ? 13 : 9,
          x = 142 + i * (n === 3 ? 20 : 13) + (has('two-at-a-time') ? (i % 2 ? -1.6 : 1.6) : 0),
          star = (has('first-shell') && i === n - 1 && 'first-shell') || (has('last-shell') && i === 0 && 'last-shell');
        S.bar(star || load || (n === 3 ? 'hard-shells' : ''), x, 58, w, 23, star ? 'sun' : load ? tone[load] : 'shell', 2);
        S.bar(star || '', x - 0.5, 74, w + 1, 8, 'brass', 1.5);
      }
      S.mark(load, 170, 62).mark('nearly-empty', x0 + 30, 72);
      if (has('two-at-a-time')) S.ink('two-at-a-time', 'M144 86h22M170 86h22', 4).mark('two-at-a-time', 180, 86);
      const sl = ['piercing-slug', 'bursting-slug', 'loaded-slug'].find(has);
      if (sl) {
        if (sl === 'piercing-slug') S.put(sl, poly([end + 4, 50], [end + 24, 56.5], [end + 4, 63]), 'sun');
        if (sl === 'bursting-slug') S.put(sl, star(end + 14, 56.5, 15, 7, 8), 'sun');
        if (sl === 'loaded-slug')
          for (const [a, b] of [
            [8, 50],
            [8, 63],
            [19, 56.5],
          ])
            S.ball(sl, end + a, b, 5, 'sun');
        S.mark(sl, end + 8, 56);
      }
      if (has('hold-tight')) S.ink('hold-tight', 'M196 48v-9', 4).put('hold-tight', `${disc(196, 30, 11)}${disc(196, 30, 6)}`, 'sun', { even: 1 });
      if (F) {
        faction(S, side, F, 124, 48, 96, 9);
        crown(S, side, F, end - (has('tight-barrel') || has('wide-barrel') || slug ? 28 : 12), topY, h);
      }
      // the variants of round 2 are drawn on top, in art-more-a.js
      const more = MORE.shotgun && MORE.shotgun(S, has, { x0, end, topY, h, L, cut, long });
      return { x: (more && more.x) || end };
    },

    smg(S, has, side, F) {
      const drum = has('long-drum'),
        burst = has('burst-smg'),
        twin = has('twin-smg'),
        cut = has('smg-short-barrel'),
        L = cut ? 56 : 104,
        x0 = 268,
        end = x0 + L,
        fb = has('front-and-back');
      if (has('smg-light-frame')) wire(S, 'smg-light-frame', 140, 58);
      else {
        S.put('', poly([54, 62], [118, 54], [146, 56], [146, 76], [118, 80], [84, 100], [60, 116], [52, 110]), 'walnut', {
          low: poly([54, 96], [84, 84], [118, 70], [146, 68], [146, 76], [118, 80], [84, 100], [60, 116], [52, 110]),
          top: poly([64, 65], [116, 58], [116, 61], [64, 69]),
        });
        S.put('', poly([45, 60], [56, 61], [56, 115], [48, 116]), 'dark');
      }
      if (fb) S.bar('front-and-back', 52, 40, 100, 11, 'steel').bar('front-and-back', 44, 37, 14, 17, 'brass').mark('front-and-back', 60, 40);
      // barrel and its jacket with holes
      const one = (by, y, tilt = 0) => {
        S.bar(by, end - 6, y + 4 + tilt, 34, 9, 'dark', 2);
        S.put(by, poly([x0 - 4, y], [end, y + tilt], [end, y + 17 + tilt], [x0 - 4, y + 17]), 'steel', {
          low: poly([x0 - 4, y + 11], [end, y + 11 + tilt], [end, y + 17 + tilt], [x0 - 4, y + 17]),
        });
        for (let x = x0 + 12; x < end - 8; x += 17) S.put(by, disc(x, y + 8.5 + (tilt * (x - x0)) / L, 4), '#1d2126');
      };
      if (twin && !fb) {
        const x = has('crossed-lines');
        one(x ? 'crossed-lines' : 'twin-smg', 40, x ? 12 : 0);
        one(x ? 'crossed-lines' : 'twin-smg', 62, x ? -12 : 0);
        S.mark('twin-smg', x0 + 60, 42).mark('crossed-lines', end - 16, 56);
      } else one(cut ? 'smg-short-barrel' : '', 48);
      S.mark('smg-short-barrel', end - 6, 50);
      if (burst) {
        for (let i = 0; i < 3; i++) S.bar('burst-smg', end + 2 + i * 11, 46, 8, 21, 'dark', 2);
        S.mark('burst-smg', end + 16, 48);
        const s = ['five-and-breathe', 'third-round'].find(has);
        if (s) for (let i = 0; i < (s === 'third-round' ? 3 : 5); i++) S.ball(s, 172 + i * 13, 58, s === 'third-round' && i === 2 ? 7 : 4.4, 'sun');
        S.mark(s, 190, 54);
      } else if (!twin) S.bar('', end + 20, 48, 12, 17, 'dark', 2);
      // receiver, sights, grip
      S.bar('', 140, 46, 134, twin && !fb ? 36 : 26, 'steel', 5);
      S.bar('', 150, 38, 16, 9, 'dark', 2).bar('', 262, 38, 8, 9, 'dark', 2);
      const y = twin && !fb ? 82 : 72;
      S.put('', poly([176, y], [202, y], [194, y + 48], [168, y + 44]), 'amber', { low: poly([188, y], [202, y], [194, y + 48], [180, y + 46]) });
      guard(S, 200, y);
      S.mark('smg-fast-trigger', 220, y + 14)
        .mark('smg-first-rounds', 252, 84)
        .mark('smg-hollow', 252, 96);
      // the magazine sticks out of the left side, so it hangs towards us and bends to the muzzle
      const m = ['smg-long-magazine', 'smg-hot-rounds'].find(has) || '',
        len = m === 'smg-long-magazine' ? 1.32 : m === 'smg-hot-rounds' ? 0.72 : 1,
        c = m === 'smg-hot-rounds' ? 'shell' : 'dark';
      const mag = (by, x) => {
        const t = 62 * len;
        S.put(
          by,
          `M${x} 62h26q2 ${r1(t * 0.6)} ${r1(16 * len)} ${r1(t)}l-24 ${r1(9)}q${r1(-16 * len)} ${r1(-t * 0.5)} ${r1(-2 - 16 * len)} ${r1(-t - 9)}z`,
          c,
          {
            low: `M${x + 16} 62h10q2 ${r1(t * 0.6)} ${r1(16 * len)} ${r1(t)}l-10 ${r1(4)}q${r1(-14 * len)} ${r1(-t * 0.5)} ${r1(-16 * len)} ${r1(-t - 4)}z`,
          },
        );
        for (let i = 1; i < 4; i++) S.ink(by, `M${r1(x + 4 + i * i * 1.1 * len)} ${r1(62 + (t / 4) * i)}l18 -3`, 2);
      };
      if (drum) {
        const r = m === 'smg-long-magazine' ? 42 : m === 'smg-hot-rounds' ? 28 : 35,
          s = ['rolling-drum', 'walking-wall'].find(has),
          cy = 74 + r * 0.72;
        S.ball(m || 'long-drum', 252, cy, r, 'steel')
          .mark(m || 'long-drum', 252, cy + r * 0.7)
          .mark('long-drum', 272, cy);
        for (let i = 0; i < 10; i++)
          S.put(m || 'long-drum', disc(252 + Math.cos(i * 0.628) * r * 0.74, cy + Math.sin(i * 0.628) * r * 0.74, r * 0.09), 'dark');
        S.ball(s === 'rolling-drum' ? s : m || 'long-drum', 252, cy, r * 0.36, s === 'rolling-drum' ? 'sun' : 'dark');
        if (s === 'rolling-drum') S.ink(s, `M${252 - r * 0.2} ${cy}a${r * 0.2} ${r * 0.2} 0 1 1 ${r * 0.2} ${r * 0.2}`, 3).mark(s, 252, cy);
        if (s === 'walking-wall') S.put(s, poly([x0 + 24, 28], [x0 + 40, 24], [x0 + 40, 96], [x0 + 24, 92]), 'sun').mark(s, x0 + 32, 34);
      } else if (twin) {
        mag(m || 'twin-smg', 222);
        mag(m || 'twin-smg', 254);
      } else mag(m, 238);
      S.mark(m, 262, 120);
      S.bar('', twin && !drum ? 218 : 232, 56, twin && !drum ? 70 : 40, 20, 'dark', 4);
      if (has('smg-quick-change'))
        S.ink('smg-quick-change', drum ? 'M286 116q14 18 22 6t-10 -16' : `M${252 + 12 * len} ${66 + 62 * len}q2 20 16 14t2 -18`, 5).mark(
          'smg-quick-change',
          268,
          128,
        );
      if (has('smg-first-rounds')) for (let i = 0; i < 4; i++) S.bar('smg-first-rounds', 233 + i * 9.5, 50, 6, 10, 'sun', 2);
      if (has('smg-hollow'))
        for (let i = 0; i < 3; i++) S.bar('smg-hollow', 236 + i * 12, 50, 7, 10, 'brass', 2).ink('smg-hollow', `M${239.5 + i * 12} 51v4`, 2);
      if (has('smg-fast-trigger')) S.put('smg-fast-trigger', bolt(218, y + 4, 0.55), 'sun');
      if (F) {
        faction(S, side, F, 142, 46, 90, 9);
        crown(S, side, F, end - 4, twin && !fb ? 40 : 48, twin && !fb ? 39 : 17);
      }
      return { x: end + 30 };
    },

    rifle(S, has, side, F) {
      const pierce = has('piercing-rifle'),
        two = has('two-round-rifle'),
        charged = has('charged-rifle'),
        light = has('rifle-light'),
        end = pierce ? 456 : 436;
      if (has('rifle-still')) strap(S, 'rifle-still', 66, 104, 330, 80);
      // barrel over the long stock
      S.bar(pierce ? 'piercing-rifle' : '', 200, pierce ? 50 : 53, end - 200, pierce ? 14 : 9, 'steel', 3);
      if (pierce) {
        S.bar('piercing-rifle', end - 34, 45, 36, 24, 'dark', 4)
          .ink('piercing-rifle', `M${end - 24} 51v12M${end - 14} 51v12M${end - 4} 51v12`, 3)
          .mark('piercing-rifle', end - 16, 46);
      } else S.bar('', end - 14, 44, 5, 10, 'dark', 2);
      const holes = light ? poly([62, 78], [100, 72], [104, 82], [66, 100]) : '';
      S.put(
        light ? 'rifle-light' : '',
        poly(
          [20, 66],
          [112, 56],
          [136, 60],
          [214, 60],
          [light ? 316 : 372, 62],
          [light ? 314 : 370, 76],
          [216, 82],
          [150, 84],
          [128, 84],
          [76, 108],
          [28, 124],
          [20, 118],
        ) + holes,
        'wood',
        {
          even: 1,
          low: poly(
            [22, 106],
            [light ? 64 : 76, light ? 102 : 92],
            [128, 74],
            [150, 74],
            [216, 73],
            [light ? 314 : 371, 71],
            [light ? 314 : 370, 76],
            [216, 82],
            [150, 84],
            [128, 84],
            [76, 108],
            [28, 124],
            [20, 118],
          ),
          top: poly([32, 70], [110, 61], [110, 64], [32, 74]),
        },
      );
      S.mark('rifle-light', 84, 86);
      S.put('', poly([12, 64], [23, 65], [23, 123], [16, 124]), 'dark');
      S.bar('', 336, 50, 9, 28, 'dark', 2);
      // receiver and bolt
      S.bar('', 138, 46, 92, 20, 'steel', 4);
      S.bar('', 104, 49, 40, 9, 'steel', 3);
      const q = has('rifle-quick-hands');
      S.ink(q ? 'rifle-quick-hands' : '', 'M160 58l-9 22', 7)
        .ball(q ? 'rifle-quick-hands' : '', 150, 83, q ? 10 : 7, q ? 'sun' : 'steel')
        .mark('rifle-quick-hands', 150, 88);
      if (two) {
        const n = has('three-in-a-row') ? 3 : 2,
          s = has('three-in-a-row') ? 'three-in-a-row' : 'two-round-rifle';
        S.bar(s, 184, 78, 34, n === 3 ? 38 : 27, 'dark', 4).mark(s, 200, n === 3 ? 112 : 100);
        for (let i = 0; i < n; i++)
          S.bar(has('second-word') && i === 1 ? 'second-word' : s, 189, 82 + i * 10, 24, 6, has('second-word') && i === 1 ? 'sun' : 'brass', 2);
        S.mark('second-word', 204, 96).mark('two-round-rifle', 188, 92);
      }
      if (charged) {
        for (let i = 0; i < 5; i++) S.bar('charged-rifle', 252 + i * 22, 45, 10, 25, i % 2 ? 'brass' : 'glass', 3);
        S.mark('charged-rifle', 300, 46);
        if (has('keeps-its-charge'))
          S.bar('keeps-its-charge', 166, 78, 58, 22, 'sun', 5).bar('keeps-its-charge', 222, 83, 7, 11, 'brass', 2).mark('keeps-its-charge', 196, 98);
        if (has('let-it-go')) S.put('let-it-go', poly([170, 80], [222, 80], [222, 98]), 'sun').mark('let-it-go', 206, 94);
      }
      if (has('through-the-wall'))
        S.put('through-the-wall', poly([end + 2, 48], [end + 22, 57], [end + 2, 66]), 'sun').mark('through-the-wall', end + 8, 56);
      if (has('gathers-force')) for (let i = 0; i < 3; i++) S.bar('gathers-force', 262 + i * 34, 45 - i * 2, 9 + i * 3, 24 + i * 4, 'sun', 2);
      S.mark('gathers-force', 300, 44);
      // sights
      if (has('rifle-spotter')) {
        S.bar('rifle-spotter', 158, 36, 8, 12, 'dark', 2).bar('rifle-spotter', 206, 36, 8, 12, 'dark', 2);
        S.bar('rifle-spotter', 142, 22, 90, 16, 'dark', 5)
          .bar('rifle-spotter', 224, 18, 20, 24, 'dark', 4)
          .put('rifle-spotter', box(240, 20, 6, 20, 2), 'glass')
          .mark('rifle-spotter', 190, 22);
      } else S.bar('', 212, 38, 13, 9, 'dark', 2);
      guard(S, 146, 84);
      S.mark('rifle-hit-pays', 166, 100).mark('rifle-wide-sweet-spot', 184, 56).mark('rifle-heavy-round', 186, 52).mark('rifle-push', 186, 52);
      const ld = ['rifle-heavy-round', 'rifle-push'].find(has);
      if (ld || has('rifle-wide-sweet-spot')) S.bar(ld || 'rifle-wide-sweet-spot', 168, 49, ld ? 34 : 44, 9, 'sun', 4);
      if (has('rifle-hit-pays')) S.put('rifle-hit-pays', bolt(164, 90, 0.5), 'sun');
      if (F) {
        faction(S, side, F, 134, 46, 60, 9);
        crown(S, side, F, pierce ? end - 38 : end - 18, pierce ? 50 : 53, pierce ? 14 : 9);
      }
      return { x: end };
    },
  };
  function star(x, y, r, q, n) {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (i * Math.PI) / n - Math.PI / 2,
        k = i % 2 ? q : r;
      p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]);
    }
    return poly(...p);
  }
  function bolt(x, y, k) {
    return poly(
      ...[
        [8, 0],
        [-6, 18],
        [2, 18],
        [-5, 36],
        [16, 12],
        [6, 12],
        [14, 0],
      ].map(([a, b]) => [x + a * k, y + b * k]),
    );
  }

  const ADD = {}, // what the later sets put on a gun: ADD[family] = [(S, has, {x: where the muzzle ends, side, F}) => ...]
    BADGE = {}, // where the badge of a shared card sits: [x, y, step x, step y]
    SIGN = {}; // what is on it: a path in 24 x 24, its middle at 0, 0
  function badge(S, id, of, [x, y, dx, dy], n) {
    const px = x + dx * n,
      py = y + dy * n;
    S.put(id, disc(px, py, 14), 'sun', { low: `M${px - 14} ${py}a14 14 0 0 0 28 0a14 7 0 0 1 -28 0z` });
    if (SIGN[of]) S.ink(id, SIGN[of](px, py), 2.8);
    S.mark(id, px, py);
  }
  const memo = new Map();
  function sheet(g) {
    const key = g.family + g.side + g.ids.join();
    if (memo.has(key)) return memo.get(key);
    const S = new Sheet(),
      F = g.side === 'none' ? '' : root.CARDS.FACTION_PARTS[g.family][g.side].id;
    const o = DRAW[g.family](S, (id) => g.ids.includes(id), g.side, F);
    for (const add of ADD[g.family] || []) add(S, (id) => g.ids.includes(id), { ...o, side: g.side, F });
    // a card that every gun shares and that has no place of its own on this one: a yellow badge on the stock
    let n = 0;
    for (const id of g.ids) if (P.get(id).of2 && !S.at[id] && BADGE[g.family]) badge(S, id, P.get(id).of2, BADGE[g.family], n++);
    const rec = g.ids.find((i) => P.get(i).kind === 'recipe'),
      at = STAR[g.family];
    if (rec) S.put(rec, star(at[0], at[1], 11, 4.8, 5), 'brass').mark(rec, at[0], at[1]);
    S.end = o.x;
    memo.set(key, S);
    if (memo.size > 300) memo.delete(memo.keys().next().value);
    return S;
  }
  // SVG of a gun. hot = a part that is painted yellow, ghost = everything else becomes a pale shape, view = [x, y, w, h] in gun space
  function gun(g, o = {}) {
    const S = sheet(g),
      hot = o.hot,
      v = o.view || [4, 6, 482, 158],
      out = [];
    const paint = (s) => (s.by && s.by === hot ? C.sun : s.c);
    // first the thick contour of the whole gun, then the shapes with a thin line between them
    const all = S.s
      .map((s) =>
        s.line ? `<path d="${s.line}" fill="none" stroke-width="${s.w + 5}"/>` : `<path d="${s.d}"${s.even ? ' fill-rule="evenodd"' : ''}/>`,
      )
      .join('');
    out.push(
      `<g class="a-out" fill="currentColor" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round">${all}</g>`,
    );
    for (const s of S.s) {
      const pale = o.ghost && s.by !== hot,
        c = paint(s);
      if (s.line)
        out.push(
          `<path d="${s.line}" fill="none" stroke="${pale ? 'var(--gh2)' : hot && s.by === hot ? C.sun[1] : 'currentColor'}" stroke-width="${s.w}" stroke-linecap="round"/>`,
        );
      else {
        const rule = s.even ? ' fill-rule="evenodd"' : '';
        out.push(`<path d="${s.d}" fill="${pale ? 'var(--gh)' : typeof c === 'string' ? c : c[0]}"${rule}/>`);
        if (!pale && s.low) out.push(`<path d="${s.low}" fill="${c[1]}"/>`);
        if (!pale && s.top) out.push(`<path d="${s.top}" fill="${c[2]}"/>`);
        out.push(
          `<path d="${s.d}" fill="none" stroke="${pale ? 'var(--gh2)' : 'currentColor'}" stroke-width="${pale ? 1.6 : 2.2}" stroke-linejoin="round"/>`,
        );
      }
    }
    return `<svg class="art ${o.ghost ? 'ghost' : ''}" viewBox="${480 - v[0] - v[2]} ${v[1]} ${v[2]} ${v[3]}" role="img" aria-label="${o.label || ''}"${o.label ? '' : ' aria-hidden="true"'}><g transform="translate(480 0) scale(-1 1)">${out.join('')}</g></svg>`;
  }

  // ---- the picture on a card, 120 x 72. Yellow is what the card changes, khaki is you, blue is the enemy.
  const Y = C.sun[0],
    INK = 'currentColor',
    PALE = 'var(--gh)',
    PALE2 = 'var(--gh2)';
  const ln = (x1, y1, x2, y2, w = 3, c = Y) =>
    `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${INK}" stroke-width="${w + 2.6}" stroke-linecap="round"/><path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const fill = (d, c, w = 2) => `<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const me = (x, y) =>
    fill(box(x - 1, y - 1.6, 13, 3.4, 1), '#5d6b76', 1.6) + fill(disc(x, y, 7.5), '#7d8a4e') + fill(disc(x - 1, y - 1, 3.6), '#a3b06d', 1.4);
  const foe = (x, y, hit) =>
    (hit ? fill(star(x, y, 14, 9, 9), hit === 2 ? '#ff7a4d' : '#fff3b8', 1.6) : '') +
    fill(disc(x, y, 7.5), '#1f6ff0') +
    fill(disc(x + 1, y - 1, 3.6), '#6aa5ff', 1.4);
  const fan = (x, y, n, deg, len, w = 1.6, c = Y) =>
    Array.from({ length: n }, (_, i) => {
      const a = (((i / (n - 1 || 1)) * 2 - 1) * deg * Math.PI) / 180;
      return ln(x + 10, y, x + len * Math.cos(a), y + len * Math.sin(a), w, c);
    }).join('');
  const wall = (x, y, w, h) =>
    fill(box(x, y, w, h, 1.5), '#e6ddc8') +
    `<path d="M${x} ${y + h / 3}h${w}M${x} ${y + (2 * h) / 3}h${w}" stroke="${INK}" stroke-width="1.3" fill="none"/>`;
  const zig = (x1, y1, x2, y2, c) => {
    const mx = (x1 + x2) / 2,
      my = (y1 + y2) / 2,
      dx = (x2 - x1) * 0.16,
      dy = (y2 - y1) * 0.16,
      d = `M${r1(x1)} ${r1(y1)}L${r1(mx + dy * 1.6 + dx)} ${r1(my - dx * 1.6 + dy)}L${r1(mx - dy * 1.6 - dx)} ${r1(my + dx * 1.6 - dy)}L${r1(x2)} ${r1(y2)}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
  };
  const dots = (list, y = 36) => list.map(([x, q, on]) => fill(disc(x, y, q), on ? Y : PALE, on ? 2 : 1.6)).join('');
  const pause = (x, y = 36) => `<path d="M${x} ${y - 9}v18M${x + 8} ${y - 9}v18" stroke="${PALE2}" stroke-width="4" stroke-linecap="round"/>`;
  const chev = (x, y, n = 2, c = INK, d = 1) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<path d="M${x + i * 8 * d} ${y - 6}l${6 * d} 6l${-6 * d} 6" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    ).join('');
  const hull = (x, y, w, h, on) =>
    fill(box(x, y, w, h, 2), on ? Y : PALE, on ? 2 : 1.6) +
    fill(box(x - 1, y + h * 0.68, w + 2, h * 0.32, 1.5), on ? C.brass[0] : PALE, on ? 2 : 1.6);
  const row = (n, on, big) => {
    const w = 11,
      gap = 5,
      W = n * w + (n - 1) * gap,
      x0 = 60 - W / 2;
    return Array.from({ length: n }, (_, i) =>
      on.includes(i)
        ? hull(x0 + i * (w + gap) - (big ? 1.5 : 0), big ? 16 : 22, w + (big ? 3 : 0), big ? 38 : 28, 1)
        : hull(x0 + i * (w + gap), 24, w, 26, 0),
    ).join('');
  };
  const man = (x, y, run) =>
    `<g fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${
      run
        ? `<path d="M${x + 2} ${y - 8}l-7 15M${x - 5} ${y + 7}l11 5l-4 12M${x - 5} ${y + 7}l-8 9l-11 -1M${x} ${y - 5}l12 5l6 -6M${x} ${y - 5}l-11 3l-3 8"/>`
        : `<path d="M${x} ${y - 8}v16M${x} ${y + 8}l-6 16M${x} ${y + 8}l6 16M${x} ${y - 4}l-9 9M${x} ${y - 4}l10 5l6 -3"/>`
    }</g>` + fill(disc(x + (run ? 5 : 0), y - 17, 6.5), run ? Y : Y);
  const cone = (x, y, len, deg, c, dash) => {
    const t = Math.tan((deg * Math.PI) / 180) * len;
    return `<path d="M${x} ${y}L${x + len} ${r1(y - t)}L${x + len} ${r1(y + t)}z" fill="${c}" stroke="${dash ? PALE2 : INK}" stroke-width="2" stroke-linejoin="round"${dash ? ' stroke-dasharray="4 4"' : ''}/>`;
  };
  const clock = (x, y, q, from, to) => {
    const p = (a) => [x + Math.sin(a * 6.283) * q, y - Math.cos(a * 6.283) * q],
      a = p(from),
      b = p(to);
    return (
      fill(disc(x, y, q + 3), PALE) + fill(`M${x} ${y}L${r1(a[0])} ${r1(a[1])}A${q} ${q} 0 ${to - from > 0.5 ? 1 : 0} 1 ${r1(b[0])} ${r1(b[1])}z`, Y)
    );
  };
  // a cut-open shell, brass on the left
  const cut = (inside) =>
    fill('M30 18h62q8 0 8 8v20q0 8 -8 8h-62z', 'var(--panel)', 2.6) +
    fill(box(18, 15, 20, 42, 3), C.brass[0], 2.6) +
    `<path d="M25 17v38" stroke="${C.brass[1]}" stroke-width="3"/>` +
    inside;
  const bullet = (fat, c = Y) =>
    fill(box(22, 36 - fat, 40, fat * 2, 3), C.brass[0], 2.6) +
    fill(`M62 ${36 - fat}q28 2 36 ${fat}q-8 ${fat - 2} -36 ${fat}z`, c, 2.6) +
    `<path d="M29 ${38 - fat}v${fat * 2 - 4}" stroke="${C.brass[1]}" stroke-width="3"/>`;
  const rnd = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  const DRAWN = {
    // rounds
    'small-shot': () => cut(rnd(18, (i) => fill(disc(48 + (i % 6) * 8.6, 26 + Math.floor(i / 6) * 10, 3.4), Y, 1.4))),
    'heavy-load': () =>
      cut(fill(box(44, 22, 24, 28, 2), '#33383f') + rnd(6, (i) => fill(disc(77 + (i % 2) * 11, 26 + Math.floor(i / 2) * 10, 5), Y, 1.6))),
    darts: () => cut(rnd(4, (i) => fill(`M46 ${25 + i * 7.4}l5 -2.6h30l13 2.6l-13 2.6h-30z`, Y, 1.4))),
    'three-balls': () => cut(rnd(3, (i) => fill(disc(53 + i * 17.5, 36, 8.4), Y))),
    breaker: () => wall(74, 8, 30, 56) + fill(star(74, 36, 17, 8, 9), Y) + ln(22, 36, 56, 36, 5),
    'smg-hollow': () => bullet(12) + fill('M84 29q14 3 14 7q0 4 -14 7q6 -7 0 -14z', '#33383f', 2),
    'rifle-heavy-round': () => bullet(17),
    'rifle-push': () =>
      bullet(10) + `<path d="M102 20q12 16 0 32M110 13q18 23 0 46" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`,
    // rhythm: what happens to the next shot, or to the reload
    'first-shell': () => row(6, [0], 1),
    'last-shell': () => row(6, [5], 1),
    'two-at-a-time': () =>
      hull(38, 12, 14, 34, 1) +
      hull(56, 12, 14, 34, 1) +
      `<path d="M54 52v12M47 58l7 7l7 -7" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>` +
      chev(84, 30, 2, INK),
    'nearly-empty': () => row(6, [0]) + chev(52, 62, 3, INK),
    'hold-tight': () => cone(14, 36, 94, 19, 'none', 1) + cone(14, 36, 94, 7, Y) + clock(100, 58, 8, 0.5, 1),
    braced: () => man(24, 38) + cone(46, 36, 66, 19, 'none', 1) + cone(46, 36, 66, 8, Y),
    'running-shot': () => man(34, 38, 1) + fan(54, 36, 6, 17, 56, 2),
    'smg-first-rounds': () =>
      dots([
        [18, 8, 1],
        [36, 8, 1],
        [54, 8, 1],
        [72, 8, 1],
        [87, 5],
        [99, 5],
        [111, 5],
      ]),
    'smg-fast-trigger': () =>
      dots(
        [
          [14, 5],
          [40, 5],
          [66, 5],
          [92, 5],
        ],
        20,
      ) +
      dots(
        [
          [14, 6, 1],
          [32, 6, 1],
          [50, 6, 1],
          [68, 6, 1],
          [86, 6, 1],
          [104, 6, 1],
        ],
        50,
      ),
    'rifle-wide-sweet-spot': () =>
      fill('M14 28h92v18h-92z', PALE) +
      fill('M54 28h36v18h-36z', Y) +
      `<path d="M70 16v40" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
    'rifle-still': () => man(34, 38) + clock(84, 36, 18, 0, 0.62),
    'rifle-hit-pays': () => foe(34, 36, 1) + chev(56, 36, 2) + clock(94, 36, 15, 0, 0.62),
    // the shot seen from above
    'slug-gun': () => ln(26, 36, 84, 36, 7) + me(18, 36) + foe(96, 36, 1),
    'four-barrel': () =>
      rnd(4, (i) => ln(26, 21 + i * 10, i === 1 || i === 2 ? 108 : 80, 21 + i * 10, 2.4)) + me(18, 36) + foe(88, 18, 1) + foe(92, 54, 1),
    'drum-automatic': () => fan(18, 36, 8, 18.5, 92, 1.8) + me(18, 36) + foe(92, 36, 1),
    'piercing-slug': () => ln(26, 36, 112, 36, 5) + me(18, 36) + foe(62, 36, 1) + foe(92, 36, 1),
    'bursting-slug': () => ln(26, 36, 78, 36, 5) + fill(star(88, 36, 27, 16, 10), Y) + me(18, 36) + foe(80, 28) + foe(98, 46),
    'loaded-slug': () => ln(26, 36, 58, 36, 6) + fan(56, 36, 6, 22, 52, 1.8) + me(18, 36) + foe(58, 36, 1) + foe(98, 22, 1) + foe(98, 52, 1),
    'side-barrels': () =>
      ln(56, 32, 108, 32, 2.4) + ln(56, 40, 108, 40, 2.4) + ln(50, 28, 50, 6, 3.4) + ln(50, 44, 50, 66, 3.4) + me(50, 36) + foe(98, 36, 1),
    'rear-barrel': () => rnd(3, (i) => ln(66, 28 + i * 8, 106, 28 + i * 8, 2.4)) + ln(50, 36, 26, 36, 4) + me(58, 36) + foe(100, 36) + foe(20, 36, 1),
    'open-fan': () => fan(18, 36, 5, 19, 88, 3.4) + me(18, 36) + foe(100, 14) + foe(108, 36, 1) + foe(100, 58),
    'settling-drum': () => cone(82, 36, 32, 32, PALE) + cone(44, 36, 32, 20, PALE) + cone(6, 36, 32, 9, Y),
    'growing-fan': () => fan(72, 36, 3, 24, 34, 1.4, PALE) + fan(34, 36, 5, 26, 34, 1.4, PALE) + fan(-4, 36, 8, 28, 40, 1.7),
    'four-and-pause': () =>
      dots([
        [16, 7, 1],
        [32, 7, 1],
        [48, 7, 1],
        [64, 7, 1],
      ]) +
      pause(82) +
      dots([[106, 5]]),
    'long-drum': () =>
      rnd(3, (q) =>
        dots(
          Array.from({ length: 9 }, (_, i) => [12 + i * 12, 4.4, 1]),
          20 + q * 16,
        ),
      ),
    'burst-smg': () =>
      dots([
        [14, 7, 1],
        [28, 7, 1],
        [42, 7, 1],
      ]) +
      pause(56) +
      dots([
        [82, 7, 1],
        [96, 7, 1],
        [110, 7, 1],
      ]),
    'twin-smg': () => ln(26, 26, 104, 26, 3.4) + ln(26, 46, 104, 46, 3.4) + me(18, 36) + foe(94, 22, 1) + foe(94, 50, 1),
    'rolling-drum': () =>
      dots([
        [12, 6],
        [36, 6],
        [56, 6, 1],
        [72, 6, 1],
        [85, 6, 1],
        [97, 6, 1],
        [108, 6, 1],
      ]),
    'walking-wall': () => ln(26, 36, 78, 36, 4) + me(18, 36) + foe(84, 36, 1) + chev(112, 36, 2, INK, -1),
    'five-and-breathe': () =>
      dots([
        [12, 6, 1],
        [26, 6, 1],
        [40, 6, 1],
        [54, 6, 1],
        [68, 6, 1],
      ]) +
      pause(84) +
      dots([[110, 5]]),
    'third-round': () =>
      dots([
        [24, 7],
        [48, 7],
        [84, 15, 1],
      ]),
    'front-and-back': () => ln(66, 36, 106, 36, 4.4) + ln(50, 36, 14, 36, 4.4) + me(58, 36) + foe(100, 36, 1) + foe(18, 36, 1),
    'crossed-lines': () => ln(24, 18, 112, 52, 3.2) + ln(24, 54, 112, 20, 3.2) + me(16, 36) + foe(68, 36, 1),
    'piercing-rifle': () => ln(26, 36, 114, 36, 3.6) + me(18, 36) + foe(60, 36, 1) + foe(94, 36, 1),
    'two-round-rifle': () => ln(16, 24, 104, 24, 4) + ln(34, 48, 104, 48, 4) + fill('M104 16l12 8l-12 8z', Y) + fill('M104 40l12 8l-12 8z', Y),
    'charged-rifle': () => fill(disc(28, 36, 20), '#fff3b8') + fill(disc(28, 36, 12), Y) + ln(44, 36, 98, 36, 9) + foe(104, 36, 2),
    'through-the-wall': () => ln(26, 36, 96, 36, 3.6) + me(18, 36) + wall(54, 10, 14, 52) + fill(star(61, 36, 13, 6, 8), Y, 1.6) + foe(100, 36, 1),
    'gathers-force': () => ln(26, 36, 58, 36, 2.4) + ln(62, 36, 92, 36, 8) + me(18, 36) + foe(56, 36, 1) + foe(98, 36, 2),
    'second-word': () =>
      dots([
        [34, 9],
        [80, 19, 1],
      ]),
    'three-in-a-row': () => rnd(3, (i) => ln(16 + i * 14, 16 + i * 20, 102, 16 + i * 20, 3.4) + fill(`M102 ${9 + i * 20}l12 7l-12 7z`, Y)),
    'let-it-go': () =>
      fill('M12 26h96v20h-96z', PALE) +
      fill('M12 26h52v20h-52z', Y) +
      `<path d="M64 14v44M57 20l7 -8l7 8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    'keeps-its-charge': () =>
      fill(box(14, 22, 52, 28, 4), PALE, 2.6) +
      fill(box(66, 30, 7, 12, 2), PALE, 2.6) +
      rnd(3, (i) => fill(box(20 + i * 15, 27, 11, 18, 1), Y, 1.6)) +
      clock(95, 36, 14, 0, 0.98),
    // faction effects
    lightning: () => ln(26, 36, 58, 36, 4) + zig(66, 34, 96, 18, C.soviets[2]) + me(18, 36) + foe(62, 36, 1) + foe(98, 18, 1) + foe(98, 56),
    'rifle-lightning': () =>
      ln(24, 40, 46, 40, 4) +
      zig(52, 38, 74, 18, C.soviets[2]) +
      zig(76, 20, 102, 44, C.soviets[2]) +
      me(16, 40) +
      foe(48, 40, 1) +
      foe(76, 18, 1) +
      foe(102, 46, 1),
    'cold-prism': () => ln(26, 36, 74, 36, 4, '#bfeaff') + me(18, 36) + fill(star(86, 36, 20, 13, 6), '#bfeaff') + foe(86, 36),
    'rifle-prism': () =>
      ln(26, 36, 56, 36, 4, '#7fd8ff') +
      ln(60, 36, 104, 14, 3, '#7fd8ff') +
      ln(60, 36, 108, 36, 3, '#7fd8ff') +
      ln(60, 36, 104, 58, 3, '#7fd8ff') +
      me(18, 36) +
      foe(58, 36, 1) +
      foe(104, 14, 1) +
      foe(104, 58, 1),
    bounce: () =>
      wall(48, 0, 50, 12) +
      ln(26, 46, 70, 15, 3.4, C.empire[2]) +
      ln(70, 15, 98, 46, 3.4, C.empire[2]) +
      fill(star(70, 15, 8, 4, 8), Y, 1.4) +
      me(18, 50) +
      foe(100, 50, 1) +
      wall(62, 44, 10, 28),
    'rifle-bounce': () =>
      wall(30, 0, 36, 10) +
      wall(66, 62, 36, 10) +
      ln(20, 44, 46, 13, 3, C.empire[2]) +
      ln(46, 13, 82, 59, 3, C.empire[2]) +
      ln(82, 59, 104, 30, 3, C.empire[2]) +
      me(16, 48) +
      foe(106, 26, 1),
    energy: () =>
      ln(26, 36, 86, 36, 9, C.empire[2]) +
      rnd(4, (i) => `<ellipse cx="${38 + i * 13}" cy="36" rx="3.4" ry="11" fill="none" stroke="${INK}" stroke-width="2.4"/>`) +
      me(18, 36) +
      foe(96, 36, 1),
  };
  // recipes show what the two parts do together
  const push = (x, y) => chev(x, y, 2, INK);
  Object.assign(DRAWN, {
    'belt-fed': () =>
      rnd(8, (i) => hull(4 + i * 14, 20 + Math.sin(i * 0.9) * 8, 10, 28, 1)) +
      `<path d="M8 ${62}h104" stroke="${INK}" stroke-width="3" stroke-dasharray="7 5"/>`,
    'pocket-cannon': () => fill(star(40, 36, 34, 22, 11), Y) + ln(60, 36, 104, 36, 5) + me(16, 36) + foe(42, 20, 2) + foe(46, 52, 2),
    'wall-of-lead': () =>
      rnd(6, (i) => ln(26, 11 + i * 10, 74, 11 + i * 10, 2.4)) + me(16, 36) + foe(82, 20, 1) + foe(82, 52, 1) + push(98, 20) + push(98, 52),
    pincushion: () =>
      foe(82, 36) + rnd(4, (i) => ln(62 + Math.abs(i - 1.5) * 6, 14 + i * 14, 78, 24 + i * 8, 2.4)) + fill(star(30, 36, 24, 12, 10), Y) + foe(30, 36),
    'pile-driver': () => ln(22, 36, 74, 36, 5) + me(14, 36) + wall(98, 8, 16, 56) + foe(84, 36, 2) + push(48, 18),
    'hit-and-run': () => man(84, 38, 1) + hull(14, 18, 11, 26, 1) + hull(32, 26, 11, 26, 1) + hull(50, 18, 11, 26, 1),
    'door-keeper': () => man(20, 38) + clock(46, 16, 8, 0, 0.98) + ln(44, 40, 96, 40, 8) + foe(104, 40, 2),
    'first-word': () =>
      ln(26, 36, 62, 36, 5) +
      me(18, 36) +
      `<circle cx="86" cy="36" r="24" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="86" cy="36" r="24" fill="none" stroke="#e0402c" stroke-width="3.6"/>` +
      foe(86, 36, 1),
    'two-magazines': () =>
      fill('M34 8h20q0 28 8 50l-19 6q-9 -28 -9 -56z', Y, 2.6) +
      fill('M62 8h20q0 28 8 50l-19 6q-9 -28 -9 -56z', Y, 2.6) +
      fill('M32 26h54v11h-54z', '#e6ddc8', 2.4),
    'buzz-saw': () =>
      fill(star(44, 36, 30, 21, 12), Y, 2.6) +
      fill(disc(44, 36, 7), PALE, 2.4) +
      rnd(3, (i) => `<path d="M${84 + i * 12} 56q-7 -10 0 -20t0 -20" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`),
    'two-in-one-line': () => ln(26, 46, 112, 46, 3.6) + me(18, 46) + foe(56, 46, 1) + foe(88, 46, 1) + chev(48, 16, 3),
    'long-breath': () =>
      man(28, 38) +
      fill(disc(78, 36, 27), '#fff3b8') +
      fill(disc(78, 36, 16), Y) +
      `<path d="M78 24v24M70 40l8 8l8 -8" fill="none" stroke="${INK}" stroke-width="0"/>`,
  });
  DRAWN['smg-lightning'] = DRAWN.lightning;
  DRAWN['smg-cold'] = DRAWN['cold-prism'];
  // these run in time from left to right, or are guns already, so they are not turned
  const STILL = new Set(
    'first-shell last-shell two-at-a-time nearly-empty smg-first-rounds smg-fast-trigger rifle-wide-sweet-spot rifle-still rifle-hit-pays four-and-pause long-drum burst-smg rolling-drum five-and-breathe third-round second-word let-it-go keeps-its-charge belt-fed two-magazines buzz-saw hit-and-run'.split(
      ' ',
    ),
  );
  const drawn = (id) => (STILL.has(id) ? DRAWN[id]() : `<g transform="translate(120 0) scale(-1 1)">${DRAWN[id]()}</g>`);
  // cards that change the gun itself: a close-up of the pale gun with the new part in yellow
  const ZOOM = {
    shotgun: { barrel: [272, 2, 190, 114], magazine: [196, 22, 190, 114], stock: [6, 26, 180, 108], load: [120, 30, 120, 72] },
    smg: { barrel: [214, 4, 180, 108], magazine: [178, 30, 180, 108], reload: [178, 38, 180, 108], stock: [34, 24, 180, 108] },
    rifle: { reload: [94, 18, 150, 90], stock: [2, 24, 190, 114], sight: [110, 0, 170, 102] },
  };
  const picMemo = new Map();
  function pic(id) {
    if (picMemo.has(id)) return picMemo.get(id);
    const s = `<svg class="art pic" viewBox="0 0 120 72" aria-hidden="true">${inner(id)}</svg>`;
    picMemo.set(id, s);
    return s;
  }
  function inner(id) {
    if (DRAWN[id]) return drawn(id);
    // a shared card has one picture for all guns
    const of = P.get(id).of2;
    if (of && DRAWN[of]) return drawn(of);
    const p = P.get(id),
      v = id === 'short-barrel' ? [214, 4, 186, 112] : (ZOOM[p.family] || {})[p.place] || [4, 6, 482, 158],
      saw = id === 'short-barrel' ? '<path d="M160 48H76v14h84" fill="none" stroke="var(--gh2)" stroke-width="3" stroke-dasharray="7 6"/>' : '';
    return gun({ family: p.family, side: 'none', ids: [...p.needs, id] }, { hot: id, ghost: 1, view: v })
      .replace('<svg class="art ghost"', '<svg x="0" y="0" width="120" height="72" preserveAspectRatio="xMidYMid meet"')
      .replace(' role="img" aria-label=""', '')
      .replace('</svg>', saw + '</svg>');
  }

  // ---- small line symbols, 20 x 20, always next to a word
  const I = {
    damage: '<path d="M10 1.8l2 5 5.2-1.4-2.6 4.6 2.9 4.4-5.3-.7L10 18.2l-2.2-4.5-5.3.7 2.9-4.4-2.6-4.6L8 6.8z"/>',
    rate: '<path d="M2 5h9M2 10h13M2 15h7"/><path d="M15 6.6l3.4 3.4-3.4 3.4"/>',
    spread: '<path d="M2 10L17 3.6M2 10h15.5M2 10l15 6.4"/>',
    mag: '<path d="M4 3h4v14H4zM12 3h4v14h-4zM4 13h4M12 13h4"/>',
    reload: '<path d="M16.6 8A7 7 0 1 0 17 11.6"/><path d="M17.4 3v5.2h-5.2"/>',
    range: '<path d="M2 10h15M13 5.6l4.4 4.4L13 14.4M2 6v8M7 8v4"/>',
    ready: '<circle cx="10" cy="11" r="7"/><path d="M10 7v4l2.6 2M8 1.6h4"/>',
    walk: '<path d="M4.4 2h5.2v8l6.4 3q1.6.8 1.6 2.6V18H4.4z"/><path d="M4.4 14.6h13"/>',
    rule: '<path d="M10 2l2.3 5.2 5.7.5-4.3 3.8 1.3 5.6-5-3-5 3 1.300-5.600L2 7.700l5.700-.5z"/>',
    lock: '<path d="M4.4 9h11.200v8.400H4.4zM6.800 9V6.200a3.200 3.200 0 0 1 6.400 0V9"/>',
    open: '<path d="M4.400 9h11.200v8.400H4.400zM6.800 9V5.200a3.200 3.200 0 0 1 6.200-1"/>',
    yes: '<path d="M3 10.600l4.600 4.600L17 5.400"/>',
    heart: '<path d="M10 17S2.400 12.600 2.400 7.200A4 4 0 0 1 10 5.400a4 4 0 0 1 7.600 1.800C17.600 12.600 10 17 10 17z"/>',
    no: '<path d="M4.400 4.400l11.200 11.200M15.600 4.400L4.400 15.600"/>',
    play: '<path d="M5 3l12 7-12 7z"/>',
    pause: '<path d="M6 3.600v12.800M14 3.600v12.800"/>',
    full: '<path d="M7.400 2.600H2.600v4.800M12.600 2.600h4.800v4.800M7.400 17.400H2.600v-4.800M12.600 17.400h4.800v-4.800"/>',
    more: '<path d="M2 5.400h9.400M16 5.400h2M2 14.600h2M8.600 14.600H18"/><circle cx="13.700" cy="5.400" r="2.300"/><circle cx="6.300" cy="14.600" r="2.300"/>',
    dice: '<rect x="3" y="3" width="14" height="14" rx="3"/><path d="M7 7h.01M13 13h.01M10 10h.01M13 7h.01M7 13h.01"/>',
    aim: '<circle cx="10" cy="10" r="6.400"/><path d="M10 1.400v5M10 13.600v5M1.400 10h5M13.600 10h5"/>',
    out: '<path d="M10 13V2.600M5.800 6.600L10 2.400l4.200 4.200M3 12v5.400h14V12"/>',
    in: '<path d="M10 2.400V13M5.800 9L10 13.200 14.200 9M3 12v5.400h14V12"/>',
    bin: '<path d="M3 5h14M7.400 5V2.600h5.200V5M5 5l1 12.400h8L15 5"/>',
    up: '<path d="M10 17V3.600M4.600 9L10 3.600 15.400 9"/>',
    again: '<path d="M3.400 8A7 7 0 1 1 3 11.600"/><path d="M2.600 3v5.200h5.200"/>',
    open2: '<path d="M3 16V6M3 16h14V6"/>',
    // where, and what they do
    street: '<path d="M4 18L8 2M16 18L12 2M10 3v2.400M10 8.600v2.800M10 15v2.600"/>',
    door: '<path d="M1.600 18V6h5M18.400 18V6h-5M6.600 18V2.600h6.800V18"/>',
    alley: '<path d="M2 2.600h4.400v15H2zM13.600 2.600H18v15h-4.400zM10 5v10"/>',
    stand: '<circle cx="10" cy="4" r="2.400"/><path d="M10 6.400v6M10 12.400L7 18M10 12.400L13 18M6 9.400h8"/>',
    run: '<circle cx="12.600" cy="3.600" r="2.200"/><path d="M11.400 6.200L8.600 12l3.800 2-1.400 4.200M8.600 12l-2.400 2.800-3.600-.4M10.600 7.400L6.400 8.600M11 7.600l3.200 2.600 2.600-1.600"/>',
    come: '<path d="M10 2v13M4.600 10L10 15.400 15.400 10M3 18.400h14"/>',
    fight: '<path d="M2 6h9M13 6l5 0M15 3l3 3-3 3M18 14H9M7 14H2M5 11l-3 3 3 3"/>',
    shield: '<path d="M10 1.800l7 2.400v6q0 5.400 -7 8q-7 -2.600 -7 -8v-6zM6 9h8"/>',
    car: '<path d="M2 13V9.600l3-1 2.400-4h6l2.600 4 2 1V13zM2 13h16"/><circle cx="6" cy="14.400" r="2.200"/><circle cx="14" cy="14.400" r="2.200"/>',
    // sides
    none: '<circle cx="10" cy="10" r="6.600"/><circle cx="10" cy="10" r="1.600"/>',
    soviets: '<path d="M11.600 1.600L4 11.400h5L7.800 18.400 16 8.400h-5.200z" fill="currentColor"/>',
    allies: '<path d="M10 2l7.400 13.600H2.600zM10 2v13.600M10 9l7.400 6.600" />',
    empire: '<path d="M2 16L8.400 4.400 17.400 14.400"/><path d="M17.800 8.600v6.200h-6.200"/><path d="M4 2.200h9"/>',
  };
  const icon = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 20 20" aria-hidden="true">${I[n] || I.rule}</svg>`;

  const KIT = { C, Y, INK, PALE, PALE2, r1, box, disc, poly, star, bolt, guard, strap, faction, crown, wire };
  Object.assign(KIT, { ln, fill, me, foe, fan, wall, zig, dots, pause, chev, hull, row, man, cone, clock, cut, bullet, rnd });
  root.ART = { gun, sheet, pic, icon, I, C, DRAW, DRAWN, STILL, ZOOM, STAR, MORE, ADD, BADGE, SIGN, KIT };
  if (typeof module !== 'undefined') module.exports = root.ART;
})(typeof self !== 'undefined' ? self : globalThis);
