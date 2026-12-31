// Writes the cards as data (tables/cards.json, tables/cards.csv) and as a page to read (../cards.md), all from page/cards.js
const fs = require('fs'),
  C = require('../page/cards.js'),
  out = __dirname + '/../tables/';
const rows = [];
for (const [family, F] of Object.entries(C.FAMILY)) {
  const add = (c, kind, variant) => rows.push({ family, kind, variant: variant || '', ...c, kind });
  F.amps.forEach((c) => add(c, 'amp'));
  F.variants.forEach((c) => add(c, 'variant'));
  Object.entries(F.subs).forEach(([v, list]) => list.forEach((c) => add(c, 'sub-variant', v)));
  F.recipes.forEach((c) => add(c, 'recipe'));
}
for (const [id, f] of Object.entries(C.FACTIONS))
  rows.push({ family: 'shotgun', variant: '', ...f.effect, kind: 'faction effect', faction: id, name: f.name });
fs.writeFileSync(
  out + 'cards.json',
  JSON.stringify({ base: C.BASE, places: C.PLACES, cards: rows, factionOutline: C.FACTION_OUTLINE, energy: C.ENERGY }, null, 1) + '\n',
);
// one line for each way a card can read: on the plain gun, and on every variant where it reads differently
const cols = [
  'family',
  'kind',
  'id',
  'name',
  'place',
  'variant',
  'on',
  'need',
  'play',
  'gain',
  'price',
  'see',
  'hear',
  'build',
  'from',
  'ops',
  'alt',
  'alt2',
];
const cell = (v) => {
  const s = v === undefined ? '' : typeof v === 'string' ? v : JSON.stringify(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
const list = (v) => (Array.isArray(v) ? v.join('; ') : v);
const lines = [cols.join(',')];
for (const r of rows)
  for (const [on, x] of [['', {}], ...Object.entries(r.on || {})])
    lines.push(cols.map((c) => cell(c === 'on' ? on : ['need', 'build', 'from'].includes(c) ? list(r[c]) : { ...r, ...x }[c])).join(','));
fs.writeFileSync(out + 'cards.csv', lines.join('\n') + '\n');
// the readable list
const name = (fam, id) => rows.find((r) => r.family === fam && r.id === id).name;
const low = (s) => s[0].toLowerCase() + s.slice(1);
let md =
  '# Every card\n\nMade by `levels/scripts/export.js` from `levels/page/cards.js`. Change a card there, not here. The numbers behind each card are in `levels/tables/cards.csv`.\n';
const table = (head, body) =>
  `\n| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n` + body.map((b) => `| ${b.join(' | ')} |`).join('\n') + '\n';
for (const [fam, title] of [
  ['shotgun', 'Shotgun (SP-70)'],
  ['smg', 'SMG (TYPE-69), in outline'],
  ['rifle', 'Rifle (AMK-9), in outline'],
]) {
  const of = (k) => rows.filter((r) => r.family === fam && r.kind === k);
  md +=
    `\n## ${title}\n\n### Variants, level 3\n` +
    table(
      ['Variant', 'How it plays', 'Gain', 'Price'],
      of('variant').map((v) => [`**${v.name}**`, v.play, v.gain, v.price]),
    );
  md +=
    '\n### Sub-variants, level 5\n' +
    table(
      ['Of', 'Sub-variant', 'How it plays', 'Gain', 'Price'],
      of('sub-variant').map((s) => [name(fam, s.variant), `**${s.name}**`, s.play, s.gain, s.price]),
    );
  md +=
    '\n### Amps, levels 2 and 4\n' +
    table(
      ['Place', 'Amp', 'Gain', 'Price'],
      of('amp').map((a) => [C.PLACES[a.place], `**${a.name}**`, a.gain, a.price]),
    );
  if (fam === 'shotgun')
    md +=
      '\nOn a variant some amps read differently:\n' +
      table(
        ['Amp', 'On', 'Gain', 'Price'],
        of('amp').flatMap((a) =>
          Object.entries(a.on || {})
            .filter(([, x]) => x.gain || x.price)
            .map(([v, x]) => [a.name, name(fam, v), x.gain || a.gain, x.price || a.price]),
        ),
      );
  md +=
    '\n### Recipes\n' +
    table(
      ['Recipe', 'Needs', 'Gain', 'Price'],
      of('recipe').map((r) => [`**${r.name}**`, r.need.map((n) => name(fam, n)).join(' + '), r.gain, r.price]),
    );
  md += '\n### Faction effects, from Tier 2\n';
  if (fam === 'shotgun')
    md += table(
      ['Side', 'On', 'Gain', 'Price'],
      of('faction effect').flatMap((f) =>
        [['the plain gun', {}], ...Object.entries(f.on || {}).map(([v, x]) => [name(fam, v), x])].map(([on, x]) => [
          `**${f.name}**`,
          on,
          x.gain || f.gain,
          x.price || f.price,
        ]),
      ),
    );
  else
    md +=
      '\n' +
      Object.entries(C.FACTION_OUTLINE[fam])
        .map(([k, t]) => `- **${C.FACTIONS[k].name}:** ${low(t)}`)
        .join('\n') +
      '\n';
}
const N = C.ENERGY;
md += `\n## Energy, the Empire's own damage type\n\nThe Empire's SMG fires it from Tier 2 on. Gain: ${low(N.gain)}. Price: ${low(N.price)}. The 90% is the tenth less damage, so the game counts it once, in the damage table.\n`;
md += table(
  ['Damage type', 'Soldier', 'Tier 1 vehicle', 'Tier 2 vehicle'],
  Object.entries(N.shares).map(([n, v]) => [n === 'Energy' ? '**Energy** (proposal)' : n, ...v.map((x) => Math.round(x * 100) + '%')]),
);
fs.writeFileSync(__dirname + '/../cards.md', md);
console.log(rows.length, 'cards,', lines.length - 1, 'readings');
