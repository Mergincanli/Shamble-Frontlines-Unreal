# Build an effect inside Unreal

For Claude in the Unreal editor. The method for driving the editor is in the project's `docs/HANDOFF.md` (sections 3, 8 and 9) and for Play checks in `docs/HOW_TO_MEASURE.md`. This page holds only what an effect adds. It was checked against those docs on 22 December 2026, and the project had no Niagara effect yet.

## 1. Before you build

- **Read two files outside the project.** Its folder has no `AGENTS.md` and no naming file. The art rules are in `D:\ChetGTP\outputs\AGENTS.md`, the naming rules at https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main/docs/Namingconventions.md.
- **Look at the editor first.** Play off, the two dirty lists, and whether Astra or Mustafa is working in it.
- **Ask the tools what they can do.** Read the Niagara and material tool schemas with `describe_tools` before promising a setting. For a setting no tool reaches, give Mustafa the clicks, one per line.
- **Place assets** in `/Game/Shamble/VFX`. Work on copies of an approved material, and leave `Core/PostProcess` alone.

## 2. Where effects hook in

| Event | What exists | What an effect needs |
|---|---|---|
| Shot | **ShowShot** in `BP_WeaponBase` spawns the weapon's `MuzzleFlash` at the `Muzzle` socket, pooled. It starts active, with no parameters | Spawn it inactive, set the parameters and stencil 3 on the returned component, then activate |
| Hit | **ShowShot** gets `MarkPoints`, which are positions only | The surface normal as well, from the trace in **DecideShot** |
| Is that soldier seen? | `BPC_Vision`: **CanSee** and each enemy's `Seen` flag | Ask it before a word for a hit or a kill |
| Leaper landing | **UpdateDust** with `M_GroundRing` | Nothing until Mustafa asks |

- Change the weapon parent once and leave its children alone. What differs per weapon is a slot in Class Defaults, as `TracerMaterial` and `MuzzleFlash` are. A weapon holds no cast.
- Mustafa arranges graphs by hand. Change them node by node and tell him before a layout would move.
- The tracer and hit mark stay until he has seen the new effect beside them.

## 3. Capture something that lasts 0.05 s

- **Stills.** `HighResShot 1920x1080` freezes the game and redraws, so asking for it at 0.10 s is too late to be exact. Hold the moment first: when the effect reaches the age you want, set global time dilation to 0.0001, take the shot, and set it back to 1 in a `finally`. Log the real age beside the file name.
- **The star.** A held frame gives anti-aliasing time to settle, so it always shows the star. Take one plain `Screenshot` in running Play as well: it shows the next tick as the player gets it. It costs a hitch of about 260 ms, so use one per blast.
- **The clip.** That hitch also rules out recording live Play this way. Join held frames 1/30 s apart and label the clip as held frames. Mustafa judges the motion himself, so leave him a spot in the Gym where one key fires the effect.
- **Stencil.** Use the buffer dump from `HOW_TO_MEASURE.md`. Stencil 3 reads as (0.001, 1.24, 0.447) in the `.exr`.
- **Test spot.** Python cannot spawn into the Play world. Place a `TMP_` actor before Play that fires the effect from an instance-editable switch, and delete it afterwards without saving.
- **Count.** His tasks usually allow 4 to 12 captures. The proof gate takes nine plus the clip, so name that number before you start.

## 4. Measure

- Time the spawn itself over about 200 events and subtract the cost of the Python call, as was done for the shots.
- `stat dumpave` ranks objects in the editor and does not size them. Use it to find the expensive part and take the numbers for the report from paired runs.

## 5. Finish

1. Compile, read the graph back, and compare it with what you meant to write.
2. Run the Play check through `docs/tools/play_guard.py`. A right-looking effect with a warning per particle has failed.
3. Save by name only what you changed, then read the log's save lines.
4. Write it down: `docs/VFX/<effect>.md`, scripts in `docs/VFX/tools/<task>/`, an entry of at most six lines on top of `docs/CHANGELOG.md`, a line in `docs/README.md`, a plain-words section in `docs/BLUEPRINTS_FOR_MUSTAFA.md` when a Blueprint changed, and the cost in the standards file.
5. Say what you could not judge. You see stills and numbers, so feel and motion are his.
