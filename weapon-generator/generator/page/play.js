// The second opinion: the firing range itself plays a gun, in the street, the doorway and the alley, against enemies who stand, run or come at you.
// It sees what the counting in rules.js can't: walls, bounces, pushes, cold and two people behind each other.
(function (root) {
  const node = typeof require !== 'undefined' && typeof module !== 'undefined',
    W = root.RANGE || (node && require('./range.js')),
    P = root.PARTS || (node && require('./parts.js'));
  const PLAN = { scenes: ['open', 'door', 'alley'], modes: ['stand', 'run', 'come'], seeds: 4, time: 40, dt: 1 / 60, hurt: true };
  // half of the time you stand, half of the time you step left and right
  function play(gun, o = {}) {
    const S = { ...PLAN, ...o },
      g = P.build(gun),
      out = { kills: 0, damage: 0, shots: 0, hits: 0, extra: 0, reached: 0, time: 0, by: {} };
    for (const scene of S.scenes)
      for (const mode of S.modes) {
        let k = 0;
        for (let s = 0; s < S.seeds; s++) {
          const w = new W.World(g, { scene, mode, seed: 11 + s * 7, hurt: S.hurt }),
            walk = s % 2;
          for (let t = 0; t < S.time; t += S.dt) {
            const near = w.last && w.last.hp > 0 ? Math.hypot(w.last.x - w.me.x, w.last.y - w.me.y) : 9,
              move = walk ? [Math.floor(t / 0.35) % 2 ? 1 : -1, 0] : [0, 0];
            w.step(S.dt, { move, hold: near > 7 });
          }
          k += w.sum.kills;
          for (const q of ['kills', 'damage', 'shots', 'hits', 'extra']) out[q] += w.sum[q];
          if (mode === 'come') out.reached += w.sum.reached || 0;
          out.time += S.time;
        }
        out.by[scene + ' ' + mode] = (k * 60) / (S.seeds * S.time);
      }
    const m = 60 / out.time;
    // half kills, half health taken, because a gun that leaves everybody at 10 health did something too
    return {
      score: ((out.kills + out.damage / 100) / 2) * m,
      kills: out.kills * m,
      health: out.damage * m,
      reached: out.reached * m * 3,
      extra: out.extra / out.shots,
      hit: out.hits / out.shots,
      by: out.by,
    };
  }
  root.PLAY = { PLAN, play };
  if (node) module.exports = root.PLAY;
})(typeof self !== 'undefined' ? self : globalThis);
