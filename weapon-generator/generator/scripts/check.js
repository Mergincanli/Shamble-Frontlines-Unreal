// Runs the self-test over every legal gun, twelve jobs side by side, and keeps the rows. Usage: node check.js [folder]
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads'),
  fs = require('fs'),
  path = require('path'),
  os = require('os');
const K = require('../page/check.js');
if (!isMainThread) {
  parentPort.on('message', ([f, s]) => parentPort.postMessage([f, s, K.run(f, s)]));
} else {
  const out = process.argv[2] || path.join(os.tmpdir(), 'shamble-check');
  fs.mkdirSync(out, { recursive: true });
  const jobs = [];
  for (const f of ['shotgun', 'smg', 'rifle']) for (const s of ['none', 'soviets', 'allies', 'empire']) jobs.push([f, s]);
  let left = jobs.length;
  for (let i = 0; i < Math.min(os.cpus().length, 12); i++) {
    const w = new Worker(__filename);
    const next = () => (jobs.length ? w.postMessage(jobs.shift()) : w.terminate());
    w.on('message', ([f, s, rows]) => {
      fs.writeFileSync(path.join(out, f + '-' + s + '.json'), JSON.stringify(rows));
      console.log(f, s, rows.length, 'guns,', rows.filter((r) => r.bad).length, 'break a rule;', --left, 'jobs left');
      next();
    });
    next();
  }
}
