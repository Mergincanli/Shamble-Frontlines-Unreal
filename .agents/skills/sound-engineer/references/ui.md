# Notifications and interface sounds

Work from meaning and frequency. Name the message in one verb. Identify what the user must distinguish with eyes closed and what else may play. For a familiar family, reuse a material, envelope and register. Change contour, rhythm or attack to express meaning. A frequent tiny sound deserves particular attention to fatigue.

| Role | First experiment | Main risk |
|---|---|---|
| Hover or switch | 15–50 ms, soft contact with a short body | A bright tick becomes a continuous rasp across a menu |
| Confirm or ready | 0.15–0.45 s, two short rising gestures | Reward sounds too important for a routine act |
| Refused | Two short downward or repeated strokes, softer end | Punishing the user with a buzzer |
| Pickup | Short characteristic fleck with several variants | Excessive sparkle on a streak |
| Message | One small clear signature with a controlled tail | Confusion with the system's alerts |
| Warning | A distinctive spacing pattern, controlled repetition | Repeated alarms masking the next urgent event |
| Milestone | Brief phrase that can sit over music | Covering dialogue or interrupting the score |

Use `click`, `ready` and `refused` in `render.py` for a first family. For another design change the resonator ratios in `ui()`, the timing, or the noise-to-tone balance. Compare material first, then pitch. Keep one low-harshness choice. Avoid conveying crucial meaning solely through pitch, stereo side or a frequency some listeners might miss. Suggest a matching visual or haptic cue when useful.

Test a single event at quiet playback, a fast sequence, then simultaneous cues. Try a small speaker or band-limited mono preview and distinguish that approximation from physical-device testing. Preserve clear starts and avoid accidental DC or clipped endings. Compare dry at matched levels for character. Then turn matching off to rank the actual priorities. For frequent actions, consider coalescing or throttling repeated notifications instead of making every one audible.

Deliver the exact format and duration the destination accepts. Retain the lossless master separately. Check the decoded result for leading silence, trimmed attacks and tail changes.
