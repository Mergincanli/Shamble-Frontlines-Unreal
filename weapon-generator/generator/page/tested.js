// Unpacks results.js. Every gun is two letters for its strength and one letter for the rules it breaks, in the order of CHECK.every(family).
// Lists are made the first time a screen asks for them, because there are a hundred and fifty thousand guns.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    P = root.PARTS || (node && require('./parts.js')),
    K = root.CHECK || (node && require('./check.js')),
    ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
    AT = Object.fromEntries([...ABC].map((c, i) => [c, i]));
  const pack = (rows) => {
    const kinds = [''],
      strength = rows
        .map((r) => {
          const v = Math.min(4095, Math.round(r.all * 1000));
          return ABC[v >> 6] + ABC[v & 63];
        })
        .join(''),
      broke = rows
        .map((r) => {
          const k = r.bad ? Object.keys(r.bad).sort().join(' ') : '';
          if (!kinds.includes(k)) kinds.push(k);
          return ABC[kinds.indexOf(k)];
        })
        .join('');
    return { strength, broke, kinds };
  };
  const once = (o, name, make) => {
    let v;
    Object.defineProperty(o, name, { configurable: true, get: () => (v === undefined ? (v = make()) : v) });
  };
  function unpack(z, family, side) {
    const guns = () => K.every(family),
      row = (ids, i) => [P.code({ family, side, ids }), z.all[i] / 1000, P.level(ids)];
    once(z, 'all', () => Array.from({ length: z.n }, (_, i) => AT[z.strength[2 * i]] * 64 + AT[z.strength[2 * i + 1]]));
    const away = (sign) =>
      guns()
        .map((ids, i) => [ids, i])
        .filter(([ids, i]) => {
          const l = P.level(ids);
          return l > 1 && sign * (z.all[i] / 1000 - z.levels[l].mid * (1 + sign * K.LIMIT.away)) > 0;
        })
        .map(([ids, i]) => row(ids, i));
    once(z, 'above', () => away(1).sort((a, b) => b[1] - a[1]));
    once(z, 'below', () => away(-1).sort((a, b) => a[1] - b[1]));
    // rule: [[code of the gun, a function that says by how much]]
    once(z, 'bad', () => {
      const all = guns(),
        out = {};
      for (const kind of z.kinds)
        for (const k of kind.split(' ').filter(Boolean)) {
          const have = z.kinds.map((q) => q.split(' ').includes(k));
          out[k] = all.flatMap((ids, i) =>
            have[AT[z.broke[i]]] ? [[P.code({ family, side, ids }), () => (K.one(family, side, ids).bad || {})[k]]] : [],
          );
        }
      return out;
    });
  }
  const T = root.TESTED;
  if (T)
    for (const k in T.sets) {
      const [f, s] = k.split('-');
      unpack(T.sets[k], f, s);
    }
  if (node) module.exports = { pack, unpack };
})(typeof self !== 'undefined' ? self : globalThis);
