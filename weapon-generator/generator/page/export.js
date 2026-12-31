// Turns the parts and the approved guns into Data Tables for Unreal. Names follow docs/Namingconventions.md: PascalCase, S and E without an underscore, the unit at the end.
// DT_Weapons keeps the base numbers. These tables stand next to it, so the struct behind DT_Weapons never changes.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    P = root.PARTS || (node && require('./parts.js')),
    R = root.RULES || (node && require('../../levels/page/rules.js')),
    Q = root.ROLL || (node && require('./roll.js')),
    M = root.MATCH || (node && require('../../levels/page/match.js')),
    HOLD = (root.TRICKS || (node && require('./tricks.js'))).HOLD;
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
    twoFree: ['TwoHitsWaitShare', 1, 'A pull that hits two enemies leaves this share of the wait'],
    // round 2: a rhythm inside the magazine
    climb: [
      ['ClimbStartShare', 'ClimbPerRoundShare'],
      1,
      ['Extra damage of the first round, below 0 is less', 'and this much on top for every next one'],
    ],
    tempo: [['TempoShare', 'TempoCount'], 1, ['Every shot in a row comes this share sooner', 'and it stops growing after so many']],
    hungry: ['HungryShare', 1, 'The emptier the magazine the shorter the wait, up to this share'],
    stay: [['StayBonusShare', 'StayCount'], 1, ['Every pull in a row on the same enemy does this much more', 'and it stops growing after so many']],
    gold: ['GoldRoundBonusShare', 1, 'One round of every fill does this much more, and luck says which'],
    // pellets that come home
    home: [
      ['RecallDamage', 'RecallSpeedCmS', 'RecallMax'],
      [1, 100, 1],
      ['At a reload every pellet that lies outside flies back and does this', 'how fast', 'the most that can lie outside'],
    ],
    homeStick: ['RecallTearDamage', 1, 'Pellets stay in whoever they hit, and do this each when they leave'],
    homeWalls: ['RecallThroughWalls', 1, '1: no wall stops them on the way back'],
    homeLoad: ['RecallHitLoadsShell', 1, '1: everybody they hit on the way back puts a shell in'],
    homeAgain: ['RecallTwice', 1, '1: they fly home and then out once more'],
    // a ball that opens where you point
    lob: [['LobSpeedCmS', 'LobMinCm'], 100, ['It flies over everybody and opens where you point, this fast', 'and never closer than this']],
    implode: ['BurstPullCm', 100, 'The burst drags everybody this far to its middle'],
    skips: [
      ['SkipCount', 'SkipCm', 'SkipKeepShare'],
      [1, 100, 1],
      ['It opens so many times more', 'this far apart', 'and keeps this share of the damage each time'],
    ],
    sleep: [
      ['MineS', 'MineTriggerCm', 'MineBonusShare'],
      [1, 100, 1],
      ['It lies and waits so long', 'until somebody comes this close', 'and then does this times the damage'],
    ],
    // pellets that wait in the air
    hang: [
      ['HangShare', 'HangShotCount', 'HangSpeedCmS'],
      [1, 1, 100],
      ['Pellets stop at this share of the way to your pointer', 'so many shots can wait', 'and when you let go they fly this fast'],
    ],
    hangOrbit: [
      ['OrbitRadiusCm', 'OrbitDamage'],
      [100, 1],
      ['They circle around you at this distance', 'and a touch does this'],
    ],
    hangWire: [
      ['BarbS', 'BarbDamage', 'BarbWidthCm'],
      [1, 1, 100],
      ['They hang a wire across your aim for so long', 'whoever crosses takes this', 'how wide it is'],
    ],
    hangSteer: ['HangTurnDegS', 1, 'After you let go they turn this fast to your pointer'],
    goldAll: ['GoldCloudBonusShare', 1, 'With the golden round in the air everything that hangs does this much more'],
    // a barrel you leave behind
    plant: [
      ['PlantDamageShare', 'PlantShotCount', 'PlantMax'],
      1,
      ['The planted barrel fires along with every pull, for this share', 'so many pulls long', 'the most that stand at a time'],
    ],
    plantTurn: ['PlantTurns', 1, '1: it turns to your pointer'],
    plantTrip: ['PlantTripwireS', 1, 'It also fires by itself at whoever crosses its line, once in so many seconds'],
    // a gun that moves people
    kick: ['KickCm', 100, 'Every pull throws you this far back; below 0 it pulls you forward'],
    kickLoad: ['KickHitShells', 1, 'A pull that hits puts so many shells back'],
    stomp: [
      ['LandDamage', 'LandRadiusCm'],
      [1, 100],
      ['Where you land everybody takes this', 'within this distance'],
    ],
    hook: [
      ['HookCm', 'HookPelletCount'],
      [100, 1],
      ['A hit drags the enemy this far to you', 'when at least so many pellets hit'],
    ],
    bowl: ['HookBumpDamage', 1, 'When he bumps into somebody on the way both take this'],
    leash: [
      ['LeashCm', 'LeashS'],
      [100, 1],
      ['He can only walk this far from where you dropped him', 'for so long'],
    ],
    hookThrow: ['HookThrowCm', 100, 'The next hit throws him this far away'],
    // what a semi-automatic does with its clip, its rounds and its wires
    clip: [
      ['ClipDamage', 'ClipRangeCm'],
      [1, 100],
      ['The empty clip flies out and does this', 'and flies this far'],
    ],
    clipBack: ['ClipReturns', 1, '1: it comes back'],
    clipTrap: [['ClipTrapHoldS', 'ClipTrapS'], 1, ['It lies down as a trap and holds somebody this long', 'and lies there this long']],
    fakePing: ['FakePingBonusShare', 1, 'Press reload early: the next round does this much more, once a clip'],
    perfect: ['PerfectReloadS', 1, 'When every round of the clip hit, the reload takes only this long'],
    burrow: [['BurrowSpeedCmS', 'BurrowRadiusCm'], 100, ['The round digs to your pointer, this fast', 'and comes up this wide']],
    burrowTwice: ['BurrowAgainShare', 1, 'It comes up a second time further on, for this share'],
    burrowHears: ['BurrowFollowsRunners', 1, '1: it follows running feet close to it'],
    furrow: [['CrackSlowShare', 'CrackS'], 1, ['Its crack slows whoever walks over it', 'and stays this long']],
    web: [
      ['WireS', 'WireDamage', 'WireMaxCm'],
      [1, 1, 100],
      ['A wire hangs between two hits in a row for so long', 'whoever crosses takes this', 'the longest it can be'],
    ],
    webPull: ['WireSnapDamage', 1, 'A reload pulls all wires tight, and everybody within a metre takes this'],
    webLoop: ['WireShapeDamage', 1, 'When the wires close a shape everybody in it takes this'],
    webMark: [['WireMarkBonusShare', 'WireMarkS'], 1, ['Whoever touches a wire takes this much more from everybody', 'for so long']],
    fuse: ['FuseShare', 1, 'Rounds stay in the enemy and do nothing until you reload, then all together this times their damage'],
    fuseJump: ['FuseToLastEnemy', 1, '1: the last enemy you hit gets the rounds of all the others on top'],
    fuseWall: ['FuseWallRadiusCm', 100, 'Rounds in a wall go off as well, this wide'],
    fusePass: ['FusePassCm', 100, 'Damage that is left over jumps to the next one within this distance'],
    // an assault rifle with a row that lives
    snake: [
      ['SnakeSpeedCmS', 'SnakeTurnDegS'],
      [100, 1],
      ['The rounds follow each other like a snake, this fast', 'and the first one turns this fast to your pointer'],
    ],
    snakeHeads: ['SnakeSplitShare', 1, 'A round that hits sends one on to the next enemy, for this share'],
    snakeGrow: ['SnakeRejoinCount', 1, 'A round that hits joins the tail again, so many times'],
    snakeCoil: ['SnakeCoilS', 1, 'When you let go it curls up there for so long'],
    swarm: [
      ['SwarmS', 'SwarmDamagePerRound', 'SwarmCatchCm', 'SwarmRadiusCm'],
      [1, 1, 100, 100],
      ['A magnet catches your rounds for so long, then it bursts', 'for every round in it', 'how close a round has to pass', 'how wide it bursts'],
    ],
    swarmMan: ['SwarmOnEnemy', 1, '1: it sits on the enemy you hit and walks along'],
    swarmWalk: ['SwarmSpeedCmS', 100, 'It moves this fast to your pointer'],
    swarmSaw: ['SwarmSawShare', 1, 'It never bursts and does this share four times a second'],
    leftover: [
      ['DropDamage', 'DropDamagePerRound', 'DropRadiusCm'],
      [1, 1, 100],
      ['The old magazine flies to your pointer and is a mine that does this', 'and this for every round left in it', 'how wide'],
    ],
    leftTurret: ['DropTurretDamage', 1, 'It stands up and fires the rounds left in it by itself, this much each'],
    leftChain: ['DropChainCm', 100, 'One sets off the next within this distance'],
    leftShot: ['DropShotShare', 1, 'You can shoot it yourself, and then it does this times the damage'],
    echo: [
      ['ShadowDelayS', 'ShadowDamageShare', 'ShadowCount'],
      1,
      ['A shadow stays where you fired and fires again so much later', 'for this share', 'so many times'],
    ],
    echoAim: ['ShadowFollowsAim', 1, '1: the shadow aims at your pointer'],
    echoCross: ['ShadowCrossDamage', 1, 'Where your line crosses his a burst does this'],
    // a pistol and the other hand
    coin: [
      ['CoinBonusShare', 'CoinRangeCm', 'CoinShotCount'],
      [1, 100, 1],
      ['A shot off the coin does this much more', 'reaches this far', 'and a coin takes so many shots'],
    ],
    coinTwo: ['CoinSecondBonusShare', 1, 'Two coins: over both it does this much more on top'],
    coinSplit: ['CoinTargetCount', 1, 'Off the coin it hits so many enemies'],
    coinFlip: ['CoinHeadsBonusShare', 1, 'On heads this much more, on tails nothing'],
    coinAll: ['CoinLastHitsAll', 1, '1: the last round off a coin hits everybody the coin can see'],
    toss: [
      ['ThrowDamage', 'ThrowStunS'],
      1,
      [
        'Empty: you throw the pistol and it does this. A hit and it is back in your hand, full; a miss and you have to load it',
        'and stops him for so long',
      ],
    ],
    tossSpin: ['ThrowSpinShotCount', 1, 'It spins on the ground and fires so many rounds'],
    wheelPick: ['ChamberTurn', 1, '1: you can send the next chamber to the back'],
    wheelSame: ['ChamberAgainOnKill', 1, '1: a kill gives the same chamber again'],
    call: [
      ['NameS', 'NameMax', 'NameRangeCm', 'NameShotIntervalS'],
      [1, 1, 100, 1],
      ['Hold the trigger: a name takes so long', 'the most names', 'how far', 'let go: seconds between the shots'],
    ],
    callTwice: ['NameRepeatCount', 1, 'One enemy can be named so many times; 0 is once'],
    callCorner: ['NameKeepS', 1, 'A name stays so long after he hides, and the round goes around the corner'],
    callLast: ['NameNextBonusShare', 1, 'Every next name takes this much more'],
    callFirst: ['NameFreeCount', 1, 'After a second of rest so many names cost no time'],
    // small parts
    brass: [['CaseDamage', 'CaseS'], 1, ['Empty cases are hot and do this to whoever steps on one', 'for so long']],
    brassMine: ['CaseFromDrop', 1, '1: the magazine throws hot cases around when it goes off'],
    loadDash: [['ReloadDashShare', 'ReloadDashS'], 1, ['After a reload you run this much faster', 'for so long']],
    killRun: [['KillDashShare', 'KillDashS'], 1, ['After a kill you run this much faster', 'for so long']],
    scout: [
      ['WallRevealCm', 'WallRevealS'],
      [100, 1],
      ['Where a shot meets a wall enemies this close show', 'for so long'],
    ],
    stab: [
      ['StabDamage', 'StabRangeCm', 'StabIntervalS', 'StabPushCm'],
      [1, 100, 1, 100],
      ['Without a trigger you hit whoever stands next to you for this', 'how close', 'seconds between them', 'how far it pushes him'],
    ],
    stabFuse: ['StabSetsOffFuse', 1, '1: a stab sets off every round that is stuck in somebody'],
    stabPistol: ['StabFillsMagazine', 1, '1: a punch fills your pistol'],
    runSwap: ['RunReloadShare', 1, 'While you run a reload takes this share of the time'],
    under: [
      ['UnderPelletCount', 'UnderPelletDamage', 'UnderHalfAngleDeg'],
      1,
      ['The first round of a magazine brings so many pellets along', 'each does this', 'half the angle of their fan'],
    ],
    finish: ['FinishHealth', 1, 'The last round finishes anybody with this much health or less'],
    spot: ['SeenByTeamSeconds', 1, 'Whoever you hit stays visible to your team for so long'],
    chargeLeast: ['LeastChargeShare', 1, 'From this share of the charge on you may let go, for the same share of the damage'],
    take: ['TakesTheirGun', 1, '1: a kill puts his gun in your free hand'],
    bendTo: ['BendToFirstDeg', 1, 'The next rounds bend this far to the first enemy you hit'],
    turncoat: [
      ['TurncoatDamage', 'TurncoatRangeCm', 'TurncoatHitCount'],
      [1, 100, 1],
      ['He fires at his nearest friend for this', 'when one stands this close', 'at every so many hits'],
    ],
  };
  const SKIP = new Set(['soft', 'lines', 'mix']); // `soft` is only for the counting, `lines` has a table of its own, `mix` is ChamberCount and ChamberIndex
  const HOW = { set: 'Set', add: 'Add', mul: 'Multiply', min: 'AtMost', max: 'AtLeast' };
  const KIND = { amp: 'Amp', variant: 'Variant', sub: 'SubVariant', recipe: 'Recipe', faction: 'FactionEffect' };
  const FAM = {
    shotgun: 'Shotgun',
    smg: 'Smg',
    rifle: 'Rifle',
    semi: 'SemiAuto',
    assault: 'AssaultRifle',
    pistol: 'Pistol',
    break: 'BreakRifle',
    revolver: 'Revolver',
  };
  Object.assign(NUM, (root.TRICKS || (node && require('./tricks.js'))).UNITS); // what the sets of round 3 added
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
      StandsInForAmp: !!p.joker,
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
          first = p.id === 'running-shot' ? ['Moving', 'Standing'] : HOLD.has(p.id) ? ['Holding', 'NotHolding'] : ['Standing', 'Moving'];
        if (o.alt) forms.push([first[0], o.alt]);
        if (o.alt2) forms.push([first[1], o.alt2]);
        if (on && !(o.ops || []).length && !o.alt) {
          // on this variant the part does nothing that is a number; the row has to be there, or Unreal would fall back to the plain reading
          out.push({
            Name: row(p) + '_' + String(++n).padStart(2, '0'),
            PartNumber: p.no,
            OnVariantNumber: on,
            When: 'Always',
            ChamberIndex: 0,
            WeaponNumber: 'None',
            How: 'Add',
            Amount: 0,
          });
        }
        // a wheel: every chamber changes the round that is in it
        const chambers = [];
        for (const [k, , v] of o.ops || [])
          if (k === 'mix') {
            out.push({
              Name: row(p) + '_' + String(++n).padStart(2, '0'),
              PartNumber: p.no,
              OnVariantNumber: on,
              When: 'Always',
              ChamberIndex: 0,
              WeaponNumber: 'ChamberCount',
              How: 'Set',
              Amount: v.length,
            });
            v.forEach(([, ops], i) => chambers.push(['Always', ops, i + 1]));
          }
        for (const [when, ops, chamber = 0] of [...forms, ...chambers])
          for (const [k, how, v] of ops || []) {
            if (k === 'soft' || k === 'mix') continue;
            if (k === 'lines') {
              v.forEach((l, i) =>
                barrels.push({
                  Name: row(p) + '_' + String(++b).padStart(2, '0'),
                  PartNumber: p.no,
                  OnVariantNumber: on,
                  ChamberIndex: chamber,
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
                ChamberIndex: chamber,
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
    o.ChamberCount = g.mix ? g.mix.length : 0; // so many rounds in the wheel, each its own kind
    o.Barrels = g.lines.map((l) => ({ TurnDeg: l[0], OffsetCm: round(l[1] * 100), PelletShare: l[2] ?? 1, DamageShare: l[3] ?? 1 }));
    return o;
  }
  // the Tier 2 guns, as proposals; the pistols of the sides are the rows of STATE.md. SetScale: a part that sets a number sets it for the Tier 1 gun, and Tier 2 multiplies that by its own scale.
  function tier2() {
    return Object.keys(P.FAMILY)
      .flatMap((f) => (P.BASES[f][2] ? [[f, P.BASES[f][2]]] : ['soviets', 'allies', 'empire'].map((s) => [f, P.BASES[f][s]])))
      .map(([f, b]) => {
        const n = {};
        for (const k in b) if (NUM[k]) for (const [name, v] of units(k, b[k], 'set')) n[name] = v;
        const s = {};
        for (const k in b.scale) s[NUM[k][0]] = round(b.scale[k]);
        return { Name: b.id, DisplayName: b.name, Family: FAM[f], ...n, SetScale: s };
      });
  }
  // the one Tier 1 gun that is not in DT_Weapons yet, with my numbers
  const tier1 = () =>
    ['assault'].map((f) => {
      const b = P.BASES[f][1];
      return {
        Name: b.id,
        DisplayName: b.name,
        Family: FAM[f],
        ...Object.fromEntries(
          Object.keys(b)
            .filter((k) => NUM[k])
            .flatMap((k) => units(k, b[k], 'set')),
        ),
      };
    });
  const levels = () =>
    [2, 3, 4, 5].map((l) => ({
      Name: 'Level_0' + l,
      Level: l,
      XpNeeded: M.MODES.player.need[l],
      PickKind: { 2: 'Amp', 3: 'Variant', 4: 'Amp', 5: 'SubVariant' }[l],
      CardCount: 3,
      CardsComeFrom: { 2: 'Luck', 3: 'Pack', 4: 'Luck', 5: 'Variant' }[l], // the pack: three variants a player picks before the match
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
  // finished guns with the numbers that have to come out, so the import can be checked against something. A number that is not listed has to be 0
  const listed = (g) => Object.fromEntries(Object.entries(numbers(g)).filter(([, v]) => v !== 0));
  function checks(guns) {
    return guns.map((g) => {
      const b = P.build(g),
        code = P.code(g).split('-');
      return {
        BaseRow: code[0],
        PartNumbers: code.slice(1).map(Number),
        DisplayName: P.name(g),
        Always: listed(b),
        ...(b.loads ? { Chambers: b.loads.map(listed) } : {}),
        ...Object.fromEntries(
          (b.modes || []).flatMap((m) => {
            const two = m.id === 'running-shot' ? ['Moving', 'Standing'] : HOLD.has(m.id) ? ['Holding', 'NotHolding'] : ['Standing', 'Moving'];
            return [[two[0], listed(m.a)], ...(m.b ? [[two[1], listed(m.b)]] : [])];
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
  root.EXPORT = { NUM, SKIP, parts, changes, tier1, tier2, levels, builds, checks, streams, csv, numbers, pascal };
  if (node) module.exports = root.EXPORT;
})(typeof self !== 'undefined' ? self : globalThis);
