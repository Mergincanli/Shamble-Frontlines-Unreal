# Open items and next steps

Status as of 12 December 2026. "Not sent" means it wasn't sent as of the end of the 11–12 December session, as far as this chat knows. Check before sending, in case one already ran.

## Do next, in this order
1. **Fix the conscript in Blender** (coat pinch, mask reads as a beard, button below the belt). Prompt: `prompts/blender/01-conscript-fix.md` (Astra). Not sent.
2. **Fix character shading** (wobble exclusion, conflicting shadows around the belt). Prompt: `prompts/unreal/02-character-shading.md` (Unreal Assistant). Not sent.
3. **Reimport the conscript** when Astra's new FBX arrives. Prompt: `prompts/unreal/03-reimport-conscript.md`.
4. **Import the Townhouse Quarter kit**, validate it and build a test street. Prompt: `prompts/unreal/01-import-townhouse-kit.md`. Not sent.
5. **Check in to Lore** after each of these.

## When there's time
- Hatching falloff: lower the sun to about −40° pitch and try the sliders first (see the prompt file). If it gets blotchy, send `prompts/unreal/04-hatching-falloff.md`.
- Flicker while moving: if it's still there after the character fix, send `prompts/unreal/05-flicker-diagnosis.md`.
- Delete the unused `M_PP_ComicOutput`.
- The conscript mesh is dense (red in wireframe) and has uneven UV density (blurry buttons and boots). Ask Astra for a lower-poly pass. Unreal makes the LODs.
- Next building kit: the half-timbered house. Prompt: `prompts/blender/02-half-timbered-kit.md`.
- Then: the corner town shop, the factory, and a street props kit.
- Weekly backup of `C:\loreserver\store` (see `LORE.md`).
- Try the Shamble line weights in Unreal: thick silhouette, thin inner lines.

## Research
- Four Fable research runs on architecture and atmosphere: `research/README.md`.

## Bigger decision pending
- Unreal or browser for Shamble Frontlines: see the pending note in `DECISIONS.md`.
