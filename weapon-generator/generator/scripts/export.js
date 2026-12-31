// Writes the tables for Unreal to tables/, then builds every gun again from nothing but those tables and compares them with the generator.
// Usage: node export.js [write | family …]. Nothing = both. With families it only checks those, so four can run side by side.
const fs = require('fs'),
  path = require('path');
require('../page/results.js');
const X = require('../page/export.js'),
  P = require('../page/parts.js'),
  Q = require('../page/roll.js'),
  K = require('../page/check.js');
const only = process.argv.slice(2),
  writes = !only.length || only.includes('write');
const dir = path.join(__dirname, '../tables'),
  put = (n, rows, both = true) => {
    if (!writes) return;
    fs.writeFileSync(path.join(dir, n + '.json'), JSON.stringify(rows, null, 1) + '\n');
    if (both) fs.writeFileSync(path.join(dir, n + '.csv'), X.csv(rows));
    console.log(n, rows.length);
  };
{
  // two numbers with one name would overwrite each other in Unreal
  const seen = Object.values(X.NUM).flatMap((n) => n[0]),
    twice = seen.filter((n, i) => seen.indexOf(n) !== i);
  if (twice.length) throw new Error('two numbers with the same name: ' + twice);
}
fs.mkdirSync(dir, { recursive: true });
const { changes, barrels } = X.changes();
put('DT_WeaponParts', X.parts());
put('DT_WeaponPartChanges', changes);
put('DT_WeaponPartBarrels', barrels);
put('DT_WeaponLevels', X.levels());
put('WeaponTier1Rows', X.tier1(), false);
put('WeaponTier2Rows', X.tier2(), false);
const guns = [];
for (const family in P.FAMILY)
  for (const side in P.SIDES) for (let i = 0; i < 5; i++) guns.push(Q.roll({ seed: 100 + i * 31, family, side, level: 1 + i }));
put('WeaponBuildChecks', X.checks(guns), false);
put('WeaponStreamChecks', X.streams(), false);

// ---- the way Unreal will do it: base row, the rows of its parts, one fixed order
const read = (n) => JSON.parse(fs.readFileSync(path.join(dir, n + '.json'))),
  T = { parts: read('DT_WeaponParts'), ch: read('DT_WeaponPartChanges'), ba: read('DT_WeaponPartBarrels'), two: read('WeaponTier2Rows') };
const RANK = { Variant: 0, Amp: 1, SubVariant: 2, FactionEffect: 3, Recipe: 4 },
  ORDER = { Set: 0, Add: 1, Multiply: 2, AtMost: 3, AtLeast: 4 };
const START = X.numbers(require('../../levels/page/rules.js').DEF),
  ZERO = Object.fromEntries(Object.keys(START).map((k) => [k, 0])); // the check file leaves out what is 0
function finish(baseRow, nos, when, chamber = 0) {
  const two = T.two.find((r) => r.Name === baseRow),
    scale = two ? two.SetScale : {},
    base = Object.values(P.BASES)
      .flatMap((b) => Object.values(b))
      .find((b) => b.id === baseRow),
    n = { ...START, ...X.numbers({ lines: [[0, 0]], ...base }) },
    // the Joker: the amp its recipe misses counts as a part too
    part = (x) => T.parts.find((p) => p.PartNumber === x),
    recipe = nos.map(part).find((p) => p.Kind === 'Recipe'),
    all = recipe && nos.some((x) => part(x).StandsInForAmp) ? [...new Set([...nos, ...recipe.NeedsPartNumbers])] : nos,
    ps = all.map(part).sort((a, b) => RANK[a.Kind] - RANK[b.Kind] || (a.Name < b.Name ? -1 : 1)),
    v = (ps.find((p) => p.Kind === 'Variant') || {}).PartNumber || 0,
    sub = (ps.find((p) => p.Kind === 'SubVariant') || {}).PartNumber || 0;
  const rows = [];
  let wheel = []; // the chamber of the last part that brings a wheel
  for (const p of ps) {
    const mine = T.ch.filter((c) => c.PartNumber === p.PartNumber),
      every = T.ba.filter((c) => c.PartNumber === p.PartNumber),
      bars = every.filter((c) => !c.ChamberIndex),
      on = [sub, v].find((x) => x && [...mine, ...bars].some((c) => c.OnVariantNumber === x)) || 0;
    rows.push(...mine.filter((c) => !c.ChamberIndex && c.OnVariantNumber === on && (c.When === 'Always' || c.When === when)));
    if (chamber && mine.some((c) => c.WeaponNumber === 'ChamberCount')) wheel = [...mine, ...every].filter((c) => c.ChamberIndex === chamber);
    const b = bars.filter((c) => c.OnVariantNumber === on);
    if (b.length) n.Barrels = b.map(({ TurnDeg, OffsetCm, PelletShare, DamageShare }) => ({ TurnDeg, OffsetCm, PelletShare, DamageShare }));
  }
  const wb = wheel.filter((c) => 'BarrelIndex' in c);
  if (wb.length) n.Barrels = wb.map(({ TurnDeg, OffsetCm, PelletShare, DamageShare }) => ({ TurnDeg, OffsetCm, PelletShare, DamageShare }));
  rows.push(...wheel.filter((c) => !('BarrelIndex' in c)));
  if (chamber) rows.push({ WeaponNumber: 'ChamberCount', How: 'Multiply', Amount: 0, When: 'Always' });
  rows.sort((a, b) => (a.When !== 'Always') - (b.When !== 'Always')).sort((a, b) => ORDER[a.How] - ORDER[b.How]);
  for (const c of rows) {
    const k = c.WeaponNumber;
    if (k === 'None') continue;
    if (c.How === 'Set') n[k] = k in scale ? (k === 'MagazineSize' ? Math.round(c.Amount * scale[k]) : c.Amount * scale[k]) : c.Amount;
    if (c.How === 'Add') n[k] += c.Amount;
    if (c.How === 'Multiply') n[k] *= c.Amount;
    if (c.How === 'AtMost') n[k] = Math.min(n[k], c.Amount);
    if (c.How === 'AtLeast') n[k] = Math.max(n[k], c.Amount);
  }
  n.MagazineSize = Math.max(n.AmmoPerPull, Math.round(n.MagazineSize));
  const whole = Math.max(1, Math.round(n.PelletCount));
  n.PelletDamage *= n.PelletCount / whole;
  n.PelletCount = whole;
  return n;
}
let wrong = 0,
  done = 0;
const same = (code, a, b) => {
  done++;
  for (const k in b)
    if (k === 'Barrels' ? JSON.stringify(a[k]) !== JSON.stringify(b[k]) : Math.abs(a[k] - b[k]) > 2e-3 * Math.max(1, Math.abs(b[k]))) {
      if (wrong++ < 12) console.log('DIFFERENT', code, k, a[k], b[k]);
    }
};
for (const c of read('WeaponBuildChecks'))
  for (const w of ['Always', 'Standing', 'Moving', 'Holding'])
    if (c[w]) same(c.BaseRow + '-' + c.PartNumbers.join('-'), finish(c.BaseRow, c.PartNumbers, w), { ...ZERO, ...c[w] });
// and every legal gun, not only those
for (const family in P.FAMILY)
  if (!only.length || only.includes(family))
    for (const side in P.SIDES)
      for (const ids of K.every(family)) {
        const code = P.code({ family, side, ids }).split('-'),
          g = P.build({ family, side, ids });
        same(code.join('-'), finish(code[0], code.slice(1).map(Number), 'Always'), X.numbers(g));
        if (g.loads)
          g.loads.forEach((q, i) =>
            same(code.join('-') + ' chamber ' + (i + 1), finish(code[0], code.slice(1).map(Number), 'Always', i + 1), X.numbers(q)),
          );
      }
console.log(done, 'guns built from the tables alone,', wrong, 'different');
process.exitCode = wrong ? 1 : 0;
