# The generator

Last updated: 2026-12-28 03:45 (Amsterdam)

Stage 3 of the Shamble Generator. The page is [here](https://claude.ai/artifact/XEGp6fxMmh3dGZ29niKJN8) (private to Mustafa). It works from rules, data and a seed, with no AI inside: the same seed always gives the same gun. It is built on the mix, which he confirmed on 28 December.

## Round 2: six families, 121 new cards

On 28 December Mustafa asked for more shotgun options, for semi-autos, assault rifles and pistols, and for "MORE and better creativity, out of the box" than cards like "add spread bullets". So 92 games and real guns were read for guns that do something odd (`tables/ideas_round2`, 221 rows), and every new variant changes how you play, not how high a number is. Every card in words: [`generator/cards.md`](generator/cards.md).

| Family | Plain gun | New variants |
|---|---|---|
| Shotgun | SP-70 | Homecoming, Firecracker, Hang fire, Planted barrel, Kicker, Grapnel, next to the three older ones |
| Semi-automatic | M1 Garand | Loud ping, Mole, Spider wire, Long fuse |
| Assault rifle | VAR-72 | Snake, Swarm, Leftovers, Ink shadow |
| Pistol | SW M29, and the pistol of your side from Tier 2 | Coin toss, Pocketful, Wild wheel, Roll call |
| SMG and bolt rifle | TYPE-69, AMK-9 | Nothing new this round |

- **No new keys.** A trick hangs on something you already do: pull, let go, reload, run or stand still. The pointer is a spot on the street. The range got one extra key, R to reload.
- **A trick is a thing in the street**, drawn in one yellow or black shape: a snake, a magnet, a wire, a coin. Whoever is hit can see it coming.
- **Level 3 changed for four families.** The shotgun now has nine variants and the new families four, so he decided that you pack three before the match and only those come at level 3. The SMG and the bolt rifle have three each, so there is nothing to pack.
- **Four older cards did nothing and now work:** Loaded slug and Walking wall on an Allies gun, where the cold took their place, and Spotter glass and Let it go early, which had words but no number in the tables.

## What is on the page

| Screen | What you do there |
|---|---|
| Roll | Pick family, faction and level, roll, lock what you like, reroll the rest. Tap another card to take it instead |
| Play a match | Pack three variants, fire, level up, pick your cards, unlock a recipe. A new pack starts the match over |
| Firing range | The gun at your game camera's scale, in a street, a doorway and an alley, next to the same gun at level 1. Damage and time to kill by distance |
| Tree | A whole family on one screen |
| Library | Approve, reject or favourite with a note. Export and import as a file |
| Self-test | Everything measured below, for each family and faction. Every gun is a dot; tap one to see it fire |
| Unreal | The tables, and how to build a gun from them |

His choices sit in the page's database, collection `guns`, one entry per gun code (`code`, `status`, `note`, `at`). Read them before you change a card, and never renumber a part: the codes point to the numbers.

## How it looks, and why

On 28 December Mustafa asked for a visual and art check and a UX/UI pass: "there is too much text and its hard to read". The old page had 2,850 words on its seven screens and no picture of a gun. After that pass it had 917. With six families instead of three it has 1,124.

| Screen | Words before | Words now |
|---|---:|---:|
| Roll | 558 | 181 |
| Play a match | 216 | 92 |
| Firing range | 145 | 68 |
| Tree | 240 | 150 |
| Library | 46 | 41 |
| Self-test | 1,260 | 211 |
| Unreal | 385 | 174 |

The other tools were read about, not opened: this session cannot reach most of them. The rules the page follows:

1. **The gun is the biggest thing on the screen, and every part on it shows.** One large picture with few choices around it reads faster than an even grid ([indieklem](https://indieklem.substack.com/p/make-your-games-interface-clearer)).
2. **A picture on every card.** Players recognise a card by its picture long before its text. The same few signs come back everywhere: green ring is you, blue ring is an enemy, yellow is what the part adds.
3. **Numbers, not sentences.** A card shows its name, at most one short rule, and two or three changes. The full gain and price come up when you point at it. Players of a big shooter [asked for exact numbers](https://techplugged.com/?p=10033576) when its weapon screen only showed vague pluses and minuses. In a [Nielsen Norman test](https://www.nngroup.com/articles/how-users-read-on-the-web/) short, scannable and neutral text together scored 124% better.
4. **One meaning for each colour.** Yellow is chosen, green is better, red is worse, and red, blue and purple fields belong to the factions. The page's own bar is ink, because a red bar looked Soviet. A worse number also has a dashed edge, for whoever can't tell red from green. The makers of Hunt also [cut colours and double screens](https://huntshowdown.com/news/developer-insight-upcoming-ui-improvements) when they cleaned up theirs.
5. **An icon always has its word next to it**, because [few icons are understood on their own](https://www.nngroup.com/articles/icon-usability/).
6. **Every gun as a dot** instead of long tables in the self-test. You see at a glance which guns fall outside the fair zone.

The drawings follow `docs/ART_DIRECTION.md`: warm ink instead of black, one thick outline with thin inner lines, two or three flat bands of colour. They are made by code (`generator/page/art.js`, and `art-more-a.js` and `art-more-b.js` for round 2), so a new part needs a few lines there and no picture file. The muzzle points left, because the magazine of the TYPE-69 and the shells of the SP-70 sit on that side of the real models. The drawings are sketches for this page, not models for the game. Astra's parts in stage 4 can start from them.

`generator/page/short.js` reads the short numbers from the gun before and after the card, so they are right on every variant. Damage there means one pull on the enemy right in front of you: the outer lines of an open fan do not count.

## What the self-test found

All 41,228 legal guns were counted, and 1,058 of them also fired on the range as a second opinion. Strength 1.00 is the plain gun of the same tier.

Counting can't see a trick such as a snake or a planted barrel. So the range played six fights with each new card and six without it, and that difference is its strength (`generator/page/soft.js`, made by `scripts/tune.js`). The new cards were adjusted until a variant landed between 0.94 and 1.20 there. The older cards were left as they were.

**These rules hold for every gun:** its parts fit together and its code leads back to the same gun; no variant kills a healthy soldier with one pull; no SMG gets more range; no part changes the damage type; every card changes something.

**These don't:**

| What | How many | Where |
|---|---:|---|
| Breaks at least one rule about distance | 15,272 | 12,657 give up more than 2 m of their own best distance, mostly Tier 2 shotguns. 84% of the Firecrackers take ground from the SMG or the rifle |
| Beats the plain rifle of its tier from 18 m on | 1,253 | On Tier 1: 47% of the assault rifles and 30% of the pistols with a variant, 23 shotguns, 4 SMGs |
| Draws more than 20 lines in one pull | 48 | Kicker with a wide barrel and small shot |
| More than 15% above the middle gun of its level | 3,411 | On Tier 1 the furthest: Kicker with Loaded in the air (1.81), Loud ping with Church bell (1.80), Coin toss with Bank job (1.84) |
| More than 15% below it | 2,507 | Mostly slug guns and four-barrels |
| A pair that is too strong together | 195 | Heavy round with Three in a row on the bolt rifle (19%), Heavy load with Closing ring (16%), Growing fan with Three balls (15%) |
| A card almost nobody takes | 136 cases | Among the variants of Tier 1: Slug gun, Four-barrel, Homecoming, Hang fire, Planted barrel, Grapnel, Spider wire, Ink shadow and Coin toss |

**Six things to look at first:**

1. **The bolt rifle falls behind the semi-automatic.** With the numbers in `docs/STATE.md` the M1 Garand kills in 1.1 seconds at any distance, the AMK-9 in 2.7. From 8 m on nothing is quicker than the Garand. It has no spread in the notes, so the page gives it none.
2. **A few builds run away**, up to 1.8 times the plain gun where a fair level 5 gun is about 1.2.
3. **Nine variants lose on strength alone.** They live from their trick, and only playing shows if that is enough.
4. **A shotgun variant can cost you the close fight.** When enemies come at you, the plain SP-70 takes down 32.5 a minute, the Slug gun 16, the Four-barrel 18.8, the Kicker 23.5 and the Grapnel 25.8.
5. **The three side pistols are weaker than the revolver on paper** (0.87 to 0.90) and stronger on the range (1.50 to 1.77), because they fire four times as fast and their faction effect comes with every round.
6. **The plain TYPE-69 leads only around 12 m** with half of the enemies already hurt, and 9 of the 24 recipes add less than 5%. Both were there before.

## What it would cost

Estimated from his two measurements (0.060 ms for a shot with one pellet, 0.176 to 0.240 ms with eight), with all 48 players firing at once.

| | Milliseconds a frame |
|---|---:|
| Plain guns | 0.02 to 1.01 |
| Dearest finished Tier 1 gun | 1.71 |
| Dearest of all: the Soviet pistol that empties itself, with lightning on every round | 2.98 |
| Proposed limit for all combat, effects and vehicles together | 2.00 |

On their own 118 guns go over the limit: 28 Empire and 2 Soviet shotguns, and 88 Soviet pistols with All at once.

**The tricks of round 2 were never measured.** The estimate counts the lines they add, not the things they leave behind: with Homecoming and Hot shells one player can have 80 pellets and shells in the street, an Ink shadow 61 rounds waiting. Measure one of those in the editor before any of them goes into the game.

## The export

`generator/tables/` holds everything as JSON, and as CSV where Unreal imports it. `DT_Weapons` stays as it is.

| Table | Rows | One row is |
|---|---:|---|
| `DT_WeaponParts` | 207 | a part, with tags, what it needs and forbids, how often it appears and what it is worth |
| `DT_WeaponPartChanges` | 843 | one number a part changes. `OnVariantNumber` says on which variant or sub-variant, `ChamberIndex` for which round of the Wild wheel |
| `DT_WeaponPartBarrels` | 32 | one barrel, with its direction |
| `DT_WeaponLevels` | 4 | a level, with its experience, its kind of pick and where the cards come from: luck, the pack or your variant |
| `WeaponTier1Rows` | 1 | the plain VAR-72 (proposal, see below) |
| `WeaponTier2Rows` | 8 | a base row for Tier 2 (proposal, see below), and the three side pistols |
| `WeaponBuildChecks` | 120 | a finished gun with the numbers it must come out with. A number that is not listed is 0 |
| `WeaponStreamChecks` | 5 | seeds with the numbers Unreal's random stream should give |

A finished gun is its base row plus at most six part numbers, 7 bytes in all. A pack is three part numbers for each kind of gun, sent once before the match. All 41,228 guns, with every hold, stand and wheel form, were built again from the tables alone, and none came out different. **Not tried in Unreal yet.** The random stream follows Unreal's `FRandomStream` from memory, so compare `WeaponStreamChecks` in the editor before anything else.

## What is mine, not his

- The base numbers of the VAR-72, and of the Tier 2 SMG, rifle, semi-automatic and assault rifle, with the display names of all Tier 2 guns.
- For the pistols and the revolver: the time between shots, the spread and the falloff. Damage, rounds, reload and range come from `docs/STATE.md`.
- Every name and number of the 121 new cards.
- The Roll screen still draws from all variants, because it is there to explore. Only a match uses your pack.
- The gun names the page makes (such as SP-76 SwellDrum) and the comic words on the range.
- The limits: 15% from the middle of a level, 2 m of distance, 5% for a recipe.
- How the soldiers on the range move and shoot. Its numbers differ by about 5% from seed to seed.

## Run it again

From this folder, with Node only:

```
node generator/scripts/check.js /tmp/rows                      # counts every gun, a minute and a half
node generator/scripts/play.js /tmp/play.json 2 /tmp/rows      # fires on the range, two and a half minutes
node generator/scripts/collect.js /tmp/rows /tmp/play.json     # writes generator/page/results.js
node generator/scripts/export.js                               # writes and checks the tables
node generator/scripts/cards.js                                # writes cards.md
node generator/scripts/pack.js /tmp/page                       # one flat folder, ready to put online
```

To see the page, run `python3 -m http.server` in this folder and open `/generator/page/`. Outside Claude the library lasts only as long as the visit; export it to keep it. The older cards live in `levels/page/cards.js` and those of round 2 in `generator/page/more-cards.js`, so edit them there. After a change to a new card, run `node generator/scripts/tune.js 6` first (20 seconds): it measures again what the trick is worth.
