// Small helpers for every screen: safe text, button groups, the gun card, the line charts.
(function (root) {
  const P = root.PARTS,
    R = root.RULES,
    K = root.CHECK,
    T = root.TESTED,
    A = root.ART,
    H = root.SHORT;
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
        ([v, t, c, icon]) =>
          `<button type="button" data-v="${esc(v)}" aria-pressed="${String(v) === String(value)}"${c ? ` style="--c:${c}"` : ''}>${icon ? A.icon(icon) : ''}${esc(t)}</button>`,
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
    SIDES = Object.entries(P.SIDES).map(([k, s]) => [k, s.short, s.color, k]);
  const set = (g) => T.sets[g.family + '-' + g.side];

  // how strong the counting says a gun is, from the finished self-test
  const index = {},
    same = {};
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
    const key = g.family + g.side + lv;
    same[key] = same[key] || K.every(g.family).flatMap((ids, i) => (P.level(ids) === lv ? [set(g).all[i] / 1000] : []));
    const w = same[key].filter((x) => x < s).length;
    return { s, of: Math.round((w / same[key].length) * 100), mid: set(g).levels[lv].mid };
  }
  const flagged = new Map();
  function flags(g) {
    const c = P.code(g);
    if (!flagged.has(c)) {
      const Z = set(g),
        out = [];
      for (const k in Z.bad) {
        const b = Z.bad[k].find((x) => x[0] === c);
        if (b) out.push('Breaks a rule: ' + brokeText(k, b[1]()));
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
        .map(([f, m]) => `takes ${m} m from the ${f === 'smg' ? 'SMG' : P.FAMILY[f].toLowerCase()}`)
        .join(', ');
    if (k === 'lost') return `loses ${v} m of its own best range`;
    if (k === 'far') return `beats the bolt rifle at ${v} m`;
    if (k === 'pull') return `one pull does ${v}`;
    if (k === 'lines') return `${v} lines in one pull`;
    if (k === 'range') return 'more range on an SMG';
    return K.RULE[k];
  }
  // the full sentences of a card, for whoever asks
  function long(id, g) {
    const p = P.get(id),
      v = p.on && [...P.pick(g, 'sub'), ...P.pick(g, 'variant')].find((q) => p.on[q.id]),
      o = v && p.on[v.id];
    return { gain: (o && o.gain) || p.gain, price: (o && o.price) || p.price };
  }
  const chip = (n) =>
    `<span class="chip ${n.good > 0 ? 'good' : n.good < 0 ? 'bad' : ''}">${esc(n.name)}${n.text ? ` <b>${esc(n.text)}</b>` : ''}</span>`;
  // a card: picture, name, one short rule, a few numbers. o.tag, o.attr, o.on, o.n = how many numbers
  function card(id, g, o = {}) {
    const p = P.get(id),
      c = H.card(id, g),
      tag = o.tag || 'button',
      l = long(id, g);
    let nums = c.nums;
    if (o.n && nums.length > o.n) nums = [nums.find((q) => q.good > 0) || nums[0], nums.find((q) => q.good < 0) || nums[1]].slice(0, o.n);
    return `<${tag} class="card k-${p.kind}${o.cls ? ' ' + o.cls : ''}" data-part="${esc(id)}" ${tag === 'button' ? `type="button" aria-pressed="${!!o.on}"` : ''} ${o.attr || ''} aria-label="${esc(p.name)}. ${esc(l.gain)}. ${esc(l.price)}">
      ${A.pic(id)}<span class="ct"><b>${esc(p.name)}</b>${c.rule ? `<i>${esc(c.rule)}</i>` : ''}<span class="chips">${nums.map(chip).join('')}</span></span></${tag}>`;
  }
  const readout = (id, g) => {
    const p = P.get(id),
      l = long(id, g);
    return `<b>${esc(p.name)}</b><span class="plus">${esc(l.gain)}</span><span class="minus">${esc(l.price)}</span>`;
  };
  const marksOf = (g, saved) => {
    if (P.faults(g).length || P.level(g.ids) < 2) return '';
    const lib = saved && saved(g);
    return `<div class="marks" data-code="${esc(P.code(g))}">${[
      ['approved', 'Approve', 'yes'],
      ['favourite', 'Favourite', 'heart'],
      ['rejected', 'Reject', 'no'],
    ]
      .map(
        ([k, t, i]) => `<button type="button" class="m-${k}" data-mark="${k}" aria-pressed="${!!lib && lib.status === k}">${A.icon(i)}${t}</button>`,
      )
      .join('')}</div>`;
  };
  // where this gun stands among all guns of its level: the grey zone is fair
  function balance(g) {
    const pl = place(g);
    if (!pl) return '';
    const away = K.LIMIT.away,
      r = pl.s / pl.mid,
      x = (v) => Math.max(2, Math.min(98, 50 + ((v - 1) / 0.45) * 50)),
      say = r > 1 + away ? 'Too strong' : r < 1 - away ? 'Too weak' : 'Fair';
    return `<div class="balance${say === 'Fair' ? '' : ' off'}" role="img" aria-label="${say} for level ${P.level(g.ids)}: stronger than ${pl.of} of 100 guns"><span>Weak</span><div><u style="left:${x(1 - away)}%;right:${100 - x(1 + away)}%"></u><i style="left:${x(r)}%"></i></div><span>Strong</span><b>${say}</b></div>`;
  }
  // the gun, drawn big on the colour of its side, with its parts written around it
  function hero(g, o = {}) {
    const lv = P.level(g.ids),
      parts = P.partsOf(g),
      legal = !P.faults(g).length,
      S = A.sheet(g),
      V = [4, 6, 482, 158],
      put = parts
        .map((p) => ({ p, at: S.at[p.id] || [200, 60] }))
        .map((q) => ({ ...q, x: ((480 - q.at[0] - (480 - V[0] - V[2])) / V[2]) * 100, y: ((q.at[1] - V[1]) / V[3]) * 100 }));
    // half of the labels above the gun, half below, in the order they stand on it
    const top = [],
      low = [];
    put
      .slice()
      .sort((a, b) => a.y - b.y)
      .forEach((q, i) => (i < Math.ceil(put.length / 2) ? top : low).push(q));
    const line = (row, up) => row.sort((a, b) => a.x - b.x).map((q, i) => ({ ...q, up, lx: ((i + 0.5) / row.length) * 100 }));
    const all = o.plain ? [] : [...line(top, true), ...line(low, false)],
      lbl = (up) =>
        `<div class="call">${all
          .filter((q) => q.up === up)
          .map((q) => `<span data-part="${esc(q.p.id)}">${esc(q.p.name)}</span>`)
          .join('')}</div>`;
    const bad = legal ? flags(g).filter((f) => f.startsWith('Breaks')) : [P.faults(g)[0]];
    return `<article class="hero" data-side="${g.side}" data-gun>
      <div class="hh"><h2>${esc(P.name(g))}</h2><p><span class="pips" role="img" aria-label="Level ${lv}">${[1, 2, 3, 4, 5].map((l) => `<i class="${l <= lv ? 'on' : ''}"></i>`).join('')}</span>${esc(P.FAMILY[g.family])}, level ${lv}</p>${o.side || ''}</div>
      ${all.length ? lbl(true) : ''}
      <div class="stand">${all.length ? `<svg class="leads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${all.map((q) => `<path d="M${q.lx} ${q.up ? 0 : 100}L${q.x} ${q.y}"/>`).join('')}</svg>` : ''}${A.gun(g, { label: `${P.name(g)}: ${parts.map((p) => p.name).join(', ') || 'no parts yet'}` })}${all.map((q) => `<em style="left:${q.x}%;top:${q.y}%"></em>`).join('')}</div>
      ${all.length ? lbl(false) : ''}
      ${o.foot === false ? '' : `<div class="hf">${balance(g)}${bad.map((f) => `<p class="flag">${esc(f)}</p>`).join('')}${marksOf(g, o.saved)}</div>`}
    </article>`;
  }
  // point at a card and that part lights up on the drawing
  function light(box, g, id) {
    const s = box.querySelector('[data-gun] .stand .art');
    if (!s) return;
    const t = document.createElement('div');
    t.innerHTML = A.gun(id && g.ids.includes(id) ? g : id ? withPart(g, id) : g, id ? { hot: id } : {});
    s.innerHTML = t.firstElementChild.innerHTML;
  }
  // the same gun with this card in place of the one it would replace
  function withPart(g, id) {
    const p = P.get(id);
    if (p.kind === 'faction') return { ...g, side: p.side };
    let ids = g.ids.filter((i) => {
      const q = P.get(i);
      return (
        i !== id && q.kind !== 'recipe' && !(q.kind === p.kind && p.kind !== 'amp') && !(p.place && q.place === p.place) && !p.forbids.includes(i)
      );
    });
    if (p.kind === 'variant') ids = ids.filter((i) => P.get(i).kind !== 'sub');
    if (p.kind === 'amp' && ids.filter((i) => P.get(i).kind === 'amp').length > 1)
      ids.splice(
        ids.findIndex((i) => P.get(i).kind === 'amp'),
        1,
      );
    return { ...g, ids: [...new Set([...ids, ...p.needs, id])] };
  }
  // the gun in eight numbers next to the plain gun of its tier. to = a gun to preview
  const MOST = { damage: 260, rate: 12, spread: 10, mag: 40, reload: 5, range: 45, ready: 1.4, walk: 1.25 };
  function statRows(g, to) {
    const a = H.stats({ ...g, side: 'none', ids: [] }),
      b = H.stats(g),
      c = to && H.stats(to);
    return b
      .map((s, i) => {
        const w = (v) => (s.k === 'mag' && !v ? 100 : Math.max(1.5, Math.min(100, (v / MOST[s.k]) * 100))),
          p = a[i].v,
          n = c ? c[i] : s,
          up = Math.abs(n.v - p) < 1e-6 || !s.up ? 0 : s.k === 'mag' && !n.v ? 1 : s.up * Math.sign(n.v - p),
          lo = Math.min(w(n.v), w(p)), // grey up to the smaller of the two, then the difference in colour
          hi = Math.max(w(n.v), w(p));
        return `<div class="stat" title="${esc(s.full)}">${A.icon(s.k)}<span>${esc(s.name)}</span><div class="track"><i style="width:${lo}%"></i>${hi > lo ? `<i class="${up > 0 ? 'good' : up < 0 ? 'bad' : 'other'}" style="left:${lo}%;width:${hi - lo}%"></i>` : ''}<u style="left:${w(p)}%"></u></div><b class="${up > 0 ? 'good' : up < 0 ? 'bad' : ''}">${esc(n.text)}</b></div>`;
      })
      .join('');
  }

  // ---- numbers by distance. A gun that changes when you stand or move gives two lists.
  const memo = new Map();
  function byDistance(g) {
    const key = g.family + g.side + g.ids.join();
    if (memo.has(key)) return memo.get(key);
    const b = P.build(g),
      end = ['rifle', 'semi', 'assault'].includes(g.family) ? 40 : 30,
      out = { d: [], ttk: [], dmg: [], end };
    for (let d = 2; d <= end; d++) {
      const forms = [b, ...(b.modes || []).map((m) => m.a)];
      let t = Infinity,
        m = 0;
      for (const q of forms) {
        if (d <= q.reach) t = Math.min(t, K.trick(q, d, R.kill(q, d)));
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
  root.UI = {
    $,
    esc,
    n1,
    n2,
    pct,
    more,
    toast,
    seg,
    FAMS,
    SIDES,
    set,
    strength,
    place,
    flags,
    brokeText,
    long,
    chip,
    card,
    readout,
    marksOf,
    hero,
    light,
    withPart,
    statRows,
    byDistance,
    lineChart,
  };
})(self);
