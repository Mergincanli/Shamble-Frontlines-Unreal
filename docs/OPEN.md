# Open tasks

Last updated: 2026-12-21 16:15 (Amsterdam)

Cap: 800 words. Unfinished tasks only, in Mustafa's order; delete a task when it is done. "Claude" is the Unreal Assistant. Questions: [`QUESTIONS.md`](QUESTIONS.md).

**Blocking first: Mustafa's Lore check-in** (19 December, task 0). Nothing since 20 December, 19:26 has a named restore point, and the shots prompt stops without one. Then the 14 December folder-move backup can go.

## The list of 20 December

1. **Claude: weapon parent, leftovers.** A short prompt after Mustafa's Q105 picks; the SP-70's numbers (Q102). Holder interface and vehicle casts go with task 6 below. Never run: Astra's crossing test and her tick count with 47 extra soldiers.
2. **Claude: shots, project-wide.** Prompt written (in the consulting thread's shared files): a `Shot` trace channel for all shots and previews, Leaper parts that stop shots but not sight, and unseen enemies' tracers and hit marks back. It changes `Config/DefaultEngine.ini`: check that in and give Astra's test copies the same lines.
3. **Claude: damage type against armour type.** Nothing exists yet: `E_WeaponDamageType` has one value and doesn't reach the victim. Also decides a standing soldier's hit shape (no weapon can hit him today: his capsule and mesh ignore Visibility).
4. **Claude: crouch, check first.** Add half speed and lower eyes and hit height to Astra's standing crouch; say which weapons and soldiers crouch. Blocked by Q98; open: Q79.
5. **Claude: two tweaks.** Imperial LOD2 switch 0.2779 to 0.20, so LOD1 shows; Leaper `KnockTimeS` 2.5 to 1.5, and who sees the teal landing circle.
6. **Claude: one showcase level.** Twelve kit levels into one, a zone per kit; Astra's contents unchanged; a Lore check-in first. Blocked by Q97.
7. **Claude: Map 01's ground.** Start from Astra's nine-layer Landscape material and `Lvl_GroundEdge_Landscape`; measure the Landscape's cost against the guardrail first.
8. **Claude: tier swap in the buy terminal's price list.** Leaper Tier 2, Babushka Tier 1; no Babushka exists (Q103).

## The rest of 19 December's list

- **5. Claude: the soldier's feel.** Smooth aim height and the run rule (B after a crouch, a vault or under fire: Q79). The fast turn is built (Q104).
- **6. Claude: Leaper and Hornet pass.** Re-import the Leaper with root scale 1 after a check-in; slower steps and rubble; leap icon; gunner pose Part B; the Hornet's camera limit; the holder interface, vehicle casts and a weapon-in-Leaper test. Prompt not written.
- **7. Astra: a punchier leap landing**, after the re-import. Needs Mustafa's Red Alert 3 clip.
- **8. Astra: TYPE-69 magazine fix**, then the Band of Brothers one-hand carry (Q73).
- **10. Claude: a sound gym** with the sound range moved in (Q55, Q97).
- **11. Claude: graphics menu**: the device profile and minimum detail levels (Q56, Q57).
- **12. Claude: camera starting turn per base** (Q42).
- **13. Claude: teams**, with every player on his own faction's soldier (Q71); traits wait on Q99.
- **14. Optimization.** Mustafa sends Astra's Stage 2 prompt to the same chat (`prompts/2026-12-20_astra_performance-stage-2.md`, in the project's shared files); Stage 3 is movement and animation; then fitted runs (Q70). Open: Q85, Q86.
- **15. Claude: buy terminal**, then the silo (Q58) and the factory's place.
- **16. Astra, later:** the AMK-9 shot split into dry shot and tail (Q55); the Leaper's Tier 2 look pass; more rifles.
- **17. On the PC:** one line in Astra's rules, so her chats say when they change files mirrored here (Q66).
- **Astra, then Claude:** brick variety, colour per building (Q25, with Q67) and the plinth (Q24), once Mustafa picks the route; the damage set waits on Q93.

**Waiting prompts:** the crisper soldier and rifle (needs Mustafa's two screenshots); rewording the project docs' rules.

**Later:** the rest of the loop (harvester, tech boxes, buildings, teams, knock-out, match end); the rest of seeing inside; headshot panels; punch effects and sound words; vaulting; vehicle health.

## Mustafa's own

The TYPE-69's feel and rate of fire (Q72); the SP-70's sounds; Q34, Q55 and Q67 at the PC; picks on Q102, Q104 and Q105; Epic's animation set (Q106); the first gym's clean-up; a floor-class test PC; looks at the large viaduct arches, the dusk Klinker level, the Allies flag V01 and the Peacekeeper's texture size (4096 or 2048).

## Small fixes

- The Unreal Assistant's older prompts that worked are not saved: the vision rule, the Hornet, the see-through fixes, the aim line.
- Map 01: a copy of `PPV_Vision` (tag `VisionShade`), a `BP_SeeThrough` once it has houses, a navigation mesh, and the centre spots retagged as open to all (`Spot_A_Third` etc., Q39).
- Remove `/Game/Shamble/Proofs/Roof`, `WBP_AmmoReadout` (when the real HUD comes), `Conscript_ColourCheck` and the test street's crate stack.
- Check on the model that the Leaper's exhausts are about 10% lower.
- Recheck the ground kit's colours against the plum `#993486`, not `#7B2FD6`.
