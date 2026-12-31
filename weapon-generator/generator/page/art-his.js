// Round 3: the pictures of the cards that every gun shares, the stickers on the stock that belong to them, the revolver's faction cards,
// and on the firing range everything round3.js puts there: a friend, a crate, smoke, a headstone, a helmet on a stick, the rope of the Ballista, the surprises of the roulette.
(function (root) {
  const A = root.ART,
    V = root.VIEW,
    { C, Y, INK, PALE, PALE2, r1, box, disc, poly, star, bolt, ln, fill, me, foe, fan, wall, man, rnd } = A.KIT,
    D = A.DRAWN,
    PI = Math.PI,
    GREEN = '#7bd35c',
    PAPER = '#e6ddc8',
    STONE = '#b9bdc2',
    RED = C.soviets[0],
    WOOD = C.wood[0];

  // ================================================================ small helpers for the pictures (120 x 72, you on the left, yellow = what the card does)
  const stroke = (d, w = 3, c = INK) =>
      `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    line = (d, w = 3, c = Y) => stroke(d, w + 2.8) + stroke(d, w, c),
    dash = (d, c = PALE2, w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 5" stroke-linecap="round"/>`,
    blast = (x, y, r, c = Y, n = 11) => fill(star(x, y, r, r * 0.58, n), c, 2.2),
    round = (x, y, w, h, on = 1) =>
      fill(
        `M${r1(x - w / 2)} ${y}L${r1(x - w / 2)} ${r1(y - h * 0.55)}Q${r1(x - w * 0.42)} ${r1(y - h * 0.88)} ${x} ${r1(y - h)}Q${r1(x + w * 0.42)} ${r1(y - h * 0.88)} ${r1(x + w / 2)} ${r1(y - h * 0.55)}L${r1(x + w / 2)} ${y}z`,
        on ? Y : PALE,
        on ? 2.2 : 1.8,
      ) + fill(box(x - w / 2 - 1, y - h * 0.2, w + 2, h * 0.24, 1), on ? C.brass[0] : PALE, on ? 2 : 1.6),
    // the reload bar with its sweet spot
    bar = (x, y, w, h, from, to, c = GREEN) =>
      fill(box(x, y, w, h, h / 2), PALE, 2.4) +
      fill(box(x + w * from, y - 2, w * (to - from), h + 4, 2.5), c, 2) +
      fill(box(x + w * 0.725 - 1.6, y - 6, 3.2, h + 12, 1.4), '#ffffff', 1.8),
    helm = (x, y, k = 1, c = '#7d8a4e') =>
      fill(
        `M${r1(x - 12 * k)} ${y}Q${r1(x - 11 * k)} ${r1(y - 13 * k)} ${x} ${r1(y - 13 * k)}Q${r1(x + 11 * k)} ${r1(y - 13 * k)} ${r1(x + 12 * k)} ${y}L${r1(x + 16 * k)} ${r1(y + 4 * k)}L${r1(x - 13 * k)} ${r1(y + 4 * k)}z`,
        c,
        2.2,
      ),
    puff = (x, y, k, c = '#ffffff') =>
      fill(
        [
          [-13, 2, 9],
          [12, 3, 9],
          [-5, -7, 10],
          [7, -6, 9],
          [0, 5, 11],
        ]
          .map(([a, b, r]) => disc(x + a * k, y + b * k, r * k))
          .join(''),
        INK,
        5,
      ) +
      [
        [-13, 2, 9],
        [12, 3, 9],
        [-5, -7, 10],
        [7, -6, 9],
        [0, 5, 11],
      ]
        .map(([a, b, r]) => `<path d="${disc(x + a * k, y + b * k, r * k)}" fill="${c}"/>`)
        .join(''),
    crateAt = (x, y, w, h) =>
      fill(box(x, y, w, h, 2), Y, 2.4) +
      stroke(`M${x + 1} ${y + 7}h${w - 2}M${x + 1} ${y + h - 7}h${w - 2}M${x + 7} ${y + 8}L${x + w - 7} ${y + h - 8}`, 2),
    stoneAt = (x, y, k = 1, c = Y) =>
      fill(
        `M${x - 13 * k} ${y}V${r1(y - 22 * k)}Q${x - 13 * k} ${r1(y - 36 * k)} ${x} ${r1(y - 36 * k)}Q${x + 13 * k} ${r1(y - 36 * k)} ${x + 13 * k} ${r1(y - 22 * k)}V${y}z`,
        c,
        2.4,
      ) + stroke(`M${x} ${r1(y - 30 * k)}v${r1(14 * k)}M${r1(x - 5 * k)} ${r1(y - 25 * k)}h${r1(10 * k)}`, 2.6);

  // ================================================================ one picture for each shared idea
  Object.assign(D, {
    // the reload bar: a green piece as wide as a door
    'sweet-spot': () => bar(10, 30, 100, 16, 0.5, 0.93) + fill(star(82, 15, 8, 3.6, 5), Y, 1.6) + stroke('M66 12l5 5M98 12l-5 5', 2.4),
    swiftfingers: () =>
      fill(box(54, 8, 24, 40, 3), Y, 2.4) +
      rnd(3, (i) => fill(box(58, 13 + i * 10, 16, 6, 2), C.brass[0], 1.5)) +
      // a hand that pushes it in
      fill('M48 58Q46 48 54 48L80 48Q88 49 86 57L82 68L52 68z', C.wood[2], 2.2) +
      rnd(3, (i) => stroke(`M${61 + i * 8} 49v8`, 2)) +
      stroke('M12 22h28M6 36h34M14 50h26', 4) +
      stroke('M94 40V14M94 14l-7 8M94 14l7 8', 4),
    'heavy-round': () => round(28, 58, 13, 30, 0) + round(50, 58, 13, 30, 0) + round(84, 64, 26, 54),
    // running away while he still falls
    'second-wind': () =>
      ln(14, 22, 36, 22, 3.4) +
      ln(6, 36, 32, 36, 3.4) +
      ln(12, 50, 32, 50, 3.4) +
      man(62, 36, 1) +
      foe(104, 56, 2) +
      stroke('M96 40l-4 -5M108 39l3 -6', 2.4),
    // one in five is a ball
    'fat-fifth': () =>
      rnd(4, (i) => fill(disc(14 + i * 14, 36, 4.6), PALE, 1.8)) + fill(disc(88, 36, 21), Y, 2.6) + fill(disc(81, 28, 5), C.sun[2], 0.1),
    'gold-sliver': () =>
      fill(box(8, 28, 104, 18, 9), PALE, 2.4) +
      fill(box(60, 26, 42, 22, 3), GREEN, 2) +
      fill(box(79, 14, 5, 46, 2), Y, 2.2) +
      fill(star(82, 12, 10, 4.4, 5), Y, 1.8) +
      stroke('M66 8l4 4M98 8l-4 4', 2.4),
    // the gun slips out of his hands and goes off
    butterfingers: () =>
      me(16, 56) +
      stroke('M22 46Q28 32 40 28', 2.6) +
      `<g transform="rotate(-32 52 30)">${fill('M34 24L72 24L72 31L50 31L47 42L36 42z', Y, 2.4)}</g>` +
      stroke('M40 50q8 5 16 1M36 14q5 -7 13 -7', 2.4) +
      ln(76, 20, 92, 16, 3.4) +
      foe(104, 16, 2),
    // the flat hand meets the bullet
    'slap-back': () =>
      ln(98, 30, 62, 34, 3, '#6aa5ff') +
      fill('M46 16Q52 14 52 24L52 50Q50 62 38 62L26 60L22 44L30 44L32 20Q33 12 38 14L39 34L40 12Q43 6 46 12z', C.wood[2], 2.4) +
      blast(57, 34, 10, '#ffffff', 8) +
      ln(66, 44, 92, 42, 3.6) +
      foe(106, 38, 1),
    // you run up to his nose
    'under-his-nose': () =>
      stroke('M8 24h16M4 36h18M8 48h16', 3.4) +
      me(48, 36) +
      foe(76, 36) +
      fill(box(88, 14, 20, 44, 3), Y, 2.4) +
      rnd(5, (i) => fill(box(92, 18.5 + i * 7.6, 12, 4.4, 1.5), i < 2 ? '#fff3b8' : C.brass[0], 1.4)),
    'just-a-crate': () =>
      crateAt(14, 14, 42, 40) +
      fill(box(20, 54, 11, 6, 2), '#2c2622', 1.8) +
      fill(box(38, 54, 11, 6, 2), '#2c2622', 1.8) +
      `<text x="80" y="24" font-family="Bangers, Impact, sans-serif" font-size="24" fill="${INK}" text-anchor="middle">?</text>` +
      foe(80, 44) +
      stroke('M68 44h-6', 3.4),
    'smoke-break': () => puff(54, 40, 1.75) + me(50, 42) + ln(110, 14, 92, 24, 3, '#6aa5ff') + stroke('M88 26l-6 4', 2.4),
    // one shoulder hit, and he spins
    'about-turn': () =>
      me(14, 42) +
      ln(24, 40, 48, 38, 3.4) +
      foe(70, 38, 1) +
      line('M54 20A24 24 0 0 1 88 24', 4) +
      fill(poly([84, 16], [98, 26], [83, 33]), Y, 2) +
      foe(106, 50) +
      fill(box(80, 40, 13, 4, 1), C.steel[0], 1.6),
    headstone: () =>
      stoneAt(58, 60, 1.35) +
      stroke('M22 61h76', 3.4) +
      rnd(4, (i) => fill(disc([32, 40, 78, 88][i], [58, 62, 62, 57][i], [4, 3, 3.4, 4.4][i]), '#a87a4d', 1.7)) +
      foe(98, 22, 2) +
      foe(18, 30, 2),
    joker: () =>
      `<g transform="rotate(-8 60 36)">${fill(box(38, 4, 44, 64, 5), PAPER, 2.6)}${fill('M44 34Q42 18 52 24Q54 10 60 10Q66 10 68 24Q78 18 76 34Q68 30 60 34Q52 30 44 34z', Y, 2.2)}${fill(disc(43, 36, 3.4) + disc(77, 36, 3.4) + disc(60, 8, 3.2), RED, 1.6)}${stroke('M51 45h.1M69 45h.1', 5)}${stroke('M50 53Q60 62 70 53', 3)}</g>`,
    // it stops in front of his nose
    'not-today': () =>
      me(22, 38) +
      fill(box(42, 32, 16, 11, 3), Y, 2.2) +
      fill(poly([42, 32], [34, 37.5], [42, 43]), C.brass[0], 2) +
      stroke('M37 22v-8M48 20v-8M59 22v-8', 3) +
      dash('M64 38H88', INK, 2.6) +
      stroke('M58 54h26M84 54l-6 -5M84 54l-6 5', 3.4) +
      foe(104, 40, 1),
    'down-to-the-wire': () =>
      fill(box(10, 10, 30, 52, 4), PALE, 2.4) +
      rnd(5, (i) => fill(box(15, 54 - i * 8.4, 20, 5.4, 2), i < 2 ? Y : 'none', 1.5)) +
      ln(50, 48, 82, 44, 3.6) +
      foe(100, 42, 2) +
      line('M92 22Q70 2 50 16', 4) +
      fill(poly([55, 8], [43, 20], [59, 24]), Y, 2),
    'helmet-on-a-stick': () =>
      me(16, 54) +
      stroke('M46 66V34', 5.5) +
      stroke('M46 66V34', 2.6, WOOD) +
      helm(46, 28, 1.25, Y) +
      ln(100, 22, 64, 24, 3, '#6aa5ff') +
      blast(62, 24, 7, '#ffffff', 7) +
      foe(106, 24) +
      `<circle cx="106" cy="24" r="12" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="106" cy="24" r="12" fill="none" stroke="${RED}" stroke-width="3"/>`,
  });
  // the fill of an amp picture for one gun can differ: the shotgun's heavy load and the older cards keep their own
  for (const k of ['spark', 'cold', 'bounce']) D['revolver-' + k] = D['pistol-' + k];

  // Garand only: the thumb pushes the clip in, and the bolt waits for it
  D['semi-thumb-first'] = () =>
    fill(box(30, 44, 60, 22, 4), C.steel[0], 2.4) +
    fill(box(42, 38, 36, 10, 2), C.dark[0], 2) +
    rnd(4, (i) => round(46 + i * 9.4, 42, 7.4, 22)) +
    fill('M50 2Q60 -4 68 4L74 16Q70 24 60 22Q50 20 48 12z', C.wood[2], 2.4) +
    stroke('M58 5Q64 4 67 9', 2) +
    stroke('M100 10v22M100 32l-7 -8M100 32l7 -8M20 10v22M20 32l-7 -8M20 32l7 -8', 3.6);

  // the roulette: nobody knows what comes next
  D['wild-wheel'] = () =>
    fill(disc(40, 36, 31), C.dark[0], 2.4) +
    fill(disc(40, 36, 27), Y, 1.6) +
    rnd(6, (i) => {
      const a = (i * PI) / 3 - PI / 2,
        x = 40 + Math.cos(a) * 16.5,
        y = 36 + Math.sin(a) * 16.5;
      return (
        fill(disc(x, y, 7), '#fff8dc', 1.6) +
        `<text x="${r1(x)}" y="${r1(y + 4.6)}" font-family="Bangers, Impact, sans-serif" font-size="13" fill="#1b1512" text-anchor="middle">?</text>`
      );
    }) +
    fill(disc(40, 36, 4), C.dark[0], 1.4) +
    // what may come out: a glove, a balloon, a flag
    fill(disc(88, 17, 9.5), '#ff8fc0', 2) +
    stroke('M88 27q3 5 -1 9', 2) +
    fill('M80 44Q80 36 88 36L98 36Q106 37 106 45Q106 53 97 53L84 53Q80 51 80 44z', RED, 2) +
    fill(box(75, 41, 7, 11, 1.5), '#ffffff', 1.6) +
    stroke('M84 70V57', 2.6) +
    fill('M84 57L108 59L104 64L108 69L84 67z', PAPER, 1.8);
  D['one-is-gold'] = () =>
    fill(disc(60, 36, 32), C.dark[0], 2.4) +
    fill(disc(60, 36, 28), PALE, 1.6) +
    rnd(6, (i) => {
      const a = (i * PI) / 3 - PI / 2,
        x = 60 + Math.cos(a) * 17,
        y = 36 + Math.sin(a) * 17;
      return i === 1 ? fill(star(x, y, 14, 8.5, 9), '#fff3b8', 1.8) + fill(disc(x, y, 7), Y, 2) : fill(disc(x, y, 7), C.steel[2], 1.8);
    }) +
    fill(disc(60, 36, 4), C.dark[0], 1.4);
  // the thrown pistol hops from head to head
  D['comes-back-loaded'] = () =>
    me(12, 58) +
    dash('M18 48Q30 16 44 34M44 34Q58 8 74 32M74 32Q90 8 104 30', INK, 2.6) +
    foe(44, 46, 1) +
    foe(74, 46, 1) +
    foe(104, 46, 1) +
    `<g transform="rotate(24 90 14)">${fill('M78 8L104 8L104 14L90 14L88 23L79 23z', Y, 2.2)}</g>`;
  // the magnet: everything flies around it, then it goes off
  D.swarm = () =>
    `<circle cx="62" cy="36" r="31" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="7 6"/>` +
    rnd(8, (i) => {
      const a = (i * PI) / 4 + 0.2,
        x = 62 + Math.cos(a) * 21,
        y = 36 + Math.sin(a) * 21,
        c = Math.cos(a + PI / 2) * 5.5,
        s = Math.sin(a + PI / 2) * 5.5;
      return ln(x - c, y - s, x + c, y + s, 3.4);
    }) +
    fill('M50 46V34A12 12 0 0 1 74 34V46H66V34A4 4 0 0 0 58 34V46z', RED, 2.4) +
    fill(box(50, 41, 8, 6, 0.5) + box(66, 41, 8, 6, 0.5), '#ffffff', 1.8) +
    me(12, 58) +
    ln(22, 54, 32, 49, 3);
  D['angry-swarm'] = () =>
    blast(62, 36, 34, '#ff7a4d', 13) +
    blast(62, 36, 21, Y, 10) +
    rnd(8, (i) => {
      const a = (i * PI) / 4 + 0.2;
      return ln(62 + Math.cos(a) * 24, 36 + Math.sin(a) * 20, 62 + Math.cos(a) * 36, 36 + Math.sin(a) * 30, 3);
    }) +
    fill('M54 43V34A8 8 0 0 1 70 34V43H65V34A3 3 0 0 0 59 34V43z', RED, 2);
  for (const id of [
    'sweet-spot',
    'gold-sliver',
    'just-a-crate',
    'joker',
    'headstone',
    'wild-wheel',
    'one-is-gold',
    'swarm',
    'fat-fifth',
    'swiftfingers',
    'down-to-the-wire',
    'heavy-round',
  ])
    A.STILL.add(id);
  const again = (id) => {
    for (const p of root.PARTS.PARTS) if (p.of2 === id) A.STILL.add(p.id);
  };
  for (const id of [...A.STILL]) again(id);

  // ================================================================ the stickers on the stock: a yellow disc, one sign each
  const P2 = (f) => (x, y) => f((a, b) => `${r1(x + a)} ${r1(y + b)}`);
  Object.assign(A.SIGN, {
    'sweet-spot': P2((p) => `M${p(-8, 3)}h16M${p(1, -3)}v11M${p(6, -3)}v11`),
    swiftfingers: P2((p) => `M${p(-7, 5)}L${p(0, -7)}L${p(-1, 0)}L${p(7, -1)}`),
    'heavy-round': P2(
      (p) => `M${p(-4, 7)}V${r1(+p(0, -1).split(' ')[1])}Q${p(-3, -7)} ${p(0, -8)}Q${p(3, -7)} ${p(4, -1)}L${p(4, 7)}zM${p(-5, 3)}h10`,
    ),
    'second-wind': P2((p) => `M${p(-8, -4)}h9q5 -1 3 -4M${p(-8, 1)}h14M${p(-6, 6)}h8`),
    'fat-fifth': P2((p) => `M${p(-8, 5)}v-9M${p(-5, 5)}v-9M${p(-2, 5)}v-9M${p(1, 5)}v-9M${p(6, -4)}a5 5 0 1 0 .1 0`),
    'gold-sliver': P2((p) => `M${p(0, -9)}v18M${p(-6, 0)}h2M${p(4, 0)}h2`),
    butterfingers: P2((p) => `M${p(-7, -5)}h13M${p(-6, -5)}l1 8h4l1 -5M${p(-3, 8)}q4 2 8 -1`),
    'slap-back': P2((p) => `M${p(-4, 8)}l-3 -7M${p(-3, 1)}v-8M${p(0, 0)}v-9M${p(3, 0)}v-8M${p(6, 2)}v-6M${p(-4, 8)}h7l3 -6`),
    'under-his-nose': P2((p) => `M${p(3, -8)}q-1 6 -9 9q0 3 4 3h4M${p(1, 7)}h5`),
    'just-a-crate': P2((p) => `M${p(-7, -7)}h14v14h-14zM${p(-7, -7)}l14 14M${p(7, -7)}l-14 14`),
    'smoke-break': P2((p) => `M${p(-7, 5)}h13q4 -4 -1 -7q-1 -7 -7 -5q-7 -1 -6 6q-3 3 1 6z`),
    'about-turn': P2((p) => `M${p(-7, 4)}A8 8 0 1 1 ${p(5, 6)}M${p(-10, 0)}l3 5l5 -4`),
    headstone: P2((p) => `M${p(-6, 8)}v-10q0 -6 6 -6t6 6v10zM${p(0, -4)}v7M${p(-3, -1)}h6`),
    joker: P2((p) => `M${p(-8, 5)}l0 -9l5 4l3 -7l3 7l5 -4l0 9z`),
    'not-today': P2((p) => `M${p(-7, -7)}l14 14M${p(7, -7)}l-14 14`),
    'down-to-the-wire': P2((p) => `M${p(-6, 8)}v-6M${p(-2, 8)}v-6M${p(-8, -4)}h16M${p(4, -8)}l4 4l-4 4`),
    'helmet-on-a-stick': P2((p) => `M${p(-7, -1)}q1 -7 7 -7t7 7zM${p(0, -1)}v9`),
  });
  // where they sit on each stock: x, y, and the step to the next one
  Object.assign(A.BADGE, {
    shotgun: [54, 90, 30, -7],
    smg: [62, 84, 30, -7],
    rifle: [46, 94, 30, -8],
    break: [48, 105, 31, -4],
    semi: [46, 94, 30, -8],
    assault: [62, 84, 30, -5],
    pistol: [126, 100, 5, 27],
    revolver: [140, 96, -14, 27],
  });
  void [ln, fan, wall, bolt, PALE];

  // ================================================================ on the firing range
  const RED2 = '#e0301e',
    ROPE = '#b98f5a',
    GOLD = '#ffcf3a',
    STEEL = '#8d949e',
    DARK = '#2a2622';
  const rope = (v, a, b, slack, z = 0.5) => {
    const p = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      p.push([a[0] + (b[0] - a[0]) * u + Math.sin(u * PI) * slack, a[1] + (b[1] - a[1]) * u - Math.sin(u * PI) * slack * 0.6]);
    }
    v.fade(0.3, () => v.path(p, 0, INK2, 6));
    v.path(p, z, ROPE, 8, 6);
    for (let i = 1; i < 10; i++) v.dot(p[i][0], p[i][1], z, 0.03, '#7a5628', 0, 2);
  };
  const INK2 = '#1b1512';
  V.MORE.push({
    low(W, o) {
      const age = W.t - o.t;
      if (o.kind === 'anchor' && o.f && o.f.hp > 0) {
        const f = o.f,
          d = Math.hypot(f.x - o.x, f.y - o.y),
          pull = d > o.len - 0.25;
        // how far he can go
        this.fade(0.7, () => this.lie(o.x, o.y, o.len + (f.big || 0), '#fff', 3, [10, 12]));
        rope(this, [o.x, o.y], [f.x, f.y], pull ? 0 : Math.min(0.7, (o.len - d) * 0.4), pull ? 0.5 : 0.12);
        // the iron hook in the street
        const c = this.see(o.x, o.y, 0.05);
        this.star(c[0], c[1], 0.36 * c[2], 7, '#6b5b45', INK2, 0.3, 0.6, 3);
        this.streak([o.x, o.y], [o.x, o.y + 0.02], 0.3, STEEL, 13, '#dfe4ea');
        this.dot(o.x, o.y, 0.45, 0.13, STEEL, 3);
        this.dot(o.x, o.y, 0.45, 0.055, DARK, 0);
      }
      if (o.kind === 'pair' && o.two.every((f) => f.hp > 0)) rope(this, [o.two[0].x, o.two[0].y], [o.two[1].x, o.two[1].y], 0.25, 0.8);
      void age;
    },
    stand(W, o, T, all) {
      const t = W.t,
        age = t - o.t;
      if (o.kind === 'mate') {
        const m = { ...o, v: o.v || 0, dir: o.dir ?? W.me.aim, hp: 100, hit: undefined };
        all.push([o.y, () => this.soldier(m, W, this.o.side, false)]);
      }
      if (o.kind === 'crate') all.push([o.y + 0.02, () => crate(this, o.x, o.y, Math.min(1, age * 9))]);
      if (o.kind === 'stone') all.push([o.y, () => grave(this, o.x, o.y, Math.min(1, age * 8), Math.max(0, Math.min(1, (o.life - age) * 2)))]);
      if (o.kind === 'helmet')
        all.push([
          o.y,
          () => {
            const z = 1.35 + Math.sin(t * 5) * 0.09,
              a = this.see(o.x, o.y, 0.3),
              b = this.see(o.x, o.y, z);
            this.fade(0.35, () => this.dot(o.x, o.y, 0, 0.16, INK2, 0));
            this.line(a, b, INK2, 11 * this.k);
            this.line(a, b, '#a86c3e', 6 * this.k);
            this.dot(o.x, o.y, z, 0.24, T.dark || '#4d5632', 3.4);
            this.dot(o.x - 0.05, o.y + 0.04, z + 0.05, 0.13, T.coat, 0);
          },
        ]);
    },
    high(W, o, T) {
      const t = W.t,
        age = t - o.t;
      if (o.kind === 'smoke') {
        const k = Math.min(1, age * 4),
          left = Math.min(1, (o.life - age) * 1.6),
          n = 11;
        // a ring of puffs: you see him in the middle, they don't
        this.fade(left, () => {
          const at = [];
          for (let i = 0; i < n; i++) {
            const a = (i * 2 * PI) / n + Math.sin(t * 0.7 + i) * 0.08,
              r = o.r * (0.62 + (i % 3) * 0.14) * k;
            at.push([o.x + Math.cos(a) * r, o.y + Math.sin(a) * r * 0.92, 0.55 + (i % 3) * 0.22, (0.5 + (i % 4) * 0.08) * k]);
          }
          for (const [x, y, z, r] of at) this.dot(x, y, z, r + 0.05, INK2, 0);
          for (const [x, y, z, r] of at) this.dot(x, y, z, r, '#f3efe4', 0);
          for (const [x, y, z, r] of at) this.dot(x - r * 0.12, y + r * 0.2, z + 0.03, r * 0.72, '#ffffff', 0);
        });
      }
      if (o.kind === 'boomer') {
        // a bent piece of wood that turns
        const c = this.see(o.x, o.y, 1.15),
          q = this.x,
          r = 0.34 * c[2];
        this.fade(0.3, () => this.dot(o.x, o.y, 0, 0.14, INK2, 0));
        for (const [col, w] of [
          [INK2, 0.62],
          ['#ffcf3a', 0.36],
        ]) {
          q.strokeStyle = col;
          q.lineWidth = r * w;
          q.lineCap = q.lineJoin = 'round';
          q.beginPath();
          const a = t * 22;
          q.moveTo(c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r);
          q.lineTo(c[0], c[1]);
          q.lineTo(c[0] + Math.cos(a + 1.9) * r, c[1] + Math.sin(a + 1.9) * r);
          q.stroke();
        }
      }
      void T;
    },
    fx(W, e) {
      const age = W.t - e.t,
        q = this.x;
      if (e.kind === 'flag' && age < 0.7) {
        // a stick out of the muzzle, and the flag rolls down
        const u = Math.min(1, age * 9),
          a = [e.x + Math.cos(e.a) * 0.7, e.y + Math.sin(e.a) * 0.7],
          b = [e.x + Math.cos(e.a) * 1.7, e.y + Math.sin(e.a) * 1.7],
          p = this.see(a[0], a[1], 1.2),
          s = this.see(b[0], b[1], 1.2),
          h = 46 * this.k * u,
          w = 92 * this.k;
        this.fade((0.7 - age) * 5, () => {
          this.line(p, s, INK2, 9 * this.k);
          this.line(p, s, '#a86c3e', 5 * this.k);
          this.poly(
            [
              [s[0] - w / 2, s[1]],
              [s[0] + w / 2, s[1]],
              [s[0] + w / 2, s[1] + h],
              [s[0], s[1] + h * 0.82],
              [s[0] - w / 2, s[1] + h],
            ],
            '#fff8e4',
            INK2,
            4 * this.k,
          );
          if (u === 1) this.text('BANG!', s[0], s[1] + h * 0.72, 33, RED2, null, 'center', 'Bangers, Impact, sans-serif', 400);
        });
      }
      if (e.kind === 'glove' && age < 0.36) {
        const u = Math.min(1, age * 9),
          back = -0.9 + u * 0.7,
          x = e.x + Math.cos(e.a) * back,
          y = e.y + Math.sin(e.a) * back,
          c = this.see(x, y, 1.15);
        this.fade((0.36 - age) * 8, () => {
          // the spring behind it
          const n = 7,
            p = [];
          for (let i = 0; i <= n; i++) {
            const d = back - 0.3 - i * 0.16,
              s = i % 2 ? 0.13 : -0.13;
            p.push([e.x + Math.cos(e.a) * d - Math.sin(e.a) * s, e.y + Math.sin(e.a) * d + Math.cos(e.a) * s]);
          }
          this.path(p, 1.1, STEEL, 5, 5);
          this.dot(x, y, 1.15, 0.3, RED2, 4);
          this.dot(x - 0.08, y + 0.08, 1.2, 0.09, '#ffb3a6', 0);
          this.dot(x + Math.sin(e.a) * 0.24, y - Math.cos(e.a) * 0.24, 1.15, 0.13, RED2, 3);
          if (age < 0.16) this.star(c[0], c[1], 74 * this.k * (0.7 + age * 3), 9, 'rgba(255,243,184,.55)', INK2, 0.3, 0.62, 3);
        });
      }
      if (e.kind === 'swap' && age < 0.42) {
        // two arrows that change places, and a puff at both ends
        const u = Math.min(1, age * 5);
        this.fade((0.42 - age) * 5, () => {
          for (const [a, b, s, c] of [
            [e.a, e.b, 0.5, GOLD],
            [e.b, e.a, 0.5, '#6aa5ff'],
          ]) {
            const p = [],
              dx = b[0] - a[0],
              dy = b[1] - a[1],
              l = Math.hypot(dx, dy) || 1;
            for (let i = 0; i <= 12 * u; i++) {
              const k = i / 12,
                q2 = Math.sin(k * PI) * s * Math.min(1.6, l * 0.25);
              p.push([a[0] + dx * k - (dy / l) * q2, a[1] + dy * k + (dx / l) * q2]);
            }
            this.path(p, 1.1, c, 8, 6);
          }
          for (const p of [e.a, e.b]) this.lie(p[0], p[1], 0.4 + age * 1.6, '#fff', 6);
        });
      }
      void q;
    },
  });
  function crate(v, x, y, u) {
    // a wooden box with two boots under it
    const s = 0.46,
      h = 1.12 * (0.7 + 0.3 * u),
      z0 = 0.16,
      q = (a, b, z) => v.see(x + a, y + b, z);
    v.fade(0.3, () => v.dot(x + 0.15, y - 0.08, 0, 0.55, INK2, 0));
    for (const d of [-0.18, 0.18]) {
      v.line(q(d, -s + 0.02, 0.06), q(d, -s - 0.08, 0.06), INK2, 0.2 * v.see(x, y, 0)[2]);
      v.line(q(d, -s + 0.02, 0.06), q(d, -s - 0.08, 0.06), '#4a3a2a', 0.13 * v.see(x, y, 0)[2]);
    }
    const front = [q(-s, -s, z0), q(s, -s, z0), q(s, -s, h), q(-s, -s, h)],
      top = [q(-s, -s, h), q(s, -s, h), q(s, s, h), q(-s, s, h)];
    v.poly(front, '#b0783c', INK2, 6 * v.k);
    v.poly(top, '#d9a35e', INK2, 6 * v.k);
    const ink = (a, b, w = 4) => v.line(a, b, INK2, w * v.k);
    ink(q(-s, -s * 0.33, h), q(s, -s * 0.33, h));
    ink(q(-s, s * 0.33, h), q(s, s * 0.33, h));
    ink(q(-s, -s, z0 + (h - z0) * 0.5), q(s, -s, z0 + (h - z0) * 0.5));
    ink(q(-s + 0.1, -s, z0 + 0.06), q(s - 0.1, -s, h - 0.06), 5);
    for (const a of [-1, 1]) for (const b of [-1, 1]) v.dot(x + a * (s - 0.09), y + b * (s - 0.09), h, 0.035, '#5b3d1e', 0, 2.4);
  }
  function grave(v, x, y, u, left) {
    // it slams out of the street
    const w = 0.5,
      h = 1.05 * u,
      q = (a, b, z) => v.see(x + a, y + b, z);
    v.fade(left, () => {
      v.fade(0.3, () => v.dot(x + 0.2, y - 0.02, 0, 0.6, INK2, 0));
      const c = v.see(x, y, 0.02);
      v.star(c[0], c[1], 0.78 * c[2], 9, '#7a5a3a', INK2, 0.2, 0.72, 4);
      const curve = [];
      for (let i = 0; i <= 8; i++) {
        const a = PI - (i * PI) / 8;
        curve.push([Math.cos(a) * w, h * 0.62 + Math.sin(a) * h * 0.38]);
      }
      const front = [[-w, 0], ...curve, [w, 0]].map(([a, z]) => q(a, 0, z)),
        back = [[-w, 0], ...curve, [w, 0]].map(([a, z]) => q(a, 0.2, z));
      v.poly(back, '#d6d9dc', INK2, 6 * v.k);
      v.poly(front, STONE, INK2, 6 * v.k);
      if (u === 1) {
        const p = q(0, 0, h * 0.62),
          k = v.k;
        for (const [a, b] of [
          [
            [p[0], p[1] - 15 * k],
            [p[0], p[1] + 21 * k],
          ],
          [
            [p[0] - 12 * k, p[1] - 4 * k],
            [p[0] + 12 * k, p[1] - 4 * k],
          ],
        ])
          v.line(a, b, INK2, 6 * k);
      }
    });
  }
})(typeof self !== 'undefined' ? self : globalThis);
