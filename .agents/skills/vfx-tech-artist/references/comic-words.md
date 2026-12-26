# Comic sound words in the world

Use this for every sound word in the world: BOOM, KRAK, ZAP. The headshot replay panels are a separate feature. Numbers marked * are estimates to replace with measurements. The project `AGENTS.md` and the latest brief win.

A word is the punchline of a hit. It belongs to a spot in the street, the blast bursts in front of it, and it is gone before the next one matters.

## 1. The atlas

- **One hand-lettered 2048 × 2048 atlas**, `T_VFX_ComicWords_BC`, cut by Astra from Mustafa's lettering sheet. Nothing is rendered from a font or generated while the game runs, because that costs a hitch on the frame that should hit hardest.
- **Grid.** 4 × 4 cells of 512 × 512. `WordIndex` counts from 0 at the top left, row by row. −1 means no word, and 12–15 are empty: never pick them.
- **Painted colours.** RGB holds the finished colours and the ink border, alpha the shape. Import it as an sRGB colour texture with alpha, mips on. Use alpha at 0.5 as the Opacity Mask and send the colour through the same `MF_ScreenColour` as the blast. The word takes nothing from the theme's palette row, so choose a word that suits the theme.
- **Size.** The card is square and the word fills only part of it: card width = wanted word width × 512 / ink width. The ink widths are in `Words.md` in Astra's kit, `VFX\ComicBlast_Kit` in her library. BOOOOM at 240 cm wide is about 105 cm tall on a 275.5 cm card.
- **Clear space.** At least 32 px to every cell edge, clean down to mip 5. End the shrink before the card is under 16 px, or neighbouring words bleed in.

| Row | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 0 | 0 BOOOOM | 1 KABOOM! | 2 THOOMP! | 3 BAM! |
| 1 | 4 BLAM! | 5 POW! | 6 PING! | 7 KRAAK! |
| 2 | 8 CRACK! | 9 ZZZAP! | 10 KRSSH! | 11 THWIP! |

BOOOOM belongs to Conventional Fire. ZZZAP!, KRSSH! and THWIP! are drawn in lightning, ice and plum. Which event gets which of the others is Mustafa's to pick. A new word goes into cells 12–15, hand-lettered in the same style: three to seven letters, heavy and uneven, on a slant or an arc, with an ink border of at least 4 px at the game camera*.

## 2. Place it in the world

The word is a masked sprite in the blast's own Niagara system, facing the camera plane, with SubUV blending off. Being masked, it sorts by depth, so puffs and spikes nearer the camera cut across the letters. That overlap is what makes it look printed into the scene. A flat HUD text cannot do it.

`WordOffset` is worked out from the local camera when the blast spawns, in three tunable numbers: right, up and away.

- **Away** has to be larger than the blast's radius, or the word sits inside the puffs.
- Moving away also moves the word down, because the camera looks down at 30.73°. Keep `blast height + 0.86 × up − 0.51 × away` at or above `0.43 × word height`, or the ground cuts the letters.
- **Starting point*** for a blast of 150 cm radius centred 60 cm up: right 0, up 150, away 170. The centre of the word then sits 102 cm above the ground, where 52 is enough for a word 120 cm tall.
- **On a wall** set away to 0 and move the word up or sideways along the face. Behind the wall it would be hidden.
- Cover at most a third of the letters*. The word never covers the local soldier, the cursor or an enemy in view.

| Tier | Visible word* | At the game camera |
|---|---|---|
| 1 | 240 cm wide | About 268 px |
| 2 | 180 cm wide | About 200 px |
| 3, gunfire | Per gun: pistol 45 cm, SMG 66, shotgun 75, M1 Garand 88, AMK-9 92, BreakRifle 100 | About 50 to 112 px |

Mustafa set the gunfire sizes on 25 December 2026: pistols small, SMG bigger, rifles biggest, tanks their own scale. His words and the rest of the rules for gun words are in [`DECISIONS.md`](../../../../docs/DECISIONS.md) ("Gun words"). They run in `BP_ComicEffects`, which keeps three places, so the tier 3 row in section 4 is for other local effects.

## 3. The pop

The word starts just after the flash, 0.05 s into the blast*. At the very start or end of a blast a tiny word looks like a stray sticker.

| Time since the word starts | Scale |
|---|---|
| 0.00 s | 0% |
| 0.04 s* | 127% |
| 0.11 s* | 100% |
| Hold | 100% |
| Last 0.06 s* | 100% to 0% |

The whole word lasts about 0.47 s*, so it is gone at 0.52 s, while the smoke burns through. It gets a random tilt within ±10°. It leaves by shrinking away. A fade would be the one soft thing on screen. Give the overshoot steep keys, since an eased curve at this speed looks like slow growth.

## 4. Anti-spam for 48 players

Forty-eight players can fire at once and the screen has room for three or four words. One component on the local player (`BPC_ComicWords`) decides. Every effect asks it for a word before it spawns and gets a `WordIndex` or −1. It works on timestamps, so it needs no Tick, and it runs only for the locally controlled player.

| Tier | Events | Shows while fewer than | Cooldown per source* |
|---|---|---:|---:|
| 1 | Big explosion, headshot, kill | 4 words are active | 0.3 s |
| 2 | Faction ability, chair smash | 3 words are active | 1.0 s |
| 3 | The local player's own gunfire | 2 words are active | 1.5 s |

- **The limits are the priority.** The last places stay free for the higher tier, so nothing has to be removed halfway through its pop. A word that is refused is dropped. A queued word would arrive after its bang.
- **Four is the ceiling** on active words, as Mustafa's starting point of 3–4. Lower it before raising it.
- **A source** is a soldier, a vehicle or an ability. A gun is the exception since 25 December 2026: automatic fire stacks its words, big to small, with a TYPE-69 showing one on every second shot.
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
