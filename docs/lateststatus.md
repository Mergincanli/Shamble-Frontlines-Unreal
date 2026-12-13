# Latest status

**Written: Sunday 13 December 2026, 17:35 (Amsterdam time).** By Claude, the advisor chat, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps) and `DECISIONS.md` (decisions). Numbers are starting points that Mustafa tunes.

## In short

- The comic look, the game camera, a test street with the Townhouse Quarter kit and one soldier (the conscript) work in Unreal Engine 5.9.
- Today the camera was written up, the foliage popping was fixed, and the Hornet (the Empire's first vehicle) got its colour, size and rig sorted in Blender.
- Two things are ready but not in Unreal yet: the Hornet and the rebuilt foliage.
- One art question is open and blocks the foliage: do leaves get a dark rim or not.
- Whether the game moves to Unreal or stays in the browser is still open (`DECISIONS.md`, Pending).

## What the project is

- Shamble Frontlines is Mustafa's browser team shooter with three factions (Soviets, Allies, the Empire), seen from a high camera. Look: "XIII meets Red Alert 3, lit like Planetary Annihilation", a living comic.
- Since 11 December he is testing the look and the asset pipeline in Unreal Engine 5.9. The Unreal version gets its own art rules, separate from the browser game.
- This repo holds text only. The Unreal project lives on his PC and is versioned with Lore.

| Tool | Job |
| --- | --- |
| Unreal Assistant | Everything inside Unreal. Its chats are not visible elsewhere, so it writes a file for every task. |
| Astra (ChatGPT / Codex) | Blender modelling, texturing and audits. Works in `D:\ChetGTP`, with its outputs in `D:\ChetGTP\outputs`. |
| Nano Banana (Gemini) | Concept art. |
| Claude in claude.ai | Advisor: reviews reports and screenshots, checks them against the files, writes the prompts. |
| Lore | Version control for the Unreal project, local server only. |

## Done before today

- **Comic look:** one post-process (`M_PP_ComicLook`) with ink lines, cel bands and hatching. Details in `LOOK.md`.
- **Conscript:** the Soviet tier-one soldier, built by Astra on Manny's skeleton. Fixed in Blender on 13 December, not reimported yet.
- **Townhouse Quarter kit:** imported and standing in the test street (`Lvl_ThirdPerson`).
- **Half-timbered kit:** 68 meshes, ready in Blender, not imported.
- **Camera:** built by the Unreal Assistant and finished on 13 December.
- **Setup:** Lore, and the project rename from TestSlop to ShambleFrontlinesUnreal on 12 December.

## Done today, 13 December

### 1. The camera is written down

- File: `unreal-project/CAMERA_BUILD.md`.
- It was written from the project files, because the chat that built the camera is gone.
- The camera hangs 24.5 m up and 34.7 m back, looks down 30.7 degrees and uses a 13 degree vertical lens. At 1920 x 1080 a 1.8 m soldier is about 169 px tall and 1 m is about 112 px.
- Right mouse aims, middle mouse turns the camera, F6 opens the tuning panel. Five presets exist: Classic, Tactical, Iso, IsoPlus and Foxhole.

### 2. Foliage popping is fixed

- **Cause:** the 27 painted foliage types had a cull distance of 25 to 40 m (moss clumps) and 12 to 20 m (leaves). The camera is 42.5 m from the soldier, so leaves were never drawn and clumps flickered at the bottom edge of the picture.
- **Fix:** cull distance set to 0 on all 27 types. All 183 painted pieces (94 clumps, 89 leaves) now draw.
- **Checked:** the report matches the files. Exactly 31 files changed: the 27 types and 4 foliage actors.
- **Report:** `unreal-project/FOLIAGE_POPPING.md`. Its "doorway" rows were taken with the soldier 3 m too high. The cause and the fix do not depend on them.
- **Side findings:** motion blur is on in Play, although `LOOK.md` lists it as off. At the default camera the game never showed a single painted leaf until today, so earlier opinions about the foliage in game were based on the 10 placed pieces only.
- The import rule that set those cull distances is corrected in `PIPELINE.md`.

### 3. Foliage look

- Astra's earlier "card pass" turned solid moss lumps into flat crossed cards. In the game they looked like crumpled paper.
- Today Astra rebuilt the five vine pieces (cascade, corner, sill, cornice, swag) with solid lumps, 673 to 1,420 triangles each. Measured at game size they are within 10% of the first kit. These are good.
- The wall ivy, the ground moss and the loose clumps still look flat. The first kit had a near-black rim around every leaf, and the card pass removed it. Dark pixels fell from about 33% to 13% on the ivy and from 30% to 10% on the ground moss.
- The rim was removed for a reason: the look rule says vegetation gets no black outline. Mustafa likes the first kit better, so the rule itself is now the question.
- Unreal still has the old card versions. Nothing from today's rebuild is imported.

### 4. The Hornet

- The Hornet is the Empire's tier-one vehicle: a one-wheeler with a gun box on top. In the design it leans forward when it starts, leans back when it reverses, and a full charged shot tips it backwards.
- Astra built it in Blender: four detail levels (17,728, 8,900, 3,996 and 1,452 triangles), six bones (`root`, `wheel_roll`, `chassis`, `head_turn`, `head_nod`, `muzzle`) and 4096 px textures.
- **Colour:** the Empire purple was wrong (#7B2FD6, a blue-violet). All eight Empire artworks use a plum purple. New starting value: #993486.
- **Size:** scaled up 1.5 times so it reads as if a pilot fits inside. Now 3.05 m long, 1.01 m wide and 3.06 m tall with the aerial. Wheel radius 0.63 m.
- **Pilot fit:** tight. The hull is 48 cm wide and a 46 cm pilot fits as a bare outline, with no room for walls or a seat.
- **Rig tests in Blender:** 12 degrees forward, 12 back and 30 back pass. The gun turns a full circle.
- **Export:** four FBX files, checked independently: centimetres, scale 1, six bones, one material slot.
- **Not in Unreal yet.**

### 5. Astra's setup

- Two skills: `senior-tech-artist` for units and `environment-tech-artist` for the world.
- One project file, `AGENTS.md` in `D:\ChetGTP\outputs`, holds the game camera, the look order, the faction palette, the world palette and the construction rules. Copy here: `ART_DIRECTION.md`.
- New standing rule in that file: never trade an approved look for a budget without showing both.

### 6. The Unreal project documents itself

- The Unreal Assistant wrote down what it learned: a change log, level notes (what the level contains and what the camera shows at three spots) and a how-to-measure file with 12 pitfalls.
- The level notes carry a "valid while unchanged" table of file dates, so a new chat only looks again at what changed.
- All of it is copied to `unreal-project/` in this repo, as text.

## Where each thing stands

| Item | Status | Next step | Tool |
| --- | --- | --- | --- |
| Camera | Works, written down | None | |
| Foliage popping | Fixed and verified | Check in to Lore | Mustafa |
| Foliage look | Vines good, ivy and moss flat | Proof with three rim versions, then Mustafa picks | Astra |
| Hornet | Ready in Blender, FBX exported | Import prompt written, not confirmed sent | Unreal Assistant |
| Conscript | Fixed in Blender | Reimport and measure his colours | Unreal Assistant |
| Half-timbered kit | Ready in Blender | Import and test under the comic look | Unreal Assistant |
| This repo | Updated 13 December, 17:35 | Mustafa says "update the repo" when there is news | Claude |

## Decisions Mustafa made today

Recorded in `DECISIONS.md`.

- The Unreal version has its own art rules and direction, separate from the browser game.
- The Empire purple in the Unreal version follows the Empire artworks. Starting value #993486, to be tuned in Unreal.
- The Hornet is bigger: 1.5 times, as a starting point.
- Asset work follows "never trade an approved look for a budget without showing both".
- "Update the repo" means: add the recent, useful project information to `docs/`, neat and without bloat.

## Open questions, good to talk through

1. **Leaf rim.** No rim, a dark green rim, or a near-black rim like the first kit? A near-black rim breaks the rule "vegetation gets no black outline". How much ink can the world carry and still be the calmest layer?
2. **Hornet size and pilot.** At 1.5 times a pilot almost fits. A believable cockpit needs a hull of about 60 cm, which means about 1.9 times or a wider hull. Should the model show that someone is inside, for example with a hatch?
3. **Hornet gun.** Does the gun turn separately from the wheel, like a tank turret, or does the whole unit face where it aims? This decides how the lean and the tip-back work.
4. **Empire read.** About 10% of the Hornet is purple from above and from the side, and the plum is quieter than the Soviet red and the Allied blue. Is cream plus plum enough to read as the Empire from the game camera?
5. **Detail levels.** `DECISIONS.md` says "Generate LODs in Unreal, not in Blender" (12 December). The Hornet has four levels made in Blender. One of the two has to give.
6. **Motion blur.** It is on. A frame taken while the camera turns is about half as sharp, with anti-aliasing playing a part. `LOOK.md` already says motion blur off.
7. **Foliage colour.** The leaves are yellower and stronger (about #6F833C) than the world palette's foliage (#7A9A62).
8. **Unreal or browser.** Still pending.

## To do, in order

The full list is in `OPEN.md`.

1. Check in to Lore: the 31 foliage files and the new docs.
2. Unreal Assistant: import the Hornet and show it next to the conscript from the game camera (prompt written). After that, the driving feel.
3. Astra: foliage look proof on the wall ivy and the ground moss (prompt written). Mustafa picks a rim. Then the roll-out: the rim on both leaf textures, the ground moss back to its leafy shape, and real depth for the loose clumps.
4. Unreal Assistant: reimport the fixed conscript and measure his colours.
5. Unreal Assistant: import the half-timbered kit.
6. Later: the cut-away for the building the soldier is in, an aging material for buildings, the vision cone, and the next kit pass.

Housekeeping, any time:

- Move the Hornet files out of the Downloads folder to a fixed place next to Astra's other outputs.
- Back up the Lore store to another drive. It only exists on the PC.
- Build scripts sit in the project's `Saved` folder, which Lore does not track and which was wiped once.

## Risks and known problems

- Nothing about the Hornet is tested in Unreal: import, materials, outline and detail-level switches.
- The Hornet's textures are 4096 px for a unit about 345 px tall. Cap them at 1024 in Unreal.
- The Unreal Assistant's foliage run took about two and a half hours because the prompt asked for too much proof. Prompts now carry a time budget.
- The conscript reads about 7% taller than the 169 px reference in one screenshot. Not checked in the editor.

## Numbers worth knowing

| Thing | Value |
| --- | --- |
| Camera | 24.5 m up, 34.7 m back, 13 degree vertical lens, 30.7 degrees down |
| On screen at 1920 x 1080 | soldier 169 px tall, 1 m about 112 px, ground 40.5 to 61 m from the camera |
| Faction colours | Soviets #D41414, Allies #1F6FF0, Empire #993486 (starting point) |
| World palette | ground #B8AD98, stone #D0C2A2, plaster #E6DDC8, timber #4A3A2E, roof tile #A98470, foliage #7A9A62 |
| Hornet | 3.05 x 1.01 x 3.06 m, wheel radius 0.63 m, about 345 px tall on screen |
| Painted foliage | 183 pieces: 94 clumps and 89 leaves, plus 10 placed pieces |

## Where things live

- Unreal project: `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal`. Its `docs` folder is copied to `unreal-project/` here as text. The images, raw tables and the label mask stay in the project.
- Astra's outputs: `D:\ChetGTP\outputs`, with the environment kits in `Environment` and the project rules in `AGENTS.md`.
- Hornet: two folders in Downloads for now (the review package with the FBX files, and the production package with the textures).
- Look brief for the browser game: `docs/LOOK_V2.md` in the Shamble-Frontlines repo.

## How Mustafa works

- He often dictates by voice. Read for the intent.
- He wants short answers, an honest verdict and ready-to-paste prompts per tool.
- Decisions are his. Numbers are starting points.
- Judge every asset from the game camera, and judge colour and value in Unreal.
