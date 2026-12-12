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

## 3. Characters on Manny's skeleton
1. In Unreal, right-click `SK_Mannequin` → Asset Actions → Export, and save it as FBX 2020.
2. Build the character in Blender on that skeleton. Keep every bone name unchanged.
3. Import into Unreal with Skeleton set to `SK_Mannequin`. Manny's animations then work with no retargeting.
4. Swap the mesh on `BP_ThirdPersonCharacter`, then Compile, Save and Play.
- For long coats, the cheap option is a few extra skirt bones swung by a physics node (AnimDynamics). Chaos Cloth (Panel Cloth Editor) is for close-ups and hero characters. When importing extra bones, let Unreal add them to Manny's skeleton.

## 4. Import into Unreal
- Skeletal meshes: Skeleton = `SK_Mannequin`, and don't import animations.
- Colour textures: sRGB on. Atlases with an unused alpha channel: "Compress Without Alpha" on, which halves the memory.
- Kit meshes: collision from the supplied `UCX_` boxes, automatic collision off. Nanite off for the low-poly kit.
- Foliage: Masked and Two Sided material, RGB to Base Color, alpha to Opacity Mask, clip value 0.333. No collision, cull distances set, LODs generated in Unreal.

## 5. Unreal Assistant habits
- End every prompt with: *"When you're done, save the level and every changed asset."*
- Press Ctrl+Shift+S (Save All) after each finished job, and set autosave to 5 minutes (Edit → Editor Preferences → Loading & Saving → Auto Save).
- After a crash: *"Unreal crashed. Check which of your recent changes are missing in the level and assets, and redo them."*
- Prompt style that works: the goal, the exact technique, constraints ("leave the environment as it is"), sliders exposed as parameters, a before and after check, and save.
- Check in to Lore at every good milestone.

## 6. Checks
- Shader Complexity (materials), Wireframe (triangle density), UV density (blurry patches) and `stat gpu` (post-process cost).
- Play test: walk, run, jump; look for clipping and flicker.
- Judge colours on a neutral floor, away from bright bounce light.

## Web export (for later)
- UE 5.9 can build for the browser. Multiplayer goes through a WebSocket relay to a dedicated server, and the browser can't host.
- Size is the risk: itch.io rejects browser games over 500 MB in total or 200 MB per file. Test early with a small level.
