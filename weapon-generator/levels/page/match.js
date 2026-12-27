// One 35-minute match with 48 players, seen from very far away: who meets whom, who wins, what the winner carries on.
(function (root) {
  const RULES = root.RULES || (typeof require !== 'undefined' ? require('./rules.js') : null);
  const SET = {
    // the whole model in one place, so every guess can be changed
    players: 48,
    minutes: 35,
    back: 10,
    walk: 14, // seconds: respawn (your number), walk to the terminal and the front (guess)
    meet: 0.01225, // chance a second that a living soldier gets into a fight, set so the average player dies about 20 times
    skill: 0.54,
    gun: 2.4, // how much a skill step and a stronger gun count in a duel
    strength: [0, 1, 1.06, 1.09, 1.14, 1.18],
    tier2: 1.29,
    pistol: 0.7, // from the card tables; the pistol is a guess
    lastHit: 50,
    higher: 25,
    objective: 0.75, // XP: last hit, for each level the enemy was higher, a second of work on an objective
    loot: 0.6, // you take a better gun this often when the fight is over
    tier2At: 14, // minute of Tier 2 (guess, boxes decide it)
    habit: 0.7, // you buy your favourite kind of gun this often, else one of the other two (guess)
    catchUp: 2, // a kind of gun that is behind your best one earns this much faster (your browser game says faster, the number is a guess)
  };
  const MODES = {
    gun: { name: 'In the gun', need: [0, 0, 100, 250, 450, 700], floor: () => 1 },
    // Mustafa's choice of 27 December 2026. Every kind of gun has its own track, it survives death and switching (the browser game's LOOP_V2 §13).
    // The gun you drop keeps your level too, for whoever takes it, until they fall (Q82).
    player: { name: 'In the player', need: [0, 0, 150, 450, 1200, 2200], floor: () => 1, keep: true },
    both: { name: 'In the gun, with a head start', need: [0, 0, 100, 250, 450, 700], floor: (b) => (b >= 5 ? 3 : b >= 3 ? 2 : 1) },
  };
  function normal(r) {
    let u = 0;
    for (let i = 0; i < 12; i++) u += r();
    return u - 6;
  }
  function play(seed, mode, set) {
    const S = Object.assign({}, SET, set),
      M = typeof mode === 'string' ? MODES[mode] : mode,
      r = RULES.rng(seed),
      P = [],
      need = M.need;
    const lv = (xp) => {
      let l = 1;
      for (let i = 2; i <= 5; i++) if (xp >= need[i]) l = i;
      return l;
    };
    const skills = [];
    for (let i = 0; i < S.players; i++) skills.push(normal(r));
    skills.sort((a, b) => a - b);
    // the three teams get an even mix of strong and weak
    for (let i = 0; i < S.players; i++)
      P.push({
        i,
        team: i % 3,
        skill: skills[i],
        wait: Math.floor(r() * 20),
        gun: null,
        money: 300,
        xp: 0,
        best: 1,
        track: [0, 0, 0],
        kind: 0,
        fav: M.keep ? Math.floor(r() * 3) : 0,
        kills: 0,
        deaths: 0,
        looted: 0,
        picks: 0,
        fork: null,
        five: null,
        levels: [],
        life: 0,
      });
    const T = S.minutes * 60,
      buy = (p, t) => {
        const two = t >= S.tier2At * 60 && p.money >= 400 + 100;
        if (two) p.money -= 400;
        else if (p.money >= 100) p.money -= 100;
        else {
          p.gun = { level: 1, xp: 0, tier: 0 };
          return;
        }
        const f = M.floor(p.best);
        if (M.keep) p.kind = r() < S.habit ? p.fav : (p.fav + 1 + Math.floor(r() * 2)) % 3;
        p.gun = { level: M.keep ? lv(p.track[p.kind]) : f, xp: M.keep ? 0 : need[f], tier: two ? 2 : 1, kind: p.kind };
      };
    const power = (p) => (!p.gun || !p.gun.tier ? S.pistol : S.strength[p.gun.level] * (p.gun.tier === 2 ? S.tier2 : 1));
    const gain = (p, x, t) => {
      if (!p.gun || !p.gun.tier) return;
      let l;
      if (M.keep) {
        const k = p.gun.kind,
          was = lv(p.track[k]);
        p.track[k] += x * (was < p.best ? S.catchUp : 1);
        l = lv(p.track[k]);
        p.picks += l - was;
        p.gun.level = Math.max(p.gun.level, l);
      } else {
        p.gun.xp += x;
        l = lv(p.gun.xp);
        if (l > p.gun.level) {
          p.picks += l - p.gun.level;
          p.gun.level = l;
        }
      }
      p.best = Math.max(p.best, l);
      if (l >= 2 && p.two === undefined) p.two = t / 60;
      if (l >= 3 && p.fork === null) p.fork = t / 60;
      if (l >= 4 && p.four === undefined) p.four = t / 60;
      if (l >= 5 && p.five === null) p.five = t / 60;
    };
    const stat = { share: [0, 0, 0], forked: 0, time: 0 };
    for (let t = 0; t < T; t++) {
      const live = [];
      for (const p of P) {
        if (p.wait > 0) {
          if (--p.wait === 0) buy(p, t);
          if (p.wait > 0) continue;
        }
        if (!p.gun) buy(p, t);
        live.push(p);
        p.life++;
        p.money += 1 / 8 + 500 / 600;
        if (r() < 0.25) gain(p, S.objective * 4, t);
      }
      for (const a of live) {
        if (a.wait > 0 || r() >= S.meet) continue;
        const foes = live.filter((b) => b.team !== a.team && b.wait <= 0);
        if (!foes.length) continue;
        const b = foes[Math.floor(r() * foes.length)];
        const pa = 1 / (1 + Math.exp(-(S.skill * (a.skill - b.skill) + S.gun * Math.log(power(a) / power(b)))));
        const [w, l] = r() < pa ? [a, b] : [b, a];
        const lw = w.gun.level,
          ll = l.gun.level,
          part = 20 + 70 * r(),
          help = r() < 0.35 ? 15 + 35 * r() : 0;
        if (help) {
          const m = live.filter((x) => x.team === w.team && x !== w && x.wait <= 0);
          if (m.length) {
            const h = m[Math.floor(r() * m.length)];
            gain(h, help, t);
            h.money += (20 * help) / 100;
          }
        }
        gain(w, 100 - help + S.lastHit + S.higher * Math.max(0, ll - lw), t);
        gain(l, part, t);
        w.money += 20 + 25;
        l.money += (20 * part) / 100;
        w.kills++;
        l.deaths++;
        const g = l.gun;
        const level = M.bare ? lv(w.track[g.kind]) : g.level; // bare: a dropped gun has the level of whoever takes it, as in the browser game
        if (g.tier && S.strength[level] * (g.tier === 2 ? S.tier2 : 1) > power(w) * 1.02 && r() < S.loot) {
          w.gun = { ...g, level };
          w.looted++;
          if (!M.keep) {
            w.best = Math.max(w.best, w.gun.level);
            if (w.gun.level >= 3 && w.fork === null) w.fork = t / 60;
          }
        }
        if (l.gun.tier) {
          l.guns = (l.guns || 0) + 1;
          if (ll >= 3) l.gunsFork = (l.gunsFork || 0) + 1;
          if (ll >= 5) l.gunsFive = (l.gunsFive || 0) + 1;
        }
        l.gun = null;
        l.wait = S.back + S.walk;
      }
      if (t % 60 === 59)
        for (const p of P) {
          p.levels.push(p.wait > 0 || !p.gun || !p.gun.tier ? null : p.gun.level);
          (p.own = p.own || []).push(p.track.map(lv).sort((a, b) => b - a));
          p.tiers = p.tiers || [];
          p.tiers.push(p.wait > 0 || !p.gun ? null : p.gun.tier);
        }
    }
    return P;
  }
  const GROUPS = { weak: [0, 5], average: [20, 28], strong: [43, 48] };
  function many(mode, n, set, seed0 = 1) {
    const res = {};
    for (const g in GROUPS)
      res[g] = {
        line: Array.from({ length: SET.minutes }, () => [0, 0]),
        own: Array.from({ length: SET.minutes }, () => [0, 0, 0]),
        two: [],
        four: [],
        forked: 0,
        five: 0,
        alive: 0,
        kills: 0,
        deaths: 0,
        looted: 0,
        picks: 0,
        fork: [],
        five1: [],
        n: 0,
        guns: 0,
        gunsFork: 0,
        gunsFive: 0,
      };
    for (let s = 0; s < n; s++) {
      const P = play(seed0 * 1000 + s * 7919 + 13, mode, set);
      for (const g in GROUPS) {
        const [a, b] = GROUPS[g],
          R = res[g];
        for (let i = a; i < b; i++) {
          const p = P[i];
          R.n++;
          R.kills += p.kills;
          R.deaths += p.deaths;
          R.looted += p.looted;
          R.picks += p.picks;
          R.guns += p.guns || 0;
          R.gunsFork += p.gunsFork || 0;
          R.gunsFive += p.gunsFive || 0;
          R.fork.push(p.fork);
          R.two.push(p.two ?? null);
          R.four.push(p.four ?? null);
          p.own.forEach((o, m) => o.forEach((l, k) => (R.own[m][k] += l)));
          R.five1.push(p.five);
          p.levels.forEach((l, m) => {
            if (l) {
              R.line[m][0] += l;
              R.line[m][1]++;
              R.alive++;
              if (l >= 3) R.forked++;
              if (l >= 5) R.five++;
            }
          });
        }
      }
    }
    const out = {};
    for (const g in res) {
      const R = res[g],
        med = (a) => {
          const x = a.map((v) => (v === null ? 99 : v)).sort((p, q) => p - q);
          return x[Math.floor(x.length / 2)];
        };
      out[g] = {
        line: R.line.map(([x, k]) => +(x / k).toFixed(2)),
        forked: +(R.forked / R.alive).toFixed(3),
        five: +(R.five / R.alive).toFixed(3),
        kills: +(R.kills / R.n).toFixed(1),
        deaths: +(R.deaths / R.n).toFixed(1),
        looted: +(R.looted / R.n).toFixed(1),
        picks: +(R.picks / R.n).toFixed(1),
        fork: +med(R.fork).toFixed(1),
        never: +(R.fork.filter((x) => x === null).length / R.n).toFixed(2),
        fiveAt: +med(R.five1).toFixed(1),
        // the level of your first, second and third kind of gun, minute by minute, and the middle minute of each level of the first
        own: R.own.map((o) => o.map((x) => +(x / R.n).toFixed(2))),
        at: [med(R.two), med(R.fork), med(R.four), med(R.five1)].map((x) => +x.toFixed(1)),
        gunFork: +(R.gunsFork / R.guns).toFixed(2),
        gunFive: +(R.gunsFive / R.guns).toFixed(2),
      };
    }
    return out;
  }
  root.MATCH = { SET, MODES, play, many, GROUPS };
  if (typeof module !== 'undefined') module.exports = root.MATCH;
})(typeof self !== 'undefined' ? self : globalThis);
