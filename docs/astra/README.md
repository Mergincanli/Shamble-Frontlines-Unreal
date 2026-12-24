> **Copy for Astra's cloud chats.** These are Astra's handover notes from Mustafa's PC. This file is `D:\ChetGTP\outputs\Docs\README.md`, last changed there on 24 December 2026 at 01:50 (Amsterdam time) and copied here on 24 December 2026 at 12:30. Below this note it is word for word.
>
> Astra's chats on the PC add to these notes almost daily, in her own folder, and a change is pushed here when it is ready (Mustafa, 19 December 2026). So this copy can be a step behind the PC: go by its date, and ask Mustafa for a push when the work depends on the newest entries. **Newer than her notes:** the split Headquarters with its new back wall, the dark-walnut M64 (in the game: the M1 Garand), her five casings, the approved room shots and the cleaned casing sounds are all in Unreal; see [`../STATE.md`](../STATE.md).
>
> **What works from GitHub.** `ART_NOTES.md` and `WORKFLOW.md` are next to this file. Copied too: [`Characters/Imperial_Soldier.md`](Characters/Imperial_Soldier.md), [`Environment/Gruenderzeit_and_GruenderStreet.md`](Environment/Gruenderzeit_and_GruenderStreet.md), [`Environment/ViaductInd.md`](Environment/ViaductInd.md), [`Performance/GT48_Optimization.md`](Performance/GT48_Optimization.md) and the four guides in `Optimization/` ([`README.md`](Optimization/README.md), [`Ownership.md`](Optimization/Ownership.md), [`Carry.md`](Optimization/Carry.md) and [`HowTo.md`](Optimization/HowTo.md)). Where these notes link to `../AGENTS.md` (Astra's rules), read [`../ART_DIRECTION.md`](../ART_DIRECTION.md). Where they link to `../.agents/skills/...`, her skills are in [`.agents/skills/`](../../.agents/skills/) at the top of the repo. Where they link to the UE 5.9 performance standards, read [`../PERFORMANCE_AND_UE59_STANDARDS.md`](../PERFORMANCE_AND_UE59_STANDARDS.md). Every other link (`file:///D:/...`, `../Environment/...`, `../Character/...`, `../Insignia/...`, `../Performance/...`, `../Vehicles/...`, `../Weapons/...`, `../Sounds/`, `../_archive/...`, `../../workshop/...`, `checks/`, `Links/`, `prompts/`) leads to a file that is only on the PC. Nothing on `D:\` can be reached from the cloud, so say in your report which of those files you would have needed.

# Shamble Frontlines · Start here

## 24 December 2026 · Headquarters · Rear equipment

The owner chose rear study 04 with the muster horns from 03. The split library now has both exhausts, one mains isolator and a pair of horns above the yard. [Compare the 18 Play views](../Environment/Soviet_Base/Signal_Station/Rear.html) and use the [current handoff](../Environment/Soviet_Base/Signal_Station/HANDOFF.md) for the exact four-package delta. The 23 December notes below document the earlier wall split.

**Awaiting visual approval.** Only the local library changed. Isolated Unreal Play measured 59 building draw calls before and after. The front, collision and original paint areas passed comparison. LOD1 and LOD2 use their full triangle budgets. The live game and multiplayer performance remain outside this proof.

## 24 December 2026 · M1 Garand outdoor echo · Second pass awaiting review

[Listen offline](../Sounds/Garand_Echo_Revision/Listen.html) · [Brief](prompts/2026-12-24_astra_garand_echo.md) · [Listening feedback](prompts/2026-12-24_astra_garand_echo_refinement.md) · [First pass](../Sounds/_archive/Garand_Echo_Revision_2026-12-24_First.zip)

The first extension sounded stretched. The revised 0 m and 50 m takes use reflections from each original at native speed, with less lingering sound between shots. All four keep the original first 24,000 stereo frames, peak and loudest 400 ms. Compare Original, Previous and Revised for singles and alternating eight-shot strings. The AMK-9 is a separate reference. No approval or installation yet. The vault and Unreal remain untouched.

## 24 December 2026 · Approved weapon audio · Vault replacement pending

[Claude handoff](../Sounds/Approved/Weapon_Audio_2026-12-24/Claude.md) · [Exact path and hash list](../Sounds/Approved/Weapon_Audio_2026-12-24/Approved.json) · [Owner approval](prompts/2026-12-24_astra_approved_weapon_audio.md) · [Originals](../Sounds/_archive/Weapon_Audio_2026-12-24_Originals.zip)

The owner approved all 11 Medium and 11 Hall shots and only the five distant Small takes. Small is restricted to 50 m and beyond. All 11 enhanced casings replace their originals on installation. The approved folder contains 38 WAVs checked against the exact listening copies. Keep Medium at the original indoor filenames and separate Hall and distant Small in the installation map. This file layout leaves room selection to the game. There is no approved 50 m AMK-9 recording.

The workspace denied the live Obsidian update. All 21 original files still match the verified backup. The installer passed a replica install, repeat install, interruption recovery and conflict test. Claude must verify the source update and handle Unreal. The earlier audition pages are archived and the source scripts were retained.

## 23 December 2026 · Indoor shots and falling casings · Review history, superseded 24 December

[Archived listening pages](../Sounds/_archive/Weapon_Audio_2026-12-24_Reviews.zip) · [Shot checks](../Sounds/Indoor_Revision/Checks/Review.md) · [Casing checks](../Sounds/AmmoFalling_Revision/Checks/Review.md)

The old indoor fade cut off the room. All 33 new previews start from their own outdoor recording and passed the decay, headroom and silence checks. The 11 casing previews preserve the recorded bounces and address ringing and clipped peaks. Both offline players passed their button tests.

## 23 December 2026 · Astra Sound Engineer · Portable release

[Manual installation ZIP](../Tools/AstraSoundEngineer/sound-engineer.zip) · [Scope](prompts/2026-12-23_astra_sound_engineer.md)

The owner chose manual installation of a separate general-purpose skill. It contains eight guides and five tools. All 16 rendering modes ran. A clean extraction passed scene, music stem, measurement and page tests. This package has no game-specific defaults. The original project skill and game assets are unchanged. **Verified 23 December 2026.** The owner installed the user-wide Codex copy at `C:\Users\MErgi\.codex\skills\sound-engineer`. All 15 files matched the release ZIP byte for byte, the local skill validator passed and all five Python tools imported from that folder. Cross-device sync remains unverified. [Verification request](prompts/2026-12-23_astra_verify_sound_engineer.md)

## 23 December 2026 · Sound Tech Artist · Project copy tested

[Listen to the three tests](../Sounds/_work/skill-test/Listen.html) · [Results and listening status](../Sounds/_work/skill-test/Report.md) · [Waveforms](../Sounds/_work/skill-test/Check.png) · [Project skill](../.agents/skills/sound-tech-artist/SKILL.md) · [Saved brief](prompts/2026-12-23_astra_sound_tech_artist.md)

All 11 project files match the ZIP. Four examples made 11 test WAVs with no required fixes. Astra heard ready, motor, rifle in one blind clip and matched all three before opening the key. These are tool tests only. No sound is approved or installed in Unreal. Windows blocked the personal copy and the Unreal prompt archive in this session. Check both destinations before treating the installation as complete. If the skill is absent in a new chat, read the project copy linked above.

## 23 December 2026 · Headquarters · 86 cm wall split

[All 15 captures](../Environment/Soviet_Base/Signal_Station/Headquarters.html) · [Conscript before](../Environment/Soviet_Base/Signal_Station/Review/Split/Occluded.png) · [After](../Environment/Soviet_Base/Signal_Station/Review/Split/Both_Near.png) · [Claude handoff](../Environment/Soviet_Base/Signal_Station/HANDOFF.md) · [UE checks](../Environment/Soviet_Base/Signal_Station/Checks/SplitUE/Audit.json) · [Blender checks](../Environment/Soviet_Base/Signal_Station/Checks/SplitBlender/Scorecard.md)

**The original Signal Station V2 is approved and in Lvl_Design_01. The split awaits review in isolation.** The library Bunker now contains the floor and 86 cm base. Claude needs the four matching upper walls at zero offset, with synchronized LOD settings. The roof, radar, leaves and paint are unchanged. The Conscript is visible behind the cut, with 11 of 15 sampled points visible in the front-left case, up from zero. All 48 routes and 13,068 Shot traces passed. The building added 26 RHI draws before and 58 after in the isolated exterior view. GPU timing was inconclusive. The live wall controller and multiplayer behavior remain open.

## 23 December 2026 · Spent casings · Isolated proof

[Five shapes beside the BreakRifle shell](../Weapons/Casings/Review.html) · [Ink at game size](../Weapons/Casings/Review/Ink.png) · [240 on the street](../Weapons/Casings/Review.html#crowd) · [Claude handoff](../Weapons/Casings/HANDOFF.md)

**Awaiting visual approval.** All five sealed meshes passed Blender and UE 5.9 readback at 60 triangles each with one shared atlas. Stencil 3 keeps the short yellow pistol case distinct from olive steel. With 48 stationary Conscript models, adding 240 cases took median RHI draws from 245 to 260 and GPU time from 5.844 to 5.868 ms. The GPU difference is within run variation. No live edits. Claude owns flight, bounce and removal. Multiplayer cost remains open.

## 23 December 2026 · Signal Station V2 · Approved before the split

[Compare the revisions](../Environment/Soviet_Base/Signal_Station/Review.html#refinement) · [Gate 02](../Environment/Soviet_Base/Signal_Station/Review/UE/Corner02Front.png) · [Hall](../Environment/Soviet_Base/Signal_Station/Review/UE/Hall.png) · [Previous V2 archive](../Environment/_archive/2026-12-23_SignalStation_V2_before_corners.zip)

[Compare V1 and V2](../Environment/Soviet_Base/Signal_Station/Review.html#compare) · [Orbit the model](../Environment/Soviet_Base/Signal_Station/Review.html#studio) · [Unreal view](../Environment/Soviet_Base/Signal_Station/Review/UE/Hero.png) · [16 inside](../Environment/Soviet_Base/Signal_Station/Review/UE/Formation16.png) · [Doors and radar](../Environment/Soviet_Base/Signal_Station/Review/UE/DoorsAndRadar.mp4) · [Assembly and limits](../Environment/Soviet_Base/Signal_Station/HANDOFF.md)

**Prior review, since approved and installed.** These figures describe the one-piece building. At Gate 02, both conduits turn into roof sockets. The concrete foot now clears the arch by 73.5 mm. Check the corner finishes at LOD0 and LOD1. Inside, 27 cabinet faces use six equipment designs in place of the repeated locker bank. Lift the roof and dish together to see the star, grates and exits in the 17.44 × 8.10 m hall.

[Original V2 brief](../Environment/Soviet_Base/Signal_Station/Prompt/2026-12-23_astra_signal_station_v2.md) · [Gate revision](../Environment/Soviet_Base/Signal_Station/Prompt/2026-12-23_astra_signal_station_gate02.md) · [Corner textures](../Environment/Soviet_Base/Signal_Station/Prompt/2026-12-23_astra_signal_station_corner_textures.md) · [Hall request](../Environment/Soviet_Base/Signal_Station/Prompt/2026-12-23_astra_signal_station_hall.md)

The nine placements use **20,948 / 10,478 / 4,646 / 1,880 triangles** at LOD0 through LOD3. Two materials share four texture maps across the assembly. All 48 routes passed in geometry checks and isolated Unreal Play. The player took 14,336 steps with the other 15 positions occupied. A separate collision test passed 31,098 capsule sweeps. See the [exit routes](../Environment/Soviet_Base/Signal_Station/Review.html#hall) and [test limits](../Environment/Soviet_Base/Signal_Station/HANDOFF.md). Multiplayer performance and installation remain open. No gameplay controller is included.

Both [radar and mast](../Environment/Soviet_Base/Signal_Station/Review/UE/SlowTurn.mp4) and [east aerials](../Environment/Soviet_Base/Signal_Station/Review/UE/WhipTurn.mp4) passed the recorded turns. The [isolated editor measurement](../Environment/Soviet_Base/Signal_Station/Checks/UE/Audit.json) was +0.332 ms GPU and +28 RHI draws. At closed Gate 03, unusually long steps of 137 cm and 411 cm at an 80 cm offset reported early wall contact. Retest any future dash movement there.

The [V1 archive](../Environment/_archive/2026-12-23_SignalStation_V1.zip) preserves the previous proof. Its centered frame used 6,658 triangles at LOD1. The occupied hall showed one local player and 15 unpossessed characters. Keep those measurements with V1.

### Approved drawing

[Review the revised Signal Station](../Environment/Soviet_Base/HQ_Concepts_16/Signal_Station/index.html) · [Front and right](../Environment/Soviet_Base/HQ_Concepts_16/Signal_Station/Signal_Station.png) · [Left end](../Environment/Soviet_Base/HQ_Concepts_16/Signal_Station/Entrance_03.png)

The owner selected the wide A2 silhouette for a new 2D study. A single open-grid dish crowns the left tower. The gold wreath follows the front armor panel. The design interprets three entrances as front 01, right 02 and opposite left 03. Use these two views for the design and the in-engine frames above for the finish.

### Earlier options

[Four 2D studies](../Environment/Soviet_Base/HQ_Concepts_16/index.html) compare two wide halls and two L-shaped plans with separate entrances. The team needs space for 16 players. The silhouettes use the supplied wreath insignia and low deck vents. Clearance checks apply only to the selected 3D model.

The owner paused the smaller [Tech Bunker V2](../Environment/Soviet_Base/HQ_Bunker/Review.html) to choose a larger footprint. Its separate proof remains available for comparison.

## 23 December 2026 · Astra · M64 shape approved, dark walnut ready for review

[Switch finishes in 3D](../Weapons/M64_DarkWalnut/Review.html) · [Unreal comparison](../Weapons/M64_DarkWalnut/Review/UEComparisonSideClose.png) · [Gameplay distance](../Weapons/M64_DarkWalnut/Review/UEComparisonSide.png) · [Handoff](../Weapons/M64_DarkWalnut/HANDOFF.md) · [ZIP](../Weapons/M64_DarkWalnut.zip)

This supersedes the earlier pending shape review. The owner liked the M64 and requested darker wood to distinguish it from the AMK-9. Both releases remain available. The dark colour is an isolated UE 5.9 proof awaiting review. Both versions use the same Unreal paths. Only the base colour package differs. No live install or gameplay change.

## 23 December 2026 · Soviet HQ V2 awaiting visual approval

[Compare V1 and V2](../Environment/Soviet_Base/HQ_Bunker/Review.html#compare) · [Doors and radar](../Environment/Soviet_Base/HQ_Bunker/Review/UE/DoorsAndRadar.mp4) · [Three uniforms](../Environment/Soviet_Base/HQ_Bunker/Checks/Readability.md) · [Claude Fable handoff](../Environment/Soviet_Base/HQ_Bunker/HANDOFF.md)

Astra rebuilt the sloped hull, shell, markings and working vestibule in Blender 5.2.3 LTS. V2 reached 88.10% overlap with the original trace and 2.23 texels/cm hull RMS. Isolated Unreal 5.9 Play confirmed automatic LOD1 at 6,430 triangles, 8,046 swept moves, 7,200 cover traces and the six-second door cycle. Review the low silhouette and the red Conscript in shade. The existing lab snapshot predates later character Blueprint changes. Visual approval, live installation, controller work and 48-player performance remain open.

V2 supersedes the [archived V1 package](../Environment/_archive/2026-12-23_SovietHQ_V1.zip). The original tracing and fresh matched V1 images remain in the comparison. The prompts stay with the asset during the live-project hold.

## 23 December 2026 · Astra · M64 static rifle ready for visual review

[Open the model](../Weapons/M64/Review.html) · [Blender plate](../Weapons/M64/Review/Plate.png) · [AMK-9 left, M64 right](../Weapons/M64/Review/UEComparisonSideClose.png) · [Game camera](../Weapons/M64/Review/UELine.png) · [Handoff](../Weapons/M64/HANDOFF.md) · [Complete package](../Weapons/M64.zip)

The editable model, four static levels and isolated UE 5.9 assets are in `Weapons/M64`. The matched hero silhouette reached 91.37% overlap. All 48 stationary display carriers selected LOD1 at game distance. The carry checks scale only. Visual approval, live installation, rigging, reload and gameplay remain open.

## 23 December 2026 · Astra · Comic Word Studio published

[Live studio](https://mergincanli.github.io/Comic-VFX-Studio/) · [Published revision](https://github.com/Mergincanli/Comic-VFX-Studio/commit/2a7df049341dfde6f3c1c7042163e8772a0065e4) · [Public browser checks](../Tools/ComicWordStudio/Proof/Pages.json)

The public version uses original browser-drawn sun and shade illustrations. Keep the game plates, briefs and source references local. Both downloads passed a clean Chrome test on the live page. For the actual Conscript and cobbles use the local studio below.

[Open the studio](../Tools/ComicWordStudio/index.html) · [16 editable looks](../Tools/ComicWordStudio/Proof/PresetGallery.png) · [2048² sample](../Tools/ComicWordStudio/Proof/SampleAtlas_2048.png) · [Launch and export guide](../Tools/ComicWordStudio/README.md)

The local tool previews custom words on the kit’s sun and shade plates and exports outlined SVGs, single PNGs and separate 4 × 4 atlases. [Offline Chrome checks](../Tools/ComicWordStudio/Proof/BrowserChecks.json) covered both atlas sizes. The [decoded sample](../Tools/ComicWordStudio/Proof/SampleAtlas_2048_Verified.json) has 37 px minimum padding and clear borders through mip 5. Use its own manifest. All 191 original ComicBlast files retained their hashes. No Unreal edits. Visual approval and in-engine checks remain open.

## 22 December 2026 · Astra · Sidearms awaiting visual approval

**22 December 2026 · Claude handoff.** [Complete ZIP](../Weapons/Sidearms.zip) · [Implementation prompt](../Weapons/Sidearms/CLAUDE_IMPLEMENTATION.md). Verified all 126 extracted files and both offline viewers. The proposed sidearm slots 5–8 are conditional on availability. Integration remains with Claude. ZIP SHA-256 `dbbbdecbbe4a8127c3c59716db2d4ef51e6b0e0179b5a5c2a0304176bde56428`.

[Orbit and compare](../Weapons/Sidearms/Review.html) · [Unreal lineup](../Weapons/Sidearms/Review/UEGame.png) · [In hand](../Weapons/Sidearms/Review/UEHeldTurn.png) · [48 held](../Weapons/Sidearms/Review/UEDensity.png) · [Evidence and editing](../Weapons/Sidearms/HANDOFF.md)

Nambu 14, Beretta 92F, Makarov PM and Model 29 share one material and two maps. Every authored level passed its triangle cap and UV checks. All 48 visible sidearms on fixed Conscript proxies reached LOD2 in isolated UE 5.9 Play. Inspect grip and ink at native resolution. The proxy uses its original loose grasp. A firing pose and multiplayer remain open. No live install or gameplay edits. The verbatim prompt stays inside the pack until the live-project hold is lifted.

## 22 December 2026 · Astra · Conventional Fire breakup and sparks

[Loops and comparisons](../VFX/ComicBlast_Kit/Review.html) · [Animated Blender proof](../VFX/ComicBlast_Kit/Source/ComicBlast_Break.blend) · [Handoff and checks](../VFX/ComicBlast_Kit/HANDOFF.md) · [Pass 2](../VFX/ComicBlast_Kit/Review_Pass2.html) · [Original poses and silhouettes](../VFX/ComicBlast_Kit/Review_Pass1.html)

Third Blender pass awaiting Mustafa’s visual approval. Rising fire carries the centre while four outer lobes split. All 109 sampled sun frames through .36 s match pass 2. Across 420 ticks the maxima are nine puffs, eight sparks and 1,528 triangles. The revised portion peaks at 1,522. The nine FBXs, packed mask, word atlas, stone, camera and street remain unchanged. Both 1080p60 loops and 18 comparison frames were checked. UE 5.9 import, Niagara, stencil, colour and runtime checks remain with Fable after approval. Nothing installed.

## 22 December 2026 · Astra · Approved wooden chairs installed

[Live comparison](../Environment/Interior%20Props/WoodenChairs/Installation/Review.html) · [Readback and Fable handoff](../Environment/Interior%20Props/WoodenChairs/Installation/Report.md) · [Package hashes and recovery](../Environment/Interior%20Props/WoodenChairs/Installation/Installed.json)

Find the seven examples in `Lvl_Design_01` → `Museum/WoodenChairs`. The 11 assets use `/Game/Shamble/Level-Kit/Props/WoodenChairs`. All six chairs reached LOD2 beside the Conscript and the burst reached LOD3. Play Guard was clean. Keep Shot simple for the back shield and set the wreck component to NoCollision. Fable owns pickup, swing, one-hit state and multiplayer checks.

## 22 December 2026 · Astra · BreakRifle approved and installed

[Interactive proof](../Weapons/BreakRifle/Review.html) · [Unreal carry and comparison](../Weapons/BreakRifle/Review/Plate.png) · [Coordinates, edit guide and checks](../Weapons/BreakRifle/HANDOFF.md)

Image 2 is the accepted drawing. The 116 cm static and five-bone versions, shell and extraction clip passed isolated UE 5.9 import and reload. The Conscript holds it upright. Ink partially closes the ports and lever opening at 135 × 30 px. Half fade darkens like the SP-70. The owner accepted this silhouette. [All eight assets](../Weapons/BreakRifle/Checks/Installation.json) are installed under `/Game/Shamble/Weapons/BreakRifle`. The editor verified all 63 animation samples. Claude owns gameplay. No level, data row, Blueprint or settings changed. The local test project is in `D:\ChetGTP\workshop\br22\test\Lab`. Keep the eight checked packages in the weapon folder as the approved baseline.

## 22 December 2026 · Astra · Five linden finishes installed in the Gym

[Gym views](../Environment/Linden/Installation/Review.html) · [Checks, limits and rollback](../Environment/Linden/Installation/Report.md) · [Installed paths and hashes](../Environment/Linden/Installation/Installed.json)

Mustafa approved all five finishes. Open `Lvl_Design_01` and select `Museum/Linden` beside the original blossom in `Museum/UrbanFlora`. At Y −6910 cm, follow increasing X from 2050 to 4770 cm for Courtyard BlossomLush and Green, then Street Lush, Normal and WarmSun. The original blossom stays available for comparison.

The 16 packages live under `/Game/Shamble/Level-Kit/Foliage/Linden`. Keep both low Courtyard crowns beside paths and away from action the player must see. Check each new sightline from the gameplay camera. Sway remains off pending a separate cost review.

### Approved Stage 2 studies · 22 December 2026

[Boulevard and close-ups](../Environment/Linden/Variants/Review.html) · [Sightlines](../Environment/Linden/Variants/Review.html#cover) · [Scorecard](../Environment/Linden/Variants/Report.md) · [Approved Stage 2 direction](../Environment/Linden/Look/Review.html)

**Option B locked. All trees use Render CustomDepth Pass ON with Custom Depth Stencil Value 3. Never test Custom Depth OFF again.** The painted sprigs, smooth tier normals and stencil treatment are approved. Preserve the separate Shape and Look studies as history.

The isolated UE 5.9 Ultra Play study selected LOD2 for all five finishes. The earlier review request in Variants is closed. Use the Gym report above for live checks and the Variants folder for the approved Blender files.

## 21 December 2026 · Astra · Street linden shape study

[Compare the game camera, close-up and silhouettes](../Environment/Linden/Shape/Review.html) · [Blender source](../Environment/Linden/Shape/SM_Flora_Tree_Linden.blend) · [Measurements](../Environment/Linden/Shape/Report.md). Five uneven tiers leave the fork open. The guide and wood measure 22.56% open from the side and 20.98% at the game camera. The rear soldier disappeared behind the low left spray after a small step. **Approved with refinements carried into the [painted study](../Environment/Linden/Look/Review.html).** The preserved study contains no cards or exports. The existing blossom and installed plants stay separate.

## 20 December 2026 · 19:54 CET · Astra · Industrial brickwork approved and installed

[Compare the factory and chimney](../Environment/Gruenderzeit/Viaduct/WorksReview/index.html) · [Assembly](Environment/ViaductInd.md) · [Measurements and verification](../Environment/Gruenderzeit/Viaduct/Checks/Industrial.json)

Both brick finishes now keep their intended scale on the factory walls, gables and 8 m chimney. Four upper end bays use a dedicated 360 cm wall at unit scale. The main library has 71 meshes across the three kits. Both Works and all four district maps passed local Play. The older standalone preview retains its original choice of trim. The owner approved this revision. [Cleanup](Cleanup/CleanupGruenderzeit.md) removed the rollback ZIP and verified both brick finishes.

## 20 December 2026 · Astra · Allied Peacekeeper and SP-70 installed

[Live proof](../Character/The%20Allies/Peacekeeper/SP70_Integration/Review.html) · [Checks and rollback](../Character/The%20Allies/Peacekeeper/SP70_Integration/README.md). Use the three Museum/SP70 pawns in Lvl_Design_01. The four shared Blueprint changes supersede the corresponding Run 20 snapshot. Claude Fable owns shotgun behaviour and sound. LOD3 mitts and network performance remain open.

## 20 December 2026 · 19:14 CET · Astra · Large viaduct arches approved and installed

[Compare Quarter and Klinker](../Environment/Gruenderzeit/Viaduct/ArchReview/index.html) · [Assembly guide](Environment/ViaductInd.md) · [Technical checks](../Environment/Gruenderzeit/Viaduct/AUDIT.md)

Both turns now use the correct brick width on the walls and follow the vault without skew. Four arch halves and two end supports were updated in Blender, ShambleFrontlinesUnreal and ViaductProof. The straight and broken spans passed inspection unchanged. Both bend maps and both district maps passed local Play. The owner approved the large arches. [Cleanup](Cleanup/CleanupGruenderzeit.md) removed the two rollback ZIPs and verified both brick finishes.

## 20 December 2026 · Astra · Gründerzeit vault approved and installed

[Compare both finishes](../Environment/Gruenderzeit/District/Polish/Review.html#stills). The corrected pedestrian passage spans 15 Quarter or 21 Klinker courses. The three updated meshes passed six installed-map Play runs. [Cleanup and retained assets](Cleanup/CleanupGruenderzeit.md).

## 20 December 2026 · 17:20 CET · Astra · Gründerzeit polish installed

[Review the matching pans](../Environment/Gruenderzeit/District/Polish/Review.html) · [How to assemble it](../Environment/Gruenderzeit/District/Polish/AUDIT.md). All nine maps reopened and passed Play, including the unchanged street routes and the curved railway controls. The 70 meshes now include a writable plate and a factory return. All four districts have 652 placements. The corrected comic pass is local to these maps. The local timing sample leaves 48-client performance unverified. Earlier installation totals are historical.

**Art handover for Mustafa and the next Codex chat · 20 December 2026**  
[Visual guide](Links/ArtHandover.html) · [Decisions and mistakes](ART_NOTES.md) · [How to work and verify](WORKFLOW.md) · [Mustafa’s Unreal placement guides](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/Placement_Guides/index.html)

**Local asset library** · Mustafa keeps game assets in `D:\ChetGTP\outputs` before importing them into Unreal. Use [Docs](./) for shared context, decisions and directions to the files. Study earlier deliveries across the library when they help with a similar task. Keep source, exports and proofs in the subject folder and check which revision actually reached the game.

| Looking for | Start here |
|---|---|
| Townhouse Quarter · 20 Dec 2026 | [Find a part](../Environment/Townhouse%20Quarter/index.html) · [Assembly](../Environment/Townhouse%20Quarter/README.md) · [Consolidation and checks](Cleanup/CleanupTownhouseQuarter.md). All 70 building and proof imports match. Five newer corners and eight damage exports remain outside the game. |
| Vegetation · 20 Dec 2026 | [Illustrated catalogue](../Environment/Vegetation/index.html) · [ZIP cleanup](Cleanup/CleanupEnvironmentZips.md) · 57 current meshes, two proofs and 21 maps verified. The VinedMoss path now resolves through the Townhouse link. |
| Workshop cleanup · 20 Dec 2026 | [Workshop by chat and asset](Cleanup/CleanupWorkshop.md) · [Cleanup history](Cleanup/CleanupHistory.md) · [GT48 recovery](Cleanup/CleanupGT48.md) · [Shared dependencies](Cleanup/CleanupSharedTools.md). GT48 now uses 1.86 GB after 3.68 GB was freed. |
| Faction art | [Allies flag and insignia](../Insignia/Allies/V01/README.md) · [Compare finishes](Links/ArtHandover.html#allies) |
| Characters | [Imperial Soldier](Characters/Imperial_Soldier.md) · [Soviet Conscript](Characters/Conscript.md) · [Run 20 source and checks](../Character/The%20Soviets/Conscript/Current/README.md) · [Conscript cleanup and recovery](Cleanup/CleanupConscript.md) |
| Vehicles | [Empire Hornet](../Vehicles/The%20Empire/Hornet/HANDOFF.md) · [Soviet Leaper](../Vehicles/The%20Soviets/Leaper/Handoff.md) · [Leaper review history](Links/Leaper_Reviews.html) |
| Weapons and sounds | [AMK9](../Weapons/AMK9/HANDOFF.md) · [TYPE-69, formerly filed as SMG](../Weapons/TYPE-69/HANDOFF.md) · [Local audio](../Sounds/) · [Engine sound notes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/sound/SOUND.md) |
| Performance | [48-player optimization history, Blueprint behavior and test instructions](Performance/GT48_Optimization.md) · Installed 19 December 2026 at 21:32 CET. The 48-client target remains open. |
| World | [Gründerzeit library](../Environment/Gruenderzeit/index.html) · [Assembled railway district](../Environment/Gruenderzeit/District/index.html) · [Viaduct and industrial works](Environment/ViaductInd.md) · [Gründerzeit building and street assembly guide](Environment/Gruenderzeit_and_GruenderStreet.md) · [Environment](../Environment/) · [Current kit sources](WORKFLOW.md#which-copy-to-trust) · [Placement guides](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/Placement_Guides/index.html) |

Open [the dressed street after the flower rollout](../Environment/Flower_Rollout/Views/After/Street.png) at 100%. Find the soldier first. Then look for deep openings, gaps in the greenery and variation across repeated pieces. Use [the earlier leaf-knot street](../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/After/Example.png) to judge the hanging ivy.

## Find the right starting point

- **A new tree.** Both environment skill copies include the [tree guide](../.agents/skills/environment-tech-artist/references/stylized-trees.md). [21 December checks and scope](ART_NOTES.md#new-trees) keep the approved 15 December plants separate.
- **An environment asset needs a check.** [Six tested skill upgrades · 16 December](checks/Environment-skill.md) covers seams, repeated marks, camera matching, hanging plants, protected production data and rendering cost. Both skill copies are current. The five corner corrections still await rollout.
- **A soldier needs modelling or paint.** Start with [Senior Tech Artist](../.agents/skills/senior-tech-artist/SKILL.md) and [the Imperial Soldier example](Characters/Imperial_Soldier.md). For the current Conscript source see [character workflow](WORKFLOW.md#character-sources).
- **Character animation.** Start with [Animation Tech Artist](../.agents/skills/animation-tech-artist/SKILL.md). The 20 December 2026 update covers Run 20 handoffs, between-frame contact and independent rebuilds. [Case measurements](../.agents/skills/animation-tech-artist/references/conscript-runtime.md) · [Portable skill ZIP](Skills/animation-tech-artist.zip).
- **A vehicle needs work.** Start with [Leaper and Hornet](Links/ArtHandover.html#vehicles). For a paint or shape change, read [Vehicle appearance](ART_NOTES.md#vehicle-appearance). For source files, rigging, export or Play tests, use [Vehicle workflow](WORKFLOW.md#vehicle-workflow). For planted feet, [compare the same leg in 23 poses](checks/Leaper-contacts.html).
- **An image looks wrong.** [Diagnose a screenshot](ART_NOTES.md#diagnose-a-screenshot) pairs each mistake with a view that would have caught it.
- **A piece is missing from the shelf.** [Gym locations](WORKFLOW.md#gym-locations) gives the current rows and separates the Museum from the dressed examples.
- **A proof is approved.** [Prove a rollout](WORKFLOW.md#prove-a-rollout) shows how to find the full family and check what must survive. [Compare files on disk](checks/README.md) before trusting an old export.

**Source trap** · The production flower FBXs are in [Flower_Rollout](../Environment/Flower_Rollout/FBX/). Re-exporting the older UrbanFlora_V2 study alone would lose the flower data in UV2–UV4.

## Open a new chat

Use `D:\ChetGTP` as the workspace. Paste the following, then add your brief. The files are the handover. The new chat can work without the old transcript.

```text
Continue Shamble Frontlines as Astra. Read D:\ChetGTP\outputs\AGENTS.md and D:\ChetGTP\outputs\Docs\README.md first. Archive my task prompt verbatim as directed. Load the relevant art skill and read the matching sections of ART_NOTES.md and WORKFLOW.md. Compare the newest delivery record with the actual source and a game-camera reference. Keep proofs separate from production and follow the stop point in my brief. If this is all I send, tell me where we left off and wait for my brief.
```

## What to read first

1. Follow the [prompt archive rule](../AGENTS.md#task-prompt-archive) before work, including task-changing follow-ups. Save the original words in [docs/prompts](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/prompts/). [Art direction and installation rules](../AGENTS.md) govern the project. This dated packet explains the decisions behind them. Check for newer instructions beside the work. The latest explicit brief sets the scope.
2. Load `$environment-tech-artist` for the world, `$senior-tech-artist` for units and `$animation-tech-artist` for character motion. Choose the relevant row below and inspect the actual image, asset and audit. [Art notes](ART_NOTES.md) explain what Mustafa saw and which changes held up.
3. For Unreal work, read the [project index](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/README.md), [engine handoff](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/HANDOFF.md) and **newest entries** in the [changelog](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/CHANGELOG.md). The engine handoff predates several art revisions. Check the current files before relying on an old count or screenshot.

## Where the work stands

| Area | State at handover | Start with |
|---|---|---|
| Environment library · 20 Dec 2026 | **Five superseded folders parked, nothing deleted.** Quarter, Quarter_Textures, Vined_Moss, Quarter_Roof_Blockout and Flower_Proof moved to `outputs/_holding`, so Environment shows the kits in use. All 399 files matched by SHA-256 and 14 guide links were updated. The later GroundEdge cleanup retired its import link. **Open:** the holding folder waits for Mustafa’s word, and some workshop scripts still look in the old places. | [What is parked and how to undo it](../_holding/README.md) · [Cleanup note](Cleanup/CleanupEnvironmentHolding.md) · [Inventory](Consolidation/Inventory.md) · [Plan](Consolidation/MovePlan.md) · [Move log](Consolidation/move_log.csv) · [What is in each Environment folder](../Environment/index.html), update its entry when you add or change a kit |
| Allies · 19 Dec 2026 | **V01 art proof for review.** The US eagle and European star ring share one mark. Two flag finishes, a transparent insignia and a compact roundel passed export checks. No Unreal installation or approval. | [Flag](../Insignia/Allies/V01/Review/Flag.png) · [Masters and PNGs](../Insignia/Allies/V01/README.md) · [Checks](../Insignia/Allies/V01/Review/Verification.txt) |
| Workshop cleanup · 20 Dec 2026 | Removed 19.11 GB of verified duplicates and generated files. All 68 modular parts, the Unreal project and retained performance inputs passed hash checks. | [What to keep and how to restore exports](../../workshop/gruender_library/Storage.md) · [First cleanup inventory](../../workshop/gruender_library/Candidates.csv) |
| Gründerzeit workshop · 20 Dec 2026 | Retired 10.54 GB of scratch projects and outdated tests. The kit workspaces now use 0.27 GB on disk. All 68 modules and four maps are preserved. | [Retained dependencies and cleanup results](../../workshop/gruender_library/Storage.md) |
| Gründerzeit library · 20 Dec 2026 | One folder now holds Building, Street, Viaduct and District. The 68 FBX files, both brick finishes, six Blender masters and all four levels remain available. | [Browse the library](../Environment/Gruenderzeit/index.html) · [Storage and file locations](Environment/Gruenderzeit_and_GruenderStreet.md#library-layout) |
| Railway district · 20 Dec 2026 | **All three approved kits installed in UE 5.9.0.** Open `L_Gruender_District` in Shamble → Maps and pilot **District Overview**. Quarter and Klinker share the same 646 placements by day and [at dusk](../Environment/Gruenderzeit/District/index.html#compare-dusk). All four passed Play checks. The first three are approved. [Klinker dusk](../Environment/Gruenderzeit/District/KlinkerDusk_Wide.png) is ready for review. No 48-client measurement. | [Live views and searchable plan](../Environment/Gruenderzeit/District/index.html) · [Assembly](Environment/Gruenderzeit_and_GruenderStreet.md#use-the-installed-district) · [Tests and settings](../Environment/Gruenderzeit/District/Report.md) |
| Viaduct & Works · 20 Dec 2026 | **All 29 Phase 3 meshes installed in UE 5.9.0.** Open `L_Viaduct_Works` or `L_Viaduct_Works_Klinker` for the straight bridge, siding and factory. `L_Viaduct_Curves` holds the five ground runs. Both elevated bends levels remain unchanged. | [Live examples and calculator](../Environment/Gruenderzeit/Viaduct/Installation/Works/index.html) · [Assembly guide](Environment/ViaductInd.md) · [Checks](../Environment/Gruenderzeit/Viaduct/Installation/Works/Report.md) · [Elevated curves](../Environment/Gruenderzeit/Viaduct/Installation/index.html) · [Planner](../Environment/Gruenderzeit/Viaduct/Review.html#bridgeplan) · [Proof scorecard](../Environment/Gruenderzeit/Viaduct/AUDIT.md) |
| GründerStreet · 20 Dec 2026 | **All 13 approved Phase 2 meshes installed.** [Rechecked unchanged](../../workshop/gstreet/approved-check/Verification.md) with pixel-identical day, dusk and uninked views. Thirteen meshes include the two separate covers. GroundEdge levels and the approved corner were checked in Blender and UE 5.9. Ten movement routes passed. The owner accepted the original fine lantern spike after motion review. [Live dusk view](../Environment/Gruenderzeit/District/Dusk_Street.png). | [Street review](../Environment/Gruenderzeit/Street/Review.html) · [Dusk](../Environment/Gruenderzeit/Street/Views/UE_Dusk.png) · [Audit](../Environment/Gruenderzeit/Street/AUDIT.md) · [UE notes](../Environment/Gruenderzeit/Street/Checks/UE_Proof.md) |
| Gründerzeit · 20 Dec 2026 | **All 26 approved V1.1 meshes installed.** The shared casement now has its grip inside. All 25 other meshes, the approved breach and both brick finishes are unchanged from the reviewed build. Eight player routes passed in isolated UE 5.9. The cutaway is staged. Superseded copies were retired. [Seven factory wall and insert types](../Environment/Gruenderzeit/Viaduct/Installation/Works/Report.md) installed 20 Dec. The other 19 complete the [live corner kit](../Environment/Gruenderzeit/District/Quarter_Wide.png). | [Visual review](../Environment/Gruenderzeit/Building/Review.html) · [Window](../Environment/Gruenderzeit/Building/Views/Blender_Casement.png) · [Assembly](../Environment/Gruenderzeit/Building/Kit_Gruend_SOURCE.blend) · [Audit](../Environment/Gruenderzeit/Building/AUDIT.md) · [Unreal checks](../Environment/Gruenderzeit/Building/Checks/UE_Proof.md) |
| Imperial Soldier · 19 Dec 2026 | Empire infantry. Painted SOURCE and GAME verified in Blender. Mustafa reports another chat implemented him. The inspected UE 5.9 checkout does not yet confirm the Imperial package or pawn. | [Guide](Characters/Imperial_Soldier.md) · [Visuals](Links/ArtHandover.html#imperial) · [3D viewer](../Character/The%20Empire/Imperial%20Soldier/Review/Imperial_Soldier.html) · [Checks](../Character/The%20Empire/Imperial%20Soldier/Checks/) |
| Optimization · 20 Dec 2026 | **Isolated Stage 1.** A CSV worker hit binned allocator cleanup in stock and game. Measurement runs used MiMalloc. Review the original repeat ranges before judging a 1 ms difference. No new live changes. | [Start here](Optimization/README.md) · [Review](../Performance/Stage1_2026-12-20/Review.html) · [Stacks](../Performance/Stage1_2026-12-20/Fault/README.md) |
| Performance · 19 Dec 2026 | **Ownership fix installed with TYPE-69 support.** Both weapons passed 166 checks. Enabled ticks fell from 650 to 225 on the local 48-character map. The short proxy trial cannot establish a regression. The 48-connection budget remains open. Standalone candidate retired. | [Gameplay comparison](../Performance/GT48/Installation/Review.html) · [Installed changes](../Performance/GT48/Installation/Report.md) · [Prior proxy trial](../Performance/GT48/Report.md) · [UE 5.9 performance standards](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/PERFORMANCE_AND_UE59_STANDARDS.md) · [Flame graphs](../Performance/UE59_48/2026-12-19/Review.html) · [Capture inventory](../Performance/UE59_48/2026-12-19/Evidence.md) |
| Ground & verges · 20 Dec 2026 | **One GroundEdge kit in use.** All 12 FBX and 53 texture imports resolve directly. The old alias and standalone preview are gone. Use `/Game/Shamble/Maps/L_GroundIntegration_Test` in the game. | [Walkthrough](../Environment/GroundEdge/Review.html) · [Placement](../Environment/GroundEdge/Guides/Placement.md) · [Sources](../Environment/GroundEdge/Source/Reference/Artwork.html) · [Cleanup](Cleanup/CleanupGroundEdge.md) · [Recorded checks](../Environment/GroundEdge/Checks/Reimport.json) |
| SP-70 · 20 Dec 2026 | **Installed in UE 5.9.** 102 cm shotgun with 56 editable parts and four LODs. See the [Play poses](../Character/The%20Allies/Peacekeeper/SP70_Integration/Review.html) for the visual fit. Gun rules remain provisional. | [Model and 3D viewer](../Weapons/SP70/Review.html) · [Handoff](../Weapons/SP70/HANDOFF.md) · [Lineup](../Weapons/SP70/Review/Comparison.png) |
| Side-fed SMG · 18 Dec 2026 | Revision 02 for review. The magazine bends forward in plan only. The hold matches AMK-9 roll and clears Run 05 A. No Unreal import. | [Model review](../Weapons/TYPE-69/Review.html) · [Three views](../Weapons/TYPE-69/Review/Orientation.png) · [Equipped](../Weapons/TYPE-69/Review/Equipped.png) · [Handoff](../Weapons/TYPE-69/HANDOFF.md) · [Earlier concept](../Weapons/TYPE-69/Concept/Plan.md) |
| Soviet Conscript · 20 Dec 2026 | Run 20 installed and tested in UE 5.9. AMK-9 uses A with a brief B on a quick rise. TYPE-69 runs in B. Keep one current kit. | [Edit and rebuild](Characters/Conscript.md) · [Play checks](../Character/The%20Soviets/Conscript/Current/Checks/Live.json) · [22 ZIPs retired, 5.18 GB freed](Cleanup/CleanupConscript.md#shared-archive-cleanup) |
| Leaper · Soviets · 16 Dec 2026 | Blender Stage 2 delivered 14 Dec. Unreal Assistant imported all four levels on 15 Dec and recorded procedural walking in Play on 16 Dec. The old name Sickle and the “import pending” note predate that work. Full Blender skin and clearance sign-off remains unconfirmed. Part 3 awaits Q43–49 and approval. | [Blender handoff](../Vehicles/The%20Soviets/Leaper/Handoff.md) · [Unreal §§1–16](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/LEAPER.md) · [Open decisions](https://github.com/Mergincanli/Shamble-Frontlines-Unreal/blob/78e5d0f822a33c4a241777e32a8d285b8cfb90e2/docs/OPEN.md) |
| Hornet 11 · Empire · 16 Dec 2026 | Unreal Assistant installed the enlarged vehicle on 14 Dec. In Lvl_Design_01 look under Vehicles/Hornet next to House A. Use the imported size for blocking. The early fitted camera and paint trials are comparison records. | [Source handoff](../Vehicles/The%20Empire/Hornet/HANDOFF.md) · [FBX review](../Vehicles/The%20Empire/Hornet/Review/FBX_Report.md) · [Unreal §§1–2](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/HORNET.md) |
| Lindens · 22 Dec 2026 | Two meshes and five approved finishes in `Museum/Linden`. Keep the older Gym blossom for comparison. | [Gym](Links/ArtHandover.html#linden) · [Installation](../Environment/Linden/Installation/Report.md) · [Approved variants](../Environment/Linden/Variants/Review.html) |
| Petals · 15 Dec 2026 | Installed on all 14 V2 meshes. Shared MI_Flora_Petals, 195 heads, stable turns and mirrors. The old proof was isolated. | [Before and after](../Environment/Flower_Rollout/Review.html) · [Current sources](../Environment/Flower_Rollout/README.md) |
| Urban flora V2 · 15 Dec 2026 | Twelve rebuilt heroes plus blossom grass and fallen petals. Installed in the Gym at the original mesh paths. [Play views and saved actor list](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/UrbanFloraV2.md). | [Pre-petal comparison](../Environment/UrbanFlora_V2/Audit.html#compare) · [Placement](../Environment/UrbanFlora_V2/PLACEMENT.md) · [Checks](../Environment/UrbanFlora_V2/Checks/Review.md) |
| Urban flora V1 · 15 Dec 2026 | Keep all six original ground scatter meshes. Twelve hero meshes were replaced in place by V2. | [Flora guide](../Environment/UrbanFlora/Audit.html) · [Placement](../Environment/UrbanFlora/PLACEMENT.md) · [Evidence](../Environment/UrbanFlora/Checks/Review.md) |
| Street infrastructure · 15 Dec 2026 | The Unreal Assistant installed 14 meshes, four textures and two materials. All 20 saved packages matched the delivery on 16 Dec. | [Street review](../Environment/StreetProps/Audit.html) · [Placement](../Environment/StreetProps/PLACEMENT.md) · [Readback](../Environment/StreetProps/Checks/StreetProps_UE59.json) |
| Townhouse | Production kit. Square door pillars, continuous pilasters, 240 cm cut and 250 cm mansard. Weathered green A is installed. | [Roof and houses](../Environment/Townhouse%20Quarter/Quarter_UE/Audit_Roof.html) · [Openings](../Environment/Townhouse%20Quarter/Quarter_UE/Audit_Openings.html) · [Placement](../Environment/Townhouse%20Quarter/Quarter_UE/PLACEMENT.md) |
| Shutters | Bare, open and closed options. Straight balconies slide. Windows and diagonal balconies swing. | [Chooser · old shelf locations](../Environment/Townhouse%20Quarter/Quarter_Opening_Choices/Openings.html) · [Sliding controls](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/Placement_Guides/Sliding.html) |
| Plaster | Repeated cream corner patches removed. Thirty hand-placeable decals installed. The teal stone UV repair was on both **bare** window variants. | [Before, clean and dressed](../Environment/Townhouse%20Quarter/Quarter_UE/Decals/Review.html) · [Sizes](../Environment/Townhouse%20Quarter/Quarter_UE/Decals/PLACEMENT.md) |
| Brick | Flat, half and full are per-wall choices. Raised bricks and loose wear are installed as optional proofs. Clean wear-free paint covers the plain flat wall only. | [Mortar](../Environment/Townhouse%20Quarter/Brick_Proof/Fidelity/Review.html) · [Tool and wear](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/Placement_Guides/Bricks.html) |
| Cut-corner brick alignment | Five corrected FBXs exist **separately**. The production files differ. Check the actual installed mesh before considering a rollout. | [Seam comparison](../Environment/Townhouse%20Quarter/Brick_Proof/Fidelity/Joint/Before_After.png) · [Proof folder](../Environment/Townhouse%20Quarter/Brick_Proof/Fidelity/Joint/) |
| Foliage | Leaf knot A installed on all five vine starts and the curtain pads. Adjustable material edges. Ground moss remains upright. | [Current audit](../Environment/Quarter_UE/Foliage_Audit.html) · [Edge controls](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/FOLIAGE.md) |
| Damage | Stage 2 approved. Sixteen shapes, four painted in brick and plaster. Twelve still need new-surface paint. Stage 3 awaits a brief. | [Review and piece table](../Environment/Townhouse%20Quarter/Quarter_Damage/Review.html) · [Proof only](../Environment/Townhouse%20Quarter/Quarter_Damage/Proof/) |

**Flower delivery · 15 December 2026.** [The installed flower finish](../Environment/Flower_Rollout/Review.html) uses the approved folds with individual rotations, mirrored strokes and warm grey-brown lines on white heads. Use [the current FBXs](../Environment/Flower_Rollout/FBX/) for reimports. The old [three-plant proof](../_holding/2026-12-20_Environment/Flower_Proof/Review.html) was only in a separate project. No cleanup is needed in the live Gym. The geometry and actor checks passed. The added shader work is measured in instructions. Actual GPU time remains open.

**Production flora · 15 December 2026.** [Urban flora V2](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/UrbanFloraV2.md) is installed in Lvl_Design_01. Copy pieces from Museum/UrbanFlora at Y −5900. The twelve original hero mesh paths in UrbanFlora/Meshes now hold V2. Blossom grass and fallen petals sit beside the tree. The six old scatter types still use the original materials. V2 paints and materials live in UrbanFloraV2. The [standalone comparison](../Environment/UrbanFlora_V2/Audit.html#compare) uses a separate mesh folder for preview. Avoid duplicating it into the live project. Four Play frames from a fresh disk copy show the installed meshes. The later [short turn](../Environment/Flower_Rollout/Review.html#motion) covered seven roses. Wind, PCG distribution and GPU time still need separate tests.

**Earlier study · 15 December 2026.** [Urban flora V1](../Environment/UrbanFlora/Audit.html) has a Blender street study, individual views and a separate UE 5.9 package. Use [the courtyard recipe](../Environment/UrbanFlora/Courtyard.json) to recreate the plant placements. The kit has its own printed edges. Keep the existing adjustable ivy material and five vine pieces independent. Mustafa asked for a rebuild after finding the flowers flat, the masses solid and the leaves noisy. Use the comparison above.

**Street furniture · installed 15 December.** Compare [the earlier E7 Play view](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/level_design_01/gym_play_E7_dressed_front.jpg) with the [Blender lighting studies](../Environment/StreetProps/Audit.html). Keep the 14 mesh names, UV layout and independent glass control together if revising it. The original delivery page predates the Unreal Assistant’s installation.

**Brick variety.** The Blueprint, four meshes and twelve paint-proof assets live under `/Game/Shamble/Proofs/Brick/Variety`. The 1080p four-wall comparison used a private Play copy. The Gym has its own comparison at `Gallery/E6_BrickVariety` with a fourth wear example. The older `Proof_Brick` experiment is separate.

**No task is implied by this packet.** Keep the alternate finishes, the corner proof and the unfinished damage set separate until Mustafa requests a change. If he asks for the next damage stage, start with the [Stage 3 checklist](WORKFLOW.md#damage-stage-3).

## How to collaborate

- Take a detailed brief as the working agreement. Resolve routine choices from the files. Ask about a real ambiguity that affects the result, the agreed stop point or a required permission. Avoid asking Mustafa to choose a settled look again.
- He picks by eye in the game camera. Put a direct link to the comparison first. Explain the most visible change, what stayed fixed and any untested behaviour. A small table can support a choice. Never tune an image to a percentage.
- Preserve creative control. Prefer usable bare pieces, optional dressing, independent controls and repeatable seeds where variety matters. Keep the approved finish recoverable.
- If a miss shows up in a screenshot, explain the specific miss, inspect the related pieces and add a repeatable check. Only revise the pieces in scope. For a requested prompt, give one copyable block in chat.
- After a significant milestone update the affected row, the gallery caption and the linked evidence together. Record who installed what, when, and which questions remain open. Keep permanent rules in `outputs\AGENTS.md` and Unreal history in its own changelog. Earlier proofs are useful records of what was tried.

[Optional file comparison](checks/README.md) covers the 14 December baseline and the separate flower delivery. A later change deserves inspection. A matching file alone cannot prove it looks good.
