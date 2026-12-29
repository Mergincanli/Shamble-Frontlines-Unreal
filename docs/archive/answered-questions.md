# Answered questions (archive)

Moved here word for word from `docs/QUESTIONS.md` on 21 December 2026, when that file was cut down to open questions only. Every decision below that still holds is in [`../DECISIONS.md`](../DECISIONS.md) with its reason; this page keeps the full answers and their context. Paths and section names cited below (`unreal-project/…`, "Prompts given" and so on) refer to the files as they were at git tag `pre-docs-cleanup-2026-12-21` (commit 4fe7d38).

Read this only when Mustafa asks for it.

## Answered

Newest on top.

**Q106. Epic's animation set.** Answered 29 December 2026.
- **Answer:** its page says "Allows usage with AI: No", so no AI tool opens, moves or shows those clips. Own moves instead: "Keep doing the tailored > Kimodo > tweak pipeline."

**Q123 (rest). Which gold?** Answered 29 December 2026, with four pictures.
- **Answer:** "I like both, but I do prefer your style of gold (so have both assets, but your styling of gold". The black gives the fine details more shape, but not "excessively so it doesnt look overdone". Own glow: "I like the first one (10)".

**Q32 (rest). What hides an enemy?** Answered 28 December 2026.
- **Answer:** "does the enemy come in directly into the players vision cone? yes > you see the enemy > no > you don't". "What I am trying to do is to somehow mimic our irl eyes". Closed floors hide since that evening.

**Q129. Astra's calm town houses into the game?** Answered 28 December 2026.
- **Answer:** "Yes, and the calm houses too", together with the repaired Quarter parts, each set in a folder of its own.

**Q115. Chairs, bottles and other things in your hands.** Answered 28 December 2026, in writing by voice text, after nine example films.
- **Answer:** "a big yes from me, together with my additional notes and tweaks. But I want it on the level that you propose." A chair has two modes: it swings, and with right click held "it should keep the chair in front of it, like it's blocking, but it's also a defensive stance. So it can bonk forward when needed", also while running. Over the head stuns and knocks down. Throws "amazing", above all the trail and "how the player falls backwards". E picks up on the run; standing, "a normal pickup". Vaults over a wall, through a window and across a table: "looks great". The rules in numbers stay open under Q115.

**Q118. A second shutter colour.** Answered 28 December 2026.
- **Answer:** "I like pale sage, do you also have a dark chestnut wood style one for them?" Then: chestnut on the cream house, sage on the brown one. The quiet roof tile and the grey shapes went on with the finished houses.

**Q121. The four new trees.** Answered 28 December 2026, by voice and in writing.
- **Answer:** plane stays, chestnut stays with uneven flowers, the first willow stays ("I really love the willow's look, it fits the game a lot") with its long leaves polished, ginkgo out ("flat. Like papers"). New: golden chain and cherry in full bloom, and an oak.

**Q123. The casino's ropes and gold.** Answered 28 December 2026.
- **Answer:** both golds stay. The third round of ropes, neat and mirrored: "this is better, lets continue to the next steps". Rule behind it: the story of a place decides how worn it is.

**Q124. The whole Allied base.** Answered 28 December 2026.
- **Answer:** yes: "add this to the list of things that needs to be implemented next (the atlantic command)". In the Gym and in `L_MidtownMadness` the same day.

**Q111 (damage). What does the BreakRifle do per shot?** Answered 26 December 2026, by voice.
- **Answer:** 80 damage. What that does to each kind of armour goes into the vehicle health brainstorm (Q114). Its tier and the aim line stay open under Q111.

**Q35. Headshot panels, the details.** Answered 26 December 2026.
- **Answer:** live from the fight, only for headshots that kill, for all three factions, with the faction's emblem and word (DANG!, BANG!, WHACK!); guns keep their own paint; eight places, Normal, Small or Off. Built the same day.

**Q110. Should the cursor stop on the Leaper's legs?** Answered 25 December 2026.
- **Answer:** yes. You aim exactly where you point, on soldiers and on the Leaper; its shot shapes follow the model since the evening of that day.

**Q112. Do leaves open around your soldier?** Answered 24 December 2026.
- **Answer:** start with the same circle for trees and buildings, outside too. It never shows a hidden enemy. A fading tree comes only if play tests ask for it.

**Q113 (a). Should the Headquarters' roof wait for its walls when you walk out?** Answered 24 December 2026.
- **Answer:** no: "the way it is now is good. Just snap back." Part (b), the pistols' wait, is still open.

The answers below are from a voice call on Wednesday 23 December 2026, on his walk. Speech recognition can mishear a word. The match and buying rules of the same call had no question numbers and are in `GAME_LOOP.md`.

**Q111. What is the BreakRifle for?** It runs on the AMK-9's numbers: 50 damage, 200 m, no falloff or spread, and 2.9 s from shot to shot against the AMK-9's 2.5 s. So today it is a slower AMK-9. Open: its damage, which the Unreal Assistant asks for first; its tier and who carries it; its own sounds; whether the aim line hides while the rifle is open. Lean: give it a job the AMK-9 can't do. Against 100 health a soldier takes two hits (then it stays the worse AMK-9) or one (then it rules long range), so make the heavy round a damage type of its own in the damage table, strong against Tier 1 vehicles, and try the one-hit kill only in a playtest.
- **Answered in part 23 December 2026, 13:45:** "it's going to be like anti-tank rifle. Kind of. Going to be good against light and medium", "it's going to cost 400", "it's going to be good against the Hornet." Its damage, tier and aim line stay open under Q111.

**Q108. The Leaper's leap circle: for the driver only, or gone?** One circle exists (`AimLeap`, 420 cm, while Space is held). Mustafa: "No warning. Nothing. Also not for the players." Assumed on his walk: the driver keeps it while he holds Space, since he aims the leap with it. Lean: driver only.
- **Answered 23 December 2026, 13:47:** it stays, for the driver only: "I mean, it already does. Yeah, yeah, yeah. That's a yes." "It's like a visual feedback system that shows where you're gonna land." "It's important." A minute earlier he seemed to say no circle at all; that came from a misunderstood question.

**Q109. The AMK-9's aim: does the elbow come down, and how?** The knob (`AimElbowDropDeg`) can't do it. With the hand on the stock, 42 cm from the shoulder, the elbow hangs as low as the arm lets it (17.9 cm, 0.2 cm of slack); larger values swing it outward and bend the wrist from 78° to 118°. In Mustafa's clip `A_ConscriptRifleRaise_Test` it hangs 25 cm low because the hand is 16 cm closer to the shoulder. Options: (a) lower the shoulder joint, as Run 19 did for the TYPE-69; (b) a hold with the hand closer, after his clip; (c) leave it. Also his: whether the knob stays, since at 0 it does nothing, and an arm pose for the half-way point of the raise, where the hand still twists (15° one way, 46° back). Lean: judge it at the game camera first; then (a), in Astra's next run and not as a second knob, because her install replaces the component both knobs sit in.
- **Answered 22 December 2026, 23:39:** the knob stays, at 60 for the Conscript. He picked it from game-camera pictures of 0 and 60, after ruling that animation is judged from that distance: the elbow swings out rather than down, and that is what makes the arm read. The hold and the half-way pose stay as they were.

The answers below are from the walk of Monday 21 December 2026: a voice session wrapped up at 15:24, with Q34 and Q67 settled at the PC right after. The advisor did not hear it: they come from the write-up that Mustafa brought back (`Walk_answers_2026-12-21.md`). Every answer is a starting point. Each decision is in `DECISIONS.md`; what was parked on the same walk (Q84, Q85, Q99) is in `PARKED.md`. The questions stand as they did when they were open.

**Q102. SP-70 numbers and reload.** Built with the advisor's start (8 pellets of 13, a ±4° fan, 6 shells, 0.5 s a shell). Open: his numbers or these; one sweet spot, one per shell or none; hold to repeat or a press per shell; five smaller points in its report. Lean: the Testlines' numbers if he has them; one sweet spot.
- **Answered 21 December 2026:** a double barrel instead: "Actually keep the double barrel. I'm going with the double barrel." It takes the Bagpipe's numbers from his Testlines (`src/params.ts`): 2 shells of 8 pellets at 11 damage, 0.85 s between shots, one 2.6 s reload with one sweet spot, spread 0.05 rad aimed and 0.10 from the hip, 34 m range, no falloff, a press per shot. One shell never kills (88 at most), and two kill out to about 10 m when aimed, so the target gets 0.85 s to react. The SP-70 becomes "a higher level, higher tier weapon maybe"; its own numbers and shell-by-shell reload are parked. "Just don't make it a hard rule or set it to stone, put it under current possible weapon tiers."

**Q98. Who makes the crouched walk?** Crouch works standing still, only with the SP-70 (`bAllowsCrouch`); the Imperial soldier has none. (a) Astra makes the walk first; (b) a placeholder walk now; (c) crouch stays a standing pose. Lean: (a). Also open: which weapons and soldiers crouch.
- **Answered 21 December 2026:** Mustafa makes the crouched walk himself, trying Kimodo, a text-to-motion model; its output needs retargeting to `SK_Mannequin`, and its licence a check before anything ships. Until his walk is in, the eyes and hit height drop and half speed waits. Which weapons and soldiers crouch goes with the crouch task.

**Q79. What counts as "under fire" for run B?** Lean: a hit, or a shot passing within 3 m.
- **Answered 21 December 2026:** run B is mainly for rising from a crouch into a run, "like you're getting off a trench" (there are no trenches yet). Being under fire can trigger it too: a hit, or a shot passing within 3 m, if he starts running within about 1 to 2 s. The near-miss check costs no extra data online: every machine already gets each shot to draw its tracer, and the check is for looks only, for soldiers on your own screen.

**Q97. The one showcase level.** Twelve kit levels exist; day and dusk can't share one set of lights. (a) daytime in the Quarter brick with a Klinker sample, dusk separate; (b) both finishes in full; (c) switchable lights. Lean: (a); the sound range keeps its own gym.
- **Answered 21 December 2026:** by events. The Unreal Assistant merged the example levels on 21 December into two gyms, the district by day and at dusk, each with both brick finishes: "That's it, and that's good enough for me." Seven example levels were deleted. Where the sound range lives stays open (Q55).

**Q103. Roster build order, and the Babushka.** No Babushka asset exists, so the Soviets have no Tier 1 vehicle yet. Lean: the damage table, then the Babushka, then an infantry anti-tank weapon before a second Tier 2 vehicle.
- **Answered 21 December 2026:** "I'll handle that." The Soviets get two vehicles from his concept art: the Babushka, a red motorcycle with a sidecar (Б-82), and the Samovar, a round red armoured car on four big wheels with a turret gun (Б-74). The Samovar goes in first. This corrects the record of 20 December, where the round armoured car was called the Babushka. "Lada 3000" was dropped as a name because Lada is a real car brand; Kopeyka is the runner-up.

**Q86. What has to hold 60 FPS?** The floor machine is set. Open: how many soldiers on one screen (12 as placeholder), 1440p as its own target, and the laptop's power mode for Astra's runs. Lean: 12, and mains in Balanced, until her Stage 2.
- **Answered 21 December 2026:** 60 FPS is "bare minimum" on the mid-range PC at Medium, and 144 FPS is the goal on strong PCs. "Just build the game first, and we can optimize it over time." Not discussed, and parked with the optimization pass: how many soldiers on one screen, 1440p and the laptop's power mode. The budgets stay unsigned.

**Q96. The district's own comic-look material.** `M_PP_Gruend_Contact` fixed the "black needles" in the nine district maps only, softening close shadows there. (a) keep it local; (b) bring it into `PPV_ComicLook` everywhere; (c) remove it and fix the needles otherwise. Lean: look first; one look for the whole game.
- **Answered 21 December 2026:** keep the look as it is and tweak case by case, with no new rule, because an answer here could become a rule that changes the look. He likes the district at dusk ("pretty clean with the shadows ... orangey") and the day look as it is. The outlines are tailored (`LOOK.md`).

**Q90 to Q95. Tidying Astra's asset library.** Six questions: one folder plan (Q90), old paths after a move (Q91), the Recycle Bin and `_holding` (Q92), finished work not in the game (Q93), who keeps the overview pages current (Q94), the vegetation folder of shortcuts (Q95).
- **Answered 21 December 2026, as a batch:** Mustafa took the leans: don't move what works, write one folder plan, and tidy once later. Much of it was done on 20 December (the environment docs tidied, the doubles removed): "Don't worry about it." The leans, as they stood:
  - **Q90. One folder plan for Astra's Environment library?** (a) one plan in her rules (`Structures`, `Props`, `Vegetation`); (b) each chat sorts its own kit; (c) stop after the Townhouse. Lean: (a), with Unreal's folder names.
  - **Q91. Old paths after a move.** Unreal stores 309 import paths; hidden links keep them working. (a) keep the links; (b) once folders settle, re-point Unreal in one pass between Lore check-ins; (c) drop the links. Lean: (a) now, (b) after Q90.
  - **Q92. The Recycle Bin and `_holding`: when do they go?** The bin is the last way back; `_holding` (499 MB) still feeds the Townhouse and workshop scripts. Lean: empty the bin after one look at the Gym; move what the Townhouse uses out of `_holding`, then delete the rest.
  - **Q93. Finished work not in the game: what goes in first?** The half-timbered kit (68 meshes), five corrected cut-corner walls, the damage set (4 of 16 painted). Lean: corner walls first; the half-timbered kit when Map 01 needs a second house type; the damage set when a map needs ruins.
  - **Q94. Who keeps the library's overview pages current?** (a) a line in Astra's rules: whoever changes a kit updates its row and writes a cleanup note; (b) the advisor, when asked; (c) a snapshot. Lean: (a).
  - **Q95. The vegetation folder is shortcuts: is that what was meant?** The plants stay in five folders; `Environment\Vegetation` holds 88 shortcuts and a catalogue. (a) fine as it is; (b) a real move, with Unreal's paths updated (Q91); (c) a move with hidden links. Lean: (a) now, (b) inside Q91's pass.

**Q34. Hornet gun dip: 17.5° or 25°?** Unreal has 17.5° (`GunDownLimitDeg`); 25° needs Astra to rework the mount. Mustafa tunes it by eye at the PC in the reach view (G toggles it; Page Up/Down sets 10–30° per Play).
- **Answered 21 December 2026, at the PC:** about 20° as the most the gun dips, a starting point, worked out from a line Mustafa drew on a screenshot with the reach view on. His line ends about 4.1 m from the Hornet's middle; the measured reach for a standing soldier is about 4.2 m at 17.5°, 3.8 m at 20°, 3.5 m at 22.5° and 3.25 m at 25°. Caught in his test: the crosshair behaves oddly when aiming down, and the full-detail Hornet clips into its mount from about 20°.

**Q67. Wall join: the shade step on the cap.** It comes from the kit material's per-piece `Variation Brightness` (0.07). (a) one variation per building; (b) 0; (c) smaller, such as 0.02; (d) leave it and always use the pilaster. Lean: (a), with (c) meanwhile. At the PC.
- **Answered 21 December 2026, at the PC:** it goes to Astra, on Mustafa's own prompt. Most joins were fixed earlier, but one kind "got skipped over": the stone band between the ground floor and the floor above (doubled, a thin dark line under it, its shade jumping), the black line where the plaster ground floor meets the brick, the same line behind the middle bay's balcony, a seam on the door frame, and repetition on the house's left side. She shows one brightness per building beside today's, and he picks.

The answers below are from the walk of Sunday 20 December 2026: a voice session in the evening, wrapped up at 19:50, in the order discussed. The advisor did not hear it: they come from the write-up that Mustafa brought back (`Walk_answers_2026-12-20.md`). Every number is a starting point that he tunes. Each decision also has a line in `DECISIONS.md`. The walk also went through a roster brainstorm (a document from Gemini, "16v16v16 RPS balance, weapon pacing and faction roster"): its decisions have no question numbers and are in `DECISIONS.md` under 20 December. Answered in part on the same walk, and still under "Open": Q72, Q78, Q79, Q82, Q84 and Q86.

**Q80. The ground kit after Astra's install: is her display the museum, and what does Map 01's ground use?** Asked 19 December 2026. Answered 20 December 2026, on the walk.
- **Answer, the museum:** no separate ground museum. The showcase levels go into one museum level with a zone per kit (the Townhouse kit, the Gründerzeit district, the ground kit, the weapons), and the ground kit's examples go there. Map 01 stays its own level, as the real game map. The first gym (`Lvl_Design_01`) has become too big and cluttered: it stays as it is for now, and Mustafa gives it a pass himself later.
- **Answer, Map 01's ground:** both routes. The open ground is painted on a Landscape with Astra's ground textures as paint layers, because he wants to paint it with a brush: pick a texture and apply it. Her meshes are for the edges a brush can't make: kerbs, pavement lips and cobble borders.
- **On the PC** (read 20 December, 19:57): Astra already made a paintable Landscape material with nine ground layers and a test level, `Lvl_GroundEdge_Landscape`, so the task reuses them. There are twelve kit levels, not eight or nine.
- **Left open, now Q97:** which levels go into the one level, what happens with dusk and the second brick finish, and whether the sound range joins it.

**Q77. The Allies' soldier: who is the peacekeeper, and what do the Allies play until he exists?** Asked 19 December 2026. Answered 20 December 2026, on the walk and by events.
- **Answer:** no stand-in is needed. The Peacekeeper (V3.1) was installed while Mustafa walked, together with the SP-70 shotgun: in the game since 19:26 (the project's change log, entry 19:34; `STATE.md` under "Characters").
- **The voice side's note:** in Gemini's roster document the Peacekeeper is a shotgun-and-shield unit. Under the rule of 19 December he is the Allies' everyday soldier, who carries any of the three kits, so a riot shield would fit later as an ability or a higher-tier piece.

**Q88. One parent for all weapons, or `WeaponClass` with each weapon on its own?** Asked 20 December 2026. Answered 20 December 2026, on the walk.
- **Answer:** one parent, "definitely". A parent Blueprint holds the shared logic (firing, reload, ammo, the damage type), and each gun is a child that changes only what differs. Enums cover the fire mode (single or automatic) and the damage type. The numbers sit in a data table, so he tunes the guns side by side: "Cleaner, more efficient, easier to adjust."
- **Each gun keeps its own effects, sounds, look and shots:** the parent has empty slots for the muzzle flash, the tracer, the sound and the model, and each gun fills its own.
- **Why it was due:** Astra's install of 19:26 built `BP_Weapon_SP70` as a copy of the TYPE-69's Blueprint, with its numbers and sound as placeholders, so the rifle's shared functions existed three times.
- **Prompted** 20 December, 20:00 (`HANDOVER.md`): three stages with a stop after each. The parent with the behaviour unchanged; then the table, the enums and the slots; then the SP-70's own gun logic.
- **The advisor's note on the table:** in a Blueprint-only project a data table needs a user-defined struct, and changing such a struct later can reset values in the assets that use it. So the prompt has the field list settled first, every row read back after a change, and the three tested data assets kept until Mustafa says the table is right.

**Q81. Is the Leaper a tier-two vehicle, swapped with the Babushka?** Asked 19 December 2026. Answered 20 December 2026, on the walk.
- **Answer:** yes. The Leaper goes to Tier 2: its look and size make it a medium vehicle rather than the light one he intended. The Babushka goes to Tier 1: the Soviets' chunky, round tank, so they get a more armoured, light-to-medium tank early. Its downside is its price.
- **With it:** armour comes in tiers (`DECISIONS.md`): Tier 1 vehicles take damage from normal bullets, Tier 2 vehicles don't. The Babushka's numbers (its armour against bullets, its price) wait for the damage table.
- **On the PC** (read 20 December, 19:57): the Leaper is in the game; no Babushka asset or note exists. So for now this is a change of tier and price with the buy terminal's list (Q103).

**Q89. The TYPE-69 at the game camera: does it read?** Asked 20 December 2026. Answered 20 December 2026, on the walk.
- **Answer:** "Yeah, it reads." It is not as distinct as the AMK-9. Its animations looked a bit odd and are being tweaked; he hasn't tested the latest. Fine for now.
- **Not discussed:** two or three tracers in a held burst, and a recoil of its own.

**Q87. When may Candidate C go into the live project?** Asked 19 December 2026. Answered 19 December 2026, by Mustafa's prompts to Astra.
- **Background:** Mustafa to Astra at 19:55: "Keep the verified candidate separate until the full budget passes." Candidate C makes the local player's parts run once instead of on every soldier; in her checks the picture and the shots are unchanged. The full budget, 60 FPS with 48 players, will not pass from this candidate, nor from the three approved items together: movement, animation and the GPU are what is left, and part of that needs decisions he has not made (Q85). Meanwhile the TYPE-69 and Run 14 change the same Blueprints in the live project, and each such change makes putting the candidate in harder.
- **The options:** (a) as decided: it waits for the full budget; (b) it gets a gate of its own: no visible change, the same gameplay results, and no slower in a measurement that can tell (stages 1 and 2 of the prompt), and it goes in when that passes, after the TYPE-69 and Run 14.
- **The advisor's lean:** (b). The candidate also fixes what a multiplayer game needs anyway (in her proxy test the original server tried to read a local camera), and waiting gains nothing while the Blueprints under it move.
- **Answer:** sooner than either option: at once, merged with the TYPE-69's changes. At about 20:53 and 21:20 Mustafa told Astra's street-set chat to install "the improved version", keep the TYPE-69's changes and the approved visuals, test both weapons and remove the older version (his words in `DECISIONS.md`). Installed at 21:32: five Blueprints replaced, 166 checks passed on both weapons, enabled ticks 650 → 225 with 48 local soldiers, the picture and 217 poses unchanged. Two timed pairs in the editor: the game thread's median fell from 21.91 and 24.09 ms to 15.62 and 15.87 ms, still over the proposed budgets. The rollback archive is `D:\ChetGTP\outputs\Performance\GT48\Installation\_archive\Before_install.zip`; the candidate copy is removed.

**Q83. Where is the standards file that the 48-player guardrail names?** Asked 19 December 2026. Answered 19 December 2026, from what the PC shows.
- **Background:** at 17:36 Mustafa gave the guardrail that every building chat reads first (`PERFORMANCE_GUARDRAIL.md`). It sends the chat on to `docs\PERFORMANCE_AND_UE59_STANDARDS.md` in the Unreal project, with the findings, the budgets for 48 players and the approved decisions. At 17:37 and again at 17:41 that file was not in the project's `docs` folder, not in `docs\Claude outputs` and not in Astra's `outputs\Docs`. Until it exists a chat has the four rules and no budget table, and cloud chats have no copy here.
- **To decide:** whether the file exists somewhere else, or which chat writes it. The optimization pass on Map 01 (task 14) is the task that measures 48 soldiers, so its numbers belong in that file.
- **The advisor's lean:** the Unreal Assistant on Fable writes a first version now from what is already measured and decided (the texture rule, the detail levels, the comic look's settings, the fitted run mesh of about 187 MB, the menu's routes), with every budget that is not measured yet marked as open. Task 14 then fills in the numbers. The copy for cloud chats goes in this repo the same day.
- **Answer:** Astra writes it. Mustafa's prompt to her of 18:48 (the project's `docs/prompts/2026-12-19_astra_ue59-48p-performance-plan.md`) asks for `docs/PERFORMANCE_AND_UE59_STANDARDS.md` at the end of her profiling of 48 soldiers, with six sections: the verified baseline, the findings, the budgets, the rules for future chats, the approved decisions, and how to re-verify. At 19:23 her profiling was running and the file did not exist yet, so the fresh Unreal Assistant chat reported it missing on the PC and on GitHub. At 19:22 Mustafa asked for both pages in both places. The guardrail page went into the project's `docs` folder that evening; the standards file is copied here as soon as Astra has written it.

The answers below are from the walk of Saturday 19 December 2026: a voice session from 13:48, typed from 15:26 and wrapped up at 15:45, in the order discussed. The advisor chat did not hear it: they come from the write-up that Mustafa brought back (`Walk_answers_2026-12-19.md`). Every number is a starting point that he tunes. Each decision also has a line in `DECISIONS.md`.

**Q75. Where is the Imperial soldier's implementation?** Asked 19 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** no other copy exists. "Put in the folder" meant the final version in Astra's output folder (`D:\ChetGTP\outputs`), not in Unreal. Astra goes through many versions and Mustafa picks the final one. He imports it when he is home, so the import prompt can go ahead.

**Q69. Do Runs 13 and 14 go into the game?** Asked 19 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** yes. He has seen Run 14's film and steered its fixes: "good so far". The small issues get tweaked in Unreal, or in Blender where Unreal can't. Astra installs Run 14, which holds Run 13's turns, the way she installed Run 12.
- **Also said:** he has already tweaked the run himself, and the switch between the two meshes may not be fully clean yet.
- **Checked by the advisor,** 19 December, about 16:00, on the PC: `BPC_ConscriptRun`, `BP_ThirdPersonCharacter` and `ABP_Soldier_Rifle` still carry the time of Astra's install (18 December, 23:19). A tweak of his is therefore in another asset, on a placed copy, or not saved. The install prompt has Astra compare the installed component with the one she delivered before she replaces it.
- **Two new tasks came up here:**
  - **Turning while aiming:** with right mouse held, the soldier snaps to a new direction at once, which looks "unprofessionally snappy". He needs a turn speed, so a quick half turn takes a moment, with the feet stepping round.
  - **Aiming at different heights:** when the aim moves from the ground to a higher floor, the arms and the rifle jump there. The aim angle gets smoothed, so they glide there in about 0.1 s.
- **Prompted** 19 December: Astra's install of Run 14. The two new tasks are in the soldier's feel task (`OPEN.md`).

**Q68. Which run does the conscript use: A, B, or each in its own moment?** Asked 19 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** run A is the normal run. Run B, the low one-hand carry with the body leaning forward, plays in bursts: when he rises from a crouch into a run, after a vault, and under fire. B lasts a second or two and then blends back into A.
- **Crouch is not in the game yet: build it.** Vaulting comes later. What counts as "under fire", and crouch's own rules, are Q79.

**Q71. The TYPE-69: whose weapon is it, and how does a player get it?** Asked 19 December 2026. Answered 19 December 2026, on the walk.
- **Answer, a rule change:** every faction plays its own soldier: the conscript for the Soviets, the peacekeeper (a working name) for the Allies, and the Imperial soldier for the Empire.
- **The first three kits are rifle, SMG and shotgun.** Every faction gets them, and a player always plays his own faction's soldier: a Soviet who picks the SMG is a conscript with the SMG.
- **What it replaces:** in the browser game a kit turned you into the other faction's unit. That is gone. It fits the decision of 15 December (the same weapons in every faction, faction models).
- **In his words:** "I just want to test it out like that." Distinct looks per kit may need modelling (Q78). The Allies' soldier does not exist yet (Q77).

**Q73. The TYPE-69: its name in the game, and how he carries it?** Asked 19 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** the name is TYPE-69.
- **A carry of its own:** in one hand, like a big pistol, after the Band of Brothers clip he gave Astra (Speirs running with the Thompson): the elbow at about 90°, gripped at belly height, a little zigzag as he runs.
- **The model needs a fix later:** the side magazine points left, which is awkward in a right hand. **For now it uses run B.**
- **The advisor's note:** run B is fitted to the conscript's mesh and to the AMK-9: its hand is shaped for the rifle, and Astra's component sets the weapon's place through `BP_Weapon_AMK9`. The import prompt switches run B on while the TYPE-69 is held, gives the weapon its own place in that hand, and reports what does not fit, as a list for Astra.

**Q74. The Imperial soldier in the game: his height, his texture size, his detail level?** Asked 19 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** as the lean said. Textures at 2048. The conscript's hitbox: the crest is for looks only, as long as his head sits about where the conscript's does. The detail level is picked by eye, in his own view.

**Q76. The ground kit: is revision 02 approved, and where does it go first?** Asked 19 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** revision 02 is approved: "it looked good so far". The Unreal Assistant, on Fable, puts it into a new ground museum gym, with soldiers on the surfaces, in a folder of its own. Then Map 01, dressed in folders other than `Map01`, because a rebuild deletes everything in those.
- **The same afternoon:** Mustafa told Astra at 15:32 to implement the kit in the project, and at 15:55 it was in, with a display added to the Gym and four levels of its own. What that leaves of this task is Q80.

**Q63. Does the Hornet get the camera's turn limit too?** Asked 18 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** yes, always on while driving, aiming or not. The camera stays within the Hornet's 120° cone.
- **The caveat he accepted to try it:** the driver steers and shoots from one seat, so the camera swings with every turn, and he can't look back at someone chasing him. The limit is built for any gun seat, so on the Hornet it is a switch.

**Q65. The gunner's arms: back at the backrest, or sitting forward?** Asked 18 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** fine as it is: keep the pose with his back at the backrest. Part B can go ahead.

**Q64. The gunner's camera while the hull turns: hold its direction, or turn with the hull?** Asked 18 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** keep it as built: the camera holds its direction while the hull turns, with the switch to try the other way.
- **Why:** the gunner depends on his driver on purpose. A bad driver costs him angles, and "you have the player yell at the driver". Mustafa wants more of these small social moments in the game.

**Q44. The leap's controls and numbers?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** the leap is "pretty cool", and its numbers and the edge aiming are fine for now.
- **As built** (18 December, 15:47, the project's change log): hold Space for a landing circle 5 to 20 m out, let go to leap, right mouse cancels; 0.30 s crouch, 1.0 s in the air, the hull 5 m up, 0.50 s stuck after landing, a 12 s cooldown; soldiers within 6 m are knocked down for about 2.5 s. `LeapAimMode` 0 slides the camera toward the circle, 1 stops the circle at the screen's edge.
- **The landing** is a placeholder. Mustafa gives Astra a clip of the jump from Red Alert 3 (the Sickle), so the impact gets more punch.
- **The Leaper's walking legs** move a bit too fast (Q46).
- **A new task:** a leap icon at the bottom left while he drives: green when the leap is ready, a timer while it recharges. It takes the place of the rifle's "1/1" there.

**Q59. Do you see an unseen enemy's shots?** Asked 18 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** yes, back to the rule of 14 December: an unseen enemy's tracers and hit marks show, and his shots are heard. The hiding of 17 December, which took a hidden soldier's tracer and hit mark away with his rifle, is undone.

**Q60. Which big task comes next?** Asked 18 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** teams, then the buy terminal.

**Q61. How does the active reload feel?** Asked 18 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** all right for now. It gets tuned after playtests. He also wants more rifles.
- **As built** (16 December): one round, a sweet spot from 70 to 75% of the bar, about 0.11 s wide. From shot to ready: 2.5 s with no press, 2.0 s with a perfect press, 3.5 s after a miss.
- **Waiting for those playtests,** from the Unreal Assistant's report: the width of the sweet spot (`SweetSpotEnd`); a miss slows the rest of the reload, where Gears of War jams the gun instead; out of a vehicle with an empty rifle he does not reload on his own; and the sounds don't speed up after a perfect press.

**Q62. Are the doc folders final?** Asked 18 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** keep the folders. Astra keeps her own separate folder, prompts included, because that is where she works.

**Q66. Where do Astra's rules live: on GitHub or on the PC?** Asked 18 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** GitHub's `main` is the master. Local changes are pushed when they are ready, so the PC can be a step ahead in between. The advisor sets up the routine: it is in `HANDOVER.md`, under "Astra's rules, notes and skills".

**Q37. Is Map 01's scale right?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** "Feels all right." It stays: about 370 m across, 43.6 s from one start to the next at 6.3 m/s.

**Q38. How high are the centre and the hills?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** 3.5 m stays for now. It is hard to judge without 48 players, and some ramps feel too big, but it is all rough still: the mechanics come first.
- **The crowd test runs on Map 01 itself** (Q70): "that's a good idea".

**Q58. Does the base keep a refinery, or become a silo?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** a silo. It gives the team passive income, and when it is destroyed that income stops. Where the vehicle factory goes (Q40) follows with the buy terminal.

**Q42. Which way does the camera face at the start?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** a starting turn per base, so each team faces the centre.

**Q46. Leaper speed over rubble?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** one tuning pass: slower steps, because the legs move too fast, and a little slower on rubble, so roads are fast and ruins are slow.
- **On the side:** the Leaper looks like a tier-two vehicle now (Q81); the game needs far more weapons and infantry; progression gets a brainstorm of its own (Q82).

**Q47. A trace channel for shots?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** yes, now, before more weapons come in.

**Q48. How high can the Leaper step?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** keep 110 cm.

**Q49. Re-import the Leaper so its root bone has scale 1?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** yes, soon, with a Lore check-in first, before the landing effects attach more things to it.

**Q29. Does the Leaper's driver get a gun of his own?** Asked 14 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** no.

**Q56. How should graphics quality lower the textures?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** a device profile, without C++. The rules:
  - **Ultra and High:** full size. Big things such as tanks and buildings are 4K; small things such as foliage are 2K.
  - **Medium and Low:** 4K drops to 2K, and 8K to 4K. 2K stays 2K, never lower.

**Q57. Detail-level caps in a shipped game?** Asked 16 December 2026. Answered 19 December 2026, on the walk.
- **Answer:** a minimum detail level per quality level on each mesh, set by a script. It works in a shipped build, where `r.ForceLOD` does not.
  - **Low:** LOD3, or the mesh's last level. **Medium:** LOD2. **High:** LOD1. **Ultra:** Unreal picks by distance.
- **On C++:** it would mean a code module, Visual Studio and compiling. That is not worth it for these two now; they can move over when networking or performance needs C++.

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
