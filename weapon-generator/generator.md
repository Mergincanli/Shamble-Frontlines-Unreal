# The generator

Last updated: 2026-12-28 01:30 (Amsterdam)

Stage 3 of the Shamble Generator. The page is [here](https://claude.ai/artifact/XEGp6fxMmh3dGZ29niKJN8) (private to Mustafa). It works from rules, data and a seed, with no AI inside: the same seed always gives the same gun. It is built on the mix, which he confirmed on 28 December. Nothing was tuned after the measurements below, because he wants to see them first.

## What is on the page

| Screen | What you do there |
|---|---|
| Roll | Pick family, faction and level, roll, lock what you like, reroll the rest. Tap another card to take it instead |
| Play a match | Fire, level up, pick your cards, unlock a recipe |
| Firing range | The gun at your game camera's scale, in a street, a doorway and an alley, next to the same gun at level 1. Damage and time to kill by distance |
| Tree | A whole family on one screen |
| Library | Approve, reject or favourite with a note. Export and import as a file |
| Self-test | Everything measured below, for each family and faction, with a button to see the gun fire |
| Unreal | The tables, and how to build a gun from them |

His choices sit in the page's database, collection `guns`, one entry per gun code (`code`, `status`, `note`, `at`). Read them before you change a card, and never renumber a part: the codes point to the numbers.

## What the self-test found

All 9,496 legal guns were counted, and 356 of them also fired on the range as a second opinion. Strength 1.00 is the plain gun of the same tier.

**These rules hold for every gun:** its parts fit together and its code leads back to the same gun; no variant kills a healthy soldier with one pull; a pull draws at most 20 lines; no SMG gets more range; no part changes the damage type.

**These don't:**

| What | How many | Where |
|---|---:|---|
| Breaks at least one rule about distance | 3,957 | 2,914 of them only give up more than 2 m of their own best distance, mostly Tier 2 slug guns and four-barrels |
| Beats the plain rifle of its tier from 18 m on | 119 | On Tier 1 only 10: six slug guns with a heavy load, braced or held steady, and four SMGs |
| More than 15% above the middle gun of its level | 372 | Mostly drum shotguns, and every one of the 117 rifles is a two-round rifle. The strongest shotguns have Growing fan with Three balls |
| More than 15% below it | 248 | Mostly slug guns and four-barrels, often with Three balls |
| A card that is always better than another | 38 cases | In every kind of fight only twice: Keeps its charge over Let it go early, and on Tier 2 the rifle's Hit pays over Heavy round |
| A card almost nobody takes | 21 cases | Bursting slug, Breaker shells, Charged rifle and its two sub-variants |
| A pair that is too strong together | 30 | Growing fan with Three balls adds 17 to 22%, on every side |

**Four things to look at first:**

1. **A shotgun variant costs you the close fight.** When enemies come at you, the plain SP-70 takes down 32.5 a minute, the Slug gun 16 and the Four-barrel 18.8. The rule "no variant kills with one pull" does that. Only the Drum automatic keeps up, with 36.8.
2. **Lightning and prism on the Tier 2 rifle are stronger than they count.** On paper 1.26 times the AMK-9, on the range 1.79 and 1.74, because one shot hits three soldiers.
3. **Most shotgun recipes add too little.** Seven of eight add less than 5% by counting, and Pocket cannon costs 3%. The rifle's Two in one line is the opposite: 86% more on the range.
4. **The plain TYPE-69 leads only around 12 m** with half of the enemies already hurt. That comes from the numbers in `DT_Weapons`, not from the cards.

## What it would cost

Estimated from his two measurements (0.060 ms for a shot with one pellet, 0.176 to 0.240 ms with eight), with all 48 players firing at once.

| | Milliseconds a frame |
|---|---:|
| Plain guns | 0.02 to 0.48 |
| Dearest finished Tier 1 gun | 1.05 |
| Dearest of all: the Empire's drum with a wide barrel and small shot | 2.26 |
| Proposed limit for all combat, effects and vehicles together | 2.00 |

Three guns go over the limit on their own, all Empire shotguns. It is an estimate: bounces and lightning were never measured in the editor.

## The export

`generator/tables/` holds everything as JSON, and as CSV where Unreal imports it. `DT_Weapons` stays as it is.

| Table | Rows | One row is |
|---|---:|---|
| `DT_WeaponParts` | 86 | a part, with tags, what it needs and forbids, how often it appears and what it is worth |
| `DT_WeaponPartChanges` | 371 | one number a part changes |
| `DT_WeaponPartBarrels` | 28 | one barrel, with its direction |
| `DT_WeaponLevels` | 4 | a level, with its experience and kind of pick |
| `WeaponTier2Rows` | 3 | a base row for Tier 2 (proposal, see below) |
| `WeaponBuildChecks` | 60 | a finished gun with the numbers it must come out with |
| `WeaponStreamChecks` | 5 | seeds with the numbers Unreal's random stream should give |

A finished gun is its base row plus at most six part numbers, 7 bytes in all. All 60 guns were built again from the tables alone: 9,584 numbers compared, none different. **Not tried in Unreal yet.** The random stream follows Unreal's `FRandomStream` from memory, so compare `WeaponStreamChecks` in the editor before anything else.

## What is mine, not his

- The base numbers of the Tier 2 SMG and rifle, and the display names of all Tier 2 guns.
- The gun names the page makes (such as SP-76 SwellDrum) and the comic words on the range.
- The limits: 15% from the middle of a level, 2 m of distance, 5% for a recipe.
- How the soldiers on the range move and shoot. Its numbers differ by about 5% from seed to seed.

## Run it again

From this folder, with Node only:

```
node generator/scripts/check.js /tmp/rows                      # counts every gun, half a minute
node generator/scripts/play.js /tmp/play.json 2 /tmp/rows      # fires on the range, a minute
node generator/scripts/collect.js /tmp/rows /tmp/play.json     # writes generator/page/results.js
node generator/scripts/export.js                               # writes and checks the tables
node generator/scripts/pack.js /tmp/page                       # one flat folder, ready to put online
```

To see the page, run `python3 -m http.server` in this folder and open `/generator/page/`. Outside Claude the library lasts only as long as the visit; export it to keep it. The cards themselves live in `levels/page/cards.js`, so edit them there.
