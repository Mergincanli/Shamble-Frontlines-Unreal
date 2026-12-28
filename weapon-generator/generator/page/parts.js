// Every part the generator can put on a gun, with its fixed number, its tags, what it needs, what it forbids and how often it turns up.
// The cards themselves (what a part changes, its gain and its price) live in cards.js of stage 2, so nothing is written down twice.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    R = root.RULES || (node && require('../../levels/page/rules.js')),
    C = root.CARDS || (node && require('../../levels/page/cards.js'));

  // A number belongs to one part for good. A dropped part keeps its number, a new part gets the next free one of its block, so old guns never change.
  // Blocks: 1-70 shotgun, 71-130 SMG, 131-190 rifle, 191-240 factions. 0 means "no part". One byte is enough.
  const NUMBER = {
    'tight-barrel': 1,
    'wide-barrel': 2,
    'short-barrel': 3,
    'long-barrel': 4,
    'big-magazine': 5,
    'hard-shells': 6,
    'two-at-a-time': 7,
    'nearly-empty': 8,
    'first-shell': 9,
    'last-shell': 10,
    'hold-tight': 11,
    'small-shot': 12,
    'heavy-load': 13,
    darts: 14,
    'three-balls': 15,
    breaker: 16,
    'light-stock': 17,
    braced: 18,
    'running-shot': 19,
    'slug-gun': 20,
    'four-barrel': 21,
    'drum-automatic': 22,
    'piercing-slug': 23,
    'bursting-slug': 24,
    'loaded-slug': 25,
    'side-barrels': 26,
    'rear-barrel': 27,
    'open-fan': 28,
    'settling-drum': 29,
    'growing-fan': 30,
    'four-and-pause': 31,
    'belt-fed': 32,
    'pocket-cannon': 33,
    'wall-of-lead': 34,
    pincushion: 35,
    'pile-driver': 36,
    'hit-and-run': 37,
    'door-keeper': 38,
    'first-word': 39,
    'smg-long-magazine': 71,
    'smg-hot-rounds': 72,
    'smg-quick-change': 73,
    'smg-first-rounds': 74,
    'smg-fast-trigger': 75,
    'smg-hollow': 76,
    'smg-short-barrel': 77,
    'smg-light-frame': 78,
    'long-drum': 79,
    'burst-smg': 80,
    'twin-smg': 81,
    'rolling-drum': 82,
    'walking-wall': 83,
    'five-and-breathe': 84,
    'third-round': 85,
    'front-and-back': 86,
    'crossed-lines': 87,
    'two-magazines': 88,
    'buzz-saw': 89,
    'rifle-quick-hands': 131,
    'rifle-wide-sweet-spot': 132,
    'rifle-heavy-round': 133,
    'rifle-push': 134,
    'rifle-light': 135,
    'rifle-still': 136,
    'rifle-hit-pays': 137,
    'rifle-spotter': 138,
    'piercing-rifle': 139,
    'two-round-rifle': 140,
    'charged-rifle': 141,
    'through-the-wall': 142,
    'gathers-force': 143,
    'second-word': 144,
    'three-in-a-row': 145,
    'let-it-go': 146,
    'keeps-its-charge': 147,
    'two-in-one-line': 148,
    'long-breath': 149,
    lightning: 191,
    'cold-prism': 192,
    bounce: 193,
    'smg-lightning': 194,
    'smg-cold': 195,
    energy: 196,
    'rifle-lightning': 197,
    'rifle-prism': 198,
    'rifle-bounce': 199,
  };
  // What a part is about, in a few fixed words. The page filters on them, and the test looks for two parts that push the same way.
  const TAG = {
    close: 'Close',
    far: 'Far',
    one: 'One enemy',
    group: 'Groups',
    around: 'All around',
    walls: 'Walls',
    moving: 'On the move',
    still: 'Standing still',
    hold: 'Hold the trigger',
    first: 'Opening shot',
    reload: 'Reload',
    magazine: 'Magazine',
    control: 'Slows or pushes',
    vehicles: 'Vehicles and buildings',
    team: 'Helps the team',
  };
  const TAGS = {
    'tight-barrel': 'far one',
    'wide-barrel': 'close group',
    'short-barrel': 'close moving',
    'long-barrel': 'far',
    'big-magazine': 'magazine hold',
    'hard-shells': 'magazine one',
    'two-at-a-time': 'reload',
    'nearly-empty': 'reload hold',
    'first-shell': 'first one',
    'last-shell': 'magazine one',
    'hold-tight': 'far still',
    'small-shot': 'close group',
    'heavy-load': 'close one',
    darts: 'far group',
    'three-balls': 'far one',
    breaker: 'vehicles',
    'light-stock': 'moving',
    braced: 'still far',
    'running-shot': 'moving close',
    'slug-gun': 'far one',
    'four-barrel': 'group',
    'drum-automatic': 'hold close',
    'piercing-slug': 'group',
    'bursting-slug': 'group walls',
    'loaded-slug': 'group',
    'side-barrels': 'around walls',
    'rear-barrel': 'around moving',
    'open-fan': 'close group',
    'settling-drum': 'hold far',
    'growing-fan': 'hold group',
    'four-and-pause': 'hold one',
    'belt-fed': 'hold magazine',
    'pocket-cannon': 'close control',
    'wall-of-lead': 'control group',
    pincushion: 'one',
    'pile-driver': 'control walls',
    'hit-and-run': 'moving reload',
    'door-keeper': 'still first',
    'first-word': 'first team',
    'smg-long-magazine': 'magazine hold',
    'smg-hot-rounds': 'magazine one',
    'smg-quick-change': 'reload',
    'smg-first-rounds': 'first one',
    'smg-fast-trigger': 'close hold',
    'smg-hollow': 'close one',
    'smg-short-barrel': 'close first',
    'smg-light-frame': 'moving',
    'long-drum': 'hold magazine',
    'burst-smg': 'one first',
    'twin-smg': 'group close',
    'rolling-drum': 'hold',
    'walking-wall': 'control hold',
    'five-and-breathe': 'one',
    'third-round': 'one',
    'front-and-back': 'around',
    'crossed-lines': 'one far',
    'two-magazines': 'reload',
    'buzz-saw': 'hold magazine',
    'rifle-quick-hands': 'reload',
    'rifle-wide-sweet-spot': 'reload',
    'rifle-heavy-round': 'one',
    'rifle-push': 'control',
    'rifle-light': 'moving',
    'rifle-still': 'still reload',
    'rifle-hit-pays': 'reload one',
    'rifle-spotter': 'team',
    'piercing-rifle': 'group far',
    'two-round-rifle': 'one magazine',
    'charged-rifle': 'one still',
    'through-the-wall': 'walls',
    'gathers-force': 'group',
    'second-word': 'one',
    'three-in-a-row': 'one magazine',
    'let-it-go': 'one',
    'keeps-its-charge': 'first',
    'two-in-one-line': 'group reload',
    'long-breath': 'still',
    lightning: 'group',
    'cold-prism': 'control',
    bounce: 'walls',
    'smg-lightning': 'group',
    'smg-cold': 'control',
    energy: 'vehicles one',
    'rifle-lightning': 'group',
    'rifle-prism': 'group',
    'rifle-bounce': 'walls',
  };
  const WEIGHT = 100, // every amp turns up equally often
    HALF = 300; // unless it is the missing half of a recipe
  const SIDES = { none: { name: 'Tier 1, every side', tier: 1, short: 'Tier 1' } };
  for (const k in C.FACTIONS) SIDES[k] = { name: 'Tier 2, ' + C.FACTIONS[k].name, short: C.FACTIONS[k].name, tier: 2, color: C.FACTIONS[k].color };
  const BASES = {
    shotgun: { 1: C.BASE.SP70, 2: C.BASE.T2SHOT },
    smg: { 1: C.BASE.TYPE69, 2: C.BASE.T2SMG },
    rifle: { 1: C.BASE.AMK9, 2: C.BASE.T2RIFLE },
  };
  const FAMILY = { shotgun: 'Shotgun', smg: 'SMG', rifle: 'Rifle' };
  const KIND = { amp: 'Amp', variant: 'Variant', sub: 'Sub-variant', recipe: 'Recipe', faction: 'Faction effect' };

  const PARTS = [],
    BY = new Map(),
    NO = new Map();
  const put = (c, family, more) => {
    const p = Object.assign(Object.create(c), {
      no: NUMBER[c.id],
      family,
      tags: (TAGS[c.id] || '').split(' ').filter(Boolean),
      needs: [],
      forbids: [],
      weight: 0,
      ...more,
    });
    PARTS.push(p);
    BY.set(c.id, p);
    NO.set(p.no, p);
  };
  for (const f in C.FAMILY) {
    const F = C.FAMILY[f];
    for (const a of F.amps)
      put(a, f, { weight: WEIGHT, level: [2, 4], forbids: F.amps.filter((b) => b !== a && b.place === a.place).map((b) => b.id) });
    for (const v of F.variants) put(v, f, { level: [3], forbids: F.variants.filter((b) => b !== v).map((b) => b.id) });
    for (const v in F.subs)
      for (const s of F.subs[v]) put(s, f, { level: [5], needs: [v], forbids: F.subs[v].filter((b) => b !== s).map((b) => b.id) });
    for (const r of F.recipes) put(r, f, { needs: r.need.slice(), forbids: F.recipes.filter((b) => b !== r).map((b) => b.id) });
    for (const s in C.FACTION_PARTS[f]) put(C.FACTION_PARTS[f][s], f, { side: s, tier: 2 });
  }
  const get = (id) => BY.get(id);
  const list = (family, kind) => PARTS.filter((p) => p.family === family && (!kind || p.kind === kind));

  // ---- a gun = { family, side, ids }. ids holds the picks and the recipe; the faction part follows from the side.
  const RANK = { faction: 0, amp: 1, variant: 2, sub: 3, recipe: 4 };
  const baseOf = (gun) => BASES[gun.family][SIDES[gun.side].tier];
  const partsOf = (gun) => [...(gun.side === 'none' ? [] : [C.FACTION_PARTS[gun.family][gun.side]]), ...gun.ids.map(get)];
  const build = (gun) => R.build(baseOf(gun), partsOf(gun));
  const level = (ids) => 1 + ids.filter((id) => get(id).kind !== 'recipe').length;
  const pick = (gun, kind) => gun.ids.map(get).filter((p) => p.kind === kind);
  // how a card reads on this gun: some cards say and do something else on a variant
  const reads = (id, gun) => {
    const p = get(id),
      v = pick(gun, 'variant')[0],
      o = v && p.on && p.on[v.id];
    return o ? { gain: o.gain || p.gain, price: o.price || p.price, ops: o.ops, other: v.id } : { gain: p.gain, price: p.price, ops: p.ops };
  };
  const recipes = (family, ids) =>
    ids.some((id) => get(id).kind === 'recipe') ? [] : list(family, 'recipe').filter((r) => r.needs.every((n) => ids.includes(n)));

  // everything that is wrong with a list of parts, in words. An empty list means the gun is legal.
  function faults(gun) {
    const out = [],
      seen = new Set();
    if (!FAMILY[gun.family]) return ['There is no such family.'];
    if (!SIDES[gun.side]) return ['There is no such side.'];
    const n = { amp: 0, variant: 0, sub: 0, recipe: 0 };
    for (const id of gun.ids) {
      const p = get(id);
      if (!p) return ['Part ' + id + ' does not exist.'];
      if (p.family !== gun.family) out.push(p.name + ' belongs to the ' + FAMILY[p.family] + '.');
      if (p.kind === 'faction') out.push(p.name + ' comes with the side, it is never picked.');
      if (seen.has(id)) out.push(p.name + ' is on it twice.');
      seen.add(id);
      n[p.kind]++;
      for (const q of p.needs) if (!gun.ids.includes(q)) out.push(p.name + ' needs ' + get(q).name + '.');
      for (const q of p.forbids) if (gun.ids.includes(q) && id < q) out.push(p.name + ' and ' + get(q).name + ' do not go together.');
    }
    // the mix: amp at 2, variant at 3, amp at 4, sub-variant at 5
    if (n.amp > 2) out.push('More than two amps.');
    if (n.amp === 2 && !n.variant) out.push('The second amp comes after the variant.');
    if (n.variant && !n.amp) out.push('The variant comes after the first amp.');
    if (n.sub && n.amp < 2) out.push('The sub-variant comes after the second amp.');
    return out;
  }

  // ---- the short form: the base row and at most six part numbers, seven bytes in all
  const code = (gun) => {
    const faction = gun.side === 'none' ? [] : [C.FACTION_PARTS[gun.family][gun.side].id];
    return [
      baseOf(gun).id,
      ...[...faction, ...gun.ids].sort((a, b) => RANK[get(a).kind] - RANK[get(b).kind] || NUMBER[a] - NUMBER[b]).map((id) => NUMBER[id]),
    ].join('-');
  };
  function decode(text) {
    const [b, ...nos] = String(text).trim().split('-'),
      gun = { side: 'none', ids: [] };
    for (const f in BASES) for (const t in BASES[f]) if (BASES[f][t].id === b) Object.assign(gun, { family: f, tier: +t });
    if (!gun.family) return { error: 'This code starts with a gun that does not exist.' };
    for (const n of nos) {
      const p = NO.get(+n);
      if (!p) return { error: 'There is no part ' + n + '.' };
      if (p.kind === 'faction') gun.side = p.side;
      else gun.ids.push(p.id);
    }
    if ((gun.tier === 2) !== (gun.side !== 'none')) return { error: 'A Tier 2 gun needs a side, and a Tier 1 gun has none.' };
    delete gun.tier;
    // the order you would have picked them in
    const amps = gun.ids.filter((id) => get(id).kind === 'amp'),
      of = (k) => gun.ids.filter((id) => get(id).kind === k);
    gun.ids = [...amps.slice(0, 1), ...of('variant'), ...amps.slice(1), ...of('sub'), ...of('recipe')];
    const bad = faults(gun);
    return bad.length ? { error: bad[0] } : gun;
  }

  // ---- names: a prefix and a year like SP-70 and TYPE-69, and from the variant on a nickname in one word like BreakRifle. All of them are proposals.
  const PREFIX = {
    none: { shotgun: ['SP', 70], smg: ['TYPE', 69], rifle: ['AMK', 9] },
    soviets: { shotgun: ['GRM', 75], smg: ['ISK', 75], rifle: ['MLN', 75] },
    allies: { shotgun: ['FRS', 75], smg: ['SLT', 75], rifle: ['PRS', 75] },
    empire: { shotgun: ['YUM', 75], smg: ['NEN', 75], rifle: ['KYU', 75] },
  };
  const NICK = {
    'slug-gun': 'Slug',
    'four-barrel': 'Quad',
    'drum-automatic': 'Drum',
    'piercing-slug': 'PikeSlug',
    'bursting-slug': 'BurstSlug',
    'loaded-slug': 'NestSlug',
    'side-barrels': 'CrossFire',
    'rear-barrel': 'BackKick',
    'open-fan': 'OpenHand',
    'settling-drum': 'SlimDrum',
    'growing-fan': 'SwellDrum',
    'four-and-pause': 'FourBeat',
    'belt-fed': 'BeltFed',
    'pocket-cannon': 'PocketCannon',
    'wall-of-lead': 'LeadWall',
    pincushion: 'PinCushion',
    'pile-driver': 'PileDriver',
    'hit-and-run': 'HitRunner',
    'door-keeper': 'DoorKeeper',
    'first-word': 'FirstWord',
    'long-drum': 'LongDrum',
    'burst-smg': 'Triplet',
    'twin-smg': 'Twin',
    'rolling-drum': 'RollDrum',
    'walking-wall': 'WalkWall',
    'five-and-breathe': 'HighFive',
    'third-round': 'ThirdKnock',
    'front-and-back': 'TwoFace',
    'crossed-lines': 'CrossStitch',
    'two-magazines': 'TapeFlip',
    'buzz-saw': 'BuzzSaw',
    'piercing-rifle': 'Pike',
    'two-round-rifle': 'Double',
    'charged-rifle': 'Charge',
    'through-the-wall': 'FencePike',
    'gathers-force': 'RamPike',
    'second-word': 'SecondWord',
    'three-in-a-row': 'TripleRow',
    'let-it-go': 'HalfCharge',
    'keeps-its-charge': 'HeldCharge',
    'two-in-one-line': 'LineUp',
    'long-breath': 'LongBreath',
  };
  function name(gun) {
    const [p, y] = PREFIX[gun.side][gun.family],
      amps = pick(gun, 'amp').sort((a, b) => a.no - b.no); // the order you picked them in never changes the name
    // the year moves with the amps, so two builds of one variant have different numbers: SP-70 plain, SP-71 and up with parts
    const nth = (a) => list(gun.family, 'amp').findIndex((x) => x.id === a.id) + 1,
      add = amps.reduce((s, a, i) => s + nth(a) * (i ? 7 : 1), 0),
      span = gun.side === 'none' ? 16 : 10, // no gun is younger than 1986
      year = y + (add ? ((add - 1) % span) + 1 : 0);
    const top = pick(gun, 'recipe')[0] || pick(gun, 'sub')[0] || pick(gun, 'variant')[0];
    return p + '-' + year + (top ? ' ' + NICK[top.id] : '');
  }
  root.PARTS = {
    PARTS,
    NUMBER,
    TAG,
    WEIGHT,
    HALF,
    SIDES,
    BASES,
    FAMILY,
    KIND,
    NICK,
    PREFIX,
    get,
    byNo: (n) => NO.get(n),
    list,
    baseOf,
    partsOf,
    build,
    level,
    pick,
    reads,
    recipes,
    faults,
    code,
    decode,
    name,
  };
  if (node) module.exports = root.PARTS;
})(typeof self !== 'undefined' ? self : globalThis);
