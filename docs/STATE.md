# Project state

Last updated: 12 December 2026. Values below are from the last reports we saw. Mustafa may have tweaked sliders since, so check the editor if a number matters.

## Unreal project

- Engine: Unreal Engine 5.9. Project: **TestSlop** (`TestSlop.uproject`), level `Lvl_ThirdPerson` (Third Person template).
- Unreal Assistant: the editor's Assistant panel, running local Claude Code. Use effort High or Medium for routine work, and Xhigh only for hard problems.
- Unreal Canvas: Claude Code is connected as its agent. Image generation in Canvas needs a provider API key (for example a Gemini key from Google AI Studio).

## Comic look (post-process)

- Volume `PPV_ComicLook` (unbound) with the blendable `MI_PP_ComicLook` (parent `M_PP_ComicLook`).
- `M_PP_ComicOutput`, the old "Replacing the Tonemapper" pass, was removed from the volume because it most likely crashed the editor when Play stopped. Nothing uses it any more, so it can be deleted.
- Unreal's tonemapper stays in place but neutral: Tone Curve Amount 0, Blue Correction 0, Expand Gamut 0. Bloom, Lens Flare, Vignette, Film Grain and Chromatic Aberration are off, and exposure is manual at EV100 0.
- **Exposure Compensation must stay at 0** on this volume, or colours come out twice as bright.
- Parameters on `MI_PP_ComicLook`, as last reported:
  - Colour Fidelity 1
  - Wobble Strength 0.23 and Boil Speed 0 (Mustafa's choice: a little wobble, no boil)
  - Band Softness 0.03. Number of bands: 2 is boldest, 3 is the middle ground, and 4 or more starts to look like normal shading.
  - Hatching AO Radius 50 cm, AO Strength 4, Edge Inset 4 cm, Stroke Width 2.2 cm, Density 9 strokes per metre, Angle 45°, Hatching Strength Props 0
  - Debug Hatch Mask: red shows the cast-shadow area, yellow shows high ambient occlusion
  - Outline thickness and outline colour (dark brown)
- Sun: DirectionalLight source angle 0.03°, for hard shadows. The sun is still high, so shadows are short. A pitch of about −40° was suggested to give the hatching room to fade.
- Floor: `MI_Floor_Paper` (sRGB 234, 226, 206) on the Floor actor only.
- Custom depth-stencil: `r.CustomDepth = 3`. Stencil 1 is the crate stack. Stencil 2 is characters, which get no hatching.

## Characters

- `SKM_Conscript_CDX`: the conscript made by Astra in Blender (`D:\ChetGTP\outputs\SKM_Conscript_CDX.fbx`), on the `SK_Mannequin` skeleton and set as the mesh on `BP_ThirdPersonCharacter`. Manny's animations work on him.
- Colour check after the fix: coat (121, 20, 24), boots (33, 32, 35). His colour texture has an sRGB override.
- An earlier Claude-built version (`C:\Users\MErgi\Downloads\SKM_Conscript.fbx` and `.blend`) is superseded.
- Open issues: see `OPEN.md`.

## Props and kits

- `SupplyCrateStack`: blocked out from cubes in Unreal, textures baked, merged into one mesh (stencil 1). The editable source pieces are saved separately.
- Townhouse Quarter kit, by Astra: `D:\ChetGTP\outputs\Quarter_UE`. It has 43 assets plus 4 open door and window variants. Whether it's imported into Unreal yet: see `OPEN.md`. Specs: see `KIT_SPEC.md`.

## Tools

- Blender 5.2.3 LTS with the official Blender Lab MCP add-on 1.0.3 (localhost:9876, Auto Start on). Claude reaches it through the Blender connector.
- Claude Code CLI on the PC: used for Blender MCP work and the Lore setup.
- Astra (ChatGPT / Codex): Blender modelling, texturing and audits. Its outputs go to `D:\ChetGTP\outputs\`.
- Nano Banana (Gemini): concept art.
- Lore: version control for the Unreal project. See `LORE.md`.
