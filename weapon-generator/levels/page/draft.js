// Which cards you see. Luck decides the cards on the table and never how strong a card is.
(function (root) {
  const R = root.RULES || require('./rules.js'),
    C = root.CARDS || require('./cards.js');
  const HELP = 3; // the missing half of a recipe is this much more likely to show up
  // the fixed tree always lays out the same three cards at every level
  const TREE = {
    shotgun: { 2: ['tight-barrel', 'short-barrel', 'big-magazine'], 4: ['two-at-a-time', 'heavy-load', 'running-shot'] },
    smg: { 2: ['smg-long-magazine', 'smg-short-barrel', 'smg-hollow'], 4: ['smg-quick-change', 'smg-fast-trigger', 'smg-light-frame'] },
    rifle: { 2: ['rifle-quick-hands', 'rifle-light', 'rifle-heavy-round'], 4: ['rifle-hit-pays', 'rifle-spotter', 'rifle-still'] },
  };
  const find = (F, id) =>
    F.amps.find((a) => a.id === id) ||
    F.variants.find((a) => a.id === id) ||
    Object.values(F.subs)
      .flat()
      .find((a) => a.id === id) ||
    F.recipes.find((a) => a.id === id);
  const variantOf = (F, own) => own.map((id) => F.variants.find((v) => v.id === id)).find(Boolean);
  function open(F, own) {
    const used = new Set(
      own
        .map((id) => {
          const a = F.amps.find((x) => x.id === id);
          return a && a.place;
        })
        .filter(Boolean),
    );
    return F.amps.filter((a) => !used.has(a.place));
  }
  function draw(list, n, weight, rand) {
    const pool = list.slice(),
      out = [];
    while (out.length < n && pool.length) {
      const w = pool.map(weight),
        sum = w.reduce((a, b) => a + b, 0);
      let x = rand() * sum,
        i = 0;
      while (i < pool.length - 1 && (x -= w[i]) > 0) i++;
      const c = pool.splice(i, 1)[0];
      out.push(c);
      if (c.place) for (let j = pool.length - 1; j >= 0; j--) if (pool[j].place === c.place && pool.length > n - out.length + 2) pool.splice(j, 1);
    }
    return out;
  }
  function halves(F, own) {
    const s = new Set();
    if (own.some((id) => F.recipes.some((r) => r.id === id))) return s;
    for (const r of F.recipes) {
      const miss = r.need.filter((n) => !own.includes(n));
      if (miss.length === 1) s.add(miss[0]);
    }
    return s;
  }
  // way: tree, draft or mix. Returns the cards on the table for this level.
  function offer(way, family, own, level, rand, help = HELP) {
    const F = C.FAMILY[family],
      v = variantOf(F, own),
      half = halves(F, own),
      w = (c) => (half.has(c.id) ? help : 1);
    if (way === 'draft') {
      const pool = [
        ...open(F, own),
        ...(v
          ? F.subs[v.id].filter(
              () =>
                !Object.values(F.subs)
                  .flat()
                  .some((s) => own.includes(s.id)),
            )
          : F.variants),
      ];
      return draw(pool, 3, w, rand);
    }
    if (level === 3) return F.variants.slice();
    if (level === 5) return F.subs[v.id].slice();
    if (way === 'tree') return TREE[family][level].map((id) => find(F, id));
    return draw(open(F, own), 3, w, rand);
  }
  function recipes(family, own) {
    const F = C.FAMILY[family];
    if (own.some((id) => F.recipes.some((r) => r.id === id))) return [];
    return F.recipes.filter((r) => r.need.every((n) => own.includes(n)));
  }
  root.DRAFT = { offer, recipes, find: (f, id) => find(C.FAMILY[f], id), TREE, HELP };
  if (typeof module !== 'undefined') module.exports = root.DRAFT;
})(typeof self !== 'undefined' ? self : globalThis);
