// Turns the parts and the approved guns into Data Tables for Unreal. Names follow docs/Namingconventions.md: PascalCase, S and E without an underscore, the unit at the end.
// DT_Weapons keeps the base numbers. These tables stand next to it, so the struct behind DT_Weapons never changes.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    P = root.PARTS || (node && require('./parts.js')),
    R = root.RULES || (node && require('../../levels/page/rules.js')),
    Q = root.ROLL || (node && require('./roll.js')),
    M = root.MATCH || (node && require('../../levels/page/match.js'));
  // our short name -> the name in Unreal, and what one of ours is in Unreal's units
  const NUM = {
    pellets: ['PelletCount', 1, 'Pellets a barrel fires in one pull'],
    dmg: ['PelletDamage', 1, 'Damage of one pellet'],
    fan: ['SpreadHalfAngleDeg', 1, 'Half the angle of the fan'],
    fanGrow: ['SpreadGrowthDeg', 1, 'The fan grows this much with every shot in a row; below 0 it shrinks'],
    fanMax: ['SpreadMaxDeg', 1, 'The fan never gets wider'],
    fanMin: ['SpreadMinDeg', 1, 'The fan never gets narrower'],
    pelletGrow: ['PelletGrowth', 1, 'Extra pellets with every shot in a row'],
    pelletMax: ['PelletMax', 1, 'The most pellets a barrel gets that way'],
    beat: ['ShotIntervalS', 1, 'Seconds from one pull to the next'],
    mag: ['MagazineSize', 1, 'Rounds in a full gun'],
    eat: ['AmmoPerPull', 1, 'Rounds one pull uses'],
    load0: ['ReloadStartS', 1, 'Seconds before the first shell goes in'],
    load1: ['ReloadShellS', 1, 'Seconds for each time you put shells in'],
    loadBy: ['ReloadShellCount', 1, 'Shells you put in at a time'],
    swap: ['ReloadSwapS', 1, 'Seconds to change the whole magazine; 0 means shell by shell'],
    full: ['FullDamageRangeCm', 100, 'Full damage up to here'],
    end: ['FalloffEndCm', 100, 'From here on the smallest damage'],
    min: ['FalloffMinShare', 1, 'The smallest share of the damage'],
    reach: ['RangeCm', 100, 'The shot stops here'],
    raise: ['RaiseS', 1, 'Seconds to bring the gun up'],
    move: ['MoveSpeedShare', 1, 'Your walking speed with this gun; 1 is normal'],
    spool: ['SpinUpS', 1, 'Seconds the trigger is held before the first shot'],
    pierce: ['PierceKeepShare', 1, 'The share of the damage that is left behind each enemy; 0 stops'],
    cap: ['PullDamageMax', 1, 'The most one pull can do to one soldier'],
    burst: ['BurstCount', 1, 'Shots in one burst'],
    burstBeat: ['BurstIntervalS', 1, 'Seconds between the shots of a burst'],
    burstRest: ['BurstRestS', 1, 'Seconds from the last shot of a burst to the next burst'],
    heat: ['HeatPerShot', 1, 'At 1 the gun has to cool'],
    cool: ['CoolDownS', 1, 'Seconds to cool'],
    gap: ['BarrelGapShare', 1, 'How far the barrels sit apart; 1 is normal'],
    first: ['FirstShotBonusShare', 1, 'Extra damage on the first shots of a full gun; 0.25 is a quarter more'],
    firstN: ['FirstShotCount', 1, 'How many shots count as first'],
    last: ['LastShotBonusShare', 1, 'Extra damage on the last shots in the gun'],
    lastN: ['LastShotCount', 1, 'How many shots count as last'],
    nthHit: [['NthShotCount', 'NthShotBonusShare'], 1, ['Every so many shots', 'that shot does this much more']],
    third: ['HitStreakDamage', 1, 'Extra damage when enough pulls in a row hit the same enemy'],
    nth: ['HitStreakCount', 1, 'How many pulls are enough'],
    chain: ['ChainDamage', 1, 'What the lightning does to the next enemy'],
    chainN: ['ChainJumpCount', 1, 'How often it jumps'],
    chainK: ['ChainKeepShare', 1, 'What is left after each further jump'],
    chainR: ['ChainRangeCm', 100, 'How far it jumps'],
    chainAll: ['ChainHitsAgain', 1, '1: it may jump to somebody this pull already hit'],
    every: ['ChainEveryShotCount', 1, 'It jumps only on every so many shots; 0 is always'],
    splash: ['SplashDamage', 1, 'Damage around the point that was hit'],
    splashR: ['SplashRadiusCm', 100, 'How wide'],
    carry: [
      ['SplitCount', 'SplitDamage', 'SplitHalfAngleDeg'],
      1,
      ['What comes out behind the first enemy: pieces', 'the damage of one piece', 'half their angle'],
    ],
    blast: [
      ['BlastDamage', 'BlastRadiusCm'],
      [1, 100],
      ['A blast around you with every pull', 'how far it goes'],
    ],
    still: ['StandingSpreadShare', 1, 'The fan while you stand still; 1 is normal'],
    bounce: ['BounceCount', 1, 'Walls a pellet may bounce off'],
    bounceKeep: ['BounceKeepShare', 1, 'The damage after a bounce; above 1 it hits harder'],
    bend: ['BounceBendDeg', 1, 'After a bounce it bends this far to the nearest enemy it can see'],
    slow: [['SlowShare', 'SlowS', 'SlowHitCount'], 1, ['How much slower the enemy walks', 'for how long', 'pulls that hit until it is complete']],
    push: ['PushCm', 100, 'How far a hit pushes the enemy'],
    wallHit: ['WallHitDamage', 1, 'Extra damage when the push ends at a wall'],
    wallPierce: ['WallKeepShare', 1, 'The damage left behind one thin wall; 0 stops'],
    mark: [['MarkBonusShare', 'MarkS'], 1, ['The first hit marks the enemy: everybody does this much more to him', 'for how long']],
    settle: [['SettleBonusShare', 'SettleS'], 1, ['Extra damage after standing still', 'for this long']],
    runLoad: ['RunReloadPerS', 1, 'Shells a second that go in while you run'],
    twoFree: ['TwoHitsNoReload', 1, '1: a pull that hits two enemies needs no reload'],
  };
  const SKIP = new Set(['soft', 'lines']); // `soft` is only for the counting, `lines` has a table of its own
  const HOW = { set: 'Set', add: 'Add', mul: 'Multiply', min: 'AtMost', max: 'AtLeast' };
  const KIND = { amp: 'Amp', variant: 'Variant', sub: 'SubVariant', recipe: 'Recipe', faction: 'FactionEffect' };
  const FAM = { shotgun: 'Shotgun', smg: 'Smg', rifle: 'Rifle' };
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const pascal = (id) => id.split('-').map(cap).join('');
  const round = (x) => (typeof x === 'number' ? Math.round(x * 1e5) / 1e5 : x);
  const row = (p) => pascal(p.id);
  // one of ours to one or more of theirs: [name, amount]
  function units(k, v, how) {
    const [n, f] = NUM[k];
    const many = Array.isArray(n);
    const fix = (x, u) => round(how === 'mul' ? x : +x * u);
    return many ? n.map((q, i) => [q, fix(v[i], Array.isArray(f) ? f[i] : f)]) : [[n, fix(v === true ? 1 : v, f)]];
  }
  // what a part is worth: how much stronger the guns with it are, from the self-test. Only for the designers, the game does not need it
  const worth = (p) => {
    const T = root.TESTED;
    if (!T) return 0;
    return (p.kind === 'faction' ? T.faction[p.id] : T.sets[p.family + '-none'].worth[p.id]) || 0;
  };
  function parts() {
    return P.PARTS.map((p) => ({
      Name: row(p),
      PartNumber: p.no,
      DisplayName: p.name,
      Family: FAM[p.family],
      Kind: KIND[p.kind],
      Place: p.place ? cap(p.place) : 'None',
      Faction: p.side ? cap(p.side) : 'None',
      PickLevels: p.level || [],
      NeedsPartNumbers: p.needs.map((i) => P.get(i).no),
      ForbidsPartNumbers: p.forbids.map((i) => P.get(i).no),
      DrawWeight: p.weight || 0,
      WorthShare: worth(p),
      Tags: p.tags.map((t) => cap(t)),
      GainText: p.gain || '',
      PriceText: p.price || '',
    }));
  }
  function changes() {
    const out = [],
      barrels = [];
    for (const p of P.PARTS) {
      const reads = [[0, p], ...Object.entries(p.on || {}).map(([v, o]) => [P.get(v).no, o])];
      let n = 0,
        b = 0;
      for (const [on, o] of reads) {
        // which of the two forms: standing or moving, holding or not
        const forms = [['Always', o.ops]],
          first = p.id === 'running-shot' ? ['Moving', 'Standing'] : p.id === 'hold-tight' ? ['Holding', 'NotHolding'] : ['Standing', 'Moving'];
        if (o.alt) forms.push([first[0], o.alt]);
        if (o.alt2) forms.push([first[1], o.alt2]);
        if (on && !(o.ops || []).length && !o.alt) {
          // on this variant the part does nothing that is a number; the row has to be there, or Unreal would fall back to the plain reading
          out.push({
            Name: row(p) + '_' + String(++n).padStart(2, '0'),
            PartNumber: p.no,
            OnVariantNumber: on,
            When: 'Always',
            WeaponNumber: 'None',
            How: 'Add',
            Amount: 0,
          });
        }
        for (const [when, ops] of forms)
          for (const [k, how, v] of ops || []) {
            if (k === 'soft') continue;
            if (k === 'lines') {
              v.forEach((l, i) =>
                barrels.push({
                  Name: row(p) + '_' + String(++b).padStart(2, '0'),
                  PartNumber: p.no,
                  OnVariantNumber: on,
                  BarrelIndex: i,
                  TurnDeg: l[0],
                  OffsetCm: round(l[1] * 100),
                  PelletShare: l[2] ?? 1,
                  DamageShare: l[3] ?? 1,
                }),
              );
              continue;
            }
            if (!NUM[k]) throw new Error('no Unreal name for ' + k);
            for (const [name, amount] of units(k, v, how))
              out.push({
                Name: row(p) + '_' + String(++n).padStart(2, '0'),
                PartNumber: p.no,
                OnVariantNumber: on,
                When: when,
                WeaponNumber: name,
                How: HOW[how],
                Amount: amount,
              });
          }
      }
    }
    return { changes: out, barrels };
  }
  function numbers(g) {
    const o = {};
    for (const k in NUM)
      if (k in g) for (const [n, v] of units(k, Array.isArray(NUM[k][0]) && !Array.isArray(g[k]) ? NUM[k][0].map(() => 0) : g[k], 'set')) o[n] = v;
    o.Barrels = g.lines.map((l) => ({ TurnDeg: l[0], OffsetCm: round(l[1] * 100), PelletShare: l[2] ?? 1, DamageShare: l[3] ?? 1 }));
    return o;
  }
  // the three Tier 2 guns, as proposals. SetScale: a part that sets a number sets it for the Tier 1 gun, and Tier 2 multiplies that by its own scale.
  function tier2() {
    return ['shotgun', 'smg', 'rifle'].map((f) => {
      const b = P.BASES[f][2],
        n = {};
      for (const k in b) if (NUM[k]) for (const [name, v] of units(k, b[k], 'set')) n[name] = v;
      const s = {};
      for (const k in b.scale) s[NUM[k][0]] = round(b.scale[k]);
      return { Name: b.id, DisplayName: b.name, Family: FAM[f], ...n, SetScale: s };
    });
  }
  const levels = () =>
    [2, 3, 4, 5].map((l) => ({
      Name: 'Level_0' + l,
      Level: l,
      XpNeeded: M.MODES.player.need[l],
      PickKind: { 2: 'Amp', 3: 'Variant', 4: 'Amp', 5: 'SubVariant' }[l],
      CardCount: 3,
    }));
  function builds(guns) {
    const seen = {};
    return guns.map((g) => {
      const code = P.code(g).split('-');
      let n = pascal(P.name(g).replace(/[^A-Za-z0-9]+/g, '-'));
      seen[n] = (seen[n] || 0) + 1;
      if (seen[n] > 1) n += '_' + String(seen[n]).padStart(2, '0');
      return {
        Name: n,
        DisplayName: P.name(g),
        BaseRow: code[0],
        PartNumbers: code.slice(1).map(Number),
        Status: cap(g.status || 'approved'),
        Note: g.note || '',
      };
    });
  }
  // finished guns with the numbers that have to come out, so the import can be checked against something
  function checks(guns) {
    return guns.map((g) => {
      const b = P.build(g),
        code = P.code(g).split('-');
      return {
        BaseRow: code[0],
        PartNumbers: code.slice(1).map(Number),
        DisplayName: P.name(g),
        Always: numbers(b),
        ...Object.fromEntries(
          (b.modes || []).flatMap((m) => {
            const two = m.id === 'running-shot' ? ['Moving', 'Standing'] : m.id === 'hold-tight' ? ['Holding', 'NotHolding'] : ['Standing', 'Moving'];
            return [[two[0], numbers(m.a)], ...(m.b ? [[two[1], numbers(m.b)]] : [])];
          }),
        ),
      };
    });
  }
  const streams = () =>
    [1, 7, 2026, 123456789, -5].map((seed) => {
      const a = Q.stream(seed),
        b = Q.stream(seed);
      return {
        Seed: seed,
        RandomFloat: Array.from({ length: 6 }, () => Math.round(a.fraction() * 1e6) / 1e6),
        RandomIntegerBelow100: Array.from({ length: 6 }, () => b.below(100)),
      };
    });
  // Unreal reads a list in a CSV cell as (1,2,3)
  const csv = (rows) => {
    if (!rows.length) return '';
    const c = Object.keys(rows[0]),
      cell = (v) => {
        const s = Array.isArray(v) ? (v.length ? '(' + v.join(',') + ')' : '') : String(v);
        return '"' + s.replace(/"/g, '""') + '"';
      };
    return [c.join(','), ...rows.map((r) => c.map((k) => cell(r[k])).join(','))].join('\r\n') + '\r\n';
  };
  root.EXPORT = { NUM, SKIP, parts, changes, tier2, levels, builds, checks, streams, csv, numbers, pascal };
  if (node) module.exports = root.EXPORT;
})(typeof self !== 'undefined' ? self : globalThis);
