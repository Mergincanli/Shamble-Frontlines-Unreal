# Open questions

Last updated: 13 December 2026, 19:55.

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

**Q07. How does the comic filter treat units with painted lines?** Asked 13 December 2026.
- **Background:** the Hornet's texture already has drawn lines and dots, and the filter adds its own. The same question is open for the conscript (the PAINT-TEST question in `LOOK.md`).
- **Options:** stencil 2 (full ink rules, as for characters), stencil 4 (outer outline only, as for the kit), or a new value for painted units with a heavy outer line and no inner lines.
- **Best answered:** after the Hornet import, which captures stencil 2 and stencil 4 side by side.
- **Answer:** open.

**Q02. Should the foliage colour move to the world palette?** Asked 13 December 2026.
- **Background:** the leaves are yellower and stronger (about #6F833C) than the palette's foliage (#7A9A62).
- **Options:** keep the current greens, pull them to the palette, or change the palette entry.
- **Best answered:** in Unreal, once the leaves have their painted edge (Q01).
- **Answer:** open.

### Gameplay

**Q20. What is in version one of the first gun?** Asked 13 December 2026.
- **Background:** the next Unreal task is a gun so the soldier can shoot, written fresh in Blueprints. Aiming with the right mouse button and an aim line already exist.
- **To settle:** instant hit or a visible bullet, single shot or automatic, spread and recoil, ammo and reload, what there is to shoot at, and which feedback comes first (muzzle flash, hit effect, the comic sound word).
- **Blocks:** the gun task.
- **Answer:** open.

**Q21. Does motion matching fit the movement feel?** Asked 13 December 2026.
- **Background:** characters will use Epic's Game Animation Sample. Its movement is weighty, with starts, stops and pivots that take time. The soldier now moves at 630 cm/s, and 347 cm/s while aiming, with the camera high above him.
- **To settle:** how snappy the soldier has to feel, and which wins when a good-looking animation costs response time.
- **Answer:** open.

**Q18. What is the vault height?** Asked 13 December 2026.
- **Background:** climbable breaks in walls are drawn as a rubble slope or as steps at vault height (Q12). Unreal steps up anything under 45 cm by default.
- **Blocks:** Astra's next kit pass.
- **Answer:** open.

### Hornet

**Q19. How far does the Hornet's gun tilt, and how many barrels does it have?** Asked 13 December 2026.
- **Background:** Q03 gave the gun "up-down about 65°". The rig was only tested at 3° of tilt, and the gap at the turntable is 2 mm, so a large tilt needs a check by Astra and maybe a change to the model. The answer also speaks of 6 to 8 barrel holes, and the model has ten painted ones.
- **To settle:** is 65° the total or each way, how far down does it go, and do the ten barrels stay?
- **Blocks:** the turret and the driving feel.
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

Newest on top. All answers below are from the voice brainstorm of Sunday 13 December 2026, about 17:40 to 19:20.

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
