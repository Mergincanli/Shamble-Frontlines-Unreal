// A card in a few numbers. Every number is read from the gun before and after the card, so it is right on every variant.
(function (root) {
  const P = root.PARTS || (typeof require !== 'undefined' && require('./parts.js'));
  const R = root.RULES || (typeof require !== 'undefined' && require('../../levels/page/rules.js'));
  // only barrels that point straight ahead hit the enemy in front: the lines of the open fan and the side barrels pass on either side
  const front = (l) => Math.abs(l[0]) < 5;
  const sum = (b) => b.lines.reduce((s, l) => s + (front(l) ? (l[2] || 1) * (l[3] || 1) : 0), 0) * b.pellets * b.dmg,
    ahead = (b) => b.lines.filter(front).length,
    whole = (b) => (b.heat ? 0 : b.mag > 90 ? 1 : b.mag),
    // seconds between shots, averaged over a burst
    beat = (b) =>
      b.burst > 1
        ? ((b.burst - 1) * b.burstBeat + b.burstRest) / b.burst
        : b.family === 'rifle' && b.mag < 90
          ? ((b.mag - 1) * b.beat + b.swap) / b.mag
          : b.beat,
    // the rifle reloads after every round, and that is already in its beat
    reload = (b) =>
      b.heat ? b.cool : b.family === 'rifle' ? (b.swap && b.mag < 90 ? b.swap : b.beat) : b.swap || b.load0 + (b.load1 * b.mag) / b.loadBy;
  const f1 = (x) => String(Math.round(x * 10) / 10),
    f2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
  // up: 1 = more is better, -1 = less is better, 0 = neither
  const STATS = [
    {
      k: 'damage',
      name: 'Damage',
      up: 1,
      of: sum,
      say: (v) => String(Math.round(v)),
      full: 'Damage of one pull on the enemy in front of you, up close',
    },
    { k: 'rate', name: 'Fire rate', up: 1, of: (b) => 1 / beat(b), say: (v) => (v < 1 ? f2(v) : f1(v)) + '/s', full: 'Shots a second' },
    { k: 'spread', name: 'Spread', up: 0, of: (b) => b.fan, say: (v) => f1(v) + '°', full: 'Half the angle of the fan' },
    { k: 'mag', name: 'Rounds', up: 1, of: whole, say: (v) => (v ? String(v) : '∞'), full: 'Rounds before a reload' },
    { k: 'reload', name: 'Reload', up: -1, of: reload, say: (v) => f1(v) + ' s', full: 'A full reload' },
    {
      k: 'range',
      name: 'Range',
      up: 1,
      of: (b) => (b.full + b.end) / 2,
      say: (v) => (v > 90 ? '∞' : Math.round(v) + ' m'),
      full: 'Halfway between full and least damage',
    },
    { k: 'ready', name: 'Ready in', up: -1, of: (b) => b.raise, say: (v) => f2(v) + ' s', full: 'From running to the first shot' },
    { k: 'walk', name: 'Speed', up: 1, of: (b) => b.move, say: (v) => Math.round(v * 100) + '%', full: 'Running speed with this gun' },
  ];
  // cards that only sometimes speed up a reload: the panel shows the reload without them
  const SOMETIMES = ['nearly-empty', 'two-magazines'];
  const stats = (g) => {
    const b = P.build(g),
      c = g.ids.some((i) => SOMETIMES.includes(i)) ? P.build({ ...g, ids: g.ids.filter((i) => !SOMETIMES.includes(i)) }) : b;
    b.load1 = c.load1;
    b.swap = c.swap;
    return STATS.map((s) => ({ ...s, v: s.of(b), text: s.say(s.of(b)) }));
  };
  const pc = (x) => (x > 0 ? '+' : '−') + Math.abs(Math.round(x * 100)) + '%';
  // what changes in the plain numbers between two builds, biggest first: [{k, name, text, good: 1 | 0 | -1, by}]
  function diff(a, b) {
    const out = [],
      rifle = a.family === 'rifle';
    for (const s of STATS) {
      const x = s.of(a),
        y = s.of(b);
      if (s.k === 'mag' && !y !== !x) {
        out.push({ k: s.k, name: 'No reload', text: '', good: 1, by: 9 });
        continue;
      }
      if (s.k === 'reload' && b.heat) continue;
      if (s.k === 'rate' && rifle && a.mag === b.mag) continue; // one round: the reload says it all
      if (x === y) continue;
      const rel = x ? y / x - 1 : 1;
      if (Math.abs(rel) < 0.015) continue;
      const d = y - x,
        sign = d > 0 ? '+' : '−',
        text =
          s.k === 'mag'
            ? sign + Math.abs(d)
            : s.k === 'spread' && !y
              ? 'none'
              : s.k === 'range' && Math.abs(d) >= 0.95
                ? sign + f1(Math.abs(d)) + ' m'
                : !x
                  ? s.say(y)
                  : rel > 1.5
                    ? s.up < 0
                      ? sign + f1(Math.abs(d)) + ' s'
                      : '×' + f1(y / x)
                    : pc(rel);
      out.push({ k: s.k, name: s.name, text, good: s.up * Math.sign(d), by: Math.abs(Math.log(Math.max(0.05, x ? y / x : 2))) });
    }
    return out.sort((p, q) => q.by - p.by);
  }
  // the few that fit on a card: the biggest changes, and always one that hurts if there is one
  function few(list, n = 3) {
    const t = list.slice(0, n),
      bad = list.find((q) => q.good < 0);
    if (bad && !t.includes(bad)) t[t.length - 1] = bad;
    return t.sort((p, q) => q.good - p.good);
  }
  // what the plain numbers cannot say, in four words or so. Read from the finished gun, so it follows the variant.
  const p0 = (x) => Math.round(x * 100) + '%';
  const RULES = [
    ['gap', (b) => (b.gap > 1 ? 'Barrels further apart' : b.gap < 1 ? 'Barrels closer' : '')],
    ['pierce', (b) => (b.pierce > 1 ? `Second enemy takes ${p0(b.pierce - 1)} more` : `Goes through, keeps ${p0(b.pierce)}`)],
    ['splash', (b) => `Bursts ${f1(b.splashR)} m wide`],
    ['carry', (b) => (b.carry[0] === 3 ? 'Splits into 3 behind' : `${b.carry[0]} pellets fly on`)],
    ['chain', (b) => `Jumps to ${b.chainN > 1 ? b.chainN + ' more' : 'one more'}, ${Math.round(b.chain)} damage`],
    [
      'bounce',
      (b) => (b.bounce > 1 ? `Bounces ${b.bounce} times` : b.bounceKeep > 1 ? `Bounces once, then +${p0(b.bounceKeep - 1)}` : 'Bounces once'),
    ],
    ['slow', (b) => `Slows by ${p0(b.slow[0])}`],
    ['first', (b) => (b.firstN > 1 ? `First ${b.firstN} hit +${p0(b.first)}` : `First shot +${p0(b.first)}`)],
    ['last', (b) => `Last shot +${p0(b.last)}`],
    ['burst', (b) => (b.burst > 1 ? `Bursts of ${b.burst}` : '')],
    ['fanGrow', (b) => (b.fanGrow > 0 ? 'Fan opens as you fire' : 'Fan closes as you fire')],
    ['pelletGrow', (b) => `Grows to ${b.pelletMax} pellets`],
    ['spool', () => 'Speeds up as you hold'],
    ['heat', (b) => `Hot after ${Math.round(1 / b.heat)} shots`],
    ['nthHit', (b) => `${b.nthHit[0] === 2 ? 'Second' : 'Every third'} round +${p0(b.nthHit[1])}`],
    ['third', (b) => `Every ${b.nth === 2 ? 'second' : 'third'} hit +${b.third}`],
    ['blast', (b) => `Blast up to ${b.blast[1]} m`],
    ['wallHit', (b) => `Wall behind them: +${b.wallHit}`],
    ['push', () => 'Pushes them back'],
    ['mark', (b) => `Marks: team +${p0(b.mark[0])}`],
    ['settle', (b) => `Stand still: next +${p0(b.settle[0])}`],
    ['runLoad', () => 'Reloads while you run'],
    ['twoFree', () => 'Two hits: no wait'],
    ['wallPierce', () => 'Goes through a thin wall'],
  ];
  // only these need words of their own, because the numbers of the gun don't hold them
  const OWN = {
    'nearly-empty': 'Fast when almost empty',
    'two-at-a-time': '',
    breaker: 'Double on buildings',
    'rifle-spotter': 'Shows who you hit',
    'rifle-hit-pays': 'After a hit:',
    'rifle-wide-sweet-spot': 'Easier perfect reload',
    'let-it-go': 'Let go early: 45 to 90',
    'keeps-its-charge': 'Charge stays 4 seconds',
    'charged-rifle': 'Hold a second to fire',
    'slug-gun': 'One heavy slug',
    'four-barrel': 'Four lines at once',
    'twin-smg': 'Two lines at once',
    'side-barrels': 'Also left and right',
    'rear-barrel': 'Also backwards',
    'front-and-back': 'Also backwards',
    'open-fan': 'Five lines in a fan',
    'crossed-lines': 'Lines cross at 8 m',
    'two-magazines': 'Every second change is instant',
    energy: '+50% on Tier 1 vehicles',
    'long-breath': 'Stand still to charge fast',
    'smg-quick-change': '',
    'rifle-still': '',
  };
  const MODE = { 'hold-tight': 'Hold', braced: 'Standing', 'running-shot': 'After a run', 'rifle-still': 'Standing' };
  const memo = new Map();
  // {rule, nums}: one short rule or nothing, then the numbers. gun = the gun the card lands on
  function card(id, gun) {
    const p = P.get(id),
      ids = [...new Set([...p.needs, ...gun.ids.filter((i) => i !== id)])],
      key = id + '|' + gun.family + gun.side + ids.slice().sort().join();
    if (memo.has(key)) return memo.get(key);
    const base = p.kind === 'faction' ? P.baseOf({ ...gun, side: p.side }) : P.baseOf(gun),
      f = gun.side !== 'none' && p.kind !== 'faction' ? [P.get(root.CARDS.FACTION_PARTS[gun.family][gun.side].id)] : [],
      a = R.build(base, [...f, ...ids.map(P.get)]),
      b = R.build(base, [...f, ...ids.map(P.get), p]);
    let nums = few(diff(a, b)),
      rule = '';
    if (ahead(b) !== ahead(a) && b.lines.some((l) => Math.abs(l[0]) > 45))
      nums = [{ k: 'spread', name: 'Lines ahead', text: `${ahead(b)}, not ${ahead(a)}`, good: -1 }];
    if (id === 'open-fan') nums = [{ k: 'spread', name: 'Straight ahead', text: '1 line', good: -1 }];
    if (id === 'two-magazines' || id === 'long-breath') nums = [];
    if (id === 'rifle-hit-pays')
      nums = [
        { k: 'reload', name: 'Reload', text: '−12%', good: 1 },
        { k: 'reload', name: 'After a miss', text: '+10%', good: -1 },
      ];
    for (const [k, say] of RULES) {
      if (JSON.stringify(a[k]) === JSON.stringify(b[k]) || !b[k]) continue;
      const t = say(b);
      if (t) {
        rule = t;
        break;
      }
    }
    if (!rule && ahead(b) > ahead(a) && p.kind === 'amp') rule = `${ahead(b)} lines side by side`;
    if (id in OWN && (OWN[id] || !rule)) rule = OWN[id];
    // cards that only work while you hold, stand or run
    if (id in MODE) {
      const m = b.modes.find((q) => q.id === id);
      if (m) {
        const S = (x) =>
          STATS.map((s) => [s, s.of(b), s.of(x)]).filter(
            ([s, x0, y0]) => x0 !== y0 && Math.abs(y0 / (x0 || 1) - 1) > 0.015 && s.k !== 'ready' && !(s.k === 'rate' && gun.family === 'rifle'),
          );
        const best = S(m.a).sort((q, r) => Math.abs(Math.log(r[2] / r[1])) - Math.abs(Math.log(q[2] / q[1])))[0];
        rule = `${MODE[id]}:`;
        nums = best
          ? [
              {
                k: best[0].k,
                name: best[0].name,
                text: best[2] ? pc(best[2] / best[1] - 1) : 'none',
                good: best[0].k === 'spread' ? 1 : best[0].up * Math.sign(best[2] - best[1]),
                by: 1,
              },
            ]
          : [];
      }
    }
    if (id === 'hold-tight' && ids.includes('drum-automatic')) {
      rule = 'Tap for single shells:';
      nums = [{ k: 'spread', name: 'Spread', text: '−40%', good: 1 }];
    }
    const r = { rule, nums };
    memo.set(key, r);
    return r;
  }
  root.SHORT = { STATS, stats, card };
  if (typeof module !== 'undefined') module.exports = root.SHORT;
})(typeof self !== 'undefined' ? self : globalThis);
