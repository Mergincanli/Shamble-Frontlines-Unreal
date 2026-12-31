// What the counting in rules.js can't see of a trick, measured on the firing range, and written to page/soft.js.
// soft = ln(how much better the range finds the gun / how much better the counting finds it).
// A sub-variant gets what is left after its variant, a recipe what is left after its two parts.
// Usage: node tune.js [seeds]. Run it after a number in more-cards.js or tricks.js changed, before check.js.
const { Worker, isMainThread, parentPort } = require('worker_threads'),
  fs = require('fs'),
  path = require('path'),
  os = require('os');
const file = path.join(__dirname, '../page/soft.js'),
  HEAD = '// Made by scripts/tune.js: what the firing range sees and the counting does not, as a logarithm\n',
  write = (o) =>
    fs.writeFileSync(
      file,
      HEAD +
        '(function (root) {\n  root.SOFT = ' +
        JSON.stringify(o, null, 2).replace(/\n/g, '\n  ') +
        ";\n  if (typeof module !== 'undefined') module.exports = root.SOFT;\n})(typeof self !== 'undefined' ? self : globalThis);\n",
    );
if (!isMainThread) {
  const { play } = require('../page/play.js');
  parentPort.on('message', ([i, gun, seeds]) => parentPort.postMessage([i, play(gun, { seeds }).score]));
} else {
  write({}); // measured without the old numbers
  const P = require('../page/parts.js'),
    T = require('../page/tricks.js'),
    R = require('../../levels/page/rules.js'),
    seeds = +process.argv[2] || 6,
    NEW = (p) =>
      !p.bench &&
      (p.round === 3 ||
        p.family === 'semi' ||
        p.family === 'assault' ||
        p.family === 'pistol' ||
        p.family === 'revolver' ||
        (p.family === 'shotgun' && p.no >= 40 && p.no < 71)),
    guns = [],
    add = (id, family, ...ids) => guns.push({ id, family, side: 'none', ids });
  for (const f in P.FAMILY) add('plain', f);
  for (const p of P.PARTS.filter(NEW)) {
    // an amp with only numbers the counting knows is counted, like in stage 2
    if (p.kind === 'variant' || (p.kind === 'amp' && p.ops.some((o) => o[0] in T.OWN))) add(p.id, p.family, p.id);
    if (p.kind === 'sub') add(p.id, p.family, p.needs[0], p.id);
    if (p.kind === 'recipe') {
      add('pair ' + p.id, p.family, ...p.needs); // a recipe gets what it adds to its two parts
      add(p.id, p.family, ...p.needs, p.id);
    }
  }
  const score = [];
  let next = 0,
    done = 0;
  const finish = () => {
    const plain = {},
      soft = {},
      seen = {};
    guns.forEach((g, i) => g.ids.length || (plain[g.family] = score[i]));
    guns.forEach((g, i) => {
      if (!g.ids.length) return;
      // the guesses of the cards themselves are no part of what was counted
      const build = (ids) => ({ ...P.build({ family: g.family, side: 'none', ids }), soft: 0 });
      seen[g.id] = Math.log(score[i] / plain[g.family] / R.strength(build(g.ids), build([])).all);
    });
    for (const g of guns) {
      const p = P.get(g.id);
      if (!p) continue;
      const before = p.kind === 'recipe' ? 'pair ' + g.id : p.needs[0];
      soft[g.id] = Math.round((seen[g.id] - (seen[before] || 0)) * 100) / 100;
      if (!soft[g.id]) delete soft[g.id];
    }
    write(soft);
    console.log(Object.keys(soft).length, 'cards measured');
  };
  for (let i = 0; i < os.cpus().length; i++) {
    const w = new Worker(__filename),
      go = () => (next < guns.length ? w.postMessage([next, guns[next++], seeds]) : w.terminate());
    w.on('message', ([k, s]) => {
      score[k] = s;
      if (++done === guns.length) finish();
      go();
    });
    go();
  }
}
