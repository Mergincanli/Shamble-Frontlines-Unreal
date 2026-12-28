# Parked

Last updated: 2026-12-28 02:30 (Amsterdam)

Ideas and questions that wait for something else, each with what it waits for. They stay out of [`QUESTIONS.md`](QUESTIONS.md), which holds only what Mustafa can answer now. Bring a row up again once what it waits for exists, and delete it when it moves on. Mustafa asked for this list on 21 December 2026.

| Parked | Waits for |
| --- | --- |
| **Faction traits (Q99):** which trait for which soldier. Examples that need no new art: the conscript cheap, the Peacekeeper tougher but dearer, the Imperial a faster reload but less health. A speed trait changes how every run looks | A test playground with NPCs |
| **The Imperial soldier's leftover fixes (Q84, points 3 to 9):** the landing pushes his left hand into the chest; the thigh clips the apron in the jog; ink and face at game size; the rifle left visible when he is hidden; his own physics asset; vision on the placed copy; five more captures | Mustafa's own test in the engine, with the unit-swap menu |
| **The Wasp Drone,** his take on the terror drone, "very squishy": whether it climbs walls. Climbing works if its job is hunting vehicles, so infantry stays its counter; the risk is easy high ground that sees over buildings | A test playground, and its job decided |
| **A flinch when a soldier is shot at:** he leans forward a little, as in films. One layer on top of the other animations, big enough to read at the game camera, for looks only, so it never moves the aim | Mustafa's recording of the move |
| **A visual cue for the Leaper's landing** | Playtests |
| **The double barrel (Q102):** the stand-in, a `DoubleBarrel` row in `DT_Weapons` on the SP-70's model with the `SP70` row untouched and slot 3 of the test loadout carrying it; then Astra's model, with holds for the three soldiers in four stances. Its numbers are the Testlines Bagpipe's: 2 shells of 8 pellets at 11 damage, 0.85 s apart, one 2.6 s reload with one sweet spot, spread 0.05 rad aimed and 0.10 from the hip, 34 m, no falloff. Until then the SP-70 is the shotgun to test with | Mustafa's word: "other stuff have priority" (21 December), then "shelved" (22 December), with the BreakRifle built instead |
| **The SP-70 pump:** its own numbers and shell-by-shell reload (the rest of Q102: one sweet spot, one per shell or none; hold to repeat or a press per shell) | Its return as a higher level or a higher-tier gun |
| **The active reload as a half circle under the crosshair** (Q52), in step with the bar, against clutter | Playtests of the bar |
| **Trenches,** run B's main moment | Trenches existing |
| **From Astra's library:** the half-timbered kit; the damage set | Map 01 needing a second house type; a map needing ruins |
| **The Tech Bunker,** the smaller Soviet HQ (`HQ_Bunker`, V2). Mustafa paused it for the bigger Headquarters, which is in the game | His word on what it could still be |
| **The Soviets' motorcycle with a sidecar** (Samovar on Mustafa's newest board, Babushka before: Q119) | The first new Soviet vehicle in the game |
| **Run-over comic panels:** in the style of the headshot panels when a vehicle kills somebody, one for driving backwards too. "Those are incredible, love how goofy it looks" (27 December). Six kinds are drawn on film and the build text is written | A talk about each vehicle's own joke |
| **Unreal 6:** it drops Blueprints, so the advice is to finish the game on 5.9 (looked up 27 December) | A release worth moving for |
| **Progression (Q82):** the loop's start is decided ([`GAME_LOOP.md`](GAME_LOOP.md)). Left: some weapons "unlockable or buyable" on top of the units ("I still have to like brainstorm that", 23 December); weapon levels, with the path from the double barrel to the SP-70; how a dropped gun shows (a Quake-style pickup, or an insignia when you walk over it) | A brainstorm of its own |
| **What higher tiers add (Q100):** new tricks or more strength | Nothing named yet |
| **Beasts and heroes (Q101)** | The core game working |
| **Fitted runs for every soldier, or the conscript only (Q70):** "Keep visual fidelity as high as possible, but find what has a severe performance impact." | The optimization pass |
| **Optimization:** the rest of Astra's performance pass after the see-through swap and the run component ([`OPEN.md`](OPEN.md)), and an asset-by-asset check of every chat's work. Her 48-player list, items 4 to 9 (Q85): (4) run-mesh detail levels, compressed clips, slower far animation, hidden-soldier behaviour; (5) a renderer trial (ray tracing, VSM, foliage wind); (6) a C++ module; (7) plugins (Animation Budget Allocator, Significance Manager, Iris); (8) project settings; (9) budgets and a 48-connection test | The optimization pass: "Just build the game first" |
| **What has to hold 60 FPS, the rest of Q86:** how many soldiers on one screen (12 as placeholder), 1440p as its own target, the laptop's power mode for Astra's runs, and her unsigned budgets | The optimization pass |
| **Two lighting modes:** Lumen, and baked light for speed. Baked light can't change when walls break or the time of day moves; the day and dusk maps suit it | The optimization pass |
| **Architecture reference library:** research, a database site, then curate and build | Nothing named yet |
