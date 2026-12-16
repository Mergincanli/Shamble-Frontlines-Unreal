# The AMK-9's sounds, ammo and reload

Written 16 December 2026 by the Unreal Assistant (Claude). The task, word for word: [prompts/2026-12-16_unreal-assistant_amk9-sound.md](prompts/2026-12-16_unreal-assistant_amk9-sound.md). How the rifle fires is in [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md); how it got into the project, in [WEAPON_AMK9.md](WEAPON_AMK9.md).

I cannot hear. Everything below was measured: times, positions, which wave played, signal levels, voices, cost. Whether it sounds right is yours to judge: the [listening checklist](#9-listening-checklist-for-mustafa) is at the end.

## In short

- **The shot** is `MS_AMK9_Shot`, played at the `Muzzle` socket in the same frame as the tracer. Outdoors it plays the long shot; with the muzzle in an Audio Volume tagged `Indoor` (one over House A, one over House B) it plays the short shot, and the room's reverb comes on top. Every shot varies by ±2% pitch and ±1 dB.
- **The handling sounds** are `MS_AMK9_Handling`, one MetaSound on an audio component on the rifle. It has four triggers: BoltOpen, Casing, Fill and BoltClose. The Fills alternate A, B, A, B, starting with A at each reload. A Stop trigger cuts them.
- **The bolt after each shot** plays BoltOpen, Casing and BoltClose at 0.10, 0.77 and 0.90 s, kept as fractions of `BoltTimeS`. The switch is `BoltCycleSounds` (on).
- **Ammo:** a magazine of 5, unlimited reserve. R reloads. An empty rifle reloads on its own 0.3 s after its last shot.
- **The reload is one clock** (`BPC_HandlingClock`). Every sound hangs on one of its events, so the sounds cannot drift from the reload at any speed. `SetReloadRate` changes the speed at any moment. Every event is broadcast as `OnReloadEvent`. All the numbers are in one data asset, `DA_AMK9_Handling`.
- **You hear the game from the soldier** at eye height, not from the camera 42.5 m away. On foot and in the Hornet.
- **"4 / 5"** at the bottom right, for testing.

![The ammo readout after one shot](weapon_fire/amk9_ammo_readout.jpg)

## Valid while these are unchanged

| What | Files | Last saved (file time on this machine) |
| --- | --- | --- |
| The sources | `D:\ChetGTP\outputs\Sounds`: `AMK9-Shot.wav`, `AMK9-Shot-Short.wav`, `AMK9-Reload\Springfield_01_Reload_0*.wav` | read only, not changed |
| Waves and MetaSounds | `Content/Shamble/Audio/Weapons/AMK9/` (9 files) | 16 Dec 2026 11:17 to **11:20** |
| The mix | `Content/Shamble/Audio/Mix/` (8 files) | **16 Dec 2026 11:20** |
| The rifle, its data asset | `Content/Shamble/Weapons/AMK9/BP_Weapon_AMK9`, `DA_AMK9_Handling` | **16 Dec 2026 11:20** |
| The clock, the data asset class | `Content/Shamble/Weapons/BPC_HandlingClock`, `PDA_WeaponHandling` | 11:20; the clock **11:24** |
| The listener, the readout | `Content/Shamble/Core/Audio/BPC_AudioListener`, `Content/Shamble/UI/HUD/WBP_AmmoReadout` | **16 Dec 2026 11:20** |
| The soldier, the keys | `Content/Shamble/Core/BP_ThirdPersonCharacter`, `Core/Input/IMC_Default`, `Core/Input/Actions/IA_Reload` | **16 Dec 2026 11:20** |
| The two Audio Volumes | `Lvl_Design_01`, folder `Houses/Audio` | **16 Dec 2026 11:24** |

**Compare these dates with the files first. Look again only at what changed.**

## 1. The files

All in `/Game/Shamble/Audio/Weapons/AMK9`. Imported from the read-only folder; nothing in it was changed. All are 48 kHz stereo.

| Asset | Source | Length | What it is |
| --- | --- | --- | --- |
| `SW_AMK9_Shot` | `AMK9-Shot.wav` | 4.86 s | The shot outdoors: a heavy thump and a long echo tail |
| `SW_AMK9_Shot_Short` | `AMK9-Shot-Short.wav` | 3.42 s | The shot inside: more crack, a shorter tail |
| `SW_AMK9_Reload_01_Start` | `Springfield_01_Reload_01_Start.wav` | 0.798 s | The bolt opens |
| `SW_AMK9_Reload_02_Casing` | `..._02_Casing.wav` | 0.824 s | The spent case drops and bounces |
| `SW_AMK9_Reload_03_Fill_A` | `..._03_Fill_A.wav` | 0.377 s | A round pushed in, take A |
| `SW_AMK9_Reload_03_Fill_B` | `..._03_Fill_B.wav` | 0.377 s | A round pushed in, take B |
| `SW_AMK9_Reload_04_End` | `..._04_End.wav` | 0.544 s | The bolt closes |

- **No delay on the first shot:** every wave's Loading Behavior is **Force Inline**: its sound data loads with the asset, not streamed in on first play. The rifle references `MS_AMK9_Shot`, which references both shot waves, so they load with the rifle. I could not measure a delay that isn't there; this setting is how Unreal promises it.
- `AMK9_01_Reload_Full_A` and `_B` were not imported. Full_A was the timing reference for the reload's event table (section 5). The other files in the folder were not touched.

## 2. The MetaSounds

### MS_AMK9_Shot (one-shot)

Played once per shot. Its inputs (open the MetaSound, the Members panel on the left):

| Input | Default | What it does |
| --- | --- | --- |
| `Indoor` | false | Set by the rifle before each shot. False plays `Waves[0]`, true plays `Waves[1]` |
| `Waves` | [`SW_AMK9_Shot`, `SW_AMK9_Shot_Short`] | The outdoor and the indoor shot |
| `PitchPercent` | 2.0 | Each shot gets a random pitch within ± this many percent |
| `VolumeDb` | 1.0 | Each shot gets a random volume within ± this many dB |

- **The graph:** On Play picks the wave (`Indoor` turned into 0 or 1) and starts a stereo Wave Player. A Random Float within ±`PitchPercent`, times 0.1723 (1% is 0.1723 semitones), goes into its Pitch Shift. A second Random Float within ±`VolumeDb`, turned into a gain, multiplies both channels. When the wave ends, the MetaSound reports that it has finished.
- **Asset settings:** attenuation `ATT_Gunshot`, sound class `SC_Weapons`, concurrency `CON_Gunshot`.
- `WaveIndex` is an output for testing: the wave it played (0 or 1). The game does not use it.

### MS_AMK9_Handling (stays on)

One MetaSound for every handling sound, on the rifle's `HandlingAudio` component. It starts at Begin Play and waits for triggers.

| Input | Kind | What it does |
| --- | --- | --- |
| `BoltOpen`, `Casing`, `Fill`, `BoltClose` | trigger | Each plays its piece |
| `Stop` | trigger | Stops all five wave players at once |
| `StartWave`, `CasingWave`, `FillAWave`, `FillBWave`, `EndWave` | wave | The five pieces. Swap a wave here |
| `FillPitchPercent` | 1.5 | Each Fill gets a random pitch within ± this many percent |

- **A, B, A, B:** the Fill trigger goes through a **Trigger Sequence** with two outputs: the first Fill plays take A, the next take B, and so on. `BoltOpen` also goes to its Reset, so each reload starts with A.
- **Five wave players**, one per piece, go into one mixer. A piece can therefore overlap the next one (the case is still bouncing when the first round goes in).
- **Asset settings:** attenuation `ATT_Foley`, sound class `SC_Foley`.
- `LastFill` (1 after a Fill A, 2 after a Fill B) and `Level` (an envelope of the mix) are outputs for testing.

## 3. The mix

All in `/Game/Shamble/Audio/Mix`.

| Asset | What it is | Values |
| --- | --- | --- |
| `ATT_Gunshot` | The shot's attenuation | Full volume to 15 m (inner radius 1500), silent at 250 m (falloff 23500), natural falloff. Highs go from 40 m: low-pass from 20000 Hz at 40 m down to 1500 Hz at 250 m. Within 3 m of the listener: unspatialized (your own shot sounds full and centred) |
| `ATT_Foley` | The handling sounds' attenuation | Full to 3 m (inner 300), silent at 30 m (falloff 2700), natural falloff. An enemy near you can hear a reload |
| `CON_Gunshot` | The shot's concurrency | At most 12 at once. A 13th stops the farthest (then the oldest) |
| `SC_Weapons` | Sound class of the shot | Volume 1.0, sends to `SUB_Weapons` |
| `SC_Foley` | Sound class of the handling sounds | Volume 0.398 (−8 dB, so 8 dB under the shots), sends to `SUB_Weapons` |
| `SUB_Weapons` | Submix for both | Its effect chain holds `LIM_Weapons` |
| `LIM_Weapons` | Limiter | Threshold −1 dB, attack 1 ms, release 100 ms, look-ahead 3 ms. A burst of shots never goes over full scale |
| `RE_SmallRoom` | The small room's reverb | Decay 0.4 s, gain 0.32, high-frequency gain 0.6, early reflections 0.15 after 2 ms, density and diffusion 1 |

**The two Audio Volumes** in `Lvl_Design_01`, folder `Houses/Audio`, both tagged `Indoor`:

| Actor | Box (cm) | Reverb |
| --- | --- | --- |
| `AV_Indoor_HouseA` | x 578 to 1902, y 2698 to 3222, z 0 to 701 | `RE_SmallRoom`, volume 0.5, fade 0.3 s |
| `AV_Indoor_HouseB` | x 4578 to 5902, y 5298 to 6222, z 0 to 1051 | the same |

- **Short or long shot:** the rifle asks whether the muzzle is inside one of these boxes at the moment of the shot (`IsIndoor`). A new house needs only a new Audio Volume with the tag `Indoor`; the rifle finds them at Begin Play.
- **The reverb** is Unreal's own: an Audio Volume's reverb applies while **the listener** is inside it. Your own shots: listener and muzzle are a metre apart, so they agree. What differs is in "What's open".

## 4. The listener: you hear from the soldier

`BPC_AudioListener` (`/Game/Shamble/Core/Audio`) is on the soldier as `AudioListener`, under his capsule.

- **Every frame** it puts itself `EyeHeightCm` (165) above his feet and turns to the camera's yaw (`bFollowCameraYaw`, on), so left on screen is left in the ears.
- **Once**, when his player controller exists, it calls **Set Audio Listener Override** with itself. From then on the game is heard from here, not from the camera. An AI soldier with the same component does nothing: it has no player controller.
- **In a vehicle** he is attached to it and rides along, and the ears with him.

| Measured in Play | Listener | His feet | Height | Listener yaw / camera yaw |
| --- | --- | --- | --- | --- |
| On foot | (0, 0, 167) | z 2 | 165.0 | −64 / −64 |
| In the Hornet | (−1200, 3000, 169.3) | z 4.3 | 165.0 | −64 / −64, attached to the Hornet |

## 5. Ammo and the reload

### What the player gets

| He does | What happens |
| --- | --- |
| Fires with rounds left | The shot, one round less, the bolt's three sounds during `BoltTimeS` (1.2 s) |
| Fires the last round | The case stays in the chamber. 0.3 s later the reload starts on its own |
| R with rounds missing | The reload starts |
| R during the bolt's 1.2 s | It waits: the reload starts when the bolt is free |
| R with a full magazine, or in a vehicle | Nothing |
| R again during a reload | The test hook `DebugActiveReload` (on): the rest of the reload runs at 1.5 |
| Fire during a reload | If a round is being pushed in, it still goes in. Then the bolt closes, and 0.3 s later he can fire. Between rounds the bolt closes at once |
| Gets into the Hornet during a reload | The reload stops. The rounds already in stay. The sounds are cut |
| Fire while reloading | No shot until Ready. No animation: he keeps his pose |

### The clock: `BPC_HandlingClock`

A component (`/Game/Shamble/Weapons`) that knows nothing about rifles. It gets a list of events, each with a name, a time in seconds at rate 1, and a round number. It fires them in order as their time comes, through its dispatcher **OnClockEvent** (name, round, seconds since the start).

- **One clock, not many timers.** Every frame: clock = where it was at the last change of rate + game seconds since then × `Rate`. Each event whose time the clock has reached fires, in order. An event is never early; it can be up to one frame late.
- **StartClock** (names, times, rounds, rate) starts a list. Events at 0 fire at once.
- **SetRate** (rate) changes the speed from this moment. Nothing that has passed moves; everything still to come moves with it.
- **JumpTo** (name) skips ahead to the next event with that name. The events in between never fire.
- **StopClock** stops it; nothing more fires.

The rifle has two: `ReloadClock` for the reload, and `BoltClock` for the bolt after a shot.

### The event table

Seconds from the start at rate 1, from `DA_AMK9_Handling`. n is the round being loaded: 1 for the first missing round, up to the number missing.

| Event | Round | Time at rate 1 | From the data asset | Sound | What else it does |
| --- | --- | --- | --- | --- | --- |
| BoltOpen | 0 | 0.00 | `BoltOpenS` | Start (Fill goes back to A) | |
| Casing | 0 | 0.67 | `CasingS` | Casing | Only with a fired case in the chamber, that is after the last round was fired |
| Fill | n | 1.44 + 0.45 × (n − 1) | `FirstFillS`, `FillEveryS` | Fill A or B | |
| RoundIn | n | its Fill + 0.16 | `RoundInAfterFillS` | none | The round counts: `Ammo` + 1 |
| BoltClose | 0 | last Fill + 0.43 | `BoltCloseAfterFillS` | End | |
| Ready | 0 | BoltClose + 0.30 | `ReadyAfterBoltCloseS` | none | He can fire; the rate goes back to `ReloadRate` |

- **From empty** (5 rounds): last Fill 3.24, BoltClose 3.67, Ready **3.97 s**.
- **Two rounds:** last Fill 1.89, BoltClose 2.32, Ready 2.62 s. **One round:** BoltClose 1.87, Ready **2.17 s**.
- **At another rate** each time still to come is divided by it. At 1.5, the 0.45 s between Fills becomes 0.30 s.
- **The rifle builds the list** in **StartReload** from the data asset and the rounds missing, and starts `ReloadClock` at `ReloadRate`.

### What the rifle does on each event

The rifle's event `ReloadClock.OnClockEvent` does three things for every event, in this order:
1. It writes the event to the test log.
2. It broadcasts **OnReloadEvent** (name, round).
3. It does the event's work through a **Switch on Name**: the trigger on `MS_AMK9_Handling`, the round counted, Ready.

`OnReloadEvent` is there for the active reload bar, the HUD and a reload animation later. They bind to it and follow the same clock. It also sends `Cancel` when a vehicle stops the reload.

The functions on the rifle that a later rule can call:

| Function | What it does |
| --- | --- |
| `RequestReload` | What R does (the rules in the table above) |
| `SetReloadRate` (rate) | At any moment: the rest of the reload runs at this rate |
| `JumpToBoltClose` | Ends the reload early: the clock skips to BoltClose; rounds not yet in stay out |
| `StopReloadEarly` | What fire does during a reload: after a Fill, the round goes in first, then `JumpToBoltClose` |
| `CancelReload` | What a vehicle does: both clocks stop, the auto-reload timer is cleared, the sounds are cut (Stop) |

### The bolt after a shot

**AfterShot** runs after every shot. With rounds left and `BoltCycleSounds` on, it starts `BoltClock` with BoltOpen, Casing and BoltClose at `BoltTimeS` × the three fractions in the data asset: 0.10, 0.77 and 0.90 s at `BoltTimeS` 1.2. Change `BoltTimeS` and the sounds move with it. After the last round there is no bolt: the case stays in, and the auto-reload timer starts.

### How to change it

Open `DA_AMK9_Handling` (`/Game/Shamble/Weapons/AMK9`), change a number and save. The rifle reads the data asset at the start of every reload, so a change works from the next reload, also during Play. A change made during Play stays after Stop, because the data asset is not part of the level.

| Field | Value | What it is |
| --- | --- | --- |
| `MagazineSize` | 5 | Rounds in a full magazine |
| `AutoReloadDelayS` | 0.3 | An empty rifle starts reloading this long after its last shot |
| `ReloadRate` | 1.0 | How fast the reload clock runs (1 = the times below) |
| `ActiveReloadRate` | 1.5 | The rate the R-again test hook sets |
| `BoltOpenS` | 0.00 | The bolt opens |
| `CasingS` | 0.67 | The fired case drops |
| `FirstFillS` | 1.44 | The first round is pushed in |
| `FillEveryS` | 0.45 | Between rounds |
| `RoundInAfterFillS` | 0.16 | A round counts this long after its Fill starts |
| `BoltCloseAfterFillS` | 0.43 | The bolt closes this long after the last Fill |
| `ReadyAfterBoltCloseS` | 0.30 | He can fire this long after the bolt closes |
| `CycleBoltOpenFraction` | 0.0833 | After a shot: the bolt opens at this fraction of `BoltTimeS` (0.10 of 1.2 s) |
| `CycleCasingFraction` | 0.6417 | The case drops (0.77 of 1.2 s) |
| `CycleBoltCloseFraction` | 0.75 | The bolt closes (0.90 of 1.2 s) |

- **A new event** (for example a click when the bolt is pulled back) needs three things:
  - a field here;
  - two lines in **StartReload** that add it to the list;
  - a case in the **Switch on Name** of `ReloadClock.OnClockEvent`.
  
  The list must stay in time order.
- **Another sound for a piece:** open `MS_AMK9_Handling` and change the default of `StartWave`, `CasingWave`, `FillAWave`, `FillBWave` or `EndWave`. For the shot: `MS_AMK9_Shot`, `Waves`.

### The new variables on BP_Weapon_AMK9

| Variable | Category | Default | What it does |
| --- | --- | --- | --- |
| `HandlingData` | Tuning\|Handling | `DA_AMK9_Handling` | All the reload and bolt numbers |
| `ShotSound` | Tuning\|Sound | `MS_AMK9_Shot` | The shot |
| `ShotVoiceCount` | Tuning\|Sound | 6 | Audio components for the shot, used in turn, so tails overlap |
| `BoltCycleSounds` | Tuning\|Sound | on | The bolt's sounds after each shot |
| `IndoorTag` | Tuning\|Sound | `Indoor` | Audio Volumes with this tag count as inside |
| `DebugActiveReload` | Test | on | R again during a reload sets `ActiveReloadRate` |
| `Ammo` | State | 5 at Begin Play | Rounds in the rifle |
| `ReloadRate` | State | 1.0 | The reload clock's rate now |
| `bReloading`, `bReloadQueued`, `bCaseInChamber`, `bStopAfterRound`, `LastReloadEvent` | State | | The reload's state |
| `ShotVoices`, `NextShotVoice`, `IndoorVolumes`, `bLastShotIndoor`, `AmmoWidget`, `TH_AutoReload` | State | | Made and kept by the graph |
| `LogNames`, `LogRounds`, `LogTimes`, `LogClock` | Test | | Every event of the last reload: name, round, seconds since its start, where the clock was |

New components on the rifle: `HandlingAudio` (an Audio Component with `MS_AMK9_Handling`, under `Mesh`), `ReloadClock` and `BoltClock`. The six shot components are made at Begin Play (**MakeShotVoices**); each stays where its shot was fired, so a long tail does not follow the rifle.

`BoltTimeS`, `DamagePerShot` and `RangeCm` are unchanged. Fire's eight boxes are unchanged; box 9 is new (the sound, one round less, AfterShot), and box 1 now also asks for a round and sends fire during a reload to **StopReloadEarly**.

## 6. The soldier and the keys

- **`IA_Reload`** (`/Game/Shamble/Core/Input/Actions`), R in `IMC_Default`.
- **`BP_ThirdPersonCharacter`** got two things only:
  - the `AudioListener` component;
  - the event **IA_Reload** (Started): if he has a `Weapon`, it calls `RequestReload` on it.

  In a vehicle his `Weapon` is empty, so R does nothing.
- **`WBP_AmmoReadout`** (`/Game/Shamble/UI/HUD`): one text, `AmmoText`, bottom right, white with a shadow, size 26. The rifle makes it when its soldier is the player's, and calls **SetAmmo** whenever `Ammo` changes. It is temporary: delete it, and the two places in the rifle that use it (`AmmoWidget` in Tick, **UpdateAmmo**), when the real HUD comes.

## 7. The next weapon: its own events

The clock, the data asset class and the listener are shared; the events belong to each weapon.

1. **Numbers:** right-click in its folder, **Miscellaneous > Data Asset**, class `PDA_WeaponHandling`, name it `DA_<Weapon>_Handling`. If the weapon needs fields the AMK-9 doesn't have (a magazine out and in, say), add them to `PDA_WeaponHandling`: the AMK-9 ignores fields it doesn't read. Or make a child class of it.
2. **The clock:** add a `BPC_HandlingClock` component to the weapon. Bind its **OnClockEvent** (select it, the green **+** next to On Clock Event).
3. **Its event list:** write the weapon's own **StartReload**: add each event's name, time at rate 1 and round to three arrays, then **StartClock**. Any names work. A magazine rifle might use MagOut, MagIn, BoltRelease, Ready.
4. **Its sounds:** duplicate `MS_AMK9_Handling`, swap its wave inputs, and add or rename triggers to match the names. In the weapon's **Switch on Name**, each name sets its trigger.
5. **Broadcast** each event the same way (an `OnReloadEvent` dispatcher), so the HUD and animation can work the same for every weapon.
6. Copy **SetReloadRate**, **JumpToBoltClose** and **CancelReload** from the AMK-9; they only talk to the clock.

## 8. Checked in Play

All in `Lvl_Design_01`. Shots through the rifle's own **Fire**; R and E as real key presses; no captures. The scripts and their result files are in [tools/amk9sound_1216/](tools/amk9sound_1216/). The frame was 0.017 to 0.028 s during these runs.

### The event logs

**From empty, rate 1.0.** The reload started 0.3003 s after the last shot.

| Event | Round | Table (s) | Measured (s) | Late by (s) |
| --- | --- | --- | --- | --- |
| BoltOpen | | 0.000 | 0.0000 | +0.0000 |
| Casing | | 0.670 | 0.6836 | +0.0136 |
| Fill | 1 | 1.440 | 1.4474 | +0.0074 |
| RoundIn | 1 | 1.600 | 1.6141 | +0.0141 |
| Fill | 2 | 1.890 | 1.8975 | +0.0075 |
| RoundIn | 2 | 2.050 | 2.0643 | +0.0143 |
| Fill | 3 | 2.340 | 2.3479 | +0.0079 |
| RoundIn | 3 | 2.500 | 2.5146 | +0.0146 |
| Fill | 4 | 2.790 | 2.7982 | +0.0082 |
| RoundIn | 4 | 2.950 | 2.9649 | +0.0149 |
| Fill | 5 | 3.240 | 3.2484 | +0.0084 |
| RoundIn | 5 | 3.400 | 3.4151 | +0.0151 |
| BoltClose | | 3.670 | 3.6820 | +0.0120 |
| Ready | | 3.970 | 3.9820 | +0.0120 |

**Two rounds missing.** R came 0.5 s after the second shot, during the bolt: it waited, and the reload started 1.2006 s after the shot. No Casing: the bolt had already thrown the case out.

| Event | Round | Table (s) | Measured (s) | Late by (s) |
| --- | --- | --- | --- | --- |
| BoltOpen | | 0.000 | 0.0000 | +0.0000 |
| Fill | 1 | 1.440 | 1.4428 | +0.0028 |
| RoundIn | 1 | 1.600 | 1.6095 | +0.0095 |
| Fill | 2 | 1.890 | 1.8952 | +0.0052 |
| RoundIn | 2 | 2.050 | 2.0621 | +0.0121 |
| BoltClose | | 2.320 | 2.3289 | +0.0089 |
| Ready | | 2.620 | 2.6289 | +0.0089 |

**From empty, R again right after round 2** (rate 1.5 from 2.0667 s). After it, the table time is 2.0667 + (time − 2.0667) / 1.5:

| Event | Round | Table (s) | Measured (s) | Late by (s) |
| --- | --- | --- | --- | --- |
| BoltOpen | | 0.000 | 0.0000 | +0.0000 |
| Casing | | 0.670 | 0.6834 | +0.0134 |
| Fill | 1 | 1.440 | 1.4500 | +0.0100 |
| RoundIn | 1 | 1.600 | 1.6000 | +0.0000 |
| Fill | 2 | 1.890 | 1.9000 | +0.0100 |
| RoundIn | 2 | 2.050 | 2.0500 | +0.0000 |
| *SetRate 1.5* | | | *2.0667* | |
| Fill | 3 | 2.249 | 2.2501 | +0.0012 |
| RoundIn | 3 | 2.356 | 2.3667 | +0.0111 |
| Fill | 4 | 2.549 | 2.5501 | +0.0012 |
| RoundIn | 4 | 2.656 | 2.6667 | +0.0111 |
| Fill | 5 | 2.849 | 2.8501 | +0.0012 |
| RoundIn | 5 | 2.956 | 2.9667 | +0.0111 |
| BoltClose | | 3.136 | 3.1501 | +0.0145 |
| Ready | | 3.336 | 3.3501 | +0.0145 |

Every event within one frame of the table, and never early. After the hook the Fills came 0.300 s apart (0.45 / 1.5). The whole reload took 3.35 s instead of 3.97 s; the rate went back to 1.0 at Ready.

### The rest

| Check | Result |
| --- | --- |
| Fill order (the MetaSound's `LastFill`) | A, B, A, B, A in the hook run. The other runs agree (A, B, A, B, A and A, B) |
| The bolt after a shot (two shots) | BoltOpen 0.100 / 0.100 s, Casing 0.785 / 0.784, BoltClose 0.902 / 0.900 after the shot; the bolt free at 1.203. `BoltCycleSounds` off: no bolt event |
| R with a full magazine | Nothing (key and function) |
| Fire 0.08 s after Fill 1 (2 rounds in) | RoundIn 1 at 1.6015 (on time), BoltClose in the same frame, Ready 1.9016. Fills 2 and 3 never came. Ammo 2 → 3 |
| Fire between rounds (after RoundIn 1) | BoltClose in the frame of the click (1.7194), Ready 2.0196. Ammo 3 |
| Into the Hornet during Fill 3 (1 round in) | Cancel 2.4362; Ammo 3 (rounds 1 and 2 stay, round 3 not counted); the clock stopped; no event after it |
| The cut (Stop) | From `CancelReload` during Fill 2: the handling sound's level was 35 dB down after one frame (17 ms), 71 dB down after two (33 ms), 0 after four (67 ms). Through the Hornet: 60 dB down by 33 ms, 0 by 67 ms. The game sees the level once a frame, so 30 ms is shown only to that resolution |
| After all that | The handling level 0.0: nothing keeps playing |
| House B, inside | Muzzle (4954, 5556, 171): indoor, the MetaSound played wave 1 (Short) |
| House B, outside | Muzzle (3688, 5655, 171): outdoor, wave 0 (the long shot) |
| Firing as fast as the rifle allows | A shot every 1.21 s. After the fifth: 5 active sounds, four `MS_AMK9_Shot` (their tails overlap) and `MS_AMK9_Handling` at volume 0.398 (the −8 dB of `SC_Foley`) |
| Audio cost (`stat audio`, `stat dumpave`) | Audio thread 0.151 ms a frame. Mixing 0.341 ms per block of 1024 samples (21 ms): submixes 0.222, of which the limiter 0.083 and the reverb 0.077; sources 0.107. Starting a shot on the game thread: 0.001 ms |
| The readout | "4 / 5" after one shot (the picture at the top) |

## 9. Listening checklist (for Mustafa)

Play in `Lvl_Design_01`, headphones on. Each line says what should happen; tick it or write what you hear.

1. **The shot outdoors.** In the street, right mouse, fire. A heavy thump and a long tail, centred, full, no crackle at the start. Fire 5 quickly: the tails overlap without clipping or pumping.
2. **The shot indoors.** Walk into House B, fire. The short shot (more crack, shorter tail) and a small-room reverb. Walk out and fire: the long shot, no reverb. Is the reverb right for a room, or too much or too little? (`RE_SmallRoom`; the volume's reverb volume is 0.5.)
3. **The bolt between shots.** Fire two shots 2 s apart. The bolt opens just after the shot, the case drops at about 0.8 s, the bolt locks at 0.9 s, just before you can fire again. Does the lock land where the rifle is ready?
4. **A full reload.** Fire all 5. 0.3 s after the last: bolt open, case drop, five rounds A B A B A, bolt close. 3.97 s. Do the two Fill takes sound different enough? Are the handling sounds loud enough against the shot (8 dB under)?
5. **A partial reload.** Fire 2, wait, press R. Bolt open, no case, two rounds, bolt close.
6. **The R-again hook.** From empty, press R again after the second round. The last three rounds come faster. Does it still sound like one hand loading, or do the pieces trip over each other?
7. **Cut by the Hornet.** Start a reload next to the Hornet and get in mid-reload (E). The sound stops at once, with no click.
8. **A shot from 50 m and from 150 m.** Drag `MS_AMK9_Shot` from the Content Browser into the level 50 m from the Player Start (5000 units along X: the Player Start is at 0, 0). It plays once when Play starts. Expect a quieter, duller shot from that side. Then move it to 150 m (15000): quieter still and much duller, its highs gone. Delete it afterwards and don't save the level with it.

## 10. Saving

- Before changing them I reloaded `BP_ThirdPersonCharacter`, `BP_Weapon_AMK9` and `IMC_Default` from disk, because Astra works in this editor too.
- All the saves of the day were mine; the log's save lines name them:
  - 11:07 local time: the two MetaSounds;
  - 11:17: their final versions;
  - 11:20: the 24 content packages;
  - 11:24: `BPC_HandlingClock`, the two Audio Volumes and their folder.
- **A slip, put right:** the editor had restarted on `Lvl_ThirdPerson`, and the first two volumes went into that level. I removed them and switched to `Lvl_Design_01`, discarding only `Lvl_ThirdPerson`'s unsaved folder entries. No `Lvl_ThirdPerson` file was written. The volumes were then placed in `Lvl_Design_01`.
- Nothing is left unsaved.

## What's open

- **The reverb follows the listener, not the shot.** Unreal's Audio Volumes work that way. Standing inside, every sound gets the room's reverb, also an enemy's shot outdoors; an enemy's shot inside, heard from the street, is the short shot without reverb. A reverb that follows the source needs a send per sound. That is possible with MetaSounds, but it is a step beyond this task.
- **Inside is the volume's box.** That is exact for the two unrotated boxes. House B's cut corner lies inside its box, so a shot from just outside that corner counts as inside. A rotated or odd-shaped volume needs another test.
- **The sounds don't speed up with the reload.** The clock moves when each piece starts; each piece plays at its own length. At 1.5 a Fill (0.377 s) overlaps the next one by 0.08 s. Above a rate of about 2.4 a take is restarted before it ends (A and B alternate, so each take has two Fill gaps).
- **After a shot the bolt's End sound runs past `BoltTimeS`:** it starts at 0.90 s and lasts 0.544 s, so it ends at 1.44 s. The lock you hear should be at its start.
- **Six shot components.** At `BoltTimeS` 1.2 at most five tails overlap. With a much faster rifle (under about 0.8 s between shots), the seventh shot reuses the oldest component and cuts its tail. Raise `ShotVoiceCount`.
- **The handling MetaSound holds one voice all the time,** even when silent. That is cheap for one rifle. For many soldiers, starting it only for a reload or the bolt would save voices.
- **The 12-voice limit of `CON_Gunshot` was not reached** with one rifle. It needs several shooters to test.
- **Fill A gives no `LastFill` change on the first reload,** because the output starts at 1. The order was read from the hook run and the later runs.
- **A trigger can be lost if something stopped `HandlingAudio`:** **HandlingTrigger** starts it again and sets the trigger in the same frame. Nothing in the game stops it now; `CancelReload` sends Stop through a trigger instead.
- **"Without delay"** for the first shot rests on Force Inline; it cannot be measured from here.
- **The listener and the reload in the Leaper** were not tried. The Leaper attaches him as the Hornet does, so both should behave the same there.
- **The readout and `DebugActiveReload` are for testing.** Remove them, or switch the hook off, when the real HUD and the active reload come.
