# Open tasks

Last updated: 2026-12-28 02:30 (Amsterdam)

Cap: 800 words. Unfinished tasks only, in Mustafa's order. "Claude" is the Unreal Assistant. Waiting on purpose: [`PARKED.md`](PARKED.md).

**Mustafa's order since 27 December:** teams (done), the buy menu (done), vehicle health (brainstorm first).

## Claude, in order

1. **The second player can shoot** in Midtown: a two-player measurement first, then shots, gun swaps, aim and reloads over the server. Prompt written, nothing built.
2. **The second player's vehicles, gas and buying.** Vehicles aren't replicated yet.
3. **Into an Unreal test level,** day and evening: both town house pieces beside the Quarter house; the plane tree beside a linden; the Allied base kit once Mustafa says yes.
4. **Vaulting:** single clips, not Epic's whole movement system: over a 1 m wall, in through a window; then crouched walking. Needs Q106 and Motion Warping (a plugin, Mustafa's yes).
5. **Chairs and bottles** to pick up, throw and hit with, comic words on the hits (Q115).
6. **Vehicle health,** after the brainstorm (Q114): the BreakRifle as anti-tank with 80, the Leaper's damaged paint.
7. **A finished build,** on Mustafa's word (Q120).
8. **See-through, steps 2 to 4:** trees, the green outline of teammates, one tool for every building with 48 soldiers, Map 01.
9. **The AMK-9's handling sound** only around a reload. Prompt written; Mustafa judges by ear.
10. **Shots, Part B,** on his go: an unseen enemy's shots show and sound.
11. **Crouch.** Lower the eyes; half speed waits for a crouched walk; run B's triggers.
12. **Small tweaks.** Prompt written: the Imperial soldier to LOD1; the leap circle for the driver only; the Hornet's dip to about 20°.
13. **Textures by quality setting,** with minimum detail levels: the 2048 caps come off the Imperial soldier, the Hornet and the Peacekeeper.

In no fixed order:

- **Midtown:** the beach's own dust and bullet look; gates and vehicles closed to enemies; random spawns later.
- **Buy menu:** prices and names (Mustafa's), sounds, the Empire's pictures, the Allied terminal's model.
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

- **Grand casino:** two different laurel ropes, strong gold for the evening; then the rest of the outside, then the inside.
- **Allied base:** waits for Mustafa's look at the whole kit.
- **Neustadt:** the rest of the calm houses, once Mustafa has seen the first piece.
- **New trees:** changes after Mustafa's comments (Q121).
- **BreakRifle:** a left-hand pose on her `LeftHand_Grip`; the Imperial's wrist while it is open.
- **Townhouse wall joins** (Q67), then colour per building (Q25) and the plinth (Q24), once he picks.
- **The Soviets' next vehicle,** after vehicle health, when he says; **a punchier leap landing,** with his Red Alert 3 clip.
- **TYPE-69 magazine fix,** then the Band of Brothers one-hand carry (Q73).
- **From her library:** the five corrected corner walls.

**Later:** the rest of the loop; reactive deaths (Q116); run-over panels; explosion damage; lighting, in its own talk.

## Mustafa's own

A Lore check-in (buy menu, Conscript); the picks in [`QUESTIONS.md`](QUESTIONS.md); the notes of his 22 December walk (Q78); the TYPE-69's feel (Q72); a recording for the flinch; a pump sound he likes; the pistols' damage and owners; Q55 at the PC; the first gym's clean-up; a floor-class test PC; looks at the large viaduct arches and the Allies flag V01; an ear on the room shots, SP-70 reload and Garand echo.

## Small fixes

- Map 01: a copy of `PPV_Vision` (tag `VisionShade`), a `BP_SeeThrough` once it has houses, a navigation mesh, the centre spots retagged as open (`Spot_A_Third` etc., Q39).
- `PERFORMANCE_GUARDRAIL.md` on the PC gets the detail-level rule: judge a model by the version the game camera shows.
- Remove `/Game/Shamble/Proofs/Roof`, `Conscript_ColourCheck` and the test street's crate stack; `WBP_AmmoReadout` once a real HUD exists.
- Recheck the ground kit against the plum `#993486`.
- `bTestLoadout` off before a release.
