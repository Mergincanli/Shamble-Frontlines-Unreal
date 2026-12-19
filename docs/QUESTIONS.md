# Open questions

Last updated: 19 December 2026, 01:22 (Q68 to Q76 added from what Astra's chats delivered that night; notes under Q44, Q60, Q62 and Q66; before that 18 December, 22:30: Q66's background at 22:30; Q34 and Q55 brought up to date from the Gym pass, Q67 added, a note under Q17; Q66 brought up to date at 20:20; Q63 to Q66 added at 18:30 and 19:55; the rest is from 00:11).

Questions that need Mustafa's answer before work can go on, or that are worth talking through first. This is the one place for them.

**How this file works**

- Claude adds new questions at every repo update. A question keeps its number for good.
- When Mustafa brings an answer, it goes under its question with the date, and the question moves to "Answered". If the answer is a decision, it also gets a line in `DECISIONS.md`.
- If you are a chat talking these through with Mustafa: help him think, then give him the outcome as a short list with the question numbers ("Q14: ..."), so he can bring it back here.
- Numbers and colours are starting points that Mustafa tunes.

## Open

**For the walk of 19 December 2026**, most urgent first:
- **New, from the night's deliveries:** Q75 (where the Imperial soldier's implementation is), Q69 (install Runs 13 and 14), Q68 (which run the game uses), Q70 (fitted runs for every soldier?), Q71 to Q73 (the TYPE-69: whose weapon, its numbers, its name and carry), Q74 (the Imperial soldier's size, texture and detail level), Q76 (the ground kit).
- **Built, Mustafa's to pick:** Q34 (the Hornet's dip, by eye in the reach view), Q55 (how far the sounds carry, by ear on the sound range), Q67 (the wall join), Q65 (the gunner's elbows), Q64 (the gunner's camera while the hull turns), Q44 (the leap, built on 18 December).
- **From 18 December, still open:** Q59 (an unseen enemy's shots), Q60 (what comes after these two imports), Q61 (how the active reload feels), Q62 (the doc folders), Q63 (the camera limit on the Hornet), Q66 (where Astra's rules live).
- **Map 01 with 48 players:** Q37 and Q38, then Q58 (refinery or silo) and Q42.
- **The Leaper:** Q46 to Q49, Q29.
- **Not discussed yet:** Q55's reverb half, Q56, Q57.

### New on 19 December

**Q68. Which run does the conscript use: A, B, or each in its own moment?** Asked 19 December 2026.
- **Background:** Astra's Run 12 is in the live project with both carries. A, two hands with the stock dipping, is the default. B, the low one-hand carry with the body bowed, sits behind the checkbox Low Carry on the soldier's `ConscriptRun` component. Mustafa asked for B to look "like its trying to avoid shots".
- **The options:** (a) A always; (b) B always; (c) A as the normal run and B in a moment the game knows, such as a sprint or shots landing near him; (d) per unit type.
- **The advisor's lean:** (c), later. B reads as "under fire", so it is worth more as a signal than as the everyday run. Until the game has such a moment, keep A and try B by the checkbox.
- **Answer:** open.

**Q69. Do Runs 13 and 14 go into the game?** Asked 19 December 2026.
- **Background:** installed is Run 12. Run 13 fixes the feet in turns (a boot that slid 30.9 cm in one frame now moves 1.4 cm); Mustafa told Astra "Looks good". Run 14 keeps those turns and fixes B's straight stop (4.19 cm down to 0.03 cm) and waits for his review: `Run_14\Film\Catch\Review.html` on the PC. What they cost: in a hard turn the chest and rifle trail the cursor by 0.12 to 0.20 s; at B's stop the body shifts up to 12.75 cm over the supporting foot and back, and the free leg swings up fast for one frame (5.93 s in the film).
- **The advisor's lean:** watch the stop at 5.47 s and the leg at 5.93 s. If the leg does not bother him, Astra installs Run 14's component, which holds Run 13's turns, the way she installed Run 12: a zip of the old packages first and a change-log entry. A Lore check-in before that gives a point to go back to.
- **Answer:** open.

**Q70. Fitted runs with their own mesh: the route for every soldier, or for the conscript only?** Asked 19 December 2026.
- **Background:** the two runs work by swapping in a second mesh, `SKM_Conscript_Run`: 443 coat shapes and hands shaped for the two holds, about 187 MB before cooking, with one detail level. The swap back to the original mesh for aiming, strafing and jumping can show. The component acts on the conscript's meshes and the AMK-9 only, so the Imperial soldier and the TYPE-69 get the older shared animation. Astra did not measure crowds, network play or a packaged game, and the game is planned for 48 players.
- **The options:** (a) this route for every unit and weapon, each fitted by Astra; (b) the conscript only, and the others on shared animation; (c) measure first: 48 conscripts running in the Gym, in ms and memory, and the cooked size, then decide.
- **The advisor's lean:** (c). It is one short task, and it decides how much animation work every later unit costs. A fitted mesh with one detail level, times 48, is the number to see first.
- **Answer:** open.

**Q71. The TYPE-69: whose weapon is it, and how does a player get it?** Asked 19 December 2026.
- **Background:** the SMG is finished in Blender and prompted for Unreal, where it is tried through a test switch only. Decided on 15 December: first infantry keeps the same weapons in every faction, and a role reads the same from the high camera. Q51's answer named an SMG and a semi-automatic as later weapons. The buy terminal is not built.
- **The options:** (a) a second infantry role with the SMG, bought at the terminal, the same in every faction; (b) a second slot on every soldier; (c) a pickup or an upgrade.
- **The advisor's lean:** (a). The side magazine is what tells him apart from a rifleman at the game camera, and that is worth most when it marks a role.
- **Answer:** open.

**Q72. The TYPE-69's numbers?** Asked 19 December 2026.
- **Background:** the prompt builds placeholders: 30 rounds, a shot every 0.10 s (0.08 s as the other value: sounds exist for both, 600 and 750 rounds a minute), 10 damage, the rifle's range, no spread, fire only while aiming, firing ends a reload early, a reload of about 2.0 s with the active reload. With these the SMG does about 100 damage a second at any distance, against about 20 for the rifle (50 every 2.5 s), because nothing limits its reach yet.
- **To decide:** the rate; the damage; what limits its reach (a spread cone, damage that drops with distance, or a shorter range); firing from the hip or only while aiming; whether a magazine weapon gets the active reload; its reload sound, which does not exist yet (Q36's tool).
- **The advisor's lean:** 0.10 s, and a spread cone as the limit, because spread shows in the tracers and fits a comic look better than an invisible drop in damage. Fire only while aiming for now, as the rifle.
- **Answer:** open.

**Q73. The TYPE-69: its name in the game, and how he carries it?** Asked 19 December 2026.
- **Background:** the folder is `Weapons\TYPE-69` since 19 December; Astra's files and her plan still say "SMG", with no designation given. The rifle is carried with the butt at the right hip and the muzzle up past the left shoulder. The prompt shows the SMG that way next to one other carry.
- **To decide:** whether TYPE-69 is the name players see; and the carry.
- **The advisor's lean:** a carry of its own, lower and more level, so the two roles differ in outline at the game camera and not only by the magazine.
- **Answer:** open.

**Q74. The Imperial soldier in the game: his height, his texture size, his detail level?** Asked 19 December 2026.
- **Background:** he is 196 cm with the crest; the conscript is about 180. His maps are 4096; the rule is never below 2K, with small things at 2K. Astra's estimate is about 199 px at the game camera at 1080p, on LOD2 (3,952 triangles); in Mustafa's own Play view, where the conscript is about 250 px tall against 169, that is about 290 px, which her switches put on LOD1 (8,988). The prompt shows the sizes and levels side by side.
- **To decide, after the sheets:** 2048 or 4096; which level the game camera shows; and whether a taller Empire soldier is only looks, with the same capsule and hit heights as the conscript.
- **The advisor's lean:** 2048, the same capsule and hit heights for every faction, and the level picked by eye at his own view size.
- **Answer:** open.

**Q75. Where is the Imperial soldier's implementation?** Asked 19 December 2026.
- **Background:** Mustafa told Astra that another chat implemented the soldier, and her note records it. On 19 December, about 01:00, the project folder on the PC held no Imperial asset (`Content/Shamble/Characters` has `Shared` and `Soviets`), and Astra's own check found none. So that work is in another copy of the project, was not saved, or is a chat's own report.
- **Why it matters:** the import prompt reports what it finds first and stops if he is there. If the other chat's work exists somewhere, it should be the starting point, or be set aside on purpose.
- **Answer:** open.

**Q76. The ground kit: is revision 02 approved, and where does it go first?** Asked 19 December 2026.
- **Background:** Mustafa approved 95% of the first version; revision 02 made his four fixes and waits for his look (`Environment\GroundEdge\Review.html` on the PC). The kit is an isolated proof; its integration is Mustafa's own prompt. Not built in it: a Landscape material, a scatter graph, splines. Its readability study used the old Empire purple `#7B2FD6`, not the plum `#993486`.
- **To decide:** approve revision 02; the first place for it, a row in the Gym or Map 01's ground (a rebuild of Map 01 deletes its `Map01` folders); Landscape or ground meshes; the "Dual scale turf" switch on big fields, which costs a second texture sample.
- **The advisor's lean:** the Gym first: the nine surfaces as a museum row and one 12 m verge under the game's own grade, with a conscript and an Imperial soldier on each surface. Then Map 01.
- **Answer:** open.

### New on 18 December

**Q59. Do you see an unseen enemy's shots?** Asked 18 December 2026.
- **Background:** the vision rule of 14 December says shots and sounds are never hidden, as in the browser game. On 17 December the Unreal Assistant made a hidden soldier's rifle hide with him, and with it his tracer and hit marks. It flagged this itself as a decision for later: nothing shoots at the player yet.
- **The options:** (a) shots always show, as decided: a tracer from out of sight points back at the shooter, so firing gives you away; (b) as built now: only the sound tells you; (c) in between: the hit marks and the part of the tracer inside your sight show, the rest doesn't.
- **The advisor's lean:** (a). Firing should give you away, and dying to a shooter you can neither see nor trace feels unfair in a game where walls hide everyone.
- **Answer:** open.

**Q60. Which big task comes next?** Asked 18 December 2026.
- **Background:** after the fixes of 17 December the Unreal Assistant is "ready for the big task". As far as its reports show, waiting are: the Leaper's Part 3 (the gunner seen and shot, the leap with two ways to aim; the go of 16 December), now on the shared seat system of 17 December; the gym pass (the museum, the sound range, the Hornet gun's reach view); the vision change for lower buildings (Q32); and the buy terminal, the first slice of the loop.
- **The advisor's lean:** the Leaper's Part 3, with the shared seat built first: `BPI_Vehicle` is in, and Q43 and Q44 wait on it. Its go needs an update for the shared seat and for E now going through the soldier; the advisor writes that after the walk.
- **19 December 2026:** events answered most of this. The project's change log has the Leaper's Part 3 (18 December, 15:47), the vision change (20:35) and the gym pass (21:58) as done. Left from the list: the buy terminal. Mustafa's next two are the Imperial soldier and the TYPE-69 in Unreal (00:56). What follows them is the open part: the buy terminal, teams (the Imperial soldier is not an enemy until teams exist), or the ground on Map 01.
- **Answer:** open.

**Q61. How does the active reload feel?** Asked 18 December 2026.
- **Background:** built 16 December, 15:50: one round, the bar at the bottom left, a sweet spot from 70 to 75% of the bar (1.52 to 1.63 s). From shot to ready: 2.5 s with no press, 2.0 s with a perfect press, 3.5 s after a miss.
- **Four points from the Unreal Assistant's report:**
  - The window is about 0.11 s wide. If it's too tight, `SweetSpotEnd` widens it.
  - A miss slows the rest of the reload, as Mustafa described, so the round goes in late too. Gears of War jams the gun instead: a pause, then the rest at normal speed.
  - Out of a vehicle with an empty rifle, it doesn't reload on its own; R starts it. Should it reload by itself, like after a shot?
  - The sounds don't speed up: after a perfect press the round's sound is still playing when the bolt closes.
- **Answer:** open.

**Q62. Are the doc folders final?** Asked 18 December 2026.
- **Background:** the project's docs are sorted into topic folders, with `Camera/` and `Controls/` from Mustafa's own move and `Astra/` for her 32 saved prompts. The Unreal Assistant asks whether `Camera/`, `Controls/` and `Astra/` are final, and where Astra's two new prompts of 16 December go: to `D:\ChetGTP\outputs\Docs\Blender Modeler V1`, where Mustafa pointed it, or to `docs/Astra/prompts/` with the other 32. It also made `/Game/Shamble/Vehicles/Shared` for `BPI_Vehicle`, on the pattern of `Characters/Shared`.
- **The advisor's lean:** keep the folders. Astra's two prompts go to `docs/Astra/prompts/`, so every prompt to her is in one place; her learnings stay in Blender Modeler V1. `Vehicles/Shared` is fine.
- **19 December 2026:** `Blender Modeler V1` is gone: Astra's notes sit directly in `D:\ChetGTP\outputs\Docs`, and Mustafa's prompt to her that night names that folder as where chats write their documentation. Her newer prompts are in the project's `docs/prompts/`, next to the Unreal Assistant's, not in `docs/Astra/prompts/`.
- **Answer:** open.
**Q63. Does the Hornet get the camera's turn limit too?** Asked 18 December 2026.
- **Background:** decided on 18 December: at the Leaper's gun the camera turns only as far as the gun can, 60° to each side of the hull's front. The Hornet's gun has the same arc, but its driver steers and shoots from one seat. The prompt of 18 December switches the limit on for the Leaper's gunner seat only and builds it so any gun seat can use it.
- **The lean here:** not on the Hornet. A driver has to look where he drives, and his arc swings with every steering move.
- **Answer:** open.

**Q64. The gunner's camera while the hull turns: hold its direction, or turn with the hull?** Asked 18 December 2026.
- **Background:** the gun's arc turns with the hull. The prompt of 18 December builds both behind one switch: (a) the camera keeps its direction in the world until an edge of the arc reaches it and carries it along, the default; (b) the camera keeps its angle to the hull and turns with it.
- **The lean here:** (a): a steadier picture for aiming while the driver turns. Feel both in Play.
- **18 December, 19:23 (reported):** built behind `bGunCameraTurnsWithHull` on the Leaper (Tuning → Seat), off by default, which is (a). With it off and the hull turning 97° away, the camera's direction in the world moved 0.0°; with it on the camera stayed at +60.0° to the hull. The Unreal Assistant recommends (a) too, from the numbers. To try (b): select `Leaper_Test`, Details → Tuning → Seat.
- **Answer:** open, until Mustafa has played both.

**Q65. The gunner's arms: back at the backrest, or sitting forward?** Asked 18 December 2026.
- **Background:** Part A of the pose puts his palms on the grips and his back at the backrest. His elbows then open to 117°, where the pose sheet shows about 90°, because the grips are 46 cm in front of his shoulders. `PelvisFromBackCm` about 21 brings him 8 cm forward: elbows about 90°, his back off the backrest.
- **The lean here:** look at the game camera first. From there a 27° difference at the elbow is a few pixels; if it reads fine, keep the backrest. Part B's go asks for both side by side.
- **Answer:** open.

**Q66. Where do Astra's rules live: on GitHub or on the PC?** Asked 18 December 2026.
- **Background:** some of Astra's chats run in the cloud (the Imperial soldier's does) and can't read `D:\ChetGTP\outputs\AGENTS.md`. Mustafa wants the file on GitHub (decision of 18 December). `ART_DIRECTION.md` here was refreshed from the PC on 18 December, 20:05 and again at 22:25. On 18 December, 20:10, Mustafa also picked the handover notes it tells Astra to read first (`Docs\Blender Modeler V1`) and her two skills (`.agents\skills`) for GitHub: they are in `astra/` and in `.agents/skills/` at the top of the repo. Astra's chats on the PC change those notes almost daily (on 18 December at 19:49, 20:04, 21:49 and 22:06), and the rules file changed that evening too. The third skill, `animation-tech-artist`, joined at 22:25, and the notes were refreshed with it.
- **The lean here:** for the rules, one master on GitHub, as `docs/ART_DIRECTION.md`, with a pointer in the repo's own `AGENTS.md`; the PC's copy is refreshed from it whenever it changes. For the handover notes and the skills the PC stays the master, because Astra's chats there write them; the copies here are refreshed when Mustafa asks or when a cloud chat needs the newest entries.
- **19 December 2026:** the copies aged again within hours. At 00:50 the rules file and all three notes changed on the PC and the notes moved up one folder; they were copied again at 01:01. At 00:47 another project thread had copied the Imperial soldier's skill additions here on its own (pull request 18). Two threads keeping the same copies fresh by hand will collide sooner or later: one owner for the refresh, or a line in Astra's rules that she says so when she changes these files, would help.
- **Answer:** open.

**Q67. The wall join: how does the change of shade on the cap go away?** Asked 18 December 2026.
- **Background:** the Gym pass looked at the join between two kit pieces. The colour step on the cap is the kit material's `Variation Brightness`, which differs per piece. At the game camera the step on the stone cap is 1.5% on the bare pair (0.2% with the variation at 0) and 4.8% on the pair with a pilaster (0.6%). These pairs are mild: the step belongs to the place and can reach 14% elsewhere. The pilaster hides the joint line, but not the change of shade. Nothing was changed.
- **The options:** (a) one variation per building, which needs a change in both kit materials; (b) variation 0; (c) a smaller variation such as 0.02; (d) leave it and always use the pilaster.
- **The advisor's lean:** (a). Q25's answer for colour was variety per building and not per piece, and this does the same for brightness: houses still differ from each other, and the step inside a house is gone. It is the larger change, so it fits the colour-per-building task. Until then (c) is one number.
- **Answer:** open.

### Map 01 and the loop

**Q37. Is Map 01's scale right?** Asked 16 December 2026.
- **Background:** the blockout is built. From start C it is 20.4 s to the foot of the nearest centre ramp and 43.6 s to start A, at 6.3 m/s; the map is about 370 m across. A rebuild at another scale is one number in the script, but anything placed by hand won't move with it.
- **The advisor's lean:** walk it before dressing it.
- **16 December (walk):** waits for the engine. Mustafa walks it in Unreal first; if it feels right there, it stays.
- **17 December:** three teams of 16 were decided, so the map has to hold 48 players. The Unreal Assistant's docs of 17 December say Mustafa has started dressing the level, so the walk in Unreal may have settled this.
- **Answer:** open.

**Q38. How high are the centre and the hills?** Asked 16 December 2026.
- **Background:** both 3.5 m (one storey), with ramps of 15°. A higher centre would command the bases more.
- **16 December (walk):** waits for the same walk. 3.5 m stays for now.
- **17 December:** see Q37: dressing has started.
- **Answer:** open.

**Q58. Does the base keep a refinery, or become a silo?** Asked 16 December 2026.
- **Background:** on the walk Mustafa wasn't sure about a Renegade-style refinery. The idea: a big silo that gives the team passive income about every second; destroy it and that team loses the bonus. Harvesters earn at their spots either way (`DECISIONS.md`, 16 December).
- **Also waits on it:** where the vehicle factory finally goes (Q40).
- **Answer:** open.

**Q42. Which way does the camera face at the start?** Asked 16 December 2026.
- **Background:** for the browser game it was decided (2 December) that each base sets the camera's starting turn so the team faces the centre. In Unreal the camera has one turn for every level (`TurnDeg` −64 in `DA_ShambleCamera`). From start C the centre shows about 60° off straight up; −3.6 would put it straight up, in every level.
- **Options:** a starting turn per base or per level (a camera change); −3.6 for all levels; leave it.
- **Answer:** open.

### The Leaper (before Part 3 runs)

**Q44. The leap's controls and numbers?** Asked 16 December 2026.
- **Background:** Part 3's starting points: hold Space to aim a landing circle at the cursor, 5 to 20 m away, release to leap; about 1 s in the air, 5 m high; cooldown 12 s; soldiers within 6 m knocked down for 2.5 s; the Leaper can't move for about 0.5 s after it lands.
- **16 December (walk):** not answered. Holding Space didn't leap, because the leap isn't built yet: Part 3 hadn't run (the Unreal Assistant's change log stops at Map 01, 12:10).
- **The camera catch:** the screen shows about 20 m up but only about 9 m to each side and 2 to 3 m below the soldier, so a 20 m leap only fits upward. The Part 3 go of 16 December builds two aiming modes behind a switch: the camera slides toward the circle, or the circle stops at the edge of the screen.
- **Answer:** open.
- **19 December 2026:** built. The project's change log has "The Leaper, Part 3: two seats, the gun, the leap, the knock-down" on 18 December, 15:47. Its numbers are in the project's `Vehicles/LEAPER.md`, which was not read here. Mustafa's to try and tune.

**Q46. Leaper speed over rubble?** Asked 16 December 2026.
- **Background:** at 6 m/s its feet slide up to 7 cm on rubble; at 5 m/s it is clean everywhere.
- **Options:** keep 6 m/s; slow it on uneven ground; faster legs.
- **Answer:** open.

**Q47. A trace channel for shots?** Asked 16 December 2026.
- **Background:** "the legs block shots only" needs a channel for shots, apart from sight. That is a project setting, and it matters for every weapon. Until then the legs block sight too.
- **17 December:** with the gunner's shield (Q43), one channel for shots and sight means the shield also blocks sight. The Part 3 go works around it: a seated gunner shows and hides with his Leaper.
- **Answer:** open.

**Q48. How high can the Leaper step?** Asked 16 December 2026.
- **Background:** `MaxStepUpCm` is 110: a 1 m ledge lets it through, 1.1 m stops it.
- **Answer:** open.

**Q49. Re-import the Leaper so its root bone has scale 1?** Asked 16 December 2026.
- **Background:** since the import the root has a scale of 100. It works; only things attached to its bones must allow for it. A re-import fixes it, as on the Hornet, but touches every Leaper asset.
- **Answer:** open.

### The AMK-9: sound and reload

**Q55. How far do sounds carry, and whose room do you hear?** Asked 16 December 2026.
- **Background:** shots carry to 250 m (most of the map), reloads to 30 m. Unreal puts the reverb of the room you stand in on everything you hear, so inside a house an enemy's shot in the street gets that room's reverb too. A reverb per shot is possible, as a later step.
- **Answered in part, 16 December 2026, after the walk:** shots at full volume to 15 m and heard to 130 m (was 250 m); reloads heard to 30 m. Mustafa picked these on the voice chat's sound map of Map 01 (his screenshots of 14:53).
- **What the map showed:** only 16% of the 30 m reload ring is on screen, so most reloads you hear, you can't see. With Unreal's natural falloff the far end of each ring is very quiet: a reload 20 m away is about −38 dB, a shot 100 m away about −44 dB.
- **Prompted** 16 December: the 130 m reach in the AMK-9 pass, and a sound range in the gym pass.
- **18 December (Gym pass, reported):** the sound range is built in the Gym: posts at 15, 30, 60, 90, 130 and 150 m from a start mark on the east edge. Keys 1 to 6 play one post, 0 plays all, 9 drops a post where you point and 7 plays it; Map 01 has a drop-only post beside Start_C. Worked out from the attenuation, not heard: the shot is 0.0 dB at 15 m, −7.8 at 30 m, −23.5 at 60 m, −39.1 at 90 m and silent at 130 m; the reload is −26.7 dB at 15 m and silent from 30 m.
- **Answer:** open for the second half, whose room's reverb you hear (not discussed). The first half is now Mustafa's to check by ear on the range: whether the sounds carry as far as he wants.

### The menu and graphics quality

**Q56. How should graphics quality lower the textures?** Asked 16 December 2026.
- **Background:** the menu works, but the rule (4K to 2K below High, never under 2K) can't be a scalability setting.
- **Options:** (a) a device profile the menu switches (no C++, a second config file); (b) C++; (c) per-texture limits, the same on every level.
- **Answer:** open.

**Q57. Detail-level caps in a shipped game?** Asked 16 December 2026.
- **Background:** the menu caps the detail levels with `r.ForceLOD`, which exists in the editor and test builds but not in a shipped (Shipping) build.
- **Options:** a minimum detail level per quality level on each mesh; or C++.
- **Answer:** open.

### Gameplay

**Q34. How far does the Hornet's gun dip: 17.5° or 25°?** Asked 15 December 2026.
- **Background:** decided on 13 December (Q19): 25° down and 40° up, with Astra changing the mount where the model can't do it. Astra's model clears 17.5° down; at 20° the full-detail mesh clips, and its 25° version squeezed the side inset at game size. In Unreal the limit is 17.5° (`GunDownLimitDeg` on `BP_Hornet`).
- **Options:** keep 17.5°; or Astra reworks the mount for 25°.
- **16 December (walk):** parked. Degrees are hard to picture, so Mustafa wants a debug view first: while he holds right mouse, the gun's reach, green where it can hit and red where it can't. Then he tunes it by eye. Prompted in the gym pass.
- **The advisor's note:** on flat ground the dip hardly matters: 17.5° already reaches a standing soldier's chest from about 1.7 m. Below a 3.5 m ledge, Map 01's height, it does: the gun misses everyone closer than about 13 m at 17.5°, and about 9 m at 25°.
- **18 December, 21:45 (Gym pass, reported):** the view is built. While he rides and holds right mouse, the aim line is green where the gun can hit and red where it can't, with the reason on screen, and the ground out to 30 m shows green and red 2 m squares for a standing soldier. G switches the view; Page Down and Page Up change the lowest dip between 10° and 30° for that Play session. Measured: at 17.5° flat ground is reached from 4.20 m from the Hornet's middle, and below the 3.5 m block from 13.6 m out from its edge; at 25° from 3.25 m and 9.0 m. A block and a ramp stand about 12 m south-west of the vehicle spot. Not looked at: the gun clipping into its mount past about 20°, which is where Astra's model clips.
- **Answer:** open. It is Mustafa's to pick by eye now.

**Q29. Does the Leaper's driver get a gun of his own?** Asked 14 December 2026.
- **Background:** the driver is the playmaker: his leap knocks infantry down and gives the gunner his window (`DECISIONS.md`, 14 December).
- **16 December (walk):** not discussed. "No second player means no gunner" (Q43) suggests no.
- **Answer:** open.

## Answered

Newest on top.

The answers below are from the voice walk of Wednesday 16 December 2026, from about 12:30, wrapped up at 14:50, in the order discussed.

**Q39. Who owns the centre harvester spots?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** all three are open to every team. The browser game's prices carry over: a team's first harvester is free, the second costs 1,000, and each one after that 500 more.
- **Chip-in, split by purpose:**
  - **Repair bots stay local:** stand in that building, walk to the bot and press E. The browser game's rules carry over: 300 each, half a player's repair speed, at most 4 per building, a 3 s hold at the core, E to buy alone or T for a team hologram, 50 at a time, repair pay split by share.
  - **Harvesters take chip-in from anywhere:** a small pop-up at the edge of the screen ("Harvester: 400 of 1,000. Hold to chip in 50"), never on E. The key is F5 in the finished game and Y while building, because F5 is an editor view mode. In his words: "You don't want to walk all the way back just to press E to chip in." This changes the browser game's "no chip-in for harvesters".
- **In the blockout** the three centre spots are still tagged as each base's third (`Spot_A_Third` and so on). Retag them at the next rebuild.

**Q40. Which $ pad is the vehicle factory?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** as built. The $ pad is the refinery ("REF" on the sketch), and the car icon marks the vehicle factory. Where the factory finally goes waits on the refinery itself, now Q58.
- **Harvesters earn at the green spots,** as in the browser game: each deploys a station (a dig site and a deposit) and shuttles between them, paying about every 30 s, never driving back to base. Mustafa thinks this beats driving back to base. It needs a playtest.
- **Rebuilds:** if a harvester survives but its station is destroyed, a player redeploys it on the spot (the browser rule). A destroyed deposit costs half the harvester's price to rebuild (the browser game: the full price).
- **The first harvester is always free,** its building and rebuilding included: the comeback floor for a team that's being crushed.

**Q41. What is the white square at the top arm's tip?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** nothing. It's probably a glitch or a mark on the sketch, so ignore it. The map is symmetrical, so every arm tip is the same, as built (cover).

**Q50. What is AMK9-Shot-Short for?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** as built: the long shot plays outside, the short one inside.

**Q51. How big is the magazine?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** one round. The AMK-9 is a heavy long-range bolt-action rifle; 5 was only for testing. Other weapons come later (another rifle, an SMG, a semi-automatic), each with its own model and shot sounds.

**Q52. How does the active reload work with round-by-round loading?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** a mini-game in the style of Gears of War:
  - The bar sits at the bottom left by the ammo counter, and can be switched off.
  - A yellow sweet spot at about 70 to 75% of the bar. Press R again in time and the bar finishes almost at once.
  - A miss makes the bar flash red and shake for about a second. It then keeps filling more slowly, adding about 1 s. No jam. This changes the browser game's "a miss is a normal reload".
  - Parked: a half circle under the crosshair, in step with the bar, as an option to keep clutter down.
- **Checked by the advisor,** since Mustafa guessed the reload at 2.5 to 3 s: with one round, the reload as built takes 2.17 s and starts 0.3 s after the shot, so about 2.5 s from shot to ready. A perfect press makes that about 2.0 s; a miss about 3.5 s, the browser AMK's old reload.
- **Prompted** 16 December: the AMK-9 pass (one round, the bar, the 130 m reach).

**Q53. The bolt sounds after every shot?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** keep them. It's a bolt-action: round in, clack-clack, ready. With one round they come in the reload.

**Q54. Firing during a reload?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** this falls away with one round. With a round in, R does nothing; firing when empty does nothing, perhaps with a dry click (no sound file yet). The question comes back with the SMG and the semi-automatic.

**Q43. The gunner: seen in his seat, or hidden?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** seen, and he can be shot. His shield has its own collision and really blocks shots from the front.
- **The driver** sits inside the hull and can't be hit directly. When the Leaper is destroyed, he dies with it.
- **No second player means no gunner.** That's its main weakness, and it makes the Leaper a team vehicle.
- **Prompted** 16 December: the go for Part 3, with the gunner seen.

**Q45. Leaper health, and the landing as its weak moment?** Asked 16 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** no extra damage on landing. The Leaper turned out bigger than planned, more a medium vehicle than a light one, and it shouldn't grow any further.
- **Health** sits between the Hornet's and the Hammer's, tuned by playing. None of the three has a number yet.
- **Its weak points:** the exposed gunner, and no gunner when it's driven alone.

**Q32. Does a lower building between you and an enemy on a higher roof hide him?** Asked 14 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** yes. If the eye line is blocked, he isn't seen, so a lower building between you and him hides him. The rule of 14 December stays: the floor, roof or ledge either of you stands on never hides him. Only buildings in between block. This was the advisor's option.
- **Prompted** 16 December: the vision change. It replaces the built path straight up and then level across.

**Q33. Which of the Hornet's looks stay?** Asked 15 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** the look passes as built. It's distinct and Mustafa likes it, more than the Leaper for now; the Leaper may get a tweak later.
- **Which detail level shows:** LOD1 at the game camera (screen size about 0.46, also while holding right mouse; `unreal-project/HORNET.md`).

**Q07. How does the comic filter treat units with painted lines?** Asked 13 December 2026. Answered 16 December 2026, on the walk.
- **Answer** (with Q33): no ink change asked. The Hornet keeps stencil 2, the value in use for characters and vehicles.

**Q35. Headshot replay panels: the details.** Asked 15 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** fine as set on 15 December: top right by default, full or about half size, at most two on screen.

**Q36. Which tool makes the sound effects?** Asked 15 December 2026. Answered 16 December 2026, on the walk.
- **Answer:** closed: there's no tool to pick. Mustafa tries different sources and hands over the files.

**Q31. Does "never below 2K" also go for the Hornet?** Asked 14 December 2026. Answered 15 December 2026, about 13:05, in a voice call.
- **Answer:** yes, and the rule is general now: never below 2K in the game, which doesn't mean everything at 2K. Foliage and flora at 2K, because they are small and far away; big things such as tanks and buildings at 4K. Quality settings may later drop 4K to 2K below High, never lower.
- **The Hornet** keeps 2048 for now. At its import, 2048 and 1024 looked the same at the game camera.

**Q28. Seeing inside buildings: a circle mask, or whole outer walls?** Asked 14 December 2026. Answered 14 December 2026, evening, from Mustafa's browser mock-up.
- **Answer:** the near outer walls of his floor drop to a cut height 30 cm above the ground-floor sill, the floors above and the roof hide, and a 250 cm circle opens anything else between the camera and him. No transparency. The full rules are in `DECISIONS.md` and `unreal-project/SEE_THROUGH.md`.
- **Fixed on 15 December, after the first test:** the circle only cuts what stands nearer the camera than he does, outer walls only drop, and the cursor skips everything hidden or cut away.

**Q30. Which roof colour?** Asked 14 December 2026. Answered 14 December 2026, before 16:04.
- **Answer:** proof A, the green #75988A with sharper seams, rust streaks and darker edges. The Unreal Assistant applied it at 16:04 (`unreal-project/CHANGELOG.md`).

**Q27. Which texture size does the Leaper get in Unreal?** Asked 14 December 2026. Answered 14 December 2026, 15:43.
- **Answer:** 4K or 2K, never 1K. Mustafa compared the three sizes on Astra's review page and found 1K too ugly. Astra keeps its masters at 4096 and recommends 2048 for the Leaper.
- **Astra's numbers:** on the hull, 2.07 texels per cm at 4096, 1.03 at 2048 and 0.52 at 1024. At 1024 the main bolt rows survive, but the front right hub bolts lose about half their contrast and fine scratches fade.
- **Follow-up:** whether this also goes for the Hornet is Q31.

The six answers below are from the voice walk of Monday 14 December 2026, wrapped up at 15:13.

**Q26. Leaper (was Sickle): the choices after stage 1.** Asked 14 December 2026. Answered 14 December 2026: a, b and d at 01:07, c on the walk.
- **a. Footprint:** 6.50 m between the planted tips. The blades and the landing reach about 7.5 m, the leap 8.25 m. Streets where it should go are about 10 m wide; narrower lanes stay infantry-only. A starting point for level design.
- **b. Leg travel:** upper legs 46° up and 38° down, blades from 10° folded in to 50° out, so the hull can lean 15° in any direction with all four feet planted.
- **c. Rear:** the gunner gets a forward arc of 120° in total, 60° to each side, set in Unreal when the Leaper is built there. The gun sits behind its shield, so it is manned facing forward. The gun only clipped the exhausts over the back corners (136° to 153° and 207° to 224° from the front), which a 120° arc never reaches, so the clash is gone. The stacks still come down about 10%, for the look, and stay one of the five shapes to keep.
- **d. Name and budget:** Leaper everywhere, files and assets included, with no spaces (`Leaper_GAME.blend`, `SK_Leaper`). Triangle ceilings 32,000 / 16,000 / 7,200 / 2,800.

**Q25. How much may kit pieces differ in colour?** Asked 14 December 2026. Answered 14 December 2026, at 01:33 and on the walk.
- **Answer:** one red for all brick. The hue shift per piece is off since 14:27 (Unreal Assistant): sunlit brick on House B now runs from 12.8 to 14.3 degrees, against 11.7 to 21.3 before. The brightness shift stays.
- **Variety:** still wanted, with no street of identical houses, but per building, not per piece. The per-piece tint gave one house a red wall next to an orange one. The plan: one kit material with a material instance per colour (the red as now, the orange from the old variation, more later), the same colour on every piece of a house, and Mustafa plugs colours in himself. No recoloured meshes.

**Q24. Which brick depth?** Asked 14 December 2026. Answered on the walk of 14 December 2026.
- **Answer:** the plinth only: a base band of real geometry along the foot of the wall. No ledge between floors, no single raised bricks, no normal map (version C). The bricks stay flat and painted.
- **Advisor's suggestion for the Astra pass, not discussed:** a separate plinth strip (a bay piece, a piece with a door gap, corner pieces) may be cheaper than new versions of every ground-floor wall.

**Q18. How high is a ledge the soldier can get over?** Asked 13 December 2026. Answered on the walk of 14 December 2026.
- **Answer:** ledges up to about 1 m, matched to the sill of the ground-floor windows (usually 90 cm to 1 m). Players can climb in through ground-floor windows, so every ground-floor window becomes a way in. Steps up to 45 cm, which Unreal walks up by default.
- **Checked 14 December** (the see-through build): the ground-floor sill is at 95 cm. The upper floors' sills were not measured.

**Q11. Should the prompts that worked be saved in this repo?** Asked 13 December 2026. Answered on the walk of 14 December 2026.
- **Answer:** yes, under `prompts/`, each with two lines on what it produced. A prompt counts as good when Mustafa says "good job" or "well done" about its result: a soft signal for the chats, not a hard rule.

**Q10. May this repo hold small images?** Asked 13 December 2026. Answered on the walk of 14 December 2026.
- **Answer:** no, text only. Visual examples go into presentation material instead. This can change later: GitHub holds small pictures, and big files need Git LFS.

**Q16. Does the hatching come back?** Asked 13 December 2026. Answered 14 December 2026, 01:07.
- **Answer:** no. It stays as it is now, with no hatching at the game camera. Mustafa finds the look more artistic without it.

**Q17. How heavy is the outline on units?** Asked 13 December 2026. Answered 14 December 2026, 01:07.
- **Answer:** no heavier outline. The 3 px line stays; the heavier version looked uglier.
- **18 December 2026:** for the weapon, Mustafa wants the line on its underside thinner, so the rifle reads (decision of that day). The soldier's own line was not part of that ask.
- **Ties in with:** Q07, still open.

**Q15. How do open doors and windows read as a way in?** Asked 13 December 2026. Answered 14 December 2026, 01:07.
- **Answer:** yes: a darker, cooler interior behind open doors and windows. Floor boards that run into the house are a possible extra.

**Q14. How does the soldier stand out from the brick?** Asked 13 December 2026. Answered 14 December 2026, 01:07.
- **Answer:** leave the brick as it is. Its lighter bricks already make the soldier easier to see. Other colour variants of these buildings will be tried later.
- **Follow-up:** Astra's `AGENTS.md` said "Keep environmental reds, blues and violets muted and light". That was never Mustafa's decision. It comes out, and the Townhouse brick as it is now becomes the reference for every brick kit (Astra prompt of 14 December).

**Q23. Does the rifle go into Unreal straight from the web game's file?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** through Astra. It rebuilt the web game's model as a game-ready static mesh with four detail levels, and that is what went into Unreal.

**Q20. What is in version one of the first gun?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** the AMK-9 rifle, built by the Unreal Assistant with these starting points: fire only while aiming, one shot per 1.2 s, instant hit with a tracer and a hit mark, the aim point raised 120 cm on floors, 50 damage against a 100-health dummy. No ammo, reload, spread or recoil yet.
- **Later steps, listed and not built:** ammo and reload, spread and recoil, muzzle flash, the comic sound word, a moving bolt, a visible bullet, a weapon collision channel.

**Q22. What is the foliage look?** Asked 13 December 2026 (as "Is this the foliage rule you mean?"). Answered 13 December 2026, 20:39. **SETTLED.**
- **Answer:** the foliage look is final. Mustafa compared versions with Astra from the game camera, also at reduced texture sizes, and chose:
  - Vegetation gets no engine-drawn ink outline.
  - Leaves and foliage sprites may carry a painted edge in a deep green-brown, never near-black. The colour is #383D24.
  - The edge is about 1.3 cm wide in the world, about 1.5 px at the game camera.
  - Ground moss uses the upright leafy cards from the earlier proof.
  - The five rebuilt vine overlays keep their solid shapes and their look.
- **Why:** the green-brown edge gives the richer, lusher comic look, and the foliage still stays apart from units and buildings.
- **Status:** do not reopen this unless Mustafa asks for a change. Astra handles the production work. Astra's `AGENTS.md` already has the rule.
- **Proof pictures:** `D:\ChetGTP\outputs\Environment\Foliage_Proof`, the chosen version in its `GreenBrown` folder.

**Q02. Should the foliage colour move to the world palette?** Asked 13 December 2026. Closed 13 December 2026.
- **Closed by the foliage decision (Q22):** the chosen look is final and the proof left the leaf colours unchanged, so the greens stay as they are. Mustafa did not answer this one separately. The world palette's foliage entry (#7A9A62) still differs from the leaves (about #6F833C).

**Q21. Does motion matching fit the movement feel?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** only one way to find out. Bring the Game Animation Sample in and judge by feel.

**Q19. How far does the Hornet's gun tilt, and how many barrels does it have?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** go with the brainstorm's answer: the gun tilts about 65° up and down, tunable. Astra checks the model and changes the mount where needed. Claude reads 65° as the total, starting at 25° down and 40° up.
- **Barrels:** the artwork and the model both have ten, so ten stay for now. The "6 to 8" in the brainstorm answer does not match the artwork.

The answers below are from the voice brainstorm of Sunday 13 December 2026, about 17:40 to 19:20.

**Q13. Should ruins match their buildings?** Asked and answered 13 December 2026.
- **Answer:** yes. Ruins use the same brick and material as their building type, and every building type gets its own ruin pieces. Loose rubble may share shapes and swap materials per kit.

**Q12. Can players climb broken walls?** Asked and answered 13 December 2026.
- **Answer:** yes, and vaulting comes later. The visual rule: a climbable break reads as a rubble slope or as steps at vault height. Every other break is jagged and irregular. The vault height still has to be set (Q18).

**Q09. Does Shamble Frontlines move to Unreal or stay in the browser?** Pending since 12 December 2026. Answered 13 December 2026.
- **Answer:** both, as separate games developed in parallel. The Unreal version does not replace the browser game for now, and the browser game is being rewritten in Rust. Mustafa builds the Unreal version hands-on, with Astra for Blender assets and the Unreal Assistant.

**Q08. Motion blur off?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** off.
- **Done:** switched off in the project the same evening, about 19:44.

**Q06. Who makes the detail levels for units?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** if the 3,996-triangle level looks the same as the 17,728 one in Unreal, it becomes the main model and Unreal generates anything lighter. Confirm side by side at the import. Cap the Hornet's textures at 1024.

**Q05. Does the Hornet read as Empire from the game camera?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** Mustafa thinks cream plus plum reads as Empire. The import's captures next to the conscript have to confirm it.

**Q04. Is the Hornet the right size, and should it show a pilot?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** keep the current size and width. The soldier disappears into the Hornet when he gets in and reappears when he gets out, as in Renegade and Battlefield, so the hull needs no room for a body. A hatch or viewing slit stays optional.

**Q03. Does the Hornet's gun turn separately from the wheel?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** a turret with a limited arc. Left and right about 45 to 60° each side, so it can't drive away while shooting backwards. Up and down about 65°, maybe more, tunable (see Q19).
- **Fire:** normal fire is a shotgun shell from the barrel holes, spreading vertically. Holding fire charges a beam, which is in the first version.
- **Driving:** like the web game's one-wheeler. It leans forward when driving forward and back when reversing, goofy but light. The lean is an animated spring on the chassis bone, not physics.

**Q01. Do leaves get a dark rim?** Asked 13 December 2026. Answered 13 December 2026.
- **Answer:** yes, as painted dark edges on the leaves in a deep green-brown, never near-black. The engine draws no ink lines on foliage. The rule becomes: "no engine ink on vegetation; painted dark edges allowed". Astra's proof shows the deep green-brown version before the roll-out.
- **Final details:** see Q22, settled the same evening.
