# Open questions

Last updated: 14 December 2026, 16:15.

Questions that need Mustafa's answer before work can go on, or that are worth talking through first. This is the one place for them.

**How this file works**

- Claude adds new questions at every repo update. A question keeps its number for good.
- When Mustafa brings an answer, it goes under its question with the date, and the question moves to "Answered". If the answer is a decision, it also gets a line in `DECISIONS.md`.
- If you are a chat talking these through with Mustafa: help him think, then give him the outcome as a short list with the question numbers ("Q14: ..."), so he can bring it back here.
- Numbers and colours are starting points that Mustafa tunes.

## Open

### Look and readability

**Q30. Which roof colour?** Asked 14 December 2026.
- **Background:** Astra's paint proofs for the mansard roof (14 December, 14:04). A keeps the green #75988A and adds sharper seams, rust streaks and darker edges. B has the same weathering in a sage, #8DA68F, the hue of Mustafa's own roof drawings. The walk notes of 14 December call B "deeper green"; it is the lighter one.
- **Seen in Unreal under the comic look** (Unreal Assistant, 14:47, `unreal-project/LEVEL_DESIGN_01.md`, "Roof paint proof"): the lit slope measures #719385 today, #6E8D7D in A and #839B82 in B. Seams read as lines in both. A gives the roof the strongest outline; B sits closest to the cream deck. 56 to 72% of the rust marks are specks of 1 to 3 px that read as noise.
- **Mustafa on the walk (14 December):** the proof reads too light and bright, and lost fidelity.
- **Options:** A; B; or B's sage one step darker, near A's brightness. Either way the rust specks under about 4 cm go and the longer streaks stay.
- **Note:** anything but A changes the decision of 14 December (mansard roofs #75988A).
- **Answer:** open.

**Q31. Does "never below 2K" also go for the Hornet?** Asked 14 December 2026.
- **Background:** after the Leaper's texture test Mustafa allowed only 4K and 2K in Unreal (Q27). On 13 December the Hornet's textures were capped at 1024 (Q06). The Hornet is much smaller, so 1K is spread over less surface on it.
- **Needed before:** the Hornet import.
- **Answer:** open.

**Q07. How does the comic filter treat units with painted lines?** Asked 13 December 2026.
- **Background:** the Hornet's texture already has drawn lines and dots, and the filter adds its own. The same question is open for the conscript (the PAINT-TEST question in `LOOK.md`), and it decides how the Leaper's painted bolts and seams meet the ink lines.
- **Options:** stencil 2 (full ink rules, as for characters), stencil 4 (outer outline only, as for the kit), or a new value for painted units with a heavy outer line and no inner lines.
- **Best answered:** after the Hornet import, which captures stencil 2 and stencil 4 side by side.
- **Answer:** open.

### Gameplay

**Q28. Seeing inside buildings: a circle mask, or whole outer walls?** Asked 14 December 2026.
- **Background:** the direction was set on the walk of 14 December (`DECISIONS.md`). Outside, buildings stay solid with the browser game's visibility rules. Inside, the outer walls between camera and soldier go almost invisible while something still shows that you're inside, a circle mask sits around the soldier, and on the ground floor the floor above goes see-through too, so the camera doesn't have to move.
- **Open:** is the circle mask enough on its own, or do the outer walls also fade as a whole? The second needs outer and inner walls marked apart in the kit.
- **Ideas from the walk, not decided:** outer walls drop to a low stub with an ink line on top, like The Sims' cutaway mode; a faint ghost with only the ink outline; the game switches floors halfway up the stairs, with a small buffer so it doesn't flicker.
- **Games to look at:** XCOM 2 (you pick the floor you look at), The Sims (cutaway mode), Project Zomboid (roofs hide while you're inside; real-time multiplayer, the closest case), Path of Exile (hut roofs turn translucent), Foxhole.
- **Next:** Mustafa plays XCOM 2 and Foxhole, then a design pass.
- **Answer:** open.

**Q29. Does the Leaper's driver get a gun of his own?** Asked 14 December 2026.
- **Background:** the driver is the playmaker: his leap knocks infantry down and gives the gunner his window (`DECISIONS.md`, 14 December).
- **Answer:** open.

## Answered

Newest on top.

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
- **To check:** the Townhouse kit's ground-floor sill height is not written down here (the open window is 128 x 160 cm).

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
