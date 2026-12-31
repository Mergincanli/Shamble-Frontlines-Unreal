// Lets the firing range play every card: alone, on every variant, and every sub-variant and recipe. After check.js it also plays what that flagged.
// Usage: node play.js [file] [seeds] [folder of check.js]
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads'),
  fs = require('fs'),
  os = require('os');
const P = require('../page/parts.js');
if (!isMainThread) {
  const { play } = require('../page/play.js');
  parentPort.on('message', ([i, gun, seeds]) => parentPort.postMessage([i, play(gun, { seeds })]));
} else {
  const file = process.argv[2] || 'play.json',
    seeds = +process.argv[3] || 4,
    guns = [];
  for (const family in P.FAMILY)
    for (const side in P.SIDES) {
      const add = (...ids) => guns.push({ family, side, ids });
      add();
      for (const v of P.list(family, 'variant')) add(v.id);
      if (side !== 'none') continue;
      for (const a of P.list(family, 'amp')) {
        add(a.id);
        for (const v of P.list(family, 'variant')) add(a.id, v.id);
      }
      for (const s of P.list(family, 'sub')) add(s.needs[0], s.id);
      for (const r of P.list(family, 'recipe')) {
        add(...r.needs);
        add(...r.needs, r.id);
      }
    }
  // the second opinion on pairs and on guns that count as far too strong or too weak
  const dir = process.argv[4];
  if (dir) {
    const K = require('../page/check.js'),
      path = require('path');
    for (const family in P.FAMILY)
      for (const side in P.SIDES) {
        const z = K.sum(family, side, JSON.parse(fs.readFileSync(path.join(dir, family + '-' + side + '.json')))),
          have = (ids) => guns.some((g) => g.family === family && g.side === side && g.ids.join() === ids.join());
        const list = [...z.above.sort((a, b) => b.all - a.all).slice(0, 5), ...z.below.sort((a, b) => a.all - b.all).slice(0, 5)].map((r) => r.ids);
        for (const p of z.strong) {
          // the pair on its own, with only what it needs
          const ids = [...new Set([p.a, p.b].flatMap((i) => [...P.get(i).needs, i]))];
          list.push(ids);
        }
        for (const ids of list) if (!have(ids)) guns.push({ family, side, ids });
      }
  }
  const out = [];
  let next = 0,
    done = 0;
  for (let i = 0; i < os.cpus().length; i++) {
    const w = new Worker(__filename),
      go = () => (next < guns.length ? w.postMessage([next, guns[next++], seeds]) : w.terminate());
    w.on('message', ([k, r]) => {
      out[k] = { ...guns[k], ...r };
      if (++done === guns.length) {
        fs.writeFileSync(file, JSON.stringify(out));
        console.log(guns.length, 'guns played');
      }
      go();
    });
    go();
  }
}
