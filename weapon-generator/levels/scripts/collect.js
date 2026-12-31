// collects every result the page shows into one file
const fs = require('fs'),
  R = require('../page/rules.js'),
  C = require('../page/cards.js'),
  D = require('../page/draft.js'),
  M = require('../page/match.js'),
  T3 = require('./three_tests.js');
const pace = JSON.parse(fs.readFileSync(__dirname + '/../tables/match.json')),
  luck = JSON.parse(fs.readFileSync(__dirname + '/../tables/luck.json')),
  en = JSON.parse(fs.readFileSync(__dirname + '/../tables/builds_shotgun.json'));
const five = en
    .filter((r) => r.L === 5)
    .map((r) => r.all)
    .sort((a, b) => a - b),
  q = (p) => five[Math.floor(p * (five.length - 1))];
const bins = [];
for (let x = 0.85; x < 1.5; x += 0.05) bins.push([+x.toFixed(2), five.filter((v) => v >= x - 1e-9 && v < x + 0.05 - 1e-9).length]);
const P = R.build(C.BASE.SP70, []),
  P2 = C.BASE.T2SHOT,
  fresh = {};
for (const k in C.FACTIONS) fresh[k] = +R.strength(R.build(P2, [C.FACTIONS[k].effect]), P).all.toFixed(3);
const t2 = Object.values(fresh).reduce((a, b) => a + b) / 3;
const T = C.FAMILY.shotgun,
  dist = [2, 5, 7, 10, 13, 16, 20],
  k = (g, d) => +(R.kill(g, d) + g.raise).toFixed(1);
const ttk = [
  ['SP-70, plain', R.build(C.BASE.SP70, [])],
  ...T.variants.map((v) => [v.name, R.build(C.BASE.SP70, [v])]),
  ['TYPE-69', R.build(C.BASE.TYPE69, [])],
  ['AMK-9', R.build(C.BASE.AMK9, [])],
].map(([n, g]) => [n, dist.map((d) => k(g, d))]);
// hard rules, counted over every finished gun
const amk = R.build(C.BASE.AMK9, []),
  fin = en.filter((r) => r.L === 5),
  all = (id) => D.find('shotgun', id);
let one = 0,
  far = 0,
  lines = 0,
  maxLines = 0,
  anti = 0;
for (const r of fin) {
  const g = R.build(C.BASE.SP70, r.ids.map(all));
  for (const x of [g, ...g.modes.flatMap((m) => [m.a, m.b].filter(Boolean))]) {
    const f = [{ x: 3, y: 0, hp: 1000 }];
    R.pull(x, 0, f, { fresh: true, left: x.eat, run: 0, still: true }, R.rng(3));
    if (1000 - f[0].hp >= 100) one++;
  }
  if (k(g, 18) < k(amk, 18) || k(g, 20) < k(amk, 20)) far++;
  const n = g.lines.reduce((s, l) => s + Math.max(1, Math.round(g.pellets * (l[2] || 1))), 0);
  maxLines = Math.max(maxLines, n);
}
const cardMean = {};
for (const r of fin) for (const i of r.ids) (cardMean[i] = cardMean[i] || []).push(r.all);
for (const i in cardMean) cardMean[i] = +(cardMean[i].reduce((a, b) => a + b) / cardMean[i].length).toFixed(3);
const slim = (o) => Object.fromEntries(Object.entries(o).map(([m, g]) => [m, g]));
const out = {
  n: five.length,
  q: { lo: q(0), p10: q(0.1), mid: q(0.5), p90: q(0.9), hi: q(1) },
  bins,
  fresh,
  t2: +t2.toFixed(3),
  above: +(five.filter((v) => v > t2).length / five.length).toFixed(3),
  dist,
  ttk,
  checks: { one, far, maxLines },
  tests: { n: T3.out.length, pass: T3.pass(), border: T3.BORDER, slug: T3.out.find((r) => r.id === 'slug-gun').taken },
  cardMean,
  luck,
  pace: { modes: slim(pace.modes), speed: slim(pace.speed), sure: slim(pace.sure) },
};
fs.writeFileSync(
  __dirname + '/../page/results.js',
  '// made by scripts/collect.js, do not edit by hand\nglobalThis.RESULTS=' + JSON.stringify(out) + ';\n',
);
console.log(out.n, out.q, out.t2, 'above', out.above, out.checks, fs.statSync(__dirname + '/../page/results.js').size);
console.log(ttk.map((r) => r.join(' ')).join('\n'));
