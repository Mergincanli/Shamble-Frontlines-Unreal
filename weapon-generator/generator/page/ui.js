// Small helpers for every screen: safe text, button groups, the gun card, the line charts.
(function (root) {
  const P = root.PARTS,
    R = root.RULES,
    K = root.CHECK,
    T = root.TESTED;
  const $ = (id) => document.getElementById(id),
    esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';'),
    n1 = (x) => (Math.abs(x) >= 100 ? Math.round(x) : Math.round(x * 10) / 10),
    n2 = (x) => (Math.round(x * 100) / 100).toFixed(2),
    pct = (x) => Math.round(x * 100) + '%',
    more = (x) => (Math.round(x * 100) ? (x > 0 ? '+' : '−') : '') + Math.abs(Math.round(x * 100)) + '%';
  let toastT;
  function toast(t) {
    const e = $('toast');
    e.textContent = t;
    e.className = 'on';
    clearTimeout(toastT);
    toastT = setTimeout(() => (e.className = ''), 3600);
  }
  // a row of buttons of which one is on
  function seg(el, items, value, pick, label) {
    if (typeof el === 'string') el = $(el);
    el.setAttribute('role', 'group');
    if (label) el.setAttribute('aria-label', label);
    el.innerHTML = items
      .map(
        ([v, t, c]) =>
          `<button type="button" data-v="${esc(v)}" aria-pressed="${String(v) === String(value)}"${c ? ` style="--c:${c}"` : ''}>${esc(t)}</button>`,
      )
      .join('');
    el.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      for (const q of el.children) q.setAttribute('aria-pressed', q === b);
      pick(b.dataset.v);
    };
  }
  const FAMS = Object.entries(P.FAMILY),
    SIDES = Object.entries(P.SIDES).map(([k, s]) => [k, s.short, s.color]);
  const set = (g) => T.sets[g.family + '-' + g.side];

  // how strong the counting says a gun is, from the finished self-test
  const index = {};
  function strength(g) {
    const f = g.family;
    index[f] = index[f] || new Map(K.every(f).map((ids, i) => [ids.slice().sort().join('+'), i]));
    const i = index[f].get(g.ids.slice().sort().join('+'));
    return i === undefined ? null : set(g).all[i] / 1000;
  }
  // of 100 guns with the same family, side and level: how many are weaker
  function place(g) {
    const s = strength(g),
      lv = P.level(g.ids);
    if (s === null || lv < 2) return null;
    let n = 0,
      w = 0;
    K.every(g.family).forEach((ids, i) => {
      if (P.level(ids) !== lv) return;
      n++;
      if (set(g).all[i] / 1000 < s) w++;
    });
    return { s, of: Math.round((w / n) * 100), mid: set(g).levels[lv].mid };
  }
  const flagged = new Map();
  function flags(g) {
    const c = P.code(g);
    if (!flagged.has(c)) {
      const Z = set(g),
        out = [];
      for (const k in Z.bad) {
        const b = Z.bad[k].find((x) => x[0] === c);
        if (b) out.push('Breaks a rule: ' + brokeText(k, b[1]));
      }
      if (Z.above.some((x) => x[0] === c)) out.push('Far above its level');
      if (Z.below.some((x) => x[0] === c)) out.push('Far below its level');
      flagged.set(c, out);
    }
    return flagged.get(c);
  }
  function brokeText(k, v) {
    if (k === 'home')
      return Object.entries(v)
        .map(([f, m]) => `takes ${m} m from the ${P.FAMILY[f]}`)
        .join(', ');
    if (k === 'lost') return `gives up ${v} m of its own best distance to another kind of gun`;
    if (k === 'far') return `quicker than the plain rifle at ${v} m`;
    if (k === 'pull') return `one pull does ${v}`;
    if (k === 'lines') return `${v} lines in one pull`;
    if (k === 'range') return 'more range on an SMG';
    return K.RULE[k];
  }
  const partRow = (p, g, extra = '') => {
    const r = p.kind === 'faction' ? { gain: p.gain, price: p.price } : P.reads(p.id, g);
    let gain = r.gain,
      price = r.price;
    if (p.kind === 'faction') {
      const v = P.pick(g, 'variant')[0],
        o = v && p.on && p.on[v.id];
      if (o) {
        gain = o.gain || gain;
        price = o.price || price;
      }
    }
    return `<li class="part k-${p.kind}"><div class="ph"><b>${esc(p.name)}</b><span>${esc(P.KIND[p.kind])}${p.place ? ', ' + esc(root.CARDS.PLACES[p.place].toLowerCase()) : ''}</span>${extra}</div>
      <p class="plus">${esc(gain)}</p><p class="minus">${esc(price)}</p></li>`;
  };
  // the gun card: name, level, parts with gain and price, what the self-test says, and approve, favourite, reject
  function gunCard(g, o = {}) {
    const lv = P.level(g.ids),
      pl = place(g),
      legal = !P.faults(g).length,
      color = P.SIDES[g.side].color || 'var(--sun)';
    const lib = o.saved && o.saved(g);
    return `<article class="gun panel" style="--c:${color}">
      <h2>${esc(P.name(g))}</h2>
      <p class="sub">${esc(P.FAMILY[g.family])}, ${esc(P.SIDES[g.side].name.replace('every side', 'the same for every side'))}, level ${lv}</p>
      ${
        pl
          ? `<div class="meter" role="img" aria-label="Stronger than ${pl.of} of 100 guns of level ${lv}"><i style="width:${pl.of}%"></i></div>
        <p class="sub">Stronger than ${pl.of} of 100 guns of level ${lv}. That is ${n2(pl.s)} times the plain gun, the middle is ${n2(pl.mid)}.</p>`
          : ''
      }
      ${
        legal
          ? flags(g)
              .map((f) => `<p class="flag">${esc(f)}</p>`)
              .join('')
          : `<p class="flag">${esc(P.faults(g)[0])}</p>`
      }
      <ul class="parts">${P.partsOf(g)
        .map((p) => partRow(p, g, o.lock ? o.lock(p) : ''))
        .join('')}</ul>
      ${
        legal && o.marks !== false
          ? `<div class="marks" data-code="${esc(P.code(g))}">${[
              ['approved', 'Approve'],
              ['favourite', 'Favourite'],
              ['rejected', 'Reject'],
            ]
              .map(([k, t]) => `<button type="button" class="m-${k}" data-mark="${k}" aria-pressed="${!!lib && lib.status === k}">${t}</button>`)
              .join('')}</div>`
          : ''
      }
      ${legal ? `<p class="code">Code <code>${esc(P.code(g))}</code></p>` : ''}
    </article>`;
  }

  // ---- numbers by distance. A gun that changes when you stand or move gives two lists.
  const memo = new Map();
  function byDistance(g) {
    const key = g.family + g.side + g.ids.join();
    if (memo.has(key)) return memo.get(key);
    const b = P.build(g),
      end = g.family === 'rifle' ? 40 : 30,
      out = { d: [], ttk: [], dmg: [], end };
    for (let d = 2; d <= end; d++) {
      const forms = [b, ...(b.modes || []).map((m) => m.a)];
      let t = Infinity,
        m = 0;
      for (const q of forms) {
        if (d <= q.reach) t = Math.min(t, R.kill(q, d));
        const rand = R.rng(9);
        let s = 0;
        for (let i = 0; i < 24; i++) {
          const f = [{ x: d, y: 0, hp: 1e5 }];
          R.pull(q, 0, f, { fresh: false, left: 99, run: 1, still: q !== b }, rand);
          s += 1e5 - f[0].hp;
        }
        m = Math.max(m, s / 24);
      }
      out.d.push(d);
      out.ttk.push(t);
      out.dmg.push(m);
    }
    memo.set(key, out);
    if (memo.size > 60) memo.delete(memo.keys().next().value);
    return out;
  }
  // two lines over distance, with a pointer that reads both. lines: [{name, y, c}]
  function lineChart(el, d, lines, o) {
    const W = Math.max(280, el.clientWidth || 480),
      H = 250,
      L = 40,
      B = 30,
      Tp = 14,
      Rt = 14,
      top = o.top,
      x = (v) => L + ((v - d[0]) / (d[d.length - 1] - d[0])) * (W - L - Rt),
      y = (v) => Tp + (1 - Math.min(v, top) / top) * (H - Tp - B);
    const path = (a) => {
      let p = '',
        on = false;
      a.forEach((v, i) => {
        if (!isFinite(v) || v > top) {
          on = false;
          return;
        }
        p += (on ? 'L' : 'M') + x(d[i]).toFixed(1) + ' ' + y(v).toFixed(1);
        on = true;
      });
      return p;
    };
    const ticks = [];
    for (let v = 0; v <= top + 1e-9; v += o.step) ticks.push(v);
    const dt = [];
    for (let v = 5; v <= d[d.length - 1]; v += 5) dt.push(v);
    el.innerHTML = `<div class="legend">${lines.map((l) => `<span><i style="background:${l.c}"></i>${esc(l.name)}</span>`).join('')}</div>
      <div class="plot"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(o.label)}">
      ${ticks.map((v) => `<line class="grid" x1="${L}" x2="${W - Rt}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 7}" y="${y(v) + 4}" text-anchor="end">${esc(o.tick ? o.tick(v) : v)}</text>`).join('')}
      ${dt.map((v) => `<text x="${x(v)}" y="${H - 9}" text-anchor="middle">${v}${v === 5 ? ' m' : ''}</text>`).join('')}
      ${o.line ? `<line class="mark" x1="${L}" x2="${W - Rt}" y1="${y(o.line[0])}" y2="${y(o.line[0])}"/><text class="mk" x="${W - Rt}" y="${y(o.line[0]) - 5}" text-anchor="end">${esc(o.line[1])}</text>` : ''}
      ${lines
        .slice()
        .reverse()
        .map((l) => `<path d="${path(l.y)}" fill="none" stroke="${l.c}" stroke-width="${l.w || 2.5}" stroke-linejoin="round"/>`)
        .join('')}
      <line class="hair" y1="${Tp}" y2="${H - B}" x1="-9" x2="-9"/></svg><div class="tip" hidden></div></div>`;
    const svg = el.querySelector('svg'),
      tip = el.querySelector('.tip'),
      hair = el.querySelector('.hair');
    const move = (e) => {
      const r = svg.getBoundingClientRect(),
        q = ((e.clientX - r.left) / r.width) * W,
        i = Math.max(0, Math.min(d.length - 1, Math.round(((q - L) / (W - L - Rt)) * (d.length - 1))));
      hair.setAttribute('x1', x(d[i]));
      hair.setAttribute('x2', x(d[i]));
      tip.hidden = false;
      tip.innerHTML = `<b>${d[i]} m</b>${lines.map((l) => `<span><i style="background:${l.c}"></i>${esc(l.name)}: <b>${esc(o.say(l.y[i]))}</b></span>`).join('')}`;
      const px = (x(d[i]) / W) * r.width;
      tip.style.left =
        Math.max(0, Math.min(r.width - tip.offsetWidth, px + 12 + tip.offsetWidth > r.width ? px - 12 - tip.offsetWidth : px + 12)) + 'px';
    };
    svg.onpointermove = svg.onpointerdown = move;
    svg.onpointerleave = () => {
      tip.hidden = true;
      hair.setAttribute('x1', -9);
      hair.setAttribute('x2', -9);
    };
  }
  root.UI = { $, esc, n1, n2, pct, more, toast, seg, FAMS, SIDES, set, strength, place, flags, brokeText, partRow, gunCard, byDistance, lineChart };
})(self);
