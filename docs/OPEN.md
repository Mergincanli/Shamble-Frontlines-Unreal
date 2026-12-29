# Open tasks

Last updated: 2026-12-29 (Amsterdam)

Cap: 800 words. Unfinished tasks only, in Mustafa's order. "Claude" is the Unreal Assistant. Waiting on purpose: [`PARKED.md`](PARKED.md).

**Mustafa's order since 27 December:** teams (done), the buy menu (done), vehicle health (brainstorm first).

## Claude, in order

1. **Chair fights and vaults** (Q115): first one chair, one hit and one jump with two players, then every move of the films; Mustafa's words on the hits. Motion Warping (a plugin) only with Mustafa's yes. Keys: Q131.
2. **The second player drives:** seats, steering and the vehicle guns over the server; what happens when two vehicles crash. Prompt written.
3. **What the performance sweep found,** on Mustafa's word: soldiers nobody sees still cost 2.3 ms, the run part 2.4 ms, the see-through tool 2.0 ms inside a house; 350 draw calls for 14 houses; the Leaper's 75 MB of textures. Nanite on solid pieces still to test.
4. **Midtown wider:** both sides 24 m further out, the hill 62 m wide, the same running time to the casino for both; pieces and scripts ready. After that real houses, day and evening. They cost little: 14 took 0.16 ms on the graphics card, but 350 draw calls.
5. **Vehicle health,** after the brainstorm (Q114): the BreakRifle as anti-tank with 80, the Leaper's damaged paint.
6. **A finished build,** on Mustafa's word (Q120).
7. **See-through, the rest:** the older trees, the green outline of teammates (Q125), an enemy you see behind a house, two players, Map 01.
8. **The AMK-9's handling sound** only around a reload. Prompt written; Mustafa judges by ear.
9. **Crouch.** Lower the eyes; half speed waits for a crouched walk; run B's triggers.
10. **Small tweaks.** Prompt written: the Imperial soldier to LOD1; the leap circle for the driver only; the Hornet's dip to about 20°.
11. **Textures by quality setting,** with minimum detail levels: the 2048 caps come off the Imperial soldier, the Hornet and the Peacekeeper.

In no fixed order:

- **Midtown:** the beach's own dust and bullet look (Q128); the ground as a Landscape (Q130); gates and vehicles closed to enemies; random spawns later.
- **Buy menu:** prices and names (Mustafa's), sounds, the Empire's pictures.
- **Headshots:** soldiers without a crouching pose can't be hit in the head while crouching.
- **Sounds:** room shots for the TYPE-69, Beretta and Makarov; the Garand's longer echo, once he likes it; the Humvee's engine.
- **BreakRifle leftovers:** own sounds and kick; the empty rifle after a vehicle; one hidden flag for stowed and unseen.
- **Leaper and Hornet:** root scale 1 for the Leaper; slower on rubble; leap icon; gunner pose Part B; the Hornet's camera limit.
- **The two Gründer gyms:** dusk lights for the Klinker district; the new ink; Play and cost.
- **Also:** the AMK-9 obeys `FireMode` (Q88); a home for the sound range (Q55); silo, factory, tech box, money.

## Claude animation thread

- **Pistols:** the revolver's own reload; crouching with one on the Imperial and Peacekeeper.
- **Later:** a reload for the Garand; a soldier's aim shown to other players; the Conscript's legs, forward only while he aims; the Peacekeeper's rifle walk.

## Astra

- **Grand casino:** the rest of the outside (prompt ready), then the inside.
- **Allied base, two small fixes:** the yellow and black edge up to the corner, ragged paint at two inner doorways. Prompt ready.
- **BreakRifle:** a left-hand pose on her `LeftHand_Grip`; the Imperial's wrist while it is open.
- **Townhouse wall joins** (Q67), then colour per building (Q25) and the plinth (Q24), once he picks.
- **The Soviets' next vehicle,** after vehicle health, when he says; **a punchier leap landing,** with his Red Alert 3 clip.
- **TYPE-69 magazine fix,** then the Band of Brothers one-hand carry (Q73).
- **From her library:** the five corrected corner walls.

**Later:** the rest of the loop; reactive deaths (Q116); run-over panels; explosion damage; lighting, in its own talk.

## Mustafa's own

A Lore check-in; the picks in [`QUESTIONS.md`](QUESTIONS.md); the TYPE-69's feel (Q72); a recording for the flinch; a pump sound; the pistols' damage and owners; Q55 at the PC; the first gym's clean-up; a floor-class test PC; looks at the large viaduct arches and the Allies flag V01; an ear on the room shots, SP-70 reload and Garand echo.

## Small fixes

- Map 01: a copy of `PPV_Vision` (tag `VisionShade`), a `BP_SeeThrough` once it has houses, a navigation mesh, the centre spots retagged as open (`Spot_A_Third` etc., Q39).
- `PERFORMANCE_GUARDRAIL.md` on the PC gets the detail-level rule: judge a model by the version the game camera shows.
- Remove `/Game/Shamble/Proofs/Roof`, `Conscript_ColourCheck` and the test street's crate stack; `WBP_AmmoReadout` once a real HUD exists.
- Recheck the ground kit against the plum `#993486`.
- `bTestLoadout` off before a release.
