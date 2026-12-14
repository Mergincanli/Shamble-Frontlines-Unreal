(animgraph `AnimGraph`
  (bind BodyForAim (`UseCachedPose` :`Cache` "Body"))
  (bind RifleIdle (`SequencePlayer` :`Sequence` /Game/Shamble/Characters/Shared/Mannequins/Anims/Rifle/MF_Rifle_Idle_ADS.MF_Rifle_Idle_ADS))
  (bind RifleAim (`RotationOffsetBlendSpace` :`Y` (`self.AimPitch`) :`BasePose` RifleIdle :`BlendSpace` /Game/Shamble/Characters/Shared/Mannequins/Anims/Rifle/AIM/AO_Rifle.AO_Rifle))
  (bind AimPose (`LayeredBoneBlend` :`BasePose` BodyForAim :`BlendPoses_0` RifleAim :`LayerSetup` [(struct :`BranchFilters` [(struct :`BoneName` spine_01)])] :`bMeshSpaceRotationBlend` true))
  (bind BodyForCarry (`UseCachedPose` :`Cache` "Body"))
  (bind CarryStart (`LocalToComponentSpace` :`LocalPose` BodyForCarry))
  (bind RightHandIK (`TwoBoneIK` :`ComponentPose` CarryStart :`EffectorLocation` (`self.CarryRightHandPos`) :`JointTargetLocation` (`self.CarryRightElbow`) :`IKBone` (struct :`BoneName` hand_r) :`EffectorTarget` (struct :`BoneReference` (struct :`BoneName` spine_03)) :`EffectorLocationSpace` BCS_BoneSpace))
  (bind RightHandTurn (`ModifyBone` :`ComponentPose` RightHandIK :`Rotation` (`self.CarryRightHandRot`) :`BoneToModify` (struct :`BoneName` hand_r) :`RotationMode` BMM_Replace))
  (bind LeftHandIK (`TwoBoneIK` :`ComponentPose` RightHandTurn :`EffectorLocation` (`self.CarryLeftHandPos`) :`JointTargetLocation` (`self.CarryLeftElbow`) :`IKBone` (struct :`BoneName` hand_l) :`EffectorTarget` (struct :`BoneReference` (struct :`BoneName` hand_r)) :`EffectorLocationSpace` BCS_BoneSpace))
  (bind LeftHandTurn (`ModifyBone` :`ComponentPose` LeftHandIK :`Rotation` (`self.CarryLeftHandRot`) :`BoneToModify` (struct :`BoneName` hand_l) :`RotationMode` BMM_Replace))
  (bind CarryPose (`ComponentToLocalSpace` :`ComponentPose` LeftHandTurn))
  (bind AimOrCarry (`BlendListByBool` :`BlendPose_0` AimPose :`BlendPose_1` CarryPose :`bActiveValue` (`self.bAiming`) :`BlendTime` [0.2 0.2]))
  (bind Slot_0 (`Slot` :`Source` AimOrCarry))
  (bind ControlRig_0 (`ControlRig` :`Source` Slot_0 :`ShouldDoIKTrace` (not (`self.IsFalling`)) :`ControlRigAssetReference` (struct :`BlueprintRigClass` /Game/Shamble/Characters/Shared/Mannequins/Rigs/CR_Mannequin_FootIK.CR_Mannequin_FootIK_C) :`AlphaBoolBlend` (struct :`BlendOption` Linear)))
  (bind Root_0 (`Root` :`Result` ControlRig_0))
  (bind StateMachine_1 (`StateMachine` :`Machine` `Main States`))
  (bind SaveBody (`SaveCachedPose` :`CacheName` "Body" :`Pose` StateMachine_1))
  (bind StateMachine_0 (`StateMachine` :`Machine` `Locomotion`))
  (bind SaveCachedPose_0 (`SaveCachedPose` :`CacheName` "Locomotion" :`Pose` StateMachine_0))
  (comment "1 Body: the walk, run and jump states of the unarmed soldier, unchanged. Saved as Body and used twice below" SaveBody SaveCachedPose_0 Slot_0 StateMachine_0 StateMachine_1 :`Width` 724 :`Height` 308 :`CommentColor` (struct :`R` 0.15 :`G` 0.15 :`B` 0.15 :`A` 0.5) :`bCommentBubbleVisible_InDetailsPanel` false)
  (comment "3 Carrying: the whole body as it is, with the right hand put at the hip and the left hand on the rifle (Carry Stance values)" AimOrCarry AimPose BodyForAim BodyForCarry CarryPose CarryStart LeftHandIK LeftHandTurn RifleAim RifleIdle RightHandIK RightHandTurn :`Width` 2260 :`Height` 406 :`CommentColor` (struct :`R` 0.15 :`G` 0.15 :`B` 0.15 :`A` 0.5) :`bCommentBubbleVisible_InDetailsPanel` false)
  (comment "2 Aiming: the rifle aiming pose from spine_01 up, tilted by AimPitch, on top of the body's legs" AimOrCarry AimPose BodyForAim RifleAim RifleIdle :`Width` 660 :`Height` 252 :`CommentColor` (struct :`R` 0.15 :`G` 0.15 :`B` 0.15 :`A` 0.5) :`bCommentBubbleVisible_InDetailsPanel` false)
  (comment "4 Choose: aiming while right mouse is held, else carrying. Then the slot for the fire animation, foot IK, out" AimOrCarry AimPose CarryPose ControlRig_0 RifleAim Root_0 SaveBody Slot_0 StateMachine_1 :`Width` 1620 :`Height` 292 :`CommentColor` (struct :`R` 0.15 :`G` 0.15 :`B` 0.15 :`A` 0.5) :`bCommentBubbleVisible_InDetailsPanel` false))

(statemachine `Locomotion`
  (entry `Idle`)
  (state `Idle`
    (bind SequencePlayer_1 (`SequencePlayer` :`Sequence` /Game/Shamble/Characters/Shared/Mannequins/Anims/Unarmed/MM_Idle.MM_Idle))
    (bind StateResult_0 (`StateResult` :`Result` SequencePlayer_1)))
  (state `Walk / Run`
    (bind BlendSpacePlayer_0 (`BlendSpacePlayer` :`X` (`self.Direction`) :`Y` (`self.GroundSpeed`) :`GroupName` Locomotion :`Method` SyncGroup :`BlendSpace` /Game/Shamble/Characters/Shared/Mannequins/Anims/Unarmed/BS_Idle_Walk_Run.BS_Idle_Walk_Run))
    (bind StateResult_0 (`StateResult` :`Result` BlendSpacePlayer_0)))
  (transition `Idle` `Walk / Run` :`BlendMode` Cubic (rule (`self.ShouldMove`)))
  (transition `Walk / Run` `Idle` :`CrossfadeDuration` 0.3 :`BlendMode` Cubic (rule (not (`self.ShouldMove`)))))

(statemachine `Main States`
  (entry `Locomotion`)
  (state `Fall Loop` :`bAlwaysResetOnEntry` true
    (bind SequencePlayer_3 (`SequencePlayer` :`Sequence` /Game/Shamble/Characters/Shared/Mannequins/Anims/Unarmed/Jump/MM_Fall_Loop.MM_Fall_Loop))
    (bind StateResult_0 (`StateResult` :`Result` SequencePlayer_3)))
  (state `Jump` :`bAlwaysResetOnEntry` true
    (bind SequencePlayer_1 (`SequencePlayer` :`Sequence` /Game/Shamble/Characters/Shared/Mannequins/Anims/Unarmed/Jump/MM_Jump.MM_Jump :`StartPosition` 0.08 :`bLoopAnimation` false))
    (bind StateResult_0 (`StateResult` :`Result` SequencePlayer_1)))
  (state `Land` :`bAlwaysResetOnEntry` true
    (bind SequencePlayer_4 (`SequencePlayer` :`Sequence` /Game/Shamble/Characters/Shared/Mannequins/Anims/Unarmed/Jump/MM_Land.MM_Land :`bLoopAnimation` false))
    (bind StateResult_0 (`StateResult` :`Result` SequencePlayer_4)))
  (state `Locomotion`
    (bind UseCachedPose_0 (`UseCachedPose` :`Cache` "Locomotion"))
    (bind StateResult_0 (`StateResult` :`Result` UseCachedPose_0)))
  (alias `To Falling` (of `Land` `Locomotion`))
  (alias `To Land` (of `Fall Loop` `Jump`))
  (transition `Jump` `Fall Loop` :`CrossfadeDuration` 0.3 :`BlendMode` Cubic :`bAutomaticRuleBasedOnSequencePlayerInState` true (rule false))
  (transition `Land` `Locomotion` :`CrossfadeDuration` 0.4 :`BlendMode` Cubic :`bAutomaticRuleBasedOnSequencePlayerInState` true (rule false))
  (transition `Land` `Locomotion` :`CrossfadeDuration` 0.5 :`BlendMode` Cubic (rule (`self.ShouldMove`)))
  (transition `To Falling` `Fall Loop` :`PriorityOrder` 2 :`CrossfadeDuration` 0.4 :`BlendMode` Cubic (rule (`self.IsFalling`)))
  (transition `To Falling` `Jump` :`CrossfadeDuration` 0.15 :`BlendMode` Cubic (rule (bind (_velocity_x _velocity_y _velocity_z) (`KismetMathLibrary.BreakVector` (`self.Velocity`))) (and (`self.IsFalling`) (> _velocity_z 100.0))))
  (transition `To Land` `Land` :`CrossfadeDuration` 0.1 :`BlendMode` Cubic (rule (not (`self.IsFalling`)))))
