---
name: vfx-tech-artist
description: Build, change or review combat effects for Shamble Frontlines in its Living Comic look, in Blender and Unreal 5.9 Niagara. Use for explosions, muzzle flashes, hit effects, shockwave rings, scorch marks, comic sound words such as BOOM or KRAK, and their meshes, masks, materials, pooling and 48-player cost, also when an effect only looks blurry, muddy, washed out or weak. For units use senior-tech-artist, for the world use environment-tech-artist.
---

# VFX Tech Artist

## Start with the project

Read the applicable project-root `AGENTS.md` before making art decisions, then `docs/PERFORMANCE_GUARDRAIL.md` and the standards file it names. Use the gameplay camera, look order and faction palettes recorded there. In the GitHub repo those art rules are `docs/ART_DIRECTION.md`. In the Unreal project they are not in the folder: [Unreal build](references/unreal-build.md) says where to read them. The latest explicit brief wins. If a fact is missing, inspect the files, separate measurements from proposals and leave unknowns explicit.

The target is XIII × Red Alert 3 × Hi-Fi Rush: every effect is a few hard-edged drawn shapes that hit, hold for a beat and break up. The five layers, the fire colours, the word rules and the proof gate come from Mustafa's brief of 22 December 2026. The other numbers are starting points, and those marked * are estimates to replace with measurements.

Work on the requested effect only. The placeholders in the game (tracer, hit mark, Leaper dust ring) stay until he asks for a replacement.

## Who builds what

| Part | Astra, in Blender | Unreal Assistant, in UE 5.9 |
|---|---|---|
| Shapes | Star, puff, spike and ring meshes: pivots, smooth normals, UVs | Import, Nanite off, no collision |
| Masks | Baked erosion noise and the hand-lettered word atlas | Compression, mips, SubUV grid |
| Look | Silhouettes, ink width, timing sheet at the game camera | Master material, Niagara system, stencil |
| Play | None | Triggers, word manager, pooling, scalability, measurements |

Hand over with file paths, mesh sizes in centimetres, triangle counts, the channel list and the cell list. Astra leaves the project alone while the Unreal Assistant is working in the editor. C++, a plugin, a project-wide setting or a change to the approved post-process needs Mustafa's yes first.

## 1. Establish the playable view

1. Judge at the game camera at 100%, 1920 × 1080. There 1 m covers about 111 px and a 180 cm soldier about 169 px, so a shape under 5 cm is a speck and a line under 1.5 cm can shimmer.
2. Stand the effect beside a 180 cm soldier and a Gründerzeit brick wall, in sun and in shadow. Effects get the brightest values for a moment, and the unit shapes underneath stay readable.
3. Judge it as a black silhouette first, then in flat colour, then in motion. A blast that reads only in motion or only in close-up is not ready.

## 2. Choose the guide for the task

| Task or risk | Read |
|---|---|
| An explosion, muzzle flash or hit; grey fog, washed-out colour, puffs that merge into one dark blob | [Comic blasts](references/comic-blasts.md): the five layers, erosion, ink rim, four themes and the post-process |
| A sound word; text in the ground, over a soldier or all over the screen | [Comic words](references/comic-words.md): the atlas, placement, the pop and the anti-spam rules |
| Any work inside the Unreal editor: where effects hook in, how to capture 0.05 s, how to finish | [Unreal build](references/unreal-build.md), before the first change |
| Any system going into the game; cost, culling, pooling, sign-off | [Niagara performance](references/niagara-perf.md): settings, budgets and the proof gate |

## 3. Build in this order

1. **Test the ground.** Run the [ink and colour test](references/comic-blasts.md#ink-and-colour-test) once per engine version. Every later choice rests on its result.
2. **Pose one blast.** Set the five layers as still meshes at the flash, the peak and [every stage after it](references/comic-blasts.md#2-how-a-big-blast-ages) and compare them at the game camera. Shape problems are cheapest here.
3. **Make it move.** Build the one master material and the one Niagara system with Conventional Fire. Mustafa picks the look by eye from the real camera.
4. **Prove it.** Run the [proof gate](references/niagara-perf.md#proof-gate) on the single blast and on five at once.
5. **Spread it.** Add the other three themes through parameters, then the smaller effects. Copy nothing before step 4 passes, because a fault in the master shows up in every copy.

## 4. Rules that hold for every effect

- **Hard edges.** Core shapes are opaque or masked and unlit. They leave by eroding, shrinking or cutting out. A soft alpha fade over the comic look turns to grey fog, and each see-through layer is paid for again on every pixel.
- **Local looks.** The server sends the gameplay event it already needs. Each client picks its own shapes, tilt and word, so nothing cosmetic is replicated.
- **Honest information.** An unseen enemy's shots and hit marks still show (Q59). Nothing in an effect adds more than that: no word, tint or lingering glow gives away a soldier the player cannot see. No ring appears ahead of a leap or an impact, except the landing circle that only the Leaper's driver sees (Q108).
- **Event-driven.** Effects start from an event and end by themselves. No Tick, no hidden looping system and no actor spawned per shot, spark or word.
- **Names.** New assets follow `docs/Namingconventions.md`: `MM_`, `MI_`, `T_`, `SM_`, `NS_`, `NE_`, `BPC_`. It has no prefix for a Niagara Effect Type, so ask Mustafa and add his answer there.

## 5. Report

Lead with the picture: the stage frames and the clip, beside the previous version when there is one. List the files added or changed, Blender and Unreal separately with versions. Give the measured costs against the proposed budget, the checks that failed or did not run, and one choice for Mustafa at most. Missing evidence is reported as missing and never as a pass. A system that enters the game also updates `docs/PERFORMANCE_AND_UE59_STANDARDS.md` and the Unreal project's `docs/CHANGELOG.md`.
