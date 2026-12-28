// The luck of the generator. No AI and no clock in here: the same seed, family, side, level and locks always give the same gun.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    P = root.PARTS || (node && require('./parts.js'));

  // The same steps as Unreal's own random stream (Make Random Stream, Random Integer From Stream), so a Blueprint can follow a seed without new code.
  // Written down from memory of FRandomStream, so tables/WeaponStreamChecks.json holds numbers to compare with in the editor first.
  const bits = new DataView(new ArrayBuffer(4));
  function stream(seed) {
    let s = seed | 0;
    const fraction = () => {
      s = (Math.imul(s, 196314165) + 907633515) | 0;
      bits.setUint32(0, 0x3f800000 | (s >>> 9));
      return bits.getFloat32(0) - 1;
    };
    return { fraction, below: (n) => (n > 0 ? Math.trunc(Math.fround(fraction() * Math.fround(n))) : 0) };
  }

  // three different places, each card by its weight. The missing half of a recipe weighs three times as much.
  function amps(r, family, ids, keep) {
    const used = new Set(ids.map((id) => P.get(id).place).filter(Boolean)),
      half = new Set();
    if (keep) used.add(P.get(keep).place);
    if (!ids.some((id) => P.get(id).kind === 'recipe'))
      for (const q of P.list(family, 'recipe')) {
        const miss = q.needs.filter((n) => !ids.includes(n));
        if (miss.length === 1) half.add(miss[0]);
      }
    let pool = P.list(family, 'amp').filter((a) => !used.has(a.place));
    const out = [];
    while (out.length < 3 && pool.length) {
      const w = pool.map((a) => (half.has(a.id) ? P.HALF : a.weight));
      let x = r.below(w.reduce((a, b) => a + b, 0)),
        i = 0;
      while (x >= w[i]) x -= w[i++];
      const c = pool[i];
      out.push(c.id);
      pool = pool.filter((a) => a.place !== c.place);
    }
    return out;
  }
  // the cards on the table at a level. `reserve` is an amp that is locked for level 4, so its place stays free at level 2.
  // `pack` holds the three variants a player packed before the match
  function offer(r, family, ids, lv, reserve, pack) {
    if (lv === 3) {
      if (pack && pack.length === 3) return pack.slice();
      // without a pack (the Roll screen) luck picks three, so you see all of them pass by
      const all = P.list(family, 'variant').map((v) => v.id);
      while (all.length > 3) all.splice(r.below(all.length), 1);
      return all;
    }
    if (lv === 5)
      return P.list(family, 'sub')
        .filter((s) => ids.includes(s.needs[0]))
        .map((s) => s.id);
    return amps(r, family, ids, reserve);
  }
  // want: { seed, family, side, level, locks: { 2: id, 3: id, 4: id, 5: id } }
  function roll(want) {
    const r = stream(want.seed),
      locks = { ...(want.locks || {}) },
      ids = [],
      steps = [];
    if (locks[5]) locks[3] = P.get(locks[5]).needs[0];
    for (let lv = 2; lv <= want.level; lv++) {
      const cards = offer(r, want.family, ids, lv, lv === 2 ? locks[4] : 0),
        i = r.below(cards.length),
        lock = locks[lv];
      if (lock) {
        // a locked card takes the seat of a card for the same place, else the seat the luck pointed at
        const at = cards.indexOf(lock),
          same = cards.findIndex((c) => P.get(c).place && P.get(c).place === P.get(lock).place);
        if (at < 0) cards[same < 0 ? i : same] = lock;
      }
      const id = lock || cards[i];
      ids.push(id);
      const step = { level: lv, cards, pick: id, locked: !!lock };
      const open = P.recipes(want.family, ids);
      if (open.length) {
        step.recipe = open[open.length > 1 ? r.below(open.length) : 0].id;
        ids.push(step.recipe);
      }
      steps.push(step);
    }
    return { family: want.family, side: want.side, ids, steps, seed: want.seed };
  }
  root.ROLL = { stream, offer, roll };
  if (node) module.exports = root.ROLL;
})(typeof self !== 'undefined' ? self : globalThis);
