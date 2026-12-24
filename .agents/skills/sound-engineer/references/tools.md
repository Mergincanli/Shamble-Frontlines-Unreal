# Tool recipes

All commands assume a writable job directory. `python` means a verified interpreter with NumPy. Substitute the absolute path of this skill's `scripts` folder for `TOOLS`. Quote paths containing spaces. Use `-B` to avoid caches. Choose fresh output names. Do not run downloaded scripts without checking their source first.

## Make, edit, check and audition

```sh
python -B "TOOLS/render.py" ready confirm.wav
python -B "TOOLS/render.py" pass flight.wav --seconds 0.6
python -B "TOOLS/render.py" gravel boot.wav --seed 19 --takes 4
python -B "TOOLS/render.py" source hall.wav --source dry.wav --space hall --wet -6
python -B "TOOLS/sound_check.py" boot_*.wav --as foley --json steps.json --sheet steps.png
python -B "TOOLS/listening_page.py" steps.html boot_*.wav --title "Gravel footsteps" --every 0.42
```

| Mode | What to change |
|---|---|
| `rifle` | `crack`, `snap`, `body`, `weight`, `action`. A dry `--source` replaces these with the recording. |
| `source` | Use a clean WAV with optional `--distance`, `--space` and `--wet`. Use the arrangement tool for precise cuts and level moves. |
| `knock`, `metal` | `contact`, `object` and `weight` |
| `stone`, `wood`, `gravel` | `heel`, `heel_sole`, `heel_grit` and corresponding `toe` layers. Wood adds `board`. |
| `pass`, `spark`, `blast` | Vary `--seconds`, the seed and selected layers. The command prints layer names. |
| `motor`, `wind`, `rain` | Loop duration and texture. `rotor` and `bearing` for the motor. `space` and `ground` for the beds. Rain adds `drops`. |
| `click`, `ready`, `refused` | Short tactile feedback or two-gesture feedback. Change material in the editable recipe. |

Use `--gain body=2 --gain weight=-3` for relative dB edits. Each output is peak-aligned, so compare at matched levels and restore intended levels when mixing. `--peak -6` sets a sample peak goal. `--bits 16` switches the default 24-bit master to 16. `--squash 2` adds 2 dB of drive into the linked limiter on a one-shot. Avoid unnecessary limiting. `--space` accepts room, hall, street or field. Distance changes timbre and combines the direct layers. Render a dry copy too when you need its components. A repeated seed holds the random parts steady. Use real takes when seed changes affect only a small texture.

`soundkit.save` writes the master, a JSON settings file and 32-bit float WAV stems at the same origin. Summing these at unity reproduces the mix to rounding and dither precision. Do not peak-normalize each stem. Keep the job's source files separately. The recipes work at 48 kHz with mono arrays shaped (frames,) or stereo (frames, 2). Use `soundkit.load` for PCM or float WAVs. It resamples to 48 kHz. Keep both `soundkit.py` and `sound_check.py` accessible to custom scripts.

## Arrange real WAVs

Put a JSON file next to the sources. Paths in it resolve relative to the sheet. Use `python -B "TOOLS/arrange.py" scene.json scene_mix.wav`. Choose different stems for sheet and output names because the mix writes its own JSON. Never put untrusted or private paths into a sheet without inspecting them.

```json
{
  "seconds": 3.0, "peak": -4,
  "tracks": [
    {"name":"bed","file":"wind.wav","length":3,"fade_out":0.2,"db":-6,
     "auto":[[0,0],[0.72,0],[0.8,-4],[1.25,-4],[1.65,0]]},
    {"name":"boots","file":"boot_01.wav","at":0.12,"repeat":4,"every":0.41,"pan":-0.3},
    {"name":"confirm","file":"confirm.wav","at":0.8}
  ]
}
```

Use varied footsteps in a real delivery. This repeated clip is a timing stress test. To combine aligned four-bar stems exactly eight seconds long at 120 BPM use the following sheet.

```json
{
  "bpm":120, "bars":4, "beats_per_bar":4, "loop":true,
  "tracks":[
    {"name":"pulse","file":"drums.wav","db":-1},
    {"name":"bass","file":"bass.wav"}
  ]
}
```

- Choose `seconds` or `bars`. BPM defaults to 120 and beats per bar to 4. Use absolute `beat` or `at` in seconds from zero. Place repeated cues with `repeat` and one interval, `every` in seconds or `every_beats`. `trim` and `length` are source seconds. A too-long tail stops the render unless `loop` and track `wrap` are both true. Use wrap only for deliberate overlap from the previous period.
- Track names use letters, numbers, underscores and hyphens. `db` is relative gain, `pan` is equal-power placement for mono from −1 to 1, `hp` is a high-pass in Hz, `fade_in` and `fade_out` are seconds. `auto` uses ordered [timeline seconds, dB] pairs. Automation is per track after all placements. The master has a common gain across all tracks. Its default `peak` is −3 dB and `end_fade` is 0.01 s for non-loops. Loops keep their boundaries.
- No tempo detection, automatic time-stretch or stem isolation is implied. Files are held in memory. Edit longer media in sections with a dedicated editor.

## Verify

`sound_check.py` accepts `--as shot|far|tail|foley|impact|loop|ui|music`. Omit the category for general effects. Use `--first 0.3` with `--sheet` for attack detail. A nonzero exit means investigate before delivery. A silent or mono-cancelling input prevents a `--listen review.wav` copy. The listening copy is 24 kHz mono with 0.4 s gaps and a 20 s total cap. Retain the full originals.

`listening_page.py` takes a new HTML name followed by WAVs. Use `--loop` for repeated beds, `--raw` for intentional level relationships or `--every 0.12` for a conservative five-event preview. That preview attenuates overlapping repeats for safety. Render a real sequence with `arrange.py` to evaluate actual mix peaks. Blind shuffle hides the names and waveform until Reveal. Use the notes field for observations before revealing. Keep pages small and test in an offline browser.
