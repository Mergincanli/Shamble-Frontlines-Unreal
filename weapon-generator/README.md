# Shamble Generator

Last updated: 2026-12-31 18:45 (Amsterdam)

A weapon generator for Shamble Frontlines: guns that grow during a match the way a build grows in a roguelike. Mustafa's brief has four stages, with a stop after each, because his picks steer the next.

| Stage | What | Where it stands |
|---|---|---|
| 1 | Research database and lessons | Done. No marks saved yet |
| 2 | Upgrade system: three ways to level, the shotgun family in full, SMG and rifle in outline, 35 minutes simulated | Done, all four answers in |
| 3 | Generator page: roll, play a match, firing range from above, tree, library, self-test, export | **Round 3 done, waiting for his look.** Eight families now, with the BreakRifle and the revolver on their own and the Beretta as the plain pistol. His eleven ideas are in, next to 150 new cards and 12 dull older ones that got a trick |
| 4 | Two prompts: Unreal Assistant and Astra | On his go |

## Start here

1. [`generator.md`](generator.md): the generator of stage 3, what its self-test found and what is still a proposal. The cards of rounds 2 and 3 are in [`generator/cards.md`](generator/cards.md). [The page](https://claude.ai/artifact/XEGp6fxMmh3dGZ29niKJN8) is private to Mustafa.
2. [`levels.md`](levels.md): the upgrade system of stage 2, with his four questions. Every card is in [`levels/cards.md`](levels/cards.md), and [this page](https://claude.ai/artifact/4waEfPPiefu8jGDwyyUycz) lets him play a match (private to Mustafa).
3. [`lessons.md`](lessons.md): twelve lessons from the research, each with its evidence.
4. [The idea page](https://claude.ai/artifact/3wB6cuhRQp9i3RBFAzDRjS) (private to Mustafa): he marks every idea love, maybe or no, and can leave a note. The marks sit in the page's database, collection `marks`, one entry per idea id. None were saved up to 31 December. Read them again before Stage 4 and swap cards where he said no. Keep the ids as they are: `from` in the cards points to them.
5. `tables/`: open a table only when you need it. They are big.

## What is in the research tables

Each one is there as JSON and as CSV.

| Table | Rows | One row is |
|---|---:|---|
| `mechanisms` | 329 | an idea, with gain, price, how it looks from above, fit, and what it takes to build |
| `sightings` | 1,755 | one idea in one game, with its numbers and source |
| `guns` | 1,017 | a gun. `x_` is the ratio to that game's plain gun of the same family, `v_` to the gun it is a version of |
| `combinations` | 244 | two things that make a third |
| `pacing` | 78 | levels, choices, luck and loss in one game |
| `makers` | 85 | what a designer said about it, in our words |
| `conflicts` | 194 | a place where two sources disagree |
| `ideas_round2` | 221 | an odd gun or trick from round 2, with its source, how it would play here and how it looks from above. `wild` and `fit` go from 1 to 5 |
| `ideas_round3` | 211 | the same for round 3: 124 roguelikes, shooters, card games and real weapons, with a bonus for what makes people laugh (`read_on` is the day of reading) |
| `closing_check` | 40 | a reading done only to see if a group still gave new ideas |

An empty field means the number was not found. Of the ideas, 143 fit, 153 are a maybe and 33 don't fit. 63 of them bend one of Mustafa's rules, and `breaks` says which.

| Group | Games or series | Guns | Ideas seen |
|---|---:|---:|---:|
| Gun generators | 11 | 199 | 163 |
| Top-down and roguelike | 21 | 234 | 205 |
| Guns that level or fork | 18 | 253 | 156 |
| Player against player | 24 | 254 | 187 |
| Factions and odd guns | 3 | 41 | 52 |
| Real guns up to the mid 1980s | 1 | 36 | 28 |

Every group met his stop rule: its last three games gave no new idea. 26 more games were read only for that check.

## How sure it is

- A random 5% (149 rows) was opened again at the source: 15 wrong, 24 imprecise. All fixed.
- Then 2,345 rows got a second reading, which led to 140 corrections. A fresh random 120 rows: 8 wrong, 15 imprecise. Fixed too. So expect about 1 row in 15 to hold a mistake, and open the source before you build on one number.
- After Mustafa's first look every idea card was read against his docs and its sources: all texts rewritten, about 315 wrong or half-true lines corrected, 3 double cards merged, 50 sightings under the wrong idea moved or taken out, and 102 pictures redrawn.
- Player against player has the thinnest evidence. Several of those wikis turn scripts away, so patch notes, guides and interviews were used.
- Seven everyday ideas, such as loading shell by shell, were missed by every reader and added by hand. More of that kind may be missing.
- `ideas_round2` (92 games and real guns, read on 28 December) was read through web search and page summaries. Of the ideas behind the cards, 8 were opened again and all were right; the rest were not. 164 rows found no version, so their date is the day of reading.
- `ideas_round3` (124 games and real weapons, read on 31 December) was read the same way. 8 ideas behind the cards were opened again: 7 say what the row says, and one page came back empty. 152 rows found no version, so their date is the day of reading. Reddit turned the readers away, and the attachment effects of the newest Call of Duty and the hammers of the first Hades could not be checked.
- **One of my readers broke a rule of the brief.** At six sites it opened two pages at the same moment instead of one at a time. Nothing was blocked and no bot check was touched.
- Late pages for Cyberpunk, Tarkov, Hades, Nuclear Throne, Roboquest and Gunfire Reborn were not read again.

## What Mustafa decided

For him to read; nothing here is in [`DECISIONS.md`](../docs/DECISIONS.md) yet.

On 31 December 2026:

- **His eleven ideas go into the generator**, as he wrote them: improved active reload, Swiftfingers, Thumb first (Garand only), Heavy round, Every fifth shot is fat, the bayonet charge (AMK-9), Piercing ammo and the Ballista (both BreakRifle), Second wind, the magnet grenade, Pocketful and Russian roulette (revolver). How each one works in detail is in [`generator.md`](generator.md).
- **The game gets a normal pistol**, like a Beretta. The revolver he already has is a kind of its own next to it.
- **The older cards had too little variety.** More and better tricks, from roguelikes and from other shooters.

On 28 December 2026:

- **Semi-automatic rifles, assault rifles and pistols go into the game** and into the generator. The semi-automatic and the pistols are already in.
- **Upgrades have to be more creative:** odd tricks from roguelikes with guns, not "add spread bullets".
- **Guns level the way of the mix:** an amp at level 2, always the same three variants at level 3, an amp at level 4, a sub-variant at level 5. Luck only picks which amps you see.
- **You pack three variants before the match.** A kind of gun can have more than three, such as the nine for the shotgun. You choose three in the menu, and those three always come at level 3, so you can still plan. This settles what "the same three" means in the line above.

On 27 December 2026:

- **Levels stay with the player** after death, as in the browser game. This changes Q82 in `DECISIONS.md` (line "Weapons level up in a match") and the row "Gun levels" in `GAME_LOOP.md`.
- **Tier 1 guns get no faction ammo.** Faction effects start at Tier 2.
- **The Empire's energy is its own kind of damage**, next to the arrows that bounce. This adds to the line "Themes" in `DECISIONS.md`, and it needs a new damage type and a new row in the damage table. Which gun fires it and the numbers are proposals.
- **A variant becomes a gun of its own when it fails one of three tests:** it wins at the same distance, it keeps its hold and outline from above, and it does the same damage type. A gun of its own gets its own row and price.

In the brief, 26 December 2026:

- The project is called Shamble Generator.
- Two players who start with the same shotgun should end up with guns that play differently.
- Working words: family, base gun, amp, variant, sub-variant, ammo, faction effect, recipe.
- More barrels, and barrels that point in more than one direction, are wanted.
- Each idea is marked by what it costs to build: numbers only, new behaviour or new art.
- The generator has no AI inside: the same seed gives the same gun.
- Base numbers stay in `DT_Weapons` and parts get their own tables. A finished gun is its base row plus a short list of part numbers. Picks are applied once and nothing runs every frame.
- Names, text and pictures from other games stay out of the game. They are here only as sources.

The four questions of stage 2 are answered. [`levels.md`](levels.md) shows how each answer is worked out, and what in there is still a proposal.

## Run the idea page from this folder

`python3 scripts/make_page_data.py`, then `python3 -m http.server -d page`. Outside Claude the marks are not kept.

The source snippets behind each row stay out of this public repo. They are in the project's files on Claude, under `weapon-generator/research/rows/`.
