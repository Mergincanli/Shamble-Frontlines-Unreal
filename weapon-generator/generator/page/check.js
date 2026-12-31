// The self-test: builds every legal gun, checks it against the rules, and counts how strong it is. It reports and never changes a number.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    R = root.RULES || (node && require('../../levels/page/rules.js')),
    P = root.PARTS || (node && require('./parts.js')),
    SOFT = root.SOFT || (node && require('./soft.js')),
    T = root.TRICKS || (node && require('./tricks.js'));
  const LIMIT = {
    lines: 20, // more lines in one pull and nobody can read the street
    far: 18, // from here on the rifle wins
    border: 2, // metres a gun may take from another kind of gun, or lose of its own (three tests, stage 2)
    level: [0, 1, 1.06, 1.09, 1.14, 1.18], // how strong the middle gun of each level is (stage 2)
    away: 0.15, // "far above or below its level": this far from the middle gun of its level. My number
    pair: 0.06, // "too strong together": this much more than the two parts bring on their own. My number
    never: 0.05, // "nobody takes it": below this share of the times it is offered. My number
    budget: 2, // ms a frame for combat, effects and vehicles together (a proposal in the project, not signed off)
    one: 0.06,
    more: [(0.176 - 0.06) / 7, (0.24 - 0.06) / 7], // measured in the editor: one pellet, and each further line in the open or on a hit
    players: 48,
    fps: 60,
  };
  // the three kinds of the project's own rules, each with its own best distance. The kinds of round 2 stand between them
  const MAIN = ['shotgun', 'smg', 'rifle'],
    LONG = ['rifle', 'break', 'semi']; // made for the long duel themselves
  // every legal list of parts of a family, level 1 to 5
  function every(family) {
    const A = P.list(family, 'amp'),
      V = P.list(family, 'variant'),
      S = P.list(family, 'sub'),
      all = [[], ...A.map((a) => [a.id])];
    for (const v of V) for (const a of A) all.push([a.id, v.id]);
    for (const v of V)
      for (let i = 0; i < A.length; i++)
        for (let j = i + 1; j < A.length; j++) {
          if (A[i].place === A[j].place) continue;
          const q = [A[i].id, v.id, A[j].id];
          all.push(q);
          for (const s of S) if (s.needs[0] === v.id) all.push([...q, s.id]);
        }
    const out = [];
    for (const q of all) {
      const r = P.recipes(family, q);
      if (r.length) for (const x of r) out.push([...q, x.id]);
      else out.push(q);
    }
    return out;
  }
  const forms = (g) => [g, ...(g.modes || []).flatMap((m) => [m.a, m.b].filter(Boolean).map((q) => ({ ...q, parts: g.parts })))];
  const lines = (g) =>
    g.lines.reduce((s, l) => s + Math.max(1, Math.round(g.pellets * (l[2] || 1))) + (g.pelletMax ? Math.max(0, g.pelletMax - g.pellets) : 0), 0);
  // checks a pull can make on top of its own lines
  const extras = (g) =>
    (g.bounce ? lines(g) * g.bounce : 0) +
    (g.chain ? g.chainN * 2 : 0) + // one look around and one line for every jump
    (g.carry ? g.carry[0] : 0) +
    (g.splash ? 1 : 0) +
    (g.blast ? 1 : 0) +
    (g.wallPierce ? 1 : 0) +
    tricks(g);
  // the tricks of round 2, as lines a pull adds. My own count, not measured: whatever only happens once in a magazine is spread over its shots.
  // Things that lie still are checked by plain distance, so they are in `things` and not in here
  const tricks = (g) => {
    const n = lines(g),
      shots = Math.max(1, Math.floor(g.mag / g.eat));
    return (
      (g.home ? n * (g.homeAgain ? 2 : 1) : 0) + // every pellet flies home once
      (g.lob ? 2 + (g.skips ? g.skips[0] * 2 : 0) : 0) + // the arc and the ring
      (g.hang ? (g.hangWire ? 1 : n * (g.hangSteer ? 2 : 1)) : 0) +
      (g.plant ? n * g.plant[2] : 0) +
      (g.stomp ? 1 : 0) +
      (g.bowl ? 1 : 0) +
      (g.clip ? 2 / shots : 0) +
      (g.burrow ? (g.burrowTwice ? 2 : 1) : 0) +
      (g.web ? 1 : 0) +
      (g.fusePass ? 1 : 0) +
      (g.snake ? Math.ceil(20 * g.beat) + (g.snakeHeads ? 1 : 0) : 0) + // one trail: twenty looks a second for its head
      (g.swarm ? 1 : 0) +
      (g.leftTurret ? 0.5 : 0) +
      (g.echo ? n * g.echo[2] : 0) +
      (g.coin ? (g.coinAll ? 1 + 4 / shots : g.coinTwo || g.coinSplit ? 2 : 1) : 0) +
      (g.toss ? (1 + g.tossSpin) / shots : 0) +
      (g.call ? (g.callCorner ? 2 : 1) : 0) +
      (g.under ? g.under[0] / shots : 0) +
      (g.scout ? 1 : 0) +
      (T.COST || []).reduce((s, c) => s + (c.lines ? c.lines(g, n, shots) : 0), 0)
    );
  };
  // the most things of one player that lie, hang or fly in the street at the same time
  const things = (g) =>
    (g.home ? g.home[2] : 0) +
    (g.lob ? 1 + (g.skips ? 1 : 0) + (g.sleep ? 3 : 0) : 0) +
    (g.hang ? (g.hangWire ? 3 : lines(g) * g.hang[1]) : 0) +
    (g.plant ? g.plant[2] : 0) +
    (g.clip ? 1 : 0) +
    (g.burrow ? 2 : 0) +
    (g.web ? 5 : 0) +
    (g.fuseWall ? g.mag : 0) +
    (g.snake ? Math.min(g.mag, Math.ceil(34 / g.snake[0] / g.beat)) : 0) +
    (g.swarm ? 1 : 0) +
    (g.leftover ? 3 : 0) +
    (g.echo ? Math.ceil(g.echo[0] / g.beat) * g.echo[2] : 0) +
    (g.coin ? (g.coinTwo ? 2 : 1) : 0) +
    (g.toss ? 2 : 0) +
    (g.brass ? 40 : 0) +
    (T.COST || []).reduce((s, c) => s + (c.things ? c.things(g) : 0), 0);
  // pulls a second when you keep firing, reload included, and without the reload
  function pace(g) {
    if (g.heat) {
      const n = Math.max(1, Math.round(1 / g.heat));
      return { keep: n / ((n - 1) * g.beat + g.cool), peak: 1 / g.beat };
    }
    const n = Math.max(1, Math.floor(g.mag / g.eat)),
      load = g.swap || g.load0 + g.load1 * Math.ceil(g.mag / g.loadBy),
      fire = g.burst > 1 ? (n - 1) * ((g.burstBeat * (g.burst - 1) + g.burstRest) / g.burst) : (n - 1) * g.beat;
    return { keep: n / (fire + g.beat * 0.5 + load), peak: g.burst > 1 ? g.burst / (g.burstBeat * (g.burst - 1) + g.burstRest) : 1 / g.beat };
  }
  function cost(g) {
    let worst = null;
    for (const q of forms(g)) {
      const n = lines(q),
        x = extras(q),
        ms = LIMIT.one + LIMIT.more[1] * (n - 1 + x),
        low = LIMIT.one + LIMIT.more[0] * (n - 1),
        r = pace(q),
        frame = (LIMIT.players * r.peak * ms) / LIMIT.fps;
      if (!worst || frame > worst.frame)
        worst = {
          lines: n,
          extra: Math.round(x * 10) / 10,
          things: things(q),
          low,
          ms,
          keep: r.keep,
          peak: r.peak,
          frame,
          frameKeep: (LIMIT.players * r.keep * ms) / LIMIT.fps,
        };
    }
    return worst;
  }
  const HP = [60, 70, 80, 90, 100, 100, 100, 100],
    DIST = [...Array(29)].map((_, i) => i + 2);
  function quick(g, d) {
    if (d > g.reach) return 99;
    let s = 0;
    for (const hp of HP) for (let k = 0; k < 2; k++) s += R.clock(g, [[d, 0]], 1, hp, 11 + k * 7, true, false, k ? 0.5 : 1).t;
    return trick(g, d, s / HP.length / 2);
  }
  // the tricks of round 2: what flies slowly arrives later, and for the rest the clock runs as much faster as the firing range measured
  function trick(g, d, s) {
    const slow = g.lob ? g.lob[0] : g.burrow ? g.burrow[0] : g.snake ? g.snake[0] : 0;
    let own = 0,
      more = 0;
    for (const id of g.parts || [])
      if (SOFT[id]) {
        if (P.get(id).kind === 'variant') own = SOFT[id];
        else more += SOFT[id];
      }
    if (!own && !more && !slow) return s;
    const t = Math.max(0, s - g.raise) * Math.exp(-more);
    return g.raise + (slow ? Math.max(t + d / slow, t * Math.exp(-own)) : t * Math.exp(-own));
  }
  // the plain guns of a side by distance, and which of the three main kinds is quickest where
  const plain = new Map();
  function homes(side) {
    if (plain.has(side)) return plain.get(side);
    const t = {},
      own = {};
    for (const f in P.FAMILY) t[f] = DIST.map((d) => quick(P.build({ family: f, side, ids: [] }), d));
    for (const f of MAIN) own[f] = DIST.filter((_, i) => MAIN.every((o) => t[f][i] <= t[o][i]));
    const r = { t, own };
    plain.set(side, r);
    return r;
  }
  function pullAt3(g) {
    let m = 0;
    for (const q of forms(g))
      for (const [left, run] of [
        [q.mag, 0],
        [q.eat, q.nthHit ? q.nthHit[0] - 1 : 0],
      ]) {
        const f = [{ x: 3, y: 0, hp: 1e4 }];
        R.pull({ ...q, cap: q.cap }, 0, f, { fresh: left === q.mag, left, run, still: true }, R.rng(3));
        m = Math.max(m, 1e4 - f[0].hp);
      }
    return m;
  }
  const RULE = {
    legal: 'Its parts fit together, and its short code leads back to the same gun',
    pull: 'With a variant on it, one pull never kills a healthy soldier',
    lines: 'One pull never draws more than ' + LIMIT.lines + ' lines',
    far: 'From ' + LIMIT.far + ' m on no card lets a short gun beat the bolt rifle of the same level',
    range: 'An SMG never gets more range',
    type: 'No part changes the kind of damage',
    home: 'It takes at most ' + LIMIT.border + ' m from another kind of gun of the same level',
    lost: 'It gives up at most ' + LIMIT.border + ' m of its own best distance to another kind of gun',
  };
  function one(family, side, ids) {
    const gun = { family, side, ids },
      g = P.build(gun),
      base = P.build({ family, side, ids: [] }),
      s = R.strength(g, base),
      lv = P.level(ids),
      bad = {},
      row = { ids, lv, all: s.all, at: Object.keys(R.WEIGHTS[family]).map((k) => s[k]) };
    const f = P.faults(gun),
      back = P.decode(P.code(gun));
    if (f.length || back.error || back.side !== side || back.ids.slice().sort().join() !== ids.slice().sort().join())
      bad.legal = f[0] || back.error || 'code';
    if (P.pick(gun, 'variant').length) {
      const p = pullAt3(g);
      if (p >= 100) bad.pull = +p.toFixed(1);
    }
    const c = cost(g);
    row.cost = c;
    if (c.lines > LIMIT.lines) bad.lines = c.lines;
    if (family === 'smg' && forms(g).some((q) => q.full > base.full || q.end > base.end || q.reach > base.reach)) bad.range = 1;
    if (P.partsOf(gun).some((p) => p.kind !== 'faction' && (p.ops || []).some((o) => /type/i.test(o[0])))) bad.type = 1;
    if (lv >= 3) {
      const H = homes(side),
        best = (d) => Math.min(...forms(g).map((q) => quick(q, d)));
      // against plain guns of the other kinds, made as strong as the middle gun of this level, because you meet guns of your own level
      const same = (o, d) => (H.t[o][d - 2] + 0.4) / LIMIT.level[lv] - 0.4;
      if (!LONG.includes(family)) {
        // only where the plain gun of this kind loses too: a distance the numbers of the project already give away is nothing a card did
        const far = [18, 20, 24, 28].filter((d) => H.t[family][d - 2] > H.t.rifle[d - 2] * 1.03 && best(d) * 1.03 < same('rifle', d));
        if (far.length) bad.far = far[0];
      }
      const others = MAIN.filter((o) => o !== family),
        mine = DIST.map((d) => quick(g, d)),
        taken = {},
        takes = (t, o, l) => H.own[o].filter((d) => others.every((q) => t[d - 2] * 1.03 < (l ? same(q, d) : H.t[q][d - 2]))).length;
      for (const o of others) {
        // the kinds in between may take as much as their plain gun does
        const n = takes(mine, o, 1) - (MAIN.includes(family) ? 0 : takes(H.t[family], o, 0));
        if (n > LIMIT.border) taken[o] = n;
      }
      const lost = MAIN.includes(family) ? H.own[family].filter((d) => others.some((o) => mine[d - 2] > same(o, d) * 1.03)).length : 0;
      if (lost > LIMIT.border) bad.lost = lost;
      if (Object.keys(taken).length) bad.home = taken;
    }
    if (Object.keys(bad).length) row.bad = bad;
    return row;
  }
  // from, to: only a piece of the list, so the script can share the work out
  function run(family, side, tell, from = 0, to = Infinity) {
    const list = every(family).slice(from, to),
      rows = [];
    list.forEach((ids, i) => {
      rows.push(one(family, side, ids));
      if (tell && i % 25 === 0) tell(i / list.length);
    });
    return rows;
  }

  // ---- what the rows say together
  const mid = (a) => {
    const s = a.slice().sort((x, y) => x - y);
    return s.length ? s[Math.floor(s.length / 2)] : 0;
  };
  function sum(family, side, rows) {
    const sites = Object.keys(R.WEIGHTS[family]),
      by = new Map(
        rows.map((r) => [
          r.ids
            .filter((i) => P.get(i).kind !== 'recipe')
            .slice()
            .sort()
            .join('+'),
          r,
        ]),
      );
    // two recipes at once give two guns: here the stronger one stands for both
    for (const r of rows) {
      const k = r.ids
        .filter((i) => P.get(i).kind !== 'recipe')
        .slice()
        .sort()
        .join('+');
      if (by.get(k).all < r.all) by.set(k, r);
    }
    const at = (ids) => by.get(ids.slice().sort().join('+'));
    const levels = {};
    for (let l = 1; l <= 5; l++) {
      const a = rows
          .filter((r) => r.lv === l)
          .map((r) => r.all)
          .sort((x, y) => x - y),
        q = (p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
      levels[l] = { n: a.length, min: a[0], low: q(0.1), mid: q(0.5), high: q(0.9), max: a[a.length - 1] };
    }
    const above = [],
      below = [];
    for (const r of rows) {
      const m = levels[r.lv].mid;
      if (r.lv > 1 && r.all > m * (1 + LIMIT.away)) above.push(r);
      if (r.lv > 1 && r.all < m * (1 - LIMIT.away)) below.push(r);
    }
    // ---- a card against another: the same gun, one card swapped
    const amps = P.list(family, 'amp'),
      vs = P.list(family, 'variant'),
      subs = P.list(family, 'sub'),
      rest = [[]];
    for (const v of vs) {
      rest.push([v.id]);
      for (const a of amps) {
        rest.push([v.id, a.id]);
        for (const s of subs) if (s.needs[0] === v.id) rest.push([v.id, a.id, s.id]);
      }
    }
    const better = [],
      duel = (a, b, frames) => {
        let n = 0,
          w = 0,
          full = 0,
          d = 0;
        for (const f of frames) {
          const x = at([...f, a]),
            y = at([...f, b]);
          if (!x || !y) continue;
          n++;
          d += Math.log(x.all / y.all);
          if (x.all > y.all * 1.005) w++;
          if (x.at.every((v, i) => v >= y.at[i] * 0.995)) full++;
        }
        return n ? { a, b, n, wins: w / n, every: full / n, by: Math.exp(d / n) - 1 } : null;
      };
    for (const a of amps)
      for (const b of amps)
        if (a !== b) {
          const r = duel(a.id, b.id, rest);
          if (r && r.wins > 0.97) better.push(r);
        }
    for (const a of subs)
      for (const b of subs)
        if (a !== b && a.needs[0] === b.needs[0]) {
          const f = [];
          for (let i = 0; i < amps.length; i++) for (let j = i + 1; j < amps.length; j++) f.push([a.needs[0], amps[i].id, amps[j].id]);
          const r = duel(a.id, b.id, f);
          if (r && r.wins > 0.97) better.push(r);
        }
    better.sort((x, y) => y.by - x.by);
    // ---- who takes what: seven kinds of players, one for every kind of fight and one who takes the best all round
    const kinds = ['all', ...sites],
      score = (r, k) => (k === 'all' ? r.all : r.at[sites.indexOf(k)]),
      seen = {},
      took = {};
    const hand = (own, cards, weight) => {
      const rs = cards.map((c) => at([...own, c]));
      if (rs.some((r) => !r)) return;
      for (const k of kinds) {
        let b = 0;
        for (let i = 1; i < rs.length; i++) if (score(rs[i], k) > score(rs[b], k)) b = i;
        cards.forEach((c, i) => {
          (seen[c] = seen[c] || {})[k] = (seen[c][k] || 0) + weight;
          if (i === b) (took[c] = took[c] || {})[k] = (took[c][k] || 0) + weight;
        });
      }
    };
    const hands = [];
    for (let i = 0; i < amps.length; i++)
      for (let j = i + 1; j < amps.length; j++)
        for (let k = j + 1; k < amps.length; k++)
          if (new Set([amps[i].place, amps[j].place, amps[k].place]).size === 3) hands.push([amps[i], amps[j], amps[k]]);
    for (const h of hands)
      hand(
        [],
        h.map((a) => a.id),
        vs.length * amps.length,
      );
    for (const v of vs)
      for (const a of amps)
        for (const h of hands)
          if (!h.some((x) => x.place === a.place))
            hand(
              [a.id, v.id],
              h.map((x) => x.id),
              1,
            );
    // at level 3 you see the three you packed, so every possible pack is a hand
    for (const a of amps)
      for (let i = 0; i < vs.length; i++)
        for (let j = i + 1; j < vs.length; j++) for (let k = j + 1; k < vs.length; k++) hand([a.id], [vs[i].id, vs[j].id, vs[k].id], 1);
    for (const v of vs)
      for (let i = 0; i < amps.length; i++)
        for (let j = i + 1; j < amps.length; j++)
          if (amps[i].place !== amps[j].place)
            hand(
              [amps[i].id, v.id, amps[j].id],
              subs.filter((s) => s.needs[0] === v.id).map((s) => s.id),
              1,
            );
    const picks = {};
    for (const c in seen) {
      const s = {};
      let m = 0;
      for (const k of kinds) {
        s[k] = (took[c] || {})[k] / seen[c][k] || 0;
        m += s[k] / kinds.length;
      }
      picks[c] = { mean: m, best: Math.max(...Object.values(s)), for: kinds.reduce((a, b) => (s[b] > s[a] ? b : a)), share: s };
    }
    // ---- what a part is worth, and what two parts are worth on top of that
    const eff = {},
      all = rows.filter((r) => r.lv > 1),
      lg = all.map((r) => Math.log(r.all));
    for (const r of all) for (const i of r.ids) eff[i] = 0;
    for (let n = 0; n < 40; n++) {
      const add = {},
        cnt = {};
      all.forEach((r, i) => {
        const e = lg[i] - r.ids.reduce((s, x) => s + eff[x], 0);
        for (const x of r.ids) {
          add[x] = (add[x] || 0) + e;
          cnt[x] = (cnt[x] || 0) + 1;
        }
      });
      for (const x in add) eff[x] += (0.3 * add[x]) / cnt[x];
    }
    const pair = {};
    all.forEach((r, i) => {
      const e = lg[i] - r.ids.reduce((s, x) => s + eff[x], 0);
      for (let a = 0; a < r.ids.length; a++)
        for (let b = a + 1; b < r.ids.length; b++) {
          const k = [r.ids[a], r.ids[b]].sort().join('+'),
            p = (pair[k] = pair[k] || { n: 0, e: 0, s: 0 });
          p.n++;
          p.e += e;
          p.s += r.all / levels[r.lv].mid;
        }
    });
    const pairs = Object.entries(pair)
      .map(([k, p]) => ({ a: k.split('+')[0], b: k.split('+')[1], n: p.n, more: Math.exp(p.e / p.n) - 1, over: p.s / p.n - 1 }))
      .filter((p) => p.n > 1)
      .sort((x, y) => y.more - x.more);
    const worth = {};
    for (const x in eff) worth[x] = Math.exp(eff[x]) - 1;
    const bad = {};
    for (const r of rows) for (const k in r.bad || {}) (bad[k] = bad[k] || []).push(r);
    return {
      family,
      side,
      n: rows.length,
      levels,
      above,
      below,
      better,
      picks,
      pairs,
      worth,
      bad,
      strong: pairs.filter((p) => p.more > LIMIT.pair && p.over > 0.05),
    };
  }
  root.CHECK = { LIMIT, RULE, every, one, run, sum, cost, lines, extras, things, pace, forms, mid, homes, quick, trick, DIST };
  if (node) module.exports = root.CHECK;
})(typeof self !== 'undefined' ? self : globalThis);
