// The rules of the upgrade system. No page code in here, so the tests, the page and later Unreal can follow the same steps.
(function (root) {
  const RAD = Math.PI / 180;
  // ---- luck: one small generator, the same everywhere for the same seed
  function rng(seed) {
    let s = seed >>> 0 || 1;
    const f = () => {
      s ^= s << 13;
      s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5;
      s >>>= 0;
      return s / 4294967296;
    };
    for (let i = 0; i < 4; i++) f();
    return f;
  }
  function hash(t) {
    let h = 2166136261;
    for (const c of String(t)) {
      h ^= c.charCodeAt(0);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h;
  }

  // ---- a gun = its base row + a short list of parts
  const DEF = {
    lines: [[0, 0]],
    gap: 1,
    pellets: 1,
    dmg: 10,
    fan: 0,
    fanGrow: 0,
    fanMax: 0,
    fanMin: 0,
    pelletGrow: 0,
    pelletMax: 0,
    beat: 1,
    mag: 6,
    load0: 0.6,
    load1: 0.535,
    swap: 0,
    full: 8,
    end: 20,
    min: 0.25,
    reach: 25,
    raise: 0.3,
    move: 1,
    spool: 0,
    pierce: 0,
    cap: 120,
    chain: 0,
    chainN: 1,
    chainAll: 0,
    chainR: 4,
    splash: 0,
    splashR: 0,
    first: 0,
    firstN: 1,
    last: 0,
    lastN: 1,
    burst: 1,
    burstBeat: 0,
    burstRest: 0,
    heat: 0,
    cool: 0,
    still: 1,
    loadBy: 1,
    eat: 1,
    soft: 0,
    carry: 0,
    third: 0,
    nth: 3,
    blast: 0,
    every: 0,
    nthHit: 0,
    chainK: 1, // each further jump of the lightning does this share of the one before
    // the numbers below change nothing in the counting here: they need walls or enemies who move, and the firing range of the generator plays them
    bounce: 0,
    bounceKeep: 1,
    bend: 0,
    slow: 0, // [share, seconds, hits until it is complete]
    push: 0,
    wallHit: 0,
    wallPierce: 0,
    mark: 0,
    settle: 0,
    runLoad: 0,
    twoFree: 0,
    // a rhythm inside the magazine: these four are counted here as well
    climb: 0, // [the first round, every next one]: damage that grows round by round
    tempo: 0, // [share, times]: every shot in a row comes this much sooner
    hungry: 0, // the emptier the magazine, the faster, up to this share
    stay: 0, // [share, times]: every pull in a row on the same enemy does this much more
    gold: 0, // one round of every fill does this much more, and luck says which
    mix: 0, // [[name, ops], ...]: every round is another kind, one after the other
    // round 3 of the generator: a round that is thicker, and the reload you can finish early
    fat: 0, // [every so many rounds, metres thicker, extra damage]
    sweet: 0.05, // how much of the reload bar is the sweet spot; 70 to 75% in the project
    sweetMiss: 1, // seconds a press beside it costs
    sweetRate: 4, // how much faster the rest of the reload runs after a press inside it
    toCar: 0.5, // the share of its damage a light vehicle takes
  };
  // a card may read differently once the gun has forked, so no card is ever wasted
  // a card can do something else on one variant, or on one sub-variant
  const opsOf = (p, vid, sid) => {
    const o = p.on && (p.on[sid] || p.on[vid]);
    return o ? { ops: o.ops, alt: o.alt, alt2: o.alt2 } : { ops: p.ops, alt: p.alt, alt2: p.alt2 };
  };
  const ORDER = { set: 0, add: 1, mul: 2, min: 3, max: 4 };
  function apply(g, ops) {
    for (const [k, op, v] of ops.slice().sort((a, b) => ORDER[a[1]] - ORDER[b[1]])) {
      if (op === 'set' && g.scale && g.scale[k] && typeof v === 'number') g[k] = k === 'mag' ? Math.round(v * g.scale[k]) : v * g.scale[k];
      else if (op === 'set') g[k] = Array.isArray(v) ? v.map((l) => (Array.isArray(l) ? l.slice() : l)) : v;
      else if (op === 'add') g[k] += v;
      else if (op === 'mul') g[k] *= v;
      else if (op === 'min') g[k] = Math.min(g[k], v);
      else if (op === 'max') g[k] = Math.max(g[k], v);
    }
    return g;
  }
  // whole pellets only: what rounding adds or takes goes back into the damage, so 3 balls and a quarter never becomes a free fourth ball
  const tidy = (g) => {
    g.mag = Math.max(g.eat, Math.round(g.mag));
    const p = g.pellets,
      n = Math.max(1, Math.round(p));
    g.dmg *= p / n;
    g.pellets = n;
    g.tuned = 0;
    return g;
  };
  function build(base, parts) {
    const vid = (parts.find((p) => p.kind === 'variant') || {}).id,
      sid = (parts.find((p) => p.kind === 'sub') || {}).id;
    // one order for everybody, so it never matters when you picked a card: first what a card sets, then what it adds, then what it multiplies.
    // a fork comes before its ammo, ammo before the twist, the twist before faction and recipe
    const rank = { variant: 0, amp: 1, sub: 2, faction: 3, recipe: 4 },
      sorted = parts.slice().sort((a, b) => rank[a.kind] - rank[b.kind] || (a.id < b.id ? -1 : 1));
    const ops = [],
      alts = [];
    for (const p of sorted) {
      const o = opsOf(p, vid, sid);
      ops.push(...(o.ops || []));
      if (o.alt) alts.push([p.id, o.alt, o.alt2]);
    }
    const make = (extra) => {
      const one = (more) => tidy(apply({ ...DEF, ...base }, [...ops, ...(extra || []), ...more]));
      const g = one([]);
      if (g.mix) g.loads = g.mix.map(([name, more]) => ({ ...one(more), mix: 0, load: name }));
      return g;
    };
    const g = make();
    g.parts = parts.map((p) => p.id);
    // every bundle keeps its place; `gap` moves all bundles closer or further apart
    g.modes = alts.map(([id, x, y]) => ({ id, a: make(x), b: y ? make(y) : null }));
    return g;
  }
  const fall = (g, d) => (d > g.reach ? 0 : d <= g.full ? 1 : d >= g.end ? g.min : 1 - ((1 - g.min) * (d - g.full)) / (g.end - g.full));

  // seconds to the next shot, with `left` rounds in the gun before this one and `run` shots in a row before it
  const beatOf = (g, left, run) =>
    g.beat * (g.tempo ? 1 - g.tempo[0] * Math.min(g.tempo[1], run) : 1) * (g.hungry ? 1 - g.hungry * (1 - Math.max(0, left) / g.mag) : 1);

  // ---- one pull of the trigger, seen from above. Enemies are circles of 35 cm.
  const BODY = 0.35;
  // everything that leaves the barrels: where it starts, its direction and how hard it hits. The generator's firing range uses the same list.
  function pellets(g, aim, state, rand) {
    const out = [],
      n = g.pellets;
    const fan = Math.max(g.fanMin, Math.min(g.fanMax || 99, g.fan + g.fanGrow * state.run)) * (state.still ? g.still : 1);
    const grown = g.pelletGrow ? Math.max(0, Math.min(g.pelletMax - n, g.pelletGrow * state.run)) : 0;
    let mult = 1;
    if (g.first && state.fresh && state.run < g.firstN) mult += g.first;
    if (g.last && state.left <= g.eat * g.lastN) mult += g.last;
    if (g.nthHit && (state.run + 1) % g.nthHit[0] === 0) mult += g.nthHit[1];
    if (g.climb) mult += g.climb[0] + g.climb[1] * Math.max(0, g.mag - state.left);
    const fat = g.fat && (Math.round((g.mag - state.left) / g.eat) + 1) % g.fat[0] === 0 ? g.fat : 0;
    if (g.gold) mult += state.gold === undefined ? (g.gold * g.eat) / g.mag : state.gold ? g.gold : 0;
    g.lines.forEach((ln, li) => {
      const turn = Math.abs(ln[0]) < 45 ? ln[0] * g.gap : ln[0],
        off0 = ln[1] * g.gap,
        dir = aim + turn * RAD,
        ox = -Math.sin(aim) * off0,
        oy = Math.cos(aim) * off0,
        np = Math.max(1, Math.round(n * (ln[2] || 1))) + grown;
      for (let i = 0; i < np; i++) {
        let off = 0;
        if (fan) {
          off = np > 1 ? -fan + (2 * fan * (i + rand())) / np : fan * (2 * rand() - 1);
        }
        out.push({
          x: ox,
          y: oy,
          a: dir + off * RAD,
          li,
          np,
          dmg:
            g.dmg * mult * (ln[3] || 1) * ((n * (ln[2] || 1)) / Math.max(1, Math.round(n * (ln[2] || 1)))) +
            (fat ? fat[2] / (np * g.lines.length) : 0),
          fat: fat ? fat[1] : 0,
        });
      }
    });
    return out;
  }
  function pull(g, aim, foes, state, rand) {
    const out = [],
      got = new Map(),
      cnt = new Map(),
      add = (f, d) => got.set(f, (got.get(f) || 0) + d);
    for (const { x: ox, y: oy, a, li, np, dmg, fat } of pellets(g, aim, state, rand)) {
      const thick = BODY + fat;
      const cx = Math.cos(a),
        sy = Math.sin(a);
      let list = [];
      for (const f of foes) {
        if (f.hp <= 0 && !state.show) continue;
        const dx = f.x - ox,
          dy = f.y - oy,
          t = dx * cx + dy * sy;
        if (t <= 0) continue;
        const p = Math.abs(dx * sy - dy * cx);
        if (p < thick && t <= g.reach) list.push([t - Math.sqrt(thick * thick - p * p), f]);
      }
      list.sort((p, q) => p[0] - q[0]);
      let k = 1,
        end = g.reach;
      for (let j = 0; j < list.length; j++) {
        const [t, f] = list[j];
        const d = dmg * fall(g, t) * k;
        add(f, d);
        cnt.set(f, (cnt.get(f) || 0) + 1);
        end = t;
        if (g.carry && j === 0 && np === 1) {
          const [cn, cd, cf] = g.carry,
            hx = ox + cx * t,
            hy = oy + sy * t;
          for (let c = 0; c < cn; c++) {
            const ca = a + (-cf + (2 * cf * (c + 0.5)) / cn) * RAD,
              ux = Math.cos(ca),
              uy = Math.sin(ca);
            let b = null,
              bt = 8;
            for (const o of foes) {
              if (o === f || (o.hp <= 0 && !state.show)) continue;
              const qx = o.x - hx,
                qy = o.y - hy,
                q = qx * ux + qy * uy;
              if (q > 0 && q < bt && Math.abs(qx * uy - qy * ux) < BODY) {
                b = o;
                bt = q;
              }
            }
            if (b) add(b, cd);
            out.push({ x: hx, y: hy, a: ca, len: bt, hit: b, carry: 1 });
          }
        }
        if (!g.pierce) break;
        k *= g.pierce;
        end = g.reach;
      }
      out.push({ x: ox, y: oy, a, len: end, hit: list.length ? list[0][1] : null, li });
    }
    if (g.blast) for (const o of foes) if (o.hp > 0 && Math.hypot(o.x, o.y) < g.blast[1] + BODY) add(o, g.blast[0]);
    if (g.third)
      for (const [f] of [...got])
        if ((cnt.get(f) || 0) >= 2) {
          f.n3 = (f.n3 || 0) + 1;
          if (f.n3 % (g.nth || 3) === 0) add(f, g.third);
        }
    const total = g.pellets * g.lines.length;
    if (g.every && (state.run + 1) % g.every) state = { ...state, noFx: 1 };
    if (g.splash)
      for (const [f] of [...got])
        for (const o of foes)
          if (o.hp > 0) {
            const q = Math.hypot(o.x - f.x, o.y - f.y);
            const far = fall(g, Math.hypot(f.x, f.y));
            if (o !== f && q < g.splashR + BODY) add(o, far * g.splash * (1 - (0.5 * q) / (g.splashR + BODY)));
            else if (o === f) add(o, far * g.splash);
          }
    if (g.chain && !state.noFx) {
      const first = [...got].sort((a, b) => b[1] - a[1]).find(([f]) => (cnt.get(f) || 0) >= Math.min(3, total * 0.4));
      let from = first && first[0];
      for (let j = 0; from && j < g.chainN; j++) {
        let best = null,
          bd = g.chainR;
        for (const o of foes)
          if (o !== from && o.hp > 0 && (g.chainAll || !got.has(o))) {
            const q = Math.hypot(o.x - from.x, o.y - from.y);
            if (q < bd) {
              bd = q;
              best = o;
            }
          }
        if (!best) break;
        add(best, g.chain * g.chainK ** j);
        out.push({ chain: [from.x, from.y, best.x, best.y] });
        from = best;
      }
    }
    if (g.stay)
      for (const f of foes) {
        const d = got.get(f);
        if (d) got.set(f, d * (1 + g.stay[0] * Math.min(g.stay[1], f.row || 0)));
        f.row = d ? (f.row || 0) + 1 : 0;
      }
    for (const [f, d] of got) f.hp -= Math.min(d, g.cap);
    return { rays: out, got };
  }
  // ---- the reload you can finish early. A press inside the sweet spot and the rest runs four times as fast, beside it a second more.
  // My guess about people, not a fact: a window of a quarter of a second is hit 19 times out of 20, a smaller one that much less often.
  // Whoever knows his chances only presses when it pays, so with the plain 5% nobody gains anything on average and the plain numbers stay what they were.
  const PRESS = { sure: 0.26, most: 0.95 },
    pressed = (g, t) => Math.min(PRESS.most, (g.sweet * t) / PRESS.sure);
  function loadShare(g, t) {
    if (g.heat || g.sweet <= 0.05 || t <= 0) return 1;
    const p = pressed(g, t),
      s = 0.725;
    return Math.min(1, p * (s + (1 - s) / g.sweetRate) + (1 - p) * (1 + g.sweetMiss / t));
  }
  // ---- how long until `need` of the enemies are down, standing still and aiming right
  function clock(g, spots, need, hp, seed, still = true, queue = false, part = 1) {
    const rand = rng(seed),
      foes = spots.map(([x, y]) => ({ x, y, hp }));
    let t = g.raise,
      look = 0,
      left = part < 1 ? Math.max(g.eat, Math.ceil((g.mag * part) / g.eat) * g.eat) : g.mag,
      fresh = part === 1,
      run = 0,
      heat = 0,
      shots = 0;
    if (g.spool) t += g.spool;
    for (let guard = 0; guard < 400; guard++) {
      const alive = foes.filter((f) => f.hp > 0);
      if (spots.length - alive.length >= need) return { t, shots };
      if (!queue) alive.sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y));
      const seen = queue ? [alive[0]] : foes;
      let bestA = null,
        bestV = -1;
      const cand = (queue ? [alive[0]] : alive).map((f) => Math.atan2(f.y, f.x));
      if (!queue && alive.length > 1 && (g.lines.length > 1 || g.fan > 5))
        for (let i = 0; i < alive.length - 1; i++) cand.push((cand[i] + cand[i + 1]) / 2);
      for (const a of cand) {
        if (cand.length === 1) {
          bestA = a;
          break;
        }
        const sim = foes.map((f) => ({ ...f }));
        pull(g.loads ? g.loads[shots % g.loads.length] : g, a, sim, { fresh, left, run, still }, rng(seed + guard));
        let v = 0;
        sim.forEach((f, i) => {
          v += Math.min(foes[i].hp, foes[i].hp - f.hp) * (foes[i].hp > 0 ? 1 : 0) + (foes[i].hp > 0 && f.hp <= 0 ? 30 : 0);
        });
        if (v > bestV + 1e-9) {
          bestV = v;
          bestA = a;
        }
      }
      if (!queue && alive.length > 1) {
        const w = Math.abs(Math.atan2(Math.sin(bestA - look), Math.cos(bestA - look)));
        if (w > 0.6) t += (w / (Math.PI / 2)) * TURN;
        look = bestA;
      }
      pull(g.loads ? g.loads[shots % g.loads.length] : g, bestA, seen, { fresh, left, run, still }, rand);
      const beat = beatOf(g, left, run) * (g.mag > 90 ? loadShare(g, g.beat) : 1); // one round a time: the wait is the reload
      shots++;
      run++;
      if (run >= g.firstN) fresh = false;
      left -= g.eat;
      if (spots.length - foes.filter((f) => f.hp > 0).length >= need) return { t, shots };
      if (g.heat) {
        heat += g.heat;
        if (heat >= 1) {
          t += g.cool;
          heat = 0;
          run = 0;
          continue;
        }
        t += beat;
        continue;
      }
      if (left < g.eat) {
        const back = g.swap ? g.mag : Math.min(g.mag, Math.max(g.loadBy, g.eat, 2));
        const load = g.swap || g.load0 + g.load1 * Math.ceil(back / g.loadBy);
        t += g.beat * 0.5 + load * loadShare(g, load);
        left = back;
        run = 0;
        fresh = back >= g.mag;
        continue;
      }
      if (g.burst > 1) {
        t += shots % g.burst ? g.burstBeat : g.burstRest;
        continue;
      }
      t += beat;
    }
    return { t: 60, shots };
  }
  const SITES = {
    room: { n: 'Room', m: '2 to 5 m', d: [2, 3, 4, 5] },
    door: { n: 'Doorway', m: '6 to 10 m', d: [6, 7, 8, 9, 10] },
    street: { n: 'Street', m: '11 to 17 m', d: [11, 13, 15, 17] },
    crowd: {
      n: 'Group',
      m: 'four enemies at 6 m',
      spots: [
        [5.6, -0.55],
        [6.1, 0.6],
        [7.2, -1.3],
        [7.6, 0.2],
      ],
      need: 3,
    },
    long: { n: 'Long fight', m: 'four enemies, one after the other', row: [4, 8, 5, 9] },
    around: {
      n: 'Surrounded',
      m: 'one in front, one left, one right, one behind, 4 to 6 m',
      spots: [
        [5, 0],
        [0, 4.2],
        [0, -4.8],
        [-5.5, 0],
      ],
      need: 3,
    },
    far: { n: 'Far', m: '18 to 40 m', d: [18, 25, 32, 40] },
  };
  const REACT = 0.4; // seconds to see and aim, the same for every gun, my guess
  const TURN = 0.2; // seconds to turn a quarter, my guess
  const HP = [60, 70, 80, 90, 100, 100, 100, 100]; // half of the enemies are already hurt, nobody has more than 100
  const strip = ({ parts, modes, soft, move, id, name, family, tier, ...rest }) => rest;
  const memo = new Map();
  function time(g, site) {
    const s = SITES[site];
    let sum = 0,
      n = 0;
    for (const hp of HP)
      for (let k = 0; k < 2; k++) {
        if (s.spots) {
          sum += clock(g, s.spots, s.need, hp, 11 + k * 7, true, false, k ? 0.5 : 1).t;
          n++;
        } else if (s.row) {
          sum += clock(
            g,
            s.row.map((d) => [d, 0]),
            s.row.length,
            hp,
            11 + k * 7,
            true,
            true,
            k ? 0.5 : 1,
          ).t;
          n++;
        } else
          for (const d of s.d) {
            sum += clock(g, [[d, 0]], 1, hp, 11 + k * 7, true, false, k ? 0.5 : 1).t;
            n++;
          }
      }
    return sum / n;
  }
  function times(g, fam) {
    const { parts, modes, soft, move, id, name, family, tier, ...rest } = g,
      key = JSON.stringify([fam, rest, (modes || []).map((m) => [strip(m.a), m.b && strip(m.b)])]);
    if (memo.has(key)) return memo.get(key);
    const r = {};
    for (const k in WEIGHTS[fam]) {
      let t = time(g, k);
      for (const m of modes || []) {
        if (m.b) t = (time(m.a, k) + time(m.b, k)) / 2;
        else t = Math.min(t, time(m.a, k));
      }
      r[k] = t;
    }
    memo.set(key, r);
    return r;
  }
  const WEIGHTS = {
    shotgun: { room: 0.2, door: 0.27, street: 0.18, crowd: 0.13, long: 0.12, around: 0.1 },
    smg: { room: 0.2, door: 0.3, street: 0.2, crowd: 0.12, long: 0.13, around: 0.05 },
    rifle: { door: 0.15, street: 0.25, far: 0.4, long: 0.2 },
  };
  // Strength next to the plain gun: 1.10 is a tenth quicker. A good site counts more than a bad one, because you look for the fights your gun likes.
  function strength(g, base) {
    const fam = base.family || 'shotgun',
      WEIGHT = WEIGHTS[fam],
      a = times(g, fam),
      b = times(base, fam),
      r = {};
    let p = 0,
      q = 0;
    for (const k in WEIGHT) {
      r[k] = (b[k] + REACT) / (a[k] + REACT);
      p += WEIGHT[k] * r[k] ** 1.5;
      q += WEIGHT[k] * r[k] ** 0.5;
    }
    r.all = (p / q) * Math.sqrt(g.move / (base.move || 1)) * Math.exp(g.soft - (base.soft || 0));
    return r;
  }
  function kill(g, d, hp = 100) {
    let s = 0;
    for (let k = 0; k < 6; k++) s += clock(g, [[d, 0]], 1, hp, 5 + k * 13).t - g.raise;
    return s / 6;
  }
  root.RULES = { DEF, rng, hash, build, beatOf, loadShare, pressed, pellets, pull, clock, times, strength, kill, fall, SITES, WEIGHTS, BODY, RAD };
  if (typeof module !== 'undefined') module.exports = root.RULES;
})(typeof self !== 'undefined' ? self : globalThis);
