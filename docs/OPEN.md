# Open tasks

Last updated: 2026-12-23 01:30 (Amsterdam)

Cap: 800 words. Unfinished tasks only, in Mustafa's order. "Claude" is the Unreal Assistant. What waits on purpose: [`PARKED.md`](PARKED.md).

## Claude, in order

1. **The AMK-9's handling sound** only around a reload. Prompt written; Mustafa judges by ear.
2. **Cleanup.** Prompt written: the knock-down's thrown body, the pellet loop, three smaller spots, then a list of what else could be cleaner. Before the damage table.
3. **Shots, Part B,** on his go: an unseen enemy's shots show and sound. Run B's near-miss check hangs off the shot event, locally.
4. **Damage type against armour type,** with a standing soldier's hit shape: no weapon can hit him today.
5. **Crouch.** Lower the eyes and hit height; half speed waits for Mustafa's crouched walk; run B's triggers; one rule for who crouches: it stands in the crouch key and `DrawWeapon`.
6. **Small tweaks.** Prompt written: the Imperial soldier to LOD1; Leaper `KnockTimeS` 2.5 to 1.5; the leap circle for the driver only (Q108); the Hornet's dip to about 20°, checking mount and crosshair.
7. **Textures by quality setting,** with the minimum detail levels: the 2048 caps come off the Imperial soldier, the Hornet and the Peacekeeper, whose texture group (World) must not drop below 2K.
8. **Tier swap in the buy terminal's price list:** Leaper Tier 2, Samovar Tier 1.

In no fixed order:

- **BreakRifle leftovers:** own sounds and kick; the empty rifle after a vehicle; one hidden flag for stowed and unseen.
- **Debug unit swap** for soldiers and vehicles.
- **Smooth aim height.**
- **Leaper and Hornet pass:** re-import the Leaper with root scale 1 after a check-in; slower steps and rubble; leap icon; gunner pose Part B; exhausts about 10% lower, to check; the Hornet's camera limit; the holder interface, vehicle casts and the weapon swap in both and a seat.
- **The two gyms:** dusk lights for the Klinker district; Play and cost, unmeasured.
- **Also:** the weapon parent's leftovers, after Mustafa's Q105 picks; a home for the sound range (Q55); the camera's starting turn per base (Q42); teams (Q71); the buy terminal, then the silo (Q58) and the factory's place.

## Claude animation thread

- **The one-handed pistol hold,** on one soldier first; then the revolver's reload, crouching, two players, the cost of many.
- **Later:** a soldier's aim shown to other players; the Conscript's legs, which only run forward while he aims; the rifle walk on the Peacekeeper.

## Astra

- **Conventional Fire in the Gym:** the ink and colour test, timing, cost, Mustafa's look.
- **The see-through swap, then the run component,** in a copy; prompt written.
- **BreakRifle:** a left-hand pose on her `LeftHand_Grip`; the Imperial's wrist while it is open; an `M_AMK9` that can dissolve.
- **Townhouse wall joins** (Q67), on Mustafa's own prompt; then colour per building (Q25) and the plinth (Q24), once he picks.
- **The Samovar,** after the damage table, when he says; the Babushka later.
- **A punchier leap landing,** after the re-import; needs Mustafa's Red Alert 3 clip.
- **TYPE-69 magazine fix,** then the Band of Brothers one-hand carry (Q73).
- **From her library, in order:** the five corrected corner walls; the half-timbered kit when Map 01 needs a second house type; the damage set when a map needs ruins.
- **In her rules on the PC:** one folder plan for the Environment library, who updates its overview pages, and when her chats change files mirrored here (Q66).
- **Later:** the AMK-9 shot split into dry shot and tail; the Leaper's Tier 2 look pass; more rifles.

**Waiting prompts:** the crisper soldier and rifle (needs Mustafa's two screenshots); rewording the project docs' rules.

**Later:** the rest of the browser game's loop (harvester, tech boxes, buildings with cores and repair bots, knock-out, match end); the rest of seeing inside; headshot panels; punch effects and sound words; vaulting; vehicle health.

## Mustafa's own

Picks in [`QUESTIONS.md`](QUESTIONS.md); the TYPE-69's feel (Q72); the crouched walk (Kimodo: [recipe](../.agents/skills/unreal-animator/references/make-clips.md)) and a recording for the flinch; the shotgun's sounds; the pistols' sounds, damage and owners; Q55 at the PC; Epic's animation set (Q106); the first gym's clean-up; a floor-class test PC; deleting the 14 December folder-move backup; looks at the Soviet HQ, the large viaduct arches and the Allies flag V01.

## Small fixes

- Map 01: a copy of `PPV_Vision` (tag `VisionShade`), a `BP_SeeThrough` once it has houses, a navigation mesh, and the centre spots retagged as open to all (`Spot_A_Third` etc., Q39).
- Remove `/Game/Shamble/Proofs/Roof`, `WBP_AmmoReadout` (HUD), `Conscript_ColourCheck` and the test street's crate stack.
- Recheck the ground kit's colours against the plum `#993486`, not `#7B2FD6`.
- Astra's guides and the project's `HANDOFF.md` still name the deleted example levels.
- Test loadout: `bTestLoadout` off before a release; untried by Map 01's sound range.
