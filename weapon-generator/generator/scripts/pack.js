// Copies everything the page needs into one flat folder, ready to publish. Usage: node pack.js <folder>
const fs = require('fs'),
  path = require('path');
const out = process.argv[2],
  here = path.join(__dirname, '../page'),
  engine = path.join(__dirname, '../../levels/page');
if (!out) throw new Error('Give me a folder.');
fs.mkdirSync(out, { recursive: true });
for (const f of ['rules.js', 'cards.js', 'match.js']) fs.copyFileSync(path.join(engine, f), path.join(out, f));
for (const f of fs.readdirSync(here)) {
  if (f === 'play.js') continue; // only for the scripts
  const t = fs.readFileSync(path.join(here, f), 'utf8');
  fs.writeFileSync(path.join(out, f), ['index.html', 'worker.js'].includes(f) ? t.replaceAll('../../levels/page/', '') : t);
}
console.log(fs.readdirSync(out).join(' '));
