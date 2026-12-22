# Decisions

Last updated: 2026-12-23 00:10 (Amsterdam)

Cap: 4,000 words. Mustafa's active rulings by topic, with his reasons. **[Settled]**: decided; only he changes it. **[Starting point]**: tuned by playing or trying. What waits on purpose: [`PARKED.md`](PARKED.md). Rejected options stay only to prevent a repeat. Old dated log: git tag `pre-docs-cleanup-2026-12-21`; answered questions: [`archive/answered-questions.md`](archive/answered-questions.md).

## Core Game Loop, Factions & Roster

- [Settled] **Two separate games, built in parallel**: the browser game is being rewritten in Rust; Mustafa builds the Unreal one hands-on, with its own art rules (2026-12-13, Q09).
- [Settled] **16v16v16** (2026-12-17).
- [Settled] **The browser game's full loop comes over in slices**, with its rules and numbers; the list is in [`OPEN.md`](OPEN.md) (2026-12-15).
- [Settled] **Counters are soft.** Why: a player is stuck with his pick until he dies, so a counter should mean losing, not being helpless. Infantry's answer to vehicles is buildings; no hard doorway rule yet: watch what players like, then tweak. "The game needs to be fun. It needs to have memories." (2026-12-20)
- [Starting point] **Every unit gets an ability**, infantry included, after Red Alert 3, so playing a unit feels like micro-managing it. Lens: the strength it adds, the weakness it exposes. An intention, not a rule (2026-12-14).
- [Settled] **Red Alert 3 names are working names**, renamed before launch. Why: the game takes inspiration; its balance and look are its own (2026-12-20).
- [Settled] **The game needs far more weapons and infantry**, more rifles included (2026-12-19, Q61).

### Factions

- [Starting point] **Empire plum `#993486`**, because it follows the Empire artworks; rejected: blue-violet `#7B2FD6`. Cream plus plum reads as Empire (2026-12-13, Q05). Palette: [`ART_DIRECTION.md`](ART_DIRECTION.md).
- [Settled] **Themes**: Soviets lightning, for the Tesla-coil look and because it chains between people who stand close, punishing bunching in doorways; Allies cryo and prism; Empire psionics and arrows that bounce off walls. Fire or poison can be a later Soviet unit, not their identity (2026-12-20).
- [Settled] **The Allies are Europe and the USA**; flag and insignia stand for both: stars around it, wings clear and layered, bars turned sideways (2026-12-19).
- [Settled] **Every faction plays its own soldier**: conscript, Peacekeeper, Imperial soldier. The kits (rifle, SMG, shotgun) are shared, and a kit never turns a player into another faction's unit, as in the browser game. "I just want to test it out like that." (2026-12-19, Q71)
- [Settled] **A role reads the same in every faction from the high camera**: weapon and outline shared, faction detail on headgear, shoulders and coat. Rejected: one recoloured uniform per class (2026-12-15).

### Tiers and progression

- [Settled] **The gun decides the role; the faction decides how you play it.** Tier 1 guns are identical across factions. Why: the safety net against one dominant gun. Each faction's soldier gets one trait (Q99). From Tier 2 up, weapons are faction-only. Why: a looted special gun becomes a prize: you had to kill someone for it and lose it when you die (2026-12-20).
- [Settled] **Armour tiers**: Tier 1 vehicles take normal bullets (the Hornet does); Tier 2 vehicles don't, so anti-tank is a must from Tier 2. Why: it fixes the roster gap where the three kits fight infantry while vehicles arrive with the first tech level (2026-12-20).
- [Settled] **Vehicles have roles**: anti-infantry (the Leaper), anti-tank or anti-structure. Why: it must never read as "they have a tank, we lose". The Allies are weakest in vehicles early, scale with tech and are more versatile; their IFV adapts to the infantry inside it (a design) (2026-12-20).
- [Settled] **Leaper Tier 2, Samovar Tier 1.** Why: the Leaper's look and size make it medium; the Samovar, the Soviets' chunky round armoured car, gives them armour early, with its price as the downside. Numbers wait for the damage table (2026-12-20, Q81).
- [Starting point] **Soviet vehicles**: the Samovar (concept Б-74), on four big wheels with a turret gun, goes in first; the Babushka (Б-82) is a motorcycle whose sidecar gunner fires a light machine gun. Rejected name: "Lada 3000", a real car brand (2026-12-21, Q103).
- [Starting point] **Weapons level up in a match**, and a dropped gun keeps its level. Why: whoever kills a hot player takes it upgraded, "even more rewarding": a bounty and a comeback. No marking while carried; sound and effects show the level (2026-12-20, Q82).
- [Starting point] **A free pistol recruit when a player is broke**, so nobody is locked out (2026-12-20).
- [Starting point] **Melee is a hit with your own weapon** (a rifle butt), plus XIII-style props to bash or throw; a sneak attack can kill. Why: houses become even more the infantry's turf (2026-12-20).

### Economy and Map 01

- [Starting point] **Harvesters**: the three centre spots are open to all; first harvester free, second 1,000, each after that 500 more (Q39). They earn at their spot, shuttling from dig site to deposit, paying about every 30 s; Mustafa's preference, pending a playtest (Q40). A destroyed deposit costs half price; rebuilding the first harvester stays free. Why: the comeback floor for a team being crushed (2026-12-16).
- [Settled] **Chip-in by purpose.** Repair bots stay local with the browser rules (300 each, at most 4 per building, E alone or T for a team hologram). Harvesters take chip-in from anywhere through a pop-up, never on E (F5 finished, Y while building). Why: "You don't want to walk all the way back just to press E to chip in." (2026-12-16, Q39)
- [Settled] **Map 01 keeps its scale** ("Feels all right", about 370 m across) **and its 3.5 m centre and hills for now.** Why: hard to judge without 48 players; mechanics first. Symmetrical. A silo per base (passive income until destroyed) replaces the refinery; the factory's place follows the buy terminal. The camera starts facing the centre. The crowd test runs on Map 01 (2026-12-19, Q37, Q38, Q41, Q42, Q58).
- [Settled] **Map 01's ground uses both routes**: a Landscape painted with Astra's textures, because Mustafa wants to paint with a brush, and her meshes for edges a brush can't make (2026-12-20, Q80). Dress it in folders other than `Map01`, which a rebuild deletes (2026-12-19, Q76).

### Vehicles

- [Settled] **One shared seat system** (`BPI_Vehicle`); the Leaper's turret is its second seat (2026-12-17).
- [Settled] **Turret arc lines**: in a gun seat, holding right mouse shows two subtle lines for the turret's reach; a player feature, not debug (2026-12-14).
- [Starting point] **Hornet** (Empire, Tier 1 one-wheeler): 1.5 times Astra's first build (about 3.05 m), so a pilot reads as fitting; the soldier vanishes inside, as in Renegade and Battlefield, so the hull needs no room for a body (Q04). It leans like the web game's one-wheeler, goofy but light: a spring, not physics. The turret turns 45 to 60° each side, so it can't flee shooting backwards; tilt 40° up and about 20° down at most; ten barrels; tap for a shell, hold for a beam. Its look passes as built, stencil 2 kept (2026-12-16, Q03, Q07, Q19, Q33; dip 2026-12-21, Q34).
- [Starting point] **Leaper** (Soviets, Tier 2 walker; "Leaper", no spaces): 6.50 m between planted feet (blades and landing reach about 7.5 m, the leap 8.25 m), medium, not to grow further; its streets about 10 m wide, narrower lanes infantry-only. Legs 46° up, 38° down, blades 10° in to 50° out. Health between Hornet and Hammer. Triangle ceilings 32,000/16,000/7,200/2,800: Mustafa wants to test the limits. Textures 4096 or 2048: 1K looked too ugly (2026-12-16, Q26, Q27, Q45).
  - [Settled] **Crew**: the gunner can be seen and shot; his shield stops frontal shots. The driver can't be hit, dies with it and has no gun. Why: no second player means no gunner, its main weakness, which makes it a team vehicle (2026-12-19, Q43, Q29).
  - [Starting point] **Gun**: a 120° forward arc, clear of the exhausts (lowered about 10% for the look); the mount dips 45° with the game limit at 35°, to reach soldiers knocked down close in front. He sits upright at the backrest; only the gun tips (2026-12-19, Q65).
  - [Starting point] **Leap**: a ragdoll shove, then 1.5 s down ("2.5 is pretty long"), the same online. No warning and no landing circle, for anyone: "You just see him leap in." (2026-12-21, Q108) On landing the hull sinks and recovers in about 0.5 s, its weak spot, so the leap is a commitment; no landing damage. Impact, sound and effects matter most: the driver is the playmaker, the gunner cashes in (2026-12-20, Q44, Q45).
  - [Starting point] **Tuning**: slower steps, slower on rubble, so roads are fast and ruins slow; steps 110 cm (2026-12-19, Q46, Q48, Q49).

## Combat, Weapons, Damage & Armour

- [Settled] **One parent class for all weapons**, "definitely": `BP_WeaponBase` holds the shared logic, each gun is a child, enums cover fire mode and damage type, and the numbers sit in `DT_Weapons` side by side. Why: "Cleaner, more efficient, easier to adjust." Each gun keeps its own effects, sounds, look and shots through slots on the parent (2026-12-20, Q88).
- [Settled] **A damage-type against armour-type table, early.** Why: tuned without touching Blueprints, before more weapons and vehicles arrive (2026-12-20).
- [Settled] **Shots always show**: an unseen enemy's tracers and hit marks show and his shots are heard. Rejected: hiding them with his rifle (17 December). Shots get their own trace channel (2026-12-19, Q59, Q47).
- [Settled] **The aim line** runs from the muzzle to where the shot would stop, seen only by its owner, with a switch. Every weapon needs a `Muzzle` socket and the shot-line interface (2026-12-15).
- [Starting point] **Fire only while aiming, for now** (2026-12-19).
- [Starting point] **AMK-9** (the web game's AMK-9 v4, rebuilt by Astra): a heavy long-range bolt-action with one round, 50 damage, instant hit, aim point raised 120 cm on floors. Long shot outside, short inside; the bolt sounds stay: round in, clack-clack, ready. With a round in, R does nothing (2026-12-16, Q20, Q50, Q51, Q53, Q54).
- [Starting point] **Active reload, Gears of War style**: a bar at the bottom left, switchable off; pressing in the sweet spot (about 70 to 75%) finishes it almost at once; a miss flashes red, shakes and adds about 1 s. No jam; rejected: the browser's "a miss is a normal reload". Unchanged until playtests; parked: a half circle under the crosshair (2026-12-19, Q52, Q61).
- [Starting point] **TYPE-69** (SMG): side-fed, grip under the barrel, sights up, the magazine curving "forward where the gun is facing". Numbers from Mustafa's spray tool ([`STATE.md`](STATE.md)), spread sideways only: "I want the shots (the bullet spread and such) be based on these values." Like the browser SMG, after Foxhole's: very strong up close, bursts all over past about 10 m. He set 0.1 s a shot and a 13-round magazine in `DT_Weapons` himself (2026-12-21, Q72).
- [Starting point] **The Tier 1 shotgun as a double barrel**, with the Testlines Bagpipe's numbers ([`PARKED.md`](PARKED.md)). Why: "we start shitty", then "we just scale up": basic, not bad. Parked: "other stuff have priority" (2026-12-21, Q102), then "shelved" (2026-12-22).
- [Starting point] **BreakRifle**: a break-action rifle with one heavy round, modelled by Astra and added on 2026-12-22 "instead" of the double barrel's stand-in. It runs on the AMK-9's numbers as placeholders; damage, role and tier are open (Q111).
- [Starting point] **Sound reach**: shots full volume to 15 m, heard to 130 m; reloads to 30 m (by ear: Q55). Room echo later: a dry shot, and a tail Unreal picks by place (2026-12-19).
- [Settled] **Punch is a priority in VFX and sound.** Reference: the Springfield in Medal of Honor: Allied Assault: a sharp crack, a heavy thump, an echo tail that changes with the space (2026-12-15). Mustafa brings the sound files; no SFX tool (Q36).
- [Starting point] **A big explosion**: violent boom, thick smoke, holes "like its paper burning", scraps, gone ([skill](../.agents/skills/vfx-tech-artist/references/comic-blasts.md), 2026-12-22).
- [Starting point] **Headshot replay panels**, after XIII: two comic panels (impact, then aftermath from another angle), the victim's name in his faction colour; top right, at most two on screen. The second angle never shows an enemy the shooter can't see (2026-12-16, Q35).

### Movement and the soldier's feel

- [Starting point] **Turning**: "snappy, responsive top-down shooter turning with clean tunable knobs" (2026-12-20), not the instant snap that looked "unprofessionally snappy". The planted feet it gave up: Q104.
- [Starting point] **The aim height glides** to a new target in about 0.1 s (2026-12-19).
- [Starting point] **Crouch**: hold; eyes and hit height drop now, and half speed goes on once the crouched walk is in, which Mustafa makes himself (2026-12-21, Q98).
- [Settled] **Two rifle runs**: A, two hands, is the normal run. B, a low one-hand carry, bowed "like its trying to avoid shots", plays a second or two after rising from a crouch, its main moment ("like you're getting off a trench"), after a vault and under fire: a hit, or a shot passing within 3 m, if he starts running within 1 to 2 s (2026-12-21, Q79). The TYPE-69 runs in B only, "because A does not fit it at all", with its own aiming grip, until its magazine is fixed and a Band of Brothers one-hand carry exists (Q73). Run 20 is the baseline; earlier runs are experiments, not approved looks (2026-12-20, Q68).
- [Starting point] **Climbing**: every ground-floor window is a way in, and broken walls can be climbed; vaulting later (heights: [`KIT_SPEC.md`](KIT_SPEC.md)) (2026-12-14, Q12, Q18).
- [Settled] **The rifle rests across his body** standing and walking, as on the conscript drawing (2026-12-14).

## Camera, Vision & Controls

- [Settled] **At a manned gun the camera turns only as far as the gun can**; on foot the middle-mouse turn stays free (2026-12-18). Camera numbers: [`ART_DIRECTION.md`](ART_DIRECTION.md).
- [Starting point] **Hornet driver**: the limit is always on while driving, within the gun's 120° cone, as a switch; Mustafa accepted that the camera swings with every turn (2026-12-19, Q63).
- [Settled] **Leaper gunner**: his camera holds direction while the hull turns, with a switch. Why: he depends on his driver on purpose ("you have the player yell at the driver"); Mustafa wants more such social moments (2026-12-19, Q64).
- [Starting point] **Vision follows the browser game**: a 190° cone from the eyes, no distance limit (numbers: [`STATE.md`](STATE.md)); only enemies hide; your own eyes only. What either soldier stands on never hides; a building in between does, a lower one included (2026-12-16, Q32). The stricter browser rule stays behind `HeightCounts`.
- [Settled] **Teammates behind walls show as a light-green outline**; enemies only while seen; your own soldier through a mask (2026-12-14).
- [Settled] **The vision shade is a debug view** (key B), off in the game (2026-12-17).
- [Starting point] **Seeing inside buildings**: outside, buildings stay solid. Inside, your floor's camera-facing outer walls drop in 0.2 s to just above the ground-floor sill, so windows show as notches; upper floors and roof hide, keeping their shadows; a circle opens what is nearer the camera than the soldier (sizes: [`KIT_SPEC.md`](KIT_SPEC.md)). Walls only drop, never turn transparent, and what hangs on them drops too. The cursor skips hidden pieces (2026-12-15, Q28).
- [Settled] **Motion blur off** (2026-12-13, Q08).
- [Starting point] **Menu**: basic, slightly see-through, graphics only. Nothing the game camera sees may disappear, and the comic look holds at every quality level (2026-12-15).
- [Starting point] **Textures by quality setting**: 4K on Ultra, 2K below it; the per-asset 2K caps come off, and the setting does the dropping. Why: "I do like the 4K", and at the game camera the two look the same (2026-12-21).
- [Settled] **Graphics quality without C++**: a device profile sets the texture sizes, and a script sets a minimum LOD per level (Low 3, Medium 2, High 1, Ultra by distance). Why: `r.ForceLOD` doesn't work in a shipped build, and C++ isn't worth its setup for this (2026-12-19, Q56, Q57).

## Art Direction, Comic Look & Modular Kits

Values: [`LOOK.md`](LOOK.md), [`ART_DIRECTION.md`](ART_DIRECTION.md), [`KIT_SPEC.md`](KIT_SPEC.md). Here: rulings and reasons.

- [Settled] **The Living Comic look is a post-process**: depth and normal ink in dark brown, 2–3 cel bands (2026-12-11).
- [Starting point] **The look stays as it is**, tweaked case by case, so the district keeps its own material. Why: an answer could harden into a rule that changes a look he likes, the district at dusk above all. Outlines: [`LOOK.md`](LOOK.md) (2026-12-21, Q96).
- [Settled] **No line boil**: smooth, steady lines fit the lighting; wobble 0.23, with the player excluded because it's noticeable up close (2026-12-12).
- [Settled] **Hatching only in cast shadows on the ground**, world-fixed; it fades before the game camera's distance, and Mustafa finds the look more artistic without it (2026-12-14, Q16).
- [Settled] **Unreal's tonemapper stays**, because replacing it crashed on Play stop; Exposure Compensation 0 (2026-12-12).
- [Settled] **Units keep the 3 px line**: a heavier one looked uglier (Q17). Soldier and rifle must read crisp ("I need it to look more crisp"), with a thinner line under the weapon; versions side by side, he picks (2026-12-18).
- [Settled] **Foliage look**, final: no engine ink on vegetation; a painted leaf edge in deep green-brown, never near-black; greens unchanged (values: [`LOOK.md`](LOOK.md)). Why: a richer, lusher comic look that stays apart from units and buildings. Picked by eye from the game camera, so it changes only when he asks (2026-12-14, Q01, Q02, Q22).
- [Starting point] **Flower heads** as in [`LOOK.md`](LOOK.md): "much better from this distance" (2026-12-15).
- [Settled] **Brick**: today's Townhouse brick is the reference for every brick kit; its lighter bricks help the soldier read (Q14). Rejected: "keep environmental reds, blues and violets muted and light", never Mustafa's. One red, varied per building, not per piece. Why: a per-piece tint put a red wall next to an orange one (Q25). Plinth, mortar looks and raised bricks: [`KIT_SPEC.md`](KIT_SPEC.md) (2026-12-14, Q24).
- [Settled] **Roofs**: mansards weathered green `#75988A` (proof A); tiled roofs `#A98470` (2026-12-14, Q30).
- [Settled] **Leaper paint follows its artwork**: gritty metal, deep red plates, dark-ringed bolts, scratches only where debris hits, dark knee stripes; no painted light or hatching, since the game draws those (2026-12-14).
- [Settled] **The Imperial soldier follows his artwork**, plus pads on both shoulders and helmet centre lines; the conscript's capsule and hit heights (his crest is for looks), shared animations. Blockouts are judged on outline beside a comic preview (2026-12-19, Q74). The conscript has no belt button: it read as an AI artefact (2026-12-11).
- [Settled] **Kits** (measures: [`KIT_SPEC.md`](KIT_SPEC.md)): doors and windows are real openings; open ones get a darker, cooler interior, to read as a way in (Q15). Shaped parts (wedge stones, capitals, pillars, sills, lintels) are modelled, never flattened to save triangles, because they carry the style. (2026-12-14).
- [Settled] **Ruins match their building type**; a climbable break reads as a rubble slope or steps, any other break is jagged (2026-12-13, Q12, Q13).
- [Settled] **Textures never below 2K in the game**: foliage and flora 2K, being small and far; big things 4K. Rejected: the Hornet's 1024 cap (Q06). Procedural materials are baked, sources kept; variety from one cheap shared layer such as decals (2026-12-15, Q31).
- [Starting point] **LODs are generated in Unreal**, not Blender; a lighter level becomes the main one if it looks the same side by side (2026-12-13, Q06). The Imperial soldier shows LOD1 for now rather than a fix of his far model's hand (2026-12-20, Q84).
- [Starting point] **Kerb standard**: kerb top +15 cm, pavement +12 cm, so 3 cm of stone shows (2026-12-18).
- [Settled] **Two showcase gyms**, identical but for the light: `L_Gruender_District` and `L_Gruender_District_Dusk`, each with the district, the railway examples and both brick finishes. "That's it, and that's good enough for me." No ground museum; the first gym stays until Mustafa cleans it (2026-12-21, Q97, Q80).
- [Settled] **Visual questions are judged by eye** on a comparison page ([`HANDOVER.md`](HANDOVER.md)); a paper-white floor is the neutral test surface (2026-12-13).
- [Settled] **Approved looks** change only when Mustafa asks; [`STATE.md`](STATE.md) marks them per kit. The district reads "like the original concept art", both brick finishes kept (2026-12-20).

## Performance, Architecture & Tooling

- [Settled] **The 48-player guardrail** is mandatory: [`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md) first, for every chat that designs, builds or imports (2026-12-19).
- [Settled] **No quiet trade of an approved look**: both versions side by side from the game camera; Mustafa picks: "I don't want the quality nor the fidelity of the assets to suffer (very important)." (2026-12-19)
- [Settled] **Approved performance work**, each in an isolated copy, Blueprint only, nothing visible changed: the packaged build's shutdown failure; local-player ownership, ticks and the see-through lookup with its material swap; the movement and animation-data investigation. The rest waits for his word, item by item (Q85, parked). Budgets stay Astra's proposals; nothing goes live before he reads the report (2026-12-20).
- [Settled] **The floor machine** is a mid-range PC at Medium, about the middle of Steam's players (specs: [`STATE.md`](STATE.md)); his laptop at Epic is the reference (2026-12-20, Q86).
- [Starting point] **Frame rate**: 60 FPS with 48 players is the bare minimum on the floor machine, 144 the goal on strong PCs. "Just build the game first, and we can optimize it over time." (2026-12-21, Q86)
- [Settled] **Blueprint only; C++ waits** until networking or performance needs it (2026-12-19).
- [Settled] **Clean Blueprints**, not only frame rate: commented, no "spaghetti bloat"; "clean and optimized code that won't bite us in the ass later. Also code that I can manage easier myself too" (2026-12-20, 2026-12-21). The Unreal Assistant documents them, so Mustafa can tune them (2026-12-13).
- [Settled] **UE 5.9 with Lore** on a local server, not Perforce (2026-12-12). Content under `/Game/Shamble/` (the project's `docs/FOLDERS.md`); Mustafa moves assets himself, then Fix Up Redirectors, save, check in (2026-12-13).
- [Settled] **Naming**: anything new follows [`Namingconventions.md`](Namingconventions.md), for consistency; old names stay and kit pieces keep their pattern, because Astra's scripts and installs find assets by name (2026-12-21).
- [Settled] **Tool split**: the Unreal Assistant does everything in Unreal, gun logic included; Astra does Blender models, textures and the look of what she installs: "Your tasks is more focused on the look of it" (2026-12-20). Animation, Blender included, is the Claude animation thread's; Mustafa says when Astra does some (2026-12-23).
- [Starting point] **Animation**: both soldiers share Manny's skeleton, so his clips need no retargeting (2026-12-11). Epic's Game Animation Sample: try it (Q21, Q106).
- [Settled] **Animation is judged from the game camera**: "All that matters is that it looks like these actions are happening"; finger work is "unecessary cost" (2026-12-22).
- [Settled] **Working with Astra**: big jobs in stages with a stop after each, proven on a grey blockout first; test on a copy: "show me the comparison before replacing anything live"; models come through her (Q23); props merge only after detailing, sources kept (2026-12-18).
- [Settled] **Astra's library**: `D:\ChetGTP\outputs` holds assets before Unreal, docs in `outputs\Docs`; she keeps her own folder, as she works there (Q62). One main folder per subject; kits stay put, dead folders go to `_holding`. Once a version is in the engine its archive goes, keeping the live rollback. The chat that built an asset deletes its leftovers; Mustafa empties the Recycle Bin and decides on `_holding`. All vegetation in one place, "so its much easier to find stuff and future bots can be working in 1 place" (2026-12-20). Beyond that: don't move what works, one folder plan, tidy once later (2026-12-21, Q90 to Q95).
- [Settled] **Astra's rules, notes and skills are on GitHub** ([`astra/`](astra/README.md), [`.agents/skills/`](../.agents/skills/README.md)); GitHub's `main` is the master, the PC at most a step ahead until pushed (2026-12-19, Q66).
- [Settled] **Rules that steer AI tools are plain sentences with their reason**, no capitals or "never" for weight, after Anthropic's "Rethinking Claude Code best practices". Game rules stay concrete and may say "never" (2026-12-18).
- [Settled] **A fresh Unreal Assistant chat** gets a reading-only starter prompt, then its task (2026-12-19).
- [Settled] **This repo** is the memory across chats, kept by [`../AGENTS.md`](../AGENTS.md): "update the repo" means summary or data, without bloat (2026-12-14, Q10, Q11; restructured 2026-12-21).
