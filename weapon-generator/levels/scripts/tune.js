// Every card alone and on each variant. Prints the cards that are off +6%. node tune.js SP70|TYPE69|AMK9 [1 = print all]
const R = require('../page/rules.js'),
  C = require('../page/cards.js');
const base = C.BASE[process.argv[2] || 'SP70'],
  F = C.FAMILY[base.family];
const B = R.build(base, []);
const row = (n, g, b) => {
  const s = R.strength(g, b);
  if (Math.abs(s.all - 1.06) > 0.02 || process.argv[3])
    console.log(
      n.padEnd(34),
      Object.keys(R.WEIGHTS[base.family])
        .map((k) => s[k].toFixed(2))
        .join(' '),
      ' all',
      s.all.toFixed(3),
      ' max/shell',
      (g.dmg * g.pellets * g.lines.length).toFixed(0),
    );
};
console.log(R.times(B, base.family));
console.log('amps alone');
for (const a of F.amps) row(a.id, R.build(base, [a]), B);
for (const v of F.variants) {
  const V = R.build(base, [v]);
  console.log('\n== ' + v.id);
  row(v.id, V, B);
  for (const s of F.subs[v.id]) row('  ' + s.id, R.build(base, [v, s]), V);
  for (const a of F.amps) row('  +' + a.id, R.build(base, [v, a]), V);
}
console.log('\nrecipes');
const all = [...F.amps, ...F.variants];
for (const r of F.recipes) {
  const n = r.need.map((i) => all.find((x) => x.id === i));
  row(r.id, R.build(base, [...n, r]), R.build(base, n));
}
