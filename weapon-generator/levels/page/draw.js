// Pictures from above, drawn from the same rules that do the counting. Nothing here is drawn by hand, so a changed number changes the picture.
(function (root) {
  const R = root.RULES,
    M = 18,
    f = (n) => (+n).toFixed(1); // M = units for one metre
  const FACTION = { lightning: 'zap', 'cold-prism': 'cold', bounce: 'psi', energy: 'nrg' };
  function soldier(x, y, cls, extra = '') {
    return `<circle class="${cls}" cx="${f(x)}" cy="${f(y)}" r="${f(0.38 * M)}"/>${extra}`;
  }
  function cross(x, y) {
    return `<path class="x" d="M${f(x - 4)} ${f(y - 4)}l8 8m0-8l-8 8"/>`;
  }
  // where the enemies stand, in metres
  const STAGE = {
    plain: {
      w: 16,
      h: 5,
      foes: [
        [5, 0],
        [10, 0.9],
      ],
    },
    line: {
      w: 16,
      h: 4.2,
      foes: [
        [6, 0],
        [9, 0.15],
      ],
    },
    group: {
      w: 14,
      h: 6,
      foes: [
        [5.6, -0.6],
        [6.2, 0.65],
        [7.6, -1.6],
        [8, 0.3],
      ],
    },
    around: {
      w: 15,
      h: 9.6,
      cx: 7.5,
      foes: [
        [5, 0.1],
        [0, 3.9],
        [0, -3.9],
        [-5.2, 0],
      ],
    },
    near: {
      w: 14,
      h: 5,
      foes: [
        [2.6, 0.1],
        [7, -0.5],
      ],
    },
    wall: { w: 15, h: 6.4, foes: [[9.6, 1.9]], wall: 1 },
    house: { w: 14, h: 5, foes: [], house: 6.2 },
  };
  // one picture: the pull, who gets hit, who is down
  function shot(g, stage = 'plain', o = {}) {
    const S = STAGE[stage],
      W = S.w * M,
      H = S.h * M,
      cx = (S.cx ?? 1.4) * M,
      cy = (S.cy ?? S.h / 2) * M,
      foes = S.foes.map(([x, y]) => ({ x, y, hp: 100 }));
    const aim = o.aim ?? (stage === 'wall' ? -37.3 * R.RAD : 0),
      runs = o.runs || [0];
    let rays = '',
      extra = '';
    const cls = o.fx ? FACTION[o.fx] : '';
    runs.forEach((run, i) => {
      const list = foes.map((e) => ({ ...e })),
        res = R.pull(
          g,
          aim,
          list,
          { fresh: run === 0, left: run === 0 ? 99 : g.eat * (o.last ? 1 : 3), run: g.every ? g.every - 1 : run, still: true },
          () => 0.5,
        );
      const op = runs.length > 1 ? 0.3 + (0.7 * (i + 1)) / runs.length : 1;
      for (const r of res.rays) {
        if (r.chain) {
          const [a, b, c, d] = r.chain;
          extra += bolt(cx + a * M, cy + b * M, cx + c * M, cy + d * M);
          const t = list.find((q) => q.x === c && q.y === d);
          if (t) t.hp = Math.min(t.hp, 99);
          continue;
        }
        let len = Math.min(r.len, S.house || 99, Math.max(g.end, 6)),
          ex = r.x + Math.cos(r.a) * len,
          ey = r.y + Math.sin(r.a) * len;
        const thick = Math.min(7, 1 + 0.085 * g.dmg);
        if (S.wall) {
          const wy = -S.h / 2 + 0.5;
          if (Math.sin(r.a) < 0 && r.y + Math.sin(r.a) * len < wy) {
            const t = (wy - r.y) / Math.sin(r.a),
              bx = r.x + Math.cos(r.a) * t;
            rays += ray(cx, cy, r.x, r.y, bx, wy, thick, op, cls);
            const L = 9,
              hx = bx + Math.cos(r.a) * L,
              hy = wy - Math.sin(r.a) * L;
            let e2 = [hx, hy];
            for (const q of foes) {
              const dx = q.x - bx,
                dy = q.y - wy,
                u = dx * Math.cos(r.a) - dy * Math.sin(r.a),
                p = Math.abs(dx * -Math.sin(r.a) - dy * Math.cos(r.a));
              if (u > 0 && p < 0.38) {
                e2 = [bx + Math.cos(r.a) * (u - 0.3), wy - Math.sin(r.a) * (u - 0.3)];
                if (!(wy - (6.6 - bx) * Math.tan(r.a) > 0.4 || wy - (7.2 - bx) * Math.tan(r.a) > 0.4)) q.hit = 1;
              }
            }
            const bk = [6.6, 7.2],
              up = (X) => wy - (X - bx) * Math.tan(r.a);
            if (e2[0] > bk[0] && up(bk[0]) > 0.4) e2 = [bk[0], up(bk[0])];
            else if (e2[0] > bk[1] && up(bk[1]) > 0.4) e2 = [bx + (0.4 - wy) / -Math.tan(r.a), 0.4];
            rays += ray(cx, cy, bx, wy, e2[0], e2[1], thick * 0.7, op, cls);
            extra += star(cx + bx * M, cy + wy * M, 5);
            continue;
          }
        }
        if (cls === 'nrg') {
          // a pulsing beam: a wide glow, a bright core, and a ring every metre
          rays += ray(cx, cy, r.x, r.y, ex, ey, 13, 0.3, cls) + ray(cx, cy, r.x, r.y, ex, ey, 5, op, cls);
          for (let d = 1; d < len - 0.6; d += 1)
            extra += `<ellipse class="ring" cx="${f(cx + (r.x + Math.cos(r.a) * d) * M)}" cy="${f(cy + (r.y + Math.sin(r.a) * d) * M)}" rx="2.6" ry="8"/>`;
          extra += `<circle class="glow" cx="${f(cx + ex * M)}" cy="${f(cy + ey * M)}" r="8"/>`;
          continue;
        }
        rays += ray(cx, cy, r.x, r.y, ex, ey, r.carry ? 1.8 : thick, op, cls);
      }
      if (i === runs.length - 1)
        list.forEach((q, j) => {
          foes[j].after = q.hp;
        });
    });
    let ghost = '';
    if (o.ghost && o.ghost.fan) {
      const L = 11;
      for (const s of [-1, 1])
        ghost += `<path class="ghost" d="M${f(cx)} ${f(cy)}L${f(cx + Math.cos(s * o.ghost.fan * R.RAD) * L * M)} ${f(cy + Math.sin(s * o.ghost.fan * R.RAD) * L * M)}"/>`;
    }
    let people = '';
    foes.forEach((q) => {
      const hurt = q.hit || q.after < 100,
        down = q.after <= 0,
        x = cx + q.x * M,
        y = cy + q.y * M;
      people += soldier(x, y, 'foe' + (hurt ? ' hurt' : '') + (down ? ' down' : ''), down ? cross(x, y) : '');
    });
    if (g.splash && foes[0]) {
      const q = foes[0];
      extra += star(cx + (q.x - 0.35) * M, cy + q.y * M, g.splashR * M * 0.62);
    }
    if (g.blast) extra += `<path class="flash" d="${burst(cx + 0.9 * M, cy, 9, g.blast[1] * M * 0.42)}"/>`;
    const wall = S.house
      ? `<rect class="wall" x="${f(cx + S.house * M)}" y="6" width="${f(4 * M)}" height="${f(H - 12)}"/><path class="flash" d="${burst(cx + S.house * M, cy, 8, 20)}"/><path class="flash" d="${burst(cx + (S.house + 0.5) * M, cy - 26, 7, 10)}"/>`
      : S.wall
        ? `<rect class="wall" x="0" y="0" width="${W}" height="${f(0.5 * M)}"/><rect class="wall" x="${f(cx + 6.6 * M)}" y="${f(cy + 0.4 * M)}" width="${f(0.6 * M)}" height="${f(H - cy)}"/>`
        : '';
    const steps = g.lines
      .map((l) => {
        const a = (Math.abs(l[0]) < 45 ? l[0] * g.gap : l[0]) * R.RAD + aim,
          ox = -Math.sin(aim) * l[1] * g.gap,
          oy = Math.cos(aim) * l[1] * g.gap,
          bl = o.barrel || 0.8;
        return `<path class="gun" d="M${f(cx + ox * M)} ${f(cy + oy * M)}l${f(Math.cos(a) * bl * M)} ${f(Math.sin(a) * bl * M)}"/>`;
      })
      .join('');
    return `<svg class="s" viewBox="0 0 ${W} ${f(H)}" role="img" aria-label="${o.label || 'The shot seen from above'}">${wall}${ghost}<g>${rays}</g>${extra}${steps}${o.drum ? `<circle class="drum" cx="${f(cx + 0.35 * M)}" cy="${f(cy + 0.45 * M)}" r="6"/>` : ''}${o.speed ? `<path class="wind" d="M${f(cx - 9)} ${f(cy - 6)}h-9M${f(cx - 11)} ${f(cy)}h-13M${f(cx - 9)} ${f(cy + 6)}h-9"/>` : ''}${soldier(cx, cy, 'me')}${people}</svg>`;
  }
  const ray = (cx, cy, x, y, ex, ey, w, op, cls) =>
    `<path class="shot ${cls || ''}" style="stroke-width:${f(w)};opacity:${f(op)}" d="M${f(cx + x * M)} ${f(cy + y * M)}L${f(cx + ex * M)} ${f(cy + ey * M)}"/>`;
  function burst(x, y, n, r) {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const a = (i * Math.PI) / n,
        q = i % 2 ? r * 0.5 : r;
      d += (i ? 'L' : 'M') + f(x + Math.cos(a) * q) + ' ' + f(y + Math.sin(a) * q);
    }
    return d + 'Z';
  }
  const star = (x, y, r) => `<path class="flash" d="${burst(x, y, 7, r)}"/>`;
  function bolt(x, y, X, Y) {
    const n = 5,
      dx = X - x,
      dy = Y - y,
      l = Math.hypot(dx, dy) || 1;
    let d = `M${f(x)} ${f(y)}`;
    for (let i = 1; i < n; i++) {
      const s = (i % 2 ? 1 : -1) * 5;
      d += `L${f(x + (dx * i) / n - (dy / l) * s)} ${f(y + (dy * i) / n + (dx / l) * s)}`;
    }
    return `<path class="bolt" d="${d}L${f(X)} ${f(Y)}"/>`;
  }
  // ten seconds of holding the trigger: a stroke for every shot, as high as its damage, and a block for every reload
  function clock(g, T = 10) {
    const out = [];
    let t = 0,
      left = g.mag,
      run = 0,
      heat = 0,
      fresh = true,
      shots = 0;
    for (let i = 0; i < 300 && t < T; i++) {
      let m = 1;
      if (g.first && fresh && run < g.firstN) m += g.first;
      if (g.last && left <= g.eat * g.lastN) m += g.last;
      if (g.nthHit && (run + 1) % g.nthHit[0] === 0) m += g.nthHit[1];
      const grown = g.pelletGrow ? Math.max(0, Math.min(g.pelletMax - g.pellets, g.pelletGrow * run)) : 0;
      out.push([t, g.dmg * (g.pellets + grown) * g.lines.length * m]);
      run++;
      shots++;
      if (run >= g.firstN) fresh = false;
      left -= g.eat;
      if (g.heat) {
        heat += g.heat;
        if (heat >= 0.999) {
          out.push([t + g.beat * 0.5, 0, g.cool, 1]);
          t += g.beat * 0.5 + g.cool;
          heat = 0;
          run = 0;
          continue;
        }
        t += g.beat;
        continue;
      }
      if (left < g.eat) {
        const len = g.swap || g.load0 + g.load1 * Math.ceil(g.mag / g.loadBy);
        out.push([t + g.beat * 0.5, 0, len, 0]);
        t += g.beat * 0.5 + len;
        left = g.mag;
        run = 0;
        fresh = true;
        continue;
      }
      if (g.burst > 1) {
        t += shots % g.burst ? g.burstBeat : g.burstRest;
        continue;
      }
      t += g.beat;
    }
    return out;
  }
  function time(g, base, label, T = 10) {
    const W = 288,
      rows = [
        [base, 'plain'],
        [g, 'with it'],
      ],
      max = Math.max(
        ...rows.flatMap(([q]) =>
          clock(q, T)
            .filter((e) => e[1])
            .map((e) => e[1]),
        ),
      );
    let s = '';
    rows.forEach(([q, n], i) => {
      const y = 44 + i * 46;
      s += `<text class="lab" x="2" y="${y - 31}">${n}</text><path class="axis" d="M0 ${y}H${W}"/>`;
      for (const e of clock(q, T)) {
        const x = (e[0] / T) * W;
        if (e[1]) s += `<path class="tick${i ? '' : ' old'}" d="M${f(x + 2)} ${y}v${f(-5 - (19 * e[1]) / max)}"/>`;
        else
          s += `<rect class="load${e[3] ? ' hot' : ''}${i ? '' : ' old'}" x="${f(x + 2)}" y="${y - 9}" width="${f(Math.max(2, Math.min(W - x - 2, (e[2] / T) * W - 3)))}" height="9"/>`;
      }
    });
    return `<svg class="s t" viewBox="0 0 ${W} 94" role="img" aria-label="${label || T + ' seconds of fire, plain and with the card'}">${s}</svg>`;
  }
  // how much one shot keeps at every distance: plain dashed, with the card in red
  function reach(g, base) {
    const W = 288,
      H = 96,
      X = (d) => 16 + (d * (W - 22)) / 20,
      tot = (q) => q.dmg * q.pellets * q.lines.length * (q.modes && q.modes[0] ? 1 : 1),
      max = Math.max(tot(g), tot(base)),
      Y = (v) => H - 20 - (v / max) * (H - 34);
    const line = (q) => {
      let d = '';
      for (let m = 0; m <= 20; m += 0.5) d += (m ? 'L' : 'M') + f(X(m)) + ' ' + f(Y(tot(q) * (m > q.reach ? 0 : R.fall(q, m))));
      return d;
    };
    return `<svg class="s t" viewBox="0 0 ${W} ${H}" role="img" aria-label="Damage of one shot from 0 to 20 metres, plain and with the card"><path class="axis" d="M${X(0)} ${H - 20}H${X(20)}"/>${[0, 5, 10, 15, 20].map((m) => `<text class="lab" x="${f(X(m))}" y="${H - 5}" text-anchor="${m === 20 ? 'end' : 'middle'}">${m}${m === 20 ? ' m' : ''}</text>`).join('')}<path class="curve old" d="${line(base)}"/><path class="curve" d="${line(g)}"/></svg>`;
  }
  root.DRAW = { shot, time, reach, STAGE };
})(typeof self !== 'undefined' ? self : globalThis);
