# Places: maps, buildings, trees and streets

Last updated: 2026-12-29 (Amsterdam)

Cap: 1,000 words. Mustafa's rulings on the levels and what stands in them. Tags as in [`DECISIONS.md`](DECISIONS.md). Measures and installed kits: [`KIT_SPEC.md`](KIT_SPEC.md). What stands in the project: [`STATE.md`](STATE.md).

## Maps

- [Settled] **The first real level is `L_MidtownMadness`**, two teams, Allies against Soviets, after Mustafa's drawing of an island. Hills as high as the Gym's Hornet ramp (3.5 m), harvesters at the sides, tech boxes at three spots, a grand casino in the middle as "mainly like a infantry area". It "will play in Dusk or evening". Plan approved, grey version first (2026-12-27). Wider since 29 December: "I need the center point to be wider and the spawn bases to be further away", "symetrical for both sides and the middle too"; bases 190 m apart, the hill 62 m wide. Three teams stay the goal (2026-12-23).
- [Settled] **Spawns** are fixed for testing; "in the future: its always random" (2026-12-27).
- [Settled] **Map 01 keeps its scale** (about 370 m across) **and its 3.5 m centre and hills for now.** Symmetrical. A silo per base replaces the refinery; the factory's place follows the buy terminal. The camera starts facing the centre, per base. The crowd test runs here (2026-12-19, Q37, Q38, Q41, Q42, Q58).
- [Settled] **Map 01's ground uses both routes**: a Landscape painted with Astra's textures, and her meshes for edges a brush can't make (2026-12-20, Q80). Dress it in folders other than `Map01`, which a rebuild deletes (2026-12-19, Q76).
- [Settled] **Two showcase gyms**, identical but for the light: `L_Gruender_District` and `L_Gruender_District_Dusk`: no ground museum; the first gym stays until Mustafa cleans it (2026-12-21, Q97, Q80).

## Buildings

- [Settled] **The casino** is clean; the worn paint is a second variant, not the standard. Outside one tall stone pillar per place, the clock a loose piece; inside both halls, bright red and dark red (2026-12-27). Its ramps point sideways to the small rocks, mirrored, not to the water (2026-12-27). Its gold parts are neat, mirrored and not worn, in the game's own painted gold (2026-12-28, 2026-12-29, Q123).
- [Settled] **The Allied base is "Atlantic Command"** with the "Departures" inside, and it goes into the game (2026-12-27, 2026-12-28, Q124). The yellow and black edge of its ramp should run to the corner of the floor.
- [Settled] **The Headquarters' hall** is furnished like a real one, retro, with lamps as real objects. Its buy terminals are Astra's wide "Quartermaster" with a green screen: helmet, rifle, tank (2026-12-25).
- [Settled] **Three sets of town houses side by side**, made to fit one street: Astra's Quarter, Claude's grand ones, Astra's calm ones (Q129). Each has a folder of its own: `Townhouse`, `Neustadt`, `NeustadtCalm` (2026-12-28).
- [Settled] **Every house is built to be walked**: doors a soldier passes easily (140×250 cm), balcony doors too, and a way up to every floor. Three stair kinds: bare, with a carpet, with a carpet and flowers. Windows look like real ones of the time, not "madeup windows with overlapping weird proportions" (2026-12-28).
- [Settled] **The grand ones are named PoppyHouse** (cream, a dark petrol door with poppies) **and CarriageHouse** (brown). Shutters: dark chestnut `#603B29` on the cream one, pale sage `#A9B48C` on the brown one; ochre is out (2026-12-28, Q118). The same parts give any size, narrow, wide or on a corner: "looks good, tell advisor chat to implement them" (2026-12-28).
- [Settled] **No house goes in with "small misaligned parts"**: look below the door frames and along every joint first, "to avoid the issue of misaligned textures and such which we had with the quarter houses" (2026-12-28).
- [Settled] **Ruins match their building type**; a climbable break reads as a rubble slope or steps, any other break is jagged (2026-12-13, Q12, Q13).

## Trees, grass and streets

- [Settled] **It is summer**, "very lush and green" (2026-12-28).
- [Settled] **The new trees** (2026-12-28, Q121): the plane tree stays; the chestnut stays, its flowers uneven and not "spammy"; Astra's weeping willow stays ("I really love the willow's look, it fits the game a lot"); a cherry in full bloom; the new oak is "applicable in many more settings too". Out: the ginkgo, and for now the golden chain, "to flat and like weird paper". A tree has to hold from all sides.
- [Settled] **Grass grows uneven**, like some days after mowing, with daisies and weeds, a "diverse variety of patches"; Mustafa wants to paint it with a brush that mixes by itself. Roads get soft edges with fallen leaves and little sticks (2026-12-28).
- [Settled] **Street Life**, Astra's set for the streets, goes into the game in a folder of its own: rowing boats, a light blue canal with its dark brick wall and rail, café tables with cups and a menu, luggage. The station clock stands with the street lanterns. "A variety, it's good to have." (2026-12-28, 2026-12-29)
- [Starting point] **Kerb standard**: kerb top +15 cm, pavement +12 cm, so 3 cm of stone shows (2026-12-18).
