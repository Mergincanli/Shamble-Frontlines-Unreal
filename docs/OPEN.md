# Open items and next steps

Status as of 15 December 2026, 13:30. The open questions are in `QUESTIONS.md`. A chat that takes over the advisor role starts with `HANDOVER.md`.

## Do next, in this order

1. **Check in to Lore.** Everything since 13 December can go in: the design level and the Gym, the rifle, the folder move, the kit update, one red for all brick, the test houses, roof proof A, the balconies and decals, the brick and foliage proofs, the leaf knots, the vision rule, the Hornet, see-through, StreetProps, Urban Flora V2 and the aim line. Then delete `_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move`. Whether a check-in happened since 14 December is not known here.
2. **Options menu** (Unreal Assistant, prompt written 15 December): a basic, slightly see-through in-game menu with a Main Menu placeholder and graphics options only. Before it goes out, its texture line becomes: "4K textures drop to 2K below High, never lower than 2K."
3. **Flower heads, rollout** (Astra, prompt written 15 December), on Mustafa's go: the petal lines, outline and hearts on all the flora, with a random turn per head (the same spiral on every rose looks stamped) and a warm grey-brown line on white flowers.
4. **Turret arc lines** (Unreal Assistant, asked for on 14 December, 22:48): while right mouse is held in a gun seat, two subtle bright lines on the ground show how far the gun can turn. Not in the change log, so check whether that prompt ran.
5. **Buy terminal** (Unreal Assistant, prompt to write): the first slice of the loop, with the browser game's rules and numbers: start money, buying a unit, losing the unit on death while the money stays. The spawn moves inside a barracks.
6. **Brick variety, rollout** (Astra, then the Unreal Assistant), once Mustafa picks the route. The advisor's advice: one clean atlas plus a mortar slider in the material, and the mark decals, rather than a full 8K copy per look (four 8K atlases cost about 180 MB). Raised bricks must follow their wall and drop with the see-through. The mark decal texture is 1024: under the texture rule it goes to 2048, unless Mustafa makes an exception.
7. **Leaper** (Astra): check what came back from the second pass (prompted 14 December, 15:43, with the shorter stacks). Then stage 3 and the import at 2K or 4K (Q27).
8. **Damage set** (Astra): its stage 2 folder `Quarter_Damage` exists. Check the report, then build the proof pieces into a run next to House B.
9. **Colour per building** (Unreal Assistant): one material instance of the kit material per colour, the same instance on every piece of a house (Q25).
10. **The plinth** (Astra): a base band of real geometry along the foot of the wall (Q24). Ask whether a separate plinth strip is cheaper than new ground-floor walls.
11. **Rifle:** the walk and strafe set, then the front hand fitted. Then the Game Animation Sample, the conscript reimport and the half-timbered kit.

## Waiting for an answer

- Q33 the Hornet's looks and Q07 ink on painted units: the captures are described in `unreal-project/HORNET.md`, section 2, so both can be answered now.
- Q34 the Hornet's gun dip: 17.5° as built, or 25° with a reworked mount.
- Q32 a lower building between you and an enemy on a higher roof.
- Q35 the headshot panels' position and size, and Q36 the sound-effects tool: before those systems are built.
- Q29 whether the Leaper's driver gets a gun.

## Small fixes

- The roof proof assets in `/Game/Shamble/Proofs/Roof` can go: proof A is applied (Q30).
- The vision shade exists only in `Lvl_Design_01`. Another level needs a copy of `PPV_Vision` with its tag `VisionShade`.
- The project's `docs\Claude outputs\HANDOVER.md` is a copy of this repo's `HANDOVER.md` from 14 December, 00:41. The one here is the live one.
- The Leaper's stage 2 package (158 MB) is in Astra's cloud project and stage 1 in `C:\Users\MErgi\Downloads\Sickle_Stage1`. Their place: `D:\ChetGTP\outputs\Vehicles\The Soviets\Leaper`.
- `ART_DIRECTION.md` here is the copy of 13 December, 16:57. Astra's `AGENTS.md` changed since. Copy it again when a chat can read `D:\ChetGTP\outputs\AGENTS.md`.
- Prompts that worked but whose text is not in this repo: the damage set's stage 1 (14 December), and the prompts of 14 and 15 December for the vision rule, the Hornet, the see-through fixes, the aim line, the leaf edges and knots, the brick variety and the flower head proof. Save them under `prompts/` if they turn up (Q11).
- The doorway rows in `unreal-project/FOLIAGE_POPPING.md` describe a camera 3 m too high. A rerun is optional.
- Four painted foliage pieces are buried under rubble or a ramp and can never be seen.
- `Conscript_ColourCheck` and the crate stack still stand in the test street.

## Later

- **The rest of the loop**, in this order: the harvester, tech boxes, buildings with their cores and repair bots, then three teams, the knock-out and the match end.
- **Seeing inside, the rest:** every house in `Houses`, pieces mounted on walls dropping with them, a kit slab with an opening and real stairs, inner walls found by a tag.
- **Teammates** show through walls as a green outline, as in the browser game.
- **Headshot replay panels:** two comic panels per headshot, built with a scene capture (Q35).
- **Punch:** a layered shot (a crack, a thump and an echo tail that changes with the space) with MetaSounds and Audio Volumes, the rifle first, with the comic sound words from the Shamble VFX editor (Q36).
- **Tier-one infantry:** one shared set of models first, the faction versions later. A role reads the same in every faction.
- **Vaulting:** ledges up to about 1 m, so every ground-floor window is a way in (Q18). Climbable break variants for the damage set once vaulting is built.
- **The Leaper in Unreal:** the walk; the leap with its knock-down (a short ragdoll shove, a get-up, a fixed time on the ground) and its landing sink of about half a second; the gunner's 120° arc.
- **An ability for every unit**, infantry included: an intention, with the strength each ability adds and the weakness it exposes.
- **Architecture reference library:** on pause. Scope: Western, Northern, Central and Eastern Europe, before 1800 and from 1830 to 1945, with places such as Switzerland, Slovenia, northern France and Alsace-Lorraine. Opus gathers and sorts the sources, Fable makes the judgement calls. Check Opus usage before a big research run.
- Rifle: ammo and reload, spread and recoil, muzzle flash, the comic sound word, a moving bolt, a visible bullet, a weapon collision channel.
- Damaged and ruined versions of the roof and corner pieces.
- Openings: a darker, cooler interior behind open doors and windows (Q15).
