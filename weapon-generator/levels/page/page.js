{
  const R = RULES,
    C = CARDS,
    D = DRAFT,
    W = DRAW,
    X = RESULTS,
    $ = (id) => document.getElementById(id),
    pc = (v) => Math.round(v * 100),
    F = C.FAMILY.shotgun,
    BASE = C.BASE.SP70,
    PLAIN = R.build(BASE, []);
  const SITE = Object.keys(R.WEIGHTS.shotgun),
    kindName = { amp: 'Amp', variant: 'Variant', sub: 'Sub-variant', recipe: 'Recipe' };
  const read = (c, v) => ({ ...c, ...((v && c.on && c.on[v]) || {}) }); // how a card reads on this variant
  const store = {
    get(k, d) {
      try {
        return JSON.parse(localStorage.getItem('sg2-' + k)) ?? d;
      } catch {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem('sg2-' + k, JSON.stringify(v));
      } catch {}
    },
  };

  // ---------- which picture shows a card best
  const PIC = {
    'tight-barrel': 'fan plain',
    'wide-barrel': 'fan group',
    'short-barrel': 'reach',
    'long-barrel': 'reach',
    'big-magazine': 'time',
    'hard-shells': 'time',
    'two-at-a-time': 'time',
    'nearly-empty': 'time',
    'first-shell': 'time',
    'last-shell': 'time',
    'hold-tight': 'mode plain',
    'small-shot': 'fan group',
    'heavy-load': 'reach',
    darts: 'fan line',
    'three-balls': 'fan plain',
    breaker: 'fan house',
    'light-stock': 'fan near',
    braced: 'mode plain',
    'running-shot': 'mode near',
    'slug-gun': 'fan line',
    'four-barrel': 'fan group',
    'drum-automatic': 'runs plain',
    'piercing-slug': 'fan line',
    'bursting-slug': 'fan group',
    'loaded-slug': 'fan line',
    'side-barrels': 'fan around',
    'rear-barrel': 'fan around',
    'open-fan': 'fan group',
    'settling-drum': 'runs plain',
    'growing-fan': 'runs plain',
    'four-and-pause': 'time',
    'belt-fed': 'time',
    'pocket-cannon': 'fan near',
    'wall-of-lead': 'fan group',
    pincushion: 'fan line',
    'pile-driver': 'runs near',
    'hit-and-run': 'fan near',
    'door-keeper': 'mode plain',
    'first-word': 'fan line',
  };
  function picture(card, parts, ground) {
    // parts = everything on the gun, the card included
    const g = R.build(ground || BASE, parts),
      before = R.build(
        ground || BASE,
        parts.filter((p) => p !== card),
      ),
      v = (parts.find((p) => p.kind === 'variant') || {}).id,
      slug = v === 'slug-gun';
    let [how, stage] = (PIC[card.id] || 'fan plain').split(' ');
    const o = {
      label: card.name + ', seen from above',
      drum: v === 'drum-automatic',
      barrel: parts.some((p) => p.id === 'short-barrel') ? 0.5 : parts.some((p) => p.id === 'long-barrel') ? 1.25 : 0.85,
      fx: (parts.find((p) => p.kind === 'faction') || {}).id,
    };
    o.speed = ['light-stock', 'running-shot', 'hit-and-run', 'short-barrel', 'pocket-cannon'].includes(card.id);
    const mode = g.modes.find((m) => m.id === card.id);
    if (how === 'time' || (slug && ['small-shot'].includes(card.id))) return W.time(g, before, '', card.id === 'belt-fed' ? 14 : 10);
    if (how === 'mode' && mode) {
      if (slug || (v === 'four-barrel' && card.id === 'braced')) return W.time(mode.a, before);
      return W.shot(mode.a, stage, { ...o, ghost: slug ? null : before });
    }
    if (how === 'reach') return W.reach(g, before);
    if (slug && card.id === 'tight-barrel') return W.reach(g, before);
    if (how === 'runs' || (v === 'drum-automatic' && how !== 'mode')) return W.shot(g, stage || 'plain', { ...o, runs: [0, 4, 9] });
    return W.shot(g, stage, { ...o, ghost: card.kind === 'amp' && !slug && v !== 'four-barrel' ? before : null });
  }
  // the numbers a card changes, read from the two guns, so they can never drift away from the rules
  function numbers(card, parts, ground) {
    const a = R.build(
        ground || BASE,
        parts.filter((p) => p !== card),
      ),
      b = R.build(ground || BASE, parts),
      out = [],
      n = (x, d = 1) => String(+x.toFixed(d)),
      ch = (l, x, y, u = '', d = 1) => {
        if (n(x, d) !== n(y, d)) out.push(`${l} ${n(x, d)} → ${n(y, d)}${u}`);
      };
    const m = b.modes.find((q) => q.id === card.id),
      B = m ? m.a : b,
      full = (q) => q.swap || q.load0 + q.load1 * Math.ceil(q.mag / q.loadBy);
    ch('pellets', a.pellets * a.lines.length, B.pellets * B.lines.length, '', 0);
    ch('damage a pellet', a.dmg, B.dmg);
    ch('half the fan', a.fan, B.fan, '°');
    ch('next shot after', a.beat, B.beat, ' s', 2);
    if (!b.heat) {
      ch('shells', a.mag, B.mag, '', 0);
      ch('full reload', full(a), full(B), ' s');
    }
    ch('full damage up to', a.full, B.full, ' m');
    ch('weakest from', a.end, B.end, ' m');
    ch('up in', a.raise, B.raise, ' s', 2);
    if (a.move !== B.move) out.push(`running speed ${B.move > a.move ? '+' : '−'}${Math.abs(Math.round((B.move / a.move - 1) * 100))}%`);
    return out.join(', ');
  }
  function siteWords(parts, without) {
    const s = R.strength(R.build(BASE, parts), R.build(BASE, without)),
      l = SITE.map((k) => [k, s[k]]).sort((a, b) => b[1] - a[1]),
      [bk, bv] = l[0],
      [wk, wv] = l[l.length - 1],
      t = (v) => (v >= 1 ? '+' : '−') + Math.abs(Math.round((v - 1) * 100)) + '%';
    const o = [];
    if (bv > 1.02) o.push(`Best: ${R.SITES[bk].n} ${t(bv)}`);
    if (wv < 0.98) o.push(`worst: ${R.SITES[wk].n} ${t(wv)}`);
    return o.join(', ') || 'No difference in a plain fight, the gain is elsewhere';
  }
  const gp = (c) =>
    `<div class="gp"><b class="up" aria-label="Gain">+</b><span>${c.gain}</span><b class="dn" aria-label="Price">−</b><span>${c.price}</span></div>`;

  // ---------- the ladder in the header
  {
    const own = ['wide-barrel', 'four-barrel', 'darts', 'side-barrels'],
      say = [
        ['1', 'Plain gun', 'the same for everybody'],
        ['2', 'Amp', 'one of three, drawn'],
        ['3', 'Variant', 'always the same three'],
        ['4', 'Amp', 'one of three, drawn'],
        ['5', 'Sub-variant', 'always the same three'],
      ];
    $('ladder').innerHTML = say
      .map(([n, a, b], i) => {
        const parts = own.slice(0, i).map((id) => D.find('shotgun', id)),
          g = R.build(BASE, parts);
        return `<li class="${i === 2 || i === 4 ? 'big' : ''}">${W.shot(g, 'around', { label: 'Shotgun at level ' + n })}<div><b>${n}</b><span><strong>${a}</strong><small>${b}</small></span></div></li>`;
      })
      .join('');
  }

  // ---------- one match, played in three ways
  const STORY = [
    [1, "You buy a soldier with a shotgun for 100 credits. It is as plain as everybody else's.", { buy: 1 }],
    [2, 'Two enemies in a doorway. You get one, your team gets the other.', { up: 1 }],
    [4, 'You help to hold the silo and win the next fight as well.', { up: 1 }],
    [6, 'Somebody with an SMG comes from behind and you fall. Your gun lies there, and whoever takes it has your level until they fall.', {}],
    [7, 'New soldier, new shotgun. Your track is still there, so it is the same gun as before.', {}],
    [9, 'You beat somebody with a better shotgun and take it. You use it as it is, until you fall.', { take: 4 }],
    [11, 'Three kills along the main street. What you earn goes to your own shotgun.', { up: 1 }],
    [13, 'A Tier 2 vehicle gets you. Shells do nothing to it, as it should be. The taken gun is gone, your own waits for you.', { drop: 1 }],
    [15, "Your side has Tier 2 now. You buy its own shotgun, with your side's effect built in. Your cards come along.", { tier: 2 }],
    [18, 'For one life you try the SMG. It has its own track, and it earns double because it is behind your shotgun.', {}],
    [21, 'Back with the shotgun you win the fight for the crossing.', { up: 1 }],
    [28, 'Your last building still stands, thanks to you.', {}],
    [35, 'The match is over. The next one starts at level 1 again.', { end: 1 }],
  ];
  const WAYS = {
    tree: [
      'Fixed tree',
      'You see the same three cards at every level, every time. You can plan everything, and after three matches nothing surprises you.',
    ],
    draft: [
      'Pure draft',
      'Everything lies in one pile: amps, variants and sub-variants. Exciting, but the variant you want may never come, and you have one track for the whole match.',
    ],
    mix: [
      'The mix (my pick)',
      'The variant always comes at level 3 and the sub-variant at level 5, and you always see all three. The amps between them are a draw.',
    ],
  };
  let S = Object.assign({ way: 'mix', seed: 7, faction: 'soviets', picks: [] }, store.get('match', {}));
  if (!WAYS[S.way] || !C.FACTIONS[S.faction] || !Array.isArray(S.picks)) S = { way: 'mix', seed: 7, faction: 'soviets', picks: [] };
  function play() {
    // everything follows from the seed and the picks, so going back is just one pick less
    const rand = R.rng(S.seed * 977 + 5),
      log = [],
      picks = S.picks.slice();
    let own = [],
      level = 0,
      tier = 1,
      fresh = true,
      need = null,
      where = null,
      taken = null,
      before = [],
      seen = new Set(),
      got = [],
      used = 0;
    const ask = (cards, why, L) => {
      cards.forEach((c) => seen.add(c.id));
      if (!picks.length) {
        need = { cards, why, L };
        return null;
      }
      const id = picks.shift();
      used++;
      return id;
    };
    const step = (L) => {
      let cards = D.offer(S.way, 'shotgun', own, L, rand),
        id;
      const luck = S.way === 'draft' || (S.way === 'mix' && L % 2 === 0);
      id = ask(cards, 'Level ' + L, L);
      if (!id) {
        need.redraw = luck && fresh;
        return false;
      }
      if (id === '~') {
        fresh = false;
        const old = cards.map((c) => c.id);
        for (let i = 0; i < 30; i++) {
          cards = D.offer(S.way, 'shotgun', own, L, rand);
          if (!cards.some((c) => old.includes(c.id))) break;
        }
        id = ask(cards, 'Level ' + L, L);
        if (!id) return false;
      }
      own.push(id);
      level = L;
      got.push(id);
      const rs = D.recipes('shotgun', own);
      if (rs.length) {
        const r = ask([...rs, { id: 'none', none: 1 }], 'Hidden recipe', L);
        if (!r) return false;
        if (r !== 'none') {
          own.push(r);
          got.push(r);
        }
      }
      return true;
    };
    for (const [m, t, e] of STORY) {
      where = [m, t];
      const entry = { m, t, cards: [] };
      log.push(entry);
      const n0 = got.length;
      if (e.buy) level = 1;
      if (e.tier) tier = e.tier;
      if (e.take) {
        // somebody else's gun, drawn with its own luck so that it never touches your cards
        const luck = R.rng(S.seed * 31 + 3);
        taken = [];
        for (let L = 2; L <= e.take; L++) {
          const cards = D.offer('mix', 'shotgun', taken, L, luck);
          taken.push(cards[Math.floor(luck() * cards.length)].id);
        }
        entry.taken = { ids: taken, level: e.take };
      }
      if (e.drop) taken = null;
      if (e.end) break;
      if (e.up) {
        const ok = step(level + 1);
        entry.cards = got.slice(n0);
        if (!ok) break;
        before = [];
      } else before.push(entry);
    }
    return { log, own, level, tier, need, where, seen, got, used, before, taken };
  }
  const partsOf = (own, tier) => [...own.map((id) => D.find('shotgun', id)), ...(tier === 2 ? [C.FACTIONS[S.faction].effect] : [])];
  const groundOf = (tier) => (tier === 2 ? C.BASE.T2SHOT : BASE);
  function gunName(own, tier) {
    const a = own.map((id) => D.find('shotgun', id)),
      v = a.find((p) => p.kind === 'variant'),
      s = a.find((p) => p.kind === 'sub');
    return (s || v || { name: tier === 2 ? C.FACTIONS[S.faction].name + ' shotgun' : 'SP-70' }).name;
  }
  function bars(own, tier) {
    const g = R.build(groundOf(tier), partsOf(own, tier)),
      s = R.strength(g, PLAIN);
    return `<div class="sites">${SITE.map((k) => {
      const v = s[k],
        w = Math.min(50, (Math.abs(Math.log(v)) / Math.log(2.6)) * 50);
      return `<div><span>${R.SITES[k].n}<small>${R.SITES[k].m}</small></span><i><em class="${v >= 1 ? 'up' : 'dn'}" style="width:${w.toFixed(1)}%"></em></i><b>${v >= 0.995 && v < 1.005 ? 'same' : (v >= 1 ? '+' : '−') + Math.abs(Math.round((v - 1) * 100)) + '%'}</b></div>`;
    }).join('')}</div>`;
  }
  function gunPanel(P) {
    const own = P.own,
      tier = P.tier,
      parts = partsOf(own, tier),
      g = R.build(groundOf(tier), parts),
      v = parts.find((p) => p.kind === 'variant'),
      s = parts.find((p) => p.kind === 'sub'),
      last = parts.find((p) => p.kind === 'recipe'),
      dirs = s && ['side-barrels', 'rear-barrel'].includes(s.id);
    const pic =
      own.length || tier === 2
        ? W.shot(
            g,
            dirs
              ? 'around'
              : v && v.id === 'four-barrel'
                ? 'group'
                : tier === 2 && S.faction === 'empire'
                  ? 'wall'
                  : tier === 2 || (v && v.id === 'slug-gun')
                    ? 'line'
                    : 'plain',
            {
              fx: tier === 2 ? C.FACTIONS[S.faction].effect.id : '',
              runs: v && v.id === 'drum-automatic' ? [0, 4, 9] : [0],
              drum: v && v.id === 'drum-automatic',
              barrel: own.includes('short-barrel') ? 0.5 : own.includes('long-barrel') ? 1.25 : 0.85,
            },
          )
        : W.shot(PLAIN, 'plain');
    const place = Object.entries(C.PLACES)
      .filter(([k]) => k !== 'sight')
      .map(([k, n]) => {
        const c = parts.find((p) => p.place === k);
        return `<li class="${c ? 'on' : ''}"><small>${n}</small>${c ? c.name : 'plain'}</li>`;
      })
      .join('');
    return `<div class="pic">${pic}</div><div class="who"><span class="lvl" aria-label="Level ${P.level}">${P.level}</span><div><h3>${gunName(own, tier)}</h3><p class="soft">${tier === 2 ? 'Tier 2, ' + C.FACTIONS[S.faction].name + ': ' + C.FACTIONS[S.faction].word.toLowerCase() : 'Tier 1'}${last ? ', recipe: ' + last.name : ''}</p></div></div><ul class="places">${place}</ul><p class="lead">Next to a plain SP-70</p>${bars(own, tier)}`;
  }
  function card(c, P) {
    const own = P.own;
    if (c.none)
      return `<button class="card none" data-pick="none"><span class="ct"><b>Leave it</b></span><span>Keep the gun as it is.</span></button>`;
    const v = (own.map((id) => D.find('shotgun', id)).find((p) => p.kind === 'variant') || {}).id,
      r = read(c, v),
      parts = [...partsOf(own, P.tier), D.find('shotgun', c.id)],
      half = c.kind === 'amp' ? F.recipes.find((q) => q.need.includes(c.id) && q.need.some((n) => n !== c.id && own.includes(n))) : null;
    return `<button class="card ${c.kind}" data-pick="${c.id}"><span class="pic">${picture(parts[parts.length - 1], parts, groundOf(P.tier))}</span><span class="ct"><b>${c.name}</b><small>${c.kind === 'amp' ? C.PLACES[c.place] : kindName[c.kind]}</small></span><span class="pl">${r.play}</span>${gp(r)}${half ? `<span class="half">Finishes the recipe ${half.name}</span>` : ''}</button>`;
  }
  const took = (g) => `${gunName(g.ids, 1)}, level ${g.level}: ${g.ids.map((i) => D.find('shotgun', i).name).join(', ')}`;
  const tale = (list) =>
    list.length
      ? `<ol class="tale">${list.map((l) => `<li><b>${l.m}'</b><span>${l.t}${l.taken ? ` <em>${took(l.taken)}</em>` : ''}</span></li>`).join('')}</ol>`
      : '';
  function draw() {
    const P = play();
    S.picks = S.picks.slice(0, P.used);
    store.set('match', S);
    $('ways').innerHTML = Object.entries(WAYS)
      .map(([k, [n]]) => `<button data-way="${k}" aria-pressed="${k === S.way}">${n}</button>`)
      .join('');
    $('way-say').textContent = WAYS[S.way][1];
    $('faction').value = S.faction;
    if (P.need) {
      const n = P.need.cards.length;
      $('now').innerHTML =
        `${tale(P.before)}<p class="min">Minute ${P.where[0]}</p><p class="ev">${P.where[1]}</p><p class="lead">${P.need.why === 'Hidden recipe' ? 'Two of your picks fit together. A hidden recipe:' : P.need.why + ': pick one of ' + (n === 3 ? 'three' : n)}</p>`;
      $('deal').innerHTML = P.need.cards.map((c) => card(c, P)).join('');
      $('deal').className = 'deal n' + n;
    } else {
      const rec = P.got.filter((i) => F.recipes.some((r) => r.id === i)).length;
      $('now').innerHTML =
        `${tale(P.before)}<p class="min">Minute 35</p><p class="ev">The match is over. You picked ${P.got.length} cards for your shotgun${rec ? ', a recipe among them,' : ''} and saw ${P.seen.size} different ones. The next match starts at level 1 again.</p><p class="lead">Now play the same match in another way</p>`;
      $('deal').className = 'deal end';
      $('deal').innerHTML = Object.entries(WAYS)
        .filter(([k]) => k !== S.way)
        .map(([k, [n, t]]) => `<button class="card way" data-way="${k}"><span class="ct"><b>${n}</b></span><span>${t}</span></button>`)
        .join('');
    }
    $('gun').innerHTML = gunPanel(P);
    $('redraw').hidden = !(P.need && P.need.redraw);
    $('undo').disabled = !P.used;
    $('auto').disabled = !P.need;
    $('log').innerHTML = P.log
      .map(
        (l) =>
          `<li><b>${l.m}'</b><span>${l.t}${l.cards.length ? ` <em>${l.cards.map((i) => D.find('shotgun', i).name).join(', ')}</em>` : ''}${l.taken ? ` <em>${took(l.taken)}</em>` : ''}</span></li>`,
      )
      .join('');
  }
  document.addEventListener('click', (e) => {
    const w = e.target.closest('[data-way]');
    if (w) {
      S.way = w.dataset.way;
      S.picks = [];
      draw();
      if (w.classList.contains('card')) $('match').scrollIntoView();
      return;
    }
    const p = e.target.closest('[data-pick]');
    if (p) {
      S.picks.push(p.dataset.pick);
      draw();
      const f = $('deal').querySelector('button');
      if (f && e.detail === 0) f.focus();
      return;
    }
    const o = e.target.closest('[data-on]');
    if (o) {
      onV = o.dataset.on;
      amps();
    }
  });
  $('redraw').onclick = () => {
    S.picks.push('~');
    draw();
  };
  $('undo').onclick = () => {
    S.picks.pop();
    draw();
  };
  $('again').onclick = () => {
    S.picks = [];
    draw();
  };
  $('fresh').onclick = () => {
    S.seed = (S.seed * 31 + 17) % 99991;
    S.picks = [];
    draw();
  };
  $('auto').onclick = () => {
    const r = R.rng(S.seed + S.picks.length);
    for (let i = 0; i < 40; i++) {
      const P = play();
      if (!P.need) break;
      const c = P.need.cards.filter((x) => !x.none);
      S.picks.push(c[Math.floor(r() * c.length)].id);
    }
    draw();
  };
  $('faction').onchange = (e) => {
    S.faction = e.target.value;
    draw();
  };
  {
    const L = X.luck,
      row = (n, a, t) => `<tr><td><b>${n}</b></td>${a.map((v, i) => `<td class="${i === 2 ? 'mine' : ''}">${t(v)}</td>`).join('')}</tr>`,
      q = ['tree', 'draft', 'mix'],
      p = (v) => `<span class="meter"><i style="width:${pc(v)}%"></i></span>${pc(v)}%`;
    $('three').innerHTML = `<thead><tr><th></th><th>Fixed tree</th><th>Pure draft</th><th>The mix</th></tr></thead><tbody>${row(
      'You get the variant you want at level 3',
      q.map((k) => L[k].variantByLevel3),
      p,
    )}${row(
      'You also get its sub-variant',
      q.map((k) => L[k].sub),
      p,
    )}${row('Finished guns that can happen', [81, 'over 4,000', X.n.toLocaleString('en')], (v) => v)}${row('What can go wrong', ['Everybody follows the same guide after a week', 'One match in three your variant never comes', 'You may wait for one certain amp: you see it in 3 guns out of 10'], (v) => v)}</tbody>`;
  }

  // ---------- every card
  function ideas(c) {
    return c.from ? `<div><dt>From</dt><dd>${c.from.length} idea${c.from.length > 1 ? 's' : ''} in the library: ${c.from.join(', ')}</dd></div>` : '';
  }
  function article(c, parts, opt = {}) {
    const v = (parts.find((p) => p.kind === 'variant') || {}).id,
      r = read(c, c.kind === 'amp' ? v : null),
      nums = numbers(c, parts, opt.ground);
    return `<article class="idea">${opt.nopic ? '' : `<div class="pic">${picture(c, parts, opt.ground)}</div>`}<div class="body"><h4>${c.name}${c.place && opt.place ? `<small>${C.PLACES[c.place]}</small>` : ''}</h4>${c.need ? `<p class="need">${c.need.map((n) => D.find('shotgun', n).name).join(' + ')}</p>` : ''}<p>${r.play}</p>${gp(r)}<details><summary>Numbers, look and sound</summary><dl>${nums ? `<div><dt>Changes</dt><dd>${nums}</dd></div>` : ''}${
      opt.ground
        ? ''
        : `<div><dt>Measured</dt><dd>${siteWords(
            parts,
            parts.filter((p) => p !== c),
          )}</dd></div>`
    }${c.see ? `<div><dt>You see</dt><dd>${c.see}</dd></div><div><dt>You hear</dt><dd>${c.hear}</dd></div>` : ''}${c.build ? `<div><dt>To build</dt><dd>${c.build.join(', ')}</dd></div>` : ''}${ideas(c)}</dl></details></div></article>`;
  }
  $('variants').innerHTML = F.variants.map((v) => article(v, [v])).join('');
  $('subs').innerHTML = F.variants
    .map((v) => `<h4 class="of">${v.name}</h4><div class="grid three">${F.subs[v.id].map((s) => article(s, [v, s])).join('')}</div>`)
    .join('');
  let onV = '';
  function amps() {
    const v = F.variants.find((x) => x.id === onV);
    $('on').innerHTML = [['', 'Plain gun'], ...F.variants.map((x) => [x.id, x.name])]
      .map(([k, n]) => `<button data-on="${k}" aria-pressed="${k === onV}">${n}</button>`)
      .join('');
    $('amps').innerHTML = F.amps.map((a) => article(a, v ? [v, a] : [a], { place: 1 })).join('');
  }
  $('recipes').innerHTML = F.recipes.map((r) => article(r, [...r.need.map((n) => D.find('shotgun', n)), r])).join('');
  {
    const list = [
      ['Buckshot', '8 pellets, 13 damage each', 'The plain shell. Kills a healthy enemy with one shell up to 5 m', 'Level 1'],
      ['Slug', 'One of 72 damage', 'Two kill up to 12 m, and it loses to the rifle from 15 m', 'The Slug gun, level 3'],
      ...F.amps
        .filter((a) => a.place === 'load')
        .map((a) => [a.name, numbers(a, [a]), a.gain + '. Price: ' + a.price[0].toLowerCase() + a.price.slice(1), 'Amp, level 2 or 4']),
    ];
    $('ammo').innerHTML =
      `<thead><tr><th>Shell</th><th>Numbers</th><th>What it does</th><th>You get it at</th></tr></thead><tbody>${list.map((r) => `<tr>${r.map((c, i) => `<td>${i ? c : `<b>${c}</b>`}</td>`).join('')}</tr>`).join('')}</tbody>`;
  }
  $('factions').innerHTML = Object.entries(C.FACTIONS)
    .map(([k, f]) => {
      const cells = [null, ...F.variants]
        .map((v) => {
          const e = f.effect,
            r = v ? read(e, v.id) : e,
            parts = v ? [v, e] : [e],
            stage =
              k === 'empire'
                ? 'wall'
                : k === 'allies' && !v
                  ? 'line'
                  : (v && v.id === 'slug-gun' && k === 'allies') || (v && v.id === 'drum-automatic')
                    ? 'line'
                    : 'group';
          return `<div><div class="pic">${W.shot(R.build(C.BASE.T2SHOT, parts), stage, { fx: e.id, runs: v && v.id === 'drum-automatic' && k !== 'soviets' ? [0, 4] : [0], drum: v && v.id === 'drum-automatic', label: f.name + ' shotgun, ' + (v ? v.name : 'plain') })}</div><h5>${v ? v.name : 'Plain'}</h5>${gp(r)}</div>`;
        })
        .join('');
      return `<section class="fac ${k}"><h4>${f.name}<small>${f.word}</small></h4><p>${f.effect.play}</p><div class="four">${cells}</div></section>`;
    })
    .join('');
  // does it hold
  {
    $('hold-a').textContent = `All ${X.n.toLocaleString('en')} finished Tier 1 shotguns, next to the plain one`;
    const m = Math.max(...X.bins.map((b) => b[1])),
      lo = X.bins[0][0],
      hi = X.bins[X.bins.length - 1][0] + 0.05,
      at = (v) => (((v - lo) / (hi - lo)) * 100).toFixed(1);
    $('hist').innerHTML =
      `<div class="hist"><div class="cols">${X.bins.map((b) => `<i style="height:${((b[1] / m) * 100).toFixed(1)}%" title="${b[1]} guns between ${Math.round((b[0] - 1) * 100)}% and ${Math.round((b[0] - 0.95) * 100)}%"></i>`).join('')}</div><span class="mark" style="left:${at(1)}%"><b>plain gun</b></span><span class="mark t2" style="left:${at(X.t2)}%"><b>fresh Tier 2</b></span></div><div class="ax"><span>−15%</span><span>+50%</span></div><p class="soft">The middle one is ${Math.round((X.q.mid - 1) * 100)}% stronger than the plain gun, and eight in ten lie between +${Math.round((X.q.p10 - 1) * 100)}% and +${Math.round((X.q.p90 - 1) * 100)}%. A fresh Tier 2 shotgun starts at +${Math.round((X.t2 - 1) * 100)}%, and only ${Math.round(X.above * 100)} in 100 finished Tier 1 guns get past that.</p>`;
    const best = X.dist.map((_, i) => Math.min(...X.ttk.map((r) => r[1][i])));
    $('ttk').innerHTML =
      `<thead><tr><th class="name">Gun</th>${X.dist.map((d) => `<th>${d} m</th>`).join('')}</tr></thead><tbody>${X.ttk.map(([n, a]) => `<tr><th class="name">${n}</th>${a.map((v, i) => `<td class="${v === best[i] ? 'win' : ''}">${v.toFixed(1)}</td>`).join('')}</tr>`).join('')}</tbody>`;
    $('checks').innerHTML = [
      `No gun with a variant kills a healthy enemy with one pull: ${X.checks.one} of ${X.n.toLocaleString('en')}.`,
      `From 18 m on the plain AMK-9 beats every finished shotgun: ${X.checks.far} exceptions.`,
      `The heaviest pull draws ${X.checks.maxLines} lines, to keep it cheap for 48 players.`,
      "No card changes the damage type, so none hurts a Tier 2 vehicle. The Empire's energy doesn't either. Breaker shells work on buildings and turrets only.",
      'No card freezes or stuns. Cold slows down by a quarter at most.',
      'Nothing hangs above an enemy. You hear and see the level in the shot itself.',
    ]
      .map((t) => `<li>${t}</li>`)
      .join('');
  }

  // ---------- the Empire's energy
  {
    const E = C.ENERGY,
      smg = C.BASE.TYPE69,
      g = R.build(smg, [E]),
      slug = F.variants.find((v) => v.id === 'slug-gun'),
      art = (name, gun, stage, fx, text) =>
        `<div><div class="pic">${W.shot(gun, stage, { fx, label: name })}</div><h5>${name}</h5><p>${text}</p></div>`,
      even = Math.abs(R.strength(g, R.build(smg, [])).all - 1) < 0.02,
      // vehicles have no health in the docs yet; 400 fits the three anti-tank hits of 100 proposed for the Hornet in Q111
      rounds = (type) => Math.ceil(400 / (smg.dmg * E.shares[type][1])),
      secs = (type) => {
        const n = rounds(type);
        return Math.round((n - 1) * smg.beat + Math.floor((n - 1) / smg.mag) * smg.swap);
      };
    $('energy-lead').textContent =
      `The Empire's SMG fires energy from Tier 2 on. Its shotgun and rifle keep the arrows. An SMG that bounces would fill the street with lines, and every bounce costs the server one more check.`;
    $('energy-pics').innerHTML =
      art('Energy, Empire SMG', g, 'line', 'energy', 'Thick plum pulses with rings. It stops at the first thing it hits.') +
      art('Arrows, Empire shotgun', R.build(C.BASE.T2SHOT, [C.FACTIONS.empire.effect]), 'wall', 'bounce', 'Thin plum lines that bounce off walls.') +
      art(
        'Prism, Allies',
        R.build(C.BASE.T2SHOT, [slug, C.FACTIONS.allies.effect]),
        'line',
        'cold-prism',
        'One straight blue line that always splits in three.',
      ) +
      `<div class="say"><h5>How it sounds</h5><p>${E.hear}.</p><h5>In Unreal</h5><p>One new name in your list of damage types, and one new row in the damage table. The Hornet's held beam could use it too.</p></div>`;
    $('shares').innerHTML = `<thead><tr><th></th><th>Soldier</th><th>Tier 1 vehicle</th><th>Tier 2 vehicle</th></tr></thead><tbody>${Object.entries(
      E.shares,
    )
      .map(
        ([n, v]) =>
          `<tr class="${n === 'Energy' ? 'mine' : ''}"><td><b>${n === 'AntiTank' ? 'Anti-tank' : n}</b></td>${v.map((x) => `<td>${pc(x)}%</td>`).join('')}</tr>`,
      )
      .join('')}</tbody>`;
    $('energy-rules').innerHTML = [
      `<b>Against soldiers it is ${even ? 'as strong as' : 'not even with'} bullets.</b> Every hit is a tenth weaker, but the cone is a fifth narrower.`,
      `<b>Against a Tier 1 vehicle it helps, and the anti-tank rifle stays better.</b> One SMG needs about ${secs('Energy')} seconds with energy and ${secs('Bullet')} with bullets for 400 health, my guess for the Hornet. The anti-tank rifle needs about 6.`,
      '<b>Nothing against Tier 2 vehicles.</b> Your rule stays: there you need anti-tank.',
      '<b>Buildings take it like bullets.</b> Your repo has no damage numbers for buildings yet.',
      '<b>It never bounces and never splits.</b> So nobody mistakes it for an arrow or for the prism, also without seeing the colour.',
    ]
      .map((t) => `<li>${t}</li>`)
      .join('');
  }

  // ---------- SMG and rifle
  $('fam').innerHTML = [
    [
      'smg',
      C.BASE.TYPE69,
      'SMG',
      'TYPE-69',
      'Strong up close and on the move, all over the place past 10 m. Its 13 rounds are enough for one enemy and a half, so many cards play with that.',
    ],
    [
      'rifle',
      C.BASE.AMK9,
      'Rifle',
      'AMK-9',
      'Wins from about 13 m on. It has one round, so its Magazine place becomes a Sight, and the cards play with the wait between two shots.',
    ],
  ]
    .map(([k, b, n, gun, say]) => {
      const q = C.FAMILY[k],
        shotOf = (v) =>
          ['long-drum', 'burst-smg', 'two-round-rifle'].includes(v.id)
            ? W.time(R.build(b, [v]), R.build(b, []), '', k === 'smg' ? 8 : 12)
            : W.shot(R.build(b, [v]), v.id === 'piercing-rifle' ? 'line' : 'plain', { label: v.name });
      return `<section class="famy"><h3>${n}: ${gun}</h3><p>${say}</p><h4 class="of">Three variants, with two sub-variants each</h4><div class="grid three">${q.variants.map((v) => `<article class="idea"><div class="pic">${shotOf(v)}</div><div class="body"><h4>${v.name}</h4><p>${v.play}</p>${gp(v)}<dl class="mini">${q.subs[v.id].map((s) => `<div><dt>${s.name}</dt><dd>${s.gain}. <span class="soft">Price: ${s.price[0].toLowerCase() + s.price.slice(1)}.</span></dd></div>`).join('')}</dl></div></article>`).join('')}</div><div class="two"><div><h4 class="of">Eight amps</h4><table class="stack"><thead><tr><th>Amp</th><th>Gain</th><th>Price</th></tr></thead><tbody>${q.amps.map((a) => `<tr><td><b>${a.name}</b> <span class="soft">${C.PLACES[a.place]}</span></td><td>${a.gain}</td><td>${a.price}</td></tr>`).join('')}</tbody></table></div><div><h4 class="of">Recipes</h4><dl class="mini">${q.recipes.map((r) => `<div><dt>${r.name}</dt><dd><span class="need">${r.need.map((i) => D.find(k, i).name).join(' + ')}</span> ${r.gain}. <span class="soft">Price: ${r.price[0].toLowerCase() + r.price.slice(1)}.</span></dd></div>`).join('')}</dl><h4 class="of">Faction effects, from Tier 2</h4><dl class="mini">${Object.entries(
        C.FACTION_OUTLINE[k],
      )
        .map(([f, t]) => `<div><dt>${C.FACTIONS[f].name}</dt><dd>${t}</dd></div>`)
        .join('')}</dl></div></div></section>`;
    })
    .join('');

  // ---------- luck
  {
    const L = X.luck,
      bar = (n, v, c = '') => `<div class="hb ${c}"><span>${n}</span><i><em style="width:${v}%"></em></i><b>${Math.round(v)}</b></div>`;
    $('luck-lead').textContent =
      `Your advisor's rule holds up. Equal cards still leave a little luck, because some cards fit together better than others. But as soon as rare cards are stronger, the gap grows about twice as fast.`;
    $('lucky').innerHTML =
      bar('No luck at all', 50) +
      bar('The mix, with one redraw', L.reroll.win * 100, 'mine') +
      bar('The mix', L.equal.win * 100, 'mine') +
      bar('Rare cards 2 or 4 times as strong', L.rarity.win * 100) +
      bar('The same, but you get no choice', L.rarityAll.win * 100);
    $('luckrules').innerHTML = [
      '<b>All cards of one level are worth the same.</b> No colours, no rare cards.',
      '<b>Three cards from three different places</b> on the gun, so a draw never shows the same idea twice.',
      '<b>Only cards that fit.</b> A full place is never offered again.',
      `<b>The missing half of a recipe comes three times as often.</b> Then ${pc(L.recipe[3])} in 100 players who go for a recipe get one. Without that help it is ${pc(L.recipe[1])}.`,
      '<b>One free redraw for each kind of gun.</b>',
      '<b>A recipe is a trick, not power.</b>',
    ]
      .map((t) => `<li>${t}</li>`)
      .join('');
    const pvp = [
      [
        'Overwatch 2',
        'Two steps in a match, one of two fixed cards. Everybody with that hero sees the same two.',
        'https://overwatch.blizzard.com/en-us/news/patch-notes/live/2025/2',
      ],
      [
        'Omega Strikers',
        'Eight open cards for all six players after each set. The best player takes first.',
        'https://www.highgroundgaming.com/omega-strikers-best-awakenings/',
      ],
      [
        'Skillshot City',
        'Two random cards at every level. Rare cards used to give up to four levels at once. In 2025 that was taken out, and now every special card gives two.',
        'https://steamdb.info/patchnotes/18883135',
      ],
      ['ROUNDS', 'Only the loser of a round takes a card, one of five.', 'https://rounds.fandom.com/wiki/Rounds'],
      [
        'Deadlock',
        'No luck. You buy from one shop, and the side that is behind earns up to 30% more.',
        'https://github.com/SteamDatabase/GameTracking-Deadlock/blob/master/game/citadel/pak01_dir/scripts/heroes.vdata',
      ],
      [
        'Fortnite',
        'Luck decides which guns lie on the ground, but the ladder is flat: the best rifle does 1.2 times the damage of the worst.',
        'https://fortnite.gg/weapons/weapon/assault-rifle?mode=battle-royale',
      ],
      [
        'Apex Legends',
        'A gun with every best part does the same damage per hit as a plain one. It only fires, loads and holds a bit better.',
        'https://apexlegends.wiki.gg/wiki/Arenas',
      ],
      [
        'Splatoon 3',
        'Random chips exist only against machines. In matches between people nothing on the gun grows.',
        'https://splatoonwiki.org/wiki/Side_Order',
      ],
    ];
    $('pvp').innerHTML =
      `<thead><tr><th>Game</th><th>How it does it</th></tr></thead><tbody>${pvp.map(([n, t, u]) => `<tr><td><a href="${u}">${n}</a></td><td>${t}</td></tr>`).join('')}</tbody>`;
  }

  // ---------- pace
  const M = X.pace.modes,
    OWN = M.player,
    GUNS = [
      ['Your main gun', 'a'],
      ['Your second kind', 'b'],
      ['Your third kind', 'c'],
    ],
    MODE = [
      ['player', 'In the player (your choice)'],
      ['gun', 'In the gun'],
      ['both', 'In the gun, with a head start'],
    ],
    GR = [
      ['weak', 'Weak player', 'one of the five weakest of 48'],
      ['average', 'Average player', 'around the middle'],
      ['strong', 'Strong player', 'one of the five strongest'],
    ],
    at = (g, i) => Math.round(OWN[g].at[i]);
  $('pace-lead').innerHTML =
    `An average player falls about ${Math.round(OWN.average.deaths)} times, but every kind of gun keeps its track. The first variant comes around minute ${at('average', 1)} and the main gun is finished around minute ${at('average', 3)}. A strong player is there at minute ${at('strong', 3)}, a weak one at minute ${at('weak', 3)}, so nobody is left out.`;
  $('key').innerHTML = GUNS.map(([n, c]) => `<span class="${c}"><i></i>${n}</span>`).join('');
  function lines() {
    $('lines').innerHTML = GR.map(
      ([g, n, s], i) => `<figure><figcaption><b>${n}</b><small>${s}</small></figcaption><div class="plot" data-g="${g}"></div></figure>`,
    ).join('');
    document.querySelectorAll('.plot').forEach((el) => {
      const w = Math.max(220, el.clientWidth),
        h = 190,
        l = 20,
        b = 22,
        Px = (m) => l + ((w - l - 6) * m) / 34,
        Py = (v) => h - b - ((v - 1) / 4) * (h - b - 10),
        g = el.dataset.g;
      el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Average level of each kind of gun per minute">${[1, 2, 3, 4, 5].map((v) => `<path class="${v === 3 ? 'fork' : 'grid-l'}" d="M${l} ${Py(v)}H${w - 6}"/><text x="2" y="${Py(v) + 4}">${v}</text>`).join('')}<text x="${w - 8}" y="${Py(3) - 5}" text-anchor="end">variant</text>${[1, 10, 20, 30].map((m) => `<text x="${Px(m - 1)}" y="${h - 5}" text-anchor="middle">${m === 1 ? '1' : m + "'"}</text>`).join('')}${GUNS.map(([, c], k) => `<path class="ln ${c}" d="${OWN[g].own.map((v, m) => (m ? 'L' : 'M') + Px(m).toFixed(1) + ' ' + Py(v[k]).toFixed(1)).join('')}"/>`).join('')}<path class="hair" d=""/></svg><div class="tip" hidden></div>`;
      const svg = el.firstChild,
        tip = el.lastChild,
        move = (e) => {
          const r = svg.getBoundingClientRect(),
            m = Math.max(0, Math.min(34, Math.round(((e.clientX - r.left - l) / (w - l - 6)) * 34)));
          svg.querySelector('.hair').setAttribute('d', `M${Px(m)} 8V${h - b}`);
          tip.hidden = false;
          tip.style.left = Math.min(w - 190, Math.max(0, Px(m) - 90)) + 'px';
          tip.innerHTML = `<b>Minute ${m + 1}</b>${GUNS.map(([n, c], k) => `<span class="${c}"><i></i>${n} <b>${OWN[g].own[m][k].toFixed(1)}</b></span>`).join('')}`;
        };
      svg.onpointermove = move;
      svg.onpointerdown = move;
      svg.onpointerleave = () => {
        tip.hidden = true;
        svg.querySelector('.hair').setAttribute('d', '');
      };
    });
  }
  {
    let w0 = 0;
    const seen = new ResizeObserver(([e]) => {
      const w = Math.round(e.contentRect.width);
      if (w !== w0) {
        w0 = w;
        lines();
      }
    });
    seen.observe($('lines'));
  }
  {
    const row = (n, f) => `<tr><td><b>${n}</b></td>${GR.map(([g]) => `<td>${f(OWN[g], g)}</td>`).join('')}</tr>`,
      kd = (x) => Math.round(x.kills) + '–' + Math.round(x.deaths);
    $('pacetable').innerHTML = `<thead><tr><th></th>${GR.map(([, n]) => `<th>${n}</th>`).join('')}</tr></thead><tbody>${[
      ['First amp', (x, g) => 'minute ' + at(g, 0)],
      ['Variant', (x, g) => 'minute ' + at(g, 1)],
      ['Second amp', (x, g) => 'minute ' + at(g, 2)],
      ['Sub-variant', (x, g) => 'minute ' + at(g, 3)],
      ['Cards you pick in a match', (x) => Math.round(x.picks)],
      ['Time with a variant in your hands', (x) => pc(x.forked) + '%'],
      ['Better guns you take from others', (x) => Math.round(x.looted)],
      ['Kills and deaths', kd],
    ]
      .map(([n, f]) => row(n, f))
      .join('')}</tbody>`;
    const tri = (k, f) => GR.map(([g]) => f(M[k][g])).join(' / ');
    $('waystable').innerHTML = `<thead><tr><th>Weak / average / strong</th>${MODE.map(([, n]) => `<th>${n}</th>`).join('')}</tr></thead><tbody>${[
      ['Time with a variant in your hands', (x) => pc(x.forked) + '%'],
      ['Time with a finished gun', (x) => pc(x.five) + '%'],
      ['Cards you pick in a match', (x) => Math.round(x.picks)],
      ['Kills and deaths', kd],
    ]
      .map(([n, f]) => `<tr><td><b>${n}</b></td>${MODE.map(([k]) => `<td>${tri(k, f)}</td>`).join('')}</tr>`)
      .join('')}</tbody>`;
    const need = MATCH.MODES.player.need,
      Y = X.pace.sure,
      s = X.pace.speed,
      span = (i, g = 'average') => {
        const v = Object.values(Y).map((x) => x[g].at[i]);
        return `minute ${Math.round(Math.min(...v))} and ${Math.round(Math.max(...v))}`;
      };
    $('xp').innerHTML = `<thead><tr><th>Points you get</th><th>For</th></tr></thead><tbody>${[
      ['1', 'each damage'],
      ['50', 'the last hit'],
      ['25', "each level the enemy's gun was higher than yours"],
      ['about 45', 'a minute of work on an objective'],
      ['double', 'a kind of gun that is behind your best one'],
    ]
      .map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`)
      .join('')}</tbody>`;
    $('need').innerHTML =
      `You reach level 2 at ${need[2]} points, level 3 at ${need[3]}, level 4 at ${need[4].toLocaleString('en')} and level 5 at ${need[5].toLocaleString('en')}. Points go to the kind of gun you hold.`;
    $('sure').innerHTML = [
      `I changed ${Object.keys(Y).length} guesses one by one, such as more fights, no looting, or never switching guns. The average player got the variant between ${span(1)}, and the finished gun between ${span(3)}.`,
      `Speed is the dial to turn. Levels that cost 40% less finish the main gun around minute ${Math.round(s['player0.6'].average.at[3])}, levels that cost 60% more around minute ${Math.round(s['player1.6'].average.at[3])}.`,
      `Your level on the dropped gun is safe to keep. A weak player takes ${Math.round(OWN.weak.looted)} better guns in a match instead of ${Math.round(s.bare.weak.looted)}, and the strong player stands at ${kd(OWN.strong)} either way.`,
      `Levels hardly change who wins. Without any levels the strong player stands at ${kd(M.none.strong)}.`,
    ]
      .map((t) => `<li>${t}</li>`)
      .join('');
    if (kd(OWN.strong) !== kd(s.bare.strong))
      console.warn('the strong player does not stand the same with and without a level on the dropped gun', kd(s.bare.strong));
  }

  // ---------- the four questions
  $('qs').innerHTML = [
    [
      'Where does a level live?',
      'Your Unreal rule left it on the dropped gun, your browser game kept it with the player.',
      [
        [
          'In the gun',
          'Every life starts at level 1, and the gun you drop keeps its level.',
          `A finished gun on the street is a real prize, and you pick about ${Math.round(M.gun.average.picks)} cards in a match.`,
          `A weak player holds a variant only ${pc(M.gun.weak.forked)}% of the time, an average one ${pc(M.gun.average.forked)}%.`,
        ],
        [
          'In the player',
          'Every kind of gun has its own track. It survives death and switching, and starts again with the next match. The gun you drop also keeps your level, for whoever takes it, until they fall.',
          `Even a weak player holds a variant ${pc(M.player.weak.forked)}% of the time, and you never lose what you picked.`,
          `You pick about ${Math.round(M.player.average.picks)} cards in a match instead of ${Math.round(M.gun.average.picks)}, and you play one build for each kind of gun.`,
        ],
        [
          'In the gun, with a head start',
          'The gun keeps its level when it drops. Your next gun of that kind starts at level 2 once you had a variant, and at level 3 once you had a finished one.',
          `A weak player holds a variant ${pc(M.both.weak.forked)}% of the time, an average one ${pc(M.both.average.forked)}%. You pick about ${Math.round(M.both.average.picks)} cards, and a dropped gun is still a prize.`,
          'One more rule to explain, but one line at the terminal does it.',
        ],
      ],
      1,
      1,
    ],
    [
      'Do Tier 1 guns get faction ammo?',
      'They are the same for everybody now, as the safety net against one gun that beats all.',
      [
        [
          'No, faction effects start at Tier 2',
          'Tier 1 stays the same for all three sides.',
          'You learn one set of cards, and a looted Tier 2 gun stays a prize.',
          'Before Tier 2 the sides differ only in their soldiers and vehicles.',
        ],
        [
          'Yes, as the last level',
          "The level 5 sub-variant would be replaced by your side's ammo.",
          `Sides feel different before Tier 2, but only once a gun is finished, around minute ${at('average', 3)}.`,
          "All nine sub-variants go, and one side's ammo can become the best Tier 1 gun. Then your safety net is gone.",
        ],
      ],
      0,
      1,
    ],
    [
      'What is the Empire\'s "energy"?',
      'You called it energy once. The decision says psionics and arrows that bounce.',
      [
        [
          'It is how psionic shots look',
          'Arrows with a plum glow that bounce off walls.',
          'One theme, one effect to learn, and it matches your decision.',
          'The word energy never appears in the game.',
        ],
        [
          'It is a third kind of damage',
          "Energy beams next to the arrows. The Empire's SMG fires them from Tier 2 on.",
          'More variety for the Empire, and an SMG that helps against Tier 1 vehicles.',
          "It needs its own row in the damage table, and a look that differs from the Allies' prism. Both are worked out above, under the faction effects.",
        ],
      ],
      1,
      1,
    ],
    [
      'When is a variant really another gun?',
      'Levels used to make a gun only better. Now they may split.',
      [
        [
          'It passes three tests',
          'Same distance: it still wins where its family wins. Same hands: the same hold and outline from above. Same damage: bullets stay bullets.',
          'If all three are true, it is a variant: base row plus parts. If one is false, it is a new gun with its own row and price.',
          'A few wild ideas must wait and become a gun of their own.',
        ],
        [
          'Only when it gets too strong',
          'A shotgun may become a grenade launcher at level 5, as long as a fresh Tier 2 gun beats it.',
          'More wow.',
          'From above you no longer always know what is coming at you.',
        ],
      ],
      0,
      1,
    ],
  ]
    .map(
      ([q, s, o, best, chosen], i) =>
        `<section class="q"><h3>${q}</h3><p>${s}</p><div class="opts n${o.length}">${o.map(([n, t, a, b], j) => `<div class="${j === best ? 'best' : ''}"><h4>${n}${j === best ? `<small>${chosen ? 'your choice' : 'my advice'}</small>` : ''}</h4><p>${t}</p><div class="gp"><b class="up" aria-label="Gain">+</b><span>${a}</span><b class="dn" aria-label="Price">−</b><span>${b}</span></div></div>`).join('')}</div>${i === 3 ? `<p><b>All ${X.tests.n} variants and sub-variants on this page went through your tests, and ${X.tests.pass === X.tests.n ? 'all of them' : X.tests.pass} pass.</b> The SMG's long drum failed at first, because it beat the rifle up to 17 m. Its cone is wider now, so it stops at 14 m. The slug gun and the four-barrel sit right at the edge: they take ${X.tests.slug} m from the rifle, and ${X.tests.border} m is the most I allow. That number is my guess. The outline is my judgement too, until the models are there.</p><p class="soft">How strong may it get? A finished Tier 1 shotgun is about ${Math.round((X.q.mid - 1) * 100)}% better than a plain one. A fresh Tier 2 shotgun starts at ${Math.round((X.t2 - 1) * 100)}% better, and it levels too. So Tier 2 stays worth buying.</p>` : ''}</section>`,
    )
    .join('');

  // ---------- words
  $('layers').innerHTML = [
    ['Family', 'Shotgun, SMG, rifle. It decides the distance where you win.'],
    ['Base gun', 'Level 1. The SP-70 pump for now, and the double barrel once you bring it back.'],
    [
      'Amp',
      'A small step, one of three. Every amp belongs to one of six places: barrel, magazine, reload, trigger, load, stock. New: this is what keeps two amps from clashing.',
    ],
    ['Variant', 'The split at level 3. Sawed-off is an amp now. It is a small change, and as an amp it goes with all three variants.'],
    [
      'Sub-variant',
      'A twist inside one variant, at level 5. Barrels on several sides moved here, because they only make sense on a gun that already has four.',
    ],
    ['Ammo', 'No layer any more, but the Load place. Slug is the exception: it changes the whole gun, so it is a variant.'],
    ['A gun of its own', 'What fails one of your three tests: distance, outline or damage type. It gets its own row and its own price.'],
    ['Track', 'Everything you picked for one kind of gun. It stays with you until the match ends, also when you fall or switch.'],
    ['Faction effect', 'Part of the gun you buy or loot from Tier 2 up, never a card.'],
    ['Recipe', 'Two picks unlock a hidden third.'],
  ]
    .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`)
    .join('');
  $('amp-name').innerHTML =
    `<p>Yes, keep it. In ARC Raiders "Amplification" is the last step of 15 guns, after level IV. It has its own page, button and list of perks (<a href="https://arcraiders.wiki/wiki/Amplification">wiki</a>). Ours is the smallest step, so nobody mixes them up, as long as the game never writes "Amplification" or "amplify".</p><p>One thing to know: "amp" also sounds like electricity, and that is the Soviets' theme.</p>`;
  $('breaks').innerHTML = [
    '<b>Both barrels at once.</b> The best moment a double barrel can have. It breaks your rule that one shell never kills with it, unless both together stay under 100.',
    '<b>A shell that cracks light armour.</b> People will ask for it. It breaks the rule that Tier 2 vehicles take no normal bullets. By your third test it would be a gun of its own.',
    '<b>Cold that freezes.</b> Clear to see from above, but the one who stands still has no fun. That is why ours only slows down.',
  ]
    .map((t) => `<li>${t}</li>`)
    .join('');
  $('guess').innerHTML = [
    'Numbers of the SP-70, TYPE-69 and AMK-9 come from your repo. Everything the cards do to them is my proposal.',
    'Six kinds of fights count: room, doorway, street, group, a long row of enemies, and being surrounded. How much each one counts is my guess.',
    'Half of the enemies are already hurt, and half of the fights start with a half-empty gun.',
    'A soldier is 70 cm wide, needs 0.4 seconds to react and 0.2 seconds for a quarter turn. All shots are aimed right.',
  ]
    .map((t) => `<li>${t}</li>`)
    .join('');
  $('guess2').innerHTML = [
    "Pushes, slowing down, bounces, piercing and extra damage to buildings can't be measured in a duel. I judged those by hand, and the firing range in stage 3 has to test them.",
    'In the match an average player dies about 20 times, falls out for 10 seconds and walks for 14. You buy your favourite kind of gun 7 times out of 10. Tier 2 opens at minute 14.',
    'A Tier 2 shotgun goes on with the track of your Tier 1 shotgun. That is how I read the rule of your browser game, that progress belongs to the kind of gun.',
    "The double barrel can't have a drum, so it needs its own third variant when it comes back.",
    'What a line of a shot costs the server is an estimate from your two measurements.',
  ]
    .map((t) => `<li>${t}</li>`)
    .join('');
  amps();
  draw();
  // on a phone a table becomes a list, so every value carries the name of its column
  document.querySelectorAll('table.stack').forEach((t) => {
    const h = [...t.querySelectorAll('thead th')].map((x) => x.textContent);
    t.querySelectorAll('tbody tr').forEach((r) =>
      [...r.children].forEach((d, i) => {
        if (i && h[i] && d.colSpan === 1 && h.length > 2) d.dataset.l = h[i];
      }),
    );
  });
}
