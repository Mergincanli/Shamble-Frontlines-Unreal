# Vehicles

Last updated: 2026-12-28 02:15 (Amsterdam)

Cap: 1,500 words. Every rule about vehicles: roles, seats, weight, what they do to a soldier, and the roster. Tags as in [`DECISIONS.md`](DECISIONS.md). What stands in the project: [`STATE.md`](STATE.md). Open: Q114, Q117, Q119 in [`QUESTIONS.md`](QUESTIONS.md).

## Rules for all

- [Settled] **Armour tiers**: Tier 1 vehicles take normal bullets (the Hornet does); Tier 2 vehicles don't, so anti-tank is a must from Tier 2. Why: it fixes the roster gap where the three kits fight infantry while vehicles arrive with the first tech level (2026-12-20).
- [Settled] **Vehicles have roles**: anti-infantry (the Leaper), anti-tank or anti-structure. The Allies are weakest in vehicles early, scale with tech and are more versatile; their IFV adapts to the infantry inside it (2026-12-20).
- [Settled] **Leaper Tier 2, Samovar Tier 1.** Why: it gives the Soviets armour early, with its price as the downside. It was the round armoured car then; see the names under the roster (2026-12-20, Q81).
- [Settled] **One shared seat system**: `BPC_VehicleSeats` seats everybody, `BPI_Vehicle` carries the keys; the Leaper's turret is its second seat (2026-12-17, built 2026-12-27).
- [Settled] **Turret arc lines**: in a gun seat, holding right mouse shows two subtle lines for the turret's reach; a player feature, not debug (2026-12-14).
- [Settled] **A calmer ink line on every vehicle**, only around the outside, because the old one flickered while driving (2026-12-27).
- [Settled] **Health waits for a brainstorm**: it "needs to be brainstormed and experimented before we can put in proper numbers and damage values" (2026-12-27, Q114).

## What a vehicle does to a soldier

Mustafa's board and voice message, 27 December 2026: "yes means yes, they will be able to kill".

- [Settled] **Heavy and super heavy** kill whoever they drive over.
- [Settled] **Light**: under a speed line it pushes with damage, above it it kills ("above like 10" for the Buggy; Cobra and Samovar the same).
- [Settled] **Medium**: the same with a much lower line, so only rolling off just pushes.
- [Starting point] **On legs**: damage where it steps. Leaper and Ransa 35 a step.
- [Starting point] **The Hornet bumps for 25 and never kills.** The Samovar does 25 under its line. The Wasp Drone does nothing.
- [Starting point] **The Leaper's leap** does 65 to whoever it lands on, "because it's a forceful leap". This replaces "no landing damage" of 20 December.
- [Settled] **One second down, then three seconds of grace** in which no vehicle can hurt that soldier again.
- [Starting point] **The Humvee** pushes below 4 m/s, knocks down from 4, kills from 8; backwards from 2.5 and 4. The shared lines per class (10, 4 and 1 m/s) are the advisor's proposal (Q117).
- [Starting point] **Run-over comic panels** in the style of the headshot panels: approved, building on hold ([`PARKED.md`](PARKED.md)).
- [Settled] **Tyre dust goes by graphics level**: a lot on Ultra and High, normal on Medium, little or none on Low; the option sits with the vehicle settings (2026-12-26, 2026-12-27).

## Hornet (Empire, Tier 1 one-wheeler)

- [Starting point] The soldier vanishes inside, as in Renegade and Battlefield (Q04). It leans, goofy but light: a spring, not physics. The turret turns 45 to 60° each side, so it can't flee shooting backwards; tilt 40° up and about 20° down at most; ten barrels; tap for a shell, hold for a beam (2026-12-16, Q03, Q07, Q19, Q33; dip 2026-12-21, Q34).
- [Starting point] **Its driver's camera** is always limited while driving, within the gun's 120° cone, as a switch (2026-12-19, Q63).

## Leaper (Soviets, Tier 2 walker)

"Leaper", no spaces.

- [Starting point] **Size**: 6.50 m between planted feet (blades and landing reach about 7.5 m, the leap 8.25 m), medium, not to grow further; its streets about 10 m wide, narrower lanes infantry-only. Legs 46° up, 38° down, blades 10° in to 50° out. Health between Hornet and Hammer. Triangle ceilings 32,000/16,000/7,200/2,800; textures 4096 or 2048 (2026-12-16, Q26, Q27, Q45).
- [Settled] **Crew**: the gunner can be seen and shot; his shield stops frontal shots. The driver can't be hit, dies with it and has no gun. Why: no second player means no gunner, its main weakness, which makes it a team vehicle (2026-12-19, Q43, Q29).
- [Settled] **The gunner's camera** holds direction while the hull turns, with a switch. Why: he depends on his driver on purpose (2026-12-19, Q64).
- [Starting point] **Gun**: a 120° forward arc, clear of the exhausts (lowered about 10% for the look); the mount dips 45° with the game limit at 35°, to reach soldiers knocked down close in front. Only the gun tips (2026-12-19, Q65).
- [Starting point] **Leap**: a shove for everybody near, 1.5 s down ("2.5 is pretty long"), the same online. The driver alone sees a circle where he will land, while he holds Space (2026-12-23, Q108); everyone else gets no warning (2026-12-21). On landing the hull sinks and recovers in about 0.5 s, its weak spot, so the leap is a commitment. The driver is the playmaker, the gunner cashes in (2026-12-20, Q44, Q45).
- [Starting point] **Walk**: 5 m/s, hull 60 cm higher, weight 200%, legs moved by the distance walked. Keep the small settling steps after a stop: "I LOVE the new extra thing" (2026-12-25). Slower on rubble, so roads are fast and ruins slow (2026-12-19, Q46, Q48, Q49).

## Roster

From Mustafa's board, 27 December 2026. Kinds and abilities are Mustafa's; **speeds in m/s are the advisor's proposal**, except the Humvee, Hornet and Leaper, which drive that way in the game. A soldier runs 6.3.

| Faction | Vehicle | Class | Speed | What it does |
|---|---|---|---|---|
| Allies | Light Humvee (`AlliedIFV`) | light | 13 | Roof gun; driver, gunner, four more seats planned |
| | Buggy | light | 16 | No weapon |
| | Cobra II | light | 14 | 10 mm shells |
| | IFV | medium | 11 | Its weapon follows the infantry inside |
| | Justice | medium | 8 | Beam that makes a target take more damage |
| | Ghillie | medium | 8 | Invisible while it stands still |
| | Hurricane | heavy | 7 | Hovers; hypersonic wave |
| | Aegis | heavy | 5 | Orbital beam |
| | Legionaire | heavy | 5 | Minigun and cryo beam |
| Empire | Hornet | light | 12 | See above |
| | Sashimi | light | 14 | Driver and a passenger |
| | Disguise Transport | medium | 10 | Hovers; no weapon, looks like an enemy vehicle |
| | Type-02 Hayate | medium | 9 | Hovers |
| | Type-03 Pancha | heavy | 6 | A tank with two melee hands |
| | Type-01 Hayabusa | heavy | 6 | Long-range laser |
| | Saburo | super heavy | 4 | No drawing yet |
| | Type-02 Ransa | legs | 6 | |
| | Walker with two cannons | legs | 4 | No name yet (Q119) |
| Soviets | Samovar | light | 14 | Motorcycle with a sidecar gunner (Q119) |
| | Wasp Drone | light | 12 | EMP beam that stops vehicles; very squishy |
| | Babushka | medium | 11 | Round armoured car; fast, little armour (Q119) |
| | Iskra | medium | 10 | Mustafa reworks it |
| | Moglim | medium | 9 | Six players |
| | Sledgehammer | medium | 7 | Leech beam: a kill steals the weapon |
| | Dedushka | heavy | 5 | |
| | Juggernaut | super heavy | 4 | |
| | Leaper | legs | 5 | See above |
| | Blyatillery | legs | 4 | Needs a less cheesy name (Q119) |

**The names Samovar and Babushka** stand here as on that board. On 21 December (Q103) they were the other way round: the Samovar was the round armoured car on four big wheels (concept Б-74), first in line to be built, and the Babushka the motorcycle (Б-82) whose sidecar gunner fires a light machine gun. Which way it is: Q119. Rejected: "Lada 3000", a real brand.
