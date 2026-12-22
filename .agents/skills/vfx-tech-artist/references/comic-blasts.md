# Build a Living Comic blast

Use this for explosions, muzzle flashes and hits. Numbers marked * are estimates to replace with measurements. The project `AGENTS.md` and the latest brief win.

Soft smoke sprites stay out of these effects. Stacked see-through cards add up to muddy grey, hide the soldier underneath and shade the same pixel many times.

## 1. The five layers

| Layer | Shape | Life | Count per blast* |
|---|---|---|---|
| 1. Impact star | Jagged flat star, 8–12 uneven points, white core and yellow edge, facing the camera | 2–3 frames, 0.03–0.06 s | 1–2 |
| 2. Puffs | Smooth bumpy cloud meshes, 80–160 triangles, two variants | About 1.0 s for a big blast, 0.2–0.3 s* for a flash or hit | 6–9, then 4–5 small last ones |
| 3. Speed spikes | Ink and accent wedges, 4–8 triangles, stretched along their velocity | 0.10–0.20 s* | 8–12 |
| 4. Ring and scorch | Flat stepped ring on the hit surface, then a scorch decal | Ring 0.20 s*, scorch 4–6 s* | 1 + 1 |
| 5. Sound word | One card from the atlas, behind and above | From 0.05 to 0.52 s* | 0–1 |

That is about 25 particles and 1,600 triangles at the peak*. The last puffs overlap the scraps, so a second high point follows at about 0.65 s: up to 14 puffs, some 2,200 triangles*. Record both.

- **Star.** Start at 0.05 s. At 30 fps, 0.03 s is a single frame, and temporal anti-aliasing can swallow it, so check it in live Play. Turn it at random per blast so repeats look different.
- **Puffs.** Model big lobes with shared smooth normals. Import those normals and leave recompute off, or the rim breaks into facets. Vary the radius from 20 to 45 cm*, start them overlapping and push them outward with strong drag. Let them overlap: opaque puffs cut each other cleanly and every lobe keeps its own rim.
- **Spikes.** About two in three in ink and one in three in band 1 or 2 of the theme. Vary the length by at least 1:3, leave uneven gaps and send none straight at the camera. An even fan reads as a flower.
- **Ring.** It starts at the moment of impact, grows fast, then thins to nothing in two or three steps. It lies 2–3 cm above the surface.
- **Scorch.** Pick it by the ground. Grass takes GroundEdge's `MI_Decal_ScorchedTurf` at its approved 260–310 cm. On stone its yellow-green edge looks wrong, so cobbles and paving take dark espresso soot with the joints showing through: `T_Decal_ScorchedStone_BC`, asked of Astra on 22 December 2026 and not made yet. Reuse a few decal components instead of spawning `BP_Decal_ScorchedTurf` for every blast. Niagara's own decal renderer ignored Dynamic Material Parameters in reports up to 5.5, so test it before relying on it.

Point local Z of the system along the hit normal. One system then serves ground, wall and air.

### Which event gets what

| Event | Star | Puffs | Spikes | Ring, scorch | Word |
|---|---|---|---|---|---|
| Big explosion | 2 | 6–9 | 8–12 | Both | Tier 1 |
| Faction ability, chair smash | 1 | 3–5 | 6–8 | Ring | Tier 2 |
| Muzzle flash, in a cone along the barrel | 1 | 0–1 | 2–4 | None | Tier 3, own shots only |
| Hit on a wall or the ground | 1 | 1–2 | 3–5 | None | None |

Scale the counts with `BlastScale` for blasts and hits. The muzzle flash is a small sibling system built from the same emitters and material.

## 2. How a big blast ages

Mustafa approved this order on 22 December 2026, from a moving mock-up: the violent boom, thick smoke, the smoke "thinning out" with holes "like its paper burning", then scraps, then gone. The times are starting points* from that mock-up, made in Blender with Astra's meshes and mask.

| Stage | Until | What you see |
|---|---:|---|
| Boom | 0.20 s | Star, then puffs in cream, yellow and orange. The peak is at 0.10 s |
| Thick smoke | 0.36 s | Whole, closed puffs. Fire shows only on the sides that face the blast centre |
| Burns through | 0.66 s | The middle opens first, then holes with a glowing edge grow in the outer puffs |
| Scraps | 0.95 s | The holes join up, the glow dies, the pieces drift outward and up and get smaller |
| Last puffs | 1.13 s | Four or five small whole puffs rise a little and shrink to nothing. The scorch stays |

A big puff lives about 1.0 s, so its normalized age and the time in seconds are nearly the same number. Drive everything from the age, and a longer or shorter blast needs no new curves. Muzzle flashes and hits stop at the boom: at most two puffs, and no thick smoke.

| Tone | Conventional Fire |
|---|---|
| 1 | Cream-white `#FFFCE6` |
| 2 | Sun yellow `#FFD43B` |
| 3 | Vermilion orange `#EE5A1F` |
| 4 | Espresso smoke `#2E1E19` |
| Light smoke | `#66493C`*, a starting point to tune by eye in sun and in shadow |

- **Fire faces the centre.** The heat is the angle between the surface and the direction to the blast centre, plus a value that falls with age. The fire then draws back into the blast while the outside turns to smoke. Step from one tone to the next, never blend.
- **Light smoke gives volume.** Espresso and the ink are nearly the same brown, so dark puffs go flat. Put the light smoke, hard-edged, on the upper left of the dark puffs, on the same side in every blast.
- **Keep the smoke closed.** The outer puffs have no hole before 0.34 s, or the thick stage never happens and the smoke reads as scraps from the start.
- **Open the middle.** On the two or three inner puffs, cut one large opening on the side that faces the blast centre. It shows from about 0.30 s and is at full size by 0.36 s.
- **Then burn the holes.** Opacity Mask is `step(Threshold, Mask)`, on red in `T_VFX_ComicMasks_MSK`. Threshold*: 0 until 0.34 s, 0.33 at 0.47, 0.45 at 0.61, 0.60 at 0.75, 0.80 at 0.89 and 1 at 0.98. Start the puffs up to 0.09 s apart, so they do not all burn at once.
- **Give every hole a burning edge.** From the hole outward: a thin yellow line, orange, ink, then smoke. In mask values that is 0.02, 0.06 and 0.11 above Threshold. Yellow and orange shrink to nothing by 0.84 s and the ink stays. Switch the edge on together with the erosion, or cracks show on a whole puff.
- **Draw big holes.** Use 5–8 cells across a puff*, so a hole is at least 6 px at the game camera. Fine noise averages out in the small mips, and the puff then vanishes in one frame.
- **Bake the noise.** Live Voronoi nodes are expensive per pixel. The masks share one linear texture, and each particle gets its own UV offset. Mustafa asked for this one at 1024 × 1024; other textures keep the 2K minimum.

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

Fire is Mustafa's, with the light smoke `#66493C` as its fifth tone. The other themes still need one, for him to pick. In those three rows band 3 is the faction's own primary and the rest is a proposal for him to pick from by eye. The spike changes with the theme because Soviet red sits close to fire's vermilion, and colour alone would not separate them.

- Keep the palette as a small table of 5 × 4 colours read without filtering or mips. It is data, so the 2K minimum for painted textures does not apply.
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

**Brightness.** An unlit colour is compressed before it reaches the screen: a plain `#FFD43B` arrives as about `#C1A02A`. That alone can make a bright effect look dirty. Undo it in one material function (`MF_ScreenColour`) that every effect uses, the painted word texture included:

~~~text
y        = max(R, G, B) of the target colour, linear, at least 0.001
Emissive = target × 8 × ((y − 1) + sqrt((1 − y)² + y / 4)) / y
~~~

White and yellow come out at 4.0 times, vermilion at 3.18 and espresso at 1.03. Above 4 the strongest channel clips and every hue drifts to white. The formula assumes the exposure multiplier is 1.

### Ink and colour test

1. In Play, spawn two overlapping puffs and one flat card per fire tone from Niagara, with stencil 0 and again with stencil 3.
2. Read the saved PNG. Each flat card should land within 3 of 255 per channel of its hex*. If all are off by one factor, the exposure is not 1: divide by it.
3. At stencil 3 there is no line besides the drawn rim, in front of brick, ground, a soldier and foliage.
4. View Custom Stencil and confirm that the Niagara meshes write it. Forum reports from 2019 to 2023 say that they do not, and no 5.9 source we found settles it.

If Niagara does not write it, stop and show Mustafa the frames at stencil 0 beside two ways out: an instanced static mesh component for the puffs, or a post-process that skips its ink on unlit pixels. The approved post-process changes only with his yes.

## 5. Passes when

| Check | Passes when |
|---|---|
| Silhouette | In black, the star, puffs and spikes are separate shapes, and no two blasts in a row match |
| Stages | Stills at 0.10, 0.28, 0.47, 0.80 and 0.97 s each show their own stage, and the smoke at 0.28 s has no holes yet |
| Edges | At 100% every edge is hard in every frame. Only the scorch on the ground may fade |
| Colour | All five tones match their hexes. No neutral grey appears |
| Ink | Every puff has one rim of 2–4 px, and dark puffs stay apart by their light smoke side |
| Units | A soldier beside the blast stays readable throughout, and one inside it by about 0.7 s*. The thick smoke is there on purpose, so let Mustafa judge in Play whether it hides too much |
| Themes | All four are told apart in greyscale, by their spikes |
