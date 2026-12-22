# The Animation Blueprint

## 1. Read before you write

`ABP_Soldier_Rifle` has more than 150 nodes and a comment on each part. Read it as text with the toolset `AnimBlueprintToolset.AnimBlueprintDslToolset`: `Docs` once per session, `Read` for the graph, `Schema` for a node you don't know, `Edit` for a change. Event graphs go through the Blueprint text tools.

Keep the text from before in `docs/.../tools/<job>_<date>/before/`. It is the way back and the proof that nothing else changed.

What this text format does with a careless write:

- A node, state, transition or comment you leave out is **deleted**. So use `Edit` on a few lines, and `Write` only for a graph you made yourself.
- A setting you leave out goes back to its default.
- What it can't express is marked `opaque`. Write that part back exactly as it came.
- It does not keep reroute nodes. In a graph Mustafa has laid out, say so first.
- After a change, read again, compile, and compare with the text from before. Only your lines may differ.

## 2. Build it so that Mustafa can follow it

- One job per state machine and a name that says it: `Locomotion`, not `New State Machine 3`.
- A comment box per part with the reason, in his plain words, as the graph has now.
- The graph only blends. Decisions are made once, in the update, and arrive as ready variables: `Speed`, `Direction`, `bAiming`.
- Rules of transitions read one variable each. Time a transition by what he feels: 0.1 to 0.2 s, less when it answers a key.
- **Inertialization** node after the state machine, and transitions of that type: only the new state is worked out and the momentum stays. Blend the old way when the two poses must be exact, such as hands on a gun, and look at the hands in the middle of the blend.
- Save a pose that is used twice. Two copies of a state machine run out of step.
- For a set of soldiers with the same logic and other clips, make a child Animation Blueprint and override the assets. The text tools read a child but don't write it: change the overrides in the editor or by Python.
- Linked layers are worth it once weapons have whole stances of their own. For four guns with one body they are more structure than Mustafa needs to manage.

## 3. What costs, and what doesn't

The pose is worked out on worker threads and finished on the game thread. Both are paid 48 times. Order of size, as measured here: the foot Control Rig first, then finishing the pose, then the event graph.

| Do | Because |
|---|---|
| Read plain variables in the graph; no function, cast or sum on a pin | It stays on the Fast Path. Turn on **Warn About Blueprint Usage** in the class settings and compile: each warning is a node that fell off |
| Work values out in **Blueprint Thread Safe Update Animation**, with Property Access | It runs on the workers. The event graph runs on the game thread |
| Cache references at Begin Play, typed | A cast behind a pure node runs again at every use: item A4 of the review |
| Give small corrections (fingers, trims) a detail level where they stop | Propose it. Detail levels need his approval |
| Put a constant pose in a one-frame clip | One node instead of forty |
| Turn a branch off by weight 0 | A blend skips an input with no weight, and a Transform Bone with Alpha 0 is skipped too. The foot Control Rig sits on the main line, so it always runs |
| Leave root motion out of walking | It takes his whole pose back to the game thread |

Order matters more than speed: movement, run component, pose. Reading a value one frame late is a hand one frame behind the gun.

Known costs with owners are in the project's `docs/tools/review_1221/PERFORMANCE_REVIEW.md`, A1 to A16. Look there before you report a new one.

**Not to be prepared, only measured:** detail levels, compression, the update rate of far soldiers, the pose of hidden soldiers, Animation Budget Allocator. The standards file says who decides that and when.

## 4. The other 47 soldiers

Your own soldier knows your keys. Everyone else's soldier on your screen knows only what came over the network. So for each value the graph reads, ask where it comes from there.

| Value | On your soldier | On the others | So |
|---|---|---|---|
| Speed, direction | Movement | Movement, smoothed | Safe |
| Acceleration (`ShouldMove`, starts, stops, pivots) | Your keys | Only what the engine sends or estimates | Epic's Lyra replicates acceleration for exactly this. Test it, don't assume it |
| `bAiming` | The camera's right mouse | Never true | Needs a replicated yes/no |
| Aim up and down | Weapon and cursor | Nothing | Needs a small replicated angle |
| Crouch | `bIsCrouched` | Replicated by the engine | Safe |
| Weapon, reload, fire | Your weapon | What the weapon replicates | Play the clip from the replicated event |
| Flinch, death | The hit | A replicated event | The pose itself is never sent |

- Test: two players in Play as client, net mode set in the editor's Play settings, and put back afterwards. Look at soldier A on B's screen while A starts, stops, turns round, aims and reloads.
- The server needs the muzzle and the hit shapes, not the beauty. Which bones it must work out is a decision for the server work, not for an animation task.
- Notifies fire on each machine by themselves. Rules such as damage or ammunition don't belong in a notify.
- A sound, a dust puff or a flinch of a soldier the player can't see gives him away. Ask the vision rule first.
