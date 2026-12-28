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
    pack: {}, // the three variants you take into a match, for each family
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
    for (const f in d.pack || {}) if (P.FAMILY[f] && Array.isArray(d.pack[f]) && fits(f, d.pack[f])) S.pack[f] = d.pack[f];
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
    // a gun from the tree, a match or the library: the buttons follow it, so Roll gives more of the same kind
    if (!r.steps) Object.assign(r, { family: g.family, side: g.side, level: Math.max(1, P.level(g.ids)), locks: {} });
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
    $('r-gun').innerHTML = U.hero(g, { saved });
    $('r-stats').innerHTML = U.statRows(g);
    const HEAD = { 2: 'Amp', 3: 'Variant', 4: 'Amp', 5: 'Sub-variant' };
    $('path').innerHTML = r.steps
      ? r.steps
          .map((s) => {
            const on = r.locks[s.level] === s.pick,
              was = before(r.steps, s, g);
            return `<div class="step"><h3><b>${s.level}</b>${HEAD[s.level]}<button type="button" class="lock" data-lock="${s.level}" data-id="${esc(s.pick)}" aria-pressed="${on}">${root.ART.icon(on ? 'lock' : 'open')}${on ? 'Locked' : 'Lock'}</button></h3>
              ${s.cards.map((c) => U.card(c, was, { n: 2, on: c === s.pick, attr: `data-take="${esc(c)}" data-lv="${s.level}"` })).join('')}${s.recipe ? recipeCard(s.recipe, g) : ''}</div>`;
          })
          .join('')
      : own(g, HEAD);
    $('path').hidden = !g.ids.length;
    read('');
    if (S.tab === 'roll') G.show(g);
  }
  // the parts of a gun that was not rolled, in the same four places
  function own(g, HEAD) {
    let lv = 1;
    return P.partsOf(g)
      .filter((p) => g.ids.includes(p.id))
      .map((p, i) => {
        const h = p.kind === 'recipe' ? '<h3>Recipe</h3>' : `<h3><b>${++lv}</b>${HEAD[lv]}</h3>`;
        return `<div class="step">${h}${U.card(p.id, { ...g, ids: g.ids.slice(0, i) }, { tag: 'div', n: 2 })}</div>`;
      })
      .join('');
  }
  // one line under the cards: the full story of the card you point at
  function read(id, g) {
    const none = !S.roll.steps ? '' : S.roll.steps.length ? 'Point at a card to try it, tap to take it.' : 'Level 1 is the plain gun.';
    $('r-read').innerHTML = id ? U.readout(id, g) : none;
  }
  // point at a card: it lights up on the gun, the numbers show what it would do, the line tells the whole story
  function watch(box, gunOf, hero, stats, tell) {
    let at = null,
      t = 0;
    const go = (id) => {
      if (at === id) return;
      at = id;
      const g = gunOf();
      U.light(hero(), g, id);
      if (stats()) stats().innerHTML = U.statRows(g, id && !g.ids.includes(id) ? U.withPart(g, id) : null);
      if (tell) tell(id, g);
    };
    const on = (e) => {
      const c = e.target.closest('[data-part]');
      clearTimeout(t);
      if (c) t = setTimeout(go, 60, c.dataset.part);
    };
    const off = () => {
      clearTimeout(t);
      t = setTimeout(go, 120, null);
    };
    box.addEventListener('pointerover', on);
    box.addEventListener('focusin', on);
    box.addEventListener('pointerleave', off);
    box.addEventListener('focusout', off);
  }
  // the gun as it was when the cards of this step lay on the table
  const before = (steps, s, g) => ({
    family: g.family,
    side: g.side,
    ids: steps.filter((x) => x.level < s.level).flatMap((x) => [x.pick, ...(x.recipe ? [x.recipe] : [])]),
  });
  const recipeCard = (id, g) => `<div class="recipe"><small>Recipe</small>${U.card(id, g, { tag: 'div', n: 2 })}</div>`;
  $('roll').onclick = () => doRoll(fresh());
  $('seed').onchange = () => {
    const t = $('seed').value.trim(),
      n = Number(t);
    doRoll(t && Number.isInteger(n) && Math.abs(n) < 2 ** 31 ? n : root.RULES.hash(t || '1986') >>> 1 || 1);
  };
  $('path').addEventListener('click', (e) => {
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

  watch(
    $('path'),
    () => S.gun,
    () => $('r-gun'),
    () => $('r-stats'),
    read,
  );
  watch(
    $('r-gun'),
    () => S.gun,
    () => $('r-gun'),
    () => null,
    read,
  );

  // ---- the pack: three variants you choose before the match, because a family can have more than three
  const variants = (f) => P.list(f, 'variant').map((v) => v.id),
    fits = (f, ids) => ids.length === 3 && new Set(ids).size === 3 && ids.every((i) => variants(f).includes(i)),
    packOf = (f) => (variants(f).length > 3 ? S.pack[f] : variants(f));
  function packing() {
    const f = S.match.family;
    pending = { pack: (packOf(f) || []).slice() };
    G.pause(true);
    G.over(
      `<div class="dealt packs"><h2>Pack three variants</h2><div class="kit n${variants(f).length}">${variants(f)
        .map(
          (id) =>
            `<button type="button" class="node" data-into="${esc(id)}" title="${esc(P.get(id).gain)}">${root.ART.pic(id)}<b>${esc(P.get(id).name)}</b><i>${esc(root.SHORT.card(id, { family: f, side: 'none', ids: [] }).rule || '')}</i></button>`,
        )
        .join('')}</div><button type="button" class="big" data-packed></button></div>`,
    );
    packed();
    const b = G.el.querySelector('[data-into]');
    if (b) b.focus({ preventScroll: true });
  }
  function packed() {
    for (const b of G.el.querySelectorAll('[data-into]')) b.setAttribute('aria-pressed', pending.pack.includes(b.dataset.into));
    const go = G.el.querySelector('[data-packed]'),
      n = pending.pack.length;
    go.disabled = n < 3;
    go.textContent = n < 3 ? `${n} of 3` : 'Start';
  }
  // what you packed, next to the ladder, until you have picked your variant
  function packRow() {
    const m = S.match,
      e = $('m-pack');
    e.hidden = variants(m.family).length <= 3 || !packOf(m.family) || P.level(m.ids) > 2;
    e.innerHTML = e.hidden
      ? ''
      : `<button type="button" title="Change your three variants"${pending ? ' disabled' : ''}>${packOf(m.family)
          .map((id) => root.ART.pic(id))
          .join('')}Pack</button>`;
  }
  $('m-pack').onclick = (e) => {
    if (!e.target.closest('button')) return;
    packing();
    packRow();
    if (G.el.getBoundingClientRect().top < 0) G.el.scrollIntoView({ block: 'start' });
  };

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
    if (have < 3 && !packOf(m.family)) return packing();
    if (have < levelNow() && have < 5) {
      const lv = have + 1;
      // the cards depend on the seed, the level and what is on the gun, so the same match can be played again
      const r = Q.stream((m.seed * 7919 + lv * 104729 + root.RULES.hash(m.ids.join())) | 0);
      pending = { lv, cards: Q.offer(r, m.family, m.ids, lv, 0, packOf(m.family)) };
      G.pause(true);
      G.over(
        `<div class="dealt"><h2>Level ${lv}: ${{ 2: 'pick an amp', 3: 'pick your variant', 4: 'pick another amp', 5: 'pick a sub-variant' }[lv]}</h2><div class="hand">${pending.cards
          .map((c) => U.card(c, m, { n: 3, cls: 'tall', attr: `data-pick="${esc(c)}"` }))
          .join('')}</div></div>`,
      );
      const b = G.el.querySelector('[data-pick]');
      if (b && !(document.activeElement && document.activeElement.matches('input,textarea'))) b.focus({ preventScroll: true });
    } else if (have === 5 && m.side === 'none' && !m.done) {
      pending = { side: true };
      G.pause(true);
      G.over(
        `<div class="dealt"><h2>Tier 2: pick your side</h2><div class="hand">${['soviets', 'allies', 'empire']
          .map((s) =>
            U.card(root.CARDS.FACTION_PARTS[m.family][s].id, m, { n: 3, cls: 'tall', attr: `data-side="${s}" style="--c:${P.SIDES[s].color}"` }),
          )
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
      b = e.target.closest('[data-pick],[data-side],[data-stay],[data-into],[data-packed]');
    if (!b || !pending) return;
    if (b.dataset.into) {
      // a fourth takes the place of the first
      const p = pending.pack,
        id = b.dataset.into;
      if (p.includes(id)) p.splice(p.indexOf(id), 1);
      else p.push(id);
      if (p.length > 3) p.shift();
      return packed();
    }
    if ('packed' in b.dataset) {
      S.pack[m.family] = variants(m.family).filter((id) => pending.pack.includes(id));
      pending = null;
      keep();
      if (m.ids.length) return again(m.seed); // a pack is chosen before a match, so a new one starts it over
      deal();
      return match();
    }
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
      AT = { 2: 1, 3: 4, 4: 11, 5: 21 }, // minutes for the average player of stage 2
      full = have < 5 ? Math.min(100, Math.max(0, ((m.xp - prev) / (next - prev)) * 100)) : 100;
    $('m-ladder').innerHTML = `<ol class="ladder" aria-label="Level ${have}">${[1, 2, 3, 4, 5]
      .map(
        (l) =>
          `<li class="${l <= have ? 'got' : l === have + 1 && full > 60 ? 'near' : ''}" style="--w:${l === have + 1 ? full : l <= have ? 100 : 0}%"${l > 1 ? ` title="Average player: minute ${AT[l]}"` : ''}><b>${l}</b>${{ 1: 'Plain', 2: 'Amp', 3: 'Variant', 4: 'Amp', 5: 'Sub' }[l]}</li>`,
      )
      .join('')}</ol>`;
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
    packRow();
    $('m-up').disabled = P.level(m.ids) >= 5;
    const at = m.family + '|' + m.ids.join() + '|' + m.side;
    if ($('m-gun').dataset.at === at) return marks();
    $('m-gun').dataset.at = at;
    $('m-gun').innerHTML = `<div class="deck">${U.hero(m, { saved })}<div class="stats">${U.statRows(m)}</div></div>`;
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
    deal();
    match();
  }
  $('m-up').onclick = () => {
    const l = P.level(S.match.ids);
    if (l >= 5 || pending) return;
    S.match.xp = Math.max(S.match.xp, NEED[l + 1]);
    deal();
    match();
    // the cards may be out of sight
    if (G.el.getBoundingClientRect().top < 0) G.el.scrollIntoView({ block: 'start' });
  };
  $('m-again').onclick = () => again(S.match.seed);
  $('m-new').onclick = () => again(fresh());

  // ---- Firing range
  function range() {
    const g = S.gun;
    $('g-head').innerHTML = `<div class="strip" data-side="${g.side}">${root.ART.gun(g)}<div><h2>${esc(P.name(g))}</h2><p>${
      P.partsOf(g)
        .map((p) => `<span>${esc(p.name)}</span>`)
        .join('') || 'Level 1, no parts yet'
    }</p></div>${U.marksOf(g, saved)}</div>`;
    // the counting only sees direct hits, the rest comes from the firing range
    const own = g.ids.some((i) => root.SOFT[i]);
    $('c-ttk-say').textContent = own ? 'With what its trick added on the range' : '';
    $('c-dmg-say').textContent = own ? 'Direct hits only, without the trick' : '';
    marks();
    G.show(g);
    charts();
  }
  function charts() {
    const g = S.gun,
      b = g.ids.length ? { ...g, ids: [] } : { ...g, side: 'none', ids: [] },
      x = U.byDistance(g),
      y = U.byDistance(b),
      same = !g.ids.length && g.side === 'none', // nothing to compare the plain gun with
      ln = P.name(g),
      ln2 = P.name(b) + ' at level 1',
      top = Math.min(8, Math.max(2, Math.ceil(Math.max(...[...x.ttk, ...y.ttk].filter(isFinite)))));
    const sec = (v) => (isFinite(v) ? n2(v) + ' s' : 'out of range');
    U.lineChart(
      $('c-ttk'),
      x.d,
      [
        { name: ln, y: x.ttk, c: 'var(--l1)', w: 3.5 },
        { name: ln2, y: y.ttk, c: 'var(--l2)' },
      ].slice(0, same ? 1 : 2),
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
        { name: ln, y: x.dmg, c: 'var(--l1)', w: 3.5 },
        { name: ln2, y: y.dmg, c: 'var(--l2)' },
      ].slice(0, same ? 1 : 2),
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
  // the shotgun parts of round 2 carry a mark, so you find them between the older ones
  const isNew = (p) => p.family === 'shotgun' && p.no >= 40 && p.no <= 70;
  function tree() {
    const t = S.tree,
      Z = U.set(t),
      C = root.CARDS;
    seg('t-family', U.FAMS, t.family, (v) => (Object.assign(t, { family: v, ids: [], at: null }), use(t), tree()), 'Family');
    seg('t-side', U.SIDES, t.side, (v) => ((t.side = v), use(t), tree()), 'Side');
    const half = new Set();
    for (const r of P.list(t.family, 'recipe')) if (t.at === r.id || t.ids.includes(r.id)) r.needs.forEach((n) => half.add(n));
    const node = (p, attr = '') => {
      const on = p.kind === 'faction' ? t.side === p.side : t.ids.includes(p.id);
      return `<button type="button" class="node k-${p.kind}${half.has(p.id) ? ' need' : ''}${t.at === p.id ? ' at' : ''}${isNew(p) ? ' fresh' : ''}" data-part="${esc(p.id)}" ${attr || `data-node="${esc(p.id)}"`} aria-pressed="${on}">${root.ART.pic(p.id)}<b>${esc(p.name)}</b></button>`;
    };
    const places = [...new Set(P.list(t.family, 'amp').map((a) => a.place))],
      vars = P.list(t.family, 'variant');
    $('tree').innerHTML = `<div class="tier"><h3><b>2</b><b>4</b>Amps</h3>
      <div class="places">${places
        .map(
          (q) =>
            `<div${P.list(t.family, 'amp').filter((a) => a.place === q).length < 2 ? ' class="single"' : ''}><h4>${esc(C.PLACES[q])}</h4><div>${P.list(
              t.family,
              'amp',
            )
              .filter((a) => a.place === q)
              .map((p) => node(p))
              .join('')}</div></div>`,
        )
        .join('')}</div></div>
      <div class="tier"><h3><b>3</b>Variants<b>5</b>Sub-variants</h3>
      <div class="branches n${vars.length}">${vars
        .map(
          (v) =>
            `<div class="branch">${node(v)}<div class="subs">${P.list(t.family, 'sub')
              .filter((s) => s.needs[0] === v.id)
              .map((p) => node(p))
              .join('')}</div></div>`,
        )
        .join('')}</div></div>
      <div class="pairs"><div class="tier"><h3>Tier 2</h3><div class="row">${['soviets', 'allies', 'empire']
        .map((k) => node(C.FACTION_PARTS[t.family][k], `data-faction="${k}" style="--c:${P.SIDES[k].color}"`))
        .join('')}</div></div>
      <div class="tier"><h3>Recipes</h3><div class="row">${P.list(t.family, 'recipe')
        .map((p) => node(p))
        .join('')}</div></div></div>`;
    const p = t.at ? P.get(t.at) : null,
      pk = p && Z.picks[p.id],
      worth = p && (p.kind === 'faction' ? T.faction[p.id] : Z.worth[p.id]);
    $('t-info').innerHTML = `${U.hero(t, { saved, plain: true })}<div class="stats" id="t-stats">${U.statRows(t)}</div>${
      p
        ? `<div class="about">${U.card(p.id, t, { tag: 'div', n: 3 })}${p.kind === 'recipe' ? `<p class="say">Opens with ${p.needs.map((n) => `<b>${esc(P.get(n).name)}</b>`).join(' and ')}</p>` : ''}
          <details><summary>More about this part</summary><p>${esc(p.play || '')}</p><p class="plus">${esc(U.long(p.id, t).gain)}</p><p class="minus">${esc(U.long(p.id, t).price)}</p><dl>${[
            ['From above', p.see],
            ['Sound', p.hear],
            ['Not with', p.kind === 'amp' ? p.forbids.map((n) => P.get(n).name).join(', ') : ''],
            ['Worth', worth === undefined ? '' : more(worth) + ' strength on average'],
            ['Taken', pk ? `${Math.round(pk[0] * 100)} of 100 times it is offered` : ''],
            ['To build', (p.build || []).join(', ')],
            ['Tags', p.tags.map((x) => P.TAG[x]).join(', ')],
            ['Part', p.no],
          ]
            .filter((x) => x[1])
            .map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`)
            .join('')}</dl></details></div>`
        : '<p class="say">Tap parts to build a gun.</p>'
    }`;
  }
  $('t-go').onclick = () => {
    location.hash = '#range';
    scrollTo(0, 0);
  };
  watch(
    $('tree'),
    () => S.tree,
    () => $('t-info'),
    () => $('t-stats'),
    null,
  );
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
            const g = P.decode(d.code);
            return `<article class="saved">${U.hero(g, { plain: true, foot: false })}
            <div class="sb"><div class="marks" data-code="${esc(d.code)}">${[
              ['approved', 'Approve', 'yes'],
              ['favourite', 'Favourite', 'heart'],
              ['rejected', 'Reject', 'no'],
            ]
              .map(
                ([k, w, i]) =>
                  `<button type="button" class="m-${k}" data-mark="${k}" aria-pressed="${d.status === k}">${root.ART.icon(i)}${w}</button>`,
              )
              .join('')}</div>
            <p class="names">${P.partsOf(g)
              .map((p) => `<span>${esc(p.name)}</span>`)
              .join('')}</p>
            <textarea id="n-${esc(d.code)}" data-note="${esc(d.code)}" rows="2" maxlength="2000" placeholder="Your note" aria-label="Note for ${esc(P.name(g))}"></textarea>
            <div class="acts"><button type="button" data-go="${esc(d.code)}">${root.ART.icon('aim')}See it fire</button><button type="button" data-gone="${esc(d.code)}">${root.ART.icon('bin')}Take out</button></div></div></article>`;
          })
          .join('')
      : `<div class="none">${root.ART.gun({ family: 'shotgun', side: 'none', ids: [] }, { ghost: true })}<h2>${all.length ? 'Nothing with this mark' : 'No guns yet'}</h2>${all.length ? '' : '<p>Approve, favourite or reject a gun and it lands here.</p><button type="button" class="big" onclick="location.hash=\'#roll\'">Roll a gun</button>'}</div>`;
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
    toast(n || bad ? `${n} ${n === 1 ? 'gun' : 'guns'} added or changed${bad ? `, ${bad} could not be read` : ''}` : 'Nothing new in this file');
    library();
  };

  const TABS = {
    roll: () => (G.into($('slot-roll'), { solo: true, quiet: true }), roll()),
    match: () => {
      G.into($('slot-match'), { onKill, onTick, solo: true });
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
