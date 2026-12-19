> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\ART_NOTES.md`, copied on 19 December 2026 at 20:20 (Amsterdam time); last changed on the PC that day at 20:05. Word for word below this note. The PC's file is the master. Which links work from GitHub: see the note on top of [README.md](README.md).

# What makes this street work

[Start here](README.md) · [Visual guide](Links/ArtHandover.html) · [Working method](WORKFLOW.md)  
Shamble Frontlines · Townhouse Quarter · reviewed 16 December 2026

**Working on a unit?** [Vehicle appearance](#vehicle-appearance) covers Leaper’s stance, wear and knee bands and Hornet’s team colour.

**Side-fed SMG · 18 December 2026 · Revision 02 for review.** Preserve the [original colour study](../Weapons/TYPE-69/Concept/SMG_Concept.png) for walnut, slate and the amber grip. The owner’s [top-view correction](../Weapons/TYPE-69/Review/Markup.png) supersedes its magazine curve. A downward stroke in perspective may represent depth. Verify [top, end and side](../Weapons/TYPE-69/Review/Orientation.png). The magazine extends sideways then curves towards the muzzle at constant height. Keep the notch, [grip profile](../Weapons/TYPE-69/Review/Grip.png), small pin and grain. The unit’s [sights must be above the steel and the amber grip below](../Weapons/TYPE-69/Review/Hold.png). Cross-check [the two-handed hold](../Weapons/TYPE-69/Review/Equipped.png) against the AMK-9. Judge colour in [sun and shade](../Weapons/TYPE-69/Review/Comparison.png).

## GründerStreet · 19 December 2026 · Phase 2 proof

The [daylight approach](../Environment/GruenderStreet/Views/UE_Daylight.png) pairs the existing 4 m fan granite and limestone fields with a cut joint at the turn. Keep the 3 cm lip readable from the gameplay camera. The two slim posts carry blank enamel or no signs. The café slates carry wiped chalk marks without lettering.

The comic grade muted the original lamp panes even at high emission. For [dusk](../Environment/GruenderStreet/Views/UE_Dusk.png), keep daytime ironwork lit and override the glass instance alone to unlit. [Measured pane colours](../Environment/GruenderStreet/Checks/UE_Glass.json) confirm the warm ivory. The owner approved Phase 2 with the original spike after [motion review](../Environment/GruenderStreet/Views/UE_Daylight_Turn.mp4). A [3 cm terminal test](../Environment/GruenderStreet/Checks/Finial.png) increased the measured variation, so the proof keeps the 1.3 cm point.

## A wall seen from above · 19 December 2026

The approved [Gründerzeit casement](../Environment/Gruenderzeit/Views/Blender_Casement.png) has a continuous cream centre bar on the [street](../Environment/Gruenderzeit/Views/UE_Casement_Outside.png) and a brass grip on the [room side](../Environment/Gruenderzeit/Views/UE_Casement_Inside.png). Keep that orientation on the diagonal and paired inserts. The room is local +Y in Blender and −Y after Unreal axis conversion.

In [Gründerzeit V1.1](../Environment/Gruenderzeit/Views/UE_Building_High.png), use the ridge as the datum for the stone drum. The [V1 roof](../Environment/Gruenderzeit/Reference/V1_UE_Roof.png) left a slate ledge below the window. Bring the drum faces out to the corner cornice, end the slate shoulders in the stone and keep the copper above the deck. Check the [full spire and lantern at dusk](../Environment/Gruenderzeit/Views/UE_Roof_High_Dusk.png) as well as the original camera.

The [two finishes](../Environment/Gruenderzeit/Views/UE_Variants_SideBySide.png) put 20 Quarter beds or 28 Klinker beds into the same storey. Keep stone, slate and copper shared. [A deliberate 5 cm shift](../Environment/Gruenderzeit/Checks/Surfaces_13_Evidence.json) broke both mitres even though the geometry still fitted. Check height, contact and the turn in motion. Preserve the [approved breach](../Environment/Gruenderzeit/Views/UE_Variants_Breach.png) at 1,380 triangles with both finishes.

The occupancy mask exposes the inside of a closed wall at intermediate heights. Inset stone sections close the [52.5 cm cut](../Environment/Gruenderzeit/Views/UE_Cutaway.png) and the [125 cm cut](../Environment/Gruenderzeit/Views/UE_Cutaway125.png). Check the arch and [timber landing](../Environment/Gruenderzeit/Views/Blender_Interior.png) at both heights. The V1 stair lost its edges against the walnut floor. V1.1 maps oak and brass to the rail and step edges. [Sampled rail luma](../Environment/Gruenderzeit/Checks/Stair_11.json) rose from 62 to 121 with the floor still at 57. Both cuts are staged.

## Judge it from the pavement

Start with [the production vine starts on the street](../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/After/Example.png). Find the red coat, the open door and the dark window recesses. Then follow the ledges, foliage and masonry. If the mortar or a decorative edge catches the eye before the unit, the extra detail has cost something. Check the same scene in shade.

Mustafa likes the expressive points, curves, wedges and projections that give a building character. He also likes dense foliage with distinguishable leaves. The goal is a quiet world with convincing depth at game size. Keep warm sun, cool shade, readable interiors and crisp changes in line weight. When hatching ends abruptly, inspect its taper and spacing in motion before softening the entire image. Use [the project palette and look order](../AGENTS.md). A material hex value describes the input. A pixel under the game grade includes light, shadow and exposure.

The game draws building contours on edges and openings. Surface-local details such as mortar, chips, inner fractures and metal seams have to survive inside the silhouette. Use modelling where the plane actually turns or creates a shadow. Use paint for a fine edge that belongs to the surface. Keep post-process ink out of the texture.

[16 December test results](checks/Environment-skill.md) connect the examples below to automated checks. Compare at street scale before accepting the numbers. A geometric fit can still show a broken mortar bed, and a matched camera pair can still put the player on the wrong floor.

## Diagnose a screenshot

I missed the thin brick return beside the pilaster. The proof compared mortar strength well, but I judged the big face and let the same seam through in every version. **If a defect stays in the same place across a comparison, check what all the versions share.** Start at game size, then use a close view to isolate the cause.

| What you see | Check that would have caught it | What to keep |
|---|---|---|
| [A brick course stops at a strip beside the stone](../Environment/Brick_Proof/Fidelity/Joint/Before_After.png) | Assemble House B. Follow one mortar bed across the narrow return at B007, B039 and B071. Inspect both directions at 1× and 3×. A shift in the bed points to UV placement. A gap in silhouette points to the join. A continuous bed changing colour calls for a material check. | Keep the grid fixed. Inspect all five cut-corner variants. The separate proof only changes UV0. |
| [A teal keystone or two thin green wedges](../Environment/Quarter_UE/Decals/Window_Lintel.png) | Identify the actual mesh on the actor. Look up through the opening, then down over it. Overlay the suspect UV triangles on the atlas. Three underside faces per bare finish reached shutter paint. An in-bounds UV can still sample the wrong tile. | Check both brick and plaster twins. Preserve shutter green and sound stone faces. |
| [Wood fills a doorway or a leaf hits the guard](../Environment/Quarter_Opening_Choices/Shutter_Choices.png) | Inspect the interior as well as the façade. Choose a bare bay for independent leaves. Test the entire path with the railing present, including a half-open pose. | Closed variants keep their backing. Straight balcony leaves slide. Diagonal leaves swing. |
| [The same pale corners on every bay](../Environment/Quarter_UE/Decals/Review.html) | Repeat a plain bay, a window and a plaster neighbour. Hide decals to separate baked repetition from placed marks. Check the joint at both ends of a row. | Keep the shared brick clean. Place wear where the wall meets a sill, plinth or adjoining finish. |
| [A soft lump above crisp ivy](../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/Before/Example.png) | Compare the [same ledge after the change](../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/After/Example.png). Trace the low tips first, then inspect the overlap and gaps where the vine starts. Check stencil 3 on the placed component if a heavy contour appears. | Keep hanging growth stable. Shingle leaves over a small recessed core. Keep the ground bush upright. |
| [Roses look stamped](../Environment/Flower_Proof/Views/Flower_Proof.png) | Compare the [same neighbouring blooms](../Environment/Flower_Rollout/Views/After/Flower.png) and then turn the camera. Check the curl direction, outline and the leaf behind each head separately. | Vary the strokes once per head. The perimeter stays attached to the petal. Check small white and side-on yellow flowers too. |

**Three different repetition problems.** Compare adjacent parts of one plant, two copies of that plant, then the same plant across a camera turn and a LOD switch. Baked per-head variation solves the first. Copies still share a layout. Change placement or use an approved variant if that rhythm distracts. Motion calls for stable data and a playback check.

## Imperial Soldier

**19 December 2026 · Empire character reference.** In the [paint sheet](../Character/The%20Empire/Imperial%20Soldier/Review/Final_Paint.png) the plum crescent and sash identify the unit at a distance. Cream plates frame the face. The red blossom appears only on the soldier’s right guard. The plum follows the faction tint. The cream, skin and flower stay fixed. For another Empire unit compare the [team colours](../Character/The%20Empire/Imperial%20Soldier/Review/Team_Colours.png) and [Hornet palette](../Vehicles/The%20Empire/Hornet/FactionColors.json) before deciding which markings belong in the mask.

Check the silhouette on [street](../Character/The%20Empire/Imperial%20Soldier/Review/Gameplay_Street.png) and [plaster](../Character/The%20Empire/Imperial%20Soldier/Review/Gameplay_Plaster.png) at 100%. Zoom in for the crest taper, moving guard, ties between the back plates and split toes. The [interactive preview](Links/ArtHandover.html#imperial) uses the offline package. Compare the actual game grade and active LOD separately. [Source and verification record](Characters/Imperial_Soldier.md).

## Conscript in motion · 16 December 2026

**Run 14 · 19 December 2026 · B stop for review.** Mustafa asked to keep the Run 13 turns and leave A alone. [Watch B brake and recover](../Character/The%20Soviets/Conscript/Run_14/Film/Catch/Stop.mp4). B carries his weight over the supporting boot and steps into rest. Keep the low grip and the coat keyed to the same body pose. [Measured result and limits](../Character/The%20Soviets/Conscript/Run_14/README.md). Run 12 remains installed.

**Run 13 · 18 December 2026 · Turn proof for review.** [Watch A and B](../Character/The%20Soviets/Conscript/Run_13/Film/Turns.mp4) beside the installed Run 12. During a hard turn the chest and rifle follow the loaded foot and finish turning as it lifts. This leaves a brief delay relative to the cursor. Keep A’s two grips, stock dip and B’s low hold. The coat, hands and weapon stay on their original pose tracks. [Evidence, residual scuff and limits](../Character/The%20Soviets/Conscript/Run_13/README.md).

**Run 12 · 18 December 2026 · Installed.** The [fitted carry](../Character/The%20Soviets/Conscript/Run_12/Views/Conscript_Runs.mp4) holds the coat and hands through the first and last steps. A remains the two-handed version with the stock dip. The low carry on B keeps the right fingers wrapped and the free arm close. [Start, brake and rest](../Character/The%20Soviets/Conscript/Run_12/Views/Transitions.png). A retains greater hem movement. Sudden reversals may still cause a small foot scuff and a sharp change in facing can pivot a boot.

**Run 11 · 18 December 2026 · Awaiting review.** [Original clothing and fitted copy](../Character/The%20Soviets/Conscript/Run_11/Views/Clothing.mp4) use the same poses and grips. Look for thigh coverage on the leading leg, the back boot under the fold and the sleeve near the belt. The revised B hem clears a heel catch seen twice in Play. A retains Run 10’s larger change in apparent length. [Matched details](../Character/The%20Soviets/Conscript/Run_11/Views/Fit.png) · [Editable model with original fingers](../Character/The%20Soviets/Conscript/Run_11/Blender/Wardrobe/README.md) · [Paired animation with fitted rifle hands](../Character/The%20Soviets/Conscript/Run_11/Blender/README.md). Local review only.

**Run 10 · 18 December 2026 · Awaiting review.** [New A](../Character/The%20Soviets/Conscript/Run_10/Review.html) keeps the Run 09 rifle dip and resolves its sleeve crossings. The right sleeve was cutting into the ribs and belt as the elbow folded. The support hand and left cuff met the padded shoulder at idle. Let the jacket compress under the forearm, keep the wrist seated and give the elbow a little more room. The right elbow reads slightly wider at rest. The previous internal elbow and underarm folds remain. B is unchanged. [Stop at 1× and ¼×](../Character/The%20Soviets/Conscript/Run_10/Views/A_Stop.mp4) · [Overhead section](../Character/The%20Soviets/Conscript/Run_10/Views/Section.png).

**Run 09 · 18 December 2026 · Awaiting review.** [New A](../Character/The%20Soviets/Conscript/Run_09/Review.html#loop) supersedes the Run 08 lower grip pivot for this review. On frames 105–113 the chest dropped 4.48 cm but the old stock dropped only 2.31 cm, so it rose against the coat. The lower hand now carries the stock down 7.17 cm. The stock continues outward for two frames before it returns. Both grips stay attached. The tighter pass leaves 6.2 mm to the coat at its closest. B is unchanged. [Matched frames](../Character/The%20Soviets/Conscript/Run_09/Views/Rifle.jpg) · [Both grips](../Character/The%20Soviets/Conscript/Run_09/Views/Grips.jpg).

**Run 08 · 18 December 2026 · Awaiting review.** [New A](../Character/The%20Soviets/Conscript/Run_08/Review.html) uses the existing shoulder turns with a two-tick delay and a six-degree rifle swing. The elbows yield around the two fixed grip points. The support arm opens a little to clear the mask. First-stride muzzle travel relative to the chest increased from 3.2 to 10.2 cm fore-aft. The right cuff still presses into the jacket at the folded elbow. A’s coat, steps and B stay unchanged. [Matched frames](../Character/The%20Soviets/Conscript/Run_08/Views/Rifle.jpg) · [Grips](../Character/The%20Soviets/Conscript/Run_08/Views/Grips.jpg). No live rollout.

**Run 07 · 18 December 2026 · Awaiting review.** Mustafa found that B’s coat opened too high in Run 06. [Run 07](../Character/The%20Soviets/Conscript/Run_07/Review.html#match) changes only the front drape, using a wider fixed overlap that tapers toward the belt. The opening sits 8.3 cm lower on average in the straight-on running check. The fuller folds sometimes hide the knee in profile. The rear hem, B’s grip, footwork and A are unchanged. [Matched frames](../Character/The%20Soviets/Conscript/Run_07/Views/Coat.jpg) · [Thigh coverage](../Character/The%20Soviets/Conscript/Run_07/Blender/Thigh.png). No live rollout.

**Run 06 · 18 December 2026 · Awaiting review.** [New B](../Character/The%20Soviets/Conscript/Run_06/Review.html) supersedes Run 05 for the lower coat alone. Its two panels open around the lead knee. The tail drops 2.3 cm during the heel lift at 9.43–9.60 s, down from 16.0 cm. At 10.20 and 10.37 s the front edge now holds at 65.1 cm. The hem is narrower in motion and shows more knee through the opening. The grip, rifle, footwork and A remain unchanged. [Three-second comparison](../Character/The%20Soviets/Conscript/Run_06/Views/Coat_09-12.mp4) · [Belt check](../Character/The%20Soviets/Conscript/Run_06/Blender/Belt.png). No live rollout.

**Run 05 · 18 December 2026 · Awaiting review.** [New B](../Character/The%20Soviets/Conscript/Run_05/Review.html) supersedes Run 04 for the right hand and transition footwork only. A and the low carry path are unchanged. Lowering the palm and varying the knuckle bends makes the tips turn beneath the wood. In the [earlier B footage](../Character/The%20Soviets/Conscript/Run_05/Review.html#coat) the tail drops stiffly, both panels hike up together and the front hem pinches over the knee. The coat is unchanged by request scope. Investigate length preservation and separate panel motion in a future clothing pass. No approval or live rollout.

**Run 04 · 18 December 2026 · Awaiting review.** [New B](../Character/The%20Soviets/Conscript/Run_04/Review.html) supersedes the upright B for review. A stays unchanged. Mustafa asked for a bowed run with a low one-handed carry. The torso leans forward about 31° on average, the eyes stay forward and the empty arm counters the leading knee. The rifle travels at a shallow rising diagonal and obscures some of the thigh in profile. [Two stride phases](../Character/The%20Soviets/Conscript/Run_04/Views/LowCarry.jpg) · [Native gameplay crops](../Character/The%20Soviets/Conscript/Run_04/Views/Camera.png). Keep the upright version in Run 03. No live change.

**Run 03 · 18 December 2026 · Awaiting review.** [The revised runs](../Character/The%20Soviets/Conscript/Run_03/Review.html) supersede the Run 02 poses for review. Keep both versions separate. A’s left fingers curl around the fore-end and the rifle sits 10.2 cm closer on average. B’s right hand wraps the narrow wood section with the prop upright beside the arm. [Check both grips](../Character/The%20Soviets/Conscript/Run_03/Views/Hands.png) in close view and then at game scale. The revised coat lifts over the leading knee and curls down behind. It reads fuller when the boot swings up. No approval or rollout.

**Run 02 · Both requested for review.** [Watch front and profile together](../Character/The%20Soviets/Conscript/Run_02/Review.html). Preserve A’s quick two-handed stride and B’s longer upright stride. The first B moved the hand but retained the old diagonal. Check the actual prop axis from the front. A keeps a diagonal across the chest and reads nearly vertical in profile. The revised B brings the empty wrist’s rear reach down from 24.0 to 8.6 cm. Watch the left hand return at the stop. Prop crossings with the body cleared in the private proof. A’s support palm is still open in profile. The coat-to-leg issue below is separate.

In the [forward run comparison](../Character/The%20Soviets/Conscript/Run_01/Review.html), follow one boot against the metre marks, then compare the same support phase in profile. The proposal lifts the chest and frees the left arm. At the same travel speed the longer step leaves more space between contacts. The front hem still forms a point over the raised knee. [The weight test](../Character/The%20Soviets/Conscript/Run_01/CoatCheck/README.md) found adjacent skirt vertices following opposite legs. The newer weights relieve some stretch, but a reimport changes more than the skirt and still leaves intersections. Motion proof only, awaiting review.

## Keep the comparison honest

At the first review, name one thing that should improve and one thing that must stay put. For the vine starts, the new leaves had to grip the ledge while the hanging tips stayed fixed. For the petals, the curl could move between heads while the rim stayed attached. A different camera angle can hide a regression in either test.

Give each comparison a descriptive name. “A” meant full mortar in the brick test, weathered green in the roof test and leaf knot in the vine test. Preserve the rejected version beside the selected one when it explains a limit. The wide leaf cards and the sponge-like cores explain why the current ledge needs small overlapping leaves.

## Vehicle appearance

**16 December 2026 · Leaper and Hornet 11** · [Compare the views](Links/ArtHandover.html#vehicles) · [Run the checks](WORKFLOW.md#vehicle-workflow)

### Start with the wrong-looking feature

| What caught the eye | What changed | What the next review should show |
|---|---|---|
| The first silhouette match was only an estimate. | The first overlay used a hand trace. Once the [original drawing](../Vehicles/The%20Soviets/Leaper/Review/Original.jpg) arrived, it became the reference for the silhouette. Check the grey blockout with the feet planted before adding detail. | Lock the artwork camera. Check the cabin slit, joint centres, outer bow and gaps between legs. Then use the [street front](../Vehicles/The%20Soviets/Leaper/Review/After_0.jpg) and [quarter turn](../Vehicles/The%20Soviets/Leaper/Review/After_90.jpg) beside the soldier. The legs extend past their contact points. |
| The red looked dusty and the fasteners disappeared. | Even pale wear dulled the plates. Tiny grey dots vanished at game size. Leave clean areas, vary adjacent reds slightly, cluster neutral chips at exposed edges and give each bolt a dark ring with a baked dome. | At 100% the broad plates still read as red. Turn the model under the same light. Check whether the major fasteners survive without adding a permanent outline to the albedo. |
| The knee centre needed more contrast against its sides. | Only the two bands flanking the centre needed graphite. Keep the centre, domes, hip and top stripe independent. | In the [bent knee close-up](../Vehicles/The%20Soviets/Leaper/Review/Knee_Front_Bent.png), read dark–steel–dark across the joint. Then switch back to the street. [Paint medians](../Vehicles/The%20Soviets/Leaper/Paint.md) are #22232A for the bands, #74767B for the centre and #7D7F83 for the domes. These values describe pigment. |
| Hornet’s team plum drifted while the input was right. | A coloured glaze inside the mask biased the result. Inspect the mask and underpaint before changing the team value. Keep the warm cream, black print, number 11 and red blossom independent. | Compare [Hornet in Play](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/hornet/hornet_as_it_is.jpg) with the [look sheet](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/hornet/hornet_look_sheet.jpg). A lit sample belongs to that view. Read the sRGB input from the [faction palette](../AGENTS.md#faction-palette). |

### Keep a paint change small

1. Save a matched before image. Keep the lens, pose, light, exposure, grade, resolution and displayed scale fixed. Judge the 1920 × 1080 frame at 100% with the 1.80 m soldier, about 169 px tall. Use a separate close-up to locate the cause.
2. Name the edit and the protected regions. For the knee pass, a faction mask alone covers too much. Restrict changes to the band islands and their intended padding. Compare decoded texels outside that area, then check the embedded copies in both saved scenes.
3. Check the same feature when it moves, in sun and in shade. If the close view improves while the gameplay shape flattens, show the paired frames before changing any other surface. Preserve accepted comparisons in the asset archive.

## Carry the look into the next kit

- **World.** The [half-timbered comparison](../Environment/Half_Timbered/Half_Timbered_Before_After.png) is a useful test of restraint. Look at the tiled roof first. The revised surface is quieter, while the dormer, timber frame and entrance become easier to recognise. Then compare [the broken corner](../Environment/Half_Timbered_Corner/Corner_Breach_Overview.png). Split boards, roof structure and truncated plaster explain what used to stand there. Transfer that reasoning to other buildings. Keep their own materials, construction and damage.
- **Units.** Compare [the redcoat study](../Character/The%20Soviets/Conscript/SKM_Conscript_CDX.png) with [the same scale of character on the street](../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/After/Example.png). At a distance the coat, hat, hem and boots do more work than a button. Repeat the check with the Empire’s plum and the Allies’ blue against brick, greenery, stone and shadow. If a silhouette disappears, inspect the background contrast before adding thicker lines everywhere.
- **Effects.** Leave the brightest values for short effects. During a flash, check whether you can still follow the moving unit. The game supplies cel bands, contours and shadow hatching. A Blender beauty render can help pick a shape. Use Unreal Play to sign off the interaction between paint and ink.

**When a budget bites**, keep the approved version recoverable. Show both at equal scale with the visible trade-off and the measured saving per instance and across the expected street. A hard ceiling still matters. Look for savings first in invisible work or repeated parts. Ask before giving up an approved shape.

## 1 · The doorway lost its character

The first open versions preserved the hole but flattened the crown into a straight beam. The correction put back a curved, projecting lintel with extended ends, a proud central wedge and distinct bases, shafts and capitals. Later, the round columns became an extra. Flat square shafts are the default. Keep the shaped parts when reducing cost. The approved-versus-cheaper comparison comes first if a visible sacrifice seems necessary.

- [Door surrounds](../Environment/Quarter_UE/Audit_Openings.html) shows square and round from four directions. The shafts run on X 103 and 297 cm. The defaults use 1,336 triangles, the round extras 2,672. Both keep 140 × 250 cm clear, three UCX boxes, 24.7 cm maximum front projection and 6 cm rear projection. No awning above an open door.
- The window opening is 128 × 160 cm, sill at 95 cm, projecting about 22 cm. Inspect the underside, top and straight-on view. The [teal keystone and lintel repair](../Environment/Quarter_UE/Decals/Window_Lintel.png) belonged to `WindowBare` and `WindowBare_Plaster`. The audit’s older window counts describe a different variant.
- A wooden back on a closed opening is intentional. Choose **Bare** for a clear opening and independent leaves, **Open** for a fixed pair folded back, **Closed** for a solid piece. A loose leaf provides no blocking collision. [Try the opening chooser](../Environment/Quarter_Opening_Choices/Openings.html) for the shapes and use [Gym locations](WORKFLOW.md#gym-locations) for the current shelves.

**Why the straight balcony changed.** A hinged shutter passes through the rail. The two [straight balcony Blueprints](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/Placement_Guides/Sliding.html) give each leaf a visibility switch and 0–100% slide over 72 cm, starting at 50%. The track and short rail returns allow travel. Windows and diagonal balconies still swing. The diagonal guard intersects a swinging leaf from 13° through 173°. With that guard use closed or folded-back leaves. Leave the guard off for angled poses. Bare balconies stay unrailed by default.

## 2 · Build a house before approving a part

[The grey study and height options](../Environment/Quarter_Roof_Blockout/Review.html) led to a 250 cm mansard and 240 cm cut on both axes. The cut face spans about 339.4 cm. One base at street level, square shafts through the middle and one capital under the roof give the building continuous vertical lines. On a sharp corner use `SM_Kit_CornerCore` with two face pilasters. Preserve `SM_Kit_CornerPillar` as its separate older option.

Use [House A](../Environment/Quarter_UE/Recipes/HouseA.json) to check a single-bay depth and both slopes. Use [House B](../Environment/Quarter_UE/Recipes/HouseB.json) for the diagonal, stacked balconies and three-storey rhythm. The recipes contain 66 and 115 pieces respectively, with fixed poses. The [placement guide](../Environment/Quarter_UE/PLACEMENT.md) gives the later sliding substitutions. The [plan](../Environment/Quarter_UE/Recipes/HouseB_Plan.png) makes it easier to spot a duplicate corner or deck tile.

**Why the original roof green won.** The selected [middle roof sample](../Environment/Quarter_UE/Roof_Proof/Mansard_Paint.png) keeps `#75988A`. Dark standing folds, fine worn highlights, streaks and a shaded gutter and hip give it depth. The brighter sage was exploratory. `#A98470` stays for tiles. [The rollout](../Environment/Quarter_UE/Roof_Proof/Mansard_Applied.png) covered all 12 roof meshes and 25 roof placements. Check the [settled Unreal shelf](../Environment/Quarter_UE/Roof_Proof/Unreal_Shelf.png) before judging softness. Earlier full-house sheets predate later atlas changes.

## 3 · Why identical bays looked unrelated

Three different faults made adjoining pieces read as separate objects. Check them in this order.

1. **Course continuity.** Walk a horizontal bed around the corner and along each narrow return. On B007, B039 and B071 a sliver of brick beside the pilaster broke the connection. [The separate UV proof](../Environment/Brick_Proof/Fidelity/Joint/Before_After.png) remaps 14 UV0 faces per brick variant across five variants, preserving geometry, normals, UV1 and collision. The five proof exports differ from production. Do not mark this as rolled out.
2. **Hue.** Per-object variation gave adjacent bays a red/orange checkerboard. Unreal’s 14 December record set `Variation Hue (turns)` to zero on both kit materials, retaining brightness 0.07 and instance variation 1.0. Use the same actor position for paint comparisons. The Townhouse atlas is the brick reference. [Engine notes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/LEVEL_DESIGN_01.md)
3. **Value and edge detail.** Broken upper courses had stronger joints, corners and highlights than the lower wall. The paint proof kept the red centres and changed the edges. At game size full mortar joins the ruin most convincingly, but costs contrast around the shoulders. Half leaves more room for the coat. Mustafa wants to choose per wall.

| Which test? | A | B | C or comparison |
|---|---|---|---|
| [13 Dec relief](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/BRICK_PROOF.md) | Original wall | Geometry with eight fixed bricks | Normal map |
| [14 Dec paint](../Environment/Brick_Proof/Fidelity/Review.html) | Full mortar | Half the added darkening | Original labelled Today |
| [14 Dec metal](../Environment/Quarter_UE/Roof_Proof/Mansard_Paint.png) | Original green, stronger weathering, installed | Sage trial | Original labelled Current |
| [Vine starts](../Environment/Foliage_Proof/Vine_Start/Final/Vine_Starts.png) | Leaf knot, installed | Stems over the ledge | Original solid start |

The original, half, full and ruin-top paint samples had 1.9%, 12.3%, 19.1% and 17.7% dark mortar respectively. These are source-paint measurements in selected course bands. They are useful for explaining the step. The 20° Play test showed slight variation in short vertical joints, strongest on full. Keep that separate from the later raised-brick test.

## 4 · Give the person building the street control

**Plaster.** The same two cream lower corners appeared on every wall. Removing those baked remnants left clean brick and [30 loose patches](../Environment/Quarter_UE/Decals/DecalSheet.png) for both directions of wear. Place one against a plinth or beneath a sill, leave adjacent bays quiet, and occasionally cross a joint. [House B](../Environment/Quarter_UE/Decals/HouseB.png) and the [six-bay sheet](../Environment/Quarter_UE/Decals/SixBay.png) show placement examples. Keep the placement specific to each house.

**Relief.** The 13 December geometry repeated its bricks and Mustafa saw an unstable ink line. The [new tool](../Environment/Brick_Proof/Variety/Guide/Bricks.html) shuffles 161 whole-brick positions without replacement. Four small collision-free shapes take the wall’s Element 0 material. Keep the wall at stencil 4. **Custom Depth off on the raised pieces** left the continuous wall in the ink pass. Shadows stayed on. The [65-frame, 16° Play test](../Environment/Brick_Proof/Variety/Guide/Brick/Turn.mp4) showed no added outline or visible shadow shimmer in that row. A side edge appeared as the camera looked into a gap. That was a change in visibility.

**Marks.** Cracks and scratches survived the plaster cleanup. Some came from the brick painter and others from separate shapes baked onto the surface. Replaying both sources gave [a clean flat proof](../Environment/Brick_Proof/Variety/Guide/Brick/NoDecals.png) and [eight loose marks in use](../Environment/Brick_Proof/Variety/Guide/Brick/Varied.png). The two alternate mortar paints retain their old marks. Keep the two decal families and the two meanings of “clean” distinct.

## 5 · Foliage needs depth without a heavy contour

The original near-black surroundings made the first leaves read strongly. After tighter trimming, the rim almost disappeared at game size. The [early tests](../Environment/Foliage_Proof/Brightness.html) and [green-brown pass](../Environment/Foliage_Proof/GreenBrown/Dark_Pixels.html) established the preferred weight. The faceted ground bush looked like stones. Keep its upright cards.

The approved colour survived a later change in technique. Leaf size made painted rims inconsistent. The dense curtain measured about 1.29 cm, while old vines ranged from 0.24 to 0.33 cm by piece. **For the Townhouse ivy and vines use the shared material edge** at 1.30 cm, `#383D24` and strength 1. It runs inward. Stencil 3 keeps engine ink off. [Width comparison](../Environment/Foliage_Proof/Material_Edge/Gameplay_Widths.png) · [Current material instructions](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/FOLIAGE.md)

The broad solid beginnings looked spongy beside crisp hanging leaves. Wide flat cards looked like folded paper. The final solution shingles individual leaves down and out over small dark cores. Compare [before](../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/Before/Example.png) and [after](../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/After/Example.png). All five vines and the top of the curtain changed. The hanging growth retained 5,210 vertices and 3,398 triangles with its original placement, normals, colour UVs and wind weights. New leaves stayed below 25 cm. [Current counts and cost caveat](../Environment/Quarter_UE/Foliage_Audit.html)

## 6 · Ruins belong to the same building

The old ruins changed brick scale and hue and ended trim exactly on the bay joint. Carry the original courses, material, density and trim through the join. Let the break wander across it. Each building family owns its damage pieces. Loose rubble shapes may be shared if their materials change with the building.

[Stage 1](../Environment/Quarter_Damage_Blockout/Review.html) established the silhouettes. [Stage 2](../Environment/Quarter_Damage/Review.html) established the torn plaster, interior brick, local dust and stepped collision. Mustafa singled out the torn plaster and the stepped fit. Inspect [J3 from inside](../Environment/Quarter_Damage/Views/J3-inside-sun.png), where the continuous brick courses should read behind two broken skins. Keep soot and dust local, cracks short and stone bands broken in stone. Jagged breaks stay non-climbable. A future climbable break should read as rubble or steps at the agreed vault height. That height remains open.

## Performance and the approved look · 19 December 2026

[Candidate C](../Performance/GT48/Review.html) preserves full-rate movement, carry and animation. The matched moving RGB difference was 0.1635/255 against 0.1633/255 for an unchanged repeat. Use the same camera and step through actual world time. Editor callbacks sometimes repeat a frame. The tested muzzle and impact matched at recorded precision. Keep this trial separate until the full budget passes.

The [reversible body ray tracing test](../Performance/UE59_48/2026-12-19/Review.html) recovered 119.156 MiB of acceleration structures in a still crowd. The [pixel comparison](../Performance/UE59_48/2026-12-19/data/rt_pixels.json) showed similar variation between two control images. GPU savings and visual equivalence remain unproven. Keep the current look. Lock animation pose and temporal history before any candidate review. Match day, dusk, faction colours, ink, reveals, shadows and the coat in motion against the [UE 5.9 performance standards](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/PERFORMANCE_AND_UE59_STANDARDS.md).

## Ground & verges · 19 December 2026

**Second pass installed · 19 December 2026.** Check [the street](../Environment/GroundEdge/Views/Street_Day.png) and [the park at dusk](../Environment/GroundEdge/Views/Park_Dusk.png) in the [gameplay review](../Environment/GroundEdge/Review.html). Preserve the 400 cm sett field and scale 1 clusters. Keep kerb tops at +15 cm, sidewalk at +12 cm and road collision at zero. Blended ink now follows the disappearing stone crowns in both the Landscape and spline road. Use the paired colour and height volumes for contact, and retain the blue vertex feather around the crater.

Keep the grass underpaint calm. The [6.2 m brush](../Environment/GroundEdge/Views/UE_Lawn40_Day_Brush.png) restores uneven sun and cool emerald strokes over the rotated sample. Compare [the plain lawn](../Environment/GroundEdge/Views/UE_Lawn40_Day_Plain.png) at the same scale. The [40 m tests](../Environment/GroundEdge/Checks/frequency.json) showed no positive 4 m peak in the enabled day and dusk views. The [three coat samples](../Environment/GroundEdge/Checks/Readability.json) used one mesh with colour overrides. Red and plum were closest at dusk. Recheck other unit silhouettes separately.

**Review guide · 19 December 2026.** Use the [gameplay route](../Environment/GroundEdge/Review.html#crossing) and the [comparison controls](../Environment/GroundEdge/Review.html#lawn-day) for the owner review. The flat scorch on the left and the seated crater beside the soldier are different placements. See [both in Play](../Environment/GroundEdge/Views/Park_Day.png). The [separate source artwork](../Environment/GroundEdge/Source/Reference/Artwork.html) uses an earlier static figure. The current [Gym display](../Environment/GroundEdge/Views/Lvl_Design_01.png) uses the production socket. Keep interpolated normals for the 10°–24° slope blend to avoid triangular patches.

### Earlier source references

**Revision 02 · 18 December 2026.** The owner liked the verge, kerbs, crater, blossoms and shared packing. The loose pieces looked too large beside the fan courses. Compare the [unit-scale setts](../Environment/GroundEdge/Source/Reference/Views/UE_Verge_Day.png) with the [earlier shot](../Environment/GroundEdge/Source/Reference/Checks/Before/UE_Verge_Day.png). Their shoulders now span roughly 15 cm with the original height. The repair patch is dustier, forest earth is closer to its green surround and chartreuse moss is quieter. The [meadow](../Environment/GroundEdge/Source/Reference/Views/UE_CloverBlossomMeadow_Day.png) and [40 m lawn](../Environment/GroundEdge/Source/Reference/Views/Lawn40.png) use balanced underpaint and a second rotated sample. Inspect older dusk captures as references to the original pass.

The [surface review](../Environment/GroundEdge/Source/Reference/Artwork.html#height) shows why stone height and ink travel together. The 636 fan setts have separate crowns. Let mud cover the joints before the higher stones disappear. Apply the ink after the height blends so exposed soil does not keep a ghost of the road pattern. Inspect a four-way join and a whole 20 m patch separately.

An early grass-coloured crater rim still read as a ring. The outer vertices now carry a blue feather weight that brings the surrounding world-aligned grass onto the rim. [Blender detail](../Environment/GroundEdge/Source/Reference/Views/Mesh_Crater.png). Keep that weight on reimport. The red wind channel belongs to the scatter pieces.

Compare [the Unreal verge](../Environment/GroundEdge/Source/Reference/Views/UE_Verge_Day.png) with [dusk](../Environment/GroundEdge/Source/Reference/Views/UE_Verge_Dusk.png). The [sun](../Environment/GroundEdge/Source/Reference/Views/Palette_Sun.png) and [shade](../Environment/GroundEdge/Source/Reference/Views/Palette_Shade.png) tests use one soldier silhouette and the three ground-brief accents. Red on shaded klinker is the closest pairing. These are colour studies only. They leave the Empire’s standing palette unchanged.

## 7 · Street infrastructure · 14 December 2026

[Compare daylight, dusk and the uninked pass](../Environment/StreetProps/Audit.html). House B, existing plant meshes and the redcoat supplied scale. The silhouettes come from real curls in the lamp arms, ribs on the dome, hooked bench ends and gaps between chain links. Fine wear belongs in the paint. Keep local creases distinct from the outline pass. The kiosk uses abstract paper shapes to suggest a street with a history without introducing readable slogans.

The first arrangement hid a wall lantern behind the kiosk and crossed a bench with the standard. Check negative space from the gameplay camera after placing even correctly proportioned props. The [34° line-up](../Environment/StreetProps/Views/StreetProps_34deg.png) answers the scale question. The [street view](../Environment/StreetProps/Views/Promenade.png) answers the composition question. The evening study uses four temporary lights. The [earlier E7 Play capture](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/level_design_01/gym_play_E7_dressed_front.jpg) records the installed props. Installation alone does not establish approval of either lighting study.

## Petal variation · Installed 15 December 2026

[White flowers at game scale](../Environment/Flower_Rollout/Views/After/GarlandGame.png) · [White petals close up](../Environment/Flower_Rollout/Views/After/White.png) · [Climbing roses](../Environment/Flower_Rollout/Views/After/Flower.png)

Mustafa approved the folded petals. Repeated spirals at one angle looked stamped. Give every head a stable rotation and mirror flag in mesh data. Match choices across LODs, separate near neighbours, and rotate the strokes independently of the outline. Cream heads use #937967. Keep petal lines in a darker local hue, never near-black. The [neighbour check](../Environment/Flower_Rollout/Checks/Neighbours.json) found 32 turns across 195 heads, 96 mirrored. Each nearest pair had opposite handedness and at least 101.25° separation in its assigned local angles. Foreshortening can make different angles look alike. Check the actual view before calling it varied.

## Urban flora V2 · Petal study · 15 December 2026

[Start at the game camera](../Environment/Flower_Proof/Review.html). On an 18 px bloom the angular light patches used to read as facets of a gem. A tapered curl with two broken wraps now suggests a cup. Keep the centre darker and use a thin lifted rim. Use crimson on red, rose on blush, warm brown on yellow and peach. Preserve the green leaves, veins, silhouette and wind.

The first closed loop looked stamped. A strong grazing-angle rim covered whole yellow petal tips in an oblique view. On the shallow five-lobed flowers let the perimeter in the mask do most of the work. On the fuller rose, add a restrained facing term from the smooth proxy normal. Look at [the side of the basket](../Environment/Flower_Proof/Views/Ochre_Proof.png) before judging the [red roses](../Environment/Flower_Proof/Views/Flower_Proof.png). At the smallest sizes the strokes can read together. These proof controls became the production defaults on 15 December.

## Urban flora V2 · 15 December 2026 · Installed in the Gym

Use [the later street](../Environment/Flower_Rollout/Views/After/Street.png) for the current petal finish. Judge the plant shapes against [E7 before the petal pass](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/urban_flora_v2/flora_v2_E7.png) and [the new tree and blossom scatters](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/urban_flora_v2/flora_v2_Blossoms.png). The open spaces around the canopy and the door arch survive the game grade. The tiny fallen petals are a subtle ground accent. The red coat is still the strongest red. Longer ivy and basket trails needed new floor clearance on the shelf. Correct only the display origins. Leave the actual wall mount at +72 cm for a sill and +260 cm for a hanging basket on the E7 pier.

The sight line through a plant matters. On [the rebuilt street](../Environment/UrbanFlora_V2/Audit.html#compare), follow the first tree fork up to the sky and look through the rose to the brick. V1 used solid centres, thin flowers and many small marks. In the installed rebuild, canes branch in depth, sprigs bend across those branches and petal cups carry the colour in profile. The tree has 17 clusters at three heights and 32 actual blossoms. [Crown study](../Environment/UrbanFlora_V2/Views/Canopy.png) · [mounted study](../Environment/UrbanFlora_V2/Views/Profile.png).

The new masked sheet uses thin olive #383D24 at the outside and broad fields of light inside. Keep the two-band transitions calm. Five large leaf designs cover the geometry. Reserve the sixth blossom drawing while all flowers are modelled. Transfer outward and upward normals per local cluster. A triangle-normal control beside a [two-direction hard light test](../Environment/UrbanFlora_V2/Audit.html#sun) catches patchy shading. Those close-ups are Blender studies. The untouched V1 scatter and Townhouse ivy keep their own materials.

Measure hanging tips from the timber as well as the pivot. The first 95 cm design dropped 49 cm below the box. Moving the crest and tip down one centimetre gives a 50 cm trail with 1 cm clearance over flat pavement. Inspect a ground-floor sill again if wind is added.

## Flowering streets V1 · 15 December · Superseded hero guidance

[The courtyard](../Environment/UrbanFlora/Views/Walk.png) tests the flower size beside the red coat. Check [the doorway](../Environment/UrbanFlora/Views/Frontage.png) for the timber, ironwork and air under the rose arch. The original V1 kit’s dark #1B1618 edge is baked into the leaves at Mustafa’s request for this kit. The settled adjustable olive rim on Townhouse ivy stays in use there.

The first tree had dark patches where the cards faced away from the sky, and the hedge showed a strip of flat core. Tilt the outer sprays across the surface, keep the core inside the skirt and normalize the ellipsoid gradient before adding the upward bias. Keep the two faces on the same outward normals in Unreal. [Compare the two-band test](../Environment/UrbanFlora/Audit.html#sun). The close test also caught a lower course under the sill and a stone relief disappearing on the far planter. Check reduced solid profiles against their decoration and inspect the underside of mounting brackets.

[Continue to technical checks and the Stage 3 boundary →](WORKFLOW.md)
