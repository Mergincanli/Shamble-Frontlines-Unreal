# Pipeline: concept to Unreal

## 1. Concept art (Nano Banana)
- Make a concept sheet in the house style: hand-painted living comic, dark-brown ink, flat cel shading, warm paper background, isometric three-quarter view.
- For buildings: intact, damaged and ruin, plus the modular pieces laid out on the sheet.
- Concept art is drawn in perspective and labelled, so it can't go into the game directly. Textures need to be flat, top-down, seamless, square and unlabelled.

## 2. Blender (Astra)
- Prompt style that works with Astra: one role line, a short numbered list of exact changes, what to keep untouched, and exactly what to deliver.
- Ask for an audit table: triangles, material slots, collision, pivot, size, pass or fail.
- Ask for a self-check loop: render from front, side, back and ¾; compare against the concept; test poses (head turned and tilted, arms down, walk, crouch); run a mesh-intersection check; fix; render again.
- Limit deliverables (for example "no video unless I ask") to save usage.
- Astra reads its project rules from `AGENTS.md` (copy: `ART_DIRECTION.md`). Call `$senior-tech-artist` for units, `$environment-tech-artist` for the world and, since 18 December, `$animation-tech-artist` for character animation. A cloud chat can't reach the PC and reads the copies in this repo: the rules in `ART_DIRECTION.md`, the handover notes in `astra/` and the skills in `.agents/skills/` at the top of the repo.
- A check number in a prompt becomes a target. Ask Astra to report the number, not to hit it.
- Say which pieces a rule applies to. "No card wider than 25 cm" was meant for the vines and got applied to every foliage piece.
- For a look question, ask for a small proof on one or two pieces first, then stop for a choice.
- Run big jobs in stages with a stop after each: a grey blockout with a fit or motion test, then final shapes with a paint proof on a few pieces, then paint and export. The roof job and the Sickle both went this way.
- Name the shape you mean. "Proper pillars with a base, a shaft and a capital" came back as round columns; "square shafts with flat faces" did not.
- For a kit, ask for a placement guide and for test buildings as recipes (mesh, position, rotation in Unreal coordinates), so Unreal can build them without guessing.
- Give Astra the artwork as a file at full size. Without it the artwork match is a hand trace.
- Procedural materials are for making textures. Bake them into plain textures before anything goes in the game, and keep the procedural source. Bake grit in; get variety from one cheap shared layer such as decals or a dust mask.

## 3. Characters on Manny's skeleton
1. In Unreal, right-click `SK_Mannequin` → Asset Actions → Export, and save it as FBX 2020.
2. Build the character in Blender on that skeleton. Keep every bone name unchanged.
3. Import into Unreal with Skeleton set to `SK_Mannequin`. Manny's animations then work with no retargeting.
4. Swap the mesh on `BP_ThirdPersonCharacter`, then Compile, Save and Play.
- For long coats, the cheap option is a few extra skirt bones swung by a physics node (AnimDynamics). Chaos Cloth (Panel Cloth Editor) is for close-ups and hero characters. When importing extra bones, let Unreal add them to Manny's skeleton.

## 4. Import into Unreal
- Skeletal meshes: Skeleton = `SK_Mannequin`, and don't import animations.
- Colour textures: sRGB on. Atlases with an unused alpha channel: "Compress Without Alpha" on, which halves the memory.
- Texture sizes in the game (15 December, Q31): never below 2K, which doesn't mean everything at 2K. Small or far things such as foliage and flora: 2048. Big things such as tanks and buildings: 4096. Masters stay at 4096 (the kit atlas at 8192). Quality settings may drop 4K to 2K below High, never lower. The Hornet shows its 4096 masters at 2048; the Leaper is in at 4096. The menu can't lower textures this way as a scalability setting yet (Q56).
- Kit meshes: collision from the supplied `UCX_` boxes, automatic collision off. Nanite off for the low-poly kit.
- Foliage: Masked and Two Sided material, RGB to Base Color, alpha to Opacity Mask, clip value 0.333. No collision, LODs generated in Unreal.
- Painted foliage gets no cull distance (0-0). The earlier 12 to 40 m distances hid it, because the camera is 42.5 m away (fixed 13 December). If a cull distance comes back, it has to clear the farthest ground in view for every camera preset: about 61 m at the default camera.

## 5. Unreal Assistant habits
- End every prompt with: *"When you're done, save the level and every changed asset."*
- Press Ctrl+Shift+S (Save All) after each finished job, and set autosave to 5 minutes (Edit → Editor Preferences → Loading & Saving → Auto Save).
- After a crash: *"Unreal crashed. Check which of your recent changes are missing in the level and assets, and redo them."*
- Prompt style that works: the goal, the exact technique, constraints ("leave the environment as it is"), sliders exposed as parameters, a before and after check, and save.
- Check in to Lore at every good milestone.
- Give every prompt a time budget, for example: *"Budget: about 30 minutes. Use the smallest test that proves the point. If a step needs a new measuring tool or more than 20 captures, stop and ask me first."* Without one, the foliage bug took two and a half hours.
- Have it write a file in the project's `docs` folder for every task, and start a new chat by reading `docs/README.md` there, then `docs/HANDOFF.md`, the last chat's handover. A new chat on 14 December picked up cleanly that way. The first prompt is reading only, the task comes second (Mustafa, 19 December).
- State what a prompt builds on. The shooting prompt ran without the rifle prompt before it, so the assistant built a smaller base of its own.
- One Unreal Assistant chat at a time, or tell each chat to reload from disk what it changes. Two chats saved over each other's open files on 13 December.
- Switch Nanite off after importing a low-poly mesh; it is on by default in this project.

## 6. Checks
- Shader Complexity (materials), Wireframe (triangle density), UV density (blurry patches) and `stat gpu` (post-process cost).
- Play test: walk, run, jump; look for clipping and flicker.
- Judge colours on a neutral floor, away from bright bounce light.

## Web export (for later)
- UE 5.9 can build for the browser. Multiplayer goes through a WebSocket relay to a dedicated server, and the browser can't host.
- Size is the risk: itch.io rejects browser games over 500 MB in total or 200 MB per file. Test early with a small level.
