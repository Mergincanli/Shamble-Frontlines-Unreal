// every full shotgun build: how strong, and does it break a hard rule
const R = require('../page/rules.js'),
  C = require('../page/cards.js'),
  fs = require('fs');
const fam = process.argv[2] || 'shotgun',
  base = { shotgun: C.BASE.SP70, smg: C.BASE.TYPE69, rifle: C.BASE.AMK9 }[fam],
  F = C.FAMILY[fam],
  P = R.build(base, []);
const lv = { 1: [], 2: [], 3: [], 4: [], 5: [] },
  rows = [];
const rec = (ps) => F.recipes.filter((r) => r.need.every((n) => ps.some((p) => p.id === n)));
const one = (L, ps) => {
  const rs = rec(ps),
    opts = rs.length ? rs.map((r) => [...ps, r]) : [ps];
  for (const q of opts) {
    const g = R.build(base, q),
      s = R.strength(g, P);
    const row = { L, ids: q.map((x) => x.id), all: s.all, g, s, rec: rs.length };
    rows.push(row);
    lv[L].push(row);
  }
};
for (const a of F.amps) one(2, [a]);
for (const v of F.variants) for (const a of F.amps) one(3, [a, v]);
for (const v of F.variants)
  for (let i = 0; i < F.amps.length; i++)
    for (let j = i + 1; j < F.amps.length; j++) {
      if (F.amps[i].place === F.amps[j].place) continue;
      const p = [F.amps[i], v, F.amps[j]];
      one(4, p);
      for (const s of F.subs[v.id]) one(5, [...p, s]);
    }
const q = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
for (const L in lv) {
  const a = lv[L].map((r) => r.all).sort((x, y) => x - y);
  if (a.length)
    console.log(
      'L' + L,
      'n',
      a.length,
      'min',
      a[0].toFixed(2),
      '10%',
      q(a, 0.1).toFixed(2),
      'median',
      q(a, 0.5).toFixed(2),
      '90%',
      q(a, 0.9).toFixed(2),
      'max',
      a.at(-1).toFixed(2),
    );
}
const five = lv[5].sort((x, y) => y.all - x.all);
const hi = five.filter((r) => r.all > 1.42),
  lo = five.filter((r) => r.all < 0.98);
console.log('above 1.42:', hi.length, ' below .98:', lo.length);
const cnt = (a) => {
  const m = {};
  a.forEach((r) => {
    for (let i = 0; i < r.ids.length; i++)
      for (let j = i + 1; j < r.ids.length; j++) {
        const k = [r.ids[i], r.ids[j]].sort().join('+');
        m[k] = (m[k] || 0) + 1;
      }
  });
  return Object.entries(m)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 14)
    .map((x) => x.join(' '))
    .join(', ');
};
console.log('HI', cnt(hi));
console.log('LO', cnt(lo));
console.log('strongest');
five.slice(0, 8).forEach((r) => console.log(r.all.toFixed(2), r.ids.join(' + ')));
console.log('weakest');
five.slice(-8).forEach((r) => console.log(r.all.toFixed(2), r.ids.join(' + ')));
// per card: average of the builds that hold it
const by = {};
five.forEach((r) => r.ids.forEach((i) => (by[i] = by[i] || []).push(r.all)));
console.log(
  Object.entries(by)
    .map(([k, v]) => [k, v.reduce((a, b) => a + b) / v.length])
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => k + ' ' + v.toFixed(2))
    .join(', '),
);
fs.writeFileSync(__dirname + '/../tables/builds_' + fam + '.json', JSON.stringify(rows.map((r) => ({ L: r.L, ids: r.ids, all: +r.all.toFixed(4) }))));
module.exports = { rows, lv };
