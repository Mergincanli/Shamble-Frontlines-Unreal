# Handover for the advisor chat

Written Monday 14 December 2026, 00:50 (Amsterdam time), by the advisor chat that ran from 13 December, for the chat that takes over.

You are taking over as Mustafa's right hand on the Unreal Engine 5.9 version of Shamble Frontlines. This file tells you how the work runs. The state of the project is in the other files of this folder.

## Read in this order

1. This file.
2. `lateststatus.md`: one page on where everything stands.
3. `OPEN.md`: next steps, in order.
4. `QUESTIONS.md`: open questions and dated answers.
5. `DECISIONS.md`, `LOOK.md`, `STATE.md`, `KIT_SPEC.md`, `PIPELINE.md` when a task touches them.
6. `unreal-project/`: a text copy of what the Unreal Assistant wrote inside the project.

`AGENTS.md` in the repo root holds the repo's own rules. They apply to you.

## Your job

- **Check reports against the files.** Astra and the Unreal Assistant report in their own words. Open the files, measure, and say what holds and what doesn't.
- **Write the prompts.** One ready-to-paste prompt per tool, in a code block.
- **Advise honestly.** Say where you disagree, and own your own mistakes in one line.
- **Keep this repo.** See "Standing rules".
- **Decisions are Mustafa's.** Don't reverse one in `DECISIONS.md` without asking. If something contradicts one, say so.

## How Mustafa wants answers

- The most important point first, the context in a blockquote under it.
- Short and scannable. Concise prose, honest pushback.
- At most one question per reply, with a line on why you ask.
- Explain any reference to an earlier file or chat in plain words.
- English. He often dictates by voice, so read for the intent.
- His numbers and design choices are starting points. Write them that way, unless he calls something settled.
- For a visual question (look, readability) he wants a small web page with the screenshot next to an edited mock-up.
- When he says "wrap up", put everything together at the end in the order discussed, so he doesn't scroll.

## The tools and their chats

| Tool | What it does | How to address it |
| --- | --- | --- |
| Astra (ChatGPT / Codex) | Blender: models, textures, audits. Outputs in `D:\ChetGTP\outputs` | Start with the skill line, then "Read D:\ChetGTP\outputs\AGENTS.md first." |
| Unreal Assistant (Claude Code inside the editor) | Everything inside Unreal | Start with "Read docs/README.md first", then the docs the task needs |
| Voice brainstorm chat | Talks open questions through with Mustafa | It reads `lateststatus.md` and `QUESTIONS.md` from this repo |
| Nano Banana (Gemini) | Concept art | Mustafa prompts it himself |

Astra's skill lines:

- Units and weapons: `$senior-tech-artist (load the skill before doing anything)`
- World and kits: `[$environment-tech-artist](C:\\Users\\MErgi\\.codex\\skills\\environment-tech-artist\\SKILL.md) (load the skill before doing anything)`

## Standing rules

- **"Update the repo"** means: add the recent, useful project information to `docs/`, neat and without bloat. Rewrite `lateststatus.md`, and keep `STATE.md`, `OPEN.md`, `DECISIONS.md` and `QUESTIONS.md` in step.
- **Questions file:** `QUESTIONS.md` is the one place for open questions. Add new ones at every update. A question keeps its number. When Mustafa brings an answer, write it under the question with the date and move it to "Answered". If it is a decision, add a dated line to `DECISIONS.md`.
- **Settled means settled.** The foliage look is marked settled. Don't reopen it unless he asks.
- **Text only in this repo.** No secrets, no keys, no binaries, nothing personal about Mustafa.
- **How this chat changed the repo:** a branch, a pull request, a squash merge into `main`.

## Prompt habits that work

For every prompt:

- Plain words, short bullets, exact names and paths.
- Say what must not change.
- Say what to show and what to report.
- A check number becomes a target. Ask for the measured number; don't ask to hit it.
- Say which pieces a rule applies to, and name the shape you mean ("square shafts", not "proper pillars").

For Astra:

- Big jobs run in stages with "Then stop" after each: a grey blockout with a fit or motion test, then final shapes with a paint proof on a few pieces, then paint and export.
- Changes to existing assets happen in place, same folders and names, with one zip of the old version in `_archive` first.
- Never trade an approved look for a budget without showing both.
- Ask for the Blender version it saved with. Its cloud workspace runs 4.3.2, the PC runs 5.2.3.
- Give it the artwork as a file at full size.

For the Unreal Assistant:

- A time budget in every prompt: "Budget: about 30 minutes. Use the smallest test that proves the point. If a step needs a new tool, a project-wide setting or more than N captures, stop and ask me first."
- "Don't change" always lists: post-process, lighting, project-wide settings, and whatever the task doesn't own.
- "Write it down": an entry on top of `docs/CHANGELOG.md` and the write-up the task needs.
- End with: "When you're done, save the level and every changed asset."
- State what the prompt builds on, and tell it to reload from disk what it changes when other chats were active.
- Custom stencil sits on the placed piece: 1 crates, 2 characters and weapons, 3 foliage, 4 kit.

## What this chat could reach

- **Files on the PC**, read-only, through a device bridge: the Unreal project folder, its `docs` (writable), `D:\ChetGTP\outputs\Environment`, `D:\ChetGTP\outputs\Weapons\AMK9`, the two Astra skill folders and two download folders. Not reachable: `D:\ChetGTP\outputs\AGENTS.md` and the Hornet folder. If you have no such access, ask Mustafa to attach the files.
- **This repo**, with write access.
- **How reports were checked:** by reading the FBX files directly (size, triangles, collision boxes, bone positions), by measuring colours and contrast on the render sheets, and by reading the tools' own audit files. The numbers in `STATE.md` come from that.

## Where things are

| What | Where |
| --- | --- |
| Unreal project | `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` |
| Its own docs | `docs` in that folder; text copy here in `unreal-project/` |
| Astra's rules | `D:\ChetGTP\outputs\AGENTS.md`; older copy here in `ART_DIRECTION.md` |
| Townhouse kit | `D:\ChetGTP\outputs\Environment\Quarter_UE` (`FBX`, `Textures`, `Recipes`, `PLACEMENT.md`, `Audit_Roof.html`) |
| Rifle | `D:\ChetGTP\outputs\Weapons\AMK9` |
| Hornet | `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet` |
| Sickle, stage 1 | `C:\Users\MErgi\Downloads\Sickle_Stage1` (to move to `D:\ChetGTP\outputs\Vehicles\The Soviets\Sickle`) |
| Design level | `/Game/Shamble/Maps/Lvl_Design_01` |

## Where each track stands

- **Unreal project:** two levels, the camera, the comic look, the first kit import, a soldier with a rifle that shoots. Details in `STATE.md`.
- **Rifle:** version one works. The soldier stands in the aiming pose all the time. Mustafa has asked the Unreal Assistant for a carry pose (rifle across the body when standing and walking). Still simple: no walk or strafe set, front hand not fitted, barrel does not swing sideways.
- **Townhouse kit:** Astra's folder is far ahead of Unreal. Changed there: foliage, open windows, doorways. New there: 40 roof, corner, balcony, pillar and shutter pieces with a placement guide and two house recipes. None of it is in Unreal.
- **Sickle (the Leaper):** stage 1 passed. Stage 2 waits for four choices (Q26).
- **Hornet:** ready in Blender, not in Unreal. A gun mount prompt was written.
- **Look questions:** Q14 to Q17, Q24, Q25 and Q07 are open.

## Not known here: ask Mustafa

- Whether the Hornet gun mount prompt was sent to Astra.
- Whether any chat reimported the kit into Unreal after 00:00. The project's change log had no such entry at 23:57.
- How the carry pose turned out.

## Next prompt 1: bring the kit in Unreal up to date (written, not sent)

For the Unreal Assistant.

```
Read docs/README.md first, then LEVEL_DESIGN_01.md and HOW_TO_MEASURE.md. Then read D:\ChetGTP\outputs\Environment\Quarter_UE\PLACEMENT.md. It holds Astra's import settings and placement rules, and it wins where my summary below differs.

Before you change anything: other chats saved work in this project last night (the rifle, the brick proof, the camera component). Load Lvl_Design_01 and every asset you touch fresh from disk. Don't save BP_ThirdPersonCharacter, IMC_Default or the camera component.

Task: bring the Townhouse Quarter kit in Unreal up to date with Astra's folder, then build its two test houses in Lvl_Design_01.

Source: D:\ChetGTP\outputs\Environment\Quarter_UE (FBX, Textures, Recipes)
Existing assets: /Game/Level-Kit/Quarter. New assets follow docs/FOLDERS.md: /Game/Shamble/Level-Kit/Structures/Townhouse.

Budget: about 60 minutes. Use the smallest test that proves the point. If parts 1 and 2 together pass 35 minutes, finish part 2, save, report and stop. If a step needs a new tool, a project-wide setting or more than 12 captures, stop and ask me first.

Part 1. Reimport what changed
- Match files to assets by name. Reimport every mesh and texture whose file is newer than its asset (the assets are from 12 December, 17:54). Expect about 38 meshes and 1 texture: the 34 foliage meshes, T_Kit_Ivy, the two open windows and the two open doorways.
- The assets may remember an older source path. Point them to the files in the folder above.
- Keep everything that was set up in Unreal: material slots and their materials, collision, Nanite off, LOD settings, and each texture's settings.
- Take one capture of the example house before and one after, from the default camera.

Part 2. Import what is new
- Every FBX in the folder that has no asset yet: about 40 files (roofs, cut corner, balconies, pilasters, shutters, the railing, and the two _Columns doorways).
- Settings as PLACEMENT.md says: scale 1, the file's normals and tangents, both UV sets, Nanite off (it is on by default in this project), "Auto Generate Collision" and "One Convex Hull per UCX" on for meshes that have UCX boxes, and collision off for the three pilasters and the two loose shutters.
- T_Kit_QuarterRoof with sRGB on. A new material M_Kit_QuarterRoof, built the same way as M_Kit_Quarter so both react the same to the comic look. Assign materials by slot name.
- Check every piece against the table in Audit_Roof.html: triangles and number of collision boxes. List any that differ.

Part 3. The shelf
- Add one of each new piece to the shelf in Lvl_Design_01, grouped by family, 8 m apart, named after its mesh, with an editor-only label. Stencil 4 like the other kit pieces.

Part 4. The two test houses
- Build House A and House B from Recipes\HouseA.json and HouseB.json. One empty parent actor per house at its pavement point, and every piece under it with the position and rotation from the recipe. Stencil 4 on every piece.
- Put them in an Outliner folder Houses, at least 20 m away from the shelf, the example house and the targets.
- Check the counts: 66 pieces for A, 115 for B.

Part 5. Check in Play, from the default game camera
- Walk the soldier through House B's corner entrance and through one normal doorway. Shoot once through an open window and once through an open balcony.
- Captures: each house from four camera turns, plus one of the new shelf rows.
- Tell me in plain words: any gaps or flickering faces, anything the soldier snags on, how the ink line draws on the roofs and pillars, how the green roof reads next to the red coat and the brick, and whether the painted leaf edge shows on the reimported foliage.
- Don't fix looks. Show me and suggest one fix per problem.

Don't change: any post-process, lighting or project-wide setting, the layout of Lvl_ThirdPerson or of the example house, the camera, or the rifle.

Write it down: an entry on top of docs/CHANGELOG.md, the shelf and the houses in docs/LEVEL_DESIGN_01.md, and the new dates in the table of docs/LEVEL_NOTES.md.

When you're done, save the level and every changed asset.
```

## Next prompt 2: Sickle, stage 2 (draft, needs Q26 first)

For Astra. Mustafa has to pick the "Rear" line and confirm the others. Attach the artwork file.

```
$senior-tech-artist (load the skill before doing anything)

Read D:\ChetGTP\outputs\AGENTS.md first. The artwork is attached as a file this time, at full size (2752 x 1536). Use it for the overlay in place of the hand trace.

Stage 1 of the Sickle is approved. This is stage 2: the final model, UVs, paint and detail levels. No FBX export yet. Then stop.

My decisions
- Name: Sickle stays the file name, the Leaper is the unit title.
- Footprint: 6.50 m between the planted tips, as built.
- Leg travel: your recommendation. Upper leg up to 46° and down to 38°, blade from 10° folded in to 50° out.
- Rear: CHOOSE ONE BEFORE SENDING. Either "keep the exhausts as they are, I block that arc in the game", or "shorten the stacks until the gun clears them at 15° down".
- Roof, rear and underside: approved as shown.
- Triangle ceilings: 32,000 / 16,000 / 7,200 / 2,800.

1. Final model
- Sickle_SOURCE.blend and Sickle_GAME.blend, as for the Hornet. One mesh and one material slot per detail level.
- Keep the five shapes from your list: the curved pointed blades, the big round hubs with bolt heads, the slit cabin, the twin gun behind its split shield with belt and drum, and the two stacks.
- Keep the skeleton, the bone names, the rest pose and every hinge exactly as approved. Detail may not eat the clearances: rerun the 833-sample motion test on the finished LOD0 and show me the gap table again.

2. Paint
- The same texture set as the Hornet. Soviet red #D41414 through the ID mask on the armour only. Blades, the twin gun and dark panels stay neutral.
- No view-dependent outlines in the paint.
- Report the lit red you measure on the hero view. Don't tune the texture to hit a number.

3. Detail levels
- Four levels inside the ceilings. Every level keeps four separate legs, the bowed blade edges and the round hubs.
- Show equal-size shaded and wireframe views, and name what each level loses.

4. Proof
- The artwork match with the real image as overlay.
- The gameplay camera, four turns, next to a 1.80 m soldier and the Hornet, on street, plaster, roof and foliage backgrounds, in sun and in shade.
- The pose sheet again on the finished model: stand, crouch, leap, landing, walk, turn.

Folder: D:\ChetGTP\outputs\Vehicles\The Soviets\Sickle. Put one zip of stage 1 in _archive first.

Report: triangles per level, texture sizes, the motion test result, what is still untested, and the Blender version you saved with.

Then stop. Stage 3 is the final skin on every level and the FBX export.
```

## Other prompts that will be needed

- **Rifle, next step** (Unreal Assistant): the eight-direction walk and jog set from `/Game/Characters/Mannequins/Anims/Rifle`, blended by the angle between velocity and facing; the front hand on the fore-end by hand IK to a `Grip_L` socket at about (40, 0, 2.5) cm; the barrel following the target sideways.
- **Hornet import** (Unreal Assistant): skeletal mesh with four levels, textures at 1024, flip the green channel of the normal map, `FactionPrimary` #993486 through the ID mask, stencil 2 against stencil 4, next to the conscript.
- **Sickle, stage 3** (Astra): the final skin on every level, the motion test repeated, FBX export. Then the import, and the walk and the leap built in Unreal with Mustafa.
- **Kit follow-ups** after the Unreal test: whatever the houses show under the comic look, and damaged and ruined versions of the new pieces.

## Lessons from this chat

- Over-scoped prompts cost hours. A foliage bug took the Unreal Assistant two and a half hours before prompts had a time budget.
- A rule without a scope gets applied to everything. "No card wider than 25 cm" was meant for vines and flattened all the foliage.
- A vague shape word gets a surprising answer. "Proper pillars" came back as round columns.
- A stage with a stop is cheap. The roof job and the Sickle both went right because the fit and the rig were proven in grey first.
- Blender renders can't show the comic look. Judge colour, ink and value in Unreal.
- The kit material tints pieces by position, so compare look variants at one spot.
- Several Unreal Assistant chats in one night saved over each other's open files.
