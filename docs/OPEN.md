# Open tasks

Last updated: 2026-12-23 13:55 (Amsterdam)

Cap: 800 words. Unfinished tasks only, in Mustafa's order. "Claude" is the Unreal Assistant. Waiting on purpose: [`PARKED.md`](PARKED.md).

**Mustafa's focus since 23 December:** the game loop ([`GAME_LOOP.md`](GAME_LOOP.md)): base, terminal, money, damage, perhaps an AI enemy. Proposed, on his go: damage (task 4), a simple AI enemy, money, terminal, grey-box barracks.

## Claude, in order

1. **The AMK-9's handling sound** only around a reload. Prompt written; Mustafa judges by ear.
2. **Cleanup.** Prompt written: the knock-down's thrown body, the pellet loop, three smaller spots, a list of more. Before the damage table.
3. **Shots, Part B,** on his go: an unseen enemy's shots show and sound. Run B's near-miss check uses that event, locally.
4. **Damage type against armour type,** with a standing soldier's hit shape: no weapon can hit him today.
5. **Crouch.** Lower the eyes and hit height; half speed waits for Mustafa's crouched walk; run B's triggers; one rule for who crouches, now in the crouch key and `DrawWeapon`.
6. **Small tweaks.** Prompt written: the Imperial soldier to LOD1; Leaper `KnockTimeS` 2.5 to 1.5; the leap circle for the driver only; the Hornet's dip to about 20°, checking mount and crosshair.
7. **Textures by quality setting,** with minimum detail levels: the 2048 caps come off the Imperial soldier, the Hornet and the Peacekeeper, whose texture group (World) must not drop below 2K.
8. **Tier swap in the price list:** Leaper Tier 2, Samovar Tier 1.

In no fixed order:

- **BreakRifle leftovers:** own sounds and kick; the empty rifle after a vehicle; one hidden flag for stowed and unseen.
- **Debug unit swap** for soldiers and vehicles.
- **Smooth aim height.**
- **Leaper and Hornet pass:** re-import the Leaper with root scale 1 after a check-in; slower steps and rubble; leap icon; gunner pose Part B; exhausts 10% lower, to check; the Hornet's camera limit; the holder interface, vehicle casts and the weapon swap in both and a seat.
- **The two gyms:** dusk lights for the Klinker district; Play and cost.
- **Weapon table leftovers** (Q88): sound posts read the row, the AMK-9 obeys `FireMode`; the old data assets go when Mustafa approves the table.
- **Also:** a home for the sound range (Q55); the camera's starting turn per base (Q42): without it one team sees 2.5 m ahead, not 20; teams (Q71); silo and factory, after the terminal.

## Claude animation thread

- **The one-handed pistol hold,** on one soldier first; then the revolver's reload, crouching, two players, the cost of many.
- **Later:** a soldier's aim shown to other players; the Conscript's legs, forward only while he aims; the Peacekeeper's rifle walk.

## Astra

- **Conventional Fire in the Gym:** the ink and colour test, timing, cost, Mustafa's look.
- **The see-through swap, then the run component,** in a copy; prompt written.
- **BreakRifle:** a left-hand pose on her `LeftHand_Grip`; the Imperial's wrist while it is open; an `M_AMK9` that can dissolve.
- **Townhouse wall joins** (Q67), on Mustafa's prompt; then colour per building (Q25) and the plinth (Q24), once he picks.
- **The Samovar,** after the damage table, when he says.
- **A punchier leap landing,** after the re-import; needs Mustafa's Red Alert 3 clip.
- **TYPE-69 magazine fix,** then the Band of Brothers one-hand carry (Q73).
- **From her library:** the five corrected corner walls.
- **In her rules on the PC:** one folder plan for the Environment library, who updates its overview, when her chats change files mirrored here (Q66).
- **Later:** the AMK-9 shot split into dry shot and tail; the Leaper's Tier 2 look pass; more rifles.

**Waiting prompts:** the crisper soldier and rifle (needs Mustafa's two screenshots); the project docs' rules, reworded.

**Later:** the rest of the loop and of seeing inside; headshot panels; punch effects and sound words; vaulting; vehicle health.

## Mustafa's own

Picks in [`QUESTIONS.md`](QUESTIONS.md); the small two-team map, perhaps after a metrics gym; the notes of his 22 December walk (Q78); the TYPE-69's feel (Q72); the crouched walk (Kimodo: [recipe](../.agents/skills/unreal-animator/references/make-clips.md)) and a recording for the flinch; the shotgun's sounds; the pistols' sounds, damage and owners; Q55 at the PC; Epic's animation set (Q106); the first gym's clean-up; a floor-class test PC; deleting the 14 December folder-move backup; looks at the Soviet HQ, large viaduct arches, Allies flag V01.

## Small fixes

- Map 01: a copy of `PPV_Vision` (tag `VisionShade`), a `BP_SeeThrough` once it has houses, a navigation mesh, the centre spots retagged as open (`Spot_A_Third` etc., Q39).
- Remove `/Game/Shamble/Proofs/Roof`, `WBP_AmmoReadout` (HUD), `Conscript_ColourCheck` and the test street's crate stack.
- Recheck the ground kit's colours against the plum `#993486`, not `#7B2FD6`.
- Astra's guides and the project's `HANDOFF.md` still name the deleted example levels.
- `bTestLoadout` off before a release; untried by Map 01's sound range.
