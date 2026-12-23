# Files, sources and the way into Unreal

`docs/sound/SOUND.md` in the Unreal project describes the sound system as it runs. **Read it before you make anything for a slot, because it wins over the numbers here** (taken from it on 23 December 2026).

## 1. What a file looks like

| Kind | Channels | Peak | Notes |
|---|---|---|---|
| Shot, close | As the slot has now (stereo today); mono when you may choose | -1.7 dB | With its echo outdoors, with a gentle room indoors |
| Shot, 50 m | Same | -1.7 dB | As loud as the close one: Unreal turns it down over distance |
| Echo | Stereo | Lower than the shot | Always also its own file |
| Steps, reloads, casings, hits | Mono | -9 to -6 dB | Several takes |
| Beds, loops, music | Stereo beds and music, mono for a machine | -20 to -12 dB, music -1.7 dB | No fade, clean seam |
| Cues | Mono | -12 to -9 dB | Dry |

WAV, 48 kHz, 16-bit, starting at the first sample, ending in silence. Keep a better original as source. A placed sound is folded into a point in the world, so stereo in a step or a casing only costs memory.

**Names** follow what is in the project: `SW_<Gun>_Shot_Near_Outdoor_01`, `SW_<Gun>_Reload_01_Start`, `SW_Casing_<Kind>_01`, `SW_UI_<Meaning>_01`, `SW_Amb_<Place>_Loop`. The game's own names count: M1Garand, SP70, TYPE69, AMK9, Nambu14, SWM29, Beretta92F, MakarovPM, BreakRifle.

## 2. How a shot plays in the game

- Every new gun is a preset of `MS_Gunshot` with four slots: **NearOutdoor, NearIndoor, FarOutdoor, FarIndoor**. Several takes in a slot play in turn. Near to 20 m, blending until 50 m, then far. An empty slot falls back: far to near, indoor to outdoor.
- So render from your layers what the slots need: NearOutdoor is the dry shot with its echo mixed in, NearIndoor the dry shot with a short room, never the bare dry shot. Playing the echo as a separate sound by place is Mustafa's plan for later; the separate echo file is ready for that day.
- Indoors the game adds a small-room reverb by itself, only inside an Audio Volume tagged `Indoor`. So a file with a room in it gets a second one on top there. Name that in the report: if it is too much, the game's reverb goes down, and that is a change to the mix that needs Mustafa's yes.
- The game varies each shot by ±2% pitch and ±1 dB, and has one knob per gun for its loudness: `GainDb`. A second knob, `FarMakeupDb`, lifts far files that are quieter than the close one: 3.9 to 6.7 dB on the four guns that have them. If you deliver a far file as loud as the close one, say in the report that this knob goes back to 0.
- **Reach:** a shot is full to 15 m and silent at 130 m, its highs falling from 40 m. Reloads 3 to 30 m. Casings 2 to 12 m.
- **Limits:** 16 shots at once and 2 casings at once, the nearest win. Handling sits 8 dB under the shots. A limiter holds the sum at -1 dB.
- The player hears from the soldier's head, not from the camera. His own gun is always the closest sound.

## 3. Where every sound comes from

A sound without a known source cannot ship. Next to each delivered folder goes `Sources.md`, one line per sound:

`SW_SP70_Shot_Near_Outdoor_01 | code (make_sp70.py, seed 3) + recording "12 gauge close" | page link | licence as written there | date`

| Source | Use it? |
|---|---|
| Your own code; Mustafa's own recordings | Yes |
| CC0: the Free Firearm Sound Library on OpenGameArt (194 MB), Kenney, Freesound files marked CC0 | Yes. Read the licence on the page itself |
| CC BY | Yes, with the credit line written down |
| CC BY-NC, BBC archive, "personal use", Mixkit music | No |
| Sonniss GDC bundles | In the game yes. Never handed on as loose files, never put into an AI model |
| Out of another game or film | Never, also not as a layer or "for now" |
| An AI sound generator or a paid tool | Only if Mustafa asks: he brings the files himself (Q36) |

**A reference is for your ears.** Mustafa hands over sounds to be inspired by. Listen to them, measure them, take over their timing and character, and make your own version. Don't copy or layer the file itself, unless its source allows it.

**Look at what you are given.** `sound_check.py` prints a description that sits inside some files. If it names a studio, a game or a library, or the file name reads like one, write it in the report as a question and don't build on that file until Mustafa answers.

## 4. Where to put it

- `D:\ChetGTP\outputs\Sounds\<Subject>\`: the finished WAVs, `Sources.md`, the page, and `Source\` with the script, the layers and the JSON files. Try-outs go to `Sounds\_work\` and leave when the pick is made.
- **Never write over a sound.** A new version gets a new number. Mustafa's own sound folders are read only, wherever they are.
- When a version is approved, copy the `soundkit.py` you used into its `Source\` folder. Then the same script gives the same file next year.

## 5. Into Unreal

Only when Mustafa asks for the install, and never while the Unreal Assistant works in the editor: ask first. The steps for a new gun are in `SOUND.md`, section 11, with `check_sounds.py` as the proof. In short: import, Loading Behavior on Force Inline for anything that must start at once, a preset, the slots, the check, a line in `docs/CHANGELOG.md` marked **Astra**. New plugins, project-wide audio settings and changes to the mix need his yes.
