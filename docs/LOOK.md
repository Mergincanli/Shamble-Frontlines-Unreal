# The comic look

The target is the "living comic" look from the Shamble look brief: ink lines, flat colour, a little hand-drawn life. Source of truth for the art direction: [Shamble LOOK_V2](https://github.com/Mergincanli/Shamble-Frontlines/blob/main/docs/LOOK_V2.md).

## The recipe in Unreal

1. **Ink lines.** A post-process material finds edges on screen: jumps in depth give the silhouette, changes in surface angle (normals) give inner lines. The colour is dark brown rather than black, to match the warm ink in the concept art.
   - The Shamble brief's line weights: silhouette about 5.5 px and inner lines about 2.4 px at 1080p, with units thicker than buildings. Not yet tried in Unreal.
2. **Cel shading.** Light is flattened into 2–3 flat bands. Bands only darken the base colour, never brighten it or blend it toward white.
3. **Hatching.** Parallel diagonal strokes only inside cast shadows on the ground. They are fixed to the world so they don't slide, densest near the object casting the shadow, and fade out before the shadow's edge. No hatching on lit surfaces, object sides or characters.
4. **Wobble.** Environment lines wobble slightly (0.23) with no boil. Characters will be excluded (see `OPEN.md`).
5. **Colour fidelity.** The tonemapper stays in place but neutral, so painted colours survive (see `STATE.md`).

## Exceptions

- **Vegetation gets no engine ink line.** This is a Shamble decision from 2026-11-11. Foliage is excluded from the ink with custom stencil value 3.
- **Foliage look, settled 2026-12-13.** Mustafa chose it from the game camera after comparing versions, so it changes only when he asks.
  - Leaves and foliage sprites may carry a painted edge in a deep green-brown, never near-black. The colour is #383D24.
  - The edge is about 1.3 cm wide in the world, about 1.5 px at the game camera.
  - Ground moss is built from upright leafy cards.
  - Since 2026-12-14 the edge is a setting: Edge Width, Edge Colour and Edge Strength on one material instance per foliage family (`M_Fol_Edge`). The values above are the defaults.
  - The vines start from knots of their own leaves (2026-12-14), no longer from solid lumps.
  - Why: the edge gives a richer, lusher comic look, and the foliage still stays apart from units and buildings.
- **Flower heads** (rolled out 2026-12-15 to all the urban flora): two or three bold petal lines per head in a dark shade of the flower's own colour, never near-black, an outline that shows as the head turns, and darker hearts, each on a slider. Flora keep stencil 3, so the engine adds no ink.
- **Raised bricks** (proof): custom depth off, so they get no ink line. Inked, they flickered.
- **The aim line** is translucent and unlit, so the post-process neither inks nor bands it.
- **Highlights** (the buy terminal's light edge) are a plain shell, 3 cm bigger than the object, one see-through colour, no ink. It stands still (27 December 2026).
- **Characters (stencil 2):** no hatching. Their textures already carry painted shading and ink, so engine shading on them should stay simple. Whether engine inner lines are switched off on painted units is the Shamble brief's open PAINT-TEST question, and the conscript is the live test for it.

## Tailored outlines (the current setup, not a rule)

Mustafa keeps the look as it is and tweaks it case by case (21 December 2026), so a new chat leaves these as they are unless he asks.

- Ink sits on a building's outer edges, wall tops, lanterns and corners.
- Window frames and windows carry none: "it made it too cluttery".
- The gun has a thinner outline, because it could barely be seen.
- **Soldiers** (Mustafa's pick, 26 December): the outer line lies outside the body, 2.6 px around the body and 1.3 px on small parts such as horns and ear flaps; inner lines 1.4 px, only where there is a real step in depth. At 1080p.
- **Vehicles** (stencil 5, 27 December): a calmer line, only around the whole vehicle, because the full one flickered while driving.
- The two Gründer gyms keep the older ink for now.

## Gold

Decided 28 December 2026: painted, not real metal, in two kinds. Every gold surface looks its colour up in a painted ball by the way it faces the camera. Hades lends the idea of the "faked style of gold", not its designs. Tried in Blender and in Astra's Unreal test project, not in the game.

| | Light | Gold | Dark | Darkest | From below | Line | Glint |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Soft | `#F3CF70` | `#D2942C` | `#9C5A1A` | `#4A2510` | `#7E4216` | `#2B150B` | `#FFF7D6` |
| Strong (looks better in the evening) | `#F9DB7C` | `#DA9C2F` | `#A25C1C` | `#200D09`, one hard shape | `#B4682A` | `#200D09` | `#FFFBE0` |

## What we learned (pitfalls)

| Symptom | Cause | Fix |
| --- | --- | --- |
| AI misses the look with "make it look like this" | No technique named | Name it: "dark ink outlines from depth and normal edge detection, 2–3 cel bands" |
| Lines jitter and flicker | Line boil on, or wobble noise fixed to the screen | Boil off. Exclude characters. If lines still crawl, anchor the wobble noise to the world. |
| Hatching slides across surfaces | Hatching drawn in screen space | Project it in world space (triplanar from world position) |
| Hatching looks like a spiky black fringe | Density from short-range ambient occlusion only | Two masks: the real shadow decides *where*, distance from the caster decides *how dense* |
| Shadows look short and cramped | Sun nearly overhead | Lower the DirectionalLight pitch to about −40° |
| Character comes out pink and washed out | Post-process lifting colours, plus the filmic tonemapper | Colour Fidelity plus the neutral tonemapper |
| Editor crashes when Play stops | "Replacing the Tonemapper" post-process slot | Don't use that slot |
| Outlines smear when running | Motion blur | Motion blur off |
| Shadows on the character fight each other | Painted shading plus real-time self-shadows, made worse by hard sun shadows on small parts | For characters, base cel bands on the light direction (pending) |
| Distant lines flicker | Thin edges at a distance (aliasing) | Fade or thin outlines with distance |
| Green tint on the character | Light bouncing off the bright green floor | Judge colours on a neutral floor |
| Doubled lines | Painted ink in the texture plus engine inner lines | Reduce engine inner lines on painted units |
| A unit's paint looks cheap (the Leaper, 14 December) | One pale wear layer and hairline scratches spread evenly over everything; bolts too small and pale to read | Clean plates, wear only where debris would hit, bolts with a dark ring, chips in grey metal rather than white |

## Checking cost

- Shader Complexity only shows material cost on objects. The post-process cost shows up with `stat gpu` in the console.
- Red in Shader Complexity on the crates came from procedural noise materials. Baking them into textures fixed it.
