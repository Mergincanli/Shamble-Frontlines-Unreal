// Writes cards.md: every card of rounds 2 and 3 in words. Usage: node cards.js
const fs = require('fs'),
  path = require('path');
const P = require('../page/parts.js'),
  C = require('../../levels/page/cards.js');
const cell = (s) => String(s || '').replace(/\|/g, '/'),
  table = (head, rows) =>
    rows.length ? [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`), ''] : [];
const OLD = ['smg', 'rifle'], // what stage 2 already had stays in levels/cards.md
  first = (p) => p.round !== 3 && (OLD.includes(p.family) || (p.family === 'shotgun' && !(p.no >= 40 && p.no <= 70))),
  show = (p) => !first(p) && !p.of2,
  bold = (p) => `**${p.name}**${p.his ? ' (his)' : p.better ? ` (was ${p.was})` : p.round === 3 ? ' (new)' : ''}`,
  all = P.PARTS.filter((p) => p.kind !== 'faction'),
  n = (f) => all.filter(f).length;
const out = [
  '# The cards of rounds 2 and 3',
  '',
  'Made by `generator/scripts/cards.js` from the card files in `generator/page/`. Change a card there, not here. The cards of stage 2 that stayed as they were are in [`levels/cards.md`](../levels/cards.md).',
  '',
  `(his) = an idea Mustafa brought on 31 December, (new) = made in round 3, (was …) = an older card that got a trick. ${n((p) => p.his)} cards are his ideas, ${n((p) => p.round === 3 && !p.his && !p.better && !p.of2)} are new, and ${n((p) => p.better)} older ones were reworked.`,
  '',
];
// ---- one idea, a card for each kind of gun
const shared = new Map();
for (const p of all) if (p.of2) shared.set(p.of2, [...(shared.get(p.of2) || []), p]);
const GUN = {
  shotgun: 'shotgun',
  smg: 'SMG',
  rifle: 'bolt rifle',
  break: 'BreakRifle',
  semi: 'semi-auto',
  assault: 'assault rifle',
  pistol: 'pistol',
  revolver: 'revolver',
};
const same = (list, k) => {
  const by = new Map();
  for (const p of list) by.set(p[k] || '', [...(by.get(p[k] || '') || []), GUN[p.family]]);
  if (by.size === 1) return [...by.keys()][0];
  return [...by].map(([t, f]) => `${f.join(', ')}: ${t || 'nothing'}`).join('. ');
};
out.push('## Amps that more than one kind of gun can get', '');
out.push(
  ...table(
    ['Place', 'Amp', 'Guns', 'How it plays', 'Gain', 'Price'],
    [...shared.values()].map((l) => [
      C.PLACES[l[0].place],
      `**${l[0].name}**${l.some((p) => p.his) ? ' (his)' : ' (new)'}`,
      l.length === Object.keys(P.FAMILY).length ? 'all' : l.map((p) => GUN[p.family]).join(', '),
      l[0].play,
      same(l, 'gain'),
      same(l, 'price'),
    ]),
  ),
);
for (const family in P.FAMILY) {
  const list = (kind) => P.list(family, kind).filter(show);
  out.push(`## ${P.FAMILY[family]} (${P.name({ family, side: 'none', ids: [] })})`, '');
  const block = (title, rows) => rows.length && out.push('### ' + title, '', ...rows);
  block(
    'Variants, level 3',
    table(
      ['Variant', 'How it plays', 'Gain', 'Price', 'From above'],
      list('variant').map((p) => [bold(p), p.play, p.gain, p.price, p.see]),
    ),
  );
  block(
    'Sub-variants, level 5',
    table(
      ['Of', 'Sub-variant', 'How it plays', 'Gain', 'Price'],
      list('sub').map((p) => [P.get(p.needs[0]).name, bold(p), p.play, p.gain, p.price]),
    ),
  );
  block(
    'Amps, levels 2 and 4',
    table(
      ['Place', 'Amp', 'How it plays', 'Gain', 'Price'],
      list('amp').map((p) => [C.PLACES[p.place], bold(p), p.play, p.gain, p.price]),
    ),
  );
  block(
    'Recipes',
    table(
      ['Opens with', 'Recipe', 'How it plays', 'Gain', 'Price'],
      list('recipe').map((p) => [p.needs.map((i) => P.get(i).name).join(' + '), bold(p), p.play, p.gain, p.price]),
    ),
  );
  if (!OLD.includes(family) && family !== 'shotgun')
    block(
      'Tier 2',
      table(
        ['Side', 'Effect', 'Gain', 'Price'],
        Object.entries(C.FACTION_PARTS[family]).map(([s, p]) => [P.SIDES[s].short, `**${p.name}**`, p.gain, p.price]),
      ),
    );
  // an amp that does something else on one of these guns
  const other = P.list(family, 'amp').flatMap((p) =>
    Object.entries(p.on || {})
      .filter(([v]) => !first(p) || !first(P.get(v)))
      .map(([v, o]) => [p.name, P.get(v).name, o.gain || p.gain, o.price || p.price]),
  );
  if (other.length) out.push('Some amps read differently on a variant:', '', ...table(['Amp', 'On', 'Gain', 'Price'], other));
}
const bench = all.filter((p) => p.bench);
out.push(
  '## On the bench',
  '',
  `Plain numbers that a better card replaced. They still exist, so an old code still works, but luck never offers them: ${bench.map((p) => `${p.name} (${GUN[p.family]})`).join(', ')}.`,
  '',
);
fs.writeFileSync(path.join(__dirname, '../cards.md'), out.join('\n').trimEnd() + '\n');
console.log(out.length, 'lines');
