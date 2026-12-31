# How a gun levels

Last updated: 2026-12-28 01:30 (Amsterdam)

Stage 2 of the Shamble Generator. Mustafa answered the four questions at the end and chose the mix. Everything else here is a proposal. The page to play with is [here](https://claude.ai/artifact/4waEfPPiefu8jGDwyyUycz) (private to him). Every card is in [`levels/cards.md`](levels/cards.md).

## The proposal in short

| Level | What you get | Who chooses the cards |
|---|---|---|
| 1 | The plain gun | The same for everybody |
| 2 | An amp, a small step | Luck shows three, you pick one |
| 3 | A variant, the big split | Always the same three: the ones you packed before the match |
| 4 | A second amp | Luck shows three, you pick one |
| 5 | A sub-variant, a twist inside your variant | Always the three of your variant |

A recipe comes on top: two picks that fit together unlock a hidden third, at most one for each gun. What you picked for a kind of gun stays with you until the match ends.

## Three ways to level

Counted over 20,000 finished shotguns for each way, for a player who wants one certain variant and one certain sub-variant.

| | Fixed tree | Pure draft | The mix |
|---|---:|---:|---:|
| You get your variant at level 3 | 100% | 33% | 100% |
| You also get its sub-variant | 100% | 17% | 100% |
| Finished guns that can happen | 81 | over 4,000 | 1,329 |

**Mustafa chose the mix** on 28 December 2026. You can plan the big choices and still get surprised by the small ones.

## What changed in the words, and why

- **Every card has a place** on the gun: barrel, magazine, reload, trigger, load, stock. One card per place, so two cards never fight over the same spot. The rifle has one round, so its magazine becomes a sight.
- **Ammo is no layer of its own**, it is the load place. Slug is the exception: it changes the whole gun, so it is a variant.
- **Sawed-off is an amp.** It is a small, quick change that works with all three variants.
- **Barrels on several sides are sub-variants** of the four-barrel, because they only make sense on a gun that already has four.
- **A card reads a little different on each variant**, so an amp from level 2 is never lost at level 3.
- **"Amps" stays a good name.** In ARC Raiders "Amplification" is the last step of 15 guns, after level IV ([wiki](https://arcraiders.wiki/wiki/Amplification)). Ours is the smallest step. Never write "Amplification" in the game. "Amp" also sounds like electricity, which is the Soviets' theme.

## Does it hold?

Strength is a mix of six kinds of fights (room, doorway, street, group, a long row, surrounded), next to the plain SP-70.

- An amp alone is worth about 6%. A variant is worth about nothing: it changes where you win, not how strong you are.
- Of 1,329 finished Tier 1 shotguns the middle one is 18% stronger than the plain gun, and eight in ten lie between 8% and 28%.
- A fresh Tier 2 shotgun with its faction effect starts at 30%. About 8 in 100 finished Tier 1 guns get past that.
- No gun with a variant kills a healthy soldier with one pull. From 18 m on the plain AMK-9 beats every finished shotgun, except six slug guns with a heavy load that you brace or hold steady (found by the self-test of stage 3, not tuned yet). A pull never draws more than 20 lines.
- Damage stays `Bullet`, so no card hurts a Tier 2 vehicle. No card freezes or stuns.

Worth knowing about today's numbers: against an enemy who stands still, the TYPE-69 is the fastest of the three plain guns only at 6 and 7 m. When half of the enemies are already hurt, it is only at 12 m. Hitting while both run is not in that count.

## How luck stays fair

Luck decides which cards you see, never how strong they are. Two equally good players duel 100 times; one had better cards than 95 in 100 players, the other worse than 95 in 100:

| | The lucky one wins |
|---|---:|
| The mix, one free redraw for each kind of gun | 58 |
| The mix | 59 |
| Rare cards 2 or 4 times as strong | 65 |
| The same, but no choice | 68 |

The games between people went the same way. Skillshot City took rare cards worth up to four levels out ([patch notes](https://steamdb.info/patchnotes/18883135)), Overwatch 2 shows everybody the same two cards ([patch notes](https://overwatch.blizzard.com/en-us/news/patch-notes/live/2025/2)), and Omega Strikers lays eight open cards on one table ([guide](https://www.highgroundgaming.com/omega-strikers-best-awakenings/)).

Rules that follow: no rare cards; three cards from three different places; a full place is never offered again; the missing half of a recipe comes three times as often (85 in 100 who go for a recipe get one, 67 without that help); one free redraw for each kind of gun; a recipe is a trick and hardly any stronger.

## 35 minutes, 48 players

With Mustafa's choice: the level stays with the player. 300 matches. Weak is one of the five weakest of 48, strong one of the five strongest.

| Main gun | Weak | Average | Strong |
|---|---:|---:|---:|
| First amp | minute 2 | minute 1 | minute 1 |
| Variant | minute 5 | minute 4 | minute 3 |
| Second amp | minute 16 | minute 11 | minute 8 |
| Sub-variant | minute 31 | minute 21 | minute 15 |
| Cards picked in a match, all guns | 8 | 9 | 9 |
| Time with a variant in hand | 76% | 84% | 89% |

- **Points:** 1 for each damage, 50 for the last hit, 25 for each level the enemy's gun was higher, about 45 a minute for work on an objective. They go to the kind of gun you hold. A kind that is behind your best one earns double.
- **Levels 2 to 5** come at 150, 450, 1,200 and 2,200 points.
- **Speed is the dial.** Levels that cost 40% less finish the main gun around minute 12, levels that cost 60% more around minute 35.
- **Guesses:** nine were changed one by one. The average variant stayed between minute 3 and 5, the finished gun between minute 16 and 27.
- **Who wins** hardly changes. The strong player stands at 32–12 with levels and at 32–13 without.

The two other ways are still in `levels/scripts/match_runs.js` and on the page, next to this one.

## The four questions

1. **Where does a level live? In the player** (Mustafa, 27 December 2026). Worked out with the rule of his browser game ([`LOOP_V2.md`](https://github.com/Mergincanli/Shamble-Frontlines/blob/main/docs/LOOP_V2.md) §13): every kind of gun has its own track, it survives death and switching, and it starts again with the next match.
   - This changes Q82 in [`DECISIONS.md`](../docs/DECISIONS.md), where the level stays on the dropped gun. Proposal: keep that part too. Whoever takes your gun gets it with your level and cards, until they fall. It keeps the bounty and the comeback he wanted, and in the simulation it doesn't change who wins.
   - A Tier 2 shotgun goes on with the track of the Tier 1 shotgun. That is a reading of "progress belongs to the weapon type", not his word.
2. **Do Tier 1 guns get faction ammo? No, only from Tier 2** (Mustafa, 27 December 2026).
3. **What is the Empire's "energy"? Its own kind of damage** (Mustafa, 27 December 2026). It comes next to the arrows that bounce, so the theme line in [`DECISIONS.md`](../docs/DECISIONS.md) ("psionics and arrows that bounce off walls") gets a third part. How it works is a proposal:
   - **Which gun:** the Empire's SMG fires energy from Tier 2 on. The shotgun and the rifle keep the arrows. An SMG that bounces would fill the street with lines, and every bounce is one more check for the server.
   - **What it does:** 90% of its damage reaches a soldier, 75% a Tier 1 vehicle and nothing a Tier 2 vehicle, so anti-tank stays a must there. Bullets do 100, 50 and 0. The cone is a fifth narrower, which makes it as strong as bullets against soldiers. Buildings have no damage numbers in the docs yet; there it would count as bullets.
   - **How you know it from above:** a thick plum beam in short pulses with rings, that stops at the first thing it hits. The Allies' prism is one straight blue line that splits in three, and the arrows are thin lines that bounce. The shape differs too, not only the colour.
   - **For Unreal:** one new name in `E_WeaponDamageType` and one new row in `DT_Damage`. The Hornet's held beam could use the same type.
4. **When is a variant really another gun? When it fails one of three tests** (Mustafa, 27 December 2026). Then it gets its own row and its own price.
   - **Distance:** it still wins where its family wins. The plain shotgun is quickest from 2 to 11 m, the SMG at 12 m and the rifle from 13 m on. A variant may take 2 m from another kind, or lose 2 m of its own. The 2 m is a proposal.
   - **Hold and outline from above:** the grip and the body of the base gun stay, and barrels, drums and muzzles may come on top. Judged by hand until the models are there.
   - **Damage type:** no card changes it.
   - **Result:** all 30 variants and sub-variants pass. The SMG's long drum and its two sub-variants failed at first, because they beat the rifle up to 17 or 19 m. The cone is now 40% wider, so they stop at 14 m. The slug gun and the four-barrel sit right at the edge: one metre more and they are guns of their own.
   - This compares plain guns with plain variants. With amps, a finished slug gun can beat a plain AMK-9 up to 17 m, and none does from 18 m on.

## Good ideas that break a rule

- **Both barrels at once** on the double barrel. One pull would kill healthy soldiers further away, unless both together stay under 100.
- **A shell that cracks light armour.** Tier 2 vehicles take no normal bullets. It fails the third test, so it would be a gun of its own.
- **Cold that freezes.** Whoever stands still has no fun.

## What is a guess

- The numbers of the SP-70, TYPE-69 and AMK-9 come from [`docs/STATE.md`](../docs/STATE.md). What the cards do to them is a proposal.
- How much each kind of fight counts, 0.4 s to react, 0.2 s for a quarter turn. Half the enemies are already hurt, half the fights start with a half-empty gun.
- Pushes, slowing down, bounces, piercing and damage to buildings are judged by hand (`soft` in the cards). The firing range in stage 3 has to test them.
- About 20 deaths for an average player, 14 seconds of walking after each, Tier 2 at minute 14. You buy your favourite kind of gun 7 times out of 10.
- The Tier 2 shotgun's body: 8 pellets of 14, 0.8 s, 8 shells.
- The double barrel can't have a drum, so it needs its own third variant when it comes back.
- No ideas were marked on the stage 1 page yet, so the choice of ideas is Claude's own.

## Run it again

From `levels/scripts/`, with Node and nothing else to install:

`node builds.js && node luck.js && node match_runs.js 300 && node collect.js && node export.js`

It takes about 40 seconds, and the same seed gives the same results. `tune.js`, `hard_rules.js`, `tier2.js` and `three_tests.js` print the checks. The page runs from `levels/page/` with `python3 -m http.server -d levels/page`.
