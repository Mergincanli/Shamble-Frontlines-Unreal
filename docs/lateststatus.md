# Latest status

**Written: Sunday 13 December 2026, 20:45 (Amsterdam time).** By Claude, the advisor chat, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions and their answers) and `DECISIONS.md` (decisions). Numbers are starting points that Mustafa tunes.

## In short

- The comic look, the game camera, a test street with the Townhouse Quarter kit and one soldier (the conscript) work in Unreal Engine 5.9.
- On 13 December the camera was written up, the foliage popping was fixed, motion blur was switched off, and the Hornet (the Empire's first vehicle) got its colour, size and rig sorted in Blender.
- A voice brainstorm that evening answered seven open questions and added new ones. The outcome is in `QUESTIONS.md` and `DECISIONS.md`.
- Unreal and browser are now two separate games, developed in parallel. Mustafa builds the Unreal version hands-on.
- The next Unreal task is a gun so the soldier can shoot.

## What the project is

- Shamble Frontlines is Mustafa's team shooter with three factions (Soviets, Allies, the Empire), seen from a high camera. Look: "XIII meets Red Alert 3, lit like Planetary Annihilation", a living comic.
- The browser game continues and is being rewritten in Rust. The Unreal version is its own game with its own art rules.
- This repo holds text only. The Unreal project lives on his PC and is versioned with Lore.

| Tool | Job |
| --- | --- |
| Mustafa | Builds in Unreal hands-on, and makes every decision. |
| Unreal Assistant | Work inside Unreal. Its chats are not visible elsewhere, so it writes a file for every task. |
| Astra (ChatGPT / Codex) | Blender modelling, texturing and audits. Its outputs are in `D:\ChetGTP\outputs`. |
| Nano Banana (Gemini) | Concept art. |
| Claude in claude.ai | Advisor: reviews reports and screenshots, checks them against the files, writes the prompts, keeps this repo. |
| Lore | Version control for the Unreal project, local server only. |

## Where each thing stands

| Item | Status | Next step |
| --- | --- | --- |
| Camera | Works, written down in `unreal-project/CAMERA_BUILD.md` | None |
| Comic look | Works. Motion blur off since 13 December | Q14 to Q17: brick, doors, hatching, outline weight |
| Foliage popping | Fixed and verified | None |
| Foliage look | Settled: painted green-brown leaf edge (#383D24), leafy ground moss, vines as rebuilt | Astra applies it, then the import into Unreal |
| First gun | Not started. The weapon is the AMK rifle | Mustafa builds it in Blueprints. Q20 decides how version one behaves |
| Rifle model | The web game's AMK-9 exists as a GLB | Straight into Unreal, or through Astra first (Q23) |
| Hornet | Ready in Blender, files in `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet` | Astra's gun mount pass (tilt 25° down, 40° up), then the import |
| Conscript | Fixed in Blender | Reimport and measure his colours |
| Half-timbered kit | Ready in Blender | Import and test under the comic look |
| Content folders | Old layout | Move to `/Game/Shamble/` and write `docs/FOLDERS.md` in the project |
| Character movement | Manny's animations | Bring in Epic's Game Animation Sample |

## What was done on 13 December

1. **Camera written down.** 24.5 m up, 34.7 m back, 30.7 degrees down, 13 degree vertical lens. A 1.8 m soldier is about 169 px tall at 1920 x 1080.
2. **Foliage popping fixed.** The painted foliage was cut by distance at 20 and 40 m, and the camera is 42.5 m away. The cull distance is now 0, and all 183 painted pieces draw.
3. **Foliage look reviewed and settled.** Astra rebuilt the five vine pieces with solid lumps. The ivy and ground moss had lost their dark leaf rim and read flat. After Astra's proofs Mustafa chose a painted deep green-brown edge. The look is final, see `LOOK.md`.
4. **Hornet sorted in Blender.** Plum purple (#993486) in place of a blue-violet, scaled up 1.5 times to 3.05 m long, rig tested, four FBX files exported and checked.
5. **The Unreal project documents itself.** A change log, level notes, a how-to-measure file and the camera write-up, copied to `unreal-project/` here.
6. **Voice brainstorm, about 17:40 to 19:20.** Answers to Q01, Q03, Q04, Q05, Q06, Q08 and Q09, two new rules for ruins, and several new decisions.
7. **Motion blur switched off**, about 19:44.

## Decided in the brainstorm

The full, dated list is in `DECISIONS.md`.

- **Leaves** get painted dark edges in a deep green-brown, never near-black. The engine draws no ink on vegetation. Settled later that evening with the colour #383D24 and leafy ground moss. Don't reopen it unless Mustafa asks.
- **Hornet gun:** a turret with a limited arc, about 45 to 60° to each side. It fires a shotgun shell that spreads vertically, and holding fire charges a beam.
- **Hornet driving:** it leans forward when driving forward and back when reversing, goofy but light. The lean is a spring on the chassis bone, not physics.
- **Hornet size stays.** The soldier disappears into it when he gets in.
- **Detail levels:** if the 3,996-triangle Hornet looks the same as the 17,728 one in Unreal, it becomes the main model.
- **Motion blur** is off.
- **Unreal and browser** are separate games in parallel.
- **Ruins** match their building type, and climbable breaks read as a rubble slope or steps.
- **Next task:** a gun, written fresh in Blueprints.
- **Characters** use Epic's Game Animation Sample.
- **Materials:** procedural only for making textures, baked before they go in the game.
- **Folders:** everything under `/Game/Shamble/`.

## Open questions

The full questions, with background and options, are in `QUESTIONS.md`. Open right now:

- Q14 How does the soldier stand out from the brick?
- Q15 How do open doors and windows read as a way in?
- Q16 Does the hatching come back?
- Q17 How heavy is the outline on units?
- Q07 How does the comic filter treat units with painted lines?
- Q20 What is in version one of the first gun? (the weapon is settled: the AMK rifle)
- Q23 Does the rifle go into Unreal straight from the web game's file?
- Q18 How high is a ledge the soldier can get over?
- Q10 May this repo hold small images?
- Q11 Should the prompts that worked be saved in this repo?

## To do, in order

The full list is in `OPEN.md`.

1. The first gun, in Blueprints (Mustafa), with the rifle model from Astra.
2. Foliage: the look is settled. Astra applies it, then the import into Unreal.
3. Hornet: Astra's gun mount pass, then the import, then turret and driving feel.
4. Move the content to `/Game/Shamble/` and write `docs/FOLDERS.md` in the project.
5. Bring in the Game Animation Sample.
6. Reimport the conscript, then import the half-timbered kit.

## Risks and known problems

- Nothing about the Hornet is tested in Unreal: import, materials, outline and detail-level switches.
- The Hornet's gun was only tested at 3° of tilt and has to reach 25° down and 40° up. The mount may need a change.
- Inside the townhouse the soldier is hidden at almost every camera turn. The cut-away is not built.
- The Lore store exists only on the PC.

## Numbers worth knowing

| Thing | Value |
| --- | --- |
| Camera | 24.5 m up, 34.7 m back, 13 degree vertical lens, 30.7 degrees down |
| On screen at 1920 x 1080 | soldier 169 px tall, 1 m about 112 px, ground 40.5 to 61 m from the camera |
| Faction colours | Soviets #D41414, Allies #1F6FF0, Empire #993486 (starting point) |
| World palette | ground #B8AD98, stone #D0C2A2, plaster #E6DDC8, timber #4A3A2E, roof tile #A98470, foliage #7A9A62 |
| Hornet | 3.05 x 1.01 x 3.06 m, wheel radius 0.63 m, about 345 px tall on screen |
| Painted foliage | 183 pieces: 94 clumps and 89 leaves, plus 10 placed pieces |

## How Mustafa works

- He often dictates by voice. Read for the intent.
- He wants short answers, an honest verdict and ready-to-paste prompts per tool.
- Decisions are his. Numbers are starting points.
- Judge every asset from the game camera, and judge colour and value in Unreal.
- For visual questions he wants a comparison page: the screenshot next to an edited mock-up.
