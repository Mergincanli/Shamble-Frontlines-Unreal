# VFX and motion

## Start with the picture

Use the supplied picture, animatic or event timings. Mark anticipation, release, closest pass, contact and dissipation. Identify the first frame that must feel synchronized. At fixed frame rate, sample index = round((frame − first frame) × sample rate / fps). Use 24000/1001 for true 23.976 sources and presentation timestamps for variable frame rate. A hit at frame 18 from a zero start at 60 fps belongs at sample 14,400 at 48 kHz. A whoosh peak is often inside the clip. Subtract the measured offset when placing it. Watch the export at normal speed and scrub one frame either side.

For interactive events separate charge, sustain, release, interruption and distant tail. A one-shot triggered on contact cannot supply a pre-roll. Schedule a lead sound from a known earlier animation event only if gameplay permits it. Test cancel and retrigger. Avoid giving away hidden events through audio.

## Give the effect a material

| Effect | Construct | Audition |
|---|---|---|
| Energy discharge | Brief pitched tension, irregular air tear, compact core, high fragments | Does the release survive at low volume? Can you remove the tonal layer? |
| Sword or fast projectile | Broad moving air plus a thin edge near closest approach | Does speed read when heard in mono? Use one spatial trajectory. |
| Stone collapse | Low structural strain followed by separate masses, then fewer and smaller grains | Does the first fracture precede the collapse? Avoid a uniform rain of random ticks. |
| Blast | Short edge, delayed low pressure, rough body, debris attached to visible impacts, separate environment | Compare with and without the bottom octave. Weight should survive on small speakers. |
| Magical shield | Brief elastic strike driving a family of resonances with unequal decay | Vary the strike while preserving the shield signature. |
| Portal | Inhale, opening gesture, periodic texture, traversal accent, close | Switch states at arbitrary times. Listen for gaps or abrupt tone resets. |

## Shape a pass

`render.py pass pass.wav --seconds 0.65 --gain whistle=-5` gives a stereo sweep with a softer tonal edge. Change `magic()` in an editable job copy to place the amplitude peak at the right moment. For an engine-positioned emitter, use a mono source and let the runtime move it. For linear media, coordinate apparent speed, brightness, stereo trajectory and distance. Keep the high-frequency edge short enough that a rapid sequence does not hiss continuously.

`render.py spark glint.wav --seed 41 --gain dust=3` increases scattered particles. `render.py blast rupture.wav --seconds 1.8 --space hall --wet -8` adds a distinct space layer. Compare the dry version first. Avoid baked reverb when the target supplies its own.

For variations freeze the event timing and widen only one axis, such as perceived mass, velocity or ring length. If the animation already communicates size, use the audio to describe the material.
