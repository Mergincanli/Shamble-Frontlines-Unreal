# Open questions

Last updated: 16 December 2026, 12:30.

Questions that need Mustafa's answer before work can go on, or that are worth talking through first. This is the one place for them.

**How this file works**

- Claude adds new questions at every repo update. A question keeps its number for good.
- When Mustafa brings an answer, it goes under its question with the date, and the question moves to "Answered". If the answer is a decision, it also gets a line in `DECISIONS.md`.
- If you are a chat talking these through with Mustafa: help him think, then give him the outcome as a short list with the question numbers ("Q14: ..."), so he can bring it back here.
- Numbers and colours are starting points that Mustafa tunes.

## Open

New on 16 December 2026 (Q37 to Q57), most urgent first. The work they come from is in `unreal-project/MAP01.md`, `LEAPER.md`, `WEAPON_AMK9_SOUND.md` and `MENU.md`.

### Map 01 (before Mustafa dresses it)

**Q37. Is Map 01's scale right?** Asked 16 December 2026.
- **Background:** the blockout is built. From start C it is 20.4 s to the foot of the nearest centre ramp and 43.6 s to start A, at 6.3 m/s; the map is about 370 m across. A rebuild at another scale is one number in the script, but anything placed by hand won't move with it.
- **The advisor's lean:** walk it before dressing it.
- **Answer:** open.

**Q38. How high are the centre and the hills?** Asked 16 December 2026.
- **Background:** both 3.5 m (one storey), with ramps of 15°. A higher centre would command the bases more.
- **Answer:** open.

**Q39. Who owns the centre harvester spots?** Asked 16 December 2026.
- **Background:** each base has a first spot (in the base) and a second (beside its exit). The three on the centre are tagged as each base's third, the one nearest it.
- **Options:** as tagged; or all three open to every team.
- **Answer:** open.

**Q40. Which $ pad is the vehicle factory?** Asked 16 December 2026.
- **Background:** the sketch has two $-like icons per base. The blockout takes the one nearest the base exit as the vehicle factory (the car) and the other as the refinery.
- **Answer:** open.

**Q41. What is the white square at the top arm's tip?** Asked 16 December 2026.
- **Background:** the other two tips are gold, as cover. The blockout treats all three as cover blocks.
- **Options:** cover like the others; a landmark or a special building.
- **Answer:** open.

**Q42. Which way does the camera face at the start?** Asked 16 December 2026.
- **Background:** for the browser game it was decided (2 December) that each base sets the camera's starting turn so the team faces the centre. In Unreal the camera has one turn for every level (`TurnDeg` −64 in `DA_ShambleCamera`). From start C the centre shows about 60° off straight up; −3.6 would put it straight up, in every level.
- **Options:** a starting turn per base or per level (a camera change); −3.6 for all levels; leave it.
- **Answer:** open.

### The Leaper (before Part 3 runs)

**Q43. The gunner: seen in his seat, or hidden?** Asked 16 December 2026.
- **Background:** Astra's review shows him sitting behind the shield. The Hornet hides its driver.
- **Answer:** open.

**Q44. The leap's controls and numbers?** Asked 16 December 2026.
- **Background:** Part 3's starting points: hold Space to aim a landing circle at the cursor, 5 to 20 m away, release to leap; about 1 s in the air, 5 m high; cooldown 12 s; soldiers within 6 m knocked down for 2.5 s; the Leaper can't move for about 0.5 s after it lands.
- **Answer:** open.

**Q45. Leaper health, and the landing as its weak moment?** Asked 16 December 2026.
- **Background:** neither is built. "That moment is its weak spot" (14 December) can mean extra damage while it lands, or only that it can't move.
- **Answer:** open.

**Q46. Leaper speed over rubble?** Asked 16 December 2026.
- **Background:** at 6 m/s its feet slide up to 7 cm on rubble; at 5 m/s it is clean everywhere.
- **Options:** keep 6 m/s; slow it on uneven ground; faster legs.
- **Answer:** open.

**Q47. A trace channel for shots?** Asked 16 December 2026.
- **Background:** "the legs block shots only" needs a channel for shots, apart from sight. That is a project setting, and it matters for every weapon. Until then the legs block sight too.
- **Answer:** open.

**Q48. How high can the Leaper step?** Asked 16 December 2026.
- **Background:** `MaxStepUpCm` is 110: a 1 m ledge lets it through, 1.1 m stops it.
- **Answer:** open.

**Q49. Re-import the Leaper so its root bone has scale 1?** Asked 16 December 2026.
- **Background:** since the import the root has a scale of 100. It works; only things attached to its bones must allow for it. A re-import fixes it, as on the Hornet, but touches every Leaper asset.
- **Answer:** open.

### The AMK-9: sound and reload

**Q50. What is AMK9-Shot-Short for?** Asked 16 December 2026.
- **Background:** built as the shot inside buildings (the muzzle in an Audio Volume tagged Indoor). It could also be a second take for variety, or the shot heard from far away.
- **Answer:** open.

**Q51. How big is the magazine?** Asked 16 December 2026.
- **Background:** 5, loaded one round at a time; 3.97 s from empty. The browser AMK held 1 round with a 3.5 s reload, and its rhythm was to be fixed with a small magazine, the active reload or both.
- **Answer:** open.

**Q52. How does the active reload work with round-by-round loading?** Asked 16 December 2026.
- **Background:** decided for the browser game: tap R at the right moment; a perfect reload is faster, a miss is a normal reload, no jam. The rifle's reload clock can already change speed or skip to the bolt closing at any moment.
- **Open:** where the sweet spot sits (the start, every round, the bolt closing) and what a perfect one does (the rest faster, or every missing round at once).
- **The advisor's lean:** one window at the start; a perfect one makes the rest 1.5× faster.
- **Answer:** open.

**Q53. The bolt sounds after every shot?** Asked 16 December 2026.
- **Background:** on now, with a switch (`BoltCycleSounds`): bolt open, the case, bolt closed within the 1.2 s between shots, like the Springfield in Medal of Honor. The closing sound runs on 0.24 s past the 1.2 s.
- **Answer:** open.

**Q54. Firing during a reload?** Asked 16 December 2026.
- **Background:** now the round being pushed still goes in, the bolt closes, then he can fire.
- **Options:** as built; or firing cancels the reload at once.
- **Answer:** open.

**Q55. How far do sounds carry, and whose room do you hear?** Asked 16 December 2026.
- **Background:** shots carry to 250 m (most of the map), reloads to 30 m. Unreal puts the reverb of the room you stand in on everything you hear, so inside a house an enemy's shot in the street gets that room's reverb too. A reverb per shot is possible, as a later step.
- **Answer:** open.

### The menu and graphics quality

**Q56. How should graphics quality lower the textures?** Asked 16 December 2026.
- **Background:** the menu works, but the rule (4K to 2K below High, never under 2K) can't be a scalability setting.
- **Options:** (a) a device profile the menu switches (no C++, a second config file); (b) C++; (c) per-texture limits, the same on every level.
- **Answer:** open.

**Q57. Detail-level caps in a shipped game?** Asked 16 December 2026.
- **Background:** the menu caps the detail levels with `r.ForceLOD`, which exists in the editor and test builds but not in a shipped (Shipping) build.
- **Options:** a minimum detail level per quality level on each mesh; or C++.
- **Answer:** open.

### Look and readability

**Q33. Which of the Hornet's looks stay?** Asked 15 December 2026.
- **Background:** the Unreal Assistant imported the Hornet on 14 December (22:30) and captured its looks at the game camera (`unreal-project/HORNET.md`, section 2).
  - Plum on screen: #8E3E81, lit parts #964788 (Astra's lit reference #8A397A). Does cream plus plum read as Empire next to the conscript? That was Q05's check for the import.
  - The painted halftone dots and glints are hardly visible at game size. At 0 the paint looks a little cleaner and flatter.
  - Detail levels: LOD0 and LOD1 look the same at the game camera, and LOD2 has a simpler tread and trim. By the rule of 13 December (Q06) the 3,996-triangle level therefore does not become the main model. The game camera shows LOD1.
  - The ink against its painted lines is Q07.
- **In the meantime:** stencil 2, textures at 2048, halftone and glints at 1.
- **Answer:** open.

**Q07. How does the comic filter treat units with painted lines?** Asked 13 December 2026.
- **Background:** the Hornet's texture already has drawn lines and dots, and the filter adds its own. The same question is open for the conscript (the PAINT-TEST question in `LOOK.md`), and it decides how the Leaper's painted bolts and seams meet the ink lines.
- **Options:** stencil 2 (full ink rules, as for characters), stencil 4 (outer outline only, as for the kit), or a new value for painted units with a heavy outer line and no inner lines.
- **Seen at the Hornet's import** (14 December): stencil 2 inks the painted panel lines and the outline more heavily, with about twice the dark pixels of stencil 4 (14,805 against 7,836). Stencil 4 leaves more of Astra's painted lines on their own. Stencil 2 is in use until this is answered.
- **Answer:** open.

### Gameplay

**Q32. Does a lower building between you and an enemy on a higher roof hide him?** Asked 14 December 2026.
- **Background:** "height doesn't hide anyone" (`DECISIONS.md`, 14 December) is built like this: when the straight eye line is blocked, a second path goes straight up from the lower of the two soldiers and then level across. A building lower than the roof enemy therefore doesn't hide him (`unreal-project/VISION.md`). So every tall roof sees, and is seen by, the streets across the lower roofs around it.
- **Options:** leave it as built; or let lower buildings hide him too, which costs a few more eye lines per enemy.
- **The advisor's view:** hide him, so a block of houses stays cover.
- **Answer:** open.

**Q34. How far does the Hornet's gun dip: 17.5° or 25°?** Asked 15 December 2026.
- **Background:** decided on 13 December (Q19): 25° down and 40° up, with Astra changing the mount where the model can't do it. Astra's model clears 17.5° down; at 20° the full-detail mesh clips, and its 25° version squeezed the side inset at game size. In Unreal the limit is 17.5° (`GunDownLimitDeg` on `BP_Hornet`).
- **Options:** keep 17.5°; or Astra reworks the mount for 25°.
- **Answer:** open.

**Q35. Headshot replay panels: the details.** Asked 15 December 2026.
- **Background:** the direction was decided in the voice session of 15 December (`DECISIONS.md`).
- **Open:** the default position (top centre and bigger; top right and smaller; below the soldier as an option; never top left, where the chat lives) and the size (full, or about 50% smaller).
- **The voice chat's flags:** with up to 48 players headshots can come often, so keep the panels small and quick. Below the soldier, a panel hides the ground right in front of him, where enemies often are, so top right makes the better default.
- **The advisor's flag:** the second panel shows the victim from another angle. It must follow the vision rule, or it can show enemies the shooter can't see.
- **Answered in part, 15 December 2026, 13:40:** yes, the panels follow the vision rule. The advisor's approach: still pictures taken once on the shooter's own PC, where enemies he can't see are already hidden; small render targets used again and again; the comic look's exposure copied into the capture.
- **Ideas not discussed yet:** a close cinematic angle instead of the game camera; the same system for other big moments (a Leaper landing, a multi-kill, a tech box steal); the victim sees his own version.
- **Answer:** open for the position and the size.

**Q36. Which tool makes the sound effects?** Asked 15 December 2026.
- **Background:** Astra hears audio and can judge and time sounds, but nothing shows it makes good effects itself. Nano Banana makes images only. Suno makes music, so it suits the soundtrack.
- **Candidates for effects:** ElevenLabs' sound effects generator, and Sonniss' free yearly GDC bundle of recorded game audio. In Unreal, MetaSounds layer a shot and Audio Volumes switch the reverb between the street and the inside of buildings.
- **Answer:** open.

**Q29. Does the Leaper's driver get a gun of his own?** Asked 14 December 2026.
- **Background:** the driver is the playmaker: his leap knocks infantry down and gives the gunner his window (`DECISIONS.md`, 14 December).
- **Answer:** open.

## Answered

Newest on top.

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
