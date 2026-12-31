// How much luck does each way of drawing cards leave? 20,000 guns each. Needs tables/builds_shotgun.json (builds.js). Writes tables/luck.json
const R = require('../page/rules.js'),
  C = require('../page/cards.js'),
  D = require('../page/draft.js');
const F = C.FAMILY.shotgun,
  N = 20000,
  out = {};
const table = new Map(require('../tables/builds_shotgun.json').map((r) => [r.ids.slice().sort().join('+'), r.all]));
const val = (ids) => table.get(ids.slice().sort().join('+'));
const pct = (a, p) => a[Math.floor(p * (a.length - 1))];
// 1. you want one variant and one sub-variant: how often do you get them, in the three ways
for (const way of ['tree', 'draft', 'mix']) {
  let v3 = 0,
    v = 0,
    s = 0,
    rec = 0,
    early = 0;
  const seen = new Set();
  const rand = R.rng(7);
  for (let n = 0; n < N; n++) {
    const want = F.variants[n % 3],
      sub = F.subs[want.id][((n / 3) | 0) % 3],
      own = [];
    for (let L = 2; L <= 5; L++) {
      const cards = D.offer(way, 'shotgun', own, L, rand);
      let pick =
        cards.find((c) => c.id === want.id) ||
        cards.find((c) => c.id === sub.id && own.includes(want.id)) ||
        cards.find((c) => c.kind === 'amp') ||
        cards[Math.floor(rand() * cards.length)];
      own.push(pick.id);
      if (L === 3 && own.includes(want.id)) v3++;
    }
    if (own.includes(want.id)) v++;
    if (own.includes(sub.id)) s++;
    if (D.recipes('shotgun', own).length) rec++;
    seen.add(own.slice().sort().join('+'));
  }
  out[way] = { variantByLevel3: v3 / N, variantEver: v / N, sub: s / N, recipeByChance: rec / N, different: seen.size };
}
// 2. the missing half: how often does a player who wants a recipe get one
out.recipe = {};
for (const help of [1, 2, 3, 4, 6]) {
  let rec = 0;
  const rand = R.rng(11);
  for (let n = 0; n < N; n++) {
    const own = [];
    for (let L = 2; L <= 5; L++) {
      const cards = D.offer('mix', 'shotgun', own, L, rand, help);
      // takes a card that opens a recipe, then the card that finishes it
      const done = cards.find((c) => D.recipes('shotgun', [...own, c.id]).length),
        opens = cards.find((c) => c.kind === 'amp' && F.recipes.some((r) => r.need.includes(c.id)));
      own.push((done || opens || cards[0]).id);
    }
    if (D.recipes('shotgun', own).length) rec++;
  }
  out.recipe[help] = rec / N;
}
// 3. how much stronger does a lucky player get? Same skill, same variant and sub-variant, only the random cards differ. You always take the strongest card you see.
const spread = (gain) => {
  const rand = R.rng(3),
    a = [];
  for (let n = 0; n < N; n++) a.push(gain(rand));
  a.sort((x, y) => x - y);
  const lo = pct(a, 0.05),
    hi = pct(a, 0.95);
  return { low: lo, high: hi, win: 1 / (1 + Math.pow(lo / hi, 2.4)) };
};
let ampMean = {},
  mean = {};
{
  const acc = {},
    ms = {};
  for (const [k, v] of table) {
    const ids = k.split('+');
    const s = ids.find((i) =>
      Object.values(F.subs)
        .flat()
        .some((x) => x.id === i),
    );
    if (!s) continue;
    (ms[s] = ms[s] || []).push(v);
    for (const i of ids) if (F.amps.some((a) => a.id === i)) (acc[i + '|' + s] = acc[i + '|' + s] || []).push(v);
  }
  const av = (a) => a.reduce((x, y) => x + y) / a.length;
  for (const k in acc) ampMean[k] = av(acc[k]);
  for (const k in ms) mean[k] = av(ms[k]);
}
out.equal = spread((rand) => {
  const v = F.variants[Math.floor(rand() * 3)],
    s = F.subs[v.id][Math.floor(rand() * 3)],
    m = mean[s.id];
  const own = [];
  let c = D.offer('mix', 'shotgun', own, 2, rand);
  // best first card, then the best second card, judged on the finished gun
  let best = 0;
  const pickBest = (own, cards, rest) => cards.map((k) => [k, Math.max(...rest(own.concat(k.id)))]).sort((x, y) => y[1] - x[1])[0][0];
  const one = c.map((k) => [k, avgAmp(k.id, s.id)]).sort((x, y) => y[1] - x[1])[0][0];
  own.push(one.id, v.id);
  c = D.offer('mix', 'shotgun', own, 4, rand);
  const f = c
    .map((k) => {
      const ids = [...own, k.id, s.id],
        rs = D.recipes('shotgun', ids);
      return rs.length ? Math.max(...rs.map((r) => val([...ids, r.id]))) : val(ids);
    })
    .sort((x, y) => y - x)[0];
  return f / m;
});
function avgAmp(a, s) {
  return ampMean[a + '|' + s] || 1;
}
// the same two random cards, but with a rarity ladder on top: common 1 step, rare 2, epic 4 (60, 30 and 10 in a hundred), you take the biggest of three
const step = 0.06,
  roll = (r) => {
    const x = r();
    return x < 0.6 ? 1 : x < 0.9 ? 2 : 4;
  };
out.rarity = spread((rand) => {
  let s = 1;
  for (let k = 0; k < 2; k++) s *= 1 + step * Math.max(roll(rand), roll(rand), roll(rand));
  return s;
});
out.rarityAll = spread((rand) => {
  let s = 1;
  for (let k = 0; k < 4; k++) s *= 1 + step * roll(rand);
  return s;
});
console.log(JSON.stringify(out, (k, v) => (typeof v === 'number' ? +v.toFixed(3) : v), 1));
require('fs').writeFileSync(__dirname + '/../tables/luck.json', JSON.stringify(out));
// one reroll a gun: you use it when nothing on the table is above average for the gun you are building
const withReroll = (rand, rr) => {
  const v = F.variants[Math.floor(rand() * 3)],
    s = F.subs[v.id][Math.floor(rand() * 3)],
    m = mean[s.id],
    own = [];
  const full = (own, k) => {
    const ids = [...own, k.id, s.id],
      rs = D.recipes('shotgun', ids);
    return rs.length ? Math.max(...rs.map((r) => val([...ids, r.id]))) : val(ids);
  };
  const top = (cs, f) => cs.map((k) => [k, f(k)]).sort((x, y) => y[1] - x[1])[0];
  let left = rr;
  let a = top(D.offer('mix', 'shotgun', own, 2, rand), (k) => avgAmp(k.id, s.id));
  if (left && a[1] < m) {
    left--;
    a = top(D.offer('mix', 'shotgun', own, 2, rand), (k) => avgAmp(k.id, s.id));
  }
  own.push(a[0].id, v.id);
  let b = top(D.offer('mix', 'shotgun', own, 4, rand), (k) => full(own, k));
  if (left && b[1] < m * 1.03) {
    left--;
    b = top(D.offer('mix', 'shotgun', own, 4, rand), (k) => full(own, k));
  }
  return b[1] / m;
};
out.reroll = spread((r) => withReroll(r, 1));
out.noReroll = spread((r) => withReroll(r, 0));
const rnd = (rand) => {
  const v = F.variants[Math.floor(rand() * 3)],
    s = F.subs[v.id][Math.floor(rand() * 3)],
    own = [];
  const t = (c) => c[Math.floor(rand() * c.length)];
  own.push(t(D.offer('mix', 'shotgun', own, 2, rand)).id, v.id);
  own.push(t(D.offer('mix', 'shotgun', own, 4, rand)).id, s.id);
  const rs = D.recipes('shotgun', own);
  return (rs.length ? val([...own, rs[0].id]) : val(own)) / mean[s.id];
};
out.blind = spread(rnd);
// chance to see one wanted small step
{
  let k = 0;
  const rand = R.rng(5),
    N2 = 20000;
  for (let n = 0; n < N2; n++) {
    const want = F.amps[n % F.amps.length].id,
      own = [];
    let hit = false;
    for (const L of [2, 3, 4]) {
      const c = D.offer('mix', 'shotgun', own, L, rand);
      const w = c.find((x) => x.id === want);
      if (w) hit = true;
      own.push((w || c[Math.floor(rand() * 3)]).id);
    }
    if (hit) k++;
  }
  out.wantedAmp = k / N2;
}
console.log(JSON.stringify({ reroll: out.reroll, noReroll: out.noReroll, blind: out.blind, wantedAmp: out.wantedAmp }));
require('fs').writeFileSync(__dirname + '/../tables/luck.json', JSON.stringify(out));
