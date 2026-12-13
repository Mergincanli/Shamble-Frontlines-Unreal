# Open items and next steps

Status as of 13 December 2026, 17:35. "Prompt written" means Claude wrote it in the advisor chat. Whether it was sent is not known here, so check before sending.

## Do next, in this order

1. **Check in to Lore:** the 31 foliage files from the cull-distance fix and the project's new docs.
2. **Import the Hornet** (Unreal Assistant, prompt written). Import the four FBX files, build a lit material with a faction colour parameter, show the Hornet next to the conscript from the game camera, and compare stencil 2 with stencil 4. After that: the driving feel (lean on start and reverse, tip-back on a charged shot).
3. **Foliage look proof** (Astra, prompt written). Wall ivy and ground moss in three versions: no rim, dark green rim, near-black rim. Mustafa picks. Then the roll-out: the rim on both leaf textures, the ground moss back to its leafy shape, real depth for the loose clumps, and the import into Unreal together with the rebuilt vines.
4. **Reimport the fixed conscript** and measure his colours (Unreal Assistant). In Astra's renders the coat, boots and mask are darker than the look rules allow.
5. **Import the half-timbered kit** and test it under the comic look (Unreal Assistant).
6. Check in to Lore after each of these.

## Waiting for a decision

The list is in `DECISIONS.md` under Pending: the leaf rim, detail levels made in Blender, the Hornet's size and gun, motion blur, and Unreal or browser.

## Small fixes

- Test motion blur off. `LOOK.md` already lists it as off; in Play it is on.
- `KIT_SPEC.md`: the lines on moss clumps wait for the foliage look decision.
- The foliage is yellower and stronger (about #6F833C) than the world palette's foliage (#7A9A62).
- The doorway rows in `unreal-project/FOLIAGE_POPPING.md` describe a camera 3 m too high. A rerun is optional: 36 captures, about 10 minutes.
- Four painted foliage pieces are buried under rubble or a ramp and can never be seen.
- `Conscript_ColourCheck` and the crate stack still stand in the test street.

## Housekeeping

- Move the Hornet files out of Downloads to a fixed place next to Astra's other outputs.
- Back up `C:\loreserver\store` weekly (see `LORE.md`). It exists only on the PC.
- The camera's build scripts sit in the project's `Saved` folder, which Lore does not track. Copy the ones worth keeping into the project's `docs/tools`.
- The two Astra skills exist in two folders on the PC. Keep one set, or keep them in step.

## Later

- The cut-away for the building the soldier is in.
- An aging material for buildings, and the next Astra pass on the half-timbered kit.
- The Foxhole-style vision cone: enemies visible only inside the soldier's view cone.
- Next kits: the corner town shop, the factory and a street props kit.

## Carried over from 12 December, not re-checked

These were open on 12 December. Nobody has confirmed since whether they were done. The `prompts/` folder they name is not in this repo.

- Fix character shading (wobble exclusion, conflicting shadows around the belt). Prompt: `prompts/unreal/02-character-shading.md`.
- Hatching falloff: lower the sun to about −40° pitch and try the sliders first. If it gets blotchy, send `prompts/unreal/04-hatching-falloff.md`.
- Flicker while moving: if it is still there after the character fix, send `prompts/unreal/05-flicker-diagnosis.md`.
- Delete the unused `M_PP_ComicOutput`.
- The conscript mesh is dense and has uneven UV density (blurry buttons and boots). Ask Astra for a lower-poly pass.
- Try the Shamble line weights in Unreal: thick silhouette, thin inner lines.

## Research

- Four Fable research runs on architecture and atmosphere: `research/README.md`. That folder is not in this repo either.

## Bigger decision pending

- Unreal or browser for Shamble Frontlines: see the pending note in `DECISIONS.md`.
