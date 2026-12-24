# Recording, editing and review

## Choose a trustworthy source

Prefer the user's originals, permitted recordings and purpose-made material. For each external source keep the actual filename, creator, source link, license terms, date, transformations and allowed delivery. Verify commercial use and whether isolated WAVs, AI use and redistribution are permitted for the specific use. A storefront name is not a license. If uncertain, keep that source out of the deliverable. A comparison HTML file contains the whole recording. Never include a restricted library file, sensitive voice or private reference without the appropriate authorization.

For recordings ask for a quiet location, room tone and several separated natural takes when appropriate. Keep the raw file. Log perspective, material, mic placement and source rate when known. Do not ask for risky field recordings. Use safe Foley substitutes for destructive or dangerous actions.

## Diagnose by symptom

| Complaint | First listening test | First edit to audition |
|---|---|---|
| Weak | Matched comparison of the first attack and body | Align transients, remove early masking, lower limiting |
| Thin on small speakers | Mono and band-limited preview | Restore useful low mids or quiet harmonics |
| Muddy | Mute each tail independently | Shorten one competing decay or reduce its low-mid energy |
| Harsh or tiring | Ten repetitions at a low playback level | Find the repeated narrow ring and shorten or attenuate it |
| Late | Mark perceptual onset against the actual event | Trim unintentional pre-roll or fix scheduling |
| Clicks at a cut | Inspect samples on both sides | Move the cut, use a short crossfade or fix a mismatched loop |
| Hiss or room noise | Compare room tone with fragile details | Try light reduction on a copy and compare the residue |
| Disappears in mono | Compare left, right, sum and difference | Align or remove a delayed double before widening |
| Repetition | Random sequence and a regular one | Add new performances or vary spacing and contact physics |

Make level-matched bypass comparisons. For speech protect intelligibility, consonants and natural breaths. Edit room tone across cuts, reduce plosives locally, and avoid aggressive gates. For a requested new voice use an authorized voice workflow and its consent requirements. Never upload private recordings to another service by default.

## Verify the actual delivery

1. Reopen exported files. Confirm counts, format, channels, duration, silence, DC, clipping, tails and estimated intersample peaks. Check the full bus with simultaneous voices. A sample ceiling alone does not ensure a true-peak ceiling.
2. Compare like with like. Short effects need onset, crest, energy and decay as well as loudness. The kit pads short events to 400 ms and measures 100 ms hops. The checker uses approximate loudness and a limited oversampling search. For regulated or broadcast targets use an appropriate calibrated meter on the final decode. Do not force every sound to a common LUFS number.
3. Inspect the spectra and waveforms alongside the numbers. A rhythmic loop can have a large energy difference at the boundary with no sample discontinuity. A phase-inverted stereo track can vanish in a summed view. Inspect channels separately if needed.
4. To listen inside a chat, check for a supported audio input. Only send an authorized, short, verified copy. With `sound_check.py --listen` inspect the exit status, duration, nonzero signal, channels and printed truncation list. A true blind trial needs a script to shuffle and hide both the mapping and the console timeline until you have stated your answer. Never mistake reading bytes or a graph for hearing audio. Do not use loopback or a microphone without a specific request.
5. For game delivery identify the event, asset path, sample/loading format, distance model, listener, attenuation, reverb, voice cap, priority, pitch variance, retrigger rules, cancellation and ownership of each layer. Preserve existing names and settings unless asked to change them. Separate isolated tests from verified in-engine behavior. For linear media check sync after encoding. For UI test rapid interaction and a quiet real device where available.
6. Retain the original, edit decisions, tool versions, exact recipe, seed, source permissions and hashes when reproducibility matters. Bundle all imported local helpers with the rebuild script. Distinguish the listening preview, lossless master, runtime version and approved final. Deliver only the requested subset.
