# Open items and next steps

Status as of 14 December 2026, 00:50. The open questions are in `QUESTIONS.md`. A chat that takes over the advisor role starts with `HANDOVER.md`.

## Do next, in this order

1. **Bring the kit in Unreal up to date** (Unreal Assistant). Reimport the changed foliage, windows and doorways, import the 40 new Townhouse pieces and the roof texture, extend the shelf, and build the two test houses from Astra's recipes. The prompt is written and is in `HANDOVER.md`. Not sent yet.
2. **Rifle carry pose** (Unreal Assistant, in progress). Mustafa asked for the rifle held across the body when standing and walking. After that: the walk and strafe set from the template's rifle animations, and the front hand fitted to this rifle.
3. **Sickle, stage 2** (Astra): the final model, UVs, paint and detail levels. Needs Mustafa's four choices first (Q26). A draft prompt is in `HANDOVER.md`. Give Astra the artwork as a file this time.
4. **Hornet gun mount** (Astra). The gun has to tilt 25° down and 40° up; it was only tested at 3°. A prompt was written on 13 December. Whether it was sent is not known here.
5. **Import the Hornet** (Unreal Assistant), after the gun mount pass. Files in `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet`. Compare the 17,728 and the 3,996-triangle levels, cap the textures at 1024, and show it next to the conscript.
6. **Bring in Epic's Game Animation Sample** for character movement. Judge it by feel (Q21). The rifle animation set-up is temporary until then.
7. **Reimport the fixed conscript** and measure his colours. Then **import the half-timbered kit**.
8. **Move the older content to `/Game/Shamble/`** (Mustafa). After a move: Fix Up Redirectors, save, check in.
9. Check in to Lore after each of these. A lot was added on the night of 13 December: the design level, the rifle, the proofs.

## Waiting for an answer

- Q26 (the Sickle's four choices) blocks its stage 2.
- Q24 (which brick depth) and Q25 (how much kit pieces may differ in colour) are ready to judge in `Lvl_Design_01`.
- Q14 to Q17 (soldier against brick, open doors, hatching, outline weight) wait for a look at the comparison page. The green roof and the colour variation both bear on Q14.

## Small fixes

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
- The Sickle in Unreal: import, then the walk and the leap built there.
- Hornet turret and driving feel, after its import.
