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
  const gunOf = (code) => P.decode(code),
    nameOf = (id) => esc(P.get(id).name),
    see = (code) => `<button type="button" class="see" data-go="${esc(code)}">See it fire</button>`,
    keyOf = (ids) => `${at.family}-${at.side}:${ids.join('+')}`;
  const gunCell = (code) => {
    const g = gunOf(code);
    return `<b>${esc(P.name(g))}</b><small>${P.partsOf(g)
      .map((p) => esc(p.name))
      .join(', ')}</small>`;
  };
  const table = (head, rows, empty) =>
    rows.length
      ? `<div class="scroll"><table class="tbl"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td data-l="${esc(head[i])}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      : `<p class="none">${empty}</p>`;
  const rest = (n, shown, what) => (n > shown ? `<p class="say">The first ${shown} of ${n} ${what}.</p>` : '');
  // the short code of a pair on its own, with what it needs
  const pairGun = (a, b) => {
    const ids = [...new Set([a, b].flatMap((i) => [...P.get(i).needs, i]))];
    return { ids, play: (T.play[keyOf(ids)] || [])[0] };
  };
  // a legal gun with both parts on it, to look at
  const withBoth = (a, b) => {
    const i = K.every(at.family).findIndex((ids) => ids.includes(a) && ids.includes(b));
    return i < 0 ? '' : P.code({ ...at, ids: K.every(at.family)[i] });
  };
  let job = null;
  function totals() {
    const t = { bad: 0, lost: 0, above: 0, below: 0, better: 0, never: 0, strong: 0, over: 0 };
    for (const k in T.sets) {
      const z = T.sets[k];
      t.bad += new Set(Object.values(z.bad).flatMap((a) => a.map((x) => x[0]))).size;
      const lost = new Set((z.bad.lost || []).map((x) => x[0]));
      for (const q in z.bad) if (q !== 'lost') for (const x of z.bad[q]) lost.delete(x[0]);
      t.lost += lost.size;
      t.above += z.above.length;
      t.below += z.below.length;
      t.better += z.better.length;
      t.never += never(z).length;
      t.strong += z.strong.length;
      t.over += z.cost.over;
    }
    return t;
  }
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
  function test() {
    const z = T.sets[at.family + '-' + at.side],
      t = totals(),
      c = z.cost;
    const badRows = Object.entries(z.bad).flatMap(([k, a]) => [[k, a]]),
      nv = never(z);
    $('s-test').innerHTML = `<div class="lead"><h2>${T.guns.toLocaleString('en')} guns built and checked. Nothing was tuned afterwards.</h2>
      <p>Every legal gun is counted against the plain gun. ${Object.keys(T.play).length} guns also played on the firing range for a second opinion, because the counting sees one fight at a time and no walls.</p></div>
      <ul class="tally">${[
        [t.bad, `break a rule. ${t.lost.toLocaleString('en')} of them only give up more than ${L.border} m of their own best distance`],
        [t.above, 'far above their level'],
        [t.below, 'far below their level'],
        [t.better, 'times a card is always better than another'],
        [t.never, 'times a card nobody would take'],
        [t.strong, 'pairs too strong together'],
      ]
        .map(([n, s]) => `<li><b>${n.toLocaleString('en')}</b>${s}</li>`)
        .join('')}</ul>
      ${findings()}
      <div class="treebar sticky"><div class="seg" id="x-family"></div><div class="seg" id="x-side"></div></div>
      <section class="block"><h2>Strength by level</h2><p>1.00 is the plain gun of the same tier. The bar holds 8 of 10 guns, the thin line all of them, the dot the middle one.</p><div id="x-levels"></div></section>
      <section class="block"><h2>Guns that break a rule</h2>
        ${table(
          ['Rule', 'Guns', 'Example', ''],
          badRows.map(([k, a]) => [esc(K.RULE[k]), a.length, gunCell(a[0][0]) + `<small>${esc(U.brokeText(k, a[0][1]))}</small>`, see(a[0][0])]),
          'None of these guns breaks a rule.',
        )}
        <p class="say">Held by all of them: ${
          Object.keys(K.RULE)
            .filter((k) => !z.bad[k])
            .map((k) => esc(K.RULE[k]))
            .join('. ') || 'none'
        }.</p></section>
      <section class="block two"><div><h2>Far above their level</h2>${table(
        ['Gun', 'Strength', ''],
        z.above.slice(0, 6).map((r) => [gunCell(r[0]), n2(r[1]), see(r[0])]),
        'None.',
      )}${rest(z.above.length, 6, 'guns')}</div>
        <div><h2>Far below their level</h2>${table(
          ['Gun', 'Strength', ''],
          z.below.slice(0, 6).map((r) => [gunCell(r[0]), n2(r[1]), see(r[0])]),
          'None.',
        )}${rest(z.below.length, 6, 'guns')}</div></section>
      <p class="say">Far means ${pct(L.away)} away from the middle gun of the same level. That line is my number.</p>
      <section class="block"><h2>Always better than another card</h2>${table(
        ['This card', 'beats', 'Stronger by', 'Also in every kind of fight'],
        z.better.map((b) => [nameOf(b.a), nameOf(b.b), more(b.by), b.every > 0.95 ? '<b>yes</b>' : `in ${pct(b.every)} of the guns`]),
        'No card beats another one on every gun.',
      )}<p class="say">"Beats" means stronger all round on 97 of 100 guns. A yes in the last column is the real problem: that card is never the wrong choice.</p></section>
      <section class="block"><h2>Cards nobody would take</h2>${table(
        ['Card', 'Taken when offered', 'Second opinion'],
        nv.map(([id, p]) => [nameOf(id) + `<small>${esc(P.KIND[P.get(id).kind])}</small>`, pct(p[0]), esc(opinion(id))]),
        'Every card gets taken by somebody.',
      )}<p class="say">Seven kinds of players choose: one for the best gun all round, one for every kind of fight. A fair card would be taken 33 of 100 times.</p></section>
      <section class="block"><h2>Pairs too strong together</h2>${table(
        ['Pair', 'More than the two alone', 'On the range', ''],
        z.strong.map((p) => {
          const q = pairGun(p.a, p.b);
          return [`${nameOf(p.a)} + ${nameOf(p.b)}`, more(p.more), q.play ? `${n2(q.play)} times the plain gun` : '', see(withBoth(p.a, p.b))];
        }),
        'No pair stands out.',
      )}</section>
      <section class="block"><h2>What a recipe adds</h2>${table(
        ['Recipe', 'Needs', 'Counted', 'On the range'],
        P.list(at.family, 'recipe').map((p) => [nameOf(p.id), p.needs.map(nameOf).join(' + '), more(T.recipes[p.id][0]), more(T.recipes[p.id][1])]),
      )}<p class="say">On top of its two parts, on Tier 1. The range numbers move by about 5% from one run to the next.</p></section>
      <section class="block"><h2>What it costs the computer</h2>
        <p>Estimated from your two measurements in the editor: 0.060 ms for one pellet, up to 0.240 ms for eight. The last column is the worst case: all 48 players fire this gun without a break at 60 frames a second. The proposal for all combat, effects and vehicles together is ${L.budget} ms.</p>
        ${table(
          ['Gun', 'Lines', 'One shot', '48 players, a frame'],
          [[esc(P.name({ ...at, ids: [] })) + ', plain', c.plain], ...c.top.filter((x, i) => i < 5).map((x) => [gunCell(x[0]), x[1]])].map(
            ([n, q]) => [
              n,
              q.lines + (q.extra ? ` + ${q.extra}` : ''),
              q.ms.toFixed(3) + ' ms',
              `<span class="bar" style="--w:${Math.min(100, (q.frame / L.budget) * 100)}%"${q.frame > L.budget ? ' data-over' : ''}><b>${q.frame.toFixed(2)} ms</b></span>`,
            ],
          ),
        )}
        <p class="say">The number after the plus is bounces, lightning jumps and splinters, which I count as extra lines. ${c.over ? `${c.over} guns of this set go over ${L.budget} ms.` : `No gun of this set goes over ${L.budget} ms.`} Real matches have far fewer players firing at once.</p></section>
      <section class="block"><h2>Run it again here</h2><p>Your browser builds and checks this set again and compares it with the numbers on this page.</p>
        <div class="acts"><button type="button" class="big" id="x-run">Test ${z.n.toLocaleString('en')} guns</button></div><div class="meter" id="x-bar" hidden><i></i></div><p class="say" id="x-say" role="status"></p></section>`;
    const go = () => {
      const y = scrollY;
      test();
      scrollTo(0, y);
    };
    seg('x-family', U.FAMS, at.family, (v) => ((at.family = v), go()), 'Family');
    seg('x-side', U.SIDES, at.side, (v) => ((at.side = v), go()), 'Side');
    levels(z);
    $('x-run').onclick = run;
  }
  // the few lines that matter, written from the numbers
  function findings() {
    const q = (k, id) => (T.play[k + ':' + id] || [])[0],
      z = T.sets['shotgun-none'],
      gf = z.strong.find((p) => [p.a, p.b].includes('growing-fan') && [p.a, p.b].includes('three-balls')),
      B = T.base,
      come = (id) => (T.play['shotgun-none:' + id] || [])[3];
    const low = P.list('shotgun', 'recipe').filter((p) => T.recipes[p.id][0] < 0.05);
    return `<div class="find"><h2>What stands out</h2><ul>
      <li><b>${nameOf('growing-fan')} with ${nameOf('three-balls')}</b> brings ${pct(gf.more)} more than the two alone, and almost as much on every side. It is the clearest pair to fix.</li>
      <li><b>A shotgun variant costs you the close fight.</b> When enemies come at you, the plain SP-70 takes down ${n1(come(''))} a minute, the Slug gun ${n1(come('slug-gun'))} and the Four-barrel ${n1(come('four-barrel'))}. The rule "no variant kills with one pull" does that. Only the Drum (${n1(come('drum-automatic'))}) keeps up.</li>
      <li><b>Lightning and prism on the Tier 2 rifle</b> count as ${n2(B['rifle-soviets'][0])} times the AMK-9, but on the range they reach ${n2(B['rifle-soviets'][1])} and ${n2(B['rifle-allies'][1])}: one shot hits three soldiers.</li>
      <li><b>The plain TYPE-69 leads nowhere but around ${root.CHECK.homes('none').own.smg.join(', ') || 'no'} m.</b> The shotgun wins closer, the rifle further away, with half of the enemies already hurt. That comes from the game's own numbers, not from the cards.</li>
      <li><b>Most shotgun recipes bring too little.</b> By counting, ${low.length} of 8 add less than 5%, and ${nameOf('pocket-cannon')} even costs strength (${more(T.recipes['pocket-cannon'][0])}). On the range only ${nameOf('hit-and-run')} stands out (${more(T.recipes['hit-and-run'][1])}). On the rifle ${nameOf('two-in-one-line')} is the opposite: ${more(T.recipes['two-in-one-line'][1])} on the range, because it skips the reload.</li>
      <li><b>${nameOf('let-it-go')}</b> is worse than ${nameOf('keeps-its-charge')} in every kind of fight, counted and played.</li>
    </ul></div>`;
  }
  function levels(z) {
    const all = Object.values(z.levels),
      lo = Math.min(...all.map((l) => l.min), 0.8),
      hi = Math.max(...all.map((l) => l.max), 1.5),
      a = Math.floor(lo * 10) / 10,
      b = Math.ceil(hi * 10) / 10,
      x = (v) => ((v - a) / (b - a)) * 100;
    const marks = [];
    for (let v = a; v <= b + 1e-9; v += 0.1) marks.push(Math.round(v * 10) / 10);
    $('x-levels').innerHTML = `<div class="lv">${Object.entries(z.levels)
      .filter(([l]) => l > 1)
      .map(
        ([l, q]) => `<div class="lr"><span>Level ${l}</span><div class="track" title="Lowest ${n2(q.min)}, middle ${n2(q.mid)}, highest ${n2(q.max)}">
          <u style="left:${x(1)}%"></u><s style="left:${x(q.min)}%;right:${100 - x(q.max)}%"></s><i style="left:${x(q.low)}%;right:${100 - x(q.high)}%"></i><em style="left:${x(q.mid)}%"></em></div><span class="num">${n2(q.min)} · <b>${n2(q.mid)}</b> · ${n2(q.max)}</span></div>`,
      )
      .join(
        '',
      )}<div class="lr ax"><span></span><div class="track">${marks.map((v) => `<small style="left:${x(v)}%">${v.toFixed(1)}</small>`).join('')}</div><span class="num">lowest · middle · highest</span></div></div>`;
  }
  function run() {
    const b = $('x-run'),
      set = { ...at },
      z = T.sets[set.family + '-' + set.side];
    if (job) {
      job.terminate();
      job = null;
      b.textContent = `Test ${z.n.toLocaleString('en')} guns`;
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
      ['DT_WeaponLevels', X.levels(), 'SWeaponLevel', 'Points for each level and what you pick there.'],
      ['DT_WeaponBuilds', X.builds(guns), 'SWeaponBuild', 'Your approved and favourite guns: a base row plus part numbers.'],
      [
        'WeaponTier2Rows',
        X.tier2(),
        '',
        'Three new guns for DT_Weapons, as proposals. Copy the numbers over by hand, because DT_Weapons has its own column names.',
      ],
      ['WeaponBuildChecks', X.checks(guns.length ? guns : ok ? [g] : []), '', 'What every number of a finished gun has to be, to check the import.'],
      ['WeaponStreamChecks', X.streams(), '', "The first numbers of five seeds, to check that Unreal's own random stream gives the same."],
    ];
    const num = ok ? X.numbers(P.build(g)) : {};
    $('s-unreal').innerHTML = `<div class="lead"><h2>DT_Weapons keeps the base numbers. The parts stand next to it.</h2>
      <p>The struct behind DT_Weapons is not touched, so no row can be overwritten. A pick is applied once, on the moment you pick it. Nothing runs every frame.</p></div>
      ${
        ok
          ? `<section class="block send"><h2>${esc(P.name(g))} as the game sends it</h2><p class="bytes">${code
              .map((c, i) => `<span><b>${esc(c)}</b><small>${i ? esc(P.byNo(+c).name) : 'base row'}</small></span>`)
              .join(
                '',
              )}</p><p>${code.length} ${code.length === 1 ? 'byte' : 'bytes'}: one for the base row, one for each part. No gun needs more than seven, and that also fits on a dropped gun.</p>
          <details><summary>Every number this gun ends up with</summary><div class="scroll"><table><thead><tr><th>Number</th><th>Value</th><th>What it is</th></tr></thead><tbody>${Object.entries(
            num,
          )
            .filter(([k]) => k !== 'Barrels')
            .map(([k, v]) => `<tr><td><code>${esc(k)}</code></td><td class="num">${esc(v)}</td><td>${esc(meaning(k))}</td></tr>`)
            .join('')}</tbody></table></div></details></section>`
          : ''
      }
      <section class="block"><h2>The files</h2>
      <ul class="files">${files
        .map(
          ([n, r, s, t], i) =>
            `<li><div><b><code>${n}</code></b><small>${r.length} ${r.length === 1 ? 'row' : 'rows'}${s ? `, struct <code>${s}</code>` : ''}</small><p>${esc(t)}</p></div><div class="acts"><button type="button" data-f="${i}" data-k="json"${r.length ? '' : ' disabled'}>JSON</button>${s ? `<button type="button" data-f="${i}" data-k="csv"${r.length ? '' : ' disabled'}>CSV</button>` : ''}</div></li>`,
        )
        .join('')}</ul>
      ${lib.length ? '' : '<p class="say">DT_WeaponBuilds fills up when you approve guns or mark favourites.</p>'}</section>
      <section class="block"><h2>How Unreal puts a gun together</h2><ol class="how">
        <li>Read the base row from DT_Weapons once.</li>
        <li>Take the rows of its parts. If a part has rows for the variant on the gun (<code>OnVariantNumber</code>), use only those, else the rows with 0.</li>
        <li>Sort by kind: variant, amp, sub-variant, faction effect, recipe. Inside a kind by name.</li>
        <li>Do all Set first, then Add, Multiply, AtMost and AtLeast. So the order you picked in never matters. On a Tier 2 gun a Set is multiplied by that gun's <code>SetScale</code>.</li>
        <li>Round the pellets and the magazine to whole numbers. What rounding takes from the pellets goes back into the damage.</li>
      </ol><p class="say">I rebuilt all ${T.guns.toLocaleString('en')} guns from the tables alone with these five steps, and every number matched. Not tested in Unreal yet: import one small table first, and compare WeaponStreamChecks before you trust the seeds.</p></section>`;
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
