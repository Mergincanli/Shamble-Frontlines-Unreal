# Latest status

**Written: Monday 14 December 2026, 16:15 (Amsterdam time).** By Claude, the advisor chat, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions) and `DECISIONS.md`. A chat that takes over the advisor role reads `HANDOVER.md` first.

## In short

- The comic look, the game camera, two levels, the Townhouse Quarter kit and one soldier with a working rifle exist in Unreal Engine 5.9.
- The Unreal Assistant now runs on Opus 5.5, in a fresh chat that started from the last chat's handover. Its first jobs today: one red for all brick, the test houses 1 cm up (the floor flicker is gone), the folder move checked after a restart, and Astra's two roof proofs measured under the comic look.
- Astra finished the Leaper's stage 2 (final model, detail levels, paint). Mustafa asked for a second pass that follows the artwork more closely. Its textures go into Unreal at 2K or 4K, never 1K.
- Astra's damage set for the townhouse passed its grey fit test; its paint proof is next.
- Mustafa's walk settled the brick depth (plinth only), the ledge height (about 1 m, the ground-floor sill), colour per building, and the Leaper's gun arc (120°), and set a direction for seeing inside buildings.
- Next: a Lore check-in, the Leaper's second pass, the damage set's paint proof, the roof colour and the Hornet import.

## What the project is

- Shamble Frontlines is Mustafa's team shooter with three factions (Soviets, Allies, the Empire), seen from a high camera. Look: "XIII meets Red Alert 3, lit like Planetary Annihilation", a living comic.
- The browser game continues and is being rewritten in Rust. The Unreal version is its own game with its own art rules.
- This repo holds text only. The Unreal project lives on his PC and is versioned with Lore.

| Tool | Job |
| --- | --- |
| Mustafa | Designs levels and tunes in Unreal, and makes every decision. |
| Unreal Assistant | Work inside Unreal, on Opus 5.5 since 14 December. It writes a file for every task in the project's `docs`. |
| Astra (ChatGPT / Codex) | Blender modelling, texturing and audits. Outputs in `D:\ChetGTP\outputs`, or in its cloud workspace for the unit jobs. |
| Nano Banana (Gemini) | Concept art. |
| Advisor chat | Reviews reports and screenshots, checks them against the files, writes the prompts, keeps this repo. |
| Lore | Version control for the Unreal project, local server only. |

## Where each thing stands

| Item | Status | Next step |
| --- | --- | --- |
| Camera | Works, written down in `unreal-project/CAMERA_BUILD.md` | None |
| Comic look | Works. Motion blur off. Brick, unit outline and hatching stay as they are | Darker interiors behind open doors and windows (Q15) |
| Design level | `Lvl_Design_01`: paper floor, shelf of kit pieces, example house, target dummies, House A and House B (1 cm up since 14:27) | Remove the brick proof walls |
| Rifle | AMK-9 in his hand, shoots, version one. Carried across the body; aims only on right mouse | Walk and strafe set, front hand fitted |
| Townhouse kit in Unreal | Up to date with Astra's folder; one red for all brick since 14:27 | Colour per building (Q25), roof colour (Q30) |
| Townhouse kit at Astra | Roof paint proofs A and B done; damage set stage 1 passed | Damage set stage 2 (prompt given); plinth (Q24); roof rollout after Q30 |
| Foliage look | Settled, and in Unreal | None |
| Leaper (was Sickle) | Stage 2 of 3 done: final model, four detail levels, paint | Second pass (prompt given 15:43), then stage 3 and the import |
| Hornet | Gun mount fixed; latest version with Mustafa | Import (texture size: Q31) |
| Conscript | Fixed in Blender | Reimport and measure his colours |
| Half-timbered kit | Ready in Blender | Import and test under the comic look |
| Seeing inside buildings | Direction set on 14 December | Q28, after XCOM 2 and Foxhole |
| Character movement | Manny's animations plus the template's rifle pose | Epic's Game Animation Sample |

## What was done on 14 December

1. **New Unreal Assistant chat on Opus 5.5.** It read the last chat's handover, then: one red for all brick (hue shift off in both kit materials), House A and House B 1 cm up (the floor flicker is gone), and the folder move checked after a restart.
2. **Roof proofs under the comic look** (Unreal, 14:47): seams read as lines in both; A gives the strongest outline, B sits closest to the deck; most rust marks are specks that read as noise.
3. **Leaper, stage 2:** final model and paint: clean red, 442 bolts with dark rings, debris scratches where debris would hit. Mustafa's 1K test: 4K and 2K only.
4. **Damage set, stage 1:** 16 grey pieces; a six-bay run whose breaks continue across the joints with no gaps.
5. **Walk:** answers to Q10, Q11, Q18, Q24, Q25 and Q26, and directions for seeing inside buildings, the Leaper's leap and an ability for every unit.

## Decided

The full, dated list is in `DECISIONS.md`. New since the last snapshot:

- **Unreal Assistant** on Opus 5.5.
- **Leaper:** the paint and the details follow the artwork; textures 2K or 4K in Unreal; gunner's arc 120°; stacks about 10% shorter; the leap knocks infantry down for a fixed few seconds, with a ragdoll shove and a get-up.
- **Brick:** the plinth only. **Ledges:** about 1 m, the ground-floor sill, so every ground-floor window is a way in.
- **Colour:** one red now; later colour per building through material instances, never per piece.
- **Seeing inside buildings:** the outer walls between camera and soldier go almost invisible, with a circle mask; the floor above goes see-through on the ground floor.
- **An ability for every unit:** an intention, not a rule.
- **This repo:** text only. Prompts that worked get saved under `prompts/`.

## Open questions

The full questions are in `QUESTIONS.md`. Open right now:

- Q30 Which roof colour: A, B, or B's sage a step darker?
- Q31 Does "never below 2K" also go for the Hornet?
- Q28 Seeing inside buildings: a circle mask, or whole outer walls?
- Q29 Does the Leaper's driver get a gun of his own?
- Q07 How does the comic filter treat units with painted lines?

## To do, in order

The full list is in `OPEN.md`.

1. Check in to Lore, then delete the backup folder.
2. Astra: the Leaper's second pass, with the shorter stacks. Then stage 3 and the import.
3. Astra: the damage set's paint proof (stage 2).
4. The roof colour (Q30), then Astra's rollout.
5. Unreal Assistant: the Hornet import, after Q31.
6. Unreal Assistant: colour per building.
7. Astra: the plinth.
8. Rifle walk and strafe; Game Animation Sample; conscript; half-timbered kit.

## Risks and known problems

- Pilasters and chimneys get no ink line where they meet a wall or the deck, and House B's roof has streaky shadows. Speed with many houses is untested.
- Nothing about the Hornet or the Leaper is tested in Unreal yet.
- Inside buildings the soldier is hidden at almost every camera turn. The cut-away is not built.
- The Lore store exists only on the PC, and a lot of new work is waiting for a check-in.

## Numbers worth knowing

| Thing | Value |
| --- | --- |
| Camera | 24.5 m up, 34.7 m back, 13 degree vertical lens, 30.7 degrees down |
| On screen at 1920 x 1080 | soldier 169 px tall, 1 m about 112 px, about 17 m of street across the screen |
| Kit grid | bay 400 cm, storey 350 cm, wall 40 cm, mansard roof 250 cm |
| Climbing | steps up to 45 cm, ledges up to about 1 m |
| Faction colours | Soviets #D41414, Allies #1F6FF0, Empire #993486 (starting point) |
| World palette | ground #B8AD98, stone #D0C2A2, plaster #E6DDC8, timber #4A3A2E, roof tile #A98470, mansard roof metal #75988A (Q30 open), foliage #7A9A62 |
| Rifle | 112 cm long, muzzle 86.4 cm ahead of the grip, one shot per 1.2 s, 50 damage |
| Hornet | 3.05 x 1.01 x 3.06 m |
| Leaper | 6.50 m between leg tips, hull 5.01 m, 3.82 m tall; 31,960 / 16,000 / 7,200 / 2,800 triangles; gunner's arc 120° |

## How Mustafa works

- He often dictates by voice. Read for the intent.
- He wants short answers, an honest verdict and ready-to-paste prompts per tool.
- Decisions are his. Numbers are starting points.
- Judge every asset from the game camera, and judge colour and value in Unreal.
- For visual questions he wants a comparison page: the screenshot next to an edited mock-up.
- "Good job" or "well done" from him marks a prompt worth saving under `prompts/`.
