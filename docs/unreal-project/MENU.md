# The in-game menu and Graphics Quality

Written 15 December 2026, 14:30, by the Unreal Assistant. A placeholder menu: the real menu design comes later.

**Status:**
- The menu works and was checked in Play.
- The per-level rules are in `Config/DefaultScalability.ini`. Unreal reads that file only when the editor starts, so the rules are **not yet active in the editor that wrote them**.
- The per-level check (four captures, times, LODs, texture sizes) is still to do after a restart. Section 7 says what remains.

## 1. What the player sees

- **Escape or P** opens and closes the menu. Both keys are on `IA_Menu` in `IMC_Default`. In Play-in-Editor, Escape stops Play, so use P there.
- **The panel:** a dark panel (black at 70% opacity) in the middle of the screen, with white text and Unreal's plain buttons. No styling work yet.
- **Main page:** Resume, Options, Main Menu. Main Menu is a placeholder: it only shows "Coming later".
- **Options page:** Graphics Quality with Low, Medium, High and Ultra, and Back. The current level's button is amber; the others are white.
- **A choice applies at once** and is saved in Game User Settings (section 5).
- **The game keeps running** while the menu is open; nothing pauses.
- **While it is open, input goes to the menu only:**
  - The mouse drives the menu.
  - The soldier does not aim, fire or turn to the cursor.
  - No game key reaches him or the Hornet. This includes the movement keys, so he stops walking.
- **Closing it** (Resume, Escape or P) gives the controls back as Begin Play set them: a free cursor, Game and UI input, no mouse lock.

## 2. The assets

| Asset | What changed |
| --- | --- |
| `/Game/Shamble/UI/Menu/WBP_GameMenu` | New. The panel, both pages and their logic. |
| `/Game/Shamble/Core/Input/Actions/IA_Menu` | New. A Boolean action. |
| `/Game/Shamble/Core/Input/IMC_Default` | Two mappings added: Escape and P to `IA_Menu`. |
| `/Game/Shamble/Core/BP_ThirdPersonPlayerController` | Opens and closes the menu; puts the editor's quality back when Play-in-Editor stops. |
| `/Game/Shamble/Core/BP_ThirdPersonCharacter` | New variable `bMenuOpen`. His facing in Tick skips while it is true. Nothing else changed. |
| `Config/DefaultScalability.ini` | New file: the rules on top of Unreal's levels (section 4). |

## 3. How it works, Blueprint by Blueprint

**`BP_ThirdPersonPlayerController`.** The menu lives in the controller, so it works whether he walks or rides the Hornet.
- **`IA_Menu` event (Started):** if `bMenuOpen`, it calls `CloseMenu`; otherwise `OpenMenu`.
- **`OpenMenu`:**
  1. The first time only, it records the quality levels (`RememberEditorQuality`). Only the menu changes them, so these are the levels Play started with.
  2. It makes `WBP_GameMenu` once and adds it to the screen (Z order 50), on its main page.
  3. It sets `bMenuOpen` on itself and on the soldier, and releases aim and camera turn (the camera's `bAimHeld` and `bTurnHeld`).
  4. It sets the input mode to **UI Only**, with the menu focused. Then no key or click reaches the game. This also stops the Hornet, which reads raw keys.
- **`CloseMenu`:** removes the menu, clears both `bMenuOpen`, shows the cursor and sets **Game and UI**, no lock, as Begin Play does.
- **`RememberEditorQuality` / `RestoreEditorQuality`:** the 11 quality groups (`sg.*`) and the resolution, in the variables `Ed...` (category Menu|Editor quality).
- **`ReceiveEndPlay`:** in a Play-in-Editor world (map names start with `UEDPIE_`), it puts those levels back and saves them. A packaged game keeps the player's choice.

**`WBP_GameMenu`:**
- `ShowMain` and `ShowOptions` switch the pages.
- `RefreshQuality` reads Game User Settings' overall level and makes that button amber. It shows -1, and no amber button, when the groups differ.
- `ApplyQuality(Level)`:
  1. `SetOverallScalabilityLevel(Level)`
  2. `ApplyNonResolutionSettings`. This applies the levels without touching the window or the screen resolution.
  3. `SaveSettings`
- **`OnKeyDown`:** while the menu is open, keys come here. If the key is one of `IA_Menu`'s keys (asked from Enhanced Input, so `IMC_Default` stays the one place they are set), it closes the menu.
- **Construct:** sets `bIsFocusable`, so the menu can take keyboard focus.

**`BP_ThirdPersonCharacter`:** in Tick, "Facing: turn to the aim point" now also needs `bMenuOpen` false.

## 4. The four levels and the rules on top

The menu uses Unreal's own scalability levels: Low = 0, Medium = 1, High = 2, Ultra = 3 (Unreal's Epic). Cinematic is not offered. `Config/DefaultScalability.ini` adds the project's rules. Every line, with Unreal's value it replaces:

| Section | Line | Unreal's value | Why |
| --- | --- | --- | --- |
| `[ScalabilitySettings]` | `PerfIndexValues_ResolutionQuality="100 100 100 100 100"` | `"50 71 87 100 100"` | The screen resolution stays at 100% on every level |
| `[ViewDistanceQuality@0]` | `r.ViewDistanceScale=1.0` | 0.4 | Nothing within 65 m is culled |
| | `r.SkeletalMeshLODBias=3` | 2 | Skeletal meshes: LOD3 or their last |
| | `r.ForceLOD=3` | not set (-1) | Static meshes: LOD3 or their last |
| `[ViewDistanceQuality@1]` | `r.ViewDistanceScale=1.0` | 0.6 | |
| | `r.SkeletalMeshLODBias=2` | 1 | LOD2 |
| | `r.ForceLOD=2` | not set | LOD2 |
| `[ViewDistanceQuality@2]` | `r.ViewDistanceScale=1.0` | 0.8 | |
| | `r.SkeletalMeshLODBias=1` | 0 | LOD1 |
| | `r.ForceLOD=1` | not set | LOD1 |
| `[ViewDistanceQuality@3]` | `r.ViewDistanceScale=1.0` | 1.0 (same) | |
| | `r.SkeletalMeshLODBias=0` | 0 (same) | Ultra: Unreal's own LOD by distance; LOD0 up close |
| | `r.ForceLOD=-1` | not set | Off, so Unreal chooses |
| `[ViewDistanceQuality@Cine]` | `r.ForceLOD=-1` | not set | So that Cinematic in the editor clears a forced LOD |
| `[ShadowQuality@0]` | `r.ShadowQuality=1` | 0 (all shadows off) | The sun keeps its shadows on Low |
| `[TextureQuality@0]` | `r.Streaming.MipBias=0` | 16 | Textures of 2K and smaller never change |
| `[TextureQuality@1]` | `r.Streaming.MipBias=0` | 1 | Same |
| `[FoliageQuality@0]`, `@1`, `@2` | `foliage.DensityScale=1.0` and `grass.DensityScale=1.0` | 0, 0.4, 0.8 | Foliage is never thinned |

No other config file was changed.

**What the levels still change** (Unreal's own values, no rule against them):
- Shadow filtering and resolution, anti-aliasing quality, reflections, post-process quality (bloom, ambient occlusion and the like), effects, shading.
- Global illumination: Unreal switches **Lumen off below High** (GlobalIlluminationQuality 0 and 1). The task says to show that in the captures and not fix it.

**Known limits of the rules as written:**
- **`r.ForceLOD` only exists in Development builds and in the editor.** Unreal leaves it out of Shipping and Test builds (`EXPOSE_FORCE_LOD` in `RenderCore.cpp`). In a Shipping build, static meshes would use Unreal's own LOD by distance on every level. Shipping-safe ways need either a per-mesh "minimum LOD per quality level" (an edit to each mesh) or C++. That is Mustafa's choice.
- `r.ForceLOD` also applies in the editor's own viewport and mesh previews when the editor itself is set to High or lower. At Epic (the editor's usual level) it is off.
- **Textures: the 4K to 2K and 8K to 4K rule is not in this file.** Unreal's scalability levels have only one texture setting per level, a mip bias for all textures. It would also shrink 2K and smaller ones, and Unreal ignores it in the editor. The exact rule exists in Unreal as texture group settings (LOD Bias 1 with Min LOD Size 2048), but those belong to a device profile, one for the whole game. Section 7 has the options.

## 5. Saved between sessions, and the editor's own quality

- **In a packaged or standalone game:** Game User Settings saves the levels in `Saved/Config/Windows/GameUserSettings.ini`, section `[ScalabilityGroups]`. Unreal applies them at the next start.
- **In Play-in-Editor:** Unreal keeps Game User Settings' quality in the editor's own settings file, `%LOCALAPPDATA%/UnrealEngine/5.9/Saved/Config/WindowsEditor/EditorSettings.ini`. Choosing a level in Play changes the editor's quality too.
- **When Play stops,** the controller puts every group and the resolution back as they were when Play started, and saves them. So in Play-in-Editor a choice lasts only for that Play session.

## 6. Checked in Play (15 December 2026, before the restart)

`Lvl_Design_01`, floating Play window. Real Slate clicks and key presses through the editor's widget tools. Script: `docs/tools/menu_1215/play_menu.py`, result `play_menu.json`. No capture used.

**Controls with the menu closed:**
- The cursor turns him (yaw -22.4 at one side, -105.6 at the other).
- Right mouse aims (`bAimHeld` true).

**With the menu open:**
- P opens it. Both `bMenuOpen` flags are true, and the menu is on screen.
- He does not turn: yaw -43.3 before and after moving the cursor.
- Right mouse held and a left click on the game area beside the panel: no aim (`bAimHeld` false), no shot (`ShotsFired` 0 before and after).

**The menu itself:**
- Options opens its page.
- Low, Medium, High, Ultra and Low again each set all groups to that level, and the amber highlight followed each time.
- Back returns to the main page. Main Menu shows "Coming later" and the menu stays open.

**Closing:**
- P, pressed into the menu's focus, closes it (`OnKeyDown`).
- After closing, he turns again (yaw -27.5, then -105.6) and right mouse aims again.
- Opening once more and pressing Resume closes it.

**The editor's quality:** the editor at Epic with resolution 100, Low chosen in Play, Play stopped. All 11 groups were Epic again and the resolution 100, in memory and in `EditorSettings.ini`.

**Fixed during the check:**
- **The first version restored only on the end reason "EndPlayInEditor".** The controller ends with another reason, so the editor stayed at Low. It now checks the map name (`UEDPIE_`).
- **The Landscape group was not restored.** Game User Settings has no setter for it alone, so the restore now sets the overall level first. The editor's quality was put back by hand after the failed run, and checked.
- **The menu could not take keyboard focus.** The log said "Attempting to focus Non-Focusable widget". Construct now sets `bIsFocusable`.
- **Python's `map_key` does not mark `IMC_Default` as changed.** It was saved explicitly, and the file now holds `IA_Menu`.

## 7. Still to do, after the editor restarts

- **The per-level check** (the task's section 3). In `Lvl_Design_01`, default camera, at House B's street front:
  - one capture per level (4 of the 8 allowed);
  - GPU and game thread time in ms per level;
  - the LOD that the Hornet and a kit wall show. `DumpDetailedPrimitives` writes each drawn primitive's LOD to `Saved/Profiling/Primitives/`, so no capture is needed for it;
  - the size the kit atlas and the Hornet's textures stream at (`ListTextures` in the log);
  - that nothing within 65 m disappears, that the sun's shadows, custom depth, stencil and the comic post-process stay on, and that the resolution is 100%;
  - Lumen below High, shown and reported.
- **Textures, Mustafa's choice:**
  - (a) A device profile with the texture group rule, switched from the menu with the console command `dp.Override` (it exists in every build, Shipping included). No C++ and no texture edits, but a second config file, and its effect on the editor in Play-in-Editor is untested.
  - (b) C++.
  - (c) Per-texture limits, which would hold on every level.
- **LODs in Shipping builds**, Mustafa's choice (section 4).

## 8. How to add a setting later

1. **The button:** in `WBP_GameMenu`, add a row to `OptionsPage` (copy `GraphicsLabel` and `QualityRow`). Tick "Is Variable" on each new button and add its On Clicked event.
2. **Applying it:**
   - For one of Unreal's groups (shadows, textures, view distance and so on), call that group's setter on Game User Settings (for example `SetShadowQuality`), then `ApplyNonResolutionSettings` and `SaveSettings`, as `ApplyQuality` does.
   - For screen resolution or window mode, use `ApplySettings` instead. It also changes the window.
3. **The highlight:** add a `Refresh...` event like `RefreshQuality` that reads the setting back and marks the current choice.
4. **Project rules per level:** add lines to that group's `[Group@N]` sections in `Config/DefaultScalability.ini`. Restart the editor to load them.
5. **The editor's quality:** if the setting changes something the editor shares (anything under `sg.` or a cvar), add it to `RememberEditorQuality` and `RestoreEditorQuality` in the controller. Then the editor gets it back when Play stops.
