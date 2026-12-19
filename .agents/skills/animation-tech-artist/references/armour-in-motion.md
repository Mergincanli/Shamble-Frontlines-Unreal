# Rigid armour over moving cloth

Use this when a plate floats, twists or swallows a sleeve during a hold, turn, crouch or transition. For continuous cloth, hand contact and gait, keep using the corresponding sections of [methods](methods.md), [hold failures](hold-failures.md) and [cloth failures](cloth-failures.md).

## Isolate the fault first

Record the failing side from the wearer's perspective, pose time, view, LOD and prop state. Show the frame before and after the miss. Include the opposite side and the view in which the user spotted it.

| Observation | Controlled comparison | Where to work |
|---|---|---|
| The sleeve comes forward and the guard stays near the torso | Draw the upper-arm axis at rest and at lift. Compare the evaluated guard against its intended rigid transform. | Check ownership, duplicate shells and weights. Change the asset with the unit skill. |
| The guard follows the arm but sinks into the coat | Keep the same skin, pose and wrist targets. Inspect cloth volume and axial roll independently. | Test the sleeve cut and mount offset. Then test a small roll change with the forearm compensated. |
| The wrist path looks right and the stock floats | Inspect socket, weapon, palm, elbows, sightline and cheek after each layer of the graph. | Check the actual weapon and final component transforms. |
| Only one level or a short blend clips | Hold pose time constant and change only LOD. Then scrub both directions through the transition. | Localise the offending reduction or interpolation before changing the shared animation. |

## Separate skin and animation

1. Preserve the starting pose, weights, armature rest matrices and actual prop transforms. For a rigid shell test its vertices against the owning pose matrix times inverse rest matrix in a common space. Test flexible cloth with the real weighted skin. Give each side its own checks.
2. Compare the original with a skin-only revision on the original action. Then run the revised action on the same corrected mesh. This exposes cases where rigid ownership fixes lag but introduces a collar collision.
3. When the shoulder and elbow positions must stay fixed, test a rotation about the shoulder-to-elbow axis in component space. Solve the forearm in its changed parent frame to recover the original hand target. Track elbow and wrist translations **and wrist rotation**. Ramp into and out of the correction. Re-evaluate the saved interpolation and check the unaffected motion outside that window. Never reuse a test angle as a universal joint offset.
4. Map which layer survives export. A skin change travels in a skeletal mesh. An adjustment keyed in a separate Blender fit action does not travel in a bind-only FBX. Confirm production aim after blending, aim offsets, additive layers, slots, IK and any post-process animation. Use an actor-specific corrective only if the real pose still needs it.

## Measure the surface the player sees

- Identify exterior crown, hanging plates, rim, lining, mounts and adjacent cloth. Exempt only the contact that holds a fitting in place. Blanket exemptions for a shoulder and its sleeve hide exactly the defect under investigation.
- Test triangle crossings, exterior burial and minimum clearance independently. A smaller shell can be contained without any intersecting triangles. For a closed sleeve, classify distributed exterior samples by a robust inside test. Estimate buried area by triangle area with adaptive subdivision near cuts. Report the region, sample rule and units. Treat open cloth, tangencies and ambiguous inside tests as uncertain and inspect a section.
- Also test positive contact. A plate can clear the sleeve while floating off its mount. A clear prop can still miss a palm. Include the opposite sleeve, coat, neck guard, pouches, wrist guards and skirt where they enter the sweep.
- Evaluate the dependency graph on the saved action. Sample keys, the spaces between keys and return blends at every level. Refine near rapid relative motion or tight minima. Repeat on the exported or replayed representation because interpolation may differ. Report what was sampled and the narrowest gap with frame and side. Discrete samples alone cannot prove continuous clearance.
- Keep floor contact separate from costume intersections. Check lowest signed sole height between keys and track the loaded material point for slip. A brief fit action with open hands proves neither a locomotion loop nor a weapon grip.

## Report in three layers

**Saved skin** · What changed in the asset, what matched and which LOD was worst.  
**Evaluated motion** · Pose source, exact time window, prop state, measured contact and any wrist drift.  
**Gameplay** · Which real pawn, graph and weapon were observed in Play. If unavailable, identify the production test that remains.
