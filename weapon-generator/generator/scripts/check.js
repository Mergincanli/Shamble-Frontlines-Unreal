// Runs the self-test over every legal gun, a few hundred at a time on every core, and keeps the rows. Usage: node check.js [folder] [family ...]
const { Worker, isMainThread, parentPort } = require('worker_threads'),
  fs = require('fs'),
  path = require('path'),
  os = require('os');
const K = require('../page/check.js'),
  P = require('../page/parts.js'),
  SIZE = 400;
if (!isMainThread) {
  parentPort.on('message', ([f, s, at]) => parentPort.postMessage([f, s, at, K.run(f, s, null, at, at + SIZE)]));
} else {
  const out = process.argv[2] || path.join(os.tmpdir(), 'shamble-check'),
    families = process.argv.length > 3 ? process.argv.slice(3) : Object.keys(P.FAMILY);
  fs.mkdirSync(out, { recursive: true });
  const jobs = [],
    sets = {};
  for (const f of families) {
    const n = Math.ceil(K.every(f).length / SIZE);
    for (const s of Object.keys(P.SIDES)) {
      sets[f + '-' + s] = { left: n, rows: [] };
      for (let i = 0; i < n; i++) jobs.push([f, s, i * SIZE]);
    }
  }
  for (let i = 0; i < os.cpus().length; i++) {
    const w = new Worker(__filename);
    const next = () => (jobs.length ? w.postMessage(jobs.shift()) : w.terminate());
    w.on('message', ([f, s, at, rows]) => {
      const q = sets[f + '-' + s];
      q.rows[at / SIZE] = rows;
      if (!--q.left) {
        const all = q.rows.flat();
        fs.writeFileSync(path.join(out, f + '-' + s + '.json'), JSON.stringify(all));
        q.rows = null;
        console.log(f, s, all.length, 'guns,', all.filter((r) => r.bad).length, 'break a rule');
      }
      next();
    });
    next();
  }
}
