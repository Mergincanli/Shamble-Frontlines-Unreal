// The second opinion: the firing range itself plays a gun, in the street, the doorway and the alley, against enemies who stand, run, come at you or shoot back.
// It sees what the counting in rules.js can't: walls, bounces, pushes, cold and two people behind each other.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    W = root.RANGE || (node && require('./range.js')),
    P = root.PARTS || (node && require('./parts.js')),
    T = root.TRICKS || (node && require('./tricks.js'));
  const PLAN = { scenes: ['open', 'door', 'alley'], modes: ['stand', 'run', 'come', 'fight'], seeds: 4, time: 40, dt: 1 / 60, hurt: true };
  // the gun against tanks also meets one
  const modesOf = (S, g) => (g.toCar > 1 && S.modes === PLAN.modes ? [...S.modes, 'car'] : S.modes);
  // half of the time you stand, half of the time you step left and right
  function play(gun, o = {}) {
    const S = { ...PLAN, ...o },
      g = P.build(gun),
      side = { kills: 0, damage: 0, time: 0 }, // the street where they shoot back
      out = { falls: 0, kills: 0, damage: 0, shots: 0, hits: 0, extra: 0, trick: 0, reached: 0, time: 0, by: {} };
    for (const scene of S.scenes)
      for (const mode of modesOf(S, g)) {
        let k = 0;
        for (let s = 0; s < S.seeds; s++) {
          const w = new W.World(g, { scene, mode, seed: 11 + s * 7, hurt: S.hurt }),
            walk = s % 2;
          for (let t = 0; t < S.time; t += S.dt) {
            const move = walk ? [Math.sin(t * 9 + 2.2 * Math.sin(t * 1.7 + s)) > 0 ? 1 : -1, 0] : [0, 0]; // no fixed beat, or a reload could fall in step with it
            w.step(S.dt, { move, hold: T.hold(w) });
          }
          k += w.sum.kills;
          if (mode === 'fight') {
            side.kills += w.sum.kills;
            side.damage += w.sum.damage;
            side.time += S.time;
            out.falls += w.sum.falls;
            continue;
          }
          for (const q of ['kills', 'damage', 'shots', 'hits', 'extra', 'trick']) out[q] += w.sum[q] || 0;
          if (mode === 'come') out.reached += w.sum.reached || 0;
          out.time += S.time;
        }
        out.by[scene + ' ' + mode] = (k * 60) / (S.seeds * S.time);
      }
    const m = 60 / out.time,
      // half kills, half health taken, because a gun that leaves everybody at 10 health did something too
      pay = (o) => (((o.kills + o.damage / 100) / 2) * 60) / o.time,
      plain = pay(out),
      back = side.time ? pay(side) : 0;
    return {
      // a quarter of the score is the street where they shoot back: whoever lies there doesn't shoot
      score: side.time ? plain ** 0.75 * (back + 0.2) ** 0.25 : plain,
      plain,
      fight: back,
      falls: side.time ? (out.falls * 60) / side.time : 0,
      kills: out.kills * m,
      health: out.damage * m,
      reached: out.reached * m * 3,
      extra: out.extra / out.shots,
      trick: out.trick / out.damage, // the share of the damage that did not come straight out of the barrel
      hit: out.hits / out.shots,
      by: out.by,
    };
  }
  root.PLAY = { PLAN, play };
  if (node) module.exports = root.PLAY;
})(typeof self !== 'undefined' ? self : globalThis);
