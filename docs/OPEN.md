# Open items and next steps

Status as of 16 December 2026, 15:10. The open questions are in `QUESTIONS.md`. A chat that takes over the advisor role starts with `HANDOVER.md`.

## Do next, in this order

1. **Send the four prompts of 16 December** (Unreal Assistant), in this order. Each one works whichever runs first, and the Unreal Assistant saves each in its `docs/prompts`.
   1. **AMK-9 pass:** one round, the active reload with its bar, the shot's reach of 130 m (Q50 to Q55).
   2. **The Leaper, Part 3 go:** the gunner seen in his seat and shootable, the leap with two ways to aim it (Q43 to Q45).
   3. **Gym pass:** the museum without the single leaves, a row of combos, the wall join, a sound range, the Hornet's gun reach with live dip keys and a 3.5 m ledge (Q34, Q55).
   4. **Vision change:** lower buildings hide an enemy on a higher roof (Q32).
2. **Check in to Lore.** Much is new since 14 December: the Gym, the vision rule, the Hornet, see-through, the aim line, the flora and petals, the menu, the Leaper, the rifle's sound and reload, and Map 01. Then delete `_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move`. Whether a check-in happened is not known here.
3. **Try in the engine, then answer:** walk Map 01 on foot (Q37, Q38); the leap (Q44); the Hornet's dip with the reach view (Q34); the sound range (Q55); the active reload bar.
4. **Map 01:** dress it once it feels right, in folders other than `Map01`, which a rebuild deletes.
5. **The menu:** restart the editor, then let the Unreal Assistant run the check per quality level (`unreal-project/MENU.md`, section 7). Choose the routes for textures (Q56) and detail levels in a shipped game (Q57).
6. **Buy terminal** (Unreal Assistant, prompt to write): the first slice of the loop, with the browser game's rules and numbers: start money, buying a unit, losing the unit on death while the money stays. The spawn moves inside a barracks.
7. **Brick variety, rollout** (Astra, then the Unreal Assistant), once Mustafa picks the route. The advisor's advice: one clean atlas plus a mortar slider in the material, and the mark decals, rather than a full 8K copy per look. Raised bricks must follow their wall and drop with the see-through. The mark decal texture is 1024: under the texture rule it goes to 2048, unless Mustafa makes an exception.
8. **Damage set** (Astra): its stage 2 folder `Quarter_Damage` exists. Check the report, then build the proof pieces into a run next to House B.
9. **Colour per building** (Q25) and **the plinth** (Q24). The gym pass's look at the wall join (one brightness per building instead of per piece) feeds the first.
10. **Rifle:** the walk and strafe set, then the front hand fitted. Then the Game Animation Sample, the conscript reimport and the half-timbered kit.

## Waiting for an answer

- **After trying them in the engine:** Q37 and Q38 (Map 01's scale and heights), Q44 (the leap), Q34 (the Hornet's dip), Q55's first half once more by ear.
- **Not discussed yet:** Q42 the camera's starting turn; Q46 to Q49 the Leaper's rubble speed, shot channel, step height and root scale; Q55 whose room's reverb you hear; Q56 and Q57 the menu's routes; Q29 a gun for the Leaper's driver.
- **New:** Q58 a refinery or a silo, and with it where the vehicle factory goes.

## Small fixes

- The roof proof assets in `/Game/Shamble/Proofs/Roof` can go: proof A is applied (Q30).
- The Leaper's exhaust stacks: about 10% shorter was decided on 14 December (Q26), after its second pass was prompted, and Astra's notes don't mention it. Check them on the model.
- The vision shade and see-through exist only in `Lvl_Design_01`. Map 01 needs a copy of `PPV_Vision` with its tag `VisionShade`, and a `BP_SeeThrough` once it has houses.
- Map 01 has no navigation mesh yet; harvesters and bots will need one. Its water plate also stops a shot aimed down into the water.
- `WBP_AmmoReadout` is for testing: remove it when the real HUD comes. The AMK-9 pass moves it to the bottom left and removes the R-again hook (`DebugActiveReload`).
- Map 01's three centre harvester spots are tagged as each base's third (`Spot_A_Third` and so on), but they're open to every team (Q39). Retag them at the next rebuild.
- The project's `docs\Claude outputs\HANDOVER.md` is a copy of this repo's `HANDOVER.md` from 14 December, 00:41. The one here is the live one.
- `ART_DIRECTION.md` here is the copy of 13 December, 16:57. Astra's `AGENTS.md` changed since. Copy it again when a chat can read `D:\ChetGTP\outputs\AGENTS.md`.
- Prompts: the Unreal Assistant saves every prompt it gets since 15 December, and Astra saved hers of 14 and 15 December on 15 December, 13:53 (all in `unreal-project/prompts/`; her Leaper prompts are not among them). The Unreal Assistant's older ones that worked are still not saved: the vision rule, the Hornet, the see-through fixes, the aim line. Its bookkeeping prompt of 15 December would fetch them from its own logs.
- The doorway rows in `unreal-project/FOLIAGE_POPPING.md` describe a camera 3 m too high. A rerun is optional.
- Four painted foliage pieces are buried under rubble or a ramp and can never be seen.
- `Conscript_ColourCheck` and the crate stack still stand in the test street.

## Later

- **The rest of the loop**, in this order: the harvester, tech boxes, buildings with their cores and repair bots, then three teams, the knock-out and the match end.
- **Seeing inside, the rest:** every house in `Houses`, pieces mounted on walls dropping with them, a kit slab with an opening and real stairs, inner walls found by a tag.
- **Teammates** show through walls as a green outline, as in the browser game.
- **Headshot replay panels:** two comic panels per headshot, built with a scene capture, following the vision rule (Q35).
- **Punch:** the rifle's shot is in; still to come are the comic sound words, the effects, a reverb per shot rather than per listener (Q55), and the other weapons (tool: Q36).
- **Tier-one infantry:** one shared set of models first, the faction versions later. A role reads the same in every faction.
- **Vaulting:** ledges up to about 1 m, so every ground-floor window is a way in (Q18). Climbable break variants for the damage set once vaulting is built.
- **After the Leaper's Part 3:** the leap's punch (sound, the comic word, effects).
- **Vehicle health** for every vehicle, with the driver dying with his vehicle: the Leaper between the Hornet and the Hammer (Q45). None has a number yet.
- **Harvester chip-in from anywhere** (Y while building, F5 later) and repair bots at the core, with the loop's slices (Q39).
- **Active reload, parked:** a half circle under the crosshair in step with the bar. A dry click for firing while empty, once there's a file.
- **An ability for every unit**, infantry included: an intention, with the strength each ability adds and the weakness it exposes.
- **Architecture reference library:** on pause. Scope: Western, Northern, Central and Eastern Europe, before 1800 and from 1830 to 1945, with places such as Switzerland, Slovenia, northern France and Alsace-Lorraine. Opus gathers and sorts the sources, Fable makes the judgement calls. Check Opus usage before a big research run.
- Rifle: spread and recoil, muzzle flash, the comic sound word, a moving bolt, a visible bullet, a reload animation, a channel for shots (Q47).
- Damaged and ruined versions of the roof and corner pieces.
- Openings: a darker, cooler interior behind open doors and windows (Q15).
