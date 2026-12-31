// The screens Self-test and Unreal.
(function (root) {
  const U = root.UI,
    { $, esc, seg, n1, n2, pct, more, toast } = U,
    P = root.PARTS,
    K = root.CHECK,
    X = root.EXPORT,
    T = root.TESTED,
    L = K.LIMIT,
    S = root.APP.S;
  const at = { family: 'shotgun', side: 'none' };
  const A = root.ART,
    I = A.icon;
  const gunOf = (code) => P.decode(code),
    nameOf = (id) => esc(P.get(id).name),
    keyOf = (ids) => `${at.family}-${at.side}:${ids.join('+')}`;
  // a gun as a small picture that you can tap to see it fire
  const tile = (code, note = '', cls = '') => {
    const g = gunOf(code);
    return `<button type="button" class="gt ${cls}" data-go="${esc(code)}" title="${esc(
      P.partsOf(g)
        .map((p) => p.name)
        .join(', '),
    )}">${A.gun(g)}<b>${esc(P.name(g))}</b><small>${note}</small></button>`;
  };
  const part = (id, note = '') => `<span class="pt">${A.pic(id)}<b>${nameOf(id)}</b>${note ? `<small>${note}</small>` : ''}</span>`;
  // bars with a word in front and a number behind. max = the full width
  const bars = (list, max, say) =>
    `<div class="bars">${list.map(([n, v, c]) => `<div><span>${n}</span><i class="${c || ''}" style="--w:${Math.max(1, Math.min(100, (v / max) * 100))}%"></i><b>${say(v)}</b></div>`).join('')}</div>`;
  // the short code of a pair on its own, with what it needs
  // a legal gun with both parts on it, to look at
  const withBoth = (a, b) => {
    const i = K.every(at.family).findIndex((ids) => ids.includes(a) && ids.includes(b));
    return i < 0 ? '' : P.code({ ...at, ids: K.every(at.family)[i] });
  };
  let job = null;
  const never = (z) => Object.entries(z.picks).filter(([, p]) => p[0] < L.never);
  // the second opinion on a card: the best score it reached on the range next to its rivals
  function opinion(id) {
    const p = P.get(id),
      get = (i) => {
        const q = P.get(i),
          r = T.play[`${at.family}-none:${[...q.needs, i].join('+')}`];
        return r && r[0];
      };
    if (p.tags.includes('vehicles')) return 'Meant for vehicles and buildings, and neither test has those';
    const mine = get(id);
    if (!mine) return '';
    const rivals = P.list(p.family, p.kind)
        .filter((q) => q !== p && (p.kind !== 'sub' || q.needs[0] === p.needs[0]))
        .map((q) => get(q.id))
        .filter(Boolean),
      best = Math.max(...rivals);
    const w = rivals.filter((r) => r < mine).length;
    return mine >= best
      ? `The range disagrees: best of its group there, ${n2(mine)} times the plain gun`
      : w
        ? `On the range it beats ${w} of its ${rivals.length} rivals`
        : 'The range agrees: last there too';
  }
  const SHORT_RULE = {
    home: 'Works too far into the range of another kind of gun',
    lost: 'Gives up too much of its own range',
    far: 'Beats a bolt rifle of its own level from 18 m on',
    pull: 'Kills a healthy soldier in one pull',
    lines: 'Draws too many lines in one pull',
    range: 'More range on an SMG',
  };
  let open = 'above';
  function test() {
    const z = T.sets[at.family + '-' + at.side],
      nv = never(z),
      broke = new Set(Object.values(z.bad).flatMap((a) => a.map((x) => x[0])));
    const TABS = [
      ['above', 'Too strong', z.above.length],
      ['below', 'Too weak', z.below.length],
      ['bad', 'Break a rule', broke.size],
      ['strong', 'Pairs too good', z.strong.length],
      ['better', 'Always better', z.better.length],
      ['never', 'Nobody takes', nv.length],
      ['recipes', 'Recipes', P.list(at.family, 'recipe').length],
      ['cost', 'Cost', z.cost.over],
    ];
    $('s-test').innerHTML = `${findings()}
      <div class="bar"><div class="seg" id="x-family"></div><div class="seg" id="x-side"></div></div>
      <div class="plotbox"><h2>${z.n.toLocaleString('en')} guns, one dot each</h2><p class="legend"><span><i class="fair"></i>fair</span><span>further right is stronger</span></p><div id="x-plot"><canvas aria-label="Strength of every gun by level"></canvas><div class="tip" hidden></div></div></div>
      <div class="ptabs" role="group" aria-label="What to look at">${TABS.map(([k, n, c]) => `<button type="button" data-tab="${k}" aria-pressed="${open === k}"><b>${c.toLocaleString('en')}</b>${n}</button>`).join('')}</div>
      <div id="x-list"></div>
      <details class="how"><summary>How this was counted</summary>
        <p>Every legal gun is built and counted against the plain gun of its tier, in six kinds of fights. ${Object.keys(T.play).length.toLocaleString('en')} guns also fired on the range, as a second opinion. Nothing was tuned afterwards.</p>
        <p>Too strong or too weak means ${pct(L.away)} away from the middle gun of the same level. Those limits are mine.</p>
        <p>These rules hold for every gun: ${Object.keys(K.RULE)
          .filter((k) => !Object.values(T.sets).some((q) => q.kinds.some((s) => s.split(' ').includes(k))))
          .map((k) => esc(K.RULE[k]))
          .join('. ')}.</p>
        <div class="acts"><button type="button" id="x-run">Test ${z.n.toLocaleString('en')} guns again</button></div><div class="meter" id="x-bar" hidden><i></i></div><p class="say" id="x-say" role="status"></p></details>`;
    const go = () => {
      const y = scrollY;
      test();
      scrollTo(0, y);
    };
    seg('x-family', U.FAMS, at.family, (v) => ((at.family = v), go()), 'Family');
    seg('x-side', U.SIDES, at.side, (v) => ((at.side = v), go()), 'Side');
    $('s-test').querySelector('.ptabs').onclick = (e) => {
      const b = e.target.closest('[data-tab]');
      if (!b) return;
      open = b.dataset.tab;
      for (const q of b.parentNode.children) q.setAttribute('aria-pressed', q === b);
      list(z);
      plot(z);
    };
    list(z);
    plot(z);
    $('x-run').onclick = run;
  }
  // what is wrong, as pictures
  function list(z) {
    const box = $('x-list'),
      some = (a, n = 12) => a.slice(0, n),
      rest = (a, n = 12) => (a.length > n ? `<p class="say">And ${(a.length - n).toLocaleString('en')} more: point at the marked dots.</p>` : ''),
      none = '<p class="none">None here.</p>';
    const V = {
      above: () =>
        `<div class="grid">${some(z.above)
          .map((r) => tile(r[0], n2(r[1]) + '×'))
          .join('')}</div>${rest(z.above)}`,
      below: () =>
        `<div class="grid">${some(z.below)
          .map((r) => tile(r[0], n2(r[1]) + '×'))
          .join('')}</div>${rest(z.below)}`,
      bad: () =>
        Object.entries(z.bad)
          .map(
            ([k, a]) =>
              `<div class="rule"><h3><b>${a.length.toLocaleString('en')}</b>${esc(SHORT_RULE[k] || K.RULE[k])}</h3><div class="grid">${some(a, 6)
                .map((r) => tile(r[0], esc(U.brokeText(k, r[1]()))))
                .join('')}</div></div>`,
          )
          .join(''),
      strong: () =>
        `<div class="grid wide">${z.strong
          .map((p) => {
            const c = withBoth(p.a, p.b);
            return `<button type="button" class="pair"${c ? ` data-go="${esc(c)}"` : ''}>${part(p.a)}<em>+</em>${part(p.b)}<strong>${more(p.more)}</strong></button>`;
          })
          .join('')}</div>`,
      better: () =>
        `<div class="grid wide">${z.better.map((b) => `<div class="pair">${part(b.a)}<em>&gt;</em>${part(b.b)}<strong>${more(b.by)}</strong>${b.every > 0.95 ? '<small>in every kind of fight</small>' : ''}</div>`).join('')}</div>`,
      never: () =>
        `<div class="grid wide">${nv0(z)
          .map(
            ([id, p]) =>
              `<div class="pair one">${part(id)}<strong>${pct(p[0])}</strong><small>take it when offered. ${esc(opinion(id))}</small></div>`,
          )
          .join('')}</div>`,
      recipes: () => {
        const l = P.list(at.family, 'recipe'),
          top = Math.max(0.3, ...l.flatMap((p) => T.recipes[p.id]));
        const bar = (n, v, c) => `<div><span>${n}</span><i class="${c}" style="--w:${Math.max(1, (v / top) * 100)}%"></i><b>${more(v)}</b></div>`;
        return `<div class="grid wide">${l.map((p) => `<div class="pair one">${part(p.id)}<div class="bars">${bar('Counted', T.recipes[p.id][0], '')}${bar('On the range', T.recipes[p.id][1], 'two')}</div></div>`).join('')}</div>`;
      },
      cost: () => {
        const c = z.cost,
          rows = [[{ ...at, ids: [] }, c.plain], ...c.top.slice(0, 5).map((x) => [gunOf(x[0]), x[1]])];
        return `<div class="costs"><div class="bars limit" style="--l:${(L.budget / 2.6) * 100}%">${rows
          .map(
            ([g, q]) =>
              `<div><span>${esc(P.name(g))}</span><i class="${q.frame > L.budget ? 'bad' : ''}" style="--w:${(q.frame / 2.6) * 100}%"></i><b>${q.frame.toFixed(2)} ms</b></div>`,
          )
          .join(
            '',
          )}</div><p class="say">All 48 players firing this gun at once. The line is ${L.budget} ms, the proposed limit. An estimate from your two measurements.</p></div>`;
      },
    };
    const n = { above: z.above, below: z.below, bad: Object.keys(z.bad), strong: z.strong, better: z.better, never: nv0(z) }[open];
    box.innerHTML = n && !n.length ? none : V[open]();
  }
  const nv0 = (z) => never(z);
  // every gun is a dot: how strong it is, in a row for its level. The dots of the open list light up
  let dots = [];
  function plot(z) {
    const box = $('x-plot'),
      c = box.querySelector('canvas'),
      x = c.getContext('2d'),
      W = box.clientWidth || 800,
      k = Math.min(2, devicePixelRatio || 1),
      all = K.every(at.family),
      css = getComputedStyle(c),
      col = (n) => ((c.style.color = `var(${n})`), css.color);
    const lo = 0.6,
      hi = 1.9,
      L0 = 64,
      R0 = 14,
      size = W < 600 ? 4 : 6,
      n = Math.floor((W - L0 - R0) / size),
      X = (v) => L0 + ((v - lo) / (hi - lo)) * (W - L0 - R0);
    const mark = new Set(
      open === 'bad' ? Object.values(z.bad).flatMap((a) => a.map((r) => r[0])) : open === 'above' || open === 'below' ? z[open].map((r) => r[0]) : [],
    );
    const has = open === 'strong' ? z.strong.map((p) => [p.a, p.b]) : open === 'never' ? nv0(z).map(([i]) => [i]) : [];
    // stacks
    const lv = { 2: [], 3: [], 4: [], 5: [] };
    all.forEach((ids, i) => {
      const l = P.level(ids);
      if (l < 2) return;
      const b = Math.max(0, Math.min(n - 1, Math.floor(((z.all[i] / 1000 - lo) / (hi - lo)) * n)));
      (lv[l][b] = lv[l][b] || []).push(ids);
    });
    const most = (l) => Math.max(1, ...lv[l].filter(Boolean).map((q) => q.length)),
      cap = { 2: 26, 3: 34, 4: 90, 5: W < 600 ? 150 : 190 };
    let y = 6;
    const rows = [2, 3, 4, 5].map((l) => {
      const st = Math.min(size, (cap[l] - 6) / most(l)),
        h = Math.max(22, st * most(l) + 8);
      y += h;
      return { l, st, base: y - 3, h };
    });
    const H = y + 28;
    c.width = W * k;
    c.height = H * k;
    c.style.height = H + 'px';
    x.setTransform(k, 0, 0, k, 0, 0);
    dots = [];
    const pale = col('--dot'),
      hot = col(open === 'below' ? '--s2' : '--s1'),
      txt = col('--soft'),
      rule = col('--rule');
    x.font = '600 14px Barlow, sans-serif';
    x.textBaseline = 'alphabetic';
    for (const r of rows) {
      // the grey zone is fair
      const mid = z.levels[r.l].mid;
      x.fillStyle = col('--zone');
      x.fillRect(X(mid * (1 - L.away)), r.base - r.h + 5, X(mid * (1 + L.away)) - X(mid * (1 - L.away)), r.h - 4);
      x.fillStyle = txt;
      x.fillText('Level ' + r.l, 0, r.base - 2);
      x.strokeStyle = rule;
      x.beginPath();
      x.moveTo(L0, r.base + 1.5);
      x.lineTo(W - R0, r.base + 1.5);
      x.stroke();
      const d = Math.min(size - 1, Math.max(1.6, r.st - 0.4)) / 2;
      lv[r.l].forEach((q, b) => {
        const lit = (ids) => mark.has(P.code({ ...at, ids })) || has.some((h) => h.every((i) => ids.includes(i)));
        const tag = q.map((ids) => [ids, lit(ids)]).sort((a, b) => b[1] - a[1]);
        tag.forEach(([ids, on], i) => {
          const px = L0 + (b + 0.5) * ((W - L0 - R0) / n),
            py = r.base - (i + 0.5) * r.st;
          x.fillStyle = on ? hot : pale;
          x.beginPath();
          x.arc(px, py, on ? Math.max(d, 1.8) : d, 0, 7);
          x.fill();
          dots.push([px, py, ids, on]);
        });
      });
    }
    x.strokeStyle = col('--ink');
    x.lineWidth = 2;
    x.setLineDash([5, 4]);
    x.beginPath();
    x.moveTo(X(1), 2);
    x.lineTo(X(1), H - 22);
    x.stroke();
    x.setLineDash([]);
    x.fillStyle = txt;
    x.textAlign = 'center';
    for (const v of W < 600 ? [0.7, 1.3, 1.6] : [0.7, 0.8, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8]) x.fillText(v.toFixed(1) + '×', X(v), H - 5);
    x.fillStyle = col('--ink');
    x.fillText('plain gun', X(1), H - 5);
    x.textAlign = 'left';
    const tip = box.querySelector('.tip');
    let near = null;
    const find = (e) => {
      const q = c.getBoundingClientRect(),
        mx = e.clientX - q.left,
        my = e.clientY - q.top;
      let best = 196;
      near = null;
      for (const p of dots) {
        const m = (p[0] - mx) ** 2 + (p[1] - my) ** 2 - (p[3] ? 14 : 0);
        if (m < best) {
          best = m;
          near = p;
        }
      }
      tip.hidden = !near;
      c.style.cursor = near ? 'pointer' : '';
      if (!near) return;
      const g = { ...at, ids: near[2] };
      tip.innerHTML = `${A.gun(g)}<b>${esc(P.name(g))}</b><span>${esc(
        P.partsOf(g)
          .map((p) => p.name)
          .join(', '),
      )}</span><span>${n2(U.strength(g))}× the plain gun</span>`;
      tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, near[0] - tip.offsetWidth / 2)) + 'px';
      tip.style.top = (near[1] > tip.offsetHeight + 10 ? near[1] - tip.offsetHeight - 10 : near[1] + 12) + 'px';
    };
    c.onpointermove = find;
    c.onpointerleave = () => (tip.hidden = true);
    c.onclick = (e) => {
      find(e);
      if (!near) return;
      root.APP.use({ ...at, ids: near[2] });
      location.hash = '#range';
      scrollTo(0, 0);
    };
  }
  addEventListener('resize', () => {
    clearTimeout(plot.t);
    plot.t = setTimeout(() => S.tab === 'test' && $('x-plot') && plot(T.sets[at.family + '-' + at.side]), 150);
  });
  // the few things that matter, as pictures with the numbers of the test. Everything here is read from the results, so a new run can never leave an old claim behind
  function findings() {
    const H = K.homes('none'),
      fams = Object.keys(P.FAMILY),
      gun = (family, ids = []) => ({ family, side: 'none', ids }),
      mini = (family, ids) => A.gun(gun(family, ids)),
      set = (f) => T.sets[f + '-none'],
      bad = (f, k) => set(f).bad[k] || [],
      name = (f) => (f === 'rifle' ? 'Bolt rifle' : P.FAMILY[f]);
    // the plain guns at 18 m, the quickest first
    const at18 = fams.map((f) => [name(f), H.t[f][16], f === 'semi' ? 'bad' : '', f]).sort((x, y) => x[1] - y[1]),
      times = H.t.rifle[16] / at18[0][1];
    const top = fams
      .map((f) => [set(f).above[0], set(f).levels[5].mid])
      .filter((r) => r[0])
      .sort((x, y) => y[0][1] - x[0][1])
      .slice(0, 3);
    // which variant takes the most ground from other kinds of guns
    const ground = fams
      .flatMap((f) => {
        const n = {},
          all = {};
        for (const [code] of bad(f, 'home')) for (const id of gunOf(code).ids) n[id] = (n[id] || 0) + 1;
        for (const ids of K.every(f)) for (const id of ids) all[id] = (all[id] || 0) + 1;
        return P.list(f, 'variant').map((p) => [p.id, (n[p.id] || 0) / all[p.id]]);
      })
      .sort((x, y) => y[1] - x[1])
      .filter((r) => r[1] > 0.25)
      .slice(0, 4);
    const pairs = fams.flatMap((f) => set(f).strong).sort((x, y) => y.more - x.more);
    const skip = fams.flatMap((f) => never(set(f)).map(([id]) => P.get(id))).filter((p) => p.kind === 'variant');
    const come = (id) => (T.play['shotgun-none:' + id] || [])[3],
      close = P.list('shotgun', 'variant')
        .map((v) => [v.name, come(v.id), 'bad'])
        .filter((v) => v[1] < come('') * 0.8)
        .sort((x, y) => x[1] - y[1]);
    const rec = fams.flatMap((f) => P.list(f, 'recipe')),
      low = rec.filter((p) => T.recipes[p.id][0] < 0.0475),
      most = K.things(P.build(gun('shotgun', ['hot-shells', 'come-home']))),
      word = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'],
      w = (n) => word[n] || n;
    const one = (h, body) => `<li><h3>${h}</h3>${body}</li>`;
    const own = (f) => H.own[f],
      span = (f) => (own(f).length > 1 ? own(f)[0] + ' to ' + own(f)[own(f).length - 1] : (own(f)[0] ?? ''));
    return `<h2 class="first">Look at these first</h2><ul class="finds">
      ${one(
        `The ${esc(P.name(gun(at18[0][3])))} kills ${Math.floor(times)} times as fast as the bolt rifle`,
        bars(at18, at18[at18.length - 1][1], (v) => n1(v) + ' s') + '<small>Seconds to kill at 18 m, plain guns, on average</small>',
      )}
      ${one(
        `The ${esc(P.name(gun('smg')))} only leads from ${span('smg')} m`,
        `<div class="lead3">${['shotgun', 'smg', 'rifle']
          .map((f) => `<div style="flex:${Math.max(2.4, own(f).length)}">${mini(f)}<span>${span(f)} m</span></div>`)
          .join('')}</div><small>Shotgun, SMG and bolt rifle: the quickest by distance</small>`,
      )}
      ${one(
        'The strongest builds run away',
        `<div class="three">${top.map(([r]) => tile(r[0], n2(r[1]) + '×')).join('')}</div><small>1× is the plain gun. A fair level 5 gun is about ${n1(Math.min(...fams.map((f) => set(f).levels[5].mid)))} to ${n1(Math.max(...fams.map((f) => set(f).levels[5].mid)))}×</small>`,
      )}
      ${
        ground.length
          ? one(
              `${esc(P.get(ground[0][0]).name)} works too far out`,
              bars(
                ground.map(([id, v]) => [nameOf(id), v, 'bad']),
                1,
                pct,
              ) + '<small>Share of its guns that take ground from the shotgun, the SMG or the bolt rifle</small>',
            )
          : ''
      }
      ${
        pairs.length
          ? one(
              `${nameOf(pairs[0].a)} with ${nameOf(pairs[0].b)} is too strong`,
              `<div class="pair">${part(pairs[0].a)}<em>+</em>${part(pairs[0].b)}<strong>${more(pairs[0].more)}</strong></div>`,
            )
          : ''
      }
      ${one(
        `${w(skip.length)} variants lose on strength alone`,
        `<div class="row6 five">${skip
          .slice(0, 8)
          .map((p) => part(p.id))
          .join('')}</div><small>They live from their trick, so try them yourself.</small>`,
      )}
      ${
        close.length
          ? one(
              `${w(close.length)} shotgun variant${close.length === 1 ? ' loses' : 's lose'} up close`,
              bars([['Plain', come('')], ...close], Math.max(40, come('')), n1) + '<small>Rushing enemies taken down a minute</small>',
            )
          : ''
      }
      ${
        low.length
          ? one(
              `${low.length} of ${rec.length} recipes add less than 5%`,
              `<div class="row6">${low
                .slice(0, 8)
                .map((p) => A.pic(p.id))
                .join('')}</div>`,
            )
          : ''
      }
      ${one(
        `${P.get('come-home').name} fills the street`,
        `<div class="pair one">${part('come-home')}<strong>${most}</strong><small>pellets of one player can wait in the street. Measure this one in the editor first.</small></div>`,
      )}
    </ul>`;
  }
  function run() {
    const b = $('x-run'),
      set = { ...at },
      z = T.sets[set.family + '-' + set.side];
    if (job) {
      job.terminate();
      job = null;
      b.textContent = `Test ${z.n.toLocaleString('en')} guns again`;
      $('x-bar').hidden = true;
      $('x-say').textContent = 'Stopped.';
      return;
    }
    const t0 = performance.now(),
      done = (t) => {
        if (job) job.terminate();
        job = null;
        if (!$('x-run')) return;
        $('x-bar').hidden = true;
        $('x-run').textContent = 'Test again';
        $('x-say').textContent = t;
      };
    try {
      job = new Worker('worker.js');
    } catch {
      return done('This view cannot run the test in the background.');
    }
    b.textContent = 'Stop';
    $('x-bar').hidden = false;
    $('x-say').textContent = 'Running…';
    job.onerror = () => done('The test could not start in this view.');
    job.onmessage = (e) => {
      if (e.data.at !== undefined) {
        const i = $('x-bar') && $('x-bar').firstChild;
        if (i) i.style.width = e.data.at * 100 + '%';
        return;
      }
      const same = e.data.all.length === z.all.length && e.data.all.every((v, i) => v === z.all[i]),
        sec = Math.round((performance.now() - t0) / 1000),
        s = sec < 2 ? 'a second' : sec + ' seconds';
      done(
        same
          ? `${z.n.toLocaleString('en')} guns in ${s}, and every one gives the same number as on this page.`
          : `Finished in ${s}, but ${e.data.all.filter((v, i) => v !== z.all[i]).length} guns give another number.`,
      );
    };
    job.postMessage([set.family, set.side]);
  }

  // ---- Unreal
  function unreal() {
    const lib = [...root.APP.LIB.all.values()].filter((d) => d.status !== 'rejected'),
      guns = lib.map((d) => ({ ...P.decode(d.code), status: d.status, note: d.note })),
      { changes, barrels } = X.changes(),
      g = S.gun,
      ok = !P.faults(g).length,
      code = ok ? P.code(g).split('-') : [];
    const files = [
      [
        'DT_WeaponParts',
        X.parts(),
        'SWeaponPart',
        'One row for each part: its number, place, needs, what it forbids, how often it turns up, gain and price.',
      ],
      ['DT_WeaponPartChanges', changes, 'SWeaponPartChange', 'One row for each number a part changes, in centimetres, seconds and degrees.'],
      ['DT_WeaponPartBarrels', barrels, 'SWeaponPartBarrel', 'Where every barrel sits and points, for the parts that add barrels.'],
      ['DT_WeaponLevels', X.levels(), 'SWeaponLevel', 'Points for each level, what you pick there and where the cards come from.'],
      ['DT_WeaponBuilds', X.builds(guns), 'SWeaponBuild', 'Your approved and favourite guns: a base row plus part numbers.'],
      [
        'WeaponTier1Rows',
        X.tier1(),
        '',
        'The plain assault rifle for DT_Weapons, as a proposal. Copy the numbers over by hand, because DT_Weapons has its own column names.',
      ],
      ['WeaponTier2Rows', X.tier2(), '', 'The Tier 2 guns that are not in your game yet, as proposals. Copy these over by hand too.'],
      [
        'WeaponBuildChecks',
        X.checks(guns.length ? guns : ok ? [g] : []),
        '',
        'What every number of a finished gun has to be, to check the import. A number that is not listed is 0.',
      ],
      ['WeaponStreamChecks', X.streams(), '', "The first numbers of five seeds, to check that Unreal's own random stream gives the same."],
    ];
    const num = ok ? X.numbers(P.build(g)) : {};
    $('s-unreal').innerHTML = `${
      ok
        ? `<div class="sendbox"><div class="hero" data-side="${g.side}"><div class="hh"><h2>${esc(P.name(g))}</h2><p>${code.length * 2 - 1} ${code.length === 1 ? 'byte' : 'bytes'} to send</p></div><div class="stand">${A.gun(g)}</div></div>
          <ol class="bytes">${code
            .map(
              (c, i) =>
                `<li>${i ? A.pic(P.byNo(+c).id) : A.gun({ ...g, side: 'none', ids: [] })}<b>${esc(c)}</b><small>${i ? esc(P.byNo(+c).name) + ', 2 bytes' : 'base row, 1 byte'}</small></li>`,
            )
            .join('')}</ol></div>
        <details><summary>Every number of this gun</summary><div class="scroll"><table><thead><tr><th>Number</th><th>Value</th><th>What it is</th></tr></thead><tbody>${Object.entries(
          num,
        )
          .filter(([k, v]) => k !== 'Barrels' && v !== 0)
          .map(([k, v]) => `<tr><td><code>${esc(k)}</code></td><td class="num">${esc(v)}</td><td>${esc(meaning(k))}</td></tr>`)
          .join('')}</tbody></table></div><p class="say">Every other number is 0.</p></details>`
        : ''
    }
      <h2>Tables to import</h2>
      <ul class="files">${files
        .map(
          ([n, r, s, t], i) =>
            `<li><b><code>${n}</code></b><small>${r.length} ${r.length === 1 ? 'row' : 'rows'}</small><p>${esc(t)}</p><div class="acts"><button type="button" data-f="${i}" data-k="json"${r.length ? '' : ' disabled'}>JSON</button>${s ? `<button type="button" data-f="${i}" data-k="csv"${r.length ? '' : ' disabled'}>CSV</button>` : ''}</div></li>`,
        )
        .join('')}</ul>
      <details><summary>How Unreal puts a gun together</summary><ol class="how">
        <li>Read the base row from DT_Weapons once. Its struct stays as it is.</li>
        <li>If a part has <code>StandsInForAmp</code> (the Joker), the amp its recipe misses counts as a part of the gun too.</li>
        <li>Take the rows of its parts. If a part has rows for the sub-variant on the gun (<code>OnVariantNumber</code>), use only those. Else the rows for its variant, else the rows with 0.</li>
        <li>Sort by kind: variant, amp, sub-variant, faction effect, recipe. Inside a kind by name.</li>
        <li>Do all Set first, then Add, Multiply, AtMost and AtLeast, so the order of picking never matters. On a Tier 2 gun a Set is multiplied by that gun's <code>SetScale</code>.</li>
        <li>Round the pellets and the magazine. What rounding takes from the pellets goes back into the damage.</li>
      </ol><p>All ${T.guns.toLocaleString('en')} guns came out the same when built from the tables alone. Not tested in Unreal yet: compare <code>WeaponStreamChecks</code> first.</p></details>`;
    $('s-unreal').querySelector('.files').onclick = (e) => {
      const b = e.target.closest('[data-f]');
      if (!b) return;
      const [n, r] = files[b.dataset.f];
      root.APP.file(`${n}.${b.dataset.k}`, b.dataset.k === 'csv' ? X.csv(r) : JSON.stringify(r, null, 1));
    };
  }
  const MEAN = {};
  for (const k in X.NUM) {
    const [n, , t] = X.NUM[k];
    if (Array.isArray(n)) n.forEach((q, i) => (MEAN[q] = t[i]));
    else MEAN[n] = t;
  }
  const meaning = (k) => MEAN[k] || '';
  root.REPORT = { test, unreal };
})(self);
