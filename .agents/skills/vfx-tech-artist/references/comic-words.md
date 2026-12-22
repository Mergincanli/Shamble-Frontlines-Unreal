# Comic sound words in the world

Use this for every sound word in the world: BOOM, KRAK, ZAP. The headshot replay panels are a separate feature. Numbers marked * are estimates to replace with measurements. The project `AGENTS.md` and the latest brief win.

A word is the punchline of a hit. It belongs to a spot in the street, the blast bursts in front of it, and it is gone before the next one matters.

## 1. The atlas

- **One hand-lettered 2048 × 2048 atlas** (`T_ComicWords_Mask`), drawn once and cut cleanly. Nothing is rendered from a font or generated while the game runs, because that costs a hitch on the frame that should hit hardest.
- **Grid.** 4 columns by 8 rows, 32 cells of 512 × 256. `WordIndex` counts from 0 at the top left, row by row, and −1 means no word.
- **Rows by theme.** Two rows each, so `WordIndex = ColorTheme × 8 + 0…7`. The first four cells are the big Tier 1 words, the last four the smaller ones.
- **Lettering.** Three to six letters, heavy and uneven, drawn on a slant or an arc. A glance is all it gets. Keep 16 px of clear space to every cell edge, or the small mips bleed into the neighbour.
- **Channels.** Red is the whole silhouette including the ink border and becomes the Opacity Mask. Green is the letter fill. Blue is the highlight. Import it linear, as masks, with mips. The colours come from the theme's palette row and the ink `#2C1E16`, through the same `MF_ScreenColour` as the blast.
- **Ink border.** At least 4 px at the game camera*, so the word holds on cream plaster, brick and foliage alike.

The word list is Mustafa's to pick. Show him the full sheet at game size before any cell is final.

## 2. Place it in the world

The word is a masked sprite in the blast's own Niagara system, facing the camera plane, with SubUV blending off. Being masked, it sorts by depth, so puffs and spikes nearer the camera cut across the letters. That overlap is what makes it look printed into the scene. A flat HUD text cannot do it.

`WordOffset` is worked out from the local camera when the blast spawns, in three tunable numbers: right, up and away.

- **Away** has to be larger than the blast's radius, or the word sits inside the puffs.
- Moving away also moves the word down, because the camera looks down at 30.73°. Keep `blast height + 0.86 × up − 0.51 × away` at or above `0.43 × word height`, or the ground cuts the letters.
- **Starting point*** for a blast of 150 cm radius centred 60 cm up: right 0, up 150, away 170. The centre of the word then sits 102 cm above the ground, where 52 is enough for a word 120 cm tall.
- **On a wall** set away to 0 and move the word up or sideways along the face. Behind the wall it would be hidden.
- Cover at most a third of the letters*. The word never covers the local soldier, the cursor or an enemy in view.

| Tier | Word size* | At the game camera |
|---|---|---|
| 1 | 240 × 120 cm | About 268 × 134 px |
| 2 | 180 × 90 cm | About 200 × 100 px |
| 3 | 110 × 55 cm | About 123 × 61 px |

## 3. The pop

| Time | Scale |
|---|---|
| 0.00 s | 0% |
| 0.08 s | 130% |
| 0.14 s* | 100% |
| Hold | 100% |
| Last 0.06 s* | 100% to 0% |

The whole word lasts 0.45–0.65 s, with a random tilt within ±10°. It leaves by shrinking away. A fade would be the one soft thing on screen. Give the overshoot steep keys, since an eased curve at this speed looks like slow growth.

## 4. Anti-spam for 48 players

Forty-eight players can fire at once and the screen has room for three or four words. One component on the local player (`BPC_ComicWords`) decides. Every effect asks it for a word before it spawns and gets a `WordIndex` or −1. It works on timestamps, so it needs no Tick, and it runs only for the locally controlled player.

| Tier | Events | Shows while fewer than | Cooldown per source* |
|---|---|---:|---:|
| 1 | Big explosion, headshot, kill | 4 words are active | 0.3 s |
| 2 | Faction ability, chair smash | 3 words are active | 1.0 s |
| 3 | The local player's own gunfire | 2 words are active | 1.5 s |

- **The limits are the priority.** The last places stay free for the higher tier, so nothing has to be removed halfway through its pop. A word that is refused is dropped. A queued word would arrive after its bang.
- **Four is the ceiling** on active words, as Mustafa's starting point of 3–4. Lower it before raising it.
- **A source** is a soldier, a vehicle or an ability. A TYPE-69 fires ten times a second and gets one word per burst.
- **Other players' gunfire never asks.** Their tracers, flashes and hits already tell the story.
- **Off screen, no word.** An event outside the view uses no place.
- **A word is information.** For a hit or a kill, show it only when the local player can see that soldier. Q59 lets an unseen enemy's shots and hit marks show. A KRAK over an unseen head would tell more.
- **Looks stay local.** The word, its tilt and its cooldown are never replicated. Two players may see different words for the same blast.

Each word uses the pooled blast system, so it spawns no actor and no widget.

## 5. Passes when

| Check | Passes when |
|---|---|
| Glance | Someone who has not seen the sheet reads the word from a still at 0.28 s |
| Depth | At 0.10 s at least one puff and one spike cross the letters, and they stay readable |
| Contact | No letter is cut by the ground or a wall, on flat street, on stairs and beside a façade |
| Neighbours | No sliver of another cell shows at any mip, at 1080p and at half resolution |
| Spam | With 48 soldiers firing and five blasts at once, never more than 4 words, and Tier 1 words still appear while the lower tiers keep asking |
| Secrecy | A hit on an unseen soldier shows no word |
