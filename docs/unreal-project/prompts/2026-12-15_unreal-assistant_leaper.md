Save this prompt word for word as docs/prompts/2026-12-15_unreal-assistant_leaper.md before you start.

Read docs/README.md first, then docs/HANDOFF.md, the top of docs/CHANGELOG.md, HORNET.md, VISION.md and WEAPON_FIRE_BLUEPRINTS.md. The Leaper follows the Hornet's patterns wherever they fit. Astra works in this editor too, so reload from disk anything you change.

Task: bring in the Leaper, the Soviets' four-legged walker. Its legs walk and leap, a driver and a gunner crew it, and its leap knocks infantry down. Three parts. After each part, report and stop until I say go.

Budget per part as given. Use the smallest test that proves each point. If a step needs C++, a project-wide setting, a new plugin or more captures than the part allows, stop and ask me first. Every number below is a starting point: put them all on the Blueprints in a Tuning category.

Astra's package: D:\ChetGTP\outputs\Vehicles\The Soviets\Leaper. Read Handoff.md, Mesh_and_Unreal.md, Animation.md and Paint.md, and take measurements from Rig.json. The folder is read-only for you except a new subfolder FBX\. Never save over Leaper_GAME.blend or Leaper_SOURCE.blend, and don't change the model: if the model is off, stop and tell me.

Everything goes in /Game/Shamble/Vehicles/Soviets/Leaper, laid out like the Hornet's folder: SK_Leaper, M_Leaper, MI_Leaper_Soviets, T_Leaper_*, BP_Leaper, ABP_Leaper, CR_Leaper.

PART 1 · In Unreal and checked (about 45 minutes, at most 6 captures)

1. Export the FBX yourself: the package has none. Run Blender 5.2.3 in the background on a copy of Leaper_GAME.blend kept in FBX\_work. Armature in Rest Position. Astra's settings, as the exporter's Python names: use_selection on, object_types ARMATURE and MESH, global_scale 1, apply_unit_scale on, apply_scale_options FBX_SCALE_UNITS, use_space_transform on, axis_forward Y, axis_up Z, bake_space_transform off, mesh_smooth_type FACE, use_tspace on, use_mesh_modifiers off, use_triangles off, add_leaf_bones off, use_armature_deform_only off, bake_anim off, embed_textures off, armature_nodetype NULL, primary_bone_axis Y, secondary_bone_axis X. First RIG_Leaper with SK_Leaper_LOD0 alone, then each of LOD1 to LOD3 with the rig (they're switched off in the viewport: switch on one at a time). Keep the script in docs/tools/leaper_1215/. If you can't run Blender, stop and tell me.
2. Import LOD0 through Interchange as a skeletal mesh: new skeleton, unit conversion on, uniform scale 1, Force Front X Axis off, imported normals and tangents, Nanite off, and no automatic materials, textures, animations or physics. Then LOD1 to LOD3 as custom levels on SK_Leaper, as for the Hornet.
3. Check, and report the numbers:
   - One root bone named root, 29 bones in all, the 14 non-deforming ones included: ik_foot_*, leg_*_tip, muzzle_l, muzzle_r, exhaust_l, exhaust_r, headlight. If RIG_Leaper turns up as an extra bone, fix the import.
   - LOD0 bounds 501.25 × 749.99 × 445.50 cm, one section, the headlight end towards +X, the blade tips at Z 0. If it's 100 times off, fix the unit conversion once; don't rescale by hand.
   - Bone positions against Rig.json (metres × 100; Blender's left, +Y, becomes −Y): body (0, 0, 143), leg_fl_yaw (137, −181.6, 138), ik_foot_fl (204.3, −325, 0), turret_yaw (−61, 0, 267), muzzle_l (124.5, −11.7, 382.5). ik_foot_fl must be the driver's front left.
   - Triangles per level: 31,876 / 15,984 / 7,124 / 2,800.
4. Material: one lit M_Leaper on Astra's team-colour path. Base Color = BC × lerp(white, FactionPrimary, ID red). Roughness ID green, metallic ID blue, ambient occlusion ART red (skip Blender's extra pigment multiply). Normal from N with green flipped once, strength 0.44 as in Astra's preview, as a parameter. The vision fade as on M_Hornet (Custom Primitive Data 0). MI_Leaper_Soviets with FactionPrimary #D41414. Textures BC, ID, ART and N at 4096, since big vehicles get 4K; sRGB on for BC only. Leave out Soviets_Albedo and ORM.
5. LOD switches so the default game camera shows LOD0. Custom stencil 2 on the placed mesh, as on the Hornet.
6. Place it at the Gym's vehicle spot next to the Hornet's test group, in an outliner folder Vehicles/Leaper.
7. Captures at the default game camera, 1920 × 1080: the Leaper next to the conscript and the Hornet, from the front and from the side; and LOD0 to LOD3 forced, side by side.

Report, then stop until I say go.

PART 2 · Legs and walking (about 2 hours, at most 8 captures)

The legs are solved in Unreal, not baked. Astra's action A_Leaper_PoseProof is a reference only: don't import it. The actor moves the Leaper; the root bone stays on the actor and carries no travel.

1. CR_Leaper, run in ABP_Leaper, solves the legs the way Astra's rig does:
   - Each leg's yaw bone turns around its vertical axis to face that leg's foot target.
   - Upper and lower are a two-bone chain hinging around one axis (Blender's local X). It puts the head of leg_XX_tip on the target. No stretch.
   - Limits from rest: leg yaw 40° each way, upper leg 46° up and 38° down, blade from 10° folded in to 50° out. A target out of reach is pulled back in.
   - body carries the hull: height, pitch and roll. turret_yaw and gun_pitch are set from outside.
   - Find each leg's hinge axis in Unreal and write it down, as for the Hornet.
2. Prove the solve against Rig.json: for the samples Stand, Crouch, Air, Landing, Raised, Pitch +, Pitch −, Roll + and Roll −, put the feet at their rest spots under root at each sample's control height, apply its body offsets, and compare the solved yaw, upper and lower angles of all four legs with Rig.json's. Report the largest difference per leg; under 0.5° means it matches.
3. The driver's seat, for testing, as on the Hornet: E in and out, the soldier hidden and still the possessed pawn, his rifle waiting, the Leaper reading its own keys, the camera following the hidden soldier. W forward, S backward, A and D turn. His vision cone comes from the cabin and faces where the hull faces; the Leaper blocks sight (VehicleTag). Get-out spots need room for a soldier, a floor and no wall in between.
4. Collision: the hull blocks soldiers, vehicles, sight and shots; the legs block shots only. Tell me which shapes you used.
5. The walk, procedural, after Astra's proof:
   - Diagonal pairs: front left with rear right, then front right with rear left. One pair in the air at a time.
   - A foot steps when it drifts too far from its spot under the hull or the hull turns. It lands where the hull is heading, on the ground found by a trace.
   - Planted feet stay fixed in the world until they lift.
   - Step height 41 cm walking and 30 cm turning on the spot; the hull bobs about 6.5 cm per step.
   - The hull follows the planted feet: height from their average, pitch and roll from their plane, up to 15°.
   - Walk 6 m/s, turn 60°/s. If the legs can't keep up without sliding, tell me the fastest clean speed instead of hiding it.
6. A test lane by the vehicle spot: a 10 m wide street between two rows of kit walls, a 15 cm curb, a 45 cm step, a 1 m ledge, a 20° slope and a rubble pile. The Leaper walks over curbs, steps and rubble up to about 1 m and stops at anything higher.
7. A debug view, on a key you choose (not V or B): foot targets, planted feet and step state.
8. Measure: the largest slide of a planted foot in cm while walking, turning and on the slope; the smallest blade-to-leg gap you see; the cost of CR_Leaper and the foot traces in ms.

Report, then stop until I say go.

PART 3 · Gunner and leap (about 2 hours, at most 8 captures)

1. The gunner's seat: E takes the driver's seat if it's free, else the gunner's; F switches seats. With one player, an empty driver's seat means the Leaper stands still, and an empty gunner's seat means the gun turns slowly back to the front.
2. Gunner: right mouse aims, left mouse fires. The gun follows the aim point within its limits: turret_yaw 60° each side of the hull's front (120° in all), gun_pitch 50° up and 35° down (the mount dips to 45°; the game limit starts at 35°). Turning speed 90°/s sideways, 60°/s up and down. The twin gun alternates muzzles: 8 shots a second, 10 damage a hit, 1° spread, the rifle's tracer and hit mark. His vision cone comes from the gun (EyeSource).
3. Aim line: the Leaper answers GetShotLine (BPI_ShotLine) from between its two muzzles.
4. Arc lines: while the gunner holds right mouse, two subtle, bright, see-through lines on the ground show the gun's turning limits. If they don't exist yet from 14 December, build them once as a component and give the Hornet one too.
5. The leap, the driver's ability:
   - Hold Space: a landing circle follows the cursor, 5 to 20 m away. Release: leap there. Right mouse while holding cancels. The circle turns red and nothing happens if the arc or the landing spot is blocked.
   - The motion: crouch (hull about 37 cm down), launch, the legs folding towards the hull in the air (as at frame 33 of the proof), reaching out wide for the landing, the hull sinking onto bending legs and pushing back up in about 0.5 s, then recover. Take the shapes from the proof's frames 1 to 65.
   - About 1 s in the air, 5 m high at the top. Cooldown 12 s.
   - While it lands and pushes back up, the Leaper can't move, turn or leap: the leap is a commitment.
6. The knock-down: soldiers within 6 m of the landing point and not behind a wall are shoved away from the impact as a short ragdoll, down for a fixed 2.5 s in all, unable to move or shoot, then up again. The time is fixed whatever the ragdoll does, so it can be the same for every player online later. It lives on the soldier (BP_ThirdPersonCharacter) as one event, so players get it too. No get-up animation exists yet: blend back to standing and note it. Test it on a few unpossessed copies of the soldier in the lane.
7. Placeholder punch only: a camera shake and a simple dust ring on landing. Sound, the comic word and the real effects come in their own task.
8. Check in Play: both seats in and out; the lane walked; a leap into the soldiers; the gunner hitting a downed soldier at the 35° limit (about 4.4 m out); the gun stopping at both limits with the arc lines showing; the aim line from the muzzles; the cost in ms of one Leaper walking, leaping and firing.

Not in this task: the gunner seen in his seat, health and damage for the Leaper, a gun for the driver (Q29), sound.

Don't change: the comic post-process and its values, the lighting, project settings, the camera, the vision rule's numbers, see-through, the kit, foliage and IMC_Default. The soldier only gets the knock-down event. The Hornet only gets the arc lines, if you build them.

Write it down: docs/LEAPER.md, like HORNET.md (import, material, bone axes, the leg solve, the walk, the leap, keys, numbers, cost, what's open); an entry on top of docs/CHANGELOG.md for each part; the scripts as text in docs/tools/leaper_1215/; and a short section in plain words on how the legs work in BLUEPRINTS_FOR_MUSTAFA.md.

When each part is done, save the level and every changed asset.
