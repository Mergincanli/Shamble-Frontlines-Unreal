(animgraph `AnimGraph`
  (bind Rest (`LocalRefPose`))
  (bind Start (`LocalToComponentSpace` :`LocalPose` Rest))
  (bind Wheel (`ModifyBone` :`ComponentPose` Start :`Rotation` (`self.WheelRot`) :`BoneToModify` (struct :`BoneName` wheel_roll) :`RotationMode` BMM_Additive :`RotationSpace` BCS_BoneSpace))
  (bind Lean (`ModifyBone` :`ComponentPose` Wheel :`Rotation` (`self.ChassisRot`) :`BoneToModify` (struct :`BoneName` chassis) :`RotationMode` BMM_Additive :`RotationSpace` BCS_BoneSpace))
  (bind Turn (`ModifyBone` :`ComponentPose` Lean :`Rotation` (`self.TurnRot`) :`BoneToModify` (struct :`BoneName` head_turn) :`RotationMode` BMM_Additive :`RotationSpace` BCS_BoneSpace))
  (bind Nod (`ModifyBone` :`ComponentPose` Turn :`Rotation` (`self.NodRot`) :`BoneToModify` (struct :`BoneName` head_nod) :`RotationMode` BMM_Additive :`RotationSpace` BCS_BoneSpace))
  (bind Out (`ComponentToLocalSpace` :`ComponentPose` Nod))
  (bind Root_0 (`Root` :`Result` Out)))


(event `self.BlueprintUpdateAnimation`
  (params (DeltaTimeX :type "Float (single-precision)"))
  (bind (_asbp_hornet _bsuccess) (cast `/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet` (`self.TryGetPawnOwner`) :!pure true))
  ; Every frame: read the four angles BP_Hornet works out (wheel, lean, gun turn, gun nod) and turn them into bone rotations. Axes and signs were found in Play: HORNET.md, "Bone axes"
  (if _bsuccess
    (set `self.WheelRot` (`KismetMathLibrary.MakeRotator` 0.0 (- (`/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.WheelRollDeg` _asbp_hornet))))
    (set `self.ChassisRot` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (- (`/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.LeanDeg` _asbp_hornet))))
    (set `self.TurnRot` (`KismetMathLibrary.MakeRotator` 0.0 (`/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.GunYawDeg` _asbp_hornet)))
    (set `self.NodRot` (`KismetMathLibrary.MakeRotator` 0.0 (`/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.GunNodDeg` _asbp_hornet)))))
