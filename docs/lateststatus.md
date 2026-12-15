# Latest status

**Written: Tuesday 15 December 2026, 13:30 (Amsterdam time).** By Claude, the advisor chat, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions) and `DECISIONS.md`. A chat that takes over the advisor role reads `HANDOVER.md` first.

## In short

- Since the last snapshot (14 December, 16:15) the soldier got three game systems: he only sees the enemies his eyes can see, the walls nearest the camera drop when he goes inside a house, and an aim line shows where the shot really goes, from the muzzle of the weapon in use.
- The Hornet is in Unreal: get in, drive, aim and fire. Its looks (Q33, Q07) and its gun's dip (Q34) wait for Mustafa.
- Astra now installs its own work in Unreal: the mansard roof (proof A), sliding balconies, leaf edges as a setting, leaf knots on the vines, brick proofs, Urban Flora V2, and a flower head proof that Mustafa liked.
- The design level is now the Gym: a museum of every asset with labels, a wall gallery and a vehicle spot.
- The voice session of 15 December set the direction: the browser game's full loop, built in slices from the buy terminal; faction models for tier-one infantry; headshot replay panels; punch in VFX and sound.
- Next: a Lore check-in, the options menu, the flower rollout, the turret arc lines and the buy terminal.

## What the project is

- Shamble Frontlines is Mustafa's team shooter with three factions (Soviets, Allies, the Empire), seen from a high camera. Look: "XIII meets Red Alert 3, lit like Planetary Annihilation", a living comic.
- The browser game continues and is being rewritten in Rust. The Unreal version is its own game with its own art rules, and it takes over the browser game's loop and numbers.
- This repo holds text only. The Unreal project lives on his PC and is versioned with Lore.

| Tool | Job |
| --- | --- |
| Mustafa | Designs levels and tunes in Unreal, and makes every decision. |
| Unreal Assistant | Work inside Unreal, on Opus 5.5. It writes a file for every task in the project's `docs`. |
| Astra (ChatGPT / Codex) | Blender modelling, texturing and audits. Since 14 December it also installs its work in Unreal and writes its own change-log entries. |
| Nano Banana (Gemini) | Concept art. |
| Advisor chat | Reviews reports and screenshots, checks them against the files, writes the prompts, keeps this repo. |
| Voice chat | Talks open questions through with Mustafa and writes the session notes. |
| Lore | Version control for the Unreal project, local server only. |

## Where each thing stands

| Item | Status | Next step |
| --- | --- | --- |
| Camera | Works, written down in `unreal-project/CAMERA_BUILD.md` | None |
| Comic look | Works. Motion blur off | Darker interiors behind open doors and windows (Q15) |
| Vision rule | Works: eyes 165 cm, a 190° cone, height doesn't hide anyone. The shade is a debug view (key B) | A lower building and a roof enemy (Q32); teammates' green outline |
| Seeing inside | Works in House B: near walls drop to 125 cm, floors above hide, a 250 cm circle. Aiming inside fixed | Every house; things on walls drop with them; real stairs |
| Rifle | Version one; the aim line runs from its muzzle | Walk and strafe set, front hand fitted |
| Hornet | In Unreal: drives, aims, fires | Looks (Q33, Q07), gun dip (Q34), turret arc lines |
| The Gym (`Lvl_Design_01`) | Museum, wall gallery E1 to E7, vehicle spot, test houses A and B | None |
| Townhouse kit | Up to date; roof proof A applied; sliding balconies; torn plaster decals | Colour per building (Q25), plinth (Q24) |
| Brick variety | Proofs in Unreal: half and full mortar, a clean atlas, mark decals, raised bricks | Pick the rollout route (`OPEN.md`) |
| Foliage | Leaf edges are a setting; the vines start from leaf knots | None |
| Urban flora | V2 in Unreal (2048 textures); flower head proof liked | Rollout, on Mustafa's go |
| Options menu | Planned: quality Low to Ultra, detail levels by quality | Prompt written; fix its texture line, then send |
| Leaper | Stage 2 done; second pass prompted 14 December | Check what came back, then stage 3 and the import |
| Damage set | Stage 1 passed; stage 2 folder exists at Astra | Check its report |
| Game loop | Decided: the browser game's loop, in slices | Buy terminal first |

## What was done since 14 December, 16:15

1. **Mansard roof:** proof A applied in Unreal (16:04), the green #75988A kept.
2. **Astra in Unreal:** sliding balconies (17:39); a brick fidelity proof with half and full mortar (18:04); leaf edges as a setting and two vine-start proofs (19:03); leaf knots on all vines (19:33); brick variety with raised bricks, a clean atlas and mark decals (20:10); Urban Flora V2 (15 December, 10:31); the flower head proof (13:00).
3. **Vision rule** (20:55), with the shade off by default (21:05).
4. **Hornet** imported, driving and firing (22:30).
5. **See-through** (23:40), fixed after Mustafa's test (15 December, 00:45): inside, he faces where you point, and the circle no longer cuts beyond him.
6. **The Gym** (01:15): museum, wall gallery and vehicle spot; StreetProps and UrbanFlora brought in.
7. **Aim line** from the muzzle of any weapon (12:50).
8. **Voice session** (wrapped up 11:21): the loop, tier-one faction models, headshot panels, punch.

## Decided

The full, dated list is in `DECISIONS.md`. New since the last snapshot:

- **Roof:** proof A. **Leaper gun:** the mount dips to 45°, the game limit starts at 35°.
- **Foliage:** the leaf edge is a setting; the vines start from leaf knots.
- **Brick:** three mortar looks, picked per wall; raised bricks back as an option.
- **Vision:** you only see enemies your soldier sees; height doesn't hide; teammates show as a green outline; the shade is for debugging only.
- **Seeing inside:** the near walls drop to sill height plus 30 cm, the floors above hide, a 250 cm circle for the rest, no transparency.
- **Vehicles:** two subtle lines show the gun's turn limits while aiming.
- **Aim line:** from the muzzle of the weapon in use, one rule for every weapon.
- **Textures:** never below 2K. 2K for small things like flora, 4K for big ones like tanks and buildings; quality settings may drop 4K to 2K.
- **Flower heads:** a subtle comic layer; the rollout on Mustafa's go.
- **Menu:** basic for now, graphics only. Ultra LOD0, High LOD1, Medium LOD2, Low LOD3.
- **Game:** the browser game's full loop, in slices; tier-one infantry with shared play and faction models; headshot replay panels; punch in VFX and sound.

## Open questions

The full questions are in `QUESTIONS.md`. Open right now:

- Q33 Which of the Hornet's looks stay?
- Q07 How does the comic filter treat units with painted lines?
- Q32 Does a lower building hide an enemy on a higher roof?
- Q34 How far does the Hornet's gun dip: 17.5° or 25°?
- Q35 Headshot replay panels: position and size.
- Q36 Which tool makes the sound effects?
- Q29 Does the Leaper's driver get a gun of his own?

## To do, in order

The full list is in `OPEN.md`.

1. Check in to Lore, then delete the backup folder.
2. Unreal Assistant: the options menu (prompt written; fix its texture line first).
3. Astra: the flower head rollout, on Mustafa's go.
4. Unreal Assistant: the turret arc lines, if that prompt hasn't run.
5. Unreal Assistant: the buy terminal, the first slice of the loop.
6. Brick variety: pick the rollout route.
7. Leaper and damage set: check what Astra sent back.
8. Colour per building, the plinth, the rifle's walk and strafe.

## Risks and known problems

- See-through works only in House B. Raised bricks, vines and decals don't drop with their wall yet, and inner walls beside him still get cut. It costs 1.3 ms of game thread while he is inside.
- Every brick look as a full 8K atlas would mean four of them, about 180 MB.
- The Hornet doesn't fit the kit's doorways.
- Astra and the Unreal Assistant now both work in the editor, and twice a save came from outside a task.
- The Lore store exists only on the PC, and a lot of new work is waiting for a check-in.

## Numbers worth knowing

| Thing | Value |
| --- | --- |
| Camera | 24.5 m up, 34.7 m back, 13 degree vertical lens, 30.7 degrees down |
| On screen at 1920 x 1080 | soldier 169 px tall, 1 m about 112 px, a rose about 18 px |
| Kit grid | bay 400 cm, storey 350 cm, wall 40 cm, mansard roof 250 cm, ground-floor sill 95 cm |
| Climbing | steps up to 45 cm, ledges up to about 1 m |
| Vision | eyes 165 cm, 190° cone, 0.1 s fade |
| See-through | walls drop to 125 cm in 0.2 s, circle 250 cm |
| Texture sizes | never below 2K; flora 2K, big things 4K |
| Faction colours | Soviets #D41414, Allies #1F6FF0, Empire #993486 (starting point) |
| World palette | ground #B8AD98, stone #D0C2A2, plaster #E6DDC8, timber #4A3A2E, roof tile #A98470, mansard roof metal #75988A, foliage #7A9A62 |
| Rifle | 112 cm long, muzzle 86.4 cm ahead of the grip, one shot per 1.2 s, 50 damage |
| Hornet | 3.05 x 1.01 x 3.06 m; 12 m/s; gun ±60°, 40° up, 17.5° down |
| Leaper | 6.50 m between leg tips, hull 5.01 m, 3.82 m tall; gunner's arc 120° |

## How Mustafa works

- He often dictates by voice. Read for the intent.
- He wants short answers, an honest verdict and ready-to-paste prompts per tool.
- Decisions are his. Numbers are starting points.
- Judge every asset from the game camera, and judge colour and value in Unreal.
- For visual questions he wants a comparison page: the screenshot next to an edited mock-up.
- "Good job" or "well done" from him marks a prompt worth saving under `prompts/`.
