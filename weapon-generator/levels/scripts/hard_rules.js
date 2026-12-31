// Seconds to kill at every distance, and every finished shotgun that would break a hard rule (one-pull kill, beating the rifle far away, too many lines)
const R = require('../page/rules.js'),
  C = require('../page/cards.js');
const { rows } = (() => {
  const l = console.log;
  console.log = () => {};
  const m = require('./builds.js');
  console.log = l;
  return m;
})();
const A = R.build(C.BASE.AMK9, []),
  T = R.build(C.BASE.TYPE69, []);
const k = (g, d) => R.kill(g, d) + g.raise;
const dist = [3, 5, 8, 10, 12, 14, 15, 16, 17, 18, 20];
const line = (n, g) => console.log(n.padEnd(16), dist.map((d) => (d > g.reach ? '-' : k(g, d).toFixed(2)).padStart(5)).join(' '));
console.log(''.padEnd(16), dist.map((d) => (d + 'm').padStart(5)).join(' '));
line('AMK-9', A);
line('TYPE-69', T);
line('SP-70', R.build(C.BASE.SP70, []));
for (const v of C.FAMILY.shotgun.variants) line(v.id, R.build(C.BASE.SP70, [v]));
const five = rows.filter((r) => r.L === 5);
let worst = {};
const amk = {};
for (const d of [15, 16, 17, 18, 20]) {
  amk[d] = k(A, d);
  const w = five.filter((r) => r.ids.includes('slug-gun') && k(r.g, d) < amk[d]);
  console.log(
    'slug builds that beat the AMK-9 at',
    d,
    'm:',
    w.length,
    'of',
    five.filter((r) => r.ids.includes('slug-gun')).length,
    w.slice(0, 3).map((r) => r.ids.join('+')),
  );
}
for (const d of [15, 18, 20]) {
  const w = five.filter((r) => !r.ids.includes('slug-gun') && d <= r.g.reach && k(r.g, d) < amk[d]);
  console.log(
    'other builds that beat the AMK-9 at',
    d,
    'm:',
    w.length,
    w.slice(0, 4).map((r) => r.ids.join('+')),
  );
}
// one pull at 3 m on one healthy soldier
let m = 0,
  who;
for (const r of rows) {
  for (const g of [r.g, ...r.g.modes.flatMap((x) => [x.a, x.b].filter(Boolean))]) {
    const f = [{ x: 3, y: 0, hp: 1000 }];
    const o = R.pull(g, 0, f, { fresh: true, left: g.eat, run: 0, still: true }, R.rng(3));
    const d = 1000 - f[0].hp;
    if (d >= 100 && r.ids.some((i) => C.FAMILY.shotgun.variants.some((v) => v.id === i)) && d > m) {
      m = d;
      who = r.ids;
    }
  }
}
console.log('strongest single pull of a forked gun at 3 m', m.toFixed(1), who);
const tr = (g) => g.lines.reduce((s, l) => s + Math.round(g.pellets * (l[2] || 1)), 0);
const t = five.map((r) => [tr(r.g), r.ids]).sort((a, b) => b[0] - a[0]);
console.log('most lines a pull', t[0], 'over 20:', t.filter((x) => x[0] > 20).length);
