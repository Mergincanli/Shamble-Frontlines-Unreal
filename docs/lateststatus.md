# Latest status

**Written: Friday 18 December 2026, 00:11 (Amsterdam time).** By Claude, the advisor chat, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions) and `DECISIONS.md`. A chat that takes over the advisor role reads `HANDOVER.md` first.

> The work of 17 December comes from the Unreal Assistant's two reports of that evening, as Mustafa pasted them. The advisor chat couldn't reach the PC on 18 December, so it wasn't checked against the files, and this repo's copy of the project docs (`unreal-project/`) is still from 16 December, 12:40, in the old flat layout.

> **Added 18 December, 19:55:** the Leaper's gunner seat is built. Two decisions of this evening are built too, as the Unreal Assistant reports: at the gun the camera turns only as far as the gun can (60° to each side; Q63, Q64), and the gunner holds the handles instead of the rifle's aiming pose (Part A; Part B waits for Mustafa's go; Q65). The shared seat piece of 17 December is not built. Astra's first blockout of the Imperial soldier, the Empire's tier-one infantry, matches its artwork in outline; a second pass is prompted. Astra's rules, her handover notes and her two skills are on GitHub for her cloud chats (Q66; the notes and skills since 20:20). The rest of this page is from 00:11.

> **Added 18 December, 22:15:** the gym pass is back (saved 21:45, as the Unreal Assistant reports): the museum is tidied, a Combos row shows seven ways the kit pieces join, the sound range stands on the Gym's east edge, and the Hornet's gun shows its reach in green and red. Three things are Mustafa's to pick now: the Hornet's dip (Q34), how far the sounds carry (Q55) and the wall join (Q67). New that evening: in his Play view the soldier and the rifle look soft and the line under the rifle is too heavy. He wants both crisp and that line thinner (decision of 18 December); a prompt for the Unreal Assistant is written.

## In short

- **16 December:** the AMK-9 got one round and a Gears-style active reload with a bar, and its shot now carries 130 m. The project's docs were sorted into topic folders.
- **17 December:** the Unreal Assistant, on Fable 5.2, reviewed the project and made seven fixes, among them timers set to 0, hidden enemies flashing at a refresh, E going through the soldier only, and the see-through's inner walls. Then it rewrote the docs to match the game as it stands.
- **Decided:** three teams of 16, the vision shade stays a debug view, and one shared seat system for vehicles.
- **For the walk of 18 December:** Q59 to Q62. Q59 is a clash with a decision: since 17 December an unseen enemy's tracer is hidden, while the decision of 14 December says shots never hide.
- **Waiting:** the big task (Q60; most likely the Leaper's Part 3) and the vision change for lower buildings. The gym pass is done since 18 December, 21:45.

## What the project is

- Shamble Frontlines is Mustafa's team shooter with three factions (Soviets, Allies, the Empire), seen from a high camera. Look: "XIII meets Red Alert 3, lit like Planetary Annihilation", a living comic.
- The browser game continues and is being rewritten in Rust. The Unreal version is its own game with its own art rules, and it takes over the browser game's loop and numbers.
- This repo holds text only. The Unreal project lives on his PC and is versioned with Lore.

| Tool | Job |
| --- | --- |
| Mustafa | Designs levels and tunes in Unreal, and makes every decision. |
| Unreal Assistant | Work inside Unreal, on Opus 5.5 and, on 17 December, Fable 5.2. It writes every task up in the project's `docs` and saves every prompt it gets in `docs/prompts`. |
| Astra (ChatGPT / Codex) | Blender modelling, texturing and audits. It also installs its work in Unreal and writes its own change-log entries; its prompts are kept in the project's `docs/Astra/prompts`. |
| Nano Banana (Gemini) | Concept art. |
| Advisor chat | Reviews reports and screenshots, checks them against the files, writes the prompts, keeps this repo. |
| Voice chat | Talks open questions through with Mustafa and writes the session notes. |
| Lore | Version control for the Unreal project, local server only. |

## Where each thing stands

| Item | Status | Next step |
| --- | --- | --- |
| Camera | Works | The starting turn per base (Q42) |
| Comic look | Works | Darker interiors (Q15) |
| Vision rule | Works; the shade stays a debug view (B); since 17 Dec no flash of hidden enemies | Unseen enemies' shots (Q59); lower buildings hide roof enemies (prompted, Q32); teammates' green outline |
| Seeing inside | Works in House B; three inner-wall faults fixed, about 1.0 ms a frame (17 Dec) | Every house; things on walls; real stairs |
| Rifle | One round, active reload with a bar, 130 m reach, sound | How it feels (Q61); walk and strafe |
| Hornet | Drives, aims, fires; its look passes; E through the soldier; the gun's reach view (18 Dec) | Mustafa picks the dip in the reach view (Q34) |
| Leaper | Walks on its own legs; E through the soldier | Part 3 on the shared seat system: the gunner, the leap (Q60) |
| Map 01 | Blockout built; Mustafa has started dressing it | Scale and heights for 48 players (Q37, Q38); refinery or silo (Q58) |
| Menu | Graphics quality; "Reload bar: On / Off" | The check per quality level; Q56, Q57 |
| The Gym | Museum, wall gallery, test houses, vehicle spot, Leaper lane; since 18 Dec the Combos row, the sound range and the gun reach block | The wall join (Q67); the sounds by ear (Q55) |
| Townhouse kit | Up to date; roof A; balconies; decals | Colour per building (Q25), plinth (Q24) |
| Brick variety | Proofs in Unreal | Pick the rollout route |
| Foliage and flora | Leaf edges as a setting; leaf knots; Urban Flora V2 with petal lines | None |
| Damage set | Stage 2 folder at Astra | Check its report |
| Game loop | Decided: the browser game's loop, in slices; three teams of 16 | Buy terminal first |
| Project docs | Sorted into topic folders; 631 links checked, none broken (17 Dec) | Folders final? (Q62); sync this repo's copy |

## What was done since 16 December, 15:10

1. **AMK-9 pass** (16 December, 15:50, checked against its write-up): one round; the reload starts 0.3 s after the shot; R in the sweet spot (70 to 75% of the bar) runs the rest 4 times faster, and a miss slows it to end 1.0 s later. Measured shot to ready: 2.49 s, 2.00 to 2.06 s with a perfect press, about 3.5 s after a miss. The bar sits at the bottom left; the menu's "Reload bar: On / Off" is kept between sessions. Shots go silent at 130 m.
2. **Docs sorted** (16 December, 16:20) into topic folders. Mustafa then moved `3C/camera` to `Camera` and added `Controls`; by 17 December every link resolved again.
3. **Review and fixes** (17 December, reported): three fixes after a review of the project (in the project's change log, not seen here), then four more:
   - a timer set to 0 now means the next frame, not never (11 timers in the rifle, the dummy and the Hornet);
   - vision: a refresh no longer flashes hidden enemies, new enemies start hidden, and a hidden soldier's rifle hides with him;
   - E is read once, by the soldier (`IA_EnterVehicle` in `IMC_Default`), who asks the vehicle (`BPI_Vehicle`): no more ending up in the wrong one;
   - see-through: three inner-wall faults fixed, about 1.0 ms a frame in House B (was 1.5 to 1.7).
4. **Docs brought up to date** (17 December, reported): the handoff rewritten as of that night, the Blueprint guide's asset list by area, the date tables from the real file times, and the menu doc after the editor's restart.

## Decided

The full, dated list is in `DECISIONS.md`. New since the last snapshot:

- **Three teams of 16** (16 v 16 v 16); the vision shade stays a debug view for now.
- **One shared seat system for vehicles:** one piece for getting in and out, every seat on it; the Leaper's turret is the second seat. `BPI_Vehicle` is the first step.

## Open questions

The full questions are in `QUESTIONS.md`.

- **New for the walk:** Q59 an unseen enemy's shots; Q60 the big task; Q61 how the active reload feels; Q62 the doc folders.
- **Still open:** Q37 and Q38, Map 01's scale and heights, now for 48 players; Q58 refinery or silo; Q42 the camera's starting turn; Q46 to Q49 before the Leaper's Part 3; Q55's reverb; Q56 and Q57 the menu's routes; Q29 the driver's gun.
- **After a build:** Q44 the leap; Q34 the Hornet's dip.

## To do, in order

The full list is in `OPEN.md`.

1. The walk: Q59 to Q62, then the older ones.
2. The big task (Q60). The advisor updates the Leaper's Part 3 go for the shared seat and E after the walk.
3. Check in to Lore.
4. The vision change. The gym pass is done (18 December).
5. Sync this repo's copy of the project docs when the PC is reachable.
6. The buy terminal.

## Risks and known problems

- Since 17 December an unseen enemy's tracer and hit marks are hidden, against the decision of 14 December that shots never hide (Q59).
- Shipping and Test builds have no `r.ForceLOD`, so the menu's detail caps for static meshes work only in the editor and Development builds (Q57); the texture rule is not in the menu yet (Q56).
- Unreal puts the listener's room reverb on every sound, not the shooter's (Q55).
- The Leaper's root bone has a scale of 100 since its import (Q49), and its legs block sight until there's a shot channel (Q47).
- A rebuild of Map 01 deletes its `Map01` folders: dress it in other folders.
- Several chats and Astra work in the same editor. On 17 December a save that wasn't the Unreal Assistant's ran in the middle of its task; nothing half-done went to disk.
- The Lore store exists only on the PC.
- This repo's copy of the project docs is behind: 16 December, in the old layout.

## Numbers worth knowing

| Thing | Value |
| --- | --- |
| Camera | 24.5 m up, 34.7 m back, 13 degree vertical lens, 30.7 degrees down |
| On screen at 1920 x 1080 | soldier 169 px tall, 1 m about 112 px, a rose about 18 px |
| Soldier | runs 6.3 m/s, 3.47 m/s while aiming; eyes 165 cm |
| Kit grid | bay 400 cm, storey 350 cm, wall 40 cm, mansard roof 250 cm, ground-floor sill 95 cm |
| Climbing | steps up to 45 cm, ledges up to about 1 m |
| Vision | eyes 165 cm, 190° cone, 0.1 s fade |
| See-through | walls drop to 125 cm in 0.2 s, circle 250 cm |
| Texture sizes | never below 2K; flora 2K, big things 4K |
| Faction colours | Soviets #D41414, Allies #1F6FF0, Empire #993486 (starting point) |
| Rifle | 50 damage; one round; 2.49 s from shot to ready (2.00 to 2.06 s with a perfect press, about 3.5 s after a miss); sweet spot 70 to 75% of the bar |
| Sound reach | shots full to 15 m, heard to 130 m; reloads heard to 30 m |
| Teams | three teams of 16 (decided, not built) |
| Hornet | 3.05 x 1.01 x 3.06 m; 12 m/s; gun ±60°, 40° up, 17.5° down |
| Leaper | 6.50 m between the planted leg tips, 5.01 x 7.50 x 4.46 m with its legs; walks 6 m/s; steps up to 110 cm; gunner's arc 120° |
| Map 01 | about 370 m across; centre and hills 3.5 m; 20.4 s from base C to the centre ramp |

## How Mustafa works

- He often dictates by voice. Read for the intent.
- He wants short answers, an honest verdict and ready-to-paste prompts per tool.
- Decisions are his. Numbers are starting points.
- Judge every asset from the game camera, and judge colour and value in Unreal.
- For visual questions he wants a comparison page: the screenshot next to an edited mock-up.
- "Good job" or "well done" from him marks a prompt worth saving under `prompts/`.
