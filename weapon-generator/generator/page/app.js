// The screens Roll, Play a match, Firing range, Tree and Library. One gun is shared by all of them.
(function (root) {
  const U = root.UI,
    { $, esc, seg, n1, n2, pct, more, toast } = U,
    P = root.PARTS,
    Q = root.ROLL,
    G = root.STAGE,
    M = root.MATCH,
    T = root.TESTED;
  const S = {
    tab: 'roll',
    gun: { family: 'shotgun', side: 'none', ids: [] },
    roll: { family: 'shotgun', side: 'none', level: 5, seed: 1986, locks: {}, steps: null },
    match: { family: 'shotgun', side: 'none', ids: [], xp: 0, seed: 41, steps: [], kills: 0, done: false },
    tree: { family: 'shotgun', side: 'none', ids: [], at: null },
    filter: 'all',
  };
  const KEY = 'shamble-generator-1';
  function keep() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state()));
    } catch {}
  }
  const state = () => ({ ...S, range: G.set });
  function load(d) {
    if (!d || !d.gun) return;
    const ok = (g) =>
      g && P.FAMILY[g.family] && P.SIDES[g.side] && Array.isArray(g.ids) && g.ids.every((i) => P.get(i) && P.get(i).family === g.family);
    for (const k of ['gun', 'match', 'tree']) if (ok(d[k])) Object.assign(S[k], d[k]);
    if (d.roll && P.FAMILY[d.roll.family] && P.SIDES[d.roll.side]) Object.assign(S.roll, d.roll);
    for (const k in S.roll.locks) if (!P.get(S.roll.locks[k])) delete S.roll.locks[k];
    if (d.filter) S.filter = d.filter;
    for (const k in d.range || {}) if (k in G.set && k !== 'who') G.set[k] = d.range[k];
    if (!root.RANGE.SCENES[G.set.scene]) G.set.scene = 'open';
  }

  // ---- library: one document for each gun. Without the database the list lives in this visit, and the file keeps it.
  const LIB = { db: null, ready: false, all: new Map(), said: '' };
  const idOf = (g) => P.code(g);
  const saved = (g) => (P.faults(g).length ? null : LIB.all.get(idOf(g)));
  const clean = (d) => {
    const g = P.decode(String(d.code || ''));
    if (g.error || !['approved', 'favourite', 'rejected'].includes(d.status)) return null;
    return { code: P.code(g), status: d.status, note: String(d.note || '').slice(0, 2000), at: Number(d.at) || 0 };
  };
  const busy = new Map();
  async function write(code) {
    // one write at a time for each gun, and always the newest state
    if (busy.has(code)) return busy.set(code, 2);
    busy.set(code, 1);
    do {
      busy.set(code, 1);
      const d = LIB.all.get(code);
      if (LIB.db) {
        try {
          const ref = LIB.db.doc('guns/' + code);
          if (d) await ref.set(d);
          else await ref.delete();
          LIB.said = '';
        } catch {
          LIB.said = 'This gun could not be saved. Export the list as a file, so you keep it.';
          toast(LIB.said);
        }
      }
    } while (busy.get(code) === 2);
    busy.delete(code);
    libSay();
  }
  function mark(code, status) {
    const was = LIB.all.get(code);
    if (was && was.status === status) LIB.all.delete(code);
    else LIB.all.set(code, { code, status, note: was ? was.note : '', at: Date.now() });
    write(code);
    toast(
      was && was.status === status
        ? 'Taken out of the library'
        : { approved: 'Approved', favourite: 'Marked as favourite', rejected: 'Rejected' }[status] + ', it is in the library',
    );
    drawAll();
  }
  async function openDb() {
    let db = null;
    try {
      db = root.claude && root.claude.use ? await root.claude.use('db') : null;
    } catch {}
    LIB.db = db;
    LIB.ready = true;
    if (!db) return libSay();
    // guns he marked before the database answered go in after the first real answer
    const early = new Set(LIB.all.keys());
    db.collection('guns').onSnapshot(
      (snap) => {
        if (snap.metadata && snap.metadata.fromCache) return;
        const next = new Map();
        for (const d of snap.docs) {
          const c = clean({ ...d.data(), code: d.id });
          if (c) next.set(c.code, c);
        }
        for (const [k, v] of LIB.all) if (busy.has(k) || early.has(k)) next.set(k, v);
        for (const k of busy.keys()) if (!LIB.all.has(k)) next.delete(k);
        LIB.all = next;
        for (const k of early) write(k);
        early.clear();
        // a note that is being typed keeps its field
        if (!(document.activeElement && document.activeElement.matches('#lib textarea'))) library();
        marks();
        libSay();
      },
      () => {
        LIB.said = 'The saved list could not be read. What you mark now stays only in this visit.';
        libSay();
      },
    );
  }
  function libSay() {
    $('l-say').textContent = LIB.said || (LIB.ready && !LIB.db ? 'This view cannot save between visits. Export the list as a file to keep it.' : '');
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mark]');
    if (b) mark(b.closest('[data-code]').dataset.code, b.dataset.mark);
    const go = e.target.closest('[data-go]');
    if (go) {
      const g = P.decode(go.dataset.go);
      if (!g.error) {
        use(g);
        location.hash = '#range';
        scrollTo(0, 0);
      }
    }
  });
  const marks = () => {
    for (const m of document.querySelectorAll('.marks[data-code]')) {
      const d = LIB.all.get(m.dataset.code);
      for (const b of m.children) b.setAttribute('aria-pressed', !!d && d.status === b.dataset.mark);
    }
  };
  async function file(name, data) {
    let d = null;
    try {
      d = root.claude && root.claude.use ? await Promise.race([root.claude.use('downloads'), new Promise((r) => setTimeout(r, 4000, null))]) : null;
    } catch {}
    if (d) {
      try {
        await d.save({ filename: name, data });
        return toast(name + ' is saved');
      } catch (e) {
        if (e && /declin|abort|cancel/i.test(String(e.code || e.name || e.message))) return toast('Not saved');
      }
    }
    try {
      await navigator.clipboard.writeText(data);
      toast('No file from this view. ' + name + ' is on your clipboard instead.');
    } catch {
      toast('This view cannot give you a file.');
    }
  }

  function use(g) {
    S.gun = { family: g.family, side: g.side, ids: g.ids.slice() };
    S.tree = { family: g.family, side: g.side, ids: g.ids.slice(), at: S.tree.at && P.get(S.tree.at).family === g.family ? S.tree.at : null };
    if (S.roll.steps && P.code({ ...S.roll, ids: S.roll.ids || [] }) !== P.code(S.gun)) S.roll.steps = null;
    keep();
  }

  // ---- Roll
  function doRoll(seed) {
    const r = S.roll;
    if (seed !== undefined) r.seed = seed;
    const g = Q.roll({ seed: r.seed, family: r.family, side: r.side, level: r.level, locks: r.locks });
    r.steps = g.steps;
    r.ids = g.ids;
    use(g);
    roll();
  }
  const fresh = () => 1 + Math.floor(Math.random() * 999999); // only the choice of a new seed is chance, the seed decides the gun
  function roll() {
    const r = S.roll,
      g = S.gun;
    seg('r-family', U.FAMS, r.family, (v) => ((r.family = v), (r.locks = {}), doRoll()), 'Family');
    seg('r-side', U.SIDES, r.side, (v) => ((r.side = v), doRoll()), 'Side');
    seg(
      'r-level',
      [1, 2, 3, 4, 5].map((l) => [l, l]),
      r.level,
      (v) => ((r.level = +v), doRoll()),
      'Level',
    );
    if (document.activeElement !== $('seed')) $('seed').value = r.seed;
    const locks = Object.entries(r.locks).filter(([l]) => +l <= r.level);
    $('roll-say').textContent = locks.length
      ? `Locked: ${locks.map(([, i]) => P.get(i).name).join(', ')}. The rest rolls again.`
      : 'The same seed always gives the same gun. Lock what you like and roll the rest again.';
    const levelOf = (p) => (r.steps ? (r.steps.find((s) => s.pick === p.id) || {}).level : 0);
    $('r-gun').innerHTML = U.gunCard(g, {
      saved,
      lock: (p) => {
        const l = levelOf(p);
        return l
          ? `<button type="button" class="lock" data-lock="${l}" data-id="${esc(p.id)}" aria-pressed="${r.locks[l] === p.id}">${r.locks[l] === p.id ? 'Locked' : 'Lock'}</button>`
          : '';
      },
    });
    $('path').innerHTML = r.steps
      ? r.steps.length
        ? r.steps
            .map(
              (s) =>
                `<div class="step"><h3>Level ${s.level}</h3><div class="hand">${s.cards
                  .map((c) => card(c, before(r.steps, s, g), `data-take="${esc(c)}" data-lv="${s.level}"`, c === s.pick ? 'on' : ''))
                  .join('')}</div>${s.recipe ? recipeLine(s.recipe) : ''}</div>`,
            )
            .join('') + '<p class="say">Tap another card to take that one. It gets locked, and what comes after it is dealt again.</p>'
        : '<p class="say">Level 1 has no picks yet. Choose a higher level.</p>'
      : '<p class="say">This gun came from the tree, the library or a list, so there are no cards to show. Press Roll for a new one.</p>';
    if (S.tab === 'roll') G.show(g);
  }
  // the gun as it was when the cards of this step lay on the table
  const before = (steps, s, g) => ({
    family: g.family,
    side: g.side,
    ids: steps.filter((x) => x.level < s.level).flatMap((x) => [x.pick, ...(x.recipe ? [x.recipe] : [])]),
  });
  // attr empty: only to read, so no button
  function card(id, gun, attr, cls = '') {
    const p = P.get(id),
      r = P.reads(id, gun),
      tag = attr ? 'button' : 'div';
    return `<${tag} class="card ${cls}" ${attr ? `type="button" ${attr} aria-pressed="${cls === 'on'}"` : ''}><b>${esc(p.name)}</b><small>${esc(P.KIND[p.kind])}${p.place ? ', ' + esc(root.CARDS.PLACES[p.place].toLowerCase()) : ''}${!attr && cls === 'on' ? ', your pick' : ''}</small>
      <span class="plus">${esc(r.gain)}</span><span class="minus">${esc(r.price)}</span></${tag}>`;
  }
  const recipeLine = (id) => {
    const p = P.get(id);
    return `<p class="recipe"><b>Recipe: ${esc(p.name)}</b> ${esc(p.needs.map((n) => P.get(n).name).join(' and '))} are both on the gun. ${esc(p.gain)}, but ${esc(low(p.price))}.</p>`;
  };
  const low = (s) => (s ? s[0].toLowerCase() + s.slice(1) : '');
  $('roll').onclick = () => doRoll(fresh());
  $('seed').onchange = () => {
    const t = $('seed').value.trim(),
      n = Number(t);
    doRoll(t && Number.isInteger(n) && Math.abs(n) < 2 ** 31 ? n : root.RULES.hash(t || '1986') >>> 1 || 1);
  };
  $('r-gun').addEventListener('click', (e) => {
    const b = e.target.closest('[data-lock]');
    if (!b) return;
    const l = b.dataset.lock,
      r = S.roll;
    if (r.locks[l] === b.dataset.id) delete r.locks[l];
    else {
      r.locks[l] = b.dataset.id;
      // a locked sub-variant keeps its variant
      if (l === '5') r.locks[3] = P.get(b.dataset.id).needs[0];
    }
    keep();
    roll();
  });
  $('path').addEventListener('click', (e) => {
    const b = e.target.closest('[data-take]');
    if (!b) return;
    const lv = +b.dataset.lv,
      r = S.roll;
    // what was picked before this card stays, what came after is dealt again
    for (const s of r.steps)
      if (s.level < lv) r.locks[s.level] = s.pick;
      else delete r.locks[s.level];
    r.locks[lv] = b.dataset.take;
    doRoll();
  });

  // ---- Play a match
  const NEED = M.MODES.player.need;
  let pending = null;
  const levelNow = () => {
    let l = 1;
    for (let i = 2; i <= 5; i++) if (S.match.xp >= NEED[i]) l = i;
    return l;
  };
  function deal() {
    const m = S.match,
      have = P.level(m.ids);
    if (S.tab !== 'match') return;
    if (have < levelNow() && have < 5) {
      const lv = have + 1;
      // the cards depend on the seed, the level and what is on the gun, so the same match can be played again
      const r = Q.stream((m.seed * 7919 + lv * 104729 + root.RULES.hash(m.ids.join())) | 0);
      pending = { lv, cards: Q.offer(r, m.family, m.ids, lv) };
      G.pause(true);
      G.over(
        `<div class="dealt"><h2>Level ${lv}: ${{ 2: 'pick an amp', 3: 'pick your variant', 4: 'pick another amp', 5: 'pick a sub-variant' }[lv]}</h2><div class="hand">${pending.cards
          .map((c) => card(c, m, `data-pick="${esc(c)}"`))
          .join('')}</div></div>`,
      );
      const b = G.el.querySelector('[data-pick]');
      if (b && !(document.activeElement && document.activeElement.matches('input,textarea'))) b.focus({ preventScroll: true });
    } else if (have === 5 && m.side === 'none' && !m.done) {
      pending = { side: true };
      G.pause(true);
      G.over(
        `<div class="dealt"><h2>Tier 2: which side are you on?</h2><div class="hand">${['soviets', 'allies', 'empire']
          .map((s) => {
            const p = root.CARDS.FACTION_PARTS[m.family][s];
            return `<button type="button" class="card" style="--c:${P.SIDES[s].color}" data-side="${s}"><b>${esc(P.SIDES[s].short)}: ${esc(p.name)}</b><small>your cards stay</small><span class="plus">${esc(p.gain)}</span><span class="minus">${esc(p.price)}</span></button>`;
          })
          .join('')}</div><button type="button" data-stay>Stay on Tier 1</button></div>`,
      );
    } else {
      pending = null;
      G.pause(false);
      G.over('');
    }
  }
  G.el.addEventListener('click', (e) => {
    const m = S.match,
      b = e.target.closest('[data-pick],[data-side],[data-stay]');
    if (!b || !pending) return;
    if (b.dataset.pick) {
      m.ids = [...m.ids, b.dataset.pick];
      m.steps.push({ level: pending.lv, cards: pending.cards, pick: b.dataset.pick });
      const open = P.recipes(m.family, m.ids);
      if (open.length) {
        m.ids.push(open[0].id);
        m.steps[m.steps.length - 1].recipe = open[0].id;
        toast('Recipe unlocked: ' + open[0].name);
      }
    } else if (b.dataset.side) {
      m.side = b.dataset.side;
      m.done = true;
    } else m.done = true;
    use(m);
    G.show(S.gun, false);
    deal();
    match();
  });
  let lastDmg = 0,
    ladT = 0;
  function onTick(w) {
    const m = S.match,
      d = w.sum.damage;
    if (d < lastDmg) lastDmg = 0;
    if (P.level(m.ids) < 5) {
      m.xp += d - lastDmg; // 1 point for each damage, 50 for the last hit: the points of stage 2
      if (levelNow() > P.level(m.ids) && !pending) {
        deal();
        if (pending && G.el.getBoundingClientRect().bottom < 60) toast('New level: your cards are at the top');
        match();
      }
    }
    lastDmg = d;
    if (performance.now() - ladT > 250) {
      ladT = performance.now();
      ladder();
    }
  }
  const onKill = () => {
    S.match.kills++;
    if (P.level(S.match.ids) < 5) S.match.xp += M.SET.lastHit;
  };
  function ladder() {
    const m = S.match,
      have = P.level(m.ids),
      next = NEED[have + 1],
      prev = NEED[have],
      AT = { 2: 1, 3: 4, 4: 11, 5: 21 }; // minutes for the average player of stage 2
    $('m-ladder').innerHTML =
      `<ol class="ladder">${[1, 2, 3, 4, 5]
        .map(
          (l) =>
            `<li class="${l <= have ? 'got' : ''}"><b>${l}</b><span>${{ 1: 'plain', 2: 'amp', 3: 'variant', 4: 'amp', 5: 'sub-variant' }[l]}</span></li>`,
        )
        .join('')}</ol>` +
      (have < 5
        ? `<div class="meter"><i style="width:${Math.min(100, Math.max(0, ((m.xp - prev) / (next - prev)) * 100))}%"></i></div><p class="say">${Math.round(m.xp)} of ${next} points for level ${have + 1}, ${m.kills} down. In a real match the average player gets there around minute ${AT[have + 1]}.</p>`
        : `<p class="say">${m.kills} down. ${m.side === 'none' ? 'This gun is finished.' : 'Tier 2, with everything you picked still on it.'}</p>`);
  }
  function match() {
    const m = S.match;
    seg(
      'm-family',
      U.FAMS,
      m.family,
      (v) => {
        m.family = v;
        again(m.seed);
      },
      'Your gun',
    );
    ladder();
    $('m-up').disabled = P.level(m.ids) >= 5;
    $('m-path').innerHTML = m.steps.length
      ? `<h2>Your picks</h2>${m.steps
          .slice()
          .reverse()
          .map(
            (s) =>
              `<div class="step"><h3>Level ${s.level}</h3><div class="hand">${s.cards
                .map((c) => card(c, before(m.steps, s, m), '', c === s.pick ? 'on' : ''))
                .join('')}</div>${s.recipe ? recipeLine(s.recipe) : ''}</div>`,
          )
          .join('')}`
      : '<p class="say">Every soldier who goes down brings points. At each new level the fight stops and you get your cards.</p>';
    $('m-gun').innerHTML = U.gunCard(m, { saved, marks: P.level(m.ids) > 1 });
  }
  function again(seed) {
    Object.assign(S.match, { side: 'none', ids: [], xp: 0, seed, steps: [], kills: 0, done: false });
    pending = null;
    G.over('');
    G.pause(false);
    use(S.match);
    lastDmg = 0;
    G.show(S.gun);
    G.restart();
    match();
  }
  $('m-up').onclick = () => {
    const l = P.level(S.match.ids);
    if (l >= 5 || pending) return;
    S.match.xp = Math.max(S.match.xp, NEED[l + 1]);
    deal();
    match();
    // on a phone the button stands below the range, the cards above it
    if (G.el.getBoundingClientRect().top < 0) G.el.scrollIntoView({ block: 'start' });
  };
  $('m-again').onclick = () => again(S.match.seed);
  $('m-new').onclick = () => again(fresh());

  // ---- Firing range
  function range() {
    const g = S.gun;
    $('g-head').innerHTML =
      `<div class="headgun"><h2>${esc(P.name(g))}</h2><p>${esc(P.FAMILY[g.family])}, ${esc(P.SIDES[g.side].short)}, level ${P.level(g.ids)}. ${
        P.partsOf(g)
          .map((p) => esc(p.name))
          .join(', ') || 'No parts yet'
      }</p>
      ${P.faults(g).length ? '' : `<div class="marks" data-code="${esc(P.code(g))}"><button type="button" class="m-approved" data-mark="approved">Approve</button><button type="button" class="m-favourite" data-mark="favourite">Favourite</button><button type="button" class="m-rejected" data-mark="rejected">Reject</button></div>`}
      </div>`;
    marks();
    G.show(g);
    charts();
  }
  function charts() {
    const g = S.gun,
      b = g.ids.length ? { ...g, ids: [] } : { ...g, side: 'none', ids: [] },
      x = U.byDistance(g),
      y = U.byDistance(b),
      ln = P.name(g),
      ln2 = P.name(b) + ' at level 1',
      top = Math.min(8, Math.max(2, Math.ceil(Math.max(...[...x.ttk, ...y.ttk].filter(isFinite)))));
    const sec = (v) => (isFinite(v) ? n2(v) + ' s' : 'out of range');
    U.lineChart(
      $('c-ttk'),
      x.d,
      [
        { name: ln, y: x.ttk, c: 'var(--s1)', w: 3 },
        { name: ln2, y: y.ttk, c: 'var(--s2)' },
      ],
      {
        top,
        step: top > 4 ? 2 : 1,
        label: 'Seconds to kill by distance',
        say: sec,
        tick: (v) => v + ' s',
      },
    );
    const mt = Math.max(...x.dmg, ...y.dmg, 100),
      dt = Math.ceil(mt / 50) * 50;
    U.lineChart(
      $('c-dmg'),
      x.d,
      [
        { name: ln, y: x.dmg, c: 'var(--s1)', w: 3 },
        { name: ln2, y: y.dmg, c: 'var(--s2)' },
      ],
      {
        top: dt,
        step: 50,
        label: 'Damage of one pull by distance',
        say: (v) => String(Math.round(v)),
        line: [100, 'a healthy soldier'],
      },
    );
    const pick = x.d.filter((d) => [2, 3, 5, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40].includes(d));
    $('c-table').innerHTML =
      `<table><thead><tr><th>Distance</th><th>${esc(ln)}</th><th>Level 1</th><th>One pull</th><th>Level 1</th></tr></thead><tbody>${pick
        .map((d) => {
          const i = d - 2;
          return `<tr><td>${d} m</td><td>${sec(x.ttk[i])}</td><td>${sec(y.ttk[i])}</td><td>${Math.round(x.dmg[i])}</td><td>${Math.round(y.dmg[i])}</td></tr>`;
        })
        .join('')}</tbody></table>`;
  }

  // ---- Tree
  function settle(t) {
    // the order you would have picked them in, and only what fits together
    const of = (k) => t.ids.filter((i) => P.get(i).kind === k),
      v = of('variant').slice(-1),
      a = of('amp').slice(-2),
      s = of('sub')
        .filter((i) => v.includes(P.get(i).needs[0]))
        .slice(-1);
    const ids = [...a.slice(0, 1), ...v, ...a.slice(1), ...s],
      r = P.recipes(t.family, ids);
    t.ids = r.length ? [...ids, (r.find((x) => of('recipe').includes(x.id)) || r[0]).id] : ids;
  }
  function tap(id) {
    const t = S.tree,
      p = P.get(id);
    t.at = id;
    if (p.kind === 'recipe') {
      if (t.ids.includes(id)) t.ids = t.ids.filter((i) => i !== id && !p.needs.includes(i));
      else {
        const need = p.needs.flatMap((n) => [...P.get(n).needs, n]);
        t.ids = [
          ...t.ids.filter((i) => !(P.get(i).kind === 'variant' && need.some((n) => P.get(n).kind === 'variant')) && !need.includes(i)),
          ...need,
        ];
        t.ids = t.ids.filter(
          (i) => P.get(i).kind !== 'amp' || need.includes(i) || !need.some((n) => P.get(n).place && P.get(n).place === P.get(i).place),
        );
        t.ids.push(id);
      }
    } else if (t.ids.includes(id)) t.ids = t.ids.filter((i) => i !== id);
    else {
      t.ids = t.ids.filter((i) => !(p.place && P.get(i).place === p.place) && !(P.get(i).kind === p.kind && p.kind !== 'amp'));
      if (p.kind === 'sub' && !t.ids.includes(p.needs[0])) t.ids = [...t.ids.filter((i) => P.get(i).kind !== 'variant'), p.needs[0]];
      t.ids.push(id);
    }
    settle(t);
    const keepAt = t.at;
    use(t);
    S.tree.at = keepAt;
    tree();
  }
  function tree() {
    const t = S.tree,
      Z = U.set(t),
      C = root.CARDS;
    seg('t-family', U.FAMS, t.family, (v) => (Object.assign(t, { family: v, ids: [], at: null }), use(t), tree()), 'Family');
    seg('t-side', U.SIDES, t.side, (v) => ((t.side = v), use(t), tree()), 'Side');
    const half = new Set();
    for (const r of P.list(t.family, 'recipe')) if (t.at === r.id || t.ids.includes(r.id)) r.needs.forEach((n) => half.add(n));
    const node = (p) =>
      `<button type="button" class="node k-${p.kind}${half.has(p.id) ? ' need' : ''}${t.at === p.id ? ' at' : ''}" data-node="${esc(p.id)}" aria-pressed="${t.ids.includes(p.id)}">${esc(p.name)}${p.kind === 'recipe' ? `<small>${esc(p.needs.map((n) => P.get(n).name).join(' + '))}</small>` : ''}</button>`;
    const places = [...new Set(P.list(t.family, 'amp').map((a) => a.place))];
    $('tree').innerHTML = `<h3>Amps, levels 2 and 4 <span>two, from two different places</span></h3>
      <div class="places" style="--n:${places.length}">${places
        .map(
          (q) =>
            `<div><h4>${esc(C.PLACES[q])}</h4>${P.list(t.family, 'amp')
              .filter((a) => a.place === q)
              .map(node)
              .join('')}</div>`,
        )
        .join('')}</div>
      <h3>Variants, level 3 <span>and under each its sub-variants, level 5</span></h3>
      <div class="branches">${P.list(t.family, 'variant')
        .map(
          (v) =>
            `<div class="branch">${node(v)}<div class="subs">${P.list(t.family, 'sub')
              .filter((s) => s.needs[0] === v.id)
              .map(node)
              .join('')}</div></div>`,
        )
        .join('')}</div>
      <h3>Faction effects, Tier 2 <span>they come with the side, you never pick them</span></h3>
      <div class="recipes">${['soviets', 'allies', 'empire']
        .map((k) => C.FACTION_PARTS[t.family][k])
        .map((f, i) => {
          const k = ['soviets', 'allies', 'empire'][i];
          return `<button type="button" class="node${t.at === f.id ? ' at' : ''}" style="--c:${P.SIDES[k].color}" data-faction="${k}" aria-pressed="${t.side === k}">${esc(f.name)}<small>${esc(P.SIDES[k].short)}</small></button>`;
        })
        .join('')}</div>
      <h3>Recipes <span>open by themselves when both parts are on the gun</span></h3>
      <div class="recipes">${P.list(t.family, 'recipe').map(node).join('')}</div>`;
    const p = t.at ? P.get(t.at) : null,
      pk = p && Z.picks[p.id],
      worth = p && (p.kind === 'faction' ? T.faction[p.id] : Z.worth[p.id]);
    $('t-info').innerHTML =
      (p
        ? `<div class="panel about"><h2>${esc(p.name)}</h2><p class="sub">${esc(P.KIND[p.kind])}, part ${p.no}</p><p>${esc(p.play || '')}</p><ul class="parts">${U.partRow(p, t)}</ul>
        <dl>${[
          ['From above', p.see],
          ['Sound', p.hear],
          ['Tags', p.tags.map((x) => P.TAG[x]).join(', ')],
          ['Needs', p.needs.map((n) => P.get(n).name).join(' and ')],
          ['Not with', p.kind === 'amp' ? p.forbids.map((n) => P.get(n).name).join(', ') : ''],
          [
            'How often',
            p.weight
              ? `like every amp; three times as often when it completes a recipe`
              : { variant: 'always on the table at level 3', sub: 'always on the table at level 5', recipe: 'opens by itself' }[p.kind],
          ],
          [
            'Worth',
            worth === undefined
              ? ''
              : `${more(worth)} strength on average` + (pk ? `, taken ${Math.round(pk[0] * 100)} of 100 times it is offered` : ''),
          ],
          ['To build', (p.build || []).join(', ')],
        ]
          .filter((x) => x[1])
          .map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`)
          .join('')}</dl></div>`
        : '<div class="panel about"><p class="say">Tap a part to see its gain, its price and what it is worth.</p></div>') +
      U.gunCard(t, { saved }) +
      `<button type="button" class="big" id="t-go">See it fire</button>`;
    $('t-go').onclick = () => {
      location.hash = '#range';
      scrollTo(0, 0);
    };
  }
  $('tree').addEventListener('click', (e) => {
    const f = e.target.closest('[data-faction]');
    if (f) {
      const t = S.tree,
        k = f.dataset.faction,
        at = root.CARDS.FACTION_PARTS[t.family][k].id;
      t.side = t.side === k ? 'none' : k;
      use(t);
      S.tree.at = at;
      tree();
      return $('tree').querySelector(`[data-faction="${k}"]`).focus({ preventScroll: true });
    }
    const b = e.target.closest('[data-node]');
    if (b) tap(b.dataset.node);
    if (b) {
      const again = $('tree').querySelector(`[data-node="${b.dataset.node}"]`);
      if (again) again.focus({ preventScroll: true });
    }
  });

  // ---- Library
  const STATUS = { approved: 'Approved', favourite: 'Favourite', rejected: 'Rejected' };
  function library() {
    const all = [...LIB.all.values()].sort((a, b) => b.at - a.at),
      n = (k) => all.filter((d) => d.status === k).length;
    seg(
      'l-filter',
      [
        ['all', `All ${all.length}`],
        ['approved', `Approved ${n('approved')}`],
        ['favourite', `Favourites ${n('favourite')}`],
        ['rejected', `Rejected ${n('rejected')}`],
      ],
      S.filter,
      (v) => ((S.filter = v), keep(), library()),
      'Which guns',
    );
    const list = all.filter((d) => S.filter === 'all' || d.status === S.filter);
    $('l-export').disabled = !all.length;
    $('lib').innerHTML = list.length
      ? list
          .map((d) => {
            const g = P.decode(d.code),
              s = U.strength(g);
            return `<article class="saved panel" style="--c:${P.SIDES[g.side].color || 'var(--sun)'}"><div class="sh"><h2>${esc(P.name(g))}</h2><p class="sub">${esc(P.FAMILY[g.family])}, ${esc(P.SIDES[g.side].short)}, level ${P.level(g.ids)}${s ? `, ${n2(s)} times the plain gun` : ''}</p></div>
            <p class="names">${P.partsOf(g)
              .map((p) => esc(p.name))
              .join(', ')}</p>
            <div class="marks" data-code="${esc(d.code)}">${Object.entries(STATUS)
              .map(
                ([k]) =>
                  `<button type="button" class="m-${k}" data-mark="${k}" aria-pressed="${d.status === k}">${{ approved: 'Approve', favourite: 'Favourite', rejected: 'Reject' }[k]}</button>`,
              )
              .join('')}</div>
            <label for="n-${esc(d.code)}">Note<textarea id="n-${esc(d.code)}" data-note="${esc(d.code)}" rows="2" maxlength="2000"></textarea></label>
            <div class="acts"><button type="button" data-go="${esc(d.code)}">See it fire</button><button type="button" data-gone="${esc(d.code)}">Take out</button></div></article>`;
          })
          .join('')
      : `<p class="say">${all.length ? 'Nothing here with this mark.' : 'Your library is empty. Press Approve, Favourite or Reject on any gun and it lands here.'}</p>`;
    for (const t of $('lib').querySelectorAll('textarea')) t.value = LIB.all.get(t.dataset.note).note;
  }
  let noteT = {};
  $('lib').addEventListener('input', (e) => {
    const c = e.target.dataset.note;
    if (!c || !LIB.all.has(c)) return;
    LIB.all.set(c, { ...LIB.all.get(c), note: e.target.value });
    clearTimeout(noteT[c]);
    noteT[c] = setTimeout(write, 700, c);
  });
  $('lib').addEventListener('change', (e) => {
    const c = e.target.dataset.note;
    if (!c) return;
    clearTimeout(noteT[c]);
    write(c);
  });
  $('lib').addEventListener('click', (e) => {
    const b = e.target.closest('[data-gone]');
    if (b) mark(b.dataset.gone, LIB.all.get(b.dataset.gone).status);
  });
  $('l-export').onclick = () =>
    file(
      'shamble-library.json',
      JSON.stringify(
        { what: 'Shamble Generator library', guns: [...LIB.all.values()].map((d) => ({ ...d, name: P.name(P.decode(d.code)) })) },
        null,
        1,
      ),
    );
  $('l-import').onclick = () => $('l-file').click();
  $('l-file').onchange = async () => {
    const f = $('l-file').files[0];
    $('l-file').value = '';
    if (!f) return;
    let d;
    try {
      d = JSON.parse(await f.text());
    } catch {
      return toast('This file is not a library file.');
    }
    let n = 0,
      bad = 0;
    for (const x of Array.isArray(d.guns) ? d.guns : []) {
      const c = x && clean(x);
      if (!c) {
        bad++;
        continue;
      }
      const was = LIB.all.get(c.code);
      // the newer mark wins
      if (was && was.at >= c.at) continue;
      LIB.all.set(c.code, c);
      write(c.code);
      n++;
    }
    toast(n || bad ? `${n} guns added or changed${bad ? `, ${bad} could not be read` : ''}` : 'Nothing new in this file');
    library();
  };

  const TABS = {
    roll: () => (G.into($('slot-roll')), roll()),
    match: () => {
      G.into($('slot-match'), { onKill, onTick });
      use(S.match);
      G.show(S.gun);
      lastDmg = G.world.sum.damage;
      deal();
      match();
    },
    range: () => (G.into($('slot-range')), range()),
    tree,
    library: () => (library(), libSay()),
    test: () => root.REPORT.test(),
    unreal: () => root.REPORT.unreal(),
  };
  function open() {
    const h = location.hash.slice(1),
      t = TABS[h] ? h : S.first ? S.tab : 'roll';
    S.first = true;
    if (S.tab === 'match' && t !== 'match') {
      pending = null;
      G.over('');
    }
    S.tab = t;
    for (const k in TABS) $('s-' + k).hidden = k !== t;
    for (const a of document.querySelectorAll('.tabs a')) {
      const on = a.hash === '#' + t;
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
      if (on) a.parentNode.scrollTo({ left: a.offsetLeft - 40 });
    }
    TABS[t]();
    keep();
  }
  function drawAll() {
    if (S.tab === 'library') library();
    marks();
  }
  let rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => S.tab === 'range' && charts(), 150);
  });
  root.APP = { S, keep, state, load, open, openDb, doRoll, use, file, LIB, KEY };
})(self);
