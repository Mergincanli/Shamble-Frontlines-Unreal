// Mustafa's three tests (27 December 2026): is a variant still the same gun? One false answer makes it a gun of its own.
// 1 distance: measured here. 2 hold and outline from above: judged by eye, see OUTLINE. 3 damage type: no card may change it.
const R = require('../page/rules.js'),
  C = require('../page/cards.js');
const BORDER = 2; // metres a variant may take from another kind of gun, or lose of its own. A proposal, not his number.
const CLOSE = 1.03; // within 3% counts as equal
const base = { shotgun: C.BASE.SP70, smg: C.BASE.TYPE69, rifle: C.BASE.AMK9 },
  fams = Object.keys(base),
  dist = [...Array(29)].map((_, i) => i + 2),
  HP = [60, 70, 80, 90, 100, 100, 100, 100]; // the same mix as in rules.js: half of the enemies are already hurt
// What a new model adds to the gun, for everything that needs one. The grip and the body of the base gun stay.
const OUTLINE = {
  'four-barrel': 'two barrels more on each side',
  'drum-automatic': 'a round drum under the gun',
  'side-barrels': 'two barrels turn sideways',
  'rear-barrel': 'one barrel points back',
  'open-fan': 'five barrels spread like fingers',
  'bursting-slug': 'only the hit on the wall',
  'long-drum': 'a round drum under the gun',
  'twin-smg': 'a second barrel',
  'front-and-back': 'one barrel points back',
  'two-round-rifle': 'a small magazine',
  'three-in-a-row': 'a small magazine',
};
const time = (g, d) => {
  if (d > g.reach) return 99;
  let s = 0;
  for (const hp of HP) for (let k = 0; k < 2; k++) s += R.clock(g, [[d, 0]], 1, hp, 11 + k * 7, true, false, k ? 0.5 : 1).t;
  return s / HP.length / 2;
};
const plain = {};
for (const f of fams) plain[f] = dist.map((d) => time(R.build(base[f], []), d));
const owner = dist.map((_, i) => fams.slice().sort((a, b) => plain[a][i] - plain[b][i])[0]);
const span = (a) => (a.length ? (a.length > 1 ? a[0] + '-' + a.at(-1) : a[0]) + ' m' : 'nowhere');
const home = {};
for (const f of fams) home[f] = dist.filter((_, i) => owner[i] === f);
const out = [];
for (const f of fams) {
  const F = C.FAMILY[f];
  for (const v of F.variants)
    for (const s of [null, ...F.subs[v.id]]) {
      const own = s ? [v, s] : [v],
        c = s || v,
        g = R.build(base[f], own),
        t = dist.map((d) => time(g, d)),
        others = fams.filter((o) => o !== f),
        wins = dist.filter((_, i) => others.every((o) => t[i] * CLOSE < plain[o][i])),
        lost = home[f].filter((d) => !wins.includes(d) && others.some((o) => t[d - 2] > plain[o][d - 2] * CLOSE)).length,
        taken = Math.max(...others.map((o) => home[o].filter((d) => wins.includes(d)).length)),
        ops = own.flatMap((x) => x.ops || []),
        art = (c.build || []).includes('new art');
      out.push({
        id: c.id,
        family: f,
        wins: span(wins),
        taken,
        lost,
        distance: taken <= BORDER && lost <= BORDER && lost < home[f].length,
        outline: !art || !!OUTLINE[c.id],
        damage: !ops.some((o) => /type/i.test(o[0])),
      });
    }
}
if (require.main === module) print();
function print() {
  console.log('Plain guns are quickest at:', fams.map((f) => f + ' ' + span(home[f])).join(', '));
  for (const r of out)
    console.log(
      r.distance && r.outline && r.damage ? 'same gun ' : 'OWN GUN  ',
      r.id.padEnd(18),
      ('quickest at ' + r.wins).padEnd(24),
      ('takes ' + r.taken + ' m, loses ' + r.lost + ' m').padEnd(24),
      OUTLINE[r.id] || '',
    );
  console.log(pass(), 'of', out.length, 'pass all three tests');
}
function pass() {
  return out.filter((r) => r.distance && r.outline && r.damage).length;
}
module.exports = { out, home, BORDER, pass };
