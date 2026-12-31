// The Tier 2 shotgun with each faction effect, next to its own body and to the plain Tier 1 gun
const R = require('../page/rules.js'),
  C = require('../page/cards.js');
const F = C.FAMILY.shotgun,
  b1 = C.BASE.SP70,
  b2 = C.BASE.T2SHOT,
  P1 = R.build(b1, []),
  P2 = R.build(b2, []);
const f = (s) =>
  s.all.toFixed(3) +
  ' [' +
  Object.keys(R.WEIGHTS.shotgun)
    .map((k) => s[k].toFixed(2))
    .join(' ') +
  ']';
console.log('T2 body vs T1 plain', f(R.strength(P2, P1)));
for (const k in C.FACTIONS) {
  const e = C.FACTIONS[k].effect;
  console.log(k, 'vs T2 body', f(R.strength(R.build(b2, [e]), P2)), ' vs T1', R.strength(R.build(b2, [e]), P1).all.toFixed(2));
  for (const v of F.variants)
    console.log(
      '   ',
      v.id.padEnd(16),
      'effect',
      f(R.strength(R.build(b2, [v, e]), R.build(b2, [v]))),
      ' vs T1 plain',
      R.strength(R.build(b2, [v, e]), P1).all.toFixed(2),
    );
}
