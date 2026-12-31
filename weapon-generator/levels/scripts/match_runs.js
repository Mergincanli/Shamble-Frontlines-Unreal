// Plays many 35-minute matches with the level in the gun, in the player, or in the gun with a head start. node match_runs.js 300. Writes tables/match.json
const M = require('../page/match.js'),
  fs = require('fs'),
  n = +process.argv[2] || 200;
const out = { modes: {}, speed: {}, sure: {} };
out.modes.none = M.many({ need: [0, 0, 1e9, 1e9, 1e9, 1e9], floor: () => 1 }, n);
for (const m in M.MODES) out.modes[m] = M.many(m, n);
const P = M.MODES.player,
  k = Math.round(n / 3);
// the chosen way at other speeds, and without a level on the dropped gun
for (const f of [0.6, 1.6]) out.speed['player' + f] = M.many({ ...P, need: P.need.map((x) => x * f) }, k);
out.speed.bare = M.many({ ...P, bare: true }, n);
// what if my guesses are off
const alt = {
  'more fights': { meet: 0.017 },
  'fewer fights': { meet: 0.0085 },
  'gun counts more': { gun: 4 },
  'skill counts more': { skill: 0.8 },
  'nobody loots': { loot: 0 },
  'no objective XP': { objective: 0 },
  'one kind of gun': { habit: 1 },
  'switches a lot': { habit: 0.4 },
  'no catching up': { catchUp: 1 },
};
for (const a in alt) out.sure[a] = M.many('player', k, alt[a]);
fs.writeFileSync(__dirname + '/../tables/match.json', JSON.stringify(out));
const l = (t, o) =>
  console.log(
    t.padEnd(26),
    ['weak', 'average', 'strong']
      .map((g) => {
        const x = o[g];
        return `${g[0]}: K${x.kills}/D${x.deaths} forked ${Math.round(x.forked * 100)}% L5 ${Math.round(x.five * 100)}% at ${x.at} picks ${x.picks} loot ${x.looted}`;
      })
      .join(' | '),
  );
for (const k in out) for (const m in out[k]) l(m, out[k][m]);
