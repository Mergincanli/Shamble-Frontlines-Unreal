# Latest status

**Written: Wednesday 16 December 2026, 15:10 (Amsterdam time).** By Claude, the advisor chat, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions) and `DECISIONS.md`. A chat that takes over the advisor role reads `HANDOVER.md` first.

## In short

- On 15 and 16 December the Unreal Assistant built an in-game menu with graphics quality, the Leaper walking on its own legs, the rifle's sound with ammo and a round-by-round reload, and the blockout of Map 01. Astra rolled the comic flower heads out to all the urban flora.
- Mustafa's walk of 16 December (wrapped up 14:50) answered about half of Q32 to Q57: one round for the AMK-9 with a Gears-style active reload, a 130 m reach for shots, the Leaper's gunner seen and shootable, open centre harvester spots with chip-in from anywhere, and lower buildings hiding roof enemies.
- Four prompts for the Unreal Assistant came out of it (16 December, about 15:05): the AMK-9 pass, the Leaper's Part 3 go, a gym pass and the vision change.
- The leap didn't fail on the walk; it isn't built yet. Part 3 hadn't run: nothing in the change log since Map 01 at 12:10.

## What the project is

- Shamble Frontlines is Mustafa's team shooter with three factions (Soviets, Allies, the Empire), seen from a high camera. Look: "XIII meets Red Alert 3, lit like Planetary Annihilation", a living comic.
- The browser game continues and is being rewritten in Rust. The Unreal version is its own game with its own art rules, and it takes over the browser game's loop and numbers.
- This repo holds text only. The Unreal project lives on his PC and is versioned with Lore.

| Tool | Job |
| --- | --- |
| Mustafa | Designs levels and tunes in Unreal, and makes every decision. |
| Unreal Assistant | Work inside Unreal, on Opus 5.5. It writes a file for every task in the project's `docs` and saves every prompt it gets in `docs/prompts`. |
| Astra (ChatGPT / Codex) | Blender modelling, texturing and audits. It also installs its work in Unreal, writes its own change-log entries and saves its prompts in the project's `docs/prompts`. |
| Nano Banana (Gemini) | Concept art. |
| Advisor chat | Reviews reports and screenshots, checks them against the files, writes the prompts, keeps this repo. |
| Voice chat | Talks open questions through with Mustafa and writes the session notes. |
| Lore | Version control for the Unreal project, local server only. |

## Where each thing stands

| Item | Status | Next step |
| --- | --- | --- |
| Camera | Works | The starting turn per base (Q42) |
| Comic look | Works | Darker interiors (Q15) |
| Vision rule | Works; the shade is a debug view (B) | Lower buildings hide roof enemies (prompted, Q32); teammates' green outline |
| Seeing inside | Works in House B | Every house; things on walls; real stairs |
| Rifle | Fires; magazine of 5, round-by-round reload, sound, bolt sounds | One round, active reload, 130 m reach (prompted); walk and strafe |
| Hornet | Drives, aims, fires; its look passes (Q33) | Its gun's reach view in the gym pass, then the dip (Q34) |
| Leaper | In Unreal; legs solved to Astra's rig; drives and walks | Part 3 go prompted: gunner seen, the leap |
| Map 01 | Blockout built and checked | Walk it (Q37, Q38), then dress it; refinery or silo (Q58) |
| Menu | Works; graphics quality Low to Ultra | Check after an editor restart; Q56, Q57 |
| The Gym | Museum, wall gallery, test houses, vehicle spot, Leaper lane | Gym pass prompted: tidy, combos, sound range, gun reach |
| Townhouse kit | Up to date; roof A; balconies; decals | Colour per building (Q25), plinth (Q24) |
| Brick variety | Proofs in Unreal | Pick the rollout route |
| Foliage and flora | Leaf edges as a setting; leaf knots; Urban Flora V2 with petal lines | None |
| Damage set | Stage 2 folder at Astra | Check its report |
| Game loop | Decided: the browser game's loop, in slices | Buy terminal first |

## What was done since 15 December, 13:30

1. **Flower heads** rolled out to the 14 urban flora meshes (Astra, 13:25): one shared petal material, 195 heads, each turned and mirrored on its own.
2. **Menu** (14:30): Escape or P; Resume, Options with Graphics Quality, Main Menu as a placeholder; the game keeps running. The quality levels never shrink the resolution, the view distance or the foliage, and keep the sun's shadows. Detail levels are capped per level.
3. **Leaper, Part 1** (23:35): exported from Astra's Blender file by script, imported with its 29 bones and four detail levels, team colour material, checked against her measurements to 0.0001 cm.
4. **Leaper, Part 2** (16 December, 00:55): `CR_Leaper` solves each leg as Astra's rig does, to 0.0001°. `BP_Leaper` walks in diagonal pairs, its hull following the feet; planted feet slide at most 0.06 cm on flat ground. A test lane in the Gym.
5. **The rifle's sound and reload** (11:35): the shot at the muzzle (long outdoors, short inside), bolt sounds after each shot, a magazine of 5, a reload on one clock that can change speed at any moment, which is ready for the active reload. You hear the game from the soldier, not the camera.
6. **Map 01 blockout** (12:10): built by one script from the traced layout; 20.4 s from base C to the centre ramp; water that stops walking, not sight.
7. **Walk answers** (14:50): see "Decided" below.
8. **Prompt archive:** Astra saved her 28 prompts of 14 and 15 December word for word (15 December, 13:53); the Unreal Assistant saves each new prompt it gets. Both are copied into this repo at `docs/unreal-project/prompts/`.

## Decided

The full, dated list is in `DECISIONS.md`. New since the last snapshot, all starting points:

- **Headshot panels** follow the vision rule (15 December); top right by default, full or half size, at most two (Q35).
- **AMK-9:** one round; the long shot outside, the short one inside; the bolt sounds stay (Q50, Q51, Q53, Q54).
- **Active reload,** Gears style: a bar at the bottom left that can be switched off, a yellow sweet spot at 70 to 75%, a perfect press finishes the reload almost at once, a miss flashes red and adds about 1 s (Q52).
- **Sound reach:** shots full to 15 m and heard to 130 m, reloads heard to 30 m (Q55, first half).
- **Leaper:** the gunner is seen and can be shot behind a shield that blocks shots from the front; the driver is safe inside and dies with it; no second player, no gunner. No extra damage on landing; health between the Hornet and the Hammer (Q43, Q45).
- **Harvesters:** the centre spots are open to every team; the browser prices; chip-in from anywhere for harvesters (Y now, F5 later), repair bots stay local; a destroyed deposit costs half to rebuild; the first harvester is always free (Q39, Q40).
- **Vision:** a lower building between you and a roof enemy hides him; the surface either of you stands on still doesn't (Q32).
- **The Hornet's look passes** with stencil 2 (Q33, Q07). No sound tool to pick (Q36).

## Open questions

The full questions are in `QUESTIONS.md`.

- **After trying them in the engine:** Map 01's scale and heights (Q37, Q38), the leap (Q44), the Hornet's dip (Q34).
- **Not discussed yet:** the camera's starting turn (Q42), the Leaper's rubble speed, shot channel, step height and root scale (Q46 to Q49), whose room's reverb you hear (Q55), the menu's routes (Q56, Q57), a gun for the Leaper's driver (Q29).
- **New:** a refinery or a silo, and where the vehicle factory goes (Q58).

## To do, in order

The full list is in `OPEN.md`.

1. Send the four prompts: the AMK-9 pass, the Leaper's Part 3 go, the gym pass, the vision change.
2. Check in to Lore, then delete the backup folder.
3. Try in the engine: walk Map 01, the leap, the Hornet's dip, the sound range, the reload bar.
4. Dress Map 01 once it feels right.
5. Restart the editor for the menu's check.
6. The buy terminal, the first slice of the loop.

## Risks and known problems

- Shipping and Test builds have no `r.ForceLOD`, so the menu's detail caps for static meshes work only in the editor and Development builds (Q57); the texture rule is not in the menu yet (Q56).
- Unreal puts the listener's room reverb on every sound, not the shooter's (Q55).
- The Leaper's root bone has a scale of 100 since its import (Q49), and its legs block sight until there's a shot channel (Q47).
- A rebuild of Map 01 deletes its `Map01` folders: dress it in other folders.
- Astra and the Unreal Assistant both work in the editor.
- The Lore store exists only on the PC, and a lot of work waits for a check-in.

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
| Rifle | 50 damage. As built: magazine 5, reload from empty 3.97 s. Decided: one round, about 2.5 s from shot to ready (about 2.0 s with a perfect reload, 3.5 s after a miss) |
| Sound reach | shots full to 15 m, heard to 130 m (decided; built at 250 m); reloads heard to 30 m |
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
