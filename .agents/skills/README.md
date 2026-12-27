# Astra's skills

Copies of the three skills Astra (the Blender artist) works with, taken from Mustafa's PC so her cloud chats can read them. The folder on the PC is `D:\ChetGTP\outputs\.agents\skills`, where her chats write them; a change there is pushed here when it is ready, and for her rules GitHub's `main` is the master (Mustafa, 19 December 2026; the routine is in `docs/HANDOVER.md`). The fourth, `vfx-tech-artist`, was written here for Astra and the Unreal Assistant together, the fifth, `unreal-animator`, for animation inside Unreal, and the sixth is Astra's own `sound-engineer`.

| Skill | For | Last changed on the PC | Copied here |
|---|---|---|---|
| `senior-tech-artist` | Units: characters, vehicles, weapons. Since 19 December with one guide (`references/`) and one read-only check (`scripts/`) | 19 December 2026, 00:45 | 19 December 2026, 00:47 |
| `environment-tech-artist` | The world: building kits, foliage, props, and since 27 December plants grown with TreeGen. With its guides (`references/`), its checks and tree builder (`scripts/`) and two examples | 27 December 2026 (Astra's release zip; Astra reports both PC folders are the same) | 27 December 2026 |
| `animation-tech-artist` | Character motion on an existing rig: locomotion, foot slide, carries and grips, aim and weapon changes, clothing in motion, crouch, Blend Spaces, transitions in the engine, matched replays and rebuilds. With eight guides in `references/` | 20 December 2026, 15:21 (the files' time in the zip Mustafa sent) | 20 December 2026, 15:38 |
| `vfx-tech-artist` | Combat effects in Blender and Niagara: explosions, muzzle flashes, hits and comic sound words. With four guides in `references/` | Not in Astra's two folders yet. For the Unreal Assistant: put in the Unreal project's `docs/Claude outputs` on 22 December 2026 | Written here on 22 December 2026 |
| `unreal-animator` | Animation inside Unreal 5.9: locomotion, the Animation Blueprint, hands and layers, making clips, plugins, proof. With seven guides in `references/` and one read-only check in `scripts/` | For the Unreal Assistant: in the Unreal project's `.claude/skills` since 22 December 2026, 19:40, the first version | Written here on 22 December 2026 |
| `sound-engineer` | Sound of any kind: effects, guns, steps, vehicles, ambience, interface, music, and repairing recordings. With eight guides in `references/` and five Python tools in `scripts/` | 23 December 2026, 22:44 (the release zip) | 24 December 2026, 00:35 |

Times are Amsterdam time. On 18 December at 22:25 the first two were unchanged on the PC since their copy. On 19 December at 00:45 the Imperial soldier's additions (below) went into both skill folders on the PC, `D:\ChetGTP\outputs\.agents\skills` and `C:\Users\MErgi\.codex\skills`, which match file for file, and then here. On 20 December the upgraded animation skill (below) came as a zip that Mustafa sent at 15:32. His PC was not linked then, so it was not compared with the two skill folders there.

- The files of Astra's three skills are word for word, with one exception: one sentence of `senior-tech-artist/SKILL.md` that describes Mustafa instead of the work is left out here (this repo holds nothing personal, see `docs/HANDOVER.md`).
- The skills tell Astra to read the project's `AGENTS.md` first. For Astra that file is `docs/ART_DIRECTION.md` in this repo. Where a skill names the handover notes (`Docs/`, until 18 December `Docs/Blender Modeler V1`), read `docs/astra/`.
- The environment skill's checks only read a Blender scene, pictures or JSON and write one new report file. Its tree builder (`scripts/treegen/` and `treegen_transforms.py`) makes new files in a new folder and refuses to overwrite one. None of them changes an existing scene or uses the network. Astra's animation skill has no scripts; `unreal-animator` has one, which only reads clips. The five of `sound-engineer` read WAV and JSON files and write new sounds, pictures and pages; none of them uses the network.
- `.agents/skills` at the top of a repo is where Codex looks for skills, so a chat that works in a checkout of this repo may load them by name (`$senior-tech-artist`, `$environment-tech-artist`, `$animation-tech-artist`, `$vfx-tech-artist`, `$sound-engineer`). In Mustafa's cloud chats the name does not load (he tried it on 18 December). There the chat reads the `SKILL.md` as a file: `docs/HANDOVER.md` has one line per skill to paste before a task.

## The sound skill (23 December)

Mustafa asked for a sound skill for Astra. A first draft was written here; he had Astra turn it into something Astra found more suitable, and that version is the one in use: "it did a good job" (24 December). It is copied word for word from `D:\ChetGTP\outputs\Tools\AstraSoundEngineer\sound-engineer.zip`; the PC has it in `C:\Users\MErgi\.codex\skills\sound-engineer`.

- It is general on purpose and holds nothing about this game. For a sound that goes into the game, also read `docs/sound/SOUND.md` in the Unreal project (slots, names, distances, limits) and the sound lines in `docs/DECISIONS.md`.
- `SKILL.md`: the way of working in six steps, which guide to open, the delivery standard.
- `references/`: weapons, effects, movement, spaces and loops, interface, music, review, and the recipes for the tools.
- `scripts/`: `render.py` and `soundkit.py` make sounds, `arrange.py` times and mixes, `sound_check.py` measures and draws, `listening_page.py` makes a page to compare by ear.

## The Unreal animation skill (22 December)

Mustafa asked for the best Unreal animation skill, with a check first of which plugins hold up. `animation-tech-artist` stays Astra's, for motion made in Blender; this one is for the editor.

- `SKILL.md`: place the fault, take the smallest tool, the build order, the rules for every move.
- `references/soldier-rig.md`: the order of the soldier's pose today, who runs which path, the clips that are there.
- `references/locomotion.md`: why feet slide, speeds and Blend Space, the aimed strafe, starts and stops, turning, the crouched walk.
- `references/make-clips.md`: sources, Kimodo, Control Rig, loops, retargeting.
- `references/hands-and-layers.md`, `references/anim-blueprint.md`: flinch, recoil, left hand, reload; the graph as text, its cost, the network.
- `references/plugins.md`: use, test first or leave out, each with its reason and source.
- `references/prove-it.md` with `scripts/foot_check.py`: how far a planted foot slides and what speed a clip was made for.

It was written from the project's texts and the engine's files on the PC. The same evening its first check ran in the editor: 24 clips measured, the aimed walk measured in Play (the Conscript's legs run forward whichever way he goes), its notes compared with the live graphs, and four lines corrected. What has not run yet stands at the end of `SKILL.md`.

## The effects skill (22 December)

Mustafa asked for it so that Astra's meshes and masks and the Unreal Assistant's Niagara systems follow one standard: crisp comic shapes instead of soft smoke, within the cost of 48 players.

- `SKILL.md`: who builds what, the build order and the rules for every effect.
- `references/comic-blasts.md`: the five layers, stepped erosion, the ink rim, one master for four themes, and what the comic post-process does to an effect.
- `references/comic-words.md`: the word atlas, its place in the world, the pop and the anti-spam rules.
- `references/niagara-perf.md`: Niagara settings, caps and the proof gate.
- `references/unreal-build.md`: for Claude in the editor, where effects hook into the Blueprints, how to capture something that lasts 0.05 s, and how to finish.

The five layers, the fire colours, the word rules and the proof gate are Mustafa's. The other three palettes are proposals for him to pick from. How the post-process treats an effect was read from the shader's text on the PC and has not been tried in the editor, so the skill starts with that test.

## TreeGen, for plants (27 December)

Mustafa found [TreeGen Studio](https://samg-coder.github.io/ProcThreeTree/), a free plant generator (MIT licence), and had Astra build it into the environment skill. TreeGen gives the species, the branches and quick variations; the drawn look, the detail levels and the proof stay ours.

- `environment-tech-artist/references/treegen.md`: start here. From a species and a seed to our Living Comic look, with hedges, small plants, triangle counts and the checks.
- `environment-tech-artist/references/treegen-tools.md`: the three routes. The website without installing anything, a converter for its export, or a repeatable build with Node and Blender.
- `environment-tech-artist/examples/treegen.json`: recipes for a poplar, a birch, an oak and a pine.
- `environment-tech-artist/scripts/treegen/`: the builder behind those four trees, with TreeGen's licence text, which stays with it.

Checked here before the copy: all links inside the skill open, the converter turns its export the right way round and refuses broken files, and the Node script gives the triangle counts the guide names for the pine and the hazel (run with TreeGen 2.28.0; the guide pins 2.30.0). The four finished trees were built and measured by Astra on the PC and not rebuilt here. Nothing of this has been in Unreal yet.

## The stylized tree guide (21 December)

Mustafa asked for it because new trees came out as flat paper cards or as dense balls. It was written here; Astra has it on the PC too.

- `environment-tech-artist/references/stylized-trees.md`: species and boughs, cluster cards around a dark core, the Geometry Nodes setup with normals from a smooth guide, the Unreal 5.9 settings and triangle ceilings, and the proof at both distances. Linked from the risk table in `SKILL.md`, from its foliage section and from `AUDIT.md`.
- `environment-tech-artist/scripts/check_canopy_normals.py`: read-only check that leaf cards carry the guide's smooth normals and not their own.

## The animation skill

Astra's animation chat wrote it on 18 December 2026 from its ten runs on the Soviet conscript (16 to 18 December): the method as it works now, the mistakes it made and the check that would have caught each one, and what got measurably better. On 20 December it upgraded the skill with what Runs 11 to 20 taught it, from the first install to Run 20 in the live game.

- `SKILL.md`: the method in five steps, from finding the motion that plays to showing and handing over. New on 20 December: trace the chain from the file on disk to the weapon the pawn holds, check what spawns against the class defaults for each weapon, and after an intensive task record the missed symptom, who caught it and the smallest check that would have shown it.
- `references/methods.md`: how to measure and build timing, feet, rifle and hands, garments and replays.
- `references/runtime.md` (new on 20 December): starts, stops, turns, stance and weapon changes in the engine, handing the weapon between hands, and proving that a delivery rebuilds from its current source before old folders are retired.
- `references/conscript.md`: where the conscript's current source is, and the measurements of the early runs (01 to 10).
- `references/conscript-runtime.md` (new on 20 December): Runs 11 to 20, each fault with who caught it and the rule it led to, the measured changes, and what the release check of Run 20 established.
- `references/playback-failures.md`, `hold-failures.md`, `cloth-failures.md`: 63 findings from Runs 01 to 10, each with who caught it and the rule it led to.
- `references/armour-in-motion.md` (19 December, unchanged): rigid armour over moving cloth.

What to keep in mind when reading it here:

- Its numbers belong to one character, clock, weapon and test course. The skill says so itself and asks for new values per actor and camera.
- By its own account, Mustafa asked for Run 20 to be installed, and it went into the live game after a rebuild from one current source (`Character\The Soviets\Conscript\Current`), with the earlier run folders retired; its current folder then measured 374.72 MB plus a rollback zip. This repo has that from the skill only: it was not checked on the PC (`docs/STATE.md`, Characters). The earlier runs count as experiments that explain the choices, not as approved looks.
- Since 20 December the guides name no run folders, because those are retired. The places they still name (`outputs/Docs/README.md`, `outputs/Docs/Characters/Conscript.md`, `outputs/Character/The Soviets/Conscript/Current/README.md`) are on the PC. The first is copied as `docs/astra/README.md`; the other two are not in this repo.
- Left out by its author: the asset-specific scripts, because they depend on fixed mesh indices and run folders, and the reference footage.

## The Imperial soldier's additions (19 December)

They came as a small companion to the Imperial soldier's character download of 19 December. Each skill got new files and one reading link in its `SKILL.md`; nothing else in the two skills changed.

- `senior-tech-artist/references/paint-across-lods.md`: extending approved paint across moving detail levels. Save an approval mask before painting, bake contact shading per group of parts that move together, and prove that the protected texels stayed the same. Linked under "4. UVs, paint and repeatable bakes".
- `senior-tech-artist/scripts/compare_paint.py`: compares two folders of PNG maps wherever a black-and-white approval mask is white and reports the changed pixels. It only reads PNG files and prints its result; it changes no map and needs NumPy and Pillow.
- `animation-tech-artist/references/armour-in-motion.md`: rigid armour over moving cloth. Isolate the fault, separate the skin change from the animation, and measure the surface the player sees. Linked under "4. Try to disprove the fix" (since 20 December under "3. Build from the ground up").

Not copied from the download: the soldier's approval mask (`Approved.png`, a picture, so it stays out of this text-only repo and off the PC's skill folders), its installer (`UpdateSkills.py`, not needed once the files were in place) and its two notes (`README.md`, `Lessons.md`).
