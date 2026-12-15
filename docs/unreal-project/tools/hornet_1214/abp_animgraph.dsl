(animgraph `AnimGraph`
  (bind Rest (`LocalRefPose`))
  (bind Start (`LocalToComponentSpace` :`LocalPose` Rest))
  (bind Wheel (`ModifyBone` :`ComponentPose` Start :`Rotation` (`self.WheelRot`) :`BoneToModify` (struct :`BoneName` wheel_roll) :`RotationMode` BMM_Additive :`RotationSpace` BCS_BoneSpace))
  (bind Lean (`ModifyBone` :`ComponentPose` Wheel :`Rotation` (`self.ChassisRot`) :`BoneToModify` (struct :`BoneName` chassis) :`RotationMode` BMM_Additive :`RotationSpace` BCS_BoneSpace))
  (bind Turn (`ModifyBone` :`ComponentPose` Lean :`Rotation` (`self.TurnRot`) :`BoneToModify` (struct :`BoneName` head_turn) :`RotationMode` BMM_Additive :`RotationSpace` BCS_BoneSpace))
  (bind Nod (`ModifyBone` :`ComponentPose` Turn :`Rotation` (`self.NodRot`) :`BoneToModify` (struct :`BoneName` head_nod) :`RotationMode` BMM_Additive :`RotationSpace` BCS_BoneSpace))
  (bind Out (`ComponentToLocalSpace` :`ComponentPose` Nod))
  (bind Root_0 (`Root` :`Result` Out)))
