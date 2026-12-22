# Niagara for 48 players: settings and proof gate

Use this before a system enters the game. `docs/PERFORMANCE_GUARDRAIL.md` and the standards file hold the budgets, which are Astra's proposals and unsigned, so report "against the proposed budget". Numbers marked * are estimates to replace with measurements.

## 1. Spend pixels carefully

At the game camera a blast is small in triangles and large in pixels. Overdraw decides the cost. A big blast lives about 1.1 s, so more of them overlap in a fight than with a short one.

- **Opaque or masked meshes** for every core layer. A see-through layer needs a reason in the report and Mustafa's yes.
- **Few, big shapes.** Peak at about 25 particles for a large blast and 8 for a muzzle flash or hit*. If it looks thin, enlarge or reshape a puff before adding one.
- **CPU emitters** at these counts. A GPU emitter carries a fixed cost that only pays off with far more particles.
- **Count the draws.** Every mesh type is a draw, and a second one in custom depth. Star, two puffs, one spike, ring and word make 6, so five blasts add about 30 to custom depth, out of the proposed 96 for the whole scene.
- **Off on every effect mesh and renderer:** shadows, collision, Nanite, ray tracing and World Position Offset. No light per blast.
- **Lightweight emitters** take no custom modules, and Epic's list of supported modules lacks Dynamic Material Parameters. Keep the themed layers on normal emitters until a test shows otherwise.

## 2. System settings

| Setting | Value | Why |
|---|---|---|
| Fixed Bounds | On, sized for the largest `BlastScale` including the word. For scale 1: ±400 cm sideways, −50 to 400 cm up* | Bounds that are too small make the word vanish at the screen edge |
| Warmup Time | 0 | Warmup runs in one go and can hitch |
| Loop | Once, and the system completes by itself | A system that never completes never returns to the pool |
| Pooling | `Spawn System at Location` with Auto Release; Max Pool Size at the measured peak | Reuses components, no actor per event |
| Start | Auto Activate off, set the four parameters and stencil 3, then activate | A pooled system may hold old values |
| First use | Play each system once while the level loads | The first blast in a match should not compile a shader |

## 3. Effect Types and caps

Assign a `NiagaraEffectType` to every system. Use two, because they may drop different things.

| Setting | Blasts | Shots and hits |
|---|---|---|
| Update Frequency | Spawn Only | Spawn Only |
| Max Distance, from the camera | 80 m* | 80 m* |
| Max Instances, whole type | 12* | Above the measured peak of a full fight |
| Max System Instances | 8* | The same |
| Allow Culling for Local Players | Off | Off |

- **Distance.** The soldier stands 42 m from the camera and the far corner of the view about 61 m. A Max Distance below that removes blasts in plain sight. Measure again for any view that stands farther back.
- **Spawn Only** checks an effect when it starts, so a running blast never disappears halfway.
- **Shots always show** (Q59). A cap that drops a hit mark breaks that decision, so log every culled hit in the stress test and raise the cap until the count is 0.
- **Scalability levels.** Below High, drop second puff variants and half the spikes first. The star, the ring and the word stay at every level. The floor machine runs at Medium, so show Mustafa both versions side by side.

## Proof gate

Every master effect passes this in UE 5.9 Play before anything is copied from it. Use the exact game camera: 34.7 m behind and 24.5 m above the feet, 13° vertical field of view, 1920 × 1080. Stand a 180 cm soldier and a Gründerzeit brick wall in the frame.

### Pictures

| Frame | What it has to show |
|---|---|
| 0.03 s | The star, whole and the brightest thing on screen |
| 0.10 s | Puffs in the hot bands, spikes at full stretch, the word at or just past its overshoot |
| 0.28 s | Thick, closed smoke with fire on the inner sides, the ring gone, the word and the soldier beside it fully readable |
| 0.47 s | Holes burning through with a glowing edge, the middle open |
| 0.80 s | Loose scraps drifting apart, the word gone, soldier and wall clear |

Let each picture do several jobs, because a task usually allows 4 to 12 captures. Ten cover the gate:

1. The five times above, each with one blast in the sun and a second in shadow in front of foliage: five captures.
2. The star once more in running Play, since a held frame hides what anti-aliasing swallows: one.
3. All four themes side by side at 0.10 s: one.
4. Five blasts at 0.10 s, as the player sees them, in Shader Complexity and in Quad Overdraw: three.

Add a short clip and note the real time of every still. [Unreal build](unreal-build.md) has the capture method.

### Cost

Run each case with the effect on and off, at least five pairs in alternating order on the same machine. Runs on the reference laptop have differed by up to 2.15 ms, so a single pair proves nothing.

| Case | Record |
|---|---|
| One blast | GPU ms (`stat gpu`, `ProfileGPU`), game thread ms (`stat Niagara`), peak particles, draws |
| Five blasts at once, overlapping, close to the soldier | The same, plus the worst frame and the count of words |
| 48 soldiers firing, with the five blasts | The same, plus culled hits. Say so if they are local copies and not networked players |

- Shader Complexity shows the cost of the material and not milliseconds, so it never replaces the GPU timing.
- Report the median and the worst difference, the machine, the quality level and the resolution.
- No budget for effects is signed. The proposed frame budget keeps at least 2 ms of the game thread for combat, effects, vehicles and building changes together, so state which part of that the five blasts take.

### Passes when

| Check | Passes when |
|---|---|
| Look | Every row of the picture table is true, and Mustafa has picked it by eye |
| Ink and colour | The [ink and colour test](comic-blasts.md#ink-and-colour-test) passes in the same build |
| Peak | Five blasts stay inside the counts above and the proposed frame budget |
| Clean end | Two seconds after the last blast starts, no system is active and the pool has stopped growing |
| Log | No warnings or errors in Play |

A check that did not run is listed as open. After sign-off, add the measured cost to the standards file.
