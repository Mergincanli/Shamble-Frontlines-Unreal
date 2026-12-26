# Open tasks

Last updated: 2026-12-26 02:15 (Amsterdam)

Cap: 800 words. Unfinished tasks only, in Mustafa's order. "Claude" is the Unreal Assistant. Waiting on purpose: [`PARKED.md`](PARKED.md).

**Mustafa's focus since 23 December:** the game loop ([`GAME_LOOP.md`](GAME_LOOP.md)): base, terminal, money, damage, perhaps an AI enemy.

## Claude, in order

1. **Finish the comic gunfire on the guns:** every surface its own hole (`DT_ComicSurfaces`), two players, cost, films.
2. **The see-through circle outside,** step 1 of the approved plan (Gym only). Then trees, outlines, one tool for every building with 48 soldiers, Map 01.
3. **Damage, step 2:** health for the Hornet and the Leaper, its damaged paint, the BreakRifle as anti-tank. Step 3: two players online.
4. **The buy menu** with Common UI, after Mustafa's look at the mockup. Then money.
5. **The AMK-9's handling sound** only around a reload. Prompt written; Mustafa judges by ear.
6. **Shots, Part B,** on his go: an unseen enemy's shots show and sound.
7. **Crouch.** Lower the eyes; half speed waits for Mustafa's crouched walk; run B's triggers.
8. **Small tweaks.** Prompt written: the Imperial soldier to LOD1; Leaper `KnockTimeS` 2.5 to 1.5; the leap circle for the driver only; the Hornet's dip to about 20°.
9. **Textures by quality setting,** with minimum detail levels: the 2048 caps come off the Imperial soldier, the Hornet and the Peacekeeper.
10. **Tier swap in the price list:** Leaper Tier 2, Samovar Tier 1.

In no fixed order:

- **Sounds:** room shots for the TYPE-69, Beretta and Makarov; the Garand's longer echo, once he likes it.
- **Untested online and packaged:** damage, aim, gunfire, casings, the Headquarters' gates.
- **BreakRifle leftovers:** own sounds and kick; the empty rifle after a vehicle; one hidden flag for stowed and unseen.
- **Debug unit swap** for soldiers and vehicles.
- **Leaper and Hornet pass:** root scale 1 for the Leaper; slower on rubble; leap icon; gunner pose Part B; the Hornet's camera limit; one shared seat part before the third vehicle.
- **The two gyms:** dusk lights for the Klinker district; Play and cost.
- **Weapon table leftovers** (Q88): the AMK-9 obeys `FireMode`.
- **Also:** a home for the sound range (Q55); the camera's starting turn per base (Q42): without it one team sees 2.5 m ahead, not 20; teams (Q71); silo and factory, after the terminal.

## Claude animation thread

- **Pistols:** the revolver's own reload; crouching with one on the Imperial and Peacekeeper.
- **Later:** a reload for the Garand; a soldier's aim shown to other players; the Conscript's legs, forward only while he aims; the Peacekeeper's rifle walk.

## Astra

- **The run component,** in a copy; prompt written.
- **BreakRifle:** a left-hand pose on her `LeftHand_Grip`; the Imperial's wrist while it is open; an `M_AMK9` that can dissolve.
- **Townhouse wall joins** (Q67), on Mustafa's prompt; then colour per building (Q25) and the plinth (Q24), once he picks.
- **The Samovar,** after vehicle health, when he says.
- **A punchier leap landing;** needs his Red Alert 3 clip.
- **TYPE-69 magazine fix,** then the Band of Brothers one-hand carry (Q73).
- **From her library:** the five corrected corner walls.
- **In her rules on the PC:** one folder plan for the Environment library, who updates its overview.
- **Later:** more rifles; a lighter Conscript (41,700 triangles, one version).

**Waiting prompts:** the crisper soldier and rifle (needs Mustafa's two screenshots); the project docs' rules, reworded.

**Later:** the rest of the loop; headshot panels; vaulting; explosion damage; lighting, in its own talk.

## Mustafa's own

Picks in [`QUESTIONS.md`](QUESTIONS.md); the small two-team map, perhaps after a metrics gym; the notes of his 22 December walk (Q78); the TYPE-69's feel (Q72); the crouched walk (Kimodo: [recipe](../.agents/skills/unreal-animator/references/make-clips.md)) and a recording for the flinch; a pump sound he likes; the pistols' damage and owners; Q55 at the PC; Epic's animation set (Q106); the first gym's clean-up; a floor-class test PC; deleting the 14 December backup; looks at the gunfire on the guns, the large viaduct arches, Allies flag V01; an ear on the room shots, SP-70 reload and Garand echo.

## Small fixes

- Map 01: a copy of `PPV_Vision` (tag `VisionShade`), a `BP_SeeThrough` once it has houses, a navigation mesh, the centre spots retagged as open (`Spot_A_Third` etc., Q39).
- `PERFORMANCE_GUARDRAIL.md` on the PC gets the detail-level rule: judge a model by the version the game camera shows.
- Remove `/Game/Shamble/Proofs/Roof`, `Conscript_ColourCheck` and the test street's crate stack; `WBP_AmmoReadout` once a real HUD exists.
- Recheck the ground kit against the plum `#993486`.
- Astra's guides and the project's `HANDOFF.md` still name the deleted example levels.
- `bTestLoadout` off before a release; untried by Map 01's sound range.
