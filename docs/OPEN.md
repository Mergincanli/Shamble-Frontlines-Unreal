# Open items and next steps

Status as of 13 December 2026, 19:55, after the voice brainstorm of that evening. The answers and the open questions are in `QUESTIONS.md`.

The prompts Claude wrote earlier for the foliage proof and the Hornet import are out of date since these answers. Ask Claude for new ones before sending.

## Do next, in this order

1. **The first gun** (Mustafa, hands-on in Blueprints). A gun so the soldier can shoot. What version one contains is Q20. The rifle model comes from the web game's 3D design, rebuilt in Blender by Astra.
2. **Foliage** (Astra). A proof of the wall ivy and the ground moss with painted dark edges in a deep green-brown. Then the roll-out: the edge on both leaf textures, the ground moss back to its leafy shape, real depth for the loose clumps, and the import into Unreal together with the rebuilt vines.
3. **Import the Hornet** (Unreal Assistant). The files are in `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet`. Compare the 17,728 and the 3,996-triangle levels side by side: if they look the same, the lighter one becomes the main model. Cap the textures at 1024. Show it next to the conscript to confirm the Empire read.
4. **Hornet turret and driving feel.** A limited arc for the gun and a spring lean on the chassis bone. Before that, Astra checks how far the gun can tilt (Q19).
5. **Move the content to `/Game/Shamble/`** (Mustafa) and write the rules in the project's `docs/FOLDERS.md`. After a move: Fix Up Redirectors, save, check in.
6. **Bring in Epic's Game Animation Sample** for character movement: the full library first, trimmed later. See Q21.
7. **Reimport the fixed conscript** and measure his colours (Unreal Assistant). In Astra's renders the coat, boots and mask are darker than the look rules allow.
8. **Import the half-timbered kit** and test it under the comic look (Unreal Assistant).
9. Check in to Lore after each of these. If the 31 foliage files from the cull-distance fix are not in yet, check those in first.

## Waiting for an answer

- Q20 (version one of the gun) blocks the gun task.
- Q19 (how far the Hornet's gun tilts) blocks the turret.
- Q18 (the vault height) blocks Astra's next kit pass.
- Q14 to Q17 (soldier against brick, open doors, hatching, outline weight) wait for a look at the comparison page.

## Small fixes

- Astra's `AGENTS.md` on the PC still says vegetation has no black outline and nothing about painted edges. Add the new rule there ("no engine ink on vegetation; painted dark edges allowed, deep green-brown, never near-black"), then copy it to `ART_DIRECTION.md` again.
- The foliage is yellower and stronger (about #6F833C) than the world palette's foliage (#7A9A62). See Q02.
- The doorway rows in `unreal-project/FOLIAGE_POPPING.md` describe a camera 3 m too high. A rerun is optional: 36 captures, about 10 minutes.
- Four painted foliage pieces are buried under rubble or a ramp and can never be seen.
- `Conscript_ColourCheck` and the crate stack still stand in the test street.

## Housekeeping

- Back up `C:\loreserver\store` weekly (see `LORE.md`). It exists only on the PC.
- The camera's build scripts sit in the project's `Saved` folder, which Lore does not track. Copy the ones worth keeping into the project's `docs/tools`.
- The two Astra skills exist in two folders on the PC. Keep one set, or keep them in step.

## Later

- Vaulting, once the vault height is set.
- The cut-away for the building the soldier is in.
- An aging material for buildings, and the next Astra pass on the half-timbered kit, with ruin pieces per building type.
- The Foxhole-style vision cone: enemies visible only inside the soldier's view cone.
- Next kits: the corner town shop, the factory and a street props kit.

## Carried over from 12 December, not re-checked

These were open on 12 December. Nobody has confirmed since whether they were done. The `prompts/` folder they name is not in this repo.

- Fix character shading (wobble exclusion, conflicting shadows around the belt). Prompt: `prompts/unreal/02-character-shading.md`.
- Hatching falloff: lower the sun to about −40° pitch and try the sliders first. If it gets blotchy, send `prompts/unreal/04-hatching-falloff.md`. Whether hatching stays at all is Q16.
- Flicker while moving: if it is still there after the character fix, send `prompts/unreal/05-flicker-diagnosis.md`.
- Delete the unused `M_PP_ComicOutput`.
- The conscript mesh is dense and has uneven UV density (blurry buttons and boots). Ask Astra for a lower-poly pass.
- Try the Shamble line weights in Unreal: thick silhouette, thin inner lines. See Q17.

## Research

- Four Fable research runs on architecture and atmosphere: `research/README.md`. That folder is not in this repo either.
