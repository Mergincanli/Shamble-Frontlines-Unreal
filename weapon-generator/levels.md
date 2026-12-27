# How a gun levels

Last updated: 2026-12-27 03:20 (Amsterdam)

Stage 2 of the Shamble Generator. Everything here is a proposal; Mustafa decides. The page to play with is [here](https://claude.ai/artifact/4waEfPPiefu8jGDwyyUycz) (private to him). Every card is in [`levels/cards.md`](levels/cards.md).

## The proposal in short

| Level | What you get | Who chooses the cards |
|---|---|---|
| 1 | The plain gun | The same for everybody |
| 2 | An amp, a small step | Luck shows three, you pick one |
| 3 | A variant, the big split | Always the same three |
| 4 | A second amp | Luck shows three, you pick one |
| 5 | A sub-variant, a twist inside your variant | Always the three of your variant |

A recipe comes on top: two picks that fit together unlock a hidden third, at most one for each gun.

## Three ways to level

Counted over 20,000 finished shotguns for each way, for a player who wants one certain variant and one certain sub-variant.

| | Fixed tree | Pure draft | The mix |
|---|---:|---:|---:|
| You get your variant at level 3 | 100% | 33% | 100% |
| You also get its sub-variant | 100% | 17% | 100% |
| Finished guns that can happen | 81 | over 4,000 | 1,329 |

**Advice: the mix.** You can plan the big choices and still get surprised by the small ones. The advisor's lean holds up.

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
- No gun with a variant kills a healthy soldier with one pull. From 18 m on the plain AMK-9 beats every finished shotgun. A pull never draws more than 20 lines.
- Damage stays `Bullet`, so no card hurts a Tier 2 vehicle. No card freezes or stuns.

Worth knowing about today's numbers: against an enemy who stands still, the TYPE-69 is the fastest of the three plain guns only at 6 and 7 m. Hitting while both run is not in that count.

## How luck stays fair

Luck decides which cards you see, never how strong they are. Two equally good players duel 100 times; one had better cards than 95 in 100 players, the other worse than 95 in 100:

| | The lucky one wins |
|---|---:|
| The mix, one free redraw for each gun | 58 |
| The mix | 59 |
| Rare cards 2 or 4 times as strong | 65 |
| The same, but no choice | 68 |

The games between people went the same way. Skillshot City took rare cards worth up to four levels out ([patch notes](https://steamdb.info/patchnotes/18883135)), Overwatch 2 shows everybody the same two cards ([patch notes](https://overwatch.blizzard.com/en-us/news/patch-notes/live/2025/2)), and Omega Strikers lays eight open cards on one table ([guide](https://www.highgroundgaming.com/omega-strikers-best-awakenings/)).

Rules that follow: no rare cards; three cards from three different places; a full place is never offered again; the missing half of a recipe comes three times as often (85 in 100 who go for a recipe get one, 67 without that help); one free redraw for each gun; a recipe is a trick and hardly any stronger.

## 35 minutes, 48 players

300 matches for each way. Weak is one of the five weakest of 48, strong one of the five strongest.

| Weak / average / strong | Level in the gun | Level in the player | In the gun, with a head start |
|---|---|---|---|
| Time with a variant | 18 / 36 / 61% | 75 / 83 / 87% | 59 / 83 / 93% |
| Time with a finished gun | 4 / 13 / 34% | 24 / 47 / 58% | 7 / 19 / 43% |
| Cards picked in a match | 17 / 24 / 25 | 5 / 5 / 4 | 10 / 14 / 15 |

Points: 1 for each damage, 50 for the last hit, 25 for each level the enemy's gun was higher, about 45 a minute for work on an objective. Levels 2 to 5 cost 100, 250, 450 and 700 points in the gun, and 350, 900, 1,700 and 2,800 in the player.

Six guesses were changed one by one (more or fewer fights, stronger guns, more skill, no looting, no objective points). Each time the plain level in the gun came out far behind the other two.

## Four questions for Mustafa, one at a time

1. **Where does a level live?** Advice: in the gun, with a head start. The gun keeps its level when it drops, as decided. Your next gun of that kind starts at level 2 once you had a variant, and at level 3 once you had a finished one.
2. **Do Tier 1 guns get faction ammo?** Advice: no. It would cost all nine sub-variants, and one side's ammo could become the best Tier 1 gun.
3. **What is the Empire's "energy"?** Advice: it is how psionic shots look. A third kind of damage would look like the Allies' prism from above.
4. **When is a variant really another gun?** Advice: three tests. Same distance, same hold and outline, same kind of damage. If one is false, it is a new gun with its own row and price.

## Good ideas that break a rule

- **Both barrels at once** on the double barrel. One pull would kill healthy soldiers further away, unless both together stay under 100.
- **A shell that cracks light armour.** Tier 2 vehicles take no normal bullets.
- **Cold that freezes.** Whoever stands still has no fun.

## What is a guess

- The numbers of the SP-70, TYPE-69 and AMK-9 come from [`docs/STATE.md`](../docs/STATE.md). What the cards do to them is a proposal.
- How much each kind of fight counts, 0.4 s to react, 0.2 s for a quarter turn. Half the enemies are already hurt, half the fights start with a half-empty gun.
- Pushes, slowing down, bounces, piercing and damage to buildings are judged by hand (`soft` in the cards). The firing range in stage 3 has to test them.
- About 20 deaths for an average player, 14 seconds of walking after each, Tier 2 at minute 14.
- The Tier 2 shotgun's body: 8 pellets of 14, 0.8 s, 8 shells.
- The double barrel can't have a drum, so it needs its own third variant when it comes back.
- No ideas were marked on the stage 1 page yet, so the choice of ideas is Claude's own.

## Run it again

From `levels/scripts/`, with Node and nothing else to install:

`node builds.js && node luck.js && node match_runs.js 300 && node collect.js && node export.js`

It takes about half a minute, and the same seed gives the same results. `tune.js`, `hard_rules.js` and `tier2.js` print the checks. The page runs from `levels/page/` with `python3 -m http.server -d levels/page`.
