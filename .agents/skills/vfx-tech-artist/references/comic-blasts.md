# Build a Living Comic blast

Use this for explosions, muzzle flashes and hits. Numbers marked * are estimates to replace with measurements. The project `AGENTS.md` and the latest brief win.

Soft smoke sprites stay out of these effects. Stacked see-through cards add up to muddy grey, hide the soldier underneath and shade the same pixel many times.

## 1. The five layers

| Layer | Shape | Life | Count per blast* |
|---|---|---|---|
| 1. Impact star | Jagged flat star, 8–12 uneven points, white core and yellow edge, facing the camera | 2–3 frames, 0.03–0.06 s | 1–2 |
| 2. Puffs | Smooth bumpy cloud meshes, 80–160 triangles, two variants | 0.5–0.7 s | 6–9 |
| 3. Speed spikes | Ink and accent wedges, 4–8 triangles, stretched along their velocity | 0.10–0.20 s* | 8–12 |
| 4. Ring and scorch | Flat stepped ring on the hit surface, then a scorch decal | Ring 0.20 s*, scorch 4–6 s* | 1 + 1 |
| 5. Sound word | One card from the atlas, behind and above | 0.45–0.65 s | 0–1 |

That is about 25 particles and 1,600 triangles at most*.

- **Star.** Start at 0.05 s. At 30 fps, 0.03 s is a single frame, and temporal anti-aliasing can swallow it, so check it in live Play. Turn it at random per blast so repeats look different.
- **Puffs.** Model big lobes with shared smooth normals. Import those normals and leave recompute off, or the rim breaks into facets. Vary the radius from 20 to 45 cm*, start them overlapping and push them outward with strong drag. Let them overlap: opaque puffs cut each other cleanly and every lobe keeps its own rim.
- **Spikes.** About two in three in ink and one in three in band 1 or 2 of the theme. Vary the length by at least 1:3, leave uneven gaps and send none straight at the camera. An even fan reads as a flower.
- **Ring.** It starts at the moment of impact, grows fast, then thins to nothing in two or three steps. It lies 2–3 cm above the surface.
- **Scorch.** Use GroundEdge's `MI_Decal_ScorchedTurf` on uncut ground at its approved 260–310 cm. Reuse a few decal components instead of spawning `BP_Decal_ScorchedTurf` per blast. Niagara's own decal renderer ignored Dynamic Material Parameters in reports up to 5.5, so test it before relying on it.

Point local Z of the system along the hit normal. One system then serves ground, wall and air.

### Which event gets what

| Event | Star | Puffs | Spikes | Ring, scorch | Word |
|---|---|---|---|---|---|
| Big explosion | 2 | 6–9 | 8–12 | Both | Tier 1 |
| Faction ability, chair smash | 1 | 3–5 | 6–8 | Ring | Tier 2 |
| Muzzle flash, in a cone along the barrel | 1 | 0–1 | 2–4 | None | Tier 3, own shots only |
| Hit on a wall or the ground | 1 | 1–2 | 3–5 | None | None |

Scale the counts with `BlastScale` for blasts and hits. The muzzle flash is a small sibling system built from the same emitters and material.

## 2. Erosion and the four-band ramp

Everything runs on normalized age (0 at birth, 1 at death), so a longer life needs no new curve.

| Band | From age* | Conventional Fire |
|---|---:|---|
| 1 | 0.00 | Cream-white `#FFFCE6` |
| 2 | 0.12 | Sun yellow `#FFD43B` |
| 3 | 0.35 | Vermilion orange `#EE5A1F` |
| 4 | 0.65 | Espresso brown `#2E1E19` |

- **Step the bands.** Each puff jumps from one colour to the next. A small random age offset per puff keeps two or three bands visible at once.
- **Erode with a step.** Opacity Mask is `step(Threshold, VoronoiNoise)`. Hold Threshold at 0 until age 0.35, then run it to 1. Remap the baked noise to 0.02–0.98 so a puff starts whole and ends gone.
- **Bake the noise.** Live Voronoi nodes are expensive per pixel. Pack the masks into one linear 2048 × 2048 texture, the project's minimum, and offset the UVs per particle.
- **Draw big holes.** Use 5–8 cells across a puff*, so a hole is at least 6 px at the game camera. Fine noise averages out in the small mips, and the puff then vanishes in one frame.
- **Ink the holes.** Pixels where the noise lies just above Threshold take the ink colour, so each hole gets a drawn edge. Switch this on together with the erosion, or cracks show on a whole puff.
- **Leave dark smoke early.** Band 4 and the ink are nearly the same brown, so the rim disappears there. The timing above has a puff about half eroded when it turns espresso, which keeps it broken pieces and never a dark ball.

### The ink rim

Rim and dark spikes use `#2C1E16`, the project's dark-brown ink. Black would be the only black line on screen.

The rim is the band where `N·V < c`. A fixed `c` gives fat lines on big puffs and none on small ones, so work it out from the radius `R` and the wanted width `w`: `c = sqrt(1 − (1 − w/R)²)`. For 3 cm, about 3 px, that is 0.38 at a radius of 40 cm and 0.53 at 20 cm. Below a radius of 10 cm that rim covers more than half the puff, so leave it off there.

## 3. One master, four themes

One material (`MM_ComicBlast`) and one system (`NS_ComicBlast`) carry every theme. A copy per theme would need every fix four times. The word card has its own small material (`MM_ComicWord`) on the same palette.

| User Parameter | Type | Use |
|---|---|---|
| `ColorTheme` | int, 0–3 | Row in the palette; also picks the spike mesh |
| `BlastScale` | float, 1 = big explosion | Radius, speed and counts |
| `WordIndex` | int, −1 = no word | Cell in the word atlas |
| `WordOffset` | vector, cm, world space | From the blast to the centre of the word |

| `ColorTheme` | Band 1 | Band 2 | Band 3 | Band 4 | Spike |
|---|---|---|---|---|---|
| 0 Conventional Fire | `#FFFCE6` | `#FFD43B` | `#EE5A1F` | `#2E1E19` | Shard |
| 1 Soviet Lightning* | `#FFFFFF` | `#9FE8FF` | `#D41414` | `#2E1E19` | Zigzag bolt |
| 2 Allied Cryo* | `#F4FEFF` | `#A8E6FF` | `#1F6FF0` | `#14284A` | Ice crystal |
| 3 Empire Psionics, wall bounce* | `#FFF3FB` | `#F0A6E0` | `#993486` | `#2E1430` | Chevron |

Fire is Mustafa's. In the other three rows band 3 is the faction's own primary and the rest is a proposal for him to pick from by eye. The spike changes with the theme because Soviet red sits close to fire's vermilion, and colour alone would not separate them.

- Keep the palette as a small table of 4 × 4 colours read without filtering or mips. It is data, so the 2K minimum for painted textures does not apply.
- Carry the row to the material through Dynamic Material Parameters and choose the spike with the mesh renderer's mesh index.
- Tick Used with Niagara Mesh Particles on the blast material and Used with Niagara Sprites on the word material, and save both. Without them a packaged game can show the default material.
- Set all four parameters on every spawn, before activation. A pooled system may still hold the last blast's values.
- A wall bounce is the small version: star and spikes at each bounce, no scorch.

## 4. The comic post-process

Read from the shader text of `M_PP_ComicLook` on 22 December 2026, not yet tested on an effect. It runs before depth of field, so opaque and masked effects pass through it. Unlit pixels skip the cel bands and the hatching. Two things still reach them.

**Ink lines.** The edge test looks at depth and surface angle and does not ask whether a pixel is unlit.

| Custom stencil | What an effect gets |
|---|---|
| 0 or 1 | Lines wherever angle or depth jumps. Overlapping puffs can fill with ink |
| 2, units | The same with the sharper depth test. Keep it for units |
| 3, foliage | No ink on the effect, and none along its edge on whatever is behind it |
| 4, kit | An extra outer line over the drawn rim |

Use **stencil 3** with Render CustomDepth Pass on, set on the Niagara component before activation. The effect then shows only its own rim.

**Brightness.** An unlit colour is compressed before it reaches the screen: a plain `#FFD43B` arrives as about `#C1A02A`. That alone can make a bright effect look dirty. Undo it in one material function (`MF_ScreenColour`) that every effect uses:

~~~text
y        = max(R, G, B) of the target colour, linear, at least 0.001
Emissive = target × 8 × ((y − 1) + sqrt((1 − y)² + y / 4)) / y
~~~

White and yellow come out at 4.0 times, vermilion at 3.18 and espresso at 1.03. Above 4 the strongest channel clips and every hue drifts to white. The formula assumes the exposure multiplier is 1.

### Ink and colour test

1. In Play, where the soldier can see the spot, spawn two overlapping puffs and one flat card per fire band from Niagara, with stencil 0 and again with stencil 3.
2. Read the saved PNG. Each flat card should land within 3 of 255 per channel of its hex*. If all are off by one factor, the exposure is not 1: divide by it.
3. At stencil 3 there is no line besides the drawn rim, in front of brick, ground, a soldier and foliage.
4. View Custom Stencil and confirm that the Niagara meshes write it. Forum reports from 2019 to 2023 say that they do not, and no 5.9 source we found settles it.

If Niagara does not write it, stop and show Mustafa the frames at stencil 0 beside two ways out: an instanced static mesh component for the puffs, or a post-process that skips its ink on unlit pixels. The approved post-process changes only with his yes.

## 5. Passes when

| Check | Passes when |
|---|---|
| Silhouette | In black, the star, puffs and spikes are separate shapes, and no two blasts in a row match |
| Edges | At 100% every edge is hard in every frame. Only the scorch on the ground may fade |
| Colour | The four bands match their hexes. No neutral grey appears |
| Ink | Every puff has one rim of 2–4 px, and no cluster turns into a solid dark shape |
| Units | A soldier beside the blast stays readable throughout, and one inside it by 0.55 s |
| Themes | All four are told apart in greyscale, by their spikes |
