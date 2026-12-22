# Plugins: what holds up

Judged on 22 December 2026 for this game: 3 × 16 players, Blueprint only, UE 5.9.0. Status comes from the plugin files in Mustafa's own install. Opinions of others are marked as such. A plugin that is off needs his yes, one at a time, with a way back and a cost before and after.

## Use now: already on, no new risk

| Tool | For | Know this |
|---|---|---|
| **Animation Blueprint text tools** (part of the editor's toolsets) | Reading and changing the graph | [How not to lose nodes](anim-blueprint.md#1-read-before-you-write) |
| **Control Rig** 1.0 with Sequencer | Shaping clips | In the game only for a job a cheaper node can't do. The foot rig is already the largest animation cost |
| **IK Rig and IK Retargeter** 1.0 | Clips from another skeleton | Can be scripted in batches |
| **Animation Modifiers** 1.0 | Foot markers, speed curves, root tools | They write into the clip. Work on a copy |
| **Blend Space Motion Analysis** 1.0 | Placing clips by their own speed | Check it with the foot check |
| **ACL** 3.1 | Compression, already the engine's default | Leave the settings alone |
| **AnimGen Offline and Kimodo** (Experimental) | Drafts of whole-body moves | Makes clips in the editor; nothing of it runs in the game, so *experimental* can cost you an evening but no player anything. [Recipe](make-clips.md#2-a-first-draft-with-kimodo) |
| **Rewind Debugger** and the editor's capture tools | Finding the bad frame, showing the motion | |

## Test first: promising, off today

| Plugin | Status | Could solve | The test that decides |
|---|---|---|---|
| **Animation Warping** ([Epic](https://dev.epicgames.com/documentation/en-us/unreal-engine/pose-warping-in-unreal-engine)) | 1.0, off | Foot Placement: planted feet, and perhaps a cheaper foot solver than today's rig. Orientation Warping: directions between clips. Stride Warping: speeds between clips | Same stair and turn, today's foot rig against Foot Placement, with 48 soldiers |
| **Animation Locomotion Library** ([Epic](https://dev.epicgames.com/documentation/en-us/unreal-engine/distance-matching-in-unreal-engine)) | Beta, off | Starts, stops and pivots matched by distance | One stop from 630 and one from 347 on the plain path, on two clients |
| **Motion Warping** ([Epic](https://dev.epicgames.com/documentation/en-us/unreal-engine/motion-warping-in-unreal-engine)) | 0.1 Beta, off | Climbing through a window at the right height | Only when Q12 and Q18 come up. Online with a delay of 100 ms |
| **Physics Control** | 1.0, not named as on by default | Softer knock-down, getting up from the fall | One soldier, at 30 frames a second. That is where today's ragdoll drags |
| **MetaHuman markerless capture** ([Epic](https://dev.epicgames.com/documentation/metahuman/character-animation-from-mono-video-capture-in-unreal-engine-and-unreal-editor-for-fortnite)) | From Fab, experimental | Mustafa's own flinch from a phone video | One take onto `SK_Mannequin`, next to a hand-keyed one. Read the terms on Fab first |

Settings that count when you test Animation Warping: the IK foot bones must follow the feet, the clip must keep its travel, the node sits after the blend and before hands. Start with Foot Placement at its defaults, planted below 60 cm/s and freed above 200, and note each value you change.

## No approval: don't prepare it

**Animation Budget Allocator** and **Significance Manager** (both 1.0, off). They lower how often far soldiers get a new pose, which can be seen. The standards file lists them as proposed only.

## Leave out, and why

| What | Why not here |
|---|---|
| **Motion Matching as the way he moves** (Pose Search, Chooser, Blend Stack, the Game Animation Sample) | It searches a library of clips for every soldier. One developer's test in 5.7 found the choice of clip about 0.25 ms a character against 0.008 for a state machine, and roughly double on the game thread ([one source, not Epic](https://forums.unrealengine.com/t/state-machine-vs-motion-matching-demo-performance-analysis-share/2721152)). It shines behind the shoulder; from above most of it is lost, and it hides the logic Mustafa wants to follow. Borrow its *clips* for gaps (Q106) |
| **Unreal Animation Framework**, **Mover**, the runtime **AnimGen**, **Locomotor** | Experimental. They would replace the movement or the graph under a finished soldier |
| **Kimodo-SMPLX** | Research licence, not for a game |
| **Bought locomotion packs with their own component** | A second system beside the run component, often C++. A pack of clips alone is fine |

If a new engine version changes a status, read the `.uplugin` file (`IsBetaVersion`, `IsExperimentalVersion`, `EnabledByDefault`) and correct this page.

## Sources for the rest

- Epic on animation cost and the Fast Path: [Animation Optimization](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-optimization-in-unreal-engine), [Animation Budget Allocator](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-budget-allocator-in-unreal-engine)
- Epic's own shooter as an example: [Animation in Lyra](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-in-lyra-sample-game-in-unreal-engine), and why it [replicates acceleration](https://forums.unrealengine.com/t/lyra-animation-replication/544749)
- Kimodo: [NVIDIA's licence](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license), [the model's card](https://huggingface.co/nvidia/Kimodo-SOMA-SEED-v1/blob/main/README.md), and the [walking on the spot after an export](https://forums.unrealengine.com/t/ue-5-9-preview-kimodo-animgenoffline-exported-animation-walks-in-place/2856312)
