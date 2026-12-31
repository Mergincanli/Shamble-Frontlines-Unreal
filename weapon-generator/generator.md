# The generator

Last updated: 2026-12-31 18:45 (Amsterdam)

Stage 3 of the Shamble Generator. The page is [here](https://claude.ai/artifact/XEGp6fxMmh3dGZ29niKJN8) (private to Mustafa). It works from rules, data and a seed, with no AI inside: the same seed always gives the same gun. It is built on the mix, which he confirmed on 28 December.

## Round 3: his twelve ideas, a normal pistol, 150 new cards

On 31 December Mustafa brought twelve ideas from his own run, asked for a normal pistol "like beretta", and called the variety "pretty meh". So 124 more roguelikes, shooters, card games and real weapons were read (`tables/ideas_round3`, 211 rows). Every card in words: [`generator/cards.md`](generator/cards.md).

| Family | Plain gun | Variants (new ones in bold) |
|---|---|---|
| Shotgun | SP-70 | Slug gun, Four-barrel, Drum automatic, Homecoming, Firecracker, Hang fire, Planted barrel, Kicker, Grapnel, **Swallow** |
| SMG | TYPE-69 | Long drum, Burst SMG, Twin barrels, **Balloon, Pickpocket, Cardboard double, Whip** |
| Bolt rifle | AMK-9 | Piercing rifle, Two-round rifle, Charged rifle, **Bayonet charge, Ink hole, Parked rounds, Red footsteps** |
| BreakRifle | BreakRifle, a family of its own now | **Ballista, Rigged, Wall cough, Man in the barrel** |
| Semi-automatic | M1 Garand | Loud ping, Mole, Spider wire, Long fuse, **Clay pigeon** |
| Assault rifle | VAR-72 | Snake, **Magnet grenade**, Leftovers, Ink shadow, **Disco ball** |
| Pistol | Beretta 92F, and the pistol of your side from Tier 2 | **Pocketful, Copycat, Keep it rolling, Boxing glove** |
| Revolver | SW M29, a family of its own now | Coin toss, Roll call, **Russian roulette, After you** |

**His ideas, and what I filled in.** The rule is his, the numbers in the second column are mine unless he gave them.

| His idea | How it works in the generator |
|---|---|
| Improved active reload | R while the bar runs. The sweet spot is a bit more than twice as wide, on every gun. A miss costs a second |
| Swiftfingers | A reload takes 25% less time, on a bolt rifle or BreakRifle the next round comes 10% sooner |
| Thumb first (Garand) | A clip takes 30% less time. Miss the sweet spot and it costs his 2 seconds more |
| Heavy round | A sixth more damage and a 25% longer reload (40% on the M1 Garand and the revolver). On the bolt rifle and the BreakRifle just enough for two hits instead of three, and the next round takes 20% longer |
| Every fifth shot is fat | Thicker, his 10 extra damage, his 20% slower reload. On the SMG, semi-automatic, assault rifle, pistol and revolver |
| Bayonet charge (AMK-9) | R with a round in the gun: 7 m forward, and whoever the blade touches dies. Hit nobody and you stumble for 0.8 seconds. Once in five seconds |
| Piercing ammo (BreakRifle) | Goes through a riot shield and the man behind it, for 10% less damage, and a shield takes another quarter |
| Ballista (BreakRifle) | The bolt ties a vehicle or a man to an anchor in the street, 2.5 m of rope for six seconds. Two enemies tied together is one of its sub-variants |
| Second wind | A kill gives his 30% more speed for his 3 seconds |
| Magnet grenade (assault rifle) | The first round of a magazine is the grenade. It catches every bullet within 2.8 m, from both sides, for his 4 seconds, then goes off and throws them all out |
| Pocketful (pistol) | Empty: you throw it. A hit gives you a full one at once, a miss an empty one |
| Russian roulette (revolver) | Six out of twelve at every reload: a blast, a boxing glove, a little flag, swapping places, a balloon, a fan of eight, a dance, a boomerang, a golden round, a rubber ball, a big kick and glue |

- **Twelve dull older cards became a trick** with the same strength: Popcorn, Overstuffed, Liar's nose, Elbow room, Sewing machine, Too much coffee, Bumper cars, Hold your breath, Crybaby, Tent peg, Accordion and Party blower. Ten plain number cards went to the bench: old codes still work, but luck never offers them.
- **17 amps exist on more than one kind of gun**, so the good ones are not locked to one family.
- **The range can fight back now**: enemies that shoot, riot shields, a car, and a reload bar you can press.
- **You pack three before the match for every family**, because each now has at least four variants.

**Ideas I left out, because they break a rule:**

| Idea | The rule it breaks |
|---|---|
| A round that nails a hole in a wall, a charge that breaks through walls | No bricks out of walls, no holes in the map |
| Stilts that let you look over a roof, marks that show men behind a wall | You see only what real eyes would see |
| A barrel so hot that it sets the floor on fire | Fire is nobody's theme |
| A stink cloud | Poison is nobody's theme |
| Snowman, a gun that freezes when you wait | Cold belongs to the Allies |
| Ping-pong bullets | Bouncing belongs to the Empire |
| A belly that heals you with every hit | No rule, but nothing in the docs heals yet, so that is his call |

**His bayonet charge goes against two earlier lines**, and it is in because he asked for it. In the brief no variant kills a healthy soldier with one pull; the bayonet does kill, but it is no pull of the trigger. And `DECISIONS.md` says R does nothing on the AMK-9 with a round in, while the charge sits exactly there. Two of my sub-variants, Pocket hole and Red light, green light, use R the same way.

- **No new keys.** A trick hangs on something you already do: pull, let go, reload, run or stand still. The pointer is a spot on the street.
- **A trick is a thing in the street**, drawn in one yellow or black shape: a snake, a magnet, a wire, a coin. Whoever is hit can see it coming.

## What is on the page

| Screen | What you do there |
|---|---|
| Roll | Pick family, faction and level, roll, lock what you like, reroll the rest. Tap another card to take it instead |
| Play a match | Pack three variants, fire, level up, pick your cards, unlock a recipe. A new pack starts the match over |
| Firing range | The gun at your game camera's scale, in a street, a doorway and an alley, next to the same gun at level 1. The enemies stand, run, come at you, shoot back, carry shields or drive a car. Damage and time to kill by distance |
| Tree | A whole family on one screen |
| Library | Approve, reject or favourite with a note. Export and import as a file |
| Self-test | Everything measured below, for each family and faction. Every gun is a dot; tap one to see it fire |
| Unreal | The tables, and how to build a gun from them |

His choices sit in the page's database, collection `guns`, one entry per gun code (`code`, `status`, `note`, `at`). Read them before you change a card, and never renumber a part: the codes point to the numbers.

## How it looks, and why

On 28 December Mustafa said "there is too much text and its hard to read". The old page had 2,850 words on its seven screens and no picture of a gun. Now it has about 1,260, with eight families instead of three.

The other tools were read about, not opened: this session cannot reach most of them. The rules the page follows:

1. **The gun is the biggest thing on the screen, and every part on it shows.** One large picture with few choices around it reads faster than an even grid ([indieklem](https://indieklem.substack.com/p/make-your-games-interface-clearer)).
2. **A picture on every card.** Players recognise a card by its picture long before its text. The same few signs come back everywhere: green ring is you, blue ring is an enemy, yellow is what the part adds.
3. **Numbers, not sentences.** A card shows its name, at most one short rule, and two or three changes. The full gain and price come up when you point at it. Players of a big shooter [asked for exact numbers](https://techplugged.com/?p=10033576) when its weapon screen only showed vague pluses and minuses. In a [Nielsen Norman test](https://www.nngroup.com/articles/how-users-read-on-the-web/) short, scannable and neutral text together scored 124% better.
4. **One meaning for each colour.** Yellow is chosen, green is better, red is worse, and red, blue and purple fields belong to the factions. The page's own bar is ink, because a red bar looked Soviet. A worse number also has a dashed edge, for whoever can't tell red from green. The makers of Hunt also [cut colours and double screens](https://huntshowdown.com/news/developer-insight-upcoming-ui-improvements) when they cleaned up theirs.
5. **An icon always has its word next to it**, because [few icons are understood on their own](https://www.nngroup.com/articles/icon-usability/).
6. **Every gun as a dot** instead of long tables in the self-test. You see at a glance which guns fall outside the fair zone.

The drawings follow `docs/ART_DIRECTION.md`: warm ink instead of black, one thick outline with thin inner lines, two or three flat bands of colour. They are made by code (the `art*.js` files in `generator/page/`), so a new part needs a few lines there and no picture file. The muzzle points left, because the magazine of the TYPE-69 and the shells of the SP-70 sit on that side of the real models. The drawings are sketches for this page, not models for the game. Astra's parts in stage 4 can start from them.

`generator/page/short.js` reads the short numbers from the gun before and after the card, so they are right on every variant. Damage there means one pull on the enemy right in front of you: the outer lines of an open fan do not count.

## What the self-test found

All 150,272 legal guns were counted, and 2,236 of them also fired on the range as a second opinion. Strength 1.00 is the plain gun of the same tier.

Counting can't see a trick such as a snake or a planted barrel. So the range played seven kinds of fights with each new card and without it, one of them a street where they shoot back, and that difference is its strength (`generator/page/soft.js`, made by `scripts/tune.js`). A fair variant is about 1.1 to 1.2 times the plain gun, a fair level 5 gun 1.20 to 1.37.

**These rules hold for every gun:** its parts fit together and its code leads back to the same gun; no variant kills a healthy soldier with one pull; no SMG gets more range; no part changes the damage type.

**These don't:**

| What | How many | Where |
|---|---:|---|
| Breaks at least one rule about distance or lines | 35,964 | 20,517 give up more than 2 m of their own best distance, mostly Tier 2 shotguns. 17,197 take more than 2 m from another kind of gun: 93% of the Snakes, 92% of the Firecrackers, 79% of the Slug guns |
| A short gun beats the bolt rifle of its level from 18 m on | 3,477 | On Tier 1: 1,681 assault rifles, 218 revolvers, 193 shotguns, 14 pistols, no SMG |
| Draws more than 20 lines in one pull | 648 | Four-barrel with Popcorn and wide barrels |
| More than 15% above the middle gun of its level | 18,000 | The furthest: Bank job with Heavy round and The last word (2.15), Cannonball! with Heavy round (2.13), Revolving door with Hold your breath (1.99) |
| More than 15% below it | 11,040 | Mostly guns that live from a trick the count can't see: Piercing rifle, Ballista, the subs of the Snake and the Magnet grenade |
| A pair that is too strong together | 387 | Pickpocket with Two magazines, one roll of tape (18%), Four and a pause with Hit and run (16%), Growing fan with Three balls (16%) |
| A card almost nobody takes, out of three | 251 cases | Among the variants of Tier 1: Pickpocket, Piercing rifle, Red footsteps, Rigged, Spider wire, Ink shadow and Coin toss |

**What to look at first:**

1. **The AMK-9 is slow.** At 45 damage it needs three hits, about 4 seconds on average. At 50 it would need two, and that is most of why the Tier 2 rifle (50, my proposal) counts as 1.7 times the AMK-9. The page doesn't count headshots, and in the game one of those also makes it two.
2. **The M1 Garand beats everything from 10 m on**: 1.1 seconds for a kill at any distance. It has no spread in the notes, so the page gives it none.
3. **The TYPE-69 leads from 12 to 19 m**, but with a small margin. That is why so many shotguns count as taking its ground.
4. **A few builds run away**, up to 2.15 times the plain gun. In four of the eight families Heavy round is in the strongest one.
5. **Seven variants lose on strength alone.** They live from their trick, and only playing shows if that is enough.
6. **A shotgun variant can cost you the close fight.** When enemies come at you, the plain SP-70 takes down 31.8 a minute, the Slug gun 15.8, the Four-barrel 21, the Kicker 23.8 and the Grapnel 24.8.
7. **12 of the 50 recipes add less than 5%.**

**A rule I changed.** The test used to say that no short gun may beat the plain bolt rifle from 18 m on. The AMK-9 now does 45 damage in `docs/STATE.md`, so it needs three hits, and at 18 m the plain TYPE-69 already kills a little faster. The rule now compares guns of the same level, and only where the plain gun of that kind loses too. The BreakRifle and the semi-automatic are made for the long duel, so it doesn't count them.

## What it would cost

Estimated from his two measurements (0.060 ms for a shot with one pellet, 0.176 to 0.240 ms with eight), with all 48 players firing at once.

| | Milliseconds a frame |
|---|---:|
| Plain guns | 0.02 to 0.48 |
| Dearest finished Tier 1 gun, a shotgun | 1.91 |
| Dearest of all: the Empire's drum automatic with bouncing arrows and Popcorn | 2.42 |
| Proposed limit for all combat, effects and vehicles together | 2.00 |

On their own 114 guns go over the limit, all of them Tier 2 shotguns, and 112 of those belong to the Empire.

**The tricks were never measured.** The estimate counts the lines they add, not the things they leave behind: with Homecoming and Hot shells one player can have 80 pellets and shells in the street, an Ink shadow 61 rounds waiting. Measure one of those in the editor before any of them goes into the game.

## The export

`generator/tables/` holds everything as JSON, and as CSV where Unreal imports it. `DT_Weapons` stays as it is.

| Table | Rows | One row is |
|---|---:|---|
| `DT_WeaponParts` | 426 | a part, with tags, what it needs and forbids, how often it appears and what it is worth |
| `DT_WeaponPartChanges` | 1,450 | one number a part changes. `OnVariantNumber` says on which variant or sub-variant, `ChamberIndex` for which surprise of the roulette |
| `DT_WeaponPartBarrels` | 30 | one barrel, with its direction |
| `DT_WeaponLevels` | 4 | a level, with its experience, its kind of pick and where the cards come from: luck, the pack or your variant |
| `WeaponTier1Rows` | 1 | a plain gun that is not in `DT_Weapons` yet (proposal, see below) |
| `WeaponTier2Rows` | 10 | a base row for Tier 2 (proposal, see below), and the three side pistols |
| `WeaponBuildChecks` | 160 | a finished gun with the numbers it must come out with. A number that is not listed is 0 |
| `WeaponStreamChecks` | 5 | seeds with the numbers Unreal's random stream should give |

A finished gun is its base row plus at most six part numbers: 13 bytes in all, one for the row and two for each part. There are more than 255 parts now, so a part number no longer fits in one byte. A pack is three part numbers for each kind of gun, sent once before the match. All 150,272 guns, with every hold, stand and roulette form, were built again from the tables alone, and none came out different. A part with `StandsInForAmp` (the Joker) also brings the amp its recipe misses. **Not tried in Unreal yet.** The random stream follows Unreal's `FRandomStream` from memory, so compare `WeaponStreamChecks` in the editor before anything else.

## What is mine, not his

- Every name and number of the new cards, except the ones he gave in his twelve ideas.
- The Beretta as the plain pistol for everybody. In the game it is the Allied one, so from Tier 2 each side has its own.
- The base numbers of the VAR-72, and of the Tier 2 SMG, rifle, BreakRifle, semi-automatic and assault rifle, with the display names of all Tier 2 guns.
- The BreakRifle does 40 to a soldier here: his 80, halved by today's table for anti-tank rounds.
- For the pistols, the revolver and the BreakRifle: the numbers `docs/STATE.md` doesn't give, such as spread and falloff.
- On the range: how the soldiers move and shoot, and how often a soldier without a player hits the sweet spot. Its numbers differ by about 5% from seed to seed.
- The Roll screen still draws from all variants, because it is there to explore. Only a match uses your pack.
- The gun names the page makes (such as SP-76 SwellDrum) and the comic words on the range.
- The limits: 15% from the middle of a level, 2 m of distance, 5% for a recipe.

## Run it again

From this folder, with Node only:

```
node generator/scripts/check.js /tmp/rows                      # counts every gun, about ten minutes (add family names to split it up)
node generator/scripts/play.js /tmp/play.json 2 /tmp/rows      # fires on the range, about ten minutes
node generator/scripts/collect.js /tmp/rows /tmp/play.json     # writes generator/page/results.js
node generator/scripts/export.js                               # writes and checks the tables
node generator/scripts/cards.js                                # writes cards.md
node generator/scripts/pack.js /tmp/page                       # one flat folder, ready to put online
```

To see the page, run `python3 -m http.server` in this folder and open `/generator/page/`. Outside Claude the library lasts only as long as the visit; export it to keep it. The cards of stage 2 live in `levels/page/cards.js`, those of round 2 in `generator/page/more-cards.js`, and those of round 3 in `round3.js` and the `set-*.js` files next to it. After a change to a card with a trick, run `node generator/scripts/tune.js 6` first: it measures again what the trick is worth.
