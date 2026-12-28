# Decisions

Last updated: 2026-12-28 02:15 (Amsterdam)

Cap: 4,000 words. Mustafa's active rulings by topic, with his reasons; the match, its money and what you buy: [`GAME_LOOP.md`](GAME_LOOP.md); vehicles: [`VEHICLES.md`](VEHICLES.md). **[Settled]**: decided; only he changes it. **[Starting point]**: tuned by playing or trying. What waits on purpose: [`PARKED.md`](PARKED.md). Rejected options stay only to prevent a repeat. Answered questions: [`archive/answered-questions.md`](archive/answered-questions.md).

## Core Game Loop, Factions & Roster

- [Settled] **Two separate games, built in parallel**: the browser game is being rewritten in Rust; Mustafa builds the Unreal one hands-on, with its own art rules (2026-12-13, Q09).
- [Settled] **16v16v16** (2026-12-17).
- [Settled] **The browser game's full loop comes over in slices**, with its rules and numbers: [`GAME_LOOP.md`](GAME_LOOP.md) (2026-12-15, again 2026-12-23).
- [Settled] **Counters are soft.** Why: a player is stuck with his pick until he dies, so a counter should mean losing, not being helpless. Infantry's answer to vehicles is buildings; no hard doorway rule yet. "The game needs to be fun. It needs to have memories." (2026-12-20)
- [Starting point] **Every unit gets an ability**, infantry included, after Red Alert 3. Lens: the strength it adds, the weakness it exposes. An intention, not a rule (2026-12-14).
- [Settled] **Red Alert 3 names are working names**, renamed before launch (2026-12-20).
- [Settled] **The game needs far more weapons and infantry** (2026-12-19, Q61).

### Factions

- [Starting point] **Empire plum `#993486`**, because it follows the Empire artworks; rejected: blue-violet `#7B2FD6`. Cream plus plum reads as Empire (2026-12-13, Q05). Palette: [`ART_DIRECTION.md`](ART_DIRECTION.md).
- [Settled] **Themes**: Soviets lightning, because it chains between people who stand close, punishing bunching in doorways; Allies cryo and prism; Empire psionics and arrows that bounce off walls. Fire or poison can be a later Soviet unit, not their identity (2026-12-20).
- [Settled] **The Allies are Europe and the USA**; flag and insignia stand for both: stars around it, wings clear and layered, bars turned sideways (2026-12-19).
- [Settled] **The Allies look sleek**: "modern American European", "a bit further in technological advancement": thick flat screens and cool light. They share the era's devices, such as tape machines, but in their own model (2026-12-26).
- [Starting point] **The world**: the late 1970s to mid 1980s in an alternative universe, split between the Allies (USA, Canada, Europe up to the Iron Curtain), the Soviets and the Empire (China, Indo-Pacific, Australia) (2026-12-24, 2026-12-25).
- [Settled] **Every faction plays its own soldier**: conscript, Peacekeeper, Imperial soldier. The kits (rifle, SMG, shotgun) are shared, and a kit never turns a player into another faction's unit, as in the browser game. "I just want to test it out like that." (2026-12-19, Q71) Later unit types may have more than 100 health (2026-12-26).
- [Settled] **Teams and factions are two things**: any faction can play on any side, the Empire too: "it should be swapable and work seamless". No harm to teammates (2026-12-27).
- [Settled] **A role reads the same in every faction from the high camera**: weapon and outline shared, faction detail on headgear, shoulders and coat. Rejected: one recoloured uniform per class (2026-12-15).

### Tiers and progression

- [Settled] **The gun decides the role; the faction decides how you play it.** Tier 1 guns are identical across factions. Why: the safety net against one dominant gun. Each faction's soldier gets one trait (Q99). From Tier 2 up, weapons are faction-only. Why: a looted special gun becomes a prize: you had to kill someone for it and lose it when you die (2026-12-20).
- [Starting point] **Weapons level up in a match**, and a dropped gun keeps its level. Why: whoever kills a hot player takes it upgraded: a bounty and a comeback. No marking while carried; sound and effects show the level (2026-12-20, Q82).
- [Starting point] **Melee is a hit with your own weapon** (a rifle butt), plus XIII-style props to bash or throw; a sneak attack can kill. Why: houses become even more the infantry's turf (2026-12-20). "Some kind of cool melee pvp too with the chairs and such", bottles too, each kind with its own throw, and comic words: "BONK!" (2026-12-28, Q115).

### Maps

- [Settled] **The first real level is `L_MidtownMadness`**, two teams, Allies against Soviets, after Mustafa's drawing of an island. Hills as high as the Gym's Hornet ramp (3.5 m), harvesters at the sides, tech boxes at three spots, a grand casino in the middle as "mainly like a infantry area". It "will play in Dusk or evening". Plan approved, grey version first (2026-12-27). Three teams stay the goal (2026-12-23).
- [Settled] **Spawns** are fixed for testing; "in the future: its always random" (2026-12-27).
- [Settled] **The casino's ramps** point sideways to the small rocks, mirrored, not to the water (2026-12-27).
- [Settled] **Map 01 keeps its scale** (about 370 m across) **and its 3.5 m centre and hills for now.** Symmetrical. A silo per base replaces the refinery; the factory's place follows the buy terminal. The camera starts facing the centre, per base. The crowd test runs here (2026-12-19, Q37, Q38, Q41, Q42, Q58).
- [Settled] **Map 01's ground uses both routes**: a Landscape painted with Astra's textures, and her meshes for edges a brush can't make (2026-12-20, Q80). Dress it in folders other than `Map01`, which a rebuild deletes (2026-12-19, Q76).

## Combat, Weapons, Damage & Armour

- [Settled] **One parent class for all weapons**, "definitely": `BP_WeaponBase` holds the shared logic, each gun is a child, enums cover fire mode and damage type, and the numbers sit in `DT_Weapons` side by side. Why: "Cleaner, more efficient, easier to adjust." Each gun keeps its own effects, sounds, look and shots through slots on the parent (2026-12-20, Q88).
- [Settled] **A damage-type against armour-type table, early.** Why: tuned without touching Blueprints, before more weapons and vehicles arrive (2026-12-20).
- [Settled] **You aim exactly where you point**, on a soldier from boots to cap, on the Leaper too; a low wall still stops a shot at his legs. The shot is exact, only the picture glides. At a wall he takes the gun down and can't fire until there is room (2026-12-25, Q110).
- [Settled] **Shots always show**: an unseen enemy's tracers and hit marks show and his shots are heard. Rejected: hiding them with his rifle (17 December). Shots get their own trace channel (2026-12-19, Q59, Q47).
- [Settled] **Two aim lines**, after Foxhole, "in our own artistic style", seen only by their owner: a thin dark line that thickens on its way to where the shot stops, then a red cross and fine red strokes to the cursor when the shot doesn't get there. A thin light edge, on by default, with a menu option: Normal, Thin, Off (2026-12-25). Every weapon needs a `Muzzle` socket and the shot-line interface (2026-12-15).
- [Starting point] **Fire only while aiming, for now** (2026-12-19).
- [Starting point] **AMK-9** (the web game's AMK-9 v4): a heavy long-range bolt-action with one round, 45 damage (three shots, two if one hits the head), instant hit, aim point raised 120 cm on floors. With a round in, R does nothing (2026-12-16, Q20, Q50, Q51, Q53, Q54; damage 2026-12-26).
- [Starting point] **A headshot does 1.5 times the damage** with every gun; the head is a ball that goes with the running soldier (2026-12-26).
- [Starting point] **Active reload, Gears of War style**: a bar at the bottom left, switchable off; pressing in the sweet spot (about 70 to 75%) finishes it almost at once; a miss adds about 1 s. No jam. Unchanged until playtests (2026-12-19, Q52, Q61).
- [Starting point] **TYPE-69** (SMG): side-fed, the magazine curving "forward where the gun is facing". Numbers from Mustafa's spray tool ([`STATE.md`](STATE.md)), spread sideways only. Like the browser SMG, after Foxhole's: very strong up close, bursts all over past about 10 m. Its 0.1 s a shot and 13 rounds are his (2026-12-21, Q72).
- [Starting point] **The Tier 1 shotgun as a double barrel**, with the Testlines Bagpipe's numbers ([`PARKED.md`](PARKED.md)). Basic, not bad: "we just scale up". Shelved (2026-12-22, Q102).
- [Starting point] **BreakRifle**: a break-action rifle with one heavy round, "like anti-tank rifle. Kind of": good against light and medium vehicles, the Hornet included. 80 damage; what that does to each kind of armour is Q114. It costs 400 (2026-12-23, 2026-12-26, Q111).
- [Starting point] **Four pistols**, one per faction and a revolver for all; 8 rounds each, the revolver 6. Held in one hand, upright at the shoulder; while aiming the left goes behind the back: "a bit of gentlemen way of shooting" (2026-12-23).
- [Starting point] **M1 Garand** (Astra's M64): 8 rounds, a ping after the last, in dark walnut so it doesn't look like the AMK-9 (2026-12-23).
- [Starting point] **Every gun throws its casing**: distinct looks, no shadows, cheap; it lies about 10 s, and you hear two nearby at most. No pump sound on the SP-70 (2026-12-24).
- [Starting point] **Sound reach**: shots full volume to 15 m, heard to 130 m; reloads to 30 m (by ear: Q55) (2026-12-19).
- [Settled] **Indoors a shot gets a gentle room echo**, never a cut, which "sounds very bad". Astra's hall version "should be used the most", the medium one only "in very closed environments", the small one from 50 m; outdoor shots stay (2026-12-24).
- [Settled] **Punch is a priority in VFX and sound.** Reference: the Springfield in Medal of Honor: Allied Assault: a sharp crack, a heavy thump, an echo tail (2026-12-15). Mustafa brings the sound files; no SFX tool (Q36).
- [Starting point] **A big explosion**: violent boom, thick smoke, holes "like its paper burning", scraps, gone ([skill](../.agents/skills/vfx-tech-artist/references/comic-blasts.md), 2026-12-22).
- [Starting point] **Comic gunfire** on all nine guns (2026-12-25, 2026-12-26). Bullet holes fit the surface, six kinds. A thin smoke trail for the AMK-9 and the BreakRifle. A tank shell leaves one of three craters in any wall, never missing bricks; its crumbs stay 6 s; its ring has the firing team's colour beside the white.
- [Starting point] **Gun words**: only your own shots; beside the head, away from the aim. Pistols small (POW!, TAK!), SMG bigger (BRR.., TAK!, TAK TAK!), rifles biggest (AMK-9 BANG!!, BreakRifle BANG!! or BAM!), tanks their own size (THOOMP!, BANG!!). A word "splats in" like a shot, the next lands on top while the last shrinks away; automatic guns stack them, big to small (2026-12-25).
- [Settled] **Headshot panels**, after XIII: two comic panels taken live from the fight, only for headshots that kill, only on the shooter's screen. All three factions, with their emblem and word: DANG! (Allies), BANG! (Empire), WHACK! (Soviets). Guns keep their own paint. Options: eight places, Normal, Small or Off. It works for any later unit too (2026-12-26, Q35).

### Movement and the soldier's feel

- [Starting point] **Turning**: "snappy, responsive top-down shooter turning with clean tunable knobs" (2026-12-20), not the instant snap that looked "unprofessionally snappy". The planted feet it gave up: Q104.
- [Starting point] **Raising the gun** takes a rifle 0.25 s, "smooth in a slightly realistic way", and a shot doesn't wait for it; the shotgun's stock presses into the shoulder; the Conscript's elbow shows beside the rifle (2026-12-23, Q109).
- [Starting point] **Crouch**: hold; eyes and hit height drop now, and half speed goes on once the crouched walk is in, which Mustafa makes himself (2026-12-21, Q98).
- [Settled] **Two rifle runs**: A, two hands, is the normal run. B, a low one-hand carry, plays a second or two after rising from a crouch, after a vault and under fire: a hit, or a shot within 3 m, if he starts running within 1 to 2 s (2026-12-21, Q79). The TYPE-69 runs in B only, until its magazine is fixed and a Band of Brothers one-hand carry exists (Q73). Run 20 is the baseline (2026-12-20, Q68).
- [Starting point] **Climbing**: every ground-floor window is a way in, and broken walls can be climbed (heights: [`KIT_SPEC.md`](KIT_SPEC.md)) (2026-12-14, Q12, Q18). "I do want vaulting and such in our game", with clips from Epic's animation set where they fit: also running, crouching, picking up a weapon (2026-12-28, Q106).
- [Starting point] **Deaths** should react to the hit and may be goofy; nine examples wait for a pick (2026-12-26, Q116).
- [Settled] **The rifle rests across his body** standing and walking, as on the conscript drawing (2026-12-14).

## Camera, Vision & Controls

- [Settled] **At a manned gun the camera turns only as far as the gun can**; on foot the middle-mouse turn stays free (2026-12-18). Camera numbers: [`ART_DIRECTION.md`](ART_DIRECTION.md).
- [Starting point] **Vision follows the browser game**: a 190° cone from the eyes, no distance limit; only enemies hide; your own eyes only. What either soldier stands on never hides; a building in between does, a lower one included (2026-12-16, Q32).
- [Settled] **Teammates behind walls show as a light-green outline**; enemies only while seen (2026-12-14).
- [Settled] **The circle also opens outside**, when a building or tree stands between the camera and your own soldier, as in a tight alley. It never gives an enemy away: "there is the wall. It's just the occlusion mask not showing the wall." The vision cone alone decides who shows. No volume per house; trees start with the same circle. It leaves 90 cm of the wall standing (2026-12-24, 2026-12-26, Q28, Q112).
- [Starting point] **Seeing inside buildings**: your floor's camera-facing outer walls drop in 0.2 s to just above the ground-floor sill, so windows show as notches; upper floors and roof hide, keeping their shadows; a circle opens what is nearer the camera than the soldier (sizes: [`KIT_SPEC.md`](KIT_SPEC.md)). Walls only drop, and what hangs on them drops too; the cursor skips hidden pieces (2026-12-15, Q28). Walking out, the roof is back at once: "Just snap back." (2026-12-24, Q113)
- [Settled] **The vision shade is a debug view** (key B) (2026-12-17).
- [Settled] **Motion blur off** (2026-12-13, Q08).
- [Starting point] **Menu**: basic, slightly see-through, graphics only. Nothing the game camera sees may disappear, and the comic look holds at every quality level (2026-12-15).
- [Settled] **The buy menu** runs on Unreal's Common UI, for menus only, not the HUD. One menu, a look per faction: Soviets the green tube screen (Astra's B), Allies "the Wedge", 50 to 75% of the screen. Soldiers and guns all in the screen's colour: "I like its consistent style". Damage as boxes out of 100 health with the headshot beside it, no "shots to kill" (2026-12-26, 2026-12-27).
- [Settled] **At the terminal**: a hit leaves the menu open, only dying closes it; a terminal serves its own faction only, "this way you can only swap in the base" (2026-12-28).
- [Settled] **Highlights are a simple separate effect** that stands still, never the comic outline (2026-12-27).
- [Starting point] **Textures by quality setting**: 4K on Ultra, 2K below it; the per-asset 2K caps come off, and the setting does the dropping. At the game camera the two look the same (2026-12-21).
- [Settled] **Graphics quality without C++**: a device profile sets the texture sizes, a script a minimum LOD per level (Low 3, Medium 2, High 1, Ultra by distance), because `r.ForceLOD` doesn't work in a shipped build (2026-12-19, Q56, Q57).
- [Settled] **On Ultra a model shows its best version at the game camera** wherever you can see the difference: chairs, trees, the Headquarters. The Peacekeeper and the Imperial soldier stay as they are (2026-12-25).

## Art Direction, Comic Look & Modular Kits

Values: [`LOOK.md`](LOOK.md), [`ART_DIRECTION.md`](ART_DIRECTION.md), [`KIT_SPEC.md`](KIT_SPEC.md).

- [Settled] **The Living Comic look is a post-process**: depth and normal ink in dark brown, 2–3 cel bands (2026-12-11).
- [Starting point] **The look stays as it is**, tweaked case by case, so the district keeps its own material (2026-12-21, Q96).
- [Settled] **No line boil**: smooth, steady lines fit the lighting; wobble 0.23, with the player excluded because it's noticeable up close (2026-12-12).
- [Settled] **Hatching only in cast shadows on the ground**, world-fixed; it fades before the game camera's distance (2026-12-14, Q16).
- [Settled] **Unreal's tonemapper stays**, because replacing it crashed on Play stop; Exposure Compensation 0 (2026-12-12).
- [Settled] **Soldiers have the sharper outline**: full around the body, half on small parts such as horns and ear flaps, thin inside (values: [`LOOK.md`](LOOK.md)). Mustafa: "Keep the new outline" (2026-12-26; heavier lines rejected, Q17).
- [Settled] **Two golds** for the whole game, soft and strong, painted, not real metal; the pale one is out. The strong one "lookes better at night/evening" (2026-12-28).
- [Settled] **Hades may lend ideas**, such as its "faked style of gold", not its designs (2026-12-28).
- [Settled] **Foliage look**, final: no engine ink on vegetation; a painted leaf edge in deep green-brown, never near-black; greens unchanged; flower heads too (values: [`LOOK.md`](LOOK.md)). Picked by eye, so it changes only when he asks (2026-12-14, Q01, Q02, Q22). Mustafa asked, so the old blossom tree and hedges are replaced (2026-12-26).
- [Settled] **Brick**: today's Townhouse brick is the reference for every brick kit; its lighter bricks help the soldier read (Q14). One red, varied per building, not per piece (Q25). Plinth, mortar looks and raised bricks: [`KIT_SPEC.md`](KIT_SPEC.md) (2026-12-14, Q24).
- [Settled] **Roofs**: mansards weathered green `#75988A` (proof A); tiled roofs `#A98470` (2026-12-14, Q30).
- [Settled] **The Leaper follows its artwork**: gritty metal, deep red plates, dark-ringed bolts, no painted light or hatching, since the game draws those (2026-12-14). Newer: closer to "the brutal daunting look", turret and seat unchanged, blades with a few scratches only, and two paints, fresh and damaged (2026-12-25).
- [Settled] **The Imperial soldier follows his artwork**, plus pads on both shoulders and helmet centre lines; the conscript's capsule and hit heights (his crest is for looks), shared animations. (2026-12-19, Q74). The conscript has no belt button (2026-12-11); his second look is in: closer to the artwork, thick shoulder boards, gentle folds, a clean back (2026-12-28).
- [Settled] **Kits** (measures: [`KIT_SPEC.md`](KIT_SPEC.md)): doors and windows are real openings; open ones get a darker, cooler interior, to read as a way in (Q15). Shaped parts are modelled, never flattened to save triangles, because they carry the style (2026-12-14).
- [Settled] **Ruins match their building type**; a climbable break reads as a rubble slope or steps, any other break is jagged (2026-12-13, Q12, Q13).
- [Settled] **The casino** is clean; the worn paint is a second variant, not the standard. Outside one tall stone pillar per place, the clock a loose piece; inside both halls, bright red and dark red. The laurel ropes "look too cheap": two different ones needed (2026-12-27, 2026-12-28).
- [Settled] **The Allied base** gets the "Departures" inside (2026-12-27).
- [Settled] **Two sets of town houses side by side**, Astra's calm ones and Claude's grand ones, made to fit one street ([`KIT_SPEC.md`](KIT_SPEC.md)) (2026-12-28).
- [Settled] **The Headquarters' hall** is furnished like a real one, retro, with lamps as real objects. Its buy terminals are Astra's wide "Quartermaster" with a green screen: helmet, rifle, tank (2026-12-25).
- [Settled] **Lighting waits for its own conversation**, time of day included; until then nobody places lights (2026-12-24).
- [Settled] **Textures never below 2K in the game**: foliage and flora 2K, being small and far; big things 4K. Rejected: the Hornet's 1024 cap (Q06). Procedural materials are baked; variety from one cheap shared layer such as decals (2026-12-15, Q31).
- [Starting point] **LODs are generated in Unreal**, not Blender; a lighter level becomes the main one if it looks the same side by side (2026-12-13, Q06).
- [Starting point] **Kerb standard**: kerb top +15 cm, pavement +12 cm, so 3 cm of stone shows (2026-12-18).
- [Settled] **Two showcase gyms**, identical but for the light: `L_Gruender_District` and `L_Gruender_District_Dusk`: no ground museum; the first gym stays until Mustafa cleans it (2026-12-21, Q97, Q80).
- [Settled] **Visual questions are judged by eye** on a comparison page ([`HANDOVER.md`](HANDOVER.md)); a paper-white floor is the neutral test surface (2026-12-13).
- [Settled] **Approved looks** change only when Mustafa asks; [`KIT_SPEC.md`](KIT_SPEC.md) marks them per kit (2026-12-20)

## Performance, Architecture & Tooling

- [Settled] **The 48-player guardrail** is mandatory: [`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md) first, for every chat that designs, builds or imports (2026-12-19).
- [Settled] **No quiet trade of an approved look**: both versions side by side from the game camera; Mustafa picks: "I don't want the quality nor the fidelity of the assets to suffer (very important)." (2026-12-19)
- [Settled] **No bloat**: "We don't want a game with random bloat! everything must look as good as possible while we do our best to keep it as optimized as possible" (2026-12-25). Anything new comes with its measured cost.
- [Settled] **Approved performance work**, each in an isolated copy, nothing visible changed: the shutdown failure; local-player ownership; the see-through swap; the movement data. The rest waits for his word (Q85, parked); budgets stay Astra's proposals (2026-12-20).
- [Settled] **The floor machine** is a mid-range PC at Medium, about the middle of Steam's players (specs: [`STATE.md`](STATE.md)); his laptop at Epic is the reference (2026-12-20, Q86).
- [Starting point] **Frame rate**: 60 FPS with 48 players is the bare minimum on the floor machine, 144 the goal on strong PCs. "Just build the game first, and we can optimize it over time." (2026-12-21, Q86)
- [Settled] **Blueprint only; C++ waits** until networking or performance needs it (2026-12-19).
- [Settled] **Clean Blueprints**: commented, no "spaghetti bloat"; "clean and optimized code that won't bite us in the ass later. Also code that I can manage easier myself too" (2026-12-20, 2026-12-21). The Unreal Assistant documents them, so Mustafa can tune them (2026-12-13).
- [Settled] **UE 5.9 with Lore** on a local server, not Perforce (2026-12-12). Content under `/Game/Shamble/` (the project's `docs/FOLDERS.md`); Mustafa moves assets himself, then Fix Up Redirectors, save, check in (2026-12-13).
- [Settled] **Naming**: anything new follows [`Namingconventions.md`](Namingconventions.md), for consistency; old names stay and kit pieces keep their pattern, because Astra's scripts and installs find assets by name (2026-12-21).
- [Settled] **Tool split**: the Unreal Assistant does everything in Unreal, gun logic included; Astra does Blender models, textures and the look of what she installs (2026-12-20). Animation, Blender included, is the Claude animation thread's, which may change her soldier Blueprints for it (2026-12-23).
- [Settled] **One backup copy per file**, the last good one; test files and replaced files go after a job (2026-12-24).
- [Starting point] **Animation**: all soldiers share Manny's skeleton, so his clips need no retargeting (2026-12-11). Epic's Game Animation Sample: try it (Q21, Q106).
- [Settled] **Animation is judged from the game camera**: "All that matters is that it looks like these actions are happening"; finger work is "unecessary cost" (2026-12-22).
- [Settled] **Working with Astra**: big jobs in stages with a stop after each, proven on a grey blockout first; test on a copy: "show me the comparison before replacing anything live"; models come through her (Q23); props merge only after detailing, sources kept (2026-12-18).
- [Settled] **Astra's library**: `D:\ChetGTP\outputs` holds assets before Unreal, docs in `outputs\Docs`; she keeps her own folder (Q62). One main folder per subject, all vegetation in one place; dead folders go to `_holding`, which Mustafa decides on. Once a version is in the engine its archive goes, keeping the live rollback (2026-12-20). Beyond that: don't move what works, tidy once later (2026-12-21, Q90 to Q95).
- [Settled] **Astra's rules, notes and skills are on GitHub** ([`astra/`](astra/README.md), [`.agents/skills/`](../.agents/skills/README.md)); GitHub's `main` is the master, the PC at most a step ahead until pushed (2026-12-19, Q66).
- [Settled] **Rules that steer AI tools are plain sentences with their reason**, no capitals or "never" for weight. Game rules stay concrete and may say "never" (2026-12-18).
- [Settled] **This repo** is the memory across chats, kept by [`../AGENTS.md`](../AGENTS.md): "update the repo" means summary or data, without bloat (2026-12-14, Q10, Q11; restructured 2026-12-21).
