# Open items and next steps

Status as of 14 December 2026, 16:15. The open questions are in `QUESTIONS.md`. A chat that takes over the advisor role starts with `HANDOVER.md`.

## Do next, in this order

1. **Check in to Lore.** The folder move held after an editor restart (checked 14:20), so everything since 13 December can go in: the design level, the rifle and its carry pose, the folder move, the kit update, one red for all brick, the test houses 1 cm up, the roof proof assets. Then delete `_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move`.
2. **Leaper, stage 2, second pass** (Astra, prompt given 14 December, 15:43): dark knee stripes; windows, hinges, nose sides and hubs as on the artwork; grey chips instead of white ones. The stacks about 10% shorter (Q26) belong in the same pass. Then stage 3 (the final skin on every level and the FBX export), then the import at 2K or 4K (Q27).
3. **Damage set, stage 2** (Astra, prompt given 14 December): a paint proof on the six-bay run, stepped collision that follows the breaks, and a proof FBX to check in Unreal next to the houses.
4. **Roof colour** (Q30). Then Astra rolls the chosen paint out, without the rust specks under about 4 cm.
5. **Hornet import** (Unreal Assistant). The gun mount is fixed. The texture size waits for Q31. Compare the 17,728 and the 3,996-triangle levels, show it next to the conscript, and capture stencil 2 against stencil 4 for Q07.
6. **Colour per building** (Unreal Assistant): one material instance of the kit material per colour (the red as now, the orange from the old variation), the same instance on every piece of a house (Q25).
7. **The plinth** (Astra): a base band of real geometry along the foot of the wall (Q24). Ask whether a separate plinth strip (a bay piece, a piece with a door gap, corner pieces) is cheaper than new ground-floor walls.
8. **Rifle: walk and strafe** (Unreal Assistant), then the front hand fitted to this rifle.
9. **Game Animation Sample, conscript reimport, half-timbered kit.**

## Waiting for an answer

- Q30 roof colour and Q31 the Hornet's texture size: both can be answered now.
- Q28 seeing inside buildings, after Mustafa has played XCOM 2 and Foxhole.
- Q29 whether the Leaper's driver gets a gun.
- Q07 ink lines on painted units, after the Hornet import.

## Small fixes

- The three brick proof walls in `Lvl_Design_01` (folder `Proof_Brick`) can go: Q24 is answered.
- The roof proof assets in `/Game/Shamble/Proofs/Roof` stay until Q30 is answered.
- The Townhouse kit's ground-floor sill height is not written down here. Ledges are matched to it (Q18), so measure it.
- The project's `docs\Claude outputs\HANDOVER.md` is a copy of this repo's `HANDOVER.md` from 14 December, 00:41. The one here is the live one.
- The Leaper's stage 2 package (158 MB) is in Astra's cloud project and stage 1 in `C:\Users\MErgi\Downloads\Sickle_Stage1`. Their place: `D:\ChetGTP\outputs\Vehicles\The Soviets\Leaper`.
- `ART_DIRECTION.md` here is the copy of 13 December, 16:57. Astra's `AGENTS.md` changed since (foliage rule, roof colour, and the brick reference if that prompt was sent). Copy it again when a chat can read `D:\ChetGTP\outputs\AGENTS.md`.
- The damage set's stage 1 prompt got Mustafa's "I think this is good", but its text is not in this repo. Save it under `prompts/` if it turns up (Q11).
- The doorway rows in `unreal-project/FOLIAGE_POPPING.md` describe a camera 3 m too high. A rerun is optional.
- Four painted foliage pieces are buried under rubble or a ramp and can never be seen.
- `Conscript_ColourCheck` and the crate stack still stand in the test street.

## Later

- **Seeing inside buildings** (the storey cut-away): the direction was set on 14 December; the details are Q28.
- **Vaulting:** ledges up to about 1 m, so every ground-floor window is a way in (Q18). Climbable break variants for the damage set (a rubble slope, or steps) once vaulting is built.
- **The Leaper in Unreal:** the walk; the leap with its knock-down (a short ragdoll shove, a get-up, a fixed time on the ground) and its landing sink of about half a second; the gunner's 120° arc.
- **An ability for every unit**, infantry included: an intention, with the strength each ability adds and the weakness it exposes.
- **Architecture reference library:** on pause. Scope: Western, Northern, Central and Eastern Europe, before 1800 and from 1830 to 1945, with places such as Switzerland, Slovenia, northern France and Alsace-Lorraine. Opus gathers and sorts the sources, Fable makes the judgement calls. Check Opus usage before a big research run.
- Rifle: ammo and reload, spread and recoil, muzzle flash, the comic sound word, a moving bolt, a visible bullet, a weapon collision channel.
- Damaged and ruined versions of the roof and corner pieces.
- Openings: a darker, cooler interior behind open doors and windows (Q15).
- Hornet turret and driving feel, after its import.
