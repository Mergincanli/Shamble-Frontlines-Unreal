// Writes cards.md: every card of round 2 in words. Usage: node cards.js
const fs = require('fs'),
  path = require('path');
const P = require('../page/parts.js'),
  C = require('../../levels/page/cards.js');
const cell = (s) => String(s || '').replace(/\|/g, '/'),
  table = (head, rows) =>
    rows.length ? [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`), ''] : [];
const OLD = ['smg', 'rifle'],
  isNew = (p) => !OLD.includes(p.family) && (p.family !== 'shotgun' || (p.no >= 40 && p.no <= 70)),
  bold = (p) => `**${p.name}**`,
  out = [
    '# The cards of round 2',
    '',
    'Made by `generator/scripts/cards.js` from `generator/page/more-cards.js`. Change a card there, not here. The older cards are in [`levels/cards.md`](../levels/cards.md).',
    '',
  ];
for (const family in P.FAMILY) {
  const list = (kind) => P.list(family, kind).filter(isNew);
  if (!list('variant').length) continue;
  out.push(`## ${P.FAMILY[family]} (${P.name({ family, side: 'none', ids: [] })})`, '', '### Variants, level 3', '');
  out.push(
    ...table(
      ['Variant', 'How it plays', 'Gain', 'Price', 'From above'],
      list('variant').map((p) => [bold(p), p.play, p.gain, p.price, p.see]),
    ),
  );
  out.push('### Sub-variants, level 5', '');
  out.push(
    ...table(
      ['Of', 'Sub-variant', 'How it plays', 'Gain', 'Price'],
      list('sub').map((p) => [P.get(p.needs[0]).name, bold(p), p.play, p.gain, p.price]),
    ),
  );
  out.push('### Amps, levels 2 and 4', '');
  out.push(
    ...table(
      ['Place', 'Amp', 'How it plays', 'Gain', 'Price'],
      list('amp').map((p) => [C.PLACES[p.place], bold(p), p.play, p.gain, p.price]),
    ),
  );
  out.push('### Recipes', '');
  out.push(
    ...table(
      ['Opens with', 'Recipe', 'How it plays', 'Gain', 'Price'],
      list('recipe').map((p) => [p.needs.map((n) => P.get(n).name).join(' + '), bold(p), p.play, p.gain, p.price]),
    ),
  );
  if (family !== 'shotgun') {
    out.push('### Tier 2', '');
    const f = Object.entries(C.FACTION_PARTS[family]);
    out.push(
      ...table(
        ['Side', 'Effect', 'Gain', 'Price'],
        f.map(([s, p]) => [P.SIDES[s].short, bold(p), p.gain, p.price]),
      ),
    );
  }
  // an amp that does something else on one of these guns
  const other = P.list(family, 'amp').flatMap((p) =>
    Object.entries(p.on || {})
      .filter(([v]) => isNew(p) || isNew(P.get(v)))
      .map(([v, o]) => [p.name, P.get(v).name, o.gain || p.gain, o.price || p.price]),
  );
  if (other.length) out.push('Some amps read differently on a variant:', '', ...table(['Amp', 'On', 'Gain', 'Price'], other));
}
fs.writeFileSync(path.join(__dirname, '../cards.md'), out.join('\n').trimEnd() + '\n');
console.log(out.length, 'lines');
