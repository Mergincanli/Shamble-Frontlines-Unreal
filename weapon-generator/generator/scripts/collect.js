// Puts the rows of check.js and the games of play.js together in one file the page can read. Usage: node collect.js <folder of check.js> <file of play.js>
const fs = require('fs'),
  path = require('path');
const K = require('../page/check.js'),
  P = require('../page/parts.js'),
  R = require('../../levels/page/rules.js'),
  { pack, unpack } = require('../page/tested.js');
const [dir, file] = process.argv.slice(2),
  played = JSON.parse(fs.readFileSync(file)),
  r3 = (x) => Math.round(x * 1000) / 1000,
  key = (g) => g.family + '-' + g.side + ':' + g.ids.join('+'),
  plain = {};
for (const p of played) if (!p.ids.length) plain[p.family + '-' + p.side] = p;
const play = {};
for (const p of played) {
  const b = plain[p.family + '-' + p.side],
    group = (q, m) => Object.entries(q.by).reduce((s, [k, v]) => s + (k.endsWith(m) ? v / 3 : 0), 0);
  play[key(p)] = [r3(p.score / b.score), ...['stand', 'run', 'come'].map((m) => r3(group(p, m)))];
}
const count = { above: 0, below: 0, broke: 0 };
const out = { guns: 0, sets: {}, play, base: {} };
for (const family in P.FAMILY)
  for (const side in P.SIDES) {
    const rows = JSON.parse(fs.readFileSync(path.join(dir, family + '-' + side + '.json'))),
      z = K.sum(family, side, rows),
      code = (r) => P.code({ family, side, ids: r.ids });
    out.guns += rows.length;
    const byCost = rows.slice().sort((a, b) => b.cost.frame - a.cost.frame);
    out.sets[family + '-' + side] = {
      n: rows.length,
      ...pack(rows), // tested.js unpacks it again
      levels: Object.fromEntries(Object.entries(z.levels).map(([l, q]) => [l, Object.fromEntries(Object.entries(q).map(([k, v]) => [k, r3(v)]))])),
      better: z.better.map((b) => ({ ...b, wins: r3(b.wins), every: r3(b.every), by: r3(b.by) })),
      picks: Object.fromEntries(Object.entries(z.picks).map(([k, p]) => [k, [r3(p.mean), r3(p.best), p.for]])),
      strong: z.strong.map((p) => ({ a: p.a, b: p.b, n: p.n, more: r3(p.more), over: r3(p.over) })),
      worth: Object.fromEntries(Object.entries(z.worth).map(([k, v]) => [k, r3(v)])),
      cost: {
        plain: rows[0].cost,
        mid: K.mid(rows.map((r) => r.cost.frame)),
        top: byCost.slice(0, 8).map((r) => [code(r), r.cost]),
        over: rows.filter((r) => r.cost.frame > K.LIMIT.budget).length,
      },
    };
    const S = out.sets[family + '-' + side];
    for (const c of [S.cost.plain, ...S.cost.top.map((t) => t[1])]) for (const k in c) c[k] = r3(c[k]);
    S.cost.mid = r3(S.cost.mid);
    // is what comes out the same as what went in?
    const back = JSON.parse(JSON.stringify(S));
    unpack(back, family, side);
    if (!rows.every((r, i) => Math.min(4095, Math.round(r.all * 1000)) === back.all[i])) throw new Error('strength of ' + family + ' ' + side);
    for (const k of new Set([...Object.keys(z.bad), ...Object.keys(back.bad)]))
      if ((z.bad[k] || []).map(code).join() !== (back.bad[k] || []).map((r) => r[0]).join())
        throw new Error('rule ' + k + ' of ' + family + ' ' + side);
    count.above += back.above.length;
    count.below += back.below.length;
    count.broke += rows.filter((r) => r.bad).length;
    for (const k in z.bad) count[k] = (count[k] || 0) + z.bad[k].length;
  }
// how strong a fresh Tier 2 gun is next to the plain Tier 1 gun, counted and played
for (const family in P.FAMILY)
  for (const side in P.SIDES) {
    const g = (s) => P.build({ family, side: s, ids: [] });
    out.base[family + '-' + side] = [r3(R.strength(g(side), g('none')).all), r3(plain[family + '-' + side].score / plain[family + '-none'].score)];
  }
// what a faction effect is worth: the Tier 2 gun with it against the same gun without it
out.faction = {};
for (const p of P.PARTS)
  if (p.kind === 'faction') {
    const b = P.BASES[p.family][2];
    out.faction[p.id] = r3(R.strength(R.build(b, [p]), R.build(b, [])).all - 1);
  }
// what a recipe adds on top of its two parts: the same guns with and without it, counted, and once played
out.recipes = {};
for (const p of P.PARTS)
  if (p.kind === 'recipe') {
    const b = P.build({ family: p.family, side: 'none', ids: [] }),
      list = K.every(p.family).filter((ids) => ids.includes(p.id));
    let sum = 0,
      n = 0;
    for (let i = 0; i < list.length; i += Math.ceil(list.length / 24)) {
      const without = P.build({ family: p.family, side: 'none', ids: list[i].filter((x) => x !== p.id) });
      sum += Math.log(R.strength(P.build({ family: p.family, side: 'none', ids: list[i] }), b).all / R.strength(without, b).all);
      n++;
    }
    const at = `${p.family}-none:${p.needs.join('+')}`;
    out.recipes[p.id] = [r3(Math.exp(sum / n) - 1), r3(play[at + '+' + p.id][0] / play[at][0] - 1)];
  }
fs.writeFileSync(
  path.join(__dirname, '../page/results.js'),
  '// Made by scripts/collect.js\n(typeof self !== "undefined" ? self : globalThis).TESTED = ' + JSON.stringify(out) + ';\n',
);
console.log(out.guns, 'guns,', Object.keys(play).length, 'played,', fs.statSync(path.join(__dirname, '../page/results.js')).size, 'bytes');
console.log(JSON.stringify(count));
