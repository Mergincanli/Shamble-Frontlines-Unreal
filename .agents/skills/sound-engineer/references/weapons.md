# Weapons and materials

## Design for recognition

Identify perspective, action type, distance, ammunition rhythm and environment. Identify the distinguishing element a player can recognize at low volume. A sharp initial edge, a short drop in level, a heavy return and a dark outdoor reflection are useful when the brief asks for punch. Preserve onset and perceived size when tweaking the echo.

Start with a legally usable, clean dry transient for realism. Inspect where the transient begins and how much room is already in it. A synthetic design is useful for stylized work or as a supporting layer. Create original material. Never extract a recognizable sample from a reference game, film or commercial library without the rights to do so.

| Component | Starting window | Decision |
|---|---|---|
| Attack | First 1–10 ms | Choose one leading edge. Align layers to waveform features and listen for hollow cancellation. |
| Body | 10–120 ms | Use shaped rough energy with a little pitch movement. Remove one of two competing fundamentals. |
| Weight | After the leading edge | Try a dip of 12–25 ms before the bloom. Add low-mid harmonics to retain size on small speakers. |
| Mechanism | Synchronized with the visible action | Make one small gesture identify the mechanism. Avoid a second apparent shot. |
| Early reflections | Set by the scene | Put the first return where the space suggests it. Keep delayed energy separate from the direct sound. |
| Late decay | Until the space clears | Let highs fade earlier. Judge under a second shot and at the end of a burst. |

## A useful comparison

Make a dry baseline. Freeze the seed or use exactly the same dry source for each test. Render a second version with one change. Match their perceived levels for comparison.

`render.py rifle close.wav --seed 14 --squash 2`  
`render.py rifle weight.wav --seed 14 --squash 2 --gain weight=3`  
`render.py source field.wav --source close.wav --space field --wet -5`  
`render.py source distant.wav --source close.wav --distance 55 --space field --wet -2`

The distance model changes tone and definition. It does not simulate accurate propagation or engine attenuation. Do not apply a second distance rolloff automatically. The renderer peak-aligns each output. When comparing in-world levels, undo independent gain differences or use the same direct gain inside a shared mix. Preserve a mono direct WAV for point playback. The embedded echo stem shares the rendered mix gain. Avoid doubling the direct layer or room reverb.

For automatic fire, the interval in seconds is 60 / RPM. Test five events at the requested cadence, then mix a realistic longer burst with changing takes. Keep a strong final release if earlier tails need shortening. Test indoors, outdoors, next to another gun and after a gap. Route sustained tails separately when the runtime permits. Keep multiple genuine variations of physical transients.

## What was hit?

Layer a short contact common to the projectile with a response unique to the material. Listen first to the first 80 ms, then the whole decay. Give metal inharmonic modes, wood a hollow knock with a quick fall, brick a dry crack with grains, soil a low push with very little ring. For a casing, use three or four diminishing contacts with shrinking intervals and a quiet final roll. Align the first audible contact to the actual floor hit. Use `metal` and `knock` as editable resonator starting points.
