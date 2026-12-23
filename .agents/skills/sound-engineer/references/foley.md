# Movement and machines

## Read the motion

Mark the frame that carries weight. Record at the perspective of the intended listener or take dry close detail and build the perspective afterward. Capture room tone and several natural repetitions with space between them. Keep entire actions until timing is decided. In an edit, cut near a quiet crossing and retain the attack. Never hide a trimmed transient with a slow fade.

Build steps from sole, surface, weight and gear. A walk can have two contacts about 50–90 ms apart. A sprint or landing may concentrate them. Listen to the gait at actual speed, including starts, stops and turns. Put cloth on the body motion, independent of the sole. Avoid adding the same gear jingle to every take.

- Stone needs a clear dry contact, small grit and a short low response. Wood responds through a board. Gravel scatters after weight lands. A wet shoe peels away as the foot lifts.
- Keep size and material stable across variations. Vary impact, contact spacing and surface detail with deterministic seeds. Label side only if left and right actually differ.
- Start with four to eight alternatives for frequent events when appropriate. Shuffle without immediate reuse. Compare quiet and loud outliers in a long sequence. Change gestures before randomizing pitch.
- Decompose handling, levers and reloads by action. Give release, insert, latch and ready separate clips for an interruptible animation. Check the fastest playback rate, cancellation halfway through and the first trigger on resume.

`render.py gravel step.wav --takes 6 --seed 24` creates six independent gestures. Compare `stone` and `wood` with the same seed. For physical authenticity keep the synthetic weight quiet under clean recorded material.

## Machines

Separate the source of energy, transmission, moving contact, air and operator. Give start, steady motion, load increase, braking, gear change and stop independent timing. A machine under load can get rougher without speeding up. A wheel and an electrical motor need different control signals. A walking mechanism needs contacts at the feet and pressure changes at the joints.

Use `render.py motor idle.wav --seconds 4 --gain bearing=-3` as a controllable harmonic loop. For speed layers, choose a fundamental from measured rotation or the brief. Place whole cycles in the loop. Render a low, middle and high layer with comparable spectral balance. Equalize apparent energy before testing the transition. Crossfade at constant speed and again during acceleration. Check for phase cancellation, beating, gain bumps, modulation resets and a noise layer that follows pitch unrealistically.

Loop static states. Keep unique squeaks, exhaust pops and gear contacts out of the steady loop. Make clean transitions with overlap handles. When delivering spatial audio, clarify whether the runtime already handles panning, pitch shift, obstruction and distance.
