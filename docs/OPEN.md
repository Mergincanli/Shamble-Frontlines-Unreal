# Open items and next steps

Status as of 14 December 2026, 01:30. The open questions are in `QUESTIONS.md`. A chat that takes over the advisor role starts with `HANDOVER.md`.

## Do next, in this order

1. **Bring the kit in Unreal up to date** (Unreal Assistant). Reimport the changed foliage, windows and doorways, import the 40 new Townhouse pieces and the roof texture, extend the shelf, and build the two test houses from Astra's recipes. Not sent yet. The prompt in `HANDOVER.md` predates the folder move of 00:44; the advisor chat gave an updated version on 14 December, about 01:30, with the new paths and a reimport rule that no longer goes by the assets' own file dates.
2. **Rifle: walk and strafe** (Unreal Assistant). The carry pose is done (14 December, 00:25): the rifle across the body, aiming only on right mouse. Next: the walk and strafe set from the template's rifle animations, and the front hand fitted to this rifle.
3. **Leaper (was Sickle), stage 2** (Astra): the final model, UVs, paint and detail levels. Q26 a, b and d are answered. The advisor chat gave the updated prompt on 14 December, about 01:30. Its rear line uses the advisor's lean (keep the stacks, block the gun's dip over two rear arcs) until Mustafa settles Q26 c. Give Astra the artwork as a file this time.
4. **Hornet gun mount** (Astra). The gun has to tilt 25° down and 40° up; it was only tested at 3°. A prompt was written on 13 December. Whether it was sent is not known here.
5. **Import the Hornet** (Unreal Assistant), after the gun mount pass. Files in `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet`. Compare the 17,728 and the 3,996-triangle levels, cap the textures at 1024, and show it next to the conscript.
6. **Bring in Epic's Game Animation Sample** for character movement. Judge it by feel (Q21). The rifle animation set-up is temporary until then.
7. **Reimport the fixed conscript** and measure his colours. Then **import the half-timbered kit**.
8. **Content moved to `/Game/Shamble/`**: done 14 December, 00:44, by the Unreal Assistant, with a backup of the state before (`Project DingerDoot/_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move`).
9. Check in to Lore after each of these. A lot was added on the night of 13 December: the design level, the rifle, the proofs.

## Waiting for an answer

- Q26 c (the Leaper's rear) blocks its stage 2.
- Q24 (which brick depth) and Q25 (how much kit pieces may differ in colour) are ready to judge in `Lvl_Design_01`.

## Small fixes

- Astra's `AGENTS.md`: the line "Keep environmental reds, blues and violets muted and light" comes out, and the Townhouse brick becomes the reference for brick kits (prompt given 14 December). `ART_DIRECTION.md` here shows the old line until it is copied again.
- `ART_DIRECTION.md` here is the copy of 13 December, 16:57. Astra's `AGENTS.md` changed twice since. Copy it again when a chat can read `D:\ChetGTP\outputs\AGENTS.md`.
- The Sickle package sits in `C:\Users\MErgi\Downloads\Sickle_Stage1`. Its place is `D:\ChetGTP\outputs\Vehicles\The Soviets\Sickle`.
- The doorway rows in `unreal-project/FOLIAGE_POPPING.md` describe a camera 3 m too high. A rerun is optional.
- Four painted foliage pieces are buried under rubble or a ramp and can never be seen.
- `Conscript_ColourCheck` and the crate stack still stand in the test street.
- The three brick proof walls stand in `Lvl_Design_01` until Q24 is answered.

## Later

- The storey cut-away for buildings, as its own task.
- Vaulting. A rough ledge height is enough for the kits until then (Q18).
- Rifle: ammo and reload, spread and recoil, muzzle flash, the comic sound word, a moving bolt (a small Astra job), a visible bullet, a weapon collision channel.
- Damaged and ruined versions of the new roof and corner pieces.
- The Leaper in Unreal: import, then the walk and the leap built there.
- Openings: a darker, cooler interior behind open doors and windows (Q15), with the kit follow-ups after the test houses.
- Hornet turret and driving feel, after its import.
