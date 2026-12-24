# Spaces and seamless loops

Describe the listener first. Indoors beside an open window, the same rain has a near glass layer, a muffled roof wash and distant outdoor detail. Moving outside changes proximity, brightness and the direct-to-reverberant ratio. Avoid treating every change of place as a volume adjustment.

## Build the space

1. Establish one quiet continuous bed that identifies the place in the absence of music.
2. Add a slower independent change such as shifting air or traffic density. Keep modulation subtle and non-synchronous. Place the focus away from the busiest midrange when voice, UI or footsteps must read.
3. Put identifiable events such as one bird, door, thunderclap or gust on a separate timeline or random emitter. Give each a minimum interval and sensible range.
4. Test with the important foreground at the quietest plausible level. If a texture masks a cue, first remove the competing layer. Avoid an environment that repeatedly imitates gameplay information.

`render.py wind ridge.wav --seconds 24 --seed 72` and `render.py rain drizzle.wav --seconds 18 --gain drops=-6` produce stereo building blocks. The same seed across versions isolates the change. Use recorded or generated texture for complex recognizable detail. Keep location-specific reverberation separate where possible.

## Make the seam intentional

For a steady recording choose a region longer than the loop by the crossfade duration. Avoid matching a loud event against a quiet patch. In `soundkit.loop(x, length, cross)` the extra end material blends into the start. Use 0.25–2 s as an initial experiment for uncorrelated noise. Correlated tones need phase alignment and often a linear or complementary fade. Equal-power fades can produce a bump on correlated signals.

For periodic sources fit complete cycles for carriers and modulation. For rhythmic tails, let them ring beyond one period then use `wrap` on that material. Never wrap an entire duplicate bar. Keep an untreated copy before seam edits. Do not apply a master fade across a continuous loop.

Check the sample step, neighboring slopes and local energy on each channel. Compare the join with other positions inside the loop. Listen through at least three repeats when possible and again in mono. Make sure a landmark does not reveal the seam. A silent sample at both ends is neither necessary nor sufficient. Test the final decoded file in the actual player when possible. Treat in-editor sound and packaged playback as separate evidence.
