// Round 3, 31 December: the ideas Mustafa brought back from his own playing, two guns more, and the amps that every kind of gun shares.
// First the tricks (what they do on the firing range), then the cards. The other sets of this round are set-smg.js, set-rifle.js, set-pistol.js and set-mix.js.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    R = root.RULES || (node && require('../../levels/page/rules.js')),
    C = root.CARDS || (node && require('../../levels/page/cards.js')),
    T = root.TRICKS || (node && require('./tricks.js')),
    SOFT = root.SOFT || (node && require('./soft.js'));
  if (node) require('./more-cards.js');
  const { near, to, turn, live, sees, off, say, boom, fire, BODY, PI } = T.kit;

  // ================================================================ the tricks
  // a line of a table for Unreal: [name there, what one of ours is in Unreal's units, what it means]
  T.UNITS = T.UNITS || {};
  T.COST = T.COST || [];
  const addOld = T.add;
  T.add = (o) => {
    addOld(o);
    Object.assign(T.UNITS, o.units);
    if (o.cost) T.COST.push(o.cost);
    for (const k in o.own || {}) if (!(k in T.UNITS)) throw new Error('No name for Unreal: ' + k);
  };
  Object.assign(T.UNITS, {
    fat: [
      ['FatRoundCount', 'FatRadiusCm', 'FatDamage'],
      [1, 100, 1],
      ['Every so many rounds one is fat', 'it is this much thicker on every side', 'and does this much more'],
    ],
    sweet: ['SweetSpotShare', 1, 'How much of the reload bar is the sweet spot; its middle stays at 72.5%'],
    sweetMiss: ['MissPenaltyS', 1, 'Seconds a press beside the sweet spot costs'],
    sweetRate: ['PerfectRate', 1, 'How much faster the rest of the reload runs after a press inside it'],
    toCar: ['LightVehicleShare', 1, 'The share of its damage a light vehicle takes'],
  });
  // whoever fires, runs along or gets thrown as a friend: a figure in your colours
  const mate = (W, o) => {
    const m = { kind: 'mate', t: W.t, v: 0, walk: 0, dir: W.me.aim, hp: 100, ...o };
    W.things.push(m);
    return m;
  };
  T.kit.mate = mate;
  // one hit on the man closest to a spot
  const nearest = (W, p, r = 99, ok = () => true) =>
    live(W)
      .filter((f) => near(f, p) < r && ok(f))
      .sort((a, b) => near(a, p) - near(b, p))[0];
  T.kit.nearest = nearest;
  const word = (W, t, x, y, s) => say(W, t, x, y, s);

  T.add({
    own: {
      // the shared amps
      sliver: 0, // share of the bar that is a thin gold line in the middle of the sweet spot
      goldS: 0, // seconds of fire that cost no rounds after you hit it
      tries: 0, // a card that is about the sweet spot: the soldier who shoots by himself tries it too
      fumble: 0, // a missed sweet spot fires a wild round by itself, this many times as strong
      slap: 0, // [seconds after the start of a reload, damage of the round you slap back]
      nose: 0, // [metres, share of extra rounds]
      crate: 0,
      smoke: 0, // [metres, seconds]
      aboutTurn: 0, // seconds
      headstone: 0, // [seconds it stands, damage where it lands, metres]
      notToday: 0, // [health you keep, damage of the round on its way back]
      wireKill: 0, // a kill with one of the last so many rounds fills the magazine
      helmet: 0, // [metres beside you, share the shooter takes more, seconds]
      // the bayonet charge
      charge: 0, // [metres, metres a second, seconds you stumble after a miss, seconds until the next one]
      chargeMates: 0, // [mates that run along, damage of their stab]
      chargeOn: 0, // [men it goes on to, damage for each]
      chargeBoom: 0, // [damage, metres]
      chargeMore: 0, // a kill with the blade and you can storm again at once
      // the Ballista
      tether: 0, // [metres of rope, seconds, metres from the hit to the anchor]
      tie: 0, // [metres of rope between two men, share of a hit the other one feels]
      zip: 0, // [damage when your boots land, seconds until the next one]
      winch: 0, // [metres every reload pulls, damage at the anchor]
      breach: 0, // share of the damage that goes through a riot shield
      // the magnet grenade
      swarmBlast: 0, // [damage of the blast itself, more for every caught round]
      // the pistol you throw
      tossOn: 0, // so many more heads it jumps to
      // the roulette
      surprise: 0, // what this chamber does, see KINDS
      drawn: 0, // so many chambers are drawn from the list at every reload, and you don't see which
    },
    units: {
      sliver: ['GoldLineShare', 1, 'Share of the reload bar that is a thin gold line in the middle of the sweet spot'],
      goldS: ['FreeFireS', 1, 'Hit the gold line and your rounds cost nothing for so long, counted from the first shot'],
      tries: ['ShowsSweetSpot', 1, '1: this card is about the sweet spot'],
      fumble: ['FumbleShotShare', 1, 'A missed sweet spot fires one wild round at the closest enemy, this many times as strong'],
      slap: [
        ['SlapWindowS', 'SlapDamage'],
        1,
        ['A round that hits you this soon after you start to reload is slapped back', 'and does this to whoever fired it'],
      ],
      nose: [
        ['CloseReloadCm', 'CloseReloadShare'],
        [100, 1],
        ['End a reload this close to an enemy', 'and the magazine holds this much more'],
      ],
      crate: ['CrateWhileReloading', 1, '1: stand still during a reload and you look like a crate'],
      smoke: [
        ['ReloadSmokeCm', 'ReloadSmokeS'],
        [100, 1],
        ['A reload from empty drops smoke this wide', 'for so long'],
      ],
      aboutTurn: ['TurnAroundS', 1, 'The first hit of a full magazine turns him around for so long'],
      headstone: [
        ['HeadstoneS', 'HeadstoneDamage', 'HeadstoneCm'],
        [1, 1, 100],
        ['Where you die a stone comes up and stays so long', 'it does this to whoever stands there', 'within this distance'],
      ],
      notToday: [
        ['LastRoundHealth', 'LastRoundDamage'],
        1,
        ['Once a life the round that would kill you stops, and you keep this much health', 'it flies back and does this'],
      ],
      wireKill: ['WireRoundCount', 1, 'A kill with one of the last so many rounds fills the magazine at once'],
      helmet: [
        ['HelmetCm', 'HelmetMarkShare', 'HelmetMarkS'],
        [100, 1, 1],
        ['While you reload a helmet on a stick stands this far beside you', 'whoever shoots at it takes this much more', 'for so long'],
      ],
      charge: [
        ['ChargeCm', 'ChargeSpeedCmS', 'ChargeStumbleS', 'ChargeCooldownS'],
        [100, 100, 1, 1],
        [
          'The reload key with a round in: you storm this far, and the blade kills',
          'how fast',
          'hit nobody and you stumble so long',
          'until you can do it again',
        ],
      ],
      chargeMates: [['ChargeMateCount', 'ChargeMateDamage'], 1, ['So many friends near you storm along', 'and each stab does this']],
      chargeOn: [['ChargeNextCount', 'ChargeNextDamage'], 1, ['The blade goes on to so many more men', 'and does this to each']],
      chargeBoom: [
        ['ChargeBlastDamage', 'ChargeBlastCm'],
        [1, 100],
        ['Your round goes off where the blade hits', 'this wide'],
      ],
      chargeMore: ['ChargeAgainOnKill', 1, '1: a kill with the blade and you can storm again at once'],
      tether: [
        ['TetherCm', 'TetherS', 'TetherAnchorCm'],
        [100, 1, 100],
        ['A hit ties him or his vehicle to a rope this long', 'for so long', 'and the anchor lands this far away'],
      ],
      tie: [
        ['TiePairCm', 'TiePairShare'],
        [100, 1],
        ['The next man you hit is tied to the first with a rope this long', 'and each feels this share of what the other takes'],
      ],
      zip: [
        ['ZipDamage', 'ZipCooldownS'],
        1,
        ['The reload key with a round in: you fly along the rope, and your boots do this', 'until you can do it again'],
      ],
      winch: [
        ['WinchCm', 'WinchDamage'],
        [100, 1],
        ['Every reload pulls the rope in by this much', 'and at the anchor he takes this'],
      ],
      breach: ['ShieldPierceShare', 1, 'The share of the damage that goes through a riot shield'],
      swarmBlast: [
        ['MagnetDamage', 'MagnetPerRound'],
        1,
        ['The magnet itself does this when it goes off', 'and this much more for every round it caught'],
      ],
      tossOn: ['ThrownNextCount', 1, 'The thrown pistol jumps on to so many more heads'],
      surprise: ['SurpriseKind', 1, 'What this chamber does: see the list in generator.md'],
      drawn: ['ChamberDrawCount', 1, 'So many chambers are drawn from the list at every reload, and nobody sees which'],
    },
    cost: {
      lines: (g) => (g.swarmBlast ? 2 : 0) + (g.tossOn || 0) / Math.max(1, g.mag) + (g.chargeBoom ? 0.2 : 0) + (g.fumble ? 0.1 : 0),
      things: (g) =>
        (g.crate ? 1 : 0) +
        (g.smoke ? 1 : 0) +
        (g.headstone ? 1 : 0) +
        (g.helmet ? 1 : 0) +
        (g.tether ? 2 : 0) +
        (g.chargeMates ? 0 : 0) +
        (g.tie ? 1 : 0),
    },
    live: {
      // a friend who runs along with the bayonet charge
      mate(W, m, dt) {
        if (m.think) return m.think(m, dt);
        return W.t - m.t < 6;
      },
      crate: (W, c) => W.me.hidden > W.t && W.gun.load > 0 && !(W.me.vx || W.me.vy) && !W.me.dead && c.no === W.gun.shots,
      smoke(W, s) {
        const r = s.r;
        if (W.t - s.t > s.life) return false;
        if (Math.hypot(W.me.x - s.x, W.me.y - s.y) < r) W.me.hidden = Math.max(W.me.hidden || 0, W.t + 0.06);
        for (const f of live(W)) if (Math.hypot(f.x - s.x, f.y - s.y) < r) f.blind = W.t + 0.06;
        return true;
      },
      stone(W, s) {
        return W.t - s.t < s.life;
      },
      helmet: (W, h) => W.gun.load > 0 && !W.me.dead && h.no === W.gun.shots,
      // the anchor of a rope: it holds whoever is on the other end
      anchor(W, a, dt) {
        const f = a.f;
        if (W.t > a.until || f.dead || f.hp <= 0) {
          if (f.peg && f.peg[4] === a) f.peg = null;
          return false;
        }
        if (a.pull > 0) {
          // the winch turns
          const m = Math.min(a.pull, dt * 5);
          a.pull -= m;
          a.len = Math.max(0.3, a.len - m);
          f.peg[2] = a.len;
          if (a.len <= 0.31 && !a.done && near(f, a) < 0.6) {
            a.done = 1;
            word(W, 'THUNK!', f.x, f.y, 48);
            W.harm(f, W.g.winch[1], to(f, a), false, 'blast');
            W.hold(f, 0.8);
          }
        }
        return true;
      },
      // two men on one rope
      pair(W, p, dt) {
        const [a, b] = p.two;
        if (a.hp <= 0 || b.hp <= 0 || W.t > p.until) return false;
        const d = Math.hypot(a.x - b.x, a.y - b.y),
          l = p.len;
        if (d > l) {
          // the one who pulls harder drags the other; a car drags everybody
          const k = (d - l) * Math.min(1, dt * 12),
            q = Math.atan2(b.y - a.y, b.x - a.x),
            wa = a.car ? 0 : b.car ? 1 : 0.5;
          a.x += Math.cos(q) * k * wa;
          a.y += Math.sin(q) * k * wa;
          b.x -= Math.cos(q) * k * (1 - wa);
          b.y -= Math.sin(q) * k * (1 - wa);
        }
        for (const [x, y] of [
          [a, b],
          [b, a],
        ])
          if (p.hp.get(x) - x.hp > 0.5) {
            const q = (p.hp.get(x) - x.hp) * p.share;
            p.hp.set(x, x.hp);
            p.hp.set(y, y.hp - q);
            W.harm(y, q, undefined);
            p.hp.set(y, y.hp);
          }
        return true;
      },
    },
    hooks: {
      start(W) {
        const g = W.g;
        if (g.drawn && g.loads) W.trick.wheel = drawSix(W, g);
      },
      reload(W, g, left) {
        const u = W.gun,
          q = W.trick,
          me = W.me;
        q.dry = left < g.eat || g.mag > 90;
        if (g.slap) q.slapT = W.t + g.slap[0];
        if (g.smoke && q.dry && !(q.smokeT > W.t)) {
          q.smokeT = W.t + 5;
          W.things.push({ kind: 'smoke', x: me.x, y: me.y, r: g.smoke[0], life: g.smoke[1], t: W.t });
          word(W, 'PFFF!', me.x + 1, me.y + 0.6, 42);
        }
        if (g.helmet) {
          const s = W.luck() < 0.5 ? 1 : -1,
            a = me.aim + (PI / 2) * s;
          W.things.push({ kind: 'helmet', x: me.x + Math.cos(a) * g.helmet[0], y: me.y + Math.sin(a) * g.helmet[0], t: W.t, no: u.shots });
        }
        if (g.winch) for (const o of W.things) if (o.kind === 'anchor' && !o.done) o.pull = (o.pull || 0) + g.winch[0];
      },
      loaded(W, g) {
        const u = W.gun,
          q = W.trick;
        if (q.gold) {
          q.gold = 0;
          q.freeLeft = g.goldS;
        }
        if (g.nose && g.mag < 90 && live(W).some((f) => near(f, W.me) < g.nose[0] && sees(W, W.me, f))) {
          u.left += Math.max(1, Math.round((g.mag * g.nose[1]) / g.eat) * g.eat);
          word(W, 'STUFFED!', W.me.x, W.me.y + 0.9, 40);
        }
        q.turnedOne = 0;
        if (g.drawn && g.loads) q.wheel = drawSix(W, g);
      },
      perfect(W, g, d) {
        if (g.sliver && d <= g.sliver / 2 + 1e-9) {
          W.trick.gold = 1;
          word(W, 'GOLD!', W.me.x, W.me.y + 0.9, 52);
        }
      },
      fumble(W, g) {
        if (!g.fumble) return;
        const f = nearest(W, W.me, Math.min(18, g.reach), (z) => sees(W, W.me, z)),
          a = f ? to(W.me, f) : W.luck() * 6.28;
        word(W, 'OOPS-BANG!', W.me.x, W.me.y + 0.9, 46);
        fire(W, { ...g, fan: 1, cap: 99, lines: [[0, 0]] }, { x: W.me.x, y: W.me.y, a, k: g.fumble });
      },
      ouch(W, d, f, a) {
        const g = W.g,
          q = W.trick,
          u = W.gun;
        if (g.slap && W.t < (q.slapT || 0) && u.load > 0) {
          q.slapT = 0;
          word(W, 'SLAP!', W.me.x, W.me.y + 0.8, 54);
          W.things.push({ kind: 'theirs', x: W.me.x, y: W.me.y, a: a + PI, v: 26, d: g.slap[1], k: g.slap[1], mine: 1, from: null, gone: 0, t: W.t });
          u.load = 0;
          u.wait = Math.min(u.wait, 1e-9);
          u.tried = 1;
          return 0;
        }
        return d;
      },
      fell(W, f, a) {
        const g = W.g,
          q = W.trick;
        if (!g.notToday || q.lived) return false;
        q.lived = 1;
        W.me.hp = g.notToday[0];
        W.me.safe = W.t + 0.9;
        word(W, 'NOT TODAY!', W.me.x, W.me.y + 0.9, 56);
        W.things.push({
          kind: 'theirs',
          x: W.me.x,
          y: W.me.y,
          a: a + PI,
          v: 26,
          d: g.notToday[1],
          k: g.notToday[1],
          mine: 1,
          from: null,
          gone: 0,
          t: W.t,
        });
        return true;
      },
      died(W) {
        const g = W.g;
        W.trick.lived = 0;
        if (g.headstone) {
          const { x, y } = W.me;
          W.things.push({ kind: 'stone', x, y: y + 0.55, life: g.headstone[0], t: W.t });
          word(W, 'THOOM!', x, y + 0.9, 52);
          boom(W, g, x, y, { r: g.headstone[2], d: g.headstone[1], soft: 1, fling: 2 });
        }
      },
      // what stops a round of theirs
      block(W, b, x, y) {
        const g = W.g,
          me = W.me;
        for (const o of W.things) {
          if (o.kind === 'stone' && !b.mine && off(o, b.x, b.y, x, y) < 0.55) {
            W.fx.push({ kind: 'tick', t: W.t, x: o.x, y: o.y });
            return true;
          }
          if (o.kind === 'helmet' && !b.mine && off(o, b.x, b.y, x, y) < 0.3) {
            word(W, 'PTOING!', o.x, o.y, 38);
            if (b.from && b.from.hp > 0) {
              b.from.mark = W.t + g.helmet[2];
              b.from.markBy = g.helmet[1];
              W.fx.push({ kind: 'line', t: W.t, a: [o.x, o.y], b: [b.from.x, b.from.y] });
            }
            return true;
          }
          if (o.kind === 'magnet' && o.g.swarmBlast && off(o, b.x, b.y, x, y) < o.g.swarm[2]) {
            o.n = Math.min(o.n + 1, 40);
            o.fed = W.t;
            return true;
          }
        }
        if (g.crate && me.hidden > W.t && !b.mine && off(me, b.x, b.y, x, y) < BODY) return false;
        return false;
      },
      bait(W) {
        return W.things.find((o) => o.kind === 'helmet') || null;
      },
      speed: (W) => (W.trick.storm ? 0 : W.trick.stumble > W.t ? 0.35 : 1),
      pellet(W, g, p) {
        if (g.swarmBlast) {
          // whatever passes the magnet is caught, also your own rounds
          const m = W.things.find((t) => t.kind === 'magnet');
          if (m) {
            const cx = Math.cos(p.a),
              cy = Math.sin(p.a),
              t = (m.x - p.x) * cx + (m.y - p.y) * cy;
            if (t > 0 && Math.abs((m.x - p.x) * cy - (m.y - p.y) * cx) < g.swarm[2]) {
              p.max = Math.max(0.3, t);
              W.trick.fed = 1;
            }
          } else if (W.gun.fill === 0) p.dmg = 0;
        }
      },
      rays(W, g, rays) {
        if (g.swarmBlast && W.trick.fed) {
          W.trick.fed = 0;
          const m = W.things.find((t) => t.kind === 'magnet');
          for (const o of rays)
            if (m && !o.hits.length && o.end === 'air') {
              m.n = Math.min(m.n + 1, 40);
              m.fed = W.t;
              o.pts[o.pts.length - 1] = [m.x + (W.luck() - 0.5), m.y + (W.luck() - 0.5)];
            }
        }
      },
      got(W, g, got) {
        const q = W.trick,
          me = W.me;
        if (g.aboutTurn && got.size && !q.turnedOne) {
          const f = [...got.keys()][0];
          q.turnedOne = 1;
          W.turned(f, g.aboutTurn);
          f.next = Math.min(f.next || 0, W.t + 0.35);
          if (got.get(f) < f.hp) word(W, 'HUH?', f.x, f.y, 42);
        }
        if (g.tether)
          for (const f of got.keys()) {
            if (f.hp <= 0) continue;
            if (g.tie && q.tied && q.tied !== f && q.tied.hp > 0 && W.t < q.tiedT) {
              W.things.push({
                kind: 'pair',
                two: [q.tied, f],
                len: g.tie[0],
                share: g.tie[1],
                until: W.t + g.tether[1],
                hp: new Map([
                  [q.tied, q.tied.hp],
                  [f, f.hp - got.get(f)],
                ]),
                t: W.t,
              });
              q.tied.peg = null;
              for (const o of W.things) if (o.kind === 'anchor' && o.f === q.tied) o.until = 0;
              word(W, 'TIED!', f.x, f.y, 44);
              q.tied = null;
              continue;
            }
            const a = to(me, f) + (W.luck() < 0.5 ? 1 : -1) * (0.7 + W.luck() * 0.7),
              w = T.kit.meet(W.walls, f.x, f.y, Math.cos(a), Math.sin(a), g.tether[2] + 0.2),
              l = Math.max(0.5, (w ? w.t : g.tether[2] + 0.2) - 0.2),
              o = {
                kind: 'anchor',
                x: f.x + Math.cos(a) * l,
                y: f.y + Math.sin(a) * l,
                f,
                len: Math.max(g.tether[0], l),
                until: W.t + g.tether[1],
                t: W.t,
              };
            for (const z of W.things) if (z.kind === 'anchor' && z.f === f) z.until = 0;
            W.things.push(o);
            f.peg = [o.x, o.y, o.len, o.until, o];
            q.tied = f;
            q.tiedT = o.until;
            word(W, 'THWUNK!', o.x, o.y, 44);
          }
        if (g.surprise) surprise(W, g, got);
      },
      kill(W, f) {
        const g = W.g,
          u = W.gun;
        if (g.wireKill && g.mag < 90 && u.left <= g.wireKill * g.eat && u.load <= 0) W.trick.refill = 1;
      },
      clock(W, g) {
        const u = W.gun,
          q = W.trick;
        if (q.freeLeft > 0) {
          q.freeT = q.freeT || W.t + q.freeLeft;
          if (W.t < q.freeT && !u.load) {
            u.left = Math.min(g.mag * 2, u.left + g.eat);
            u.fill = Math.max(0, u.fill - 1);
          } else {
            q.freeLeft = 0;
            q.freeT = 0;
          }
        }
        if (q.refill) {
          q.refill = 0;
          u.left = g.mag;
          u.back = 0;
          u.load = 0;
          u.fill = 0;
          u.wait = g.beat;
          word(W, 'KA-CHING!', W.me.x, W.me.y + 0.9, 46);
        }
        if (g.surprise === 5) u.wait = 0.25; // the flag: nothing happened, on to the next one
      },
      // R with a round in the gun: the bayonet, the rope
      press(W, g) {
        const q = W.trick,
          me = W.me;
        if (g.charge && !(q.chargeT > W.t) && !q.storm) {
          storm(W, g);
          return true;
        }
        if (g.zip && !(q.zipT > W.t)) {
          const o = W.things.find((z) => z.kind === 'anchor' && z.f.hp > 0);
          if (o) {
            q.zipT = W.t + g.zip[1];
            q.zip = { f: o.f, t: W.t };
            word(W, 'WHEEE!', me.x, me.y + 0.8, 46);
          }
          return true;
        }
        if (g.wheelPick && q.wheel && q.wheel.length > 1) {
          q.wheel.push(q.wheel.shift());
          W.gun.wait = 0.12;
          W.fx.push({ kind: 'click', t: W.t, x: me.x, y: me.y });
          return true;
        }
        return false;
      },
      waits: (W) => !!W.trick.storm || W.trick.stumble > W.t || !!W.trick.zip,
      step(W, dt) {
        const g = W.g,
          q = W.trick,
          me = W.me,
          u = W.gun;
        // the crate stands as long as he stands still
        if (g.crate && u.load > 0.25 && u.stand > 0.15 && !me.dead) {
          if (!(me.hidden > W.t)) W.things.push({ kind: 'crate', x: me.x, y: me.y, t: W.t, no: u.shots });
          me.hidden = W.t + 0.05;
        }
        if (q.storm) stormOn(W, g, dt);
        if (q.zip) {
          const f = q.zip.f,
            d = near(me, f);
          if (f.hp <= 0 || W.t - q.zip.t > 1.2) q.zip = null;
          else if (d < 1.1) {
            q.zip = null;
            word(W, 'BOOTS!', f.x, f.y, 50);
            W.harm(f, g.zip[0], to(me, f), false, 'blast');
            W.fling(f, to(me, f), 1.4);
            W.hold(f, 0.7);
          } else {
            const a = to(me, f),
              m = Math.min(d, 17 * dt);
            me.x += Math.cos(a) * m;
            me.y += Math.sin(a) * m;
            me.aim = a;
          }
        }
        // what he does by himself
        if (W.auto && !me.dead) {
          if (g.charge && !q.storm && !(q.chargeT > W.t) && u.wait <= 0) {
            const f = nearest(W, me, g.charge[0] * 0.9, (z) => !z.car && sees(W, me, z));
            if (f) {
              W.point = [f.x, f.y];
              me.aim = to(me, f);
              storm(W, g);
            }
          }
          if (g.zip && !q.zip && !(q.zipT > W.t) && u.wait <= 0) {
            const o = W.things.find((z) => z.kind === 'anchor' && z.f.hp > 0 && z.f.hp <= g.zip[0] * 1.2 && near(z.f, me) < 9 && sees(W, me, z.f));
            if (o) T.press(W, g);
          }
          // and he walks back to his spot
          if ((g.charge || g.zip || g.loads) && !q.storm && !q.zip && !(q.stumble > W.t) && Math.hypot(me.x, me.y) > 0.4) {
            const a = Math.atan2(-me.y, -me.x),
              m = Math.min(Math.hypot(me.x, me.y), 4.7 * g.move * dt);
            me.x += Math.cos(a) * m;
            me.y += Math.sin(a) * m;
            me.walk += m;
          }
        }
      },
    },
  });

  // ---- the bayonet charge: you storm where you point, can hardly turn, and whoever you touch is gone
  function storm(W, g) {
    const q = W.trick,
      me = W.me;
    q.storm = { gone: 0, had: new Set(), on: g.chargeOn ? g.chargeOn[0] : 0, a: me.aim };
    q.chargeT = W.t + g.charge[3];
    word(W, 'CHAAARGE!', me.x, me.y + 1, 56);
    if (g.chargeMates)
      for (let i = 0; i < g.chargeMates[0]; i++) {
        const s = i % 2 ? 1 : -1,
          a = me.aim + (s * PI) / 2,
          far = 0.9 + 0.7 * Math.floor(i / 2);
        const had = new Set();
        mate(W, {
          x: me.x + Math.cos(a) * far,
          y: me.y + Math.sin(a) * far,
          dir: me.aim,
          run: 0,
          blade: 1,
          think(m, dt) {
            if (W.t - m.t > 1.6) return false;
            const f = nearest(W, m, 6, (z) => !had.has(z) && !z.car && sees(W, m, z) && Math.abs(turn(to(m, z) - m.dir)) < 0.9);
            if (m.run < g.charge[0]) {
              if (f) m.dir += Math.max(-4 * dt, Math.min(4 * dt, turn(to(m, f) - m.dir)));
              const l = g.charge[1] * dt,
                w = T.kit.meet(W.walls, m.x, m.y, Math.cos(m.dir), Math.sin(m.dir), l + 0.4);
              if (!w) {
                m.x += Math.cos(m.dir) * l;
                m.y += Math.sin(m.dir) * l;
              }
              m.run += l;
              m.v = w ? 0 : g.charge[1];
              m.walk += l;
              const h = nearest(W, m, 0.95, (z) => !had.has(z));
              if (h) {
                had.add(h);
                word(W, 'SHUNK!', h.x, h.y, 40);
                W.harm(h, g.chargeMates[1], m.dir, false, 'blast');
                m.run = 99;
              }
            } else m.v = 0;
            return true;
          },
        });
      }
  }
  function stormOn(W, g, dt) {
    const q = W.trick,
      me = W.me,
      s = q.storm,
      [far, speed, trip] = g.charge;
    // he turns a little after his pointer, no more than that
    const d = turn(Math.atan2(W.point[1] - me.y, W.point[0] - me.x) - s.a);
    if (Math.hypot(W.point[0] - me.x, W.point[1] - me.y) > 0.8) s.a += Math.max(-1.4 * dt, Math.min(1.4 * dt, d));
    me.aim = s.a;
    const l = speed * dt,
      w = T.kit.meet(W.walls, me.x, me.y, Math.cos(s.a), Math.sin(s.a), l + 0.42);
    if (!w) {
      me.x += Math.cos(s.a) * l;
      me.y += Math.sin(s.a) * l;
    }
    me.walk += l;
    s.gone += l;
    const f = nearest(W, { x: me.x + Math.cos(s.a) * 0.5, y: me.y + Math.sin(s.a) * 0.5 }, 0.8, (z) => !s.had.has(z));
    if (f) {
      const one = !s.had.size;
      s.had.add(f);
      me.jab = W.t;
      me.jabA = s.a;
      f.shield = 0;
      word(W, 'SHUNK!', f.x, f.y, 56);
      if (g.chargeBoom) {
        // his own round goes off at the end of the blade
        boom(W, g, f.x, f.y, { r: g.chargeBoom[1], d: g.chargeBoom[0], cap: 95, fling: 2.4, not: f });
        me.px = -Math.cos(s.a) * 1.6;
        me.py = -Math.sin(s.a) * 1.6;
      }
      W.harm(f, f.car ? 60 : one ? 200 : g.chargeOn[1], s.a, false, 'blast');
      W.sum.stabs = (W.sum.stabs || 0) + 1;
      if (g.chargeMore && f.dead) q.chargeT = W.t + 0.35;
      if (s.on > 0 && !f.car) {
        s.on--;
        s.gone = Math.max(0, s.gone - 2.5); // the blade is through, and on he goes
        return;
      }
      q.storm = null;
      return;
    }
    if (s.gone >= far || w) {
      if (!s.had.size) {
        q.stumble = W.t + trip;
        W.gun.wait = Math.max(W.gun.wait, trip);
        word(W, 'WHOOPS!', me.x, me.y + 0.8, 44);
      }
      q.storm = null;
    }
  }

  // ---- the roulette: the twelve things a chamber can hold. The number is what Unreal gets
  const KINDS = {
    1: 'swap', // you and he change places
    2: 'balloon',
    3: 'dance',
    4: 'glove',
    5: 'flag',
    6: 'boomerang',
    7: 'kick',
  };
  T.KINDS = KINDS;
  function drawSix(W, g) {
    const a = g.loads.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(W.luck() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, Math.max(1, Math.round(g.mag / g.eat)));
  }
  function surprise(W, g, got) {
    const me = W.me,
      kind = KINDS[g.surprise];
    if (kind === 'flag') {
      W.fx.push({ kind: 'flag', t: W.t, x: me.x, y: me.y, a: me.aim });
      got.clear();
      return;
    }
    if (kind === 'kick') {
      me.px = -Math.cos(me.aim) * 2.2;
      me.py = -Math.sin(me.aim) * 2.2;
      word(W, 'KA-BOOOM!', me.x + 1, me.y + 0.8, 60);
    }
    for (const f of got.keys()) {
      if (f.hp - got.get(f) <= 0 && kind !== 'boomerang') continue;
      const a = to(me, f);
      if (kind === 'balloon') {
        W.float(f, 2.2);
        word(W, 'FWOOP!', f.x, f.y, 48);
      } else if (kind === 'dance') {
        W.dance(f, 2);
        word(W, 'CHA-CHA!', f.x, f.y, 46);
      } else if (kind === 'glove') {
        W.fling(f, a, 4);
        f.slam = W.t;
        W.hold(f, 0.5);
        W.fx.push({ kind: 'glove', t: W.t, x: f.x, y: f.y, a });
        word(W, 'BOING!', f.x, f.y, 52);
      } else if (kind === 'swap' && !f.car && !g.held) {
        const p = [me.x, me.y];
        W.fx.push({ kind: 'swap', t: W.t, a: p, b: [f.x, f.y] });
        [me.x, me.y] = [f.x, f.y];
        [f.x, f.y] = p;
        if (f.path || f.post) f.post = p.slice();
        W.quiet(f, 1.2);
        me.aim = to(me, f);
        word(W, 'ZWIP!', f.x, f.y, 48);
      } else if (kind === 'boomerang' && !f.boomT) {
        // it turns around behind him and hits him once more on the way home
        W.things.push({ kind: 'boomer', f, x: f.x, y: f.y, a, d: got.get(f), t: W.t, out: 1.6, had: new Set() });
      }
    }
  }
  T.add({
    live: {
      boomer(W, b, dt) {
        const m = 15 * dt;
        if (b.out > 0) {
          b.out -= m;
          b.x += Math.cos(b.a) * m;
          b.y += Math.sin(b.a) * m;
          return true;
        }
        const a = to(b, W.me),
          x = b.x + Math.cos(a) * m,
          y = b.y + Math.sin(a) * m;
        for (const f of live(W))
          if (!b.had.has(f) && off(f, b.x, b.y, x, y) < BODY + 0.1) {
            b.had.add(f);
            word(W, 'AND BACK!', f.x, f.y, 40);
            W.harm(f, b.d, a);
          }
        b.x = x;
        b.y = y;
        return near(b, W.me) > 0.6 && W.t - b.t < 4;
      },
    },
  });

  // ================================================================ the cards
  const N = 'numbers only',
    B = 'new behaviour',
    A = 'new art';
  // everything a later set adds goes through here
  C.add = (family, o) => {
    const F = C.FAMILY[family],
      put = (c, kind, of) => {
        c.kind = kind;
        if (of) c.of = of;
        c.ops = c.ops || [];
        c.round = 3;
        if (SOFT[c.id]) c.ops.push(['soft', 'add', SOFT[c.id]]);
        return c;
      };
    for (const c of o.amps || []) F.amps.push(put(c, 'amp'));
    for (const c of o.variants || []) {
      F.variants.push(put(c, 'variant'));
      F.subs[c.id] = F.subs[c.id] || [];
    }
    for (const v in o.subs || {}) for (const c of o.subs[v]) (F.subs[v] = F.subs[v] || []).push(put(c, 'sub', v));
    for (const c of o.recipes || []) F.recipes.push(put(c, 'recipe'));
  };
  Object.assign(C.PLACES, { pocket: 'Pocket' });
  const F = C.FAMILY,
    find = (fam, id) => {
      const all = [...F[fam].amps, ...F[fam].variants, ...F[fam].recipes, ...Object.values(F[fam].subs).flat()],
        c = all.find((q) => q.id === id);
      if (!c) throw new Error('No card ' + id);
      return c;
    },
    // a card of an earlier round that he changed: the same part and number, new words and numbers
    again = (fam, id, o) => {
      const c = find(fam, id);
      delete c.on;
      delete c.alt;
      Object.assign(c, { round: 3, ...o });
      if (SOFT[id]) c.ops.push(['soft', 'add', SOFT[id]]);
      return c;
    };

  // ---- numbers of the project that changed since round 2 (docs/STATE.md, 29 December)
  C.BASE.AMK9.dmg = 45; // three shots for a soldier, two with a headshot
  C.BASE.T2RIFLE.dmg = 50;
  C.BASE.T2RIFLE.scale.dmg = 50 / 45;

  // ---- the BreakRifle: one heavy round against tanks. 80 damage; today's table halves it for soldiers and makes it one and a half against vehicles.
  C.BASE.BREAK = {
    id: 'BREAKRIFLE',
    name: 'BreakRifle',
    family: 'break',
    tier: 1,
    pellets: 1,
    dmg: 40,
    toCar: 3,
    fan: 0,
    beat: 2.58,
    mag: 99,
    full: 200,
    end: 201,
    min: 1,
    reach: 200,
    raise: 0.3,
  };
  C.BASE.T2BREAK = {
    ...C.BASE.BREAK,
    id: 'T2BREAK',
    name: 'Tier 2 BreakRifle',
    tier: 2,
    dmg: 45,
    beat: 2.3,
    scale: { dmg: 45 / 40, beat: 2.3 / 2.58, swap: 2.3 / 2.58 },
  };
  // ---- a normal pistol for everybody: the Beretta 92F. The revolver becomes a gun of its own
  const pistol = (o) => ({ family: 'pistol', pellets: 1, min: 0.35, raise: 0.33, fan: 2, beat: 0.17, mag: 8, full: 11, end: 28, ...o });
  Object.assign(C.BASE.BERETTA, { tier: 1 });
  delete C.BASE.BERETTA.side;
  delete C.BASE.BERETTA.scale;
  C.BASE.T2BERETTA = pistol({
    id: 'T2BERETTA',
    name: 'Tier 2 BERETTA',
    tier: 2,
    side: 'allies',
    dmg: 14,
    mag: 9,
    swap: 1.5,
    reach: 45,
    scale: { dmg: 14 / 13, mag: 9 / 8 },
  });
  C.BASE.SWM29.family = 'revolver';
  C.BASE.T2REVOLVER = {
    ...C.BASE.SWM29,
    id: 'T2REVOLVER',
    name: 'Tier 2 revolver',
    tier: 2,
    dmg: 41,
    swap: 2.2,
    scale: { dmg: 41 / 38, mag: 1, swap: 2.2 / 2.4 },
  };
  const old = F.pistol,
    part = (list, ids) => ids.map((id) => list.find((c) => c.id === id)),
    GUN = ['coin-toss', 'wild-wheel', 'roll-call'];
  F.revolver = {
    amps: part(old.amps, ['pistol-long-barrel', 'pistol-last-word', 'pistol-all-at-once', 'pistol-quick-draw']),
    variants: old.variants.filter((v) => GUN.includes(v.id)),
    subs: Object.fromEntries(GUN.map((v) => [v, old.subs[v]])),
    recipes: old.recipes.filter((r) => r.need.some((n) => GUN.includes(n))),
  };
  F.pistol = {
    amps: part(old.amps, ['pistol-load-on-the-run', 'pistol-paint', 'pistol-empty-hand', 'pistol-finders']),
    variants: old.variants.filter((v) => !GUN.includes(v.id)),
    subs: { pocketful: old.subs.pocketful },
    recipes: old.recipes.filter((r) => !r.need.some((n) => GUN.includes(n))),
  };
  F.break = { amps: [], variants: [], subs: {}, recipes: [] };
  Object.assign(R.WEIGHTS, {
    break: { door: 0.15, street: 0.25, far: 0.4, long: 0.2 },
    revolver: { room: 0.25, door: 0.35, street: 0.25, long: 0.15 },
  });

  // ---- the sides on the two new guns
  const P0 = C.FACTION_PARTS;
  P0.revolver = {
    soviets: {
      id: 'revolver-spark',
      no: 256,
      tags: 'group',
      kind: 'faction',
      name: 'Spark',
      play: 'Six heavy rounds, and every second one looks for a neighbour.',
      gain: 'Every second hit jumps on once within 4 m, for 19',
      price: 'Nothing extra against one man alone',
      see: 'A jagged red line from one enemy to the next',
      hear: 'BANG-tzzk',
      from: ['chain-lightning'],
      ops: [
        ['chain', 'set', 19],
        ['every', 'set', 2],
        ['soft', 'add', 0.05],
      ],
      on: P0.pistol.soviets.on,
    },
    allies: {
      id: 'revolver-cold',
      no: 257,
      tags: 'control',
      kind: 'faction',
      name: 'Cold',
      play: 'One hit and he walks through mud.',
      gain: 'Every hit makes him a quarter slower for a second and a half',
      price: 'It fades quickly',
      see: 'A pale blue rim',
      hear: 'BANG-tss',
      from: ['slow'],
      ops: [
        ['slow', 'set', [0.25, 1.5, 1]],
        ['soft', 'add', 0.06],
      ],
    },
    empire: {
      id: 'revolver-bounce',
      no: 258,
      tags: 'walls',
      kind: 'faction',
      name: 'Bouncing arrow',
      play: 'You shoot past the corner and let the walls do the rest.',
      gain: 'The arrow bounces off two walls and loses nothing',
      price: 'It comes out 5% weaker',
      see: 'A thin plum line that zigzags',
      hear: 'BANG-ping-ping',
      from: ['bounce'],
      ops: [
        ['bounce', 'set', 2],
        ['bounceKeep', 'set', 1],
        ['dmg', 'mul', 0.95],
        ['soft', 'add', 0.08],
      ],
      on: P0.pistol.empire.on,
    },
  };
  delete P0.pistol.soviets.on;
  delete P0.pistol.empire.on;
  P0.break = {
    soviets: {
      id: 'break-lightning',
      no: 259,
      tags: 'group vehicle',
      kind: 'faction',
      name: 'Lightning',
      play: 'You hit the car, and the lightning finds the men who walk behind it.',
      gain: 'A hit jumps on to two more within 5 m, for 22 and 11',
      price: 'Ready 3% later',
      see: 'A thick red line that breaks into two',
      hear: 'THOOM-tzzk',
      from: ['chain-lightning'],
      ops: [
        ['chain', 'set', 22],
        ['chainN', 'set', 2],
        ['chainK', 'set', 0.5],
        ['chainR', 'set', 5],
        ['beat', 'mul', 1.03],
        ['soft', 'add', 0.05],
      ],
    },
    allies: {
      id: 'break-cold',
      no: 260,
      tags: 'control vehicle',
      kind: 'faction',
      name: 'Frozen wheels',
      play: 'You don’t have to break the car. You only have to stop it where your friends are.',
      gain: 'One hit makes a man or a car 45% slower for two and a half seconds',
      price: 'Ready 3% later',
      see: 'A pale blue rim, and ice on the tyres',
      hear: 'THOOM-krish',
      from: ['slow'],
      ops: [
        ['slow', 'set', [0.45, 2.5, 1]],
        ['beat', 'mul', 1.03],
        ['soft', 'add', 0.08],
      ],
    },
    empire: {
      id: 'break-bounce',
      no: 261,
      tags: 'walls vehicle',
      kind: 'faction',
      name: 'Bouncing arrow',
      play: 'The tank hides behind the house. The wall across the street doesn’t mind.',
      gain: 'The arrow bounces off two walls and keeps 85% each time',
      price: 'Ready 5% later',
      see: 'One thick plum arrow, with a star at every wall',
      hear: 'THOOM-ping-ping',
      from: ['bounce'],
      ops: [
        ['bounce', 'set', 2],
        ['bounceKeep', 'set', 0.85],
        ['beat', 'mul', 1.05],
        ['soft', 'add', 0.08],
      ],
    },
  };

  // ---- the older AMK-9 variants, now that the plain gun does 45
  const op = (fam, id, k, v) => (find(fam, id).ops.find((o) => o[0] === k)[2] = v);
  op('rifle', 'piercing-rifle', 'beat', 1.18);
  op('rifle', 'two-round-rifle', 'dmg', 36);
  op('rifle', 'two-round-rifle', 'swap', 3);
  op('rifle', 'charged-rifle', 'beat', 1.6);
  op('rifle', 'three-in-a-row', 'dmg', 28);
  op('rifle', 'three-in-a-row', 'swap', 3);
  find('rifle', 'piercing-rifle').price = 'Ready 18% later';
  find('rifle', 'two-round-rifle').price = 'Each round does 36, and then you wait 3 seconds';
  find('rifle', 'charged-rifle').price = 'It glows while you charge, never kills a healthy soldier in one shot, and is ready 60% later';
  find('rifle', 'three-in-a-row').price = 'Each does 28, so all three leave a healthy soldier just alive';
  // two shells at a time saved more than the counting saw
  op('shotgun', 'two-at-a-time', 'load1', 0.9);
  op('shotgun', 'two-at-a-time', 'load0', 0.8);
  // two in one line made the gun three times as good in a full street
  op('rifle', 'two-in-one-line', 'twoFree', 0.65);
  find('rifle', 'two-in-one-line').gain = 'Two enemies with one round: a third less wait';

  // ---- benched: plain numbers that a shared card or a better idea replaces. The parts still exist, luck just never offers them
  for (const [f, ids] of Object.entries({
    shotgun: ['tight-barrel', 'wide-barrel', 'hard-shells', 'nearly-empty', 'last-shell', 'light-stock'],
    smg: ['smg-hollow', 'smg-light-frame', 'smg-short-barrel'],
    rifle: ['rifle-light'],
  }))
    for (const id of ids) find(f, id).bench = 1;

  // ---- the amps every kind of gun shares. One idea, one row for each kind of gun, so each can have its own number
  const PRE = { shotgun: 'shotgun', smg: 'smg', rifle: 'rifle', break: 'break', semi: 'semi', assault: 'ar', pistol: 'pistol', revolver: 'revolver' },
    ORDER = Object.keys(PRE),
    TIGHT = ['semi', 'revolver'], // a sixth more damage saves them a whole round, so they pay more for it
    LONG = ['rifle', 'break']; // one round a time: their reload is the wait between two shots
  // parts that existed already and become the shared card of their gun
  const HAD = {
    'sweet-spot': { rifle: 'rifle-wide-sweet-spot' },
    swiftfingers: { rifle: 'rifle-quick-hands', smg: 'smg-quick-change' },
    'heavy-round': { rifle: 'rifle-heavy-round', smg: 'smg-hot-rounds', shotgun: 'heavy-load' },
    'fat-fifth': { assault: 'ar-fat-fifth' },
    'second-wind': { semi: 'semi-second-wind' },
  };
  const quicker = (f, k) =>
    LONG.includes(f)
      ? [['beat', 'mul', k]]
      : f === 'shotgun'
        ? [
            ['load0', 'mul', k],
            ['load1', 'mul', k],
          ]
        : [['swap', 'mul', k]];
  const SHARED = [
    {
      of: 'sweet-spot',
      name: 'Improved active reload',
      place: 'reload',
      his: 1,
      tags: 'reload',
      on: ORDER,
      play: 'You press R again while the bar runs. The green piece is so wide now that you hit it with one eye on the street.',
      gain: (f) => `The sweet spot on the reload bar is ${LONG.includes(f) ? 'twice' : 'more than twice'} as wide`,
      price: 'Miss it and you still lose a second',
      see: 'A broad green piece on the bar',
      hear: 'click, CLACK',
      short: () => 'Sweet spot twice as wide',
      ops: (f) => [['sweet', 'set', LONG.includes(f) ? 0.09 : 0.12]],
      build: [N],
    },
    {
      of: 'swiftfingers',
      name: 'Swiftfingers',
      place: 'reload',
      his: 1,
      tags: 'reload',
      on: ORDER,
      play: 'You are the first one back in the fight.',
      gain: (f) => (LONG.includes(f) ? 'The next round is in 10% sooner' : 'A reload takes a quarter less time'),
      price: '',
      see: 'Hands that blur',
      hear: 'A quick rattle',
      short: () => '',
      ops: (f) => quicker(f, LONG.includes(f) ? 0.9 : 0.75),
      build: [N],
    },
    {
      of: 'heavy-round',
      name: 'Heavy round',
      place: 'load',
      his: 1,
      tags: 'one',
      on: ORDER,
      play: 'Every hit counts more. Every reload does too.',
      gain: (f) =>
        f === 'rifle'
          ? 'A fifth more damage: two hits instead of three'
          : f === 'break'
            ? 'A quarter more damage: two hits instead of three'
            : 'A sixth more damage',
      price: (f) =>
        LONG.includes(f)
          ? 'The next round takes a fifth longer'
          : TIGHT.includes(f)
            ? 'A reload takes 40% longer'
            : 'A reload takes a quarter longer',
      see: 'A fatter flash',
      hear: 'A deeper bang',
      short: () => '',
      ops: (f) => [
        ['dmg', 'mul', f === 'rifle' ? 1.2 : f === 'break' ? 1.25 : 1.17],
        ...quicker(f, LONG.includes(f) ? 1.2 : TIGHT.includes(f) ? 1.4 : 1.25),
      ],
      build: [N],
    },
    {
      of: 'fat-fifth',
      name: 'Every fifth shot is fat',
      place: 'magazine',
      his: 1,
      tags: 'one',
      on: ['smg', 'semi', 'assault', 'pistol', 'revolver'],
      play: 'One, two, three, four, FAT. You count along and keep the fifth for the one who runs.',
      gain: 'Every fifth round is a thick one: easier to hit with, and 10 more damage',
      price: 'You reload 20% slower',
      see: 'A round as thick as a fist',
      hear: 'tak tak tak tak DOK',
      short: () => 'Every fifth is fat: easier to hit, +10',
      ops: () => [
        ['fat', 'set', [5, 0.25, 10]],
        ['swap', 'mul', 1.2],
      ],
      build: [B],
    },
    {
      of: 'second-wind',
      name: 'Second wind',
      place: 'stock',
      his: 1,
      tags: 'moving',
      on: ORDER,
      play: 'He falls and you are gone before he hits the ground.',
      gain: 'A kill makes you run 30% faster for three seconds',
      price: '',
      see: 'Speed lines behind your boots',
      hear: 'whoosh',
      short: (b) => `Kill, then run +30% for ${b.killRun[1]} s`,
      ops: () => [
        ['killRun', 'set', [0.3, 3]],
        ['soft', 'add', 0.06], // my guess: the range gives nothing for running faster
      ],
      build: [B],
    },
    {
      of: 'gold-sliver',
      name: 'Gold sliver',
      place: 'trigger',
      tags: 'reload hold',
      on: ['smg', 'semi', 'assault', 'pistol'],
      play: 'In the middle of the sweet spot sits a line as thin as a hair. Hit that and nobody counts your rounds.',
      gain: 'Hit the thin gold line and your first 1.2 seconds of fire cost no rounds',
      price: 'A normal perfect reload gives you nothing extra',
      see: 'Gold cases in the air',
      hear: 'ting!',
      short: (b) => `Hit the gold line: ${b.goldS} s of free rounds`,
      ops: () => [
        ['sliver', 'set', 0.022],
        ['goldS', 'set', 1.2],
        ['sweet', 'set', 0.07],
        ['tries', 'set', 1],
      ],
      from: 'reload-perfect',
      build: [B],
    },
    {
      of: 'butterfingers',
      name: 'Butterfingers',
      place: 'hand',
      tags: 'reload one',
      on: ['semi', 'assault', 'smg', 'pistol'],
      play: 'You press too late, the gun slips, goes off, and somebody falls down. You planned that.',
      gain: 'A missed sweet spot fires a wild round by itself at whoever is closest, for three times the damage',
      price: 'The missed reload still costs you a second',
      see: 'The gun jumps in your hands',
      hear: 'OOPS-BANG!',
      short: (b) => `Miss the sweet spot: a wild round, ×${b.fumble}`,
      ops: () => [
        ['fumble', 'set', 3],
        ['tries', 'set', 1],
      ],
      build: [B],
    },
    {
      of: 'slap-back',
      name: 'Slap it back',
      place: 'hand',
      tags: 'reload close',
      show: 'fight',
      on: ['shotgun', 'pistol', 'revolver'],
      play: 'You start to reload exactly when he fires. Your hand is quicker.',
      gain: 'A round that hits you in the first 0.6 seconds of a reload flies back for 45, and your gun is full',
      price: 'Too early or too late and it is just a hit',
      see: 'A flat hand and a white star',
      hear: 'SLAP!',
      short: (b) => `Reload as he fires: his round goes back, ${b.slap[1]}`,
      ops: () => [['slap', 'set', [0.6, 45]]],
      build: [B, A],
    },
    {
      of: 'under-his-nose',
      name: 'Under his nose',
      place: 'magazine',
      tags: 'close reload',
      on: ['smg', 'assault', 'pistol'],
      play: 'You run at him with an empty gun and load it in his face.',
      gain: 'End a reload within 4 m of an enemy and the magazine holds half as many rounds again',
      price: 'Anywhere else it is a normal reload',
      see: 'Rounds that spill out of the magazine',
      hear: 'click-click-click-CLACK',
      short: () => 'Reload close to him: +50% rounds',
      ops: () => [['nose', 'set', [4, 0.5]]],
      build: [B],
    },
    {
      of: 'just-a-crate',
      name: 'Just a crate',
      place: 'pocket',
      tags: 'still reload',
      show: 'fight',
      on: ['rifle', 'break'],
      play: 'You stand still, you reload, and for everybody in the street you are a wooden box.',
      gain: 'Stand still while you reload and you look like a crate. Nobody shoots at a crate',
      price: 'One step and the lid is off',
      see: 'A crate with two boots under it',
      hear: 'knock',
      short: () => 'Stand still and reload: you are a crate',
      ops: () => [['crate', 'set', 1]],
      build: [B, A],
    },
    {
      of: 'smoke-break',
      name: 'Smoke break',
      place: 'pocket',
      tags: 'reload around',
      show: 'fight',
      on: ['smg', 'assault', 'break', 'semi'],
      play: 'The last round is out, the cloud goes up, and you change magazines in peace.',
      gain: 'A reload from empty drops smoke around you, 2 m wide, for three seconds',
      price: 'You can’t see out of it either',
      see: 'A round white cloud',
      hear: 'PFFF',
      short: (b) => `Empty reload: smoke for ${b.smoke[1]} s`,
      ops: () => [['smoke', 'set', [2, 3]]],
      build: [B, A],
    },
    {
      of: 'about-turn',
      name: 'About turn',
      place: 'trigger',
      tags: 'control first',
      show: 'fight',
      on: ['rifle', 'revolver', 'semi'],
      play: 'The first round of a full gun hits his shoulder and spins him around. Now he looks at his own friends.',
      gain: (f) =>
        `The first hit of a ${f === 'rifle' ? 'fresh round' : 'full magazine'} turns him around for ${f === 'rifle' ? 'a second and a half' : 'two seconds'}, and he keeps shooting`,
      price: 'With nobody behind him it only buys you time',
      see: 'A little spiral over his head',
      hear: 'HUH?',
      short: (b) => `First hit turns him around, ${Math.round(b.aboutTurn * 10) / 10} s`,
      ops: (f) => [['aboutTurn', 'set', f === 'rifle' ? 1.5 : 2]],
      build: [B],
    },
    {
      of: 'headstone',
      name: 'Headstone',
      place: 'pocket',
      tags: 'team close',
      show: 'fight',
      on: ['shotgun', 'break', 'assault'],
      play: 'Your last joke: they stand over you, and the stone comes up.',
      gain: 'Where you die a headstone slams up: 60 damage within 2 m, and it stays 12 seconds as cover',
      price: 'You have to die for it',
      see: 'A grey stone with your name on it',
      hear: 'THOOM',
      short: (b) => `You die: a stone comes up, ${b.headstone[1]}`,
      ops: () => [['headstone', 'set', [12, 60, 2]]],
      build: [B, A],
    },
    {
      of: 'joker',
      name: 'Joker',
      place: 'pocket',
      joker: 1,
      tags: 'magazine',
      on: ORDER,
      play: 'You keep it in your sleeve until the right gun comes along.',
      gain: 'Counts as the missing half of any recipe, and you get that half with it. Until then 4% more damage',
      price: 'It takes the place of a card that works right now',
      see: 'A playing card in the hatband',
      hear: 'flick',
      short: () => 'The missing half of any recipe',
      ops: () => [['dmg', 'mul', 1.04]],
      build: [B],
    },
    {
      of: 'not-today',
      name: 'Not today',
      place: 'pocket',
      tags: 'close',
      show: 'fight',
      on: ['pistol', 'revolver', 'rifle'],
      play: 'The round that has your name on it hangs in front of your nose. You flick it back.',
      gain: 'Once a life the round that would kill you stops. You keep 25 health, and it goes back for 60',
      price: 'Once a life is once a life',
      see: 'A round that hangs still in the air',
      hear: 'ting… whizz',
      short: (b) => `Once: survive with ${b.notToday[0]}, it goes back`,
      ops: () => [['notToday', 'set', [25, 60]]],
      build: [B, A],
    },
    {
      of: 'down-to-the-wire',
      name: 'Down to the wire',
      place: 'magazine',
      tags: 'magazine one',
      on: ['smg', 'semi', 'revolver', 'assault'],
      play: 'You hold your last rounds for the man who is almost down.',
      gain: (f) =>
        `A kill with ${f === 'revolver' || f === 'semi' ? 'your last round' : 'one of your last ' + (f === 'smg' ? 'three' : 'four') + ' rounds'} fills the magazine at once`,
      price: 'A kill with any other round gives you nothing',
      see: 'A gold ring around the counter',
      hear: 'KA-CHING',
      short: (b) => `Kill with the last ${b.wireKill > 1 ? b.wireKill : 'round'}: full again`,
      ops: (f) => [['wireKill', 'set', { revolver: 1, semi: 1, smg: 3, assault: 4 }[f]]],
      build: [B],
    },
    {
      of: 'helmet-on-a-stick',
      name: 'Helmet on a stick',
      place: 'pocket',
      tags: 'reload around',
      show: 'fight',
      on: ['rifle', 'semi', 'pistol'],
      play: 'You duck, reload, and hold your helmet up beside you. Now you know where he sits.',
      gain: 'They shoot at the helmet while you reload, and whoever does takes 20% more for four seconds',
      price: 'Only while you reload',
      see: 'A helmet that bobs beside you, and a line back to the shooter',
      hear: 'PTOING',
      short: (b) => `They shoot your helmet and take +${Math.round(b.helmet[1] * 100)}%`,
      ops: () => [['helmet', 'set', [1.3, 0.2, 4]]],
      build: [B, A],
    },
  ];
  C.SHARED = SHARED;
  SHARED.forEach((s, i) => {
    s.on.forEach((f) => {
      const say2 = (v) => (typeof v === 'function' ? v(f) : v),
        had = HAD[s.of] && HAD[s.of][f],
        card = {
          name: s.name,
          place: s.place,
          of2: s.of, // the shared idea behind it
          his: s.his,
          joker: s.joker,
          tags: s.tags,
          show: s.show,
          play: s.play,
          gain: say2(s.gain),
          price: say2(s.price),
          see: s.see,
          hear: s.hear,
          short: s.short,
          build: s.build,
          from: [],
          ops: s.ops(f),
        };
      if (had) again(f, had, card);
      else C.add(f, { amps: [{ id: `${PRE[f]}-${s.of}`, no: 300 + i * 8 + ORDER.indexOf(f), ...card }] });
    });
  });
  // these guns have a magazine of their own at level 3, where the reload is something else
  const on = (f, id, v, o) => {
    const c = find(f, id);
    (c.on = c.on || {})[v] = o;
  };
  on('rifle', 'rifle-quick-hands', 'two-round-rifle', { gain: 'The pause after two rounds is 15% shorter', ops: [['swap', 'mul', 0.85]] });
  on('rifle', 'rifle-heavy-round', 'two-round-rifle', {
    gain: 'Each round does 40 instead of 36',
    price: 'The pause takes 10% longer',
    ops: [
      ['dmg', 'mul', 1.1],
      ['swap', 'mul', 1.1],
    ],
  });
  on('rifle', 'rifle-heavy-round', 'charged-rifle', {
    gain: '96 damage instead of 90',
    price: 'The charge takes a tenth of a second longer',
    ops: [
      ['dmg', 'mul', 1.07],
      ['raise', 'add', 0.1],
    ],
  });

  // ---- his Garand card: faster, and your thumb pays for a miss
  again('semi', 'semi-thumb-first', {
    his: 1,
    place: 'reload',
    play: 'You push the clip in with your thumb and pull it out just in time. Mostly.',
    gain: 'A new clip takes 30% less time',
    price: 'Miss the sweet spot and your thumb gets stuck: that costs two seconds more',
    see: 'A thumb in the breech',
    hear: 'clack-OW!',
    short: () => 'Miss the sweet spot: thumb stuck, +2 s',
    tags: 'reload',
    ops: [
      ['swap', 'mul', 0.7],
      ['sweetMiss', 'add', 2],
    ],
  });
  if (node) module.exports = C;
  C.KIT3 = { find, again, on, N, B, A };
})(typeof self !== 'undefined' ? self : globalThis);
