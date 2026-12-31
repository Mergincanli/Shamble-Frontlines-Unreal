// Round 3: the variants Mustafa brought back from his own playing. His words and his numbers, and everything that hangs on them.
// The tricks behind them are in round3.js.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    C = root.CARDS || (node && require('../../levels/page/cards.js'));
  if (node) require('./round3.js');
  const { again, on, N, B, A } = C.KIT3;

  // ================================================================ AMK-9: the bayonet charge
  C.add('rifle', {
    variants: [
      {
        id: 'bayonet-charge',
        no: 262,
        his: 1,
        nick: 'Bayonet',
        tags: 'close moving',
        word: ['KRAK!', 'SHUNK!'],
        name: 'Bayonet charge',
        play: 'A round in the gun, a blade on the end, and R. You storm at the man you point at, and nothing stops you any more. Not even you.',
        gain: 'R with a round in: you storm 7 m, and whoever the blade touches is dead',
        price: 'You can hardly turn. Hit nobody and you stumble for 0.8 seconds. Once in five seconds',
        see: 'A man bent forward behind a long blade, faster than anybody in the street',
        hear: 'CHAAARGE!',
        short: (b) => `R: storm ${b.charge[0]} m, the blade kills`,
        build: [B, A],
        from: [],
        ops: [
          ['charge', 'set', [7, 10.5, 0.8, 5]],
          ['raise', 'add', 0.05],
        ],
      },
    ],
    subs: {
      'bayonet-charge': [
        {
          id: 'charge-together',
          no: 263,
          nick: 'AllTogether',
          tags: 'team group',
          name: 'All together now',
          play: 'You shout, and everybody next to you runs along with his gun in front of him.',
          gain: 'Two friends within 6 m storm along, and each stab of theirs does 55',
          price: 'Alone it is the plain charge',
          short: (b) => `${b.chargeMates[0]} friends storm along, ${b.chargeMates[1]} each`,
          build: [B],
          from: [],
          ops: [['chargeMates', 'set', [2, 55]]],
        },
        {
          id: 'skewer',
          no: 264,
          nick: 'Skewer',
          tags: 'group close',
          name: 'Skewer',
          play: 'The first one doesn’t stop you. Nor does the second.',
          gain: 'The blade goes on: two men behind him take 70 each',
          price: 'Only while they stand in your way',
          short: (b) => `Goes on through ${b.chargeOn[0]} more, ${b.chargeOn[1]} each`,
          build: [B],
          from: [],
          ops: [['chargeOn', 'set', [2, 70]]],
        },
        {
          id: 'powder-blade',
          no: 265,
          nick: 'PowderBlade',
          tags: 'group close',
          name: 'Powder on the blade',
          play: 'The round in your gun goes off at the end of the blade. You fly one way, they fly the other.',
          gain: 'Where the blade hits, a blast of 60 within 2.2 m throws everybody back, you too',
          price: 'You land 1.6 m further back',
          short: (b) => `The hit explodes: ${b.chargeBoom[0]} around`,
          build: [B],
          from: [],
          ops: [['chargeBoom', 'set', [60, 2.2]]],
        },
      ],
    },
    recipes: [
      {
        id: 'one-more',
        no: 266,
        nick: 'OneMore',
        tags: 'close moving',
        name: 'One more!',
        need: ['rifle-second-wind', 'bayonet-charge'],
        play: 'The first one falls, and you are already running at the next.',
        gain: 'A kill with the blade and you can storm again at once',
        price: '',
        short: () => 'A kill, and you storm again',
        build: [B],
        from: [],
        ops: [['chargeMore', 'set', 1]],
      },
    ],
  });

  // ================================================================ BreakRifle: piercing rounds and the Ballista
  C.add('break', {
    amps: [
      {
        id: 'piercing-ammo',
        no: 267,
        his: 1,
        name: 'Piercing ammo',
        place: 'load',
        tags: 'control one',
        show: 'shield',
        play: 'He hides behind his shield and feels safe. You aim at the middle of it.',
        gain: 'Goes through riot shields, and through the man behind one',
        price: 'A tenth less damage, and a shield takes another quarter',
        see: 'A long thin steel point',
        hear: 'THOOM-tschk',
        short: () => 'Goes through riot shields',
        build: [B],
        from: [],
        ops: [
          ['breach', 'set', 0.75],
          ['pierce', 'set', 0.75],
          ['dmg', 'mul', 0.9],
          ['soft', 'add', 0.05], // my guess: the counting knows no shields
        ],
      },
    ],
    variants: [
      {
        id: 'ballista',
        no: 268,
        his: 1,
        nick: 'Ballista',
        tags: 'control vehicle',
        show: 'car',
        word: ['THWUNK!', 'THOOM!'],
        name: 'Ballista',
        play: 'The bolt hits the car, the rope flies off it and bites into the street. Now the driver gets three metres to play with.',
        gain: 'A hit ties a car or a man to an anchor in the street: 2.5 m of rope for six seconds',
        price: 'Each bolt does a twentieth less damage',
        see: 'A brown rope from the car to an iron hook in the ground',
        hear: 'THOOM-zzzip-THWUNK',
        short: (b) => `Ties cars and men down: ${b.tether[0]} m for ${b.tether[1]} s`,
        build: [B, A],
        from: [],
        ops: [
          ['tether', 'set', [2.5, 6, 3]],
          ['dmg', 'mul', 0.95],
        ],
      },
    ],
    subs: {
      ballista: [
        {
          id: 'tied-together',
          no: 269,
          nick: 'TwoOnARope',
          tags: 'group control',
          show: 'car',
          name: 'Two on one rope',
          play: 'You hit the car, and then the man next to it. Now they are going to the same place.',
          gain: 'The next one you hit is tied to the first: 1.8 m of rope, and each feels half of what the other takes',
          price: 'You need the second hit within six seconds',
          short: (b) => `Next hit: both on one rope, half the pain each`,
          build: [B],
          from: [],
          ops: [['tie', 'set', [1.8, 0.5]]],
        },
        {
          id: 'zipline',
          no: 270,
          nick: 'ZipLine',
          tags: 'moving close',
          name: 'Zipline',
          play: 'He hangs on one end of the rope. You take the other one and jump.',
          gain: 'R with a round in: you fly along the rope to him, and your boots do 45',
          price: 'Then you stand next to him. Once in four seconds',
          short: (b) => `R: fly to him, boots first, ${b.zip[0]}`,
          build: [B, A],
          from: [],
          ops: [['zip', 'set', [45, 4]]],
        },
        {
          id: 'winch',
          no: 271,
          nick: 'Winch',
          tags: 'control reload',
          show: 'car',
          name: 'Winch',
          play: 'Every time you load, the rope gets shorter. He knows what comes at the end of it.',
          gain: 'Every reload pulls him 1.3 m closer to the anchor. There he takes 35 and lies still',
          price: 'It takes two reloads, and he can still shoot',
          short: (b) => `Every reload pulls him ${b.winch[0]} m, then ${b.winch[1]}`,
          build: [B],
          from: [],
          ops: [['winch', 'set', [1.3, 35]]],
        },
      ],
    },
    recipes: [
      {
        id: 'ship-chain',
        no: 272,
        nick: 'ShipChain',
        tags: 'control vehicle',
        name: 'Ship’s chain',
        need: ['break-heavy-round', 'ballista'],
        play: 'No rope this time. A chain.',
        gain: 'The chain is half as long and holds twice as long: 1.2 m for twelve seconds',
        price: '',
        short: (b) => `A chain: ${b.tether[0]} m for ${b.tether[1]} s`,
        show: 'car',
        build: [B],
        from: [],
        ops: [['tether', 'set', [1.2, 12, 1.2]]],
      },
    ],
  });

  // ================================================================ VAR-72: the magnet grenade (the Swarm of round 2, the way he wants it)
  again('assault', 'swarm', {
    his: 1,
    name: 'Magnet grenade',
    play: 'The first round of a magazine is the grenade. A magnet pops out, and every bullet near it, yours or theirs, starts to circle. You feed it, and you count to four.',
    gain: 'The magnet catches everything shot within 2.8 m of it. After 4 seconds it goes off like a grenade, and every caught bullet flies out again',
    price: 'Four seconds is long enough to run away. What it catches hits nobody on the way in',
    see: 'A red and white magnet with a ring of bullets around it',
    hear: 'POP… vwip-vwip-vwip… FWROOOSH',
    short: (b) => `Catches all bullets, bursts after ${b.swarm[0]} s`,
    tags: 'group hold',
    ops: [
      ['swarm', 'set', [4, 13, 2.8, 4]],
      ['swarmBlast', 'set', [50, 2.5]],
    ],
  });
  again('assault', 'on-his-back', {
    play: 'The magnet sticks to the man you hit. His friends had better leave him.',
    gain: 'Throw it at a man and it sticks to him, so he can’t run from it',
    price: 'Beside him it lies in the street like before',
    short: () => 'Sticks to a man and walks along',
    ops: [['swarmMan', 'set', 1]],
  });
  again('assault', 'walking-swarm', {
    play: 'You lead the magnet by your pointer, like a dog.',
    gain: 'It rolls 3.5 m a second to where you point',
    price: 'It reaches 2.4 m, not 2.8',
    short: () => 'It rolls to where you point',
    ops: [
      ['swarmWalk', 'set', 3.5],
      ['swarm', 'set', [4, 13, 2.4, 4]],
    ],
  });
  again('assault', 'never-lets-go', {
    play: 'It doesn’t go off any more. As long as you feed it, nobody gets past.',
    gain: 'The bullets keep circling and cut everybody within 2.2 m, four times a second, more with every bullet',
    price: 'Stop feeding and it dies within two seconds',
    short: () => 'Never goes off, keeps cutting',
    ops: [['swarmSaw', 'set', 0.15]],
  });
  again('assault', 'angry-swarm', {
    name: 'Short fuse',
    play: 'It is full in half the time, and it doesn’t like waiting.',
    gain: 'Goes off after 2.4 seconds, 4.6 m around',
    price: 'Less time to feed it',
    short: (b) => `Goes off after ${b.swarm[0]} s, ${b.swarm[3]} m around`,
    ops: [['swarm', 'set', [2.4, 13, 2.8, 4.6]]],
  });

  // ================================================================ pistol: Pocketful, his rule
  again('pistol', 'pocketful', {
    his: 1,
    name: 'Pocketful',
    play: 'Empty? You throw it at his head. If it hits, the next one is already in your hand. If it doesn’t, you look silly.',
    gain: 'Empty: you throw the pistol, 9 m far, 15 damage. Hit, and you pull out the same gun, full, at once',
    price: 'Miss, and you pull out the same gun, empty, and have to load it first. Each round does a quarter less',
    see: 'A pistol that turns over in the air',
    hear: 'click… whoosh… BONK!',
    short: (b) => `Empty? Throw it: hit = full gun, miss = empty`,
    tags: 'reload close',
    ops: [
      ['toss', 'set', [15, 0.45]],
      ['dmg', 'mul', 0.74],
    ],
  });
  again('pistol', 'comes-back-loaded', {
    name: 'Bonk, bonk, bonk',
    play: 'It hits him, jumps up, and looks around for the next head.',
    gain: 'The thrown pistol jumps on to two more heads',
    price: 'They have to stand within 7 m of each other',
    see: 'A pistol that hops from helmet to helmet',
    hear: 'BONK! bonk! bonk!',
    short: (b) => `Jumps on to ${b.tossOn} more heads`,
    tags: 'group reload',
    ops: [['tossOn', 'set', 2]],
  });
  again('pistol', 'keeps-firing', {
    play: 'The gun you threw lands, spins and goes on. You come in from the other side.',
    gain: 'It lands, spins, and still fires three rounds at whoever is near it',
    price: 'It doesn’t care much where it aims',
    short: (b) => `It lands, spins and fires ${b.tossSpin} more`,
    ops: [['tossSpin', 'set', 3]],
  });
  again('pistol', 'left-and-right', {
    play: 'One in each hand. You empty both and throw both.',
    gain: 'Two lines with every pull, and two pistols to throw: one hit is enough',
    price: 'Each round does two fifths less, and a missed throw takes longer to load',
    short: () => 'A pistol in each hand, throw both',
    ops: [
      [
        'lines',
        'set',
        [
          [0, -0.24],
          [0, 0.24],
        ],
      ],
      ['dmg', 'mul', 0.62],
      ['swap', 'mul', 1.25],
    ],
  });
  again('pistol', 'juggler', {
    play: 'Punch, pistol, punch, pistol.',
    gain: 'Every punch puts a full pistol in your hand',
    price: '',
    short: () => 'A punch, and the gun is full',
    ops: [['stabPistol', 'set', 1]],
  });

  // ================================================================ revolver: Russian roulette
  const BAG = [
    [
      'boom', // it goes off where it lands
      [
        ['splash', 'set', 38],
        ['splashR', 'set', 2.3],
      ],
    ],
    ['glove', [['surprise', 'set', 4]]], // a boxing glove: four metres back
    [
      'flag', // a little flag that says BANG!, and the next round comes at once
      [
        ['surprise', 'set', 5],
        ['dmg', 'mul', 0],
      ],
    ],
    ['swap', [['surprise', 'set', 1]]], // you stand where he stood
    ['balloon', [['surprise', 'set', 2]]], // up he goes
    [
      'split', // eight small ones in a fan
      [
        ['pellets', 'set', 8],
        ['fan', 'set', 9],
        ['dmg', 'mul', 0.2],
      ],
    ],
    ['dance', [['surprise', 'set', 3]]], // he can't help it
    ['boomerang', [['surprise', 'set', 6]]], // and once more on the way back
    [
      'gold', // twice the bang
      [
        ['dmg', 'mul', 2.2],
        ['pierce', 'set', 1],
      ],
    ],
    [
      'rubber', // off four walls, harder each time
      [
        ['bounce', 'set', 4],
        ['bounceKeep', 'set', 1.15],
        ['bend', 'set', 25],
      ],
    ],
    [
      'kick', // the biggest one, and you fly backwards
      [
        ['surprise', 'set', 7],
        ['dmg', 'mul', 1.5],
        ['splash', 'set', 30],
        ['splashR', 'set', 2.6],
      ],
    ],
    ['glue', [['slow', 'set', [0.92, 1.8, 1]]]], // stuck to the street
  ];
  again('revolver', 'wild-wheel', {
    his: 1,
    name: 'Russian roulette',
    play: 'Six chambers, six surprises, and nobody knows which comes next. Not him, not you.',
    gain: 'At every reload six out of twelve surprises go into the wheel: a blast, a boxing glove, a balloon, he dances, you swap places, a golden one…',
    price: 'One of them is a little flag that says BANG!',
    see: 'Every shot looks different',
    hear: 'click… ?',
    short: () => 'Six rounds, six surprises out of twelve',
    tags: 'luck group',
    nick: 'Roulette',
    ops: [
      ['mix', 'set', BAG],
      ['drawn', 'set', 6],
      ['dmg', 'mul', 0.82],
    ],
  });
  again('revolver', 'turn-the-wheel', {
    play: 'You peek. You don’t like it. You turn the wheel.',
    gain: 'You see what comes next, and R sends it to the back',
    price: 'With rounds left in it R no longer reloads',
    short: () => 'See the next one, R turns the wheel',
    ops: [['wheelPick', 'set', 1]],
  });
  again('revolver', 'same-again', {
    play: 'The surprise that killed him goes straight back into its chamber.',
    gain: 'A kill gives you the same surprise again, for free',
    price: 'Only a kill counts',
    short: () => 'A kill: the same surprise again',
    ops: [['wheelSame', 'set', 1]],
  });
  again('revolver', 'one-is-gold', {
    name: 'One is gold',
    play: 'Five plain rounds and a golden one, and you never know which pull it is.',
    gain: 'The golden round goes through everybody and does 2.5 times as much',
    price: 'The other five are plain, no surprises',
    short: () => 'One golden round, somewhere',
    ops: [
      [
        'mix',
        'set',
        [
          ['plain', []],
          ['plain', []],
          ['plain', []],
          ['plain', []],
          ['plain', []],
          [
            'gold',
            [
              ['dmg', 'mul', 2.5],
              ['pierce', 'set', 1],
            ],
          ],
        ],
      ],
      ['dmg', 'mul', 1.15],
    ],
  });
  C.BAG = BAG;
  if (node) module.exports = C;
})(typeof self !== 'undefined' ? self : globalThis);
