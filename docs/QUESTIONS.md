# Open questions

Last updated: 14 December 2026, 00:50.

Questions that need Mustafa's answer before work can go on, or that are worth talking through first. This is the one place for them.

**How this file works**

- Claude adds new questions at every repo update. A question keeps its number for good.
- When Mustafa brings an answer, it goes under its question with the date, and the question moves to "Answered". If the answer is a decision, it also gets a line in `DECISIONS.md`.
- If you are a chat talking these through with Mustafa: help him think, then give him the outcome as a short list with the question numbers ("Q14: ..."), so he can bring it back here.
- Numbers and colours are starting points that Mustafa tunes.

## Open

### Look and readability

Q14 to Q17 come with a comparison page of screenshots next to edited mock-ups: https://claude.ai/artifact/DyrjYSM5xC7KnoaRhRdzvx (opens for Mustafa only).

**Q14. How does the soldier stand out from the brick?** Asked 13 December 2026.
- **Background:** the brick is about as saturated as the conscript's coat. On a 0 to 100 scale, the light-dark gap between his coat and the background is 61 on the pale street and 11 against the brick. A muted brick mock-up reaches 30.
- **Options:** mute the brick, give units a heavier outline, or both.
- **Lean from the brainstorm chat:** mute the brick first, because it fixes every red unit against every brick wall at once. Then try the heavier outline on units only.
- **Answer:** open.

**Q15. How do open doors and windows read as a way in?** Asked 13 December 2026.
- **Background:** the door and the ground-floor windows are real openings. The wooden floor inside is lit as brightly as the street, so it looks like boards nailed across them.
- **Options:** a darker, cooler interior. Floor boards that run into the house, not along the wall, would also help.
- **Answer:** open.

**Q16. Does the hatching come back?** Asked 13 December 2026.
- **Background:** it fades out at 40 m and the camera is 42.5 m away, so the game never shows it.
- **Options:** push the fade past about 61 m and judge it while moving, or drop it.
- **Answer:** open.

**Q17. How heavy is the outline on units?** Asked 13 December 2026.
- **Background:** the outline is 3 px on everything now. The look brief wants heavier unit silhouettes, about 5.5 px.
- **Ties in with:** Q07 and Q14.
- **Answer:** open.

**Q24. Which brick depth?** Asked 14 December 2026.
- **Background:** three versions of the plain brick wall stand in `Lvl_Design_01`, folder `Proof_Brick`, under the comic look. A is the wall as it is. B has a projecting ledge and plinth and eight raised bricks (428 triangles against 28). C is the flat wall with a normal map.
- **Found in Unreal:** B changes the outline at the ledge and the foot; its single bricks are hard to spot. C separates the bricks most in sun and fades in shade; its thin highlights vary a little in slow turns. C costs a second 4K texture per kit.
- **Options:** keep A, take B's ledge and plinth, take C, or B and C together.
- **Answer:** open.

**Q25. How much may kit pieces differ in colour?** Asked 14 December 2026.
- **Background:** the kit material shifts hue and brightness per piece by where it stands. Sunlit brick now runs from hue 6.8 to 21.3, which made walls look like they came from different kits. With the hue shift off it runs from 13.9 to 14.5.
- **Options:** as now (`Variation Hue` 0.015), half, or hue off with the brightness shift kept. The Unreal Assistant made one sheet with all four versions.
- **Answer:** open.

**Q07. How does the comic filter treat units with painted lines?** Asked 13 December 2026.
- **Background:** the Hornet's texture already has drawn lines and dots, and the filter adds its own. The same question is open for the conscript (the PAINT-TEST question in `LOOK.md`).
- **Options:** stencil 2 (full ink rules, as for characters), stencil 4 (outer outline only, as for the kit), or a new value for painted units with a heavy outer line and no inner lines.
- **Best answered:** after the Hornet import, which captures stencil 2 and stencil 4 side by side.
- **Answer:** open.

### Gameplay

**Q26. Sickle: the choices after stage 1.** Asked 14 December 2026.
- **Background:** Astra's grey blockout and rig proof passed all 833 motion samples. Four choices come before the detail work.
- **Footprint:** keep 6.50 m between the planted tips. The blades curve out to 7.5 m, the landing to 7.57 m and the leap to 8.25 m. Use the wider numbers when judging streets.
- **Leg travel:** Astra advises 46° up (55° does not clear), 38° down (needed for a 15° hull tilt) and a blade range from 10° folded in to 50° out.
- **Rear:** with one exhaust on each side, the gun clips both when it points 15° down over the rear quarters (about 136° to 155°). Options: block that small arc in the game, or shorten the stacks.
- **Name and budget:** file name Sickle, unit title "the Leaper". Triangle ceilings 32,000 / 16,000 / 7,200 / 2,800.
- **Blocks:** stage 2, the final model.
- **Answer:** open.

**Q18. How high is a ledge the soldier can get over?** Asked 13 December 2026. Reworded the same day: it holds up no kit pass.
- **Background:** climbable breaks in walls are drawn as a rubble slope or as steps (Q12). Astra only needs a rough height, so the pieces that are meant to be climbable all come out alike. The number can change when vaulting is built.
- **Suggested starting point:** steps up to 45 cm, which Unreal walks up by default, and ledges up to about 1 m.
- **Answer:** open.

### Project and repo

**Q10. May this repo hold small images?** Asked 13 December 2026.
- **Background:** the repo rule says no binaries, so the contact sheets and the before-and-after pictures stay in the Unreal project. Links to them from the copied docs lead nowhere here.
- **Options:** text only, as now, or allow a few small images.
- **Answer:** open.

**Q11. Should the prompts that worked be saved in this repo?** Asked 13 December 2026.
- **Background:** the repo's own rule 5 says to save them under `prompts/`. They are long, and Mustafa asked for no bloat.
- **Options:** save the ones that worked, save none, or save a short note per prompt with what it produced.
- **Answer:** open.

## Answered

Newest on top.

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
