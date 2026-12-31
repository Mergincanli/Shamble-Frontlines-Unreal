// Round 3, older amps that were only a number and now do something: same part number, same place on the gun, a new idea.
// The tricks first, then the cards. The drawings are in art-better.js.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    C = root.CARDS || (node && require('../../levels/page/cards.js')),
    T = root.TRICKS || (node && require('./tricks.js'));
  if (node) require('./round3.js');
  const { again, on, B, A } = C.KIT3,
    { near, to, live, sees, say, nearest, PI } = T.kit;

  // a gun that changes while you fight: every world gets a copy of its own, so the numbers on the page stay what they are
  const own = (W) => {
    const g = W.g;
    W.g = { ...g, modes: (g.modes || []).map((m) => ({ ...m, a: { ...m.a }, b: m.b ? { ...m.b } : null })) };
    W.trick.own = [W.g, ...W.g.modes.flatMap((m) => [m.a, m.b].filter(Boolean))].map((x) => [x, { ...x }]);
  };
  const each = (W, f) => (W.trick.own || []).forEach(([x, was]) => f(x, was));
  // so many steps of `s` metres further
  const reach = (W, n, s, thin = 0) =>
    each(W, (x, was) => {
      x.full = was.full + n * s;
      x.end = was.end + n * s;
      x.reach = was.reach + n * s;
      x.fan = was.fan * (1 - thin * n);
    });
  const flat = (W, f, s, a) => {
    if (f.car || f.hp <= 0) return;
    W.hold(f, s);
    f.lieT = W.t;
    f.lie = W.t + s;
    f.lieA = a;
  };

  T.add({
    own: {
      liarNose: 0, // [metres longer after a miss, how often]
      stuffed: 0, // [shells, metres they shove, seconds he stands there]
      popcorn: 0, // [metres they hop, share of a pellet, pellets a shot]
      elbow: 0, // [damage, metres, seconds until the next one]
      sew: 0, // [hits in a row, seconds, share slower]
      coffee: 0, // [share faster per cup, cups, share wider per cup]
      bumper: 0, // [metres, seconds on the ground, metres he can be away from his friend]
      breath: 0, // [seconds a step, steps, more damage per step, metres thicker per step, gasp after seconds, gasp seconds]
      crybaby: 0, // seconds
      tentPeg: 0, // [share slower per hit, hits, seconds stuck]
      accordion: 0, // [seconds without a shot, seconds a round]
      blower: 0, // [metres longer per hit, how often]
    },
    units: {
      liarNose: [
        ['NoseCm', 'NoseStepCount'],
        [100, 1],
        ['A miss makes the barrel this much longer', 'so often. A hit makes it short again'],
      ],
      stuffed: [
        ['StuffedShellCount', 'StuffedShoveCm', 'StuffedHoldS'],
        [1, 100, 1],
        ['The first shells of a full gun', 'shove him this far', 'and he stands still so long'],
      ],
      popcorn: [
        ['PopcornHopCm', 'PopcornDamageShare', 'PopcornCount'],
        [100, 1, 1],
        ['A pellet that hits nobody pops and hops to the next enemy this close', 'and does this share of its damage', 'so many a shot'],
      ],
      elbow: [
        ['ElbowDamage', 'ElbowCm', 'ElbowCooldownS'],
        [1, 100, 1],
        ['Whoever comes this close gets the magazine in his ribs', 'this close', 'until the next one'],
      ],
      sew: [
        ['SewHitCount', 'SewS', 'SewSlowShare'],
        1,
        ['So many hits in a row on the same enemy sew his boots together', 'for so long', 'he is this much slower and can not shoot'],
      ],
      coffee: [
        ['CoffeeRateShare', 'CoffeeCupCount', 'CoffeeSpreadShare'],
        1,
        ['Every kill makes the gun this much faster', 'up to so many cups, until you die', 'and the cone this much wider'],
      ],
      bumper: [
        ['BumperCm', 'BumperDownS', 'BumperFindCm'],
        [100, 1, 100],
        ['A hit throws him this far', 'whoever he bumps into goes down with him for so long', 'he flies to a friend this close'],
      ],
      breath: [
        ['BreathStepS', 'BreathStepCount', 'BreathDamageShare', 'BreathThickCm', 'BreathGaspAfterS', 'BreathGaspS'],
        [1, 1, 1, 100, 1, 1],
        [
          'Standing still, every so long the next round grows a step',
          'up to so many steps',
          'each step does this much more',
          'and is this much thicker',
          'after so long you gasp and lose it',
          'and the gun waits so long',
        ],
      ],
      crybaby: ['CrybabyS', 1, 'Whoever you hit cries out loud for so long, so your side hears where he is'],
      tentPeg: [
        ['TentPegSlowShare', 'TentPegHitCount', 'TentPegStuckS'],
        1,
        ['Every hit in a row drives him into the ground and makes him this much slower', 'after so many hits he is stuck', 'for so long'],
      ],
      accordion: [
        ['AccordionPauseS', 'AccordionRoundS'],
        1,
        ['After so long without a shot', 'the magazine squeezes a round back in every so many seconds'],
      ],
      blower: [
        ['BlowerCm', 'BlowerStepCount'],
        [100, 1],
        ['A hit rolls the barrel out this much further', 'so often. A miss rolls it up again'],
      ],
    },
    cost: {
      lines: (g, n) => (g.popcorn ? g.popcorn[2] : 0) + (g.bumper ? 1 : 0),
      things: (g) => (g.popcorn ? g.popcorn[2] : 0),
    },
    live: {
      popcorn(W, o) {
        if (W.t < o.at) return true;
        if (o.f.hp > 0 && near(o.f, { x: o.x1, y: o.y1 }) < 1.1) W.harm(o.f, o.d, o.a);
        return false;
      },
    },
    hooks: {
      start(W) {
        const g = W.g;
        for (const f of W.foes || []) Object.assign(f, { sewn: 0, sewT: 0, peggy: 0, stuck: 0, cry: 0 });
        if (g.liarNose || g.coffee || g.blower) own(W);
        W.trick.cups = W.trick.grown = 0;
      },
      died(W) {
        if (W.trick.cups) {
          W.trick.cups = 0;
          brew(W);
        }
      },
      kill(W, f) {
        const q = W.trick,
          g = W.g;
        if (g.coffee && q.cups < g.coffee[1]) {
          q.cups++;
          q.sip = W.t;
          brew(W);
          say(W, q.cups === g.coffee[1] ? 'WIDE AWAKE!' : 'SLURP!', W.me.x, W.me.y - 0.4, 34);
        }
        void f;
      },
      pellet(W, g, p) {
        if (g.breath) {
          const n = lungs(W, g);
          p.dmg *= 1 + n * g.breath[2];
          p.fat = (p.fat || 0) + n * g.breath[3];
        }
      },
      rays(W, g, rays) {
        if (!g.popcorn) return;
        let n = 0;
        for (const o of rays) {
          if (o.hits.length || o.end === 'foe' || n >= g.popcorn[2]) continue;
          // it stops where the street is wide open too: the last metres of a pellet are on the ground
          const [x, y] = o.pts[o.pts.length - 1],
            [x0, y0] = o.pts[o.pts.length - 2],
            l = Math.hypot(x - x0, y - y0) || 1;
          let best = null,
            bd = g.popcorn[0];
          for (const f of live(W)) {
            // anywhere along its last stretch
            const u = Math.max(0, Math.min(1, ((f.x - x0) * (x - x0) + (f.y - y0) * (y - y0)) / (l * l) - 0.3 / l)),
              at = { x: x0 + (x - x0) * u, y: y0 + (y - y0) * u },
              d = near(f, at);
            if (d < bd && sees(W, at, f)) {
              bd = d;
              best = { f, at };
            }
          }
          if (!best) continue;
          n++;
          o.pts[o.pts.length - 1] = [best.at.x, best.at.y];
          W.things.push({
            kind: 'popcorn',
            t: W.t,
            at: W.t + 0.2 + W.luck() * 0.14,
            x: best.at.x,
            y: best.at.y,
            x1: best.f.x + (W.luck() - 0.5) * 0.3,
            y1: best.f.y + (W.luck() - 0.5) * 0.3,
            f: best.f,
            a: to(best.at, best.f),
            d: g.dmg * g.popcorn[1],
            s: W.luck(),
          });
        }
        if (n && !(W.trick.popT > W.t)) {
          W.trick.popT = W.t + 1.2;
          const o = W.things[W.things.length - 1];
          say(W, 'POP-POP!', o.x, o.y, 36);
        }
      },
      got(W, g, got) {
        const q = W.trick,
          u = W.gun;
        for (const [f, d] of got) {
          if (f.car || f.hp - d <= 0.01) continue;
          const a = f.from ?? to(W.me, f);
          if (g.stuffed && u.left > g.mag - g.stuffed[0] * g.eat && !(f.shovT > W.t)) {
            f.shovT = W.t + 0.4;
            W.fling(f, a, g.stuffed[1]);
            W.hold(f, g.stuffed[2]);
            say(W, 'FWUMP!', f.x, f.y, 40);
          }
          if (g.crybaby) {
            if (!(f.cry > W.t)) f.sob = W.t + 0.35;
            f.cry = W.t + g.crybaby;
          }
          if (g.tentPeg) {
            const [s, n, hold] = g.tentPeg;
            f.peggy = f.peggyT > W.t ? Math.min(n, (f.peggy || 0) + 1) : 1;
            f.peggyT = W.t + 2.5;
            f.trip = Math.max(f.tripT > W.t ? f.trip : 0, s * f.peggy);
            f.tripT = W.t + 2.5;
            if (f.peggy === n && !(f.stuck > W.t)) {
              f.stuck = f.peggyT = W.t + hold;
              W.hold(f, hold);
              say(W, 'STUCK!', f.x, f.y, 44);
            } else say(W, ['TOK!', 'TOK!!', 'TOK!!!'][f.peggy - 1], f.x, f.y, 24 + f.peggy * 6);
          }
          if (g.bumper && !(f.lie > W.t)) {
            const o = nearest(W, f, g.bumper[2], (z) => z !== f && !z.car && !(z.lie > W.t) && sees(W, f, z)),
              b = o ? to(f, o) : a;
            q.bump = q.bump || [];
            W.fling(f, b, o ? Math.max(0.5, near(f, o) - 0.75) : g.bumper[0]);
            if (o) q.bump.push({ f, o, b, at: W.t + 0.16 });
          }
        }
        if (g.sew) {
          for (const f of W.foes) {
            if (!got.has(f)) {
              f.sewn = 0;
              continue;
            }
            f.sewn = (f.sewn || 0) + 1;
            if (f.sewn >= g.sew[0] && f.hp - got.get(f) > 0 && !f.car && !(f.sewT > W.t)) {
              f.sewn = 0;
              f.sewT = W.t + g.sew[1];
              f.trip = Math.max(f.tripT > W.t ? f.trip : 0, g.sew[2]);
              f.tripT = f.sewT;
              W.quiet(f, g.sew[1]);
              say(W, 'STITCH!', f.x, f.y, 36);
            }
          }
        }
      },
      after(W, g, rays, got) {
        const q = W.trick;
        if (!rays.length) return;
        if (g.liarNose) {
          const was = q.grown;
          q.grown = got.size ? 0 : Math.min(g.liarNose[1], q.grown + 1);
          if (q.grown !== was) {
            reach(W, q.grown, g.liarNose[0], 0.05);
            q.noseT = W.t;
            say(W, got.size ? 'SNAP!' : 'CREEEAK', W.me.x, W.me.y - 0.4, 30);
          }
        }
        if (g.blower) {
          const was = q.grown;
          q.grown = got.size ? Math.min(g.blower[1], q.grown + 1) : 0;
          if (q.grown !== was) {
            reach(W, q.grown, g.blower[0], 0.06);
            q.noseT = W.t;
            say(W, got.size ? 'TOOT!' : 'PFFFT', W.me.x, W.me.y - 0.4, 30);
          }
        }
        if (g.breath) q.inT = W.t;
      },
      step(W, dt) {
        const g = W.g,
          q = W.trick,
          u = W.gun,
          me = W.me;
        if (g.breath) {
          if (u.stand < 0.05 || me.dead) q.inT = W.t;
          else if (W.t - (q.inT || 0) > g.breath[4]) {
            q.inT = W.t + g.breath[5];
            u.wait = Math.max(u.wait, g.breath[5]);
            say(W, 'PFFFAAAH!', me.x, me.y - 0.3, 36);
          }
        }
        if (g.accordion && !g.heat && !u.load && u.wait <= 0 && u.idle > g.accordion[0] && u.left < g.mag) {
          q.air = (q.air || 0) + dt;
          if (q.air >= g.accordion[1]) {
            q.air = 0;
            u.left++;
            q.squeeze = W.t;
          }
        }
        if (g.elbow && !(q.elbowT > W.t) && !me.dead) {
          const f = nearest(W, me, g.elbow[1], (z) => !z.car && sees(W, me, z));
          if (f) {
            q.elbowT = W.t + g.elbow[2];
            q.elbowAt = { t: W.t, a: to(me, f) };
            W.harm(f, g.elbow[0], to(me, f));
            W.fling(f, to(me, f), 0.9);
            W.hold(f, 0.45);
            say(W, 'OOF!', f.x, f.y, 40);
          }
        }
        if (q.bump && q.bump.length)
          q.bump = q.bump.filter((b) => {
            if (W.t < b.at) return true;
            if (b.f.hp > 0 && b.o.hp > 0 && near(b.f, b.o) < 1.5) {
              flat(W, b.f, g.bumper[1], b.b + PI);
              flat(W, b.o, g.bumper[1], b.b);
              W.fx.push({ kind: 'pop', t: W.t, x: (b.f.x + b.o.x) / 2, y: (b.f.y + b.o.y) / 2 });
              say(W, 'BONK!', (b.f.x + b.o.x) / 2, (b.f.y + b.o.y) / 2, 44);
            }
            return false;
          });
        if (g.crybaby)
          for (const f of live(W))
            if (f.cry > W.t && W.t > (f.sob || 0)) {
              f.sob = W.t + 0.75;
              say(W, ['OW!', 'OUCH!', 'MUMMY!'][Math.floor(W.luck() * 3)], f.x, f.y, 26);
            }
      },
    },
  });
  // how many steps the round has grown by now
  function lungs(W, g) {
    if (W.gun.stand < 0.05) return 0;
    return Math.max(0, Math.min(g.breath[1], Math.floor((W.t - (W.trick.inT || 0)) / g.breath[0])));
  }
  function brew(W) {
    const n = W.trick.cups,
      c = W.g.coffee;
    each(W, (x, was) => {
      const k = 1 / (1 + c[0] * n);
      x.beat = was.beat * k;
      x.burstBeat = was.burstBeat * k;
      x.burstRest = was.burstRest * k;
      x.fan = was.fan * (1 + c[2] * n);
    });
  }
  T.lungs = lungs;

  // ================================================================ the cards
  const NEW = { round: 3, better: 1, from: [], on: undefined, alt: undefined, alt2: undefined };
  const redo = (f, id, was, o) => again(f, id, { ...NEW, was, ...o });

  redo('shotgun', 'long-barrel', 'Long barrel', {
    name: 'Liar’s nose',
    tags: 'far one',
    play: '“I never miss.” CREAK. The barrel grows a bit. Say it three times and you hit him anyway.',
    gain: 'Every miss makes the barrel 1.5 m longer, up to 4.5 m, and tighter. The next hit snaps it back',
    price: 'Slower to raise, and you walk 3% slower',
    see: 'A wooden nose that grows out of the muzzle',
    hear: 'creeeak… SNAP',
    short: (b) => `Miss: ${b.liarNose[0]} m longer, up to ${b.liarNose[1]}×`,
    build: [B, A],
    ops: [
      ['full', 'add', 0.5],
      ['end', 'add', 0.5],
      ['liarNose', 'set', [1.5, 3]],
      ['raise', 'add', 0.08],
      ['move', 'mul', 0.97],
    ],
  });
  on('shotgun', 'long-barrel', 'firecracker', {
    gain: 'The ball flies a third faster, so fewer people step away',
    price: 'Slower to raise, and you walk 3% slower',
    short: () => 'The ball flies ⅓ faster',
    ops: [
      ['lob', 'set', [27, 2.4]],
      ['raise', 'add', 0.08],
      ['move', 'mul', 0.97],
    ],
  });
  redo('shotgun', 'big-magazine', 'Bigger magazine', {
    name: 'Overstuffed',
    tags: 'magazine control',
    play: 'Six go in. You push. Seven. You kneel on it. Nine. The first three can’t wait to get out.',
    gain: 'Nine shells instead of six, and the first three of a full gun shove him 1.6 m',
    price: 'You walk 3% slower, and a full reload takes longer',
    see: 'A tube with a bulge, and somebody who slides back',
    hear: 'FWUMP!',
    short: (b) => `First ${b.stuffed[0]} shove him ${b.stuffed[1]} m`,
    build: [B, A],
    ops: [
      ['mag', 'mul', 1.5],
      ['move', 'mul', 0.97],
      ['stuffed', 'set', [3, 1.6, 0.35]],
    ],
  });
  redo('shotgun', 'small-shot', 'More, smaller pellets', {
    name: 'Popcorn',
    tags: 'close group',
    play: 'Small, hot and full of air. What misses isn’t finished yet: pop, and it hops into somebody’s collar.',
    gain: '11 small pellets. Whatever misses pops once more and hops to an enemy within 2.2 m, for half the damage',
    price: 'Each pellet does a fifth less, and drops off sooner',
    see: 'White fluff that jumps out of the street',
    hear: 'BLAM, pop-pop-pop',
    short: (b) => `A miss pops and hops ${b.popcorn[0]} m`,
    build: [B, A],
    ops: [
      ['pellets', 'mul', 1.375],
      ['dmg', 'mul', 0.79],
      ['end', 'mul', 0.95],
      ['popcorn', 'set', [2.2, 0.5, 5]],
    ],
  });
  on('shotgun', 'small-shot', 'kicker', {
    gain: '20 pellets instead of 16, and what misses pops once more',
    price: 'Each pellet does a sixth less, and drops off sooner',
    ops: [
      ['pellets', 'add', 2],
      ['dmg', 'mul', 0.82],
      ['full', 'add', -1],
      ['end', 'add', -2],
      ['popcorn', 'set', [2.2, 0.5, 5]],
    ],
  });
  on('shotgun', 'small-shot', 'firecracker', {
    gain: 'Lighter balls: the next one comes a fifth sooner',
    price: 'Each one does 8% less',
    short: () => 'Next ball a fifth sooner',
    ops: [
      ['beat', 'mul', 0.8],
      ['dmg', 'mul', 0.92],
      ['splash', 'mul', 0.92],
    ],
  });
  redo('smg', 'smg-long-magazine', 'Longer magazine', {
    name: 'Elbow room',
    tags: 'magazine close',
    show: 'come',
    play: 'The magazine sticks out so far that nobody can stand next to you. Turn around and somebody says OOF.',
    gain: '16 rounds instead of 13. Whoever comes within 1.7 m gets the magazine in his ribs: 12 damage, and he stops',
    price: 'You walk 4% slower, and the change takes a bit longer',
    see: 'A magazine as long as an arm',
    hear: 'OOF!',
    short: (b) => `Within ${b.elbow[1]} m: OOF, ${b.elbow[0]}`,
    build: [B, A],
    ops: [
      ['mag', 'mul', 1.22],
      ['move', 'mul', 0.96],
      ['swap', 'mul', 1.12],
      ['elbow', 'set', [12, 1.7, 1]],
    ],
  });
  redo('smg', 'smg-first-rounds', 'First rounds', {
    name: 'Sewing machine',
    tags: 'one control',
    show: 'run',
    play: 'Trrrrt, and his left boot belongs to his right boot. He still wants to run. He can hop.',
    gain: 'Four hits in a row sew his boots together: for 1.5 s he hops, half as fast, and can’t shoot',
    price: 'The four have to be on the same man',
    see: 'A white thread around two boots',
    hear: 'trrrrt… boing, boing',
    short: (b) => `${b.sew[0]} hits in a row: he hops, ${b.sew[1]} s`,
    build: [B, A],
    ops: [
      ['sew', 'set', [4, 1.5, 0.55]],
      ['soft', 'add', 0.03], // my guess: on the range only the ones who run show what it is worth
    ],
  });
  redo('smg', 'smg-fast-trigger', 'Faster trigger', {
    name: 'Too much coffee',
    tags: 'hold group',
    play: 'Every kill is another cup. After five you see everything, and your hands do what they like.',
    gain: 'Every kill makes you fire 7% faster, up to five cups',
    price: 'Every cup makes your cone 4% wider. When you die it’s decaf again',
    see: 'A steaming cup on the gun, and a barrel that trembles',
    hear: 'SLURP!',
    short: (b) => `Kill: ${Math.round(b.coffee[0] * 100)}% faster, up to ${b.coffee[1]}×`,
    build: [B, A],
    ops: [['coffee', 'set', [0.07, 5, 0.04]]],
  });
  redo('rifle', 'rifle-push', 'Push round', {
    name: 'Bumper cars',
    tags: 'control group',
    play: 'You hit one, and he can’t help it: he falls into the arms of his best friend.',
    gain: 'A hit throws him into the nearest friend within 3.5 m, and both go down for a second',
    price: 'Raising the gun takes a bit longer',
    see: 'Two men in one heap',
    hear: 'BANG, BONK!',
    short: (b) => `He bumps into a friend: both down ${b.bumper[1]} s`,
    build: [B],
    ops: [
      ['raise', 'add', 0.05],
      ['bumper', 'set', [1.4, 1, 3.5]],
    ],
  });
  redo('rifle', 'rifle-still', 'Steady breath', {
    name: 'Hold your breath',
    tags: 'still one',
    play: 'You stand still and don’t breathe. The round gets thicker and thicker, and so do your cheeks.',
    gain: 'Stand still: every half second the next round is 6% harder and thicker, four times',
    price: 'Wait longer than 3.4 seconds and you gasp for air',
    see: 'A soldier who turns blue, and a line as thick as an arm',
    hear: 'hmmmmpf… PFFFAAAH!',
    short: (b) => `Stand still: thicker, +${Math.round(b.breath[1] * b.breath[2] * 100)}%. Then: gasp`,
    build: [B],
    ops: [['breath', 'set', [0.5, 4, 0.06, 0.07, 3.4, 0.7]]],
  });
  on('rifle', 'rifle-still', 'charged-rifle', {
    price: 'Wait longer than nine seconds and you gasp for air',
    ops: [['breath', 'set', [0.5, 4, 0.06, 0.07, 9, 0.7]]], // the charge alone takes longer than one breath
  });
  redo('rifle', 'rifle-spotter', 'Spotter glass', {
    name: 'Crybaby',
    tags: 'team one',
    play: 'It’s only a scratch, and the whole street has to know.',
    gain: 'Whoever you hit cries OW! for four seconds. You don’t see him behind the wall, you hear where he is',
    price: 'His friends hear it as well',
    see: 'OW! OUCH! above the roofs',
    hear: 'OW! OUCH! MUMMY!',
    short: (b) => `He cries OW! for ${b.crybaby} s`,
    build: [B],
    ops: [
      ['crybaby', 'set', 4],
      ['spot', 'set', 0],
      ['soft', 'add', 0.05], // my guess: worth something to your side, and nobody can count that here
    ],
  });
  redo('semi', 'semi-heavy-ball', 'Heavy ball', {
    name: 'Tent peg',
    tags: 'one control',
    play: 'TOK. TOK. TOK. After three he’s up to his knees in the street and asks for a shovel.',
    gain: 'Every hit drives him deeper: a quarter slower each time. The third in a row, and he’s stuck for 1.3 seconds',
    price: 'The next shot comes 5% later',
    see: 'A man who gets shorter',
    hear: 'TOK! TOK! TOK!',
    short: (b) => `${b.tentPeg[1]} hits: stuck in the street, ${b.tentPeg[2]} s`,
    build: [B],
    ops: [
      ['tentPeg', 'set', [0.25, 3, 1.3]],
      ['dmg', 'mul', 1.04],
      ['beat', 'mul', 1.05],
    ],
  });
  redo('assault', 'ar-big-curve', 'Big curve', {
    name: 'Accordion',
    tags: 'hold magazine',
    play: 'The magazine folds out like an accordion. Stop for a breath, and it breathes in too.',
    gain: '36 rounds instead of 24. Take your finger off and it squeezes a round back in, eight a second',
    price: 'You walk 3% slower, and a reload takes 30% longer',
    see: 'A magazine with folds that goes in and out',
    hear: 'hee-haw, hee-haw',
    short: () => 'Don’t shoot: it fills itself, 8 a second',
    build: [B, A],
    ops: [
      ['mag', 'mul', 1.5],
      ['move', 'mul', 0.97],
      ['swap', 'mul', 1.3],
      ['accordion', 'set', [0.35, 0.125]],
    ],
  });
  redo('revolver', 'pistol-long-barrel', 'Hunting barrel', {
    name: 'Party blower',
    tags: 'far one',
    play: 'You hit him and the barrel rolls out. TOOT! You hit him again. TOOOT! You miss. Pffft.',
    gain: 'Every hit rolls the barrel 2 m further out, up to 8 m, and a bit tighter',
    price: 'One miss rolls it up again, and it comes up a quarter slower',
    see: 'A striped barrel that rolls in and out',
    hear: 'TOOT! … pffft',
    short: (b) => `Hit: ${b.blower[0]} m further, up to ${b.blower[1]}×`,
    build: [B, A],
    ops: [
      ['full', 'add', 1],
      ['end', 'add', 1],
      ['blower', 'set', [2, 4]],
      ['raise', 'mul', 1.25],
    ],
  });
  // ---- their old texts said that you see through the wall, and nobody does in this game
  const knock = {
    gain: 'Your shot hits a wall, and whoever is behind it within 4 m shouts HUH?',
    price: 'Every question costs a round, and everybody hears it',
  };
  again('shotgun', 'knock-knock', knock);
  again('semi', 'semi-knock', knock);
  if (node) module.exports = C;
})(typeof self !== 'undefined' ? self : globalThis);
