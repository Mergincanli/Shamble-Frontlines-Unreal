# Latest status

**Written: Wednesday 16 December 2026, 12:40 (Amsterdam time).** By Claude, the advisor chat, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions) and `DECISIONS.md`. A chat that takes over the advisor role reads `HANDOVER.md` first.

## In short

- Since the last snapshot (15 December, 13:30) the Unreal Assistant built four things: an in-game menu with graphics quality, the Leaper in Unreal walking on its own legs, the rifle's sound with ammo and a round-by-round reload, and the blockout of Map 01.
- Astra rolled the comic flower heads out to all the urban flora.
- 21 new questions came out of that work (Q37 to Q57). Mustafa answers them in a voice session on 16 December.
- Next: the answers, a Lore check-in, the Leaper's Part 3 (gunner and leap), walking Map 01, and the menu's check after an editor restart.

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
| Vision rule | Works; the shade is a debug view (B) | Q32; teammates' green outline |
| Seeing inside | Works in House B | Every house; things on walls; real stairs |
| Rifle | Fires; magazine of 5, round-by-round reload, sound, bolt sounds | Listening test; Q50 to Q55; walk and strafe |
| Hornet | Drives, aims, fires | Q33, Q07, Q34 |
| Leaper | In Unreal; legs solved to Astra's rig; drives and walks | Part 3 after Q43 to Q49 |
| Map 01 | Blockout built and checked | Walk it (Q37, Q38), then dress it |
| Menu | Works; graphics quality Low to Ultra | Check after an editor restart; Q56, Q57 |
| The Gym | Museum, wall gallery, test houses, vehicle spot, Leaper lane | None |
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
7. **Prompt archive:** Astra saved her 28 prompts of 14 and 15 December word for word (15 December, 13:53); the Unreal Assistant saves each new prompt it gets. Both are copied into this repo at `docs/unreal-project/prompts/`.

## Decided

The full, dated list is in `DECISIONS.md`. New since the last snapshot:

- **Headshot panels** follow the vision rule: the second angle never shows an enemy the shooter can't see (Q35, in part).

## Open questions

The full questions are in `QUESTIONS.md`. New on 16 December:

- **Map 01:** its scale (Q37), the heights (Q38), the centre harvester spots (Q39), which pad is the vehicle factory (Q40), the white square at the top tip (Q41), the camera's starting turn (Q42).
- **Leaper:** the gunner seen or hidden (Q43), the leap's controls and numbers (Q44), health and the landing (Q45), speed over rubble (Q46), a shot channel (Q47), step height (Q48), the root bone's scale (Q49).
- **AMK-9:** the short shot (Q50), the magazine (Q51), the active reload (Q52), bolt sounds (Q53), firing during a reload (Q54), how far sounds carry and whose room you hear (Q55).
- **Menu:** textures (Q56), detail levels in a shipped game (Q57).
- Still open from before: Q07, Q29, Q32, Q33, Q34, Q35 (position and size), Q36.

## To do, in order

The full list is in `OPEN.md`.

1. Answer Q37 to Q57.
2. Check in to Lore, then delete the backup folder.
3. The Leaper's Part 3, with the answers to Q43 to Q49.
4. Walk Map 01, then dress it.
5. Restart the editor for the menu's check.
6. Listen to the rifle (checklist in `unreal-project/WEAPON_AMK9_SOUND.md`).
7. The buy terminal, the first slice of the loop.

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
| Rifle | one shot per 1.2 s, 50 damage, magazine 5, reload from empty 3.97 s |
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
