# Map 01: the blockout

Written 16 December 2026 by the Unreal Assistant (Claude). The task, word for word: [prompts/2026-12-16_unreal-assistant_map01-blockout.md](prompts/2026-12-16_unreal-assistant_map01-blockout.md). The layout comes from `docs/Claude outputs/Map01/`:
- `Map01_Layout.json`: every shape and spot in metres;
- `Map01_Layout.png`: how it should look from above;
- `Map01_Sketch.png`: Mustafa's sketch.

Everything was built from the JSON, and nothing in the layout was changed.

![Map 01 from above](map01/map01_top_down.jpg)

## In short

- **The level:** `/Game/Shamble/Maps/Lvl_Map01_Blockout`, without World Partition (one `.umap` file). It has the same sun, sky, fog and comic post-process as `Lvl_Design_01`; the post-process is unbound, so it covers the whole map.
- **One script builds the blockout** from the JSON: [tools/map01_1216/build_map01.py](tools/map01_1216/build_map01.py). Its inputs are `SCALE` and the heights. A full rebuild took 4.2 s.
- **Built:**
  - the ground, with the six lakes cut out;
  - the water, with invisible shore walls;
  - the raised centre and three hills;
  - six ramps, nine cover blocks, and twelve labelled structures;
  - nine harvester spots (`BP_HarvesterSpot`) and three team starts.
- **Play starts at C,** through a small game mode used by this level only (`BP_StartTagGameMode`).
- **Checked in Play:**
  - the four walks are within 0.2 s of the layout's own numbers;
  - the narrowest gaps are 10.9 m to C's second spot and at least 16.4 m elsewhere;
  - nobody gets into the water at 49 shore points;
  - sight and a shot cross a lake;
  - every ramp works for the soldier and the Hornet.
- **Captures:** 5 of 6.
- **One thing left alone:** the camera's turn. Its only turn setting is shared by every level (section 4).

## Valid while these are unchanged

| What | Files | Last saved (file time on this machine) |
| --- | --- | --- |
| The layout | `docs/Claude outputs/Map01/Map01_Layout.json` | **16 Dec 2026 00:55** |
| The level | `Content/Shamble/Maps/Lvl_Map01_Blockout.umap` | **16 Dec 2026 12:04** |
| The meshes and their materials | `Content/Shamble/Maps/Map01/Blockout/` (23 meshes, 8 in `Materials`) | **16 Dec 2026 12:04** |
| The spot and its enums | `Content/Shamble/Core/HarvesterSpot/` (3 files), `Content/Shamble/Core/E_Team` | 11:46 to **12:04** |
| The game mode | `Content/Shamble/Core/BP_StartTagGameMode` | **16 Dec 2026 12:04** |

**Compare these dates with the files first. Look again only at what changed.**

## 1. The level

- **Made empty,** without World Partition. A blank new level has no lights, so the look was carried over from `Lvl_Design_01`.
- **The look:** `Lvl_Design_01`'s seven look actors were copied as text, exactly as Edit > Copy does, and pasted into the new level.

  | Folder | Actors |
  | --- | --- |
  | `Lighting` | `DirectionalLight`, `SkyLight`, `SkyAtmosphere`, `VolumetricCloud`, `ExponentialHeightFog` |
  | `Look` | `PPV_ComicLook` (unbound, priority 1, `MI_PP_ComicLook`, motion blur 0), `PostProcessVolume` (unbound, priority 0, nothing set) |

  Their labels, folders and values are the same. The text is kept in [tools/map01_1216/look_actors.t3d](tools/map01_1216/look_actors.t3d). `Lvl_Design_01` was only read: it was not changed and not saved.
- **Not carried over:**
  - `PPV_Vision`, the vision shade that B switches on. Here B does nothing.
  - `SeeThrough`: there are no houses yet.
- **World Settings:** GameMode Override = `BP_StartTagGameMode` (section 4).
- The one-time steps are in [tools/map01_1216/make_level.py](tools/map01_1216/make_level.py).

## 2. What was built

**The frame:** the JSON's X (up the sketch) and Y (to its right) are Unreal's X and Y, × 100 cm, with the origin at the map centre. Unreal's top view shows it the same way up as the sketch.

| Outliner folder | Actors | What they are |
| --- | --- | --- |
| `Map01/Ground` | `Ground` | The coast outline as one slab, top at 0, 2 m thick, with the six lakes cut out (`SM_Map01_Ground`, 14,186 triangles). 7.2 ha of land |
| `Map01/Water` | `Water` | A flat plain-blue plate, top at −0.6 m, reaching 1.2 km from the centre each way (`SM_Map01_Water`). No shadow |
| `Map01/Water` | `ShoreWalls` | The invisible walls: 302 boxes, one per shore edge of the coast and the six lakes. Each is 20 cm thick, on the water side of the line, so no land is lost, and runs from −1 m to 3 m above the ground. Hidden in game (`SM_Map01_ShoreWalls`) |
| `Map01/Centre` | `Centre` | The raised centre: its outline raised to 3.5 m, solid, straight sides (`SM_Map01_Centre`) |
| `Map01/Hills` | `Hill_A`, `Hill_B`, `Hill_C` | The same at 3.5 m, about 695 m² each |
| `Map01/Ramps` | `Ramp_Centre_A/B/C`, `Ramp_Hill_A/B/C` | Foot at ground level at `foot_mid`, rising along −`down_dir`: 13.1 m long and 3.5 m high, so **14.96°**. 20.7 m wide to the centre, 11.9 m to a hill. Each sits in its slot: the top edge is 0.02 to 0.06 m from the outline |
| `Map01/Cover` | `Cover_ArmTip_1..3`, `Cover_HillCover_1..3`, `Cover_LakeRock_1..3` | The nine cover shapes, solid, 3.5 m |
| `Map01/Structures` | 12 boxes (`Barracks_C`, `Refinery_A`...), 12 `..._Label` | Solid boxes, 7 m tall (one 1 m cube, `SM_Map01_Box`, scaled), and a label on each roof, visible in game: "Barracks / Team C", "Power plant / Team A"... It runs along the long side, its top toward +X as far as it can |
| `Map01/HarvesterSpots` | `Spot_A_First` ... `Spot_C_Third` | Nine `BP_HarvesterSpot` (section 3). The three Third spots stand on the centre, all four corners on it; the others on the ground |
| `Map01/Starts` | `Start_A`, `Start_B`, `Start_C` | Player Starts at the team starts, facing the centre (116.4°, 236.4°, 356.4°). Actor tags `TeamA`, `TeamB`, `TeamC`; the same in their Player Start Tag |

**Every generated mesh:**
- collision complex as simple (the collision is the mesh itself);
- Nanite off; Static;
- no custom depth stencil, like the template floor and test geometry. The comic look still inks their edges.

**Collision:** everything blocks as usual (`BlockAll`), except the shore walls. They are World Static and block every channel except **Visibility** and **Camera**:
- they stop the soldier (Pawn), the Hornet (its capsule is World Dynamic) and any physics body;
- sight, shots, the aim cursor and the camera pass through.

The water plate blocks everything, so the cursor can aim at water.

**Materials** (`Maps/Map01/Blockout/Materials`):
- `MI_Map01_Ground`, `_Centre`, `_Hill`, `_Ramp`, `_Cover` and `_Structure` are children of the template's `M_PrototypeGrid`: a world-aligned grid, 1 m cells with 20 cm sub-lines.
  - Each takes the sketch's colour as `SurfaceColor`, with the grid lines in the same colour at 45% and 75%.
  - The colours, in sRGB: ground 198/138/22, centre 255/255/0, hills 232/187/59, ramps 245/245/245, cover 110/110/110, structures 60/60/60.
- The spots' green (0/166/81) is `MI_HarvesterSpot`, next to the spot Blueprint.
- `MI_Map01_Water` (23/77/200) and `MI_Map01_ShoreWall` are children of `M_FlatCol`, without a grid. The walls show only in the editor.

## 3. BP_HarvesterSpot

`/Game/Shamble/Core/HarvesterSpot`. A small Actor for harvesters to find later.

- **Parts:**
  - `Pad`: `SM_Plane` with `MI_HarvesterSpot`, 2 cm above what it stands on, no collision, no shadow.
  - `Label`: the spot's name lying on the pad (A1, C3...). It reads with +X up whatever way the spot turns.
- **Variables** (category Harvester spot, all editable on each placed spot):

  | Variable | What it is |
  | --- | --- |
  | `Team` | `E_Team`: A, B, C |
  | `Kind` | `E_HarvesterSpotKind`: First (in the base), Second (beside the base exit), Third (on the centre at the top of a ramp) |
  | `LengthCm`, `WidthCm` | The pad's size along and across its turn |
  | `bShowLabel` | Show the A1 / C3 name |
- **Construction script:** sizes the pad and writes the label. Change `Team` or a size on a placed spot and it updates at once. The graph as text: [tools/map01_1216/BP_HarvesterSpot.dsl](tools/map01_1216/BP_HarvesterSpot.dsl).
- **For harvesters later:** Get All Actors Of Class `BP_HarvesterSpot`, then compare `Team` and `Kind`.
- **The enums:**
  - `E_Team` is in `Core`, because other systems will need the three teams too.
  - `E_HarvesterSpotKind` sits next to the spot.
  - Inside, their entries are named `NewEnumerator0..2`; the editor shows A/B/C and First/Second/Third.

## 4. Team starts, the game mode and the camera

- **Unreal picks a random free Player Start.** With three of them, Play could start at any team.
  - Is Editor Only Actor on A and B does not help: they still exist in Play (tested).
- **`BP_StartTagGameMode`** (`/Game/Shamble/Core`) is a child of `BP_ThirdPersonGameMode`, so the soldier, the controller and everything else are the same.
  - It overrides one function, **ChoosePlayerStart**: it returns the Player Start whose Player Start Tag equals `StartTag` (default `TeamC`). If none has that tag, it falls back to Unreal's own choice.
  - It is this level's GameMode Override only. No other level uses it.
  - The graph as text: [tools/map01_1216/BP_StartTagGameMode.dsl](tools/map01_1216/BP_StartTagGameMode.dsl).
- **Checked:** three Play starts, all at `Start_C` (−15140, 960, 92).
- **To start at A or B:** set `StartTag` to `TeamA` or `TeamB` in the game mode's Class Defaults. A and B stay unused until then, as the task allowed.
- **The camera's starting turn: left alone.**
  - The camera has no per-level starting turn. Its turn is `TurnDeg` in `DA_ShambleCamera` (−64), the same for every level; the middle mouse adds to it in Play.
  - From start C the centre lies at 356.4° (−3.6°). With −64 it appears up and to the right, about 60° from straight up the screen.
  - `TurnDeg` −3.6 would put it straight up, but in every level, `Lvl_Design_01` included. That is yours to decide.

## 5. The script, and rebuilding at another scale

**[tools/map01_1216/build_map01.py](tools/map01_1216/build_map01.py)** builds everything in section 2 from the JSON. With `Lvl_Map01_Blockout` open, ask a Claude chat in the assistant panel to run it. It uses the Python tool's top-level await to set the spots' enums, so the editor's File > Execute Python Script menu cannot run it as it is. It refuses to run in any other level.

**Its inputs, at the top:**

| Input | Default | What it does |
| --- | --- | --- |
| `SCALE` | 1.0 | Multiplies every horizontal position and size: outlines, ramps (length and width), spots, structures, starts, labels |
| `HEIGHTS` | `{}` | Overrides any of the JSON's heights, in metres: `plateau`, `hills`, `cover`, `structures`, `water_surface` |
| `GROUND_THICKNESS_M` | 2.0 | The ground slab |
| `WALL_HEIGHT_M` | 3.0 | The shore walls, above the ground |
| `WALL_THICKNESS_CM` | 20 | The shore walls, on the water side |
| `WATER_REACH_M` | 1200 | How far the water plate reaches from the centre |

**What it does, in order:**
1. Makes or updates the materials.
2. Deletes everything in the `Map01/...` folders (and any `BP_HarvesterSpot`).
3. Remakes each mesh in `Maps/Map01/Blockout`, overwriting the old one, and places it again.
4. Lists each ramp's slope and how far its top lies from its outline.

It does not touch `Lighting`, `Look` or the World Settings, and it does not save. Afterwards, save the level and the meshes (they are the only dirty packages).

**At another scale:**
- Heights do not scale, so the ramps' slope changes: atan(3.5 / (13.1 × `SCALE`)).

  | `SCALE` | Ramp slope |
  | --- | --- |
  | 1.2 | 12.6° |
  | 1.0 | 14.96° |
  | 0.9 | 16.5° (over 15°) |

- The script warns above `max_ramp_slope_deg` (15 in the JSON). Below about 0.997, lengthen the ramps in the JSON or lower the heights.
- **A rebuild deletes everything in the `Map01` folders,** including anything moved or added there by hand. Dress the level in other folders, so a rebuild leaves your work alone.
- The routes and gaps: [tools/map01_1216/routes.py](tools/map01_1216/routes.py) works them out from the same JSON. Run it again after a change.

## 6. Checked

### In the editor (traces)

- **Straight down:** ground 0, centre 3.5 m, middle of a ramp 1.75 m, a structure 7 m, water −0.6 m.
- **All seven shores, 49 crossings** from 2 m inland to 2 m out:
  - Visibility and Camera traces pass;
  - a capsule of soldier size meets `ShoreWalls` every time;
  - beyond it is water.
- **Ramps and spots:** slopes 14.96°, each top edge in its slot (0.02 to 0.06 m). The Third spots lie wholly on the centre. The starts face the centre within 0.03°.

### Walks in Play, from start C at 6.3 m/s

**How the routes were found:** each is the shortest path that keeps 0.5 m from anything blocked. Blocked means:
- the water;
- the sides of the centre and the hills;
- cover, structures, and the ramps' sides.

**How it was walked:** in Play the soldier was steered along the route with movement input every frame, timed with the game clock. He ran at 630 cm/s the whole way, with no slow frame on any walk.

**How a gap was measured:** every metre along the route, the shortest line through that point from one blocked edge to another, in 2° steps.

| From start C to | Route | From the JSON at 6.3 m/s | Walked in Play | Layout says | Narrowest gap |
| --- | --- | --- | --- | --- | --- |
| The foot of centre ramp C | 127.8 m | 20.3 s | **20.41 s** | about 21 s (126 m = 20 s) | 21.9 m |
| C's first spot (C1) | 64.5 m | 10.2 s | **10.38 s** | | 20.6 m |
| C's second spot (C2) | 132.7 m | 21.1 s | **21.14 s** | | **10.9 m**, the neck beside C2 at (−66.2, 56.4) m. Layout: 10.6 m |
| Start A | 274.1 m | 43.5 s | **43.60 s** | about 45 s | **16.4 m**, at (−23.6, −55.5) m. Layout: at least 15.8 m |

Over the centre (up ramp C, across, down ramp A) the way to A is 354.9 m (56.3 s), so the walk goes round it. The times include about 0.1 s of speeding up from standing.

### Water, sight and shots

- **The soldier can't step into the water.** At 49 points round all seven shores he was pushed at the water for 0.8 s, then jumped and pushed for 0.9 s more. Every time he stopped **0.35 m short of the shore line**: his capsule's radius, against the wall. None reached the water.
- **The Hornet** driven at lake 2 stopped on land.
- **Sight and shots cross the water.** A dummy (temporary, removed after) stood 35 m across lake 2:
  - the vision rule saw it;
  - one shot took it from 100 to 50, with the hit mark at its chest (z 121).

### Ramps

- **The soldier** went up every ramp in 3.08 to 3.09 s at full speed, with no slowdown at the foot or the top, and ended on top (3.5 m up).
- **The Hornet** (temporary, removed after) went up every ramp to the top, +3.50 m. It started 4 m before the foot, driven with W in 0.2 s pulses.

The scripts and results:
- [play_checks.py](tools/map01_1216/play_checks.py) (parts `walks`, `water`, `ramps`);
- `play_walks.json`, `play_water.json`, `play_ramps.json`, `routes.json`.

## 7. Pictures (5 captures of 6)

- **[map01_top_down.jpg](map01/map01_top_down.jpg):** the whole map from straight above, orthographic, 395 m across, X up like the sketch. It is a scene capture in the editor with the comic look; the shore walls are hidden. The 1 m grid is too fine to see at this size.
- **From the default game camera (turn −64)**, with the soldier standing at each spot:
  - [map01_base_C.jpg](map01/map01_base_C.jpg): base C;
  - [map01_ramp_foot_centre_C.jpg](map01/map01_ramp_foot_centre_C.jpg): the foot of centre ramp C;
  - [map01_hill_C_top.jpg](map01/map01_hill_C_top.jpg): on top of Hill C;
  - [map01_centre.jpg](map01/map01_centre.jpg): the centre.

## 8. Saving

- The enums and `MI_HarvesterSpot` were saved when they were made (11:46 to 11:47).
- At 12:04 the dirty list held exactly these 34 packages, saved by name:
  - the level;
  - the 31 assets in `Maps/Map01/Blockout`;
  - `BP_HarvesterSpot` and `BP_StartTagGameMode`.
- The log shows no other save during the task. No other level was changed.

## What's open

1. **The camera's turn** (section 4): `TurnDeg` is shared by every level. Say if you want −3.6, or a per-level turn, which would be a change to the camera.
2. **Starts A and B are unused** until `StartTag` or the game loop picks them.
3. **A rebuild deletes the `Map01` folders.** Dress the level in other folders.
4. **No vision shade or see-through actor** in this level. B does nothing until `PPV_Vision` is copied in too.
5. **No stencil on the blockout,** as with test geometry. If it should be inked like the kit (stencil 4), the script can switch Render CustomDepth on for each piece.
6. **No navigation mesh.** It wasn't asked for; AI and harvesters will need one over the map.
7. **The Leaper** was not tried on the ramps or at the water.
8. **The gap reading** differs slightly from the layout's (10.9 against 10.6 m), likely from the method; I don't know the layout's own.
9. **The water plate blocks everything:** a shot aimed down into the water stops on its surface.
10. **The top-down colours** are darker than the sketch under the sun and the comic look. The game-camera pictures are closer to it.
