# Open tasks

Last updated: 2026-12-21 16:47 (Amsterdam)

Cap: 800 words. Unfinished tasks only, in Mustafa's order; delete a task when it is done. "Claude" is the Unreal Assistant. Questions: [`QUESTIONS.md`](QUESTIONS.md); what waits on purpose: [`PARKED.md`](PARKED.md).

**Blocking first: Mustafa's Lore check-in.** The last one with a message is from 19 December, 21:47, and the shots prompt stops without one. Then the 14 December folder-move backup can go.

## Claude, in the order of 21 December

One prompt at a time, each written on the last one's report.

1. **Double-barrel stand-in.** Prompt written (in the advisor thread's files): a `DoubleBarrel` row in `DT_Weapons` on the SP-70's model, the `SP70` row untouched. The weapon parent's other leftovers follow Mustafa's Q105 picks.
2. **Unit-swap debug menu.** Click a placed unit to take it over, or pick from a short list (soldiers, guns, vehicles). Test builds only; nothing runs while it is closed.
3. **Shots, project-wide.** Prompt written (same place). It changes `Config/DefaultEngine.ini`: check that in and give Astra's test copies the same lines. Run B's near-miss check hangs off the shot event, locally.
4. **Damage type against armour type,** with a standing soldier's hit shape: no weapon can hit him today.
5. **Crouch.** Lower the eyes and hit height; half speed waits for Mustafa's crouched walk; run B's triggers; say which weapons and soldiers crouch.
6. **Small tweaks.** The Imperial soldier to LOD1; Leaper `KnockTimeS` 2.5 to 1.5; the leap circle for the driver only (Q108); Hornet `GunDownLimitDeg` 17.5 to about 20; check the mount and the crosshair aiming down.
7. **Textures by quality setting,** with the minimum detail levels: the 2048 caps come off the Imperial soldier, the Hornet and the Peacekeeper, whose texture group (World) must not drop below 2K.
8. **Map 01's ground.** Start from Astra's nine-layer Landscape material and `Lvl_GroundEdge_Landscape`; measure its cost against the guardrail first.
9. **Tier swap in the buy terminal's price list:** Leaper Tier 2, Samovar Tier 1.

Then, in no fixed order:

- **Smooth aim height** for the soldier.
- **Leaper and Hornet pass:** re-import the Leaper with root scale 1 after a check-in; slower steps and rubble; leap icon; gunner pose Part B; exhausts about 10% lower, to check; the Hornet's camera limit; the holder interface, vehicle casts and a weapon-in-Leaper test.
- **The two gyms:** dusk lights for the Klinker district; Play and cost, unmeasured.
- **Also:** a home for the sound range (Q55); the camera's starting turn per base (Q42); teams (Q71); the buy terminal, then the silo (Q58) and the factory's place.

## Astra

- **Townhouse wall joins** (Q67), on Mustafa's own prompt; then colour per building (Q25) and the plinth (Q24), once he picks the route.
- **Double-barrel model,** with holds for the three soldiers in four stances, when Mustafa says; then Claude adds it under the weapon parent.
- **The Samovar,** after the damage table, when he says; the Babushka later.
- **A punchier leap landing,** after the re-import; needs Mustafa's Red Alert 3 clip.
- **TYPE-69 magazine fix,** then the Band of Brothers one-hand carry (Q73).
- **From her library, in order:** the five corrected corner walls; the half-timbered kit when Map 01 needs a second house type; the damage set when a map needs ruins.
- **In her rules on the PC:** one folder plan for the Environment library, who updates its overview pages, and when her chats change files mirrored here (Q66).
- **Later:** the AMK-9 shot split into dry shot and tail; the Leaper's Tier 2 look pass; more rifles.

**Waiting prompts:** the crisper soldier and rifle (needs Mustafa's two screenshots); rewording the project docs' rules.

**Later:** the rest of the browser game's loop (harvester, tech boxes, buildings with cores and repair bots, knock-out, match end); the rest of seeing inside; headshot panels; punch effects and sound words; vaulting; vehicle health.

## Mustafa's own

Picks on Q104, Q105, Q107 and Q108; the TYPE-69's feel (Q72); the crouched walk (Kimodo: retarget to `SK_Mannequin`, check its licence) and a recording for the flinch; the shotgun's sounds; the go for Astra's double barrel and Samovar; Q55 at the PC; Epic's animation set (Q106); the first gym's clean-up; a floor-class test PC; looks at the large viaduct arches and the Allies flag V01.

## Small fixes

- Older prompts that worked are not saved: the vision rule, the Hornet, the see-through fixes, the aim line.
- Map 01: a copy of `PPV_Vision` (tag `VisionShade`), a `BP_SeeThrough` once it has houses, a navigation mesh, and the centre spots retagged as open to all (`Spot_A_Third` etc., Q39).
- Remove `/Game/Shamble/Proofs/Roof`, `WBP_AmmoReadout` (when the real HUD comes), `Conscript_ColourCheck` and the test street's crate stack.
- Recheck the ground kit's colours against the plum `#993486`, not `#7B2FD6`.
- Astra's guides and the project's `HANDOFF.md` still name the deleted example levels.
