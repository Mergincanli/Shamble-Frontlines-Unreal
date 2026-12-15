(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame: E to get in or out, the driver's keys, then drive, lean and aim
  (`self.CheckEnterKey`)
  (`self.ReadKeys`)
  (`self.UpdateDrive` DeltaSeconds)
  (`self.UpdateLean` DeltaSeconds)
  (`self.UpdateAim`))

(event `self.ReceiveBeginPlay`
  (`self.SetupHornet`)
  (`self.MakeFx`))

(event `MakeFx`
  (`KismetArrayLibrary.Array_Clear` (`self.Tracers`))
  (`KismetArrayLibrary.Array_Clear` (`self.Marks`))
  (for _ (range (`self.PelletCount`))
    (bind _returnvalue (`|AddComponentByClass` :`Class` "/Script/Engine.StaticMeshComponent"))
    (`self.SetFxPiece` _returnvalue "/Engine/BasicShapes/Cube.Cube" 1.0)
    (`KismetArrayLibrary.Array_Add` (`self.Tracers`) _returnvalue)
    (bind _returnvalue_2 (`|AddComponentByClass` :`Class` "/Script/Engine.StaticMeshComponent"))
    (`self.SetFxPiece` _returnvalue_2 "/Engine/BasicShapes/Sphere.Sphere" 0.12)
    (`KismetArrayLibrary.Array_Add` (`self.Marks`) _returnvalue_2))
  (bind _returnvalue_3 (`|AddComponentByClass` :`Class` "/Script/Engine.StaticMeshComponent"))
  (`self.SetFxPiece` _returnvalue_3 "/Engine/BasicShapes/Cube.Cube" 1.0)
  (set `self.Beam` _returnvalue_3)
  (bind _returnvalue_4 (`PrimitiveComponent.CreateDynamicMaterialInstance` _returnvalue_3 0 null "None"))
  (`MaterialInstanceDynamic.SetVectorParameterValue` _returnvalue_4 "Colour" (`self.BeamColour`))
  (`MaterialInstanceDynamic.SetScalarParameterValue` _returnvalue_4 "Glow" (`self.BeamGlow`)))

(event `HideTracers`
  (for _array_element (`self.Tracers`)
    (`SceneComponent.SetVisibility` _array_element false false)))

(event `HideMarks`
  (for _array_element (`self.Marks`)
    (`SceneComponent.SetVisibility` _array_element false false)))

(event `HideBeam`
  (`SceneComponent.SetVisibility` (`self.Beam`) false false))

(fn `CheckEnterKey`
  (bind (_asplayer_controller _bsuccess) (cast `PlayerController` (`GameplayStatics.GetPlayerController` 0) :!pure true))
  (bind _returnvalue (`PlayerController.IsInputKeyDown` _asplayer_controller (`self.EnterKey`)))
  ; A press of EnterKey (E): parked, try to let the player's soldier in; driven, try to let him out
  (if _bsuccess
    (if (and _returnvalue (not (`self.bEnterKeyWasDown`)))
      (if (`self.bDriven`)
        (`self.TryExit`)
        (else
          (`self.TryEnter`))))
    (set `self.bEnterKeyWasDown` _returnvalue)))

(fn `ExitSpot`
  (params (Spot :type "Vector Structure"))
  (returns (Feet :type "Vector Structure") (Free :type Boolean))
  (bind _returnvalue (- (.z (`self.K2_GetActorLocation`)) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`))))
  ; 1 A floor under the spot, at most 50 cm above or 300 cm below the Hornet's own ground
  (bind (_outhit _returnvalue_2) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x Spot) (.y Spot) (+ _returnvalue 50.0)) (`KismetMathLibrary.MakeVector` (.x Spot) (.y Spot) (- _returnvalue 300.0)) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
  (bind (_bblockinghit _binitialoverlap _time _distance _location _impactpoint) (`GameplayStatics.BreakHitResult` _outhit))
  (if _returnvalue_2
    ; 2 Room for him: a soldier-sized capsule standing there touches nothing
    (bind (_outhit_2 _returnvalue_3) (`KismetSystemLibrary.CapsuleTraceSingle` (+ _impactpoint (0.0 0.0 95.0)) (+ _impactpoint (0.0 0.0 96.0)) 35.0 88.0 "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    ; 3 No wall between the Hornet's middle and the spot
    (bind (_outhit_3 _returnvalue_4) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x (`self.K2_GetActorLocation`)) (.y (`self.K2_GetActorLocation`)) (+ _returnvalue 100.0)) (+ _impactpoint (0.0 0.0 100.0)) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    (return _impactpoint (and (not _returnvalue_3) (not _returnvalue_4)))
    (else
      (return (0.0 0.0 0.0) false))))

(fn `FirePellets`
  (params (SpreadDeg :type "Float (double-precision)"))
  (bind _returnvalue (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle"))
  ; PelletCount pellets from the muzzle bone in a vertical fan of SpreadDeg each way, PelletRangeCm long, PelletDamage each, through the rifle's damage path, with its tracers and hit marks
  (set `self.ReadyAtS` (+ (`GameplayStatics.GetTimeSeconds`) (`self.ShotIntervalS`)))
  (set `self.ShotsFired` (+ (`self.ShotsFired`) 1))
  (for (_array_element _array_index) (`self.Tracers`)
    (bind _returnvalue_2 (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 (+ (`self.ShotPitchDeg`) (select `bool` (> (`self.PelletCount`) 1) :`true` (+ (- SpreadDeg) (* (* 2.0 SpreadDeg) (/ (`KismetMathLibrary.Conv_IntToDouble` _array_index) (`KismetMathLibrary.Conv_IntToDouble` (- (`self.PelletCount`) 1))))))) (`self.ShotYawDeg`))))
    (bind _returnvalue_3 (+ _returnvalue (* _returnvalue_2 (`self.PelletRangeCm`))))
    (bind (_outhit _returnvalue_4) (`KismetSystemLibrary.LineTraceSingle` _returnvalue _returnvalue_3 "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    (bind _item (`KismetArrayLibrary.Array_Get` (`self.Marks`) _array_index))
    (bind _returnvalue_5 (select `bool` _returnvalue_4 :`false` _returnvalue_3 :`true` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _outhit))))
    (if _returnvalue_4
      (`GameplayStatics.ApplyPointDamage` (`.HitActor` (`GameplayStatics.BreakHitResult` _outhit)) (`self.PelletDamage`) _returnvalue_2 _outhit (`self.GetController` (`self.Rider`)) self "/Script/Engine.DamageType")
      (`SceneComponent.K2_SetWorldLocation` _item _returnvalue_5 false false)
      (`SceneComponent.SetVisibility` _item true false))
    (`self.ShowTracer` _array_element _returnvalue _returnvalue_5 (`self.TracerThicknessCm`)))
  (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `HideTracers`) (`self.TracerTimeS`))
  (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `HideMarks`) (`self.HitMarkTimeS`)))

(fn `FirePressed`
  ; Press: start charging, when the gun is ready (ShotIntervalS after a shot, WeakTimeS after a slug)
  (if (>= (`GameplayStatics.GetTimeSeconds`) (`self.ReadyAtS`))
    (set `self.bCharging` true)
    (set `self.ChargeStartS` (`GameplayStatics.GetTimeSeconds`))))

(fn `FireReleased`
  (bind _returnvalue (`KismetMathLibrary.FClamp` (/ (- (`GameplayStatics.GetTimeSeconds`) (`self.ChargeStartS`)) (`KismetMathLibrary.FMax` (`self.ChargeTimeS`) 0.01))))
  ; Let go: before full charge, the pellets with the fan narrowed by the charge. At full charge (ChargeTimeS), one slug
  (if (`self.bCharging`)
    (set `self.bCharging` false)
    (if (>= _returnvalue 1.0)
      (`self.FireSlug`)
      (else
        (`self.FirePellets` (* (`self.PelletSpreadDeg`) (- 1.0 _returnvalue)))))))

(fn `FireSlug`
  (bind _item (`KismetArrayLibrary.Array_Get` (`self.Marks`)))
  (bind _returnvalue (`GameplayStatics.GetTimeSeconds`))
  (bind _returnvalue_2 (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle"))
  (bind _returnvalue_3 (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 (`self.ShotPitchDeg`) (`self.ShotYawDeg`))))
  (bind _returnvalue_4 (+ _returnvalue_2 (* _returnvalue_3 (`self.SlugRangeCm`))))
  ; One slug at full charge: no spread, SlugRangeCm, SlugDamage, a short purple beam
  (set `self.ReadyAtS` (+ _returnvalue (`KismetMathLibrary.FMax` (`self.ShotIntervalS`) (`self.WeakTimeS`))))
  (set `self.WeakUntilS` (+ _returnvalue (`self.WeakTimeS`)))
  (set `self.ShotsFired` (+ (`self.ShotsFired`) 1))
  (bind (_outhit _returnvalue_5) (`KismetSystemLibrary.LineTraceSingle` _returnvalue_2 _returnvalue_4 "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
  (bind _returnvalue_6 (select `bool` _returnvalue_5 :`false` _returnvalue_4 :`true` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _outhit))))
  (if _returnvalue_5
    (`GameplayStatics.ApplyPointDamage` (`.HitActor` (`GameplayStatics.BreakHitResult` _outhit)) (`self.SlugDamage`) _returnvalue_3 _outhit (`self.GetController` (`self.Rider`)) self "/Script/Engine.DamageType")
    (`SceneComponent.K2_SetWorldLocation` _item _returnvalue_6 false false)
    (`SceneComponent.SetVisibility` _item true false)
    (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `HideMarks`) (`self.HitMarkTimeS`)))
  (`self.ShowTracer` (`self.Beam`) _returnvalue_2 _returnvalue_6 (`self.BeamThicknessCm`))
  (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `HideBeam`) (`self.BeamTimeS`))
  ; The kick: the body tips away from the shot (KickLeanDeg back when aimed ahead, forward when aimed behind), it slides KickSlideCm away and loses KickSpeedLossCmS. Then WeakTimeS: no firing, slow turning
  (set `self.LeanDeg` (`KismetMathLibrary.FClamp` (* (`self.KickLeanDeg`) (`KismetMathLibrary.DegCos` (`self.GunYawDeg`))) (- (`self.RigForwardLimitDeg`)) (`self.RigBackLimitDeg`)))
  (set `self.LeanVelDegS` 0.0)
  (`self.K2_AddActorWorldOffset` (* (`KismetMathLibrary.Normal` (`KismetMathLibrary.MakeVector` (.x _returnvalue_3) (.y _returnvalue_3))) (- (`self.KickSlideCm`))) true)
  (set `self.Speed` (* (`KismetMathLibrary.SignOfFloat` (`self.Speed`)) (`KismetMathLibrary.FMax` (- (`KismetMathLibrary.Abs` (`self.Speed`)) (`self.KickSpeedLossCmS`))))))

(fn `LedgeAhead`
  (params (Dir :type "Vector Structure"))
  (returns (Blocked :type Boolean))
  (bind _returnvalue (`self.K2_GetActorLocation`))
  ; Is there something taller than StepUpCm right ahead in Dir? Three short lines (middle, and 40 cm to each side) at StepUpCm + 5 cm above the ground, reaching 25 cm past the capsule. The movement component alone let the Hornet ride up a 55 cm step
  (for _array_element (`|MakeArray` -40.0 0.0 40.0)
    (bind _returnvalue_2 (+ (`KismetMathLibrary.MakeVector` (.x _returnvalue) (.y _returnvalue) (+ (- (.z _returnvalue) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`))) (+ (`self.StepUpCm`) 5.0))) (* (`self.GetActorRightVector`) _array_element)))
    (bind (_outhit _returnvalue_3) (`KismetSystemLibrary.LineTraceSingle` _returnvalue_2 (+ _returnvalue_2 (* Dir (+ (`CapsuleComponent.GetScaledCapsuleRadius` (`self.CapsuleComponent`)) 25.0))) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    (if _returnvalue_3
      (return true)))
  (return false))

(fn `PlaceRiderOut`
  (params (Feet :type "Vector Structure"))
  (bind _rider (`self.Rider`))
  (bind (_asbpc_vision _bsuccess) (cast `/Game/Shamble/Core/Vision/BPC_Vision` (`self.GetComponentByClass` _rider "/Game/Shamble/Core/Vision/BPC_Vision.BPC_Vision_C") :!pure true))
  ; He reappears outside, his rifle with him again, walking. The Hornet lets go of the keys and his vision is his own again
  (`self.K2_DetachFromActor` _rider "KeepWorld" "KeepWorld" "KeepWorld")
  (`self.K2_SetActorLocationAndRotation` _rider (+ Feet (`KismetMathLibrary.MakeVector` 0.0 0.0 (`self.RiderHeightCm`))) (`self.K2_GetActorRotation`) false true)
  (`self.SetActorEnableCollision` _rider true)
  (`self.SetActorHiddenInGame` _rider false)
  (`CharacterMovementComponent.SetMovementMode` (`Character.CharacterMovement` _rider) "MOVE_Walking" 0)
  (set `/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _rider (cast `/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9` (`self.RiderWeapon`) :!pure true))
  (if (`KismetSystemLibrary.IsValid` (`self.RiderWeapon`))
    (`self.SetActorHiddenInGame` (`self.RiderWeapon`) false))
  (if _bsuccess
    (set `/Game/Shamble/Core/Vision/BPC_Vision.EyeSource` _asbpc_vision null)
    (`/Game/Shamble/Core/Vision/BPC_Vision.RefreshLists` _asbpc_vision))
  (set `self.bDriven` false)
  (set `self.bCharging` false)
  (set `self.MoveX` 0.0)
  (set `self.MoveY` 0.0)
  (set `self.Rider` null)
  (set `self.RiderWeapon` null))

(fn `ReadKeys`
  (bind (_asplayer_controller _bsuccess) (cast `PlayerController` (`GameplayStatics.GetPlayerController` 0) :!pure true))
  (bind _returnvalue (`PlayerController.IsInputKeyDown` _asplayer_controller (`self.FireKey`)))
  ; While driven, the Hornet reads the keys itself (the soldier stays the possessed pawn, so the game camera and the cursor stay his): ForwardKey and BackKey (W, S), LeftKey and RightKey (A, D), FireKey (left mouse: press starts the charge, release fires)
  (if (`self.bDriven`)
    (if _bsuccess
      (set `self.MoveY` (- (select `bool` (`PlayerController.IsInputKeyDown` _asplayer_controller (`self.ForwardKey`)) :`true` 1.0) (select `bool` (`PlayerController.IsInputKeyDown` _asplayer_controller (`self.BackKey`)) :`true` 1.0)))
      (set `self.MoveX` (- (select `bool` (`PlayerController.IsInputKeyDown` _asplayer_controller (`self.RightKey`)) :`true` 1.0) (select `bool` (`PlayerController.IsInputKeyDown` _asplayer_controller (`self.LeftKey`)) :`true` 1.0)))
      (if (and _returnvalue (not (`self.bFireWasDown`)))
        (`self.FirePressed`))
      (if (and (not _returnvalue) (`self.bFireWasDown`))
        (`self.FireReleased`))
      (set `self.bFireWasDown` _returnvalue))
    (else
      (set `self.MoveX` 0.0)
      (set `self.MoveY` 0.0)
      (set `self.bFireWasDown` false))))

(fn `SetFxPiece`
  (params (Piece :type "StaticMeshComponent Object Reference") (Mesh :type "StaticMesh Object Reference") (Scale :type "Float (double-precision)"))
  ; A shape with the rifle's bright tracer material: no collision, no shadow, placed in the world (not moving with the Hornet), hidden until a shot
  (`StaticMeshComponent.SetStaticMesh` Piece Mesh)
  (`PrimitiveComponent.SetMaterial` Piece 0 "/Game/Shamble/VFX/M_ShotTracer.M_ShotTracer")
  (`PrimitiveComponent.SetCollisionEnabled` Piece "NoCollision")
  (`PrimitiveComponent.SetCastShadow` Piece false)
  (`SceneComponent.SetAbsolute` Piece true true true)
  (`SceneComponent.SetWorldScale3D` Piece (`KismetMathLibrary.MakeVector` Scale Scale Scale))
  (`SceneComponent.SetVisibility` Piece false false))

(fn `SetupHornet`
  ; 1 The soldier's movement component, with the Hornet's step-up. It moves without a controller; UpdateDrive sets the speed every frame
  (set `CharacterMovementComponent.MaxStepHeight` (`self.CharacterMovement`) (`self.StepUpCm`))
  (set `CharacterMovementComponent.bRunPhysicsWithNoController` (`self.CharacterMovement`) true))

(fn `ShowTracer`
  (params (Piece :type "StaticMeshComponent Object Reference") (Start :type "Vector Structure") (End :type "Vector Structure") (ThicknessCm :type "Float (double-precision)"))
  ; The rifle's tracer: a bright 100 cm box put halfway, turned along the shot and stretched from Start to End
  (`SceneComponent.K2_SetWorldLocationAndRotation` Piece (* (+ Start End) 0.5) (`KismetMathLibrary.FindLookAtRotation` Start End) false false)
  (`SceneComponent.SetWorldScale3D` Piece (`KismetMathLibrary.MakeVector` (/ (`KismetMathLibrary.VSize` (- End Start)) 100.0) (/ ThicknessCm 100.0) (/ ThicknessCm 100.0)))
  (`SceneComponent.SetVisibility` Piece true false))

(fn `TryEnter`
  (bind (_asbp_third_person_character _bsuccess) (cast `/Game/Shamble/Core/BP_ThirdPersonCharacter` (`GameplayStatics.GetPlayerCharacter` 0) :!pure true))
  (bind _returnvalue (`self.K2_GetActorLocation` _asbp_third_person_character))
  (bind _returnvalue_2 (`self.K2_GetActorLocation`))
  (bind (_asbpc_vision _bsuccess_2) (cast `/Game/Shamble/Core/Vision/BPC_Vision` (`self.GetComponentByClass` _asbp_third_person_character "/Game/Shamble/Core/Vision/BPC_Vision.BPC_Vision_C") :!pure true))
  ; 1 The player's soldier, on foot, within EnterRangeCm of the Hornet's side, with no wall between his chest and the Hornet's middle
  (if _bsuccess
    (if (`KismetSystemLibrary.IsValid` (`self.GetAttachParentActor` _asbp_third_person_character))
      _
      (elif (> (- (`KismetMathLibrary.Vector_Distance2D` _returnvalue _returnvalue_2) (`CapsuleComponent.GetScaledCapsuleRadius` (`self.CapsuleComponent`))) (`self.EnterRangeCm`))
        _
        (else
          (bind (_outhit _returnvalue_3) (`KismetSystemLibrary.LineTraceSingle` (+ _returnvalue (0.0 0.0 30.0)) (`KismetMathLibrary.MakeVector` (.x _returnvalue_2) (.y _returnvalue_2) (+ (.z _returnvalue) 30.0)) "TraceTypeQuery1" false (`|MakeArray` _asbp_third_person_character self :!type "Actor Object Reference")))
          (if (not _returnvalue_3)
            ; 2 In: he disappears inside and rides along, attached to the Hornet, so the game camera now follows the Hornet. His rifle waits: hidden, and he cannot fire it. The Hornet takes the keys
            (set `self.Rider` _asbp_third_person_character)
            (set `self.RiderWeapon` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _asbp_third_person_character))
            (set `/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _asbp_third_person_character null)
            (if (`KismetSystemLibrary.IsValid` (`self.RiderWeapon`))
              (`self.SetActorHiddenInGame` (`self.RiderWeapon`) true))
            (`self.SetActorHiddenInGame` _asbp_third_person_character true)
            (`self.SetActorEnableCollision` _asbp_third_person_character false)
            (`CharacterMovementComponent.DisableMovement` (`Character.CharacterMovement` _asbp_third_person_character))
            (`self.K2_AttachToComponent` _asbp_third_person_character (`self.CapsuleComponent`) "None" "SnapToTarget" "SnapToTarget" "KeepWorld" false)
            (`self.K2_SetActorRelativeLocation` _asbp_third_person_character (`KismetMathLibrary.MakeVector` 0.0 0.0 (- (`self.RiderHeightCm`) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`)))) false false)
            (set `self.bDriven` true)
            (set `self.bCharging` false)
            ; 3 His vision while he drives: from the gun, pointing where the gun points (VisionEye), and his sight passes through his own Hornet
            (if _bsuccess_2
              (set `/Game/Shamble/Core/Vision/BPC_Vision.EyeSource` _asbpc_vision (`self.VisionEye`))
              (`/Game/Shamble/Core/Vision/BPC_Vision.RefreshLists` _asbpc_vision))))))))

(fn `TryExit`
  ; Out onto the first free spot ExitDistanceCm from the Hornet's middle: right, left, behind, in front. Free = room for him, floor under him, no wall between. None free: he stays in
  (if (`KismetSystemLibrary.IsValid` (`self.Rider`))
    (for _array_element (`|MakeArray` (`self.GetActorRightVector`) (* (`self.GetActorRightVector`) -1.0) (* (`self.GetActorForwardVector`) -1.0) (`self.GetActorForwardVector`))
      (bind (_feet _free) (`self.ExitSpot` (+ (`self.K2_GetActorLocation`) (* _array_element (`self.ExitDistanceCm`)))))
      (if _free
        (`self.PlaceRiderOut` _feet)))))

(fn `UpdateAim`
  (bind _returnvalue (`SceneComponent.GetSocketLocation` (`self.Mesh`) "head_nod"))
  (bind _returnvalue_2 (`KismetMathLibrary.FindLookAtRotation` _returnvalue (`self.Target`)))
  (bind _rayfrom (`/Game/Shamble/Core/BP_ThirdPersonCharacter.RayFrom` (`self.Rider`)))
  (bind _raydir (`/Game/Shamble/Core/BP_ThirdPersonCharacter.RayDir` (`self.Rider`)))
  ; 1 Nobody in: the gun rests straight ahead
  (if (and (`self.bDriven`) (`KismetSystemLibrary.IsValid` (`self.Rider`)))
    ; 2 The rifle's aim point: the soldier's cursor ray, traced again past the Hornet itself. On a floor (or the open ground) it is lifted AimLiftCm
    (bind (_outhit _returnvalue_3) (`KismetSystemLibrary.LineTraceSingle` _rayfrom (+ _rayfrom (* _raydir (`/Game/Shamble/Core/BP_ThirdPersonCharacter.AimTraceCm` (`self.Rider`)))) "TraceTypeQuery1" false (`|MakeArray` (`self.Rider`) self :!type "Actor Object Reference")))
    (set `self.Target` (+ (select `bool` _returnvalue_3 :`false` (+ _rayfrom (* _raydir (/ (- (- (.z (`self.K2_GetActorLocation`)) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`))) (.z _rayfrom)) (`KismetMathLibrary.FMin` (.z _raydir) -0.01)))) :`true` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _outhit))) (`KismetMathLibrary.MakeVector` 0.0 0.0 (select `bool` (or (not _returnvalue_3) (> (.z (`.ImpactNormal` (`GameplayStatics.BreakHitResult` _outhit))) 0.7)) :`true` (`self.AimLiftCm`)))))
    ; 2b Tests now, an AI driver later: aim at AimOverride instead of the cursor
    (if (`self.bAimOverride`)
      (set `self.Target` (`self.AimOverride`)))
    ; 3 Gun turn within GunYawLimitDeg of the heading; gun pitch within GunUpLimitDeg up and GunDownLimitDeg down. The shots go from the muzzle to the target within those limits (ShotYawDeg, ShotPitchDeg), whatever the lean; the gun is turned from its pivot
    (set `self.GunYawDeg` (`KismetMathLibrary.FClamp` (`KismetMathLibrary.NormalizeAxis` (- (.yaw _returnvalue_2) (.yaw (`self.K2_GetActorRotation`)))) (- (`self.GunYawLimitDeg`)) (`self.GunYawLimitDeg`)))
    (set `self.ShotYawDeg` (+ (.yaw (`self.K2_GetActorRotation`)) (`KismetMathLibrary.FClamp` (`KismetMathLibrary.NormalizeAxis` (- (.yaw (`KismetMathLibrary.FindLookAtRotation` (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle") (`self.Target`))) (.yaw (`self.K2_GetActorRotation`)))) (- (`self.GunYawLimitDeg`)) (`self.GunYawLimitDeg`))))
    (set `self.ShotPitchDeg` (`KismetMathLibrary.FClamp` (.pitch (`KismetMathLibrary.FindLookAtRotation` (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle") (`self.Target`))) (- (`self.GunDownLimitDeg`)) (`self.GunUpLimitDeg`)))
    ; 4 The lean is for the picture only: the barrel counters it to hold the aim, within its limits
    (set `self.GunNodDeg` (`KismetMathLibrary.FClamp` (- (.pitch _returnvalue_2) (* (`self.LeanDeg`) (`KismetMathLibrary.DegCos` (`self.GunYawDeg`)))) (- (`self.GunDownLimitDeg`)) (`self.GunUpLimitDeg`)))
    ; 5 The driver's vision starts at the gun and points where it points
    (`SceneComponent.K2_SetWorldLocationAndRotation` (`self.VisionEye`) _returnvalue (`KismetMathLibrary.MakeRotator` 0.0 0.0 (`self.ShotYawDeg`)) false false)
    (else
      (set `self.GunYawDeg` 0.0)
      (set `self.ShotPitchDeg` 0.0)
      (set `self.GunNodDeg` 0.0))))

(fn `UpdateDrive`
  (params (DeltaSeconds :type "Float (double-precision)"))
  (locals (PrevSpeed :type "Float (double-precision)"))
  (bind _returnvalue (`self.GetActorForwardVector`))
  (bind _returnvalue_2 (`KismetMathLibrary.Dot_VectorVector` (`self.GetVelocity`) _returnvalue))
  (bind _returnvalue_3 (select `bool` (`self.bDriven`) :`true` (`self.MoveY`)))
  ; 1 Blocked? If it really moved slower than its speed (a wall, a step too high), the speed drops to what it really did
  (if (> (`KismetMathLibrary.Abs` (`self.Speed`)) (+ (`KismetMathLibrary.Abs` _returnvalue_2) 50.0))
    (set `self.Speed` _returnvalue_2))
  (set `local.PrevSpeed` (`self.Speed`))
  ; 2 Turning, tank style: A and D turn it on the spot or on the move at TurnRateDegS; WeakTurnFactor of that in the weak moment after a slug
  (if (`self.bDriven`)
    (`self.K2_AddActorWorldRotation` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (* (* (`self.MoveX`) (`self.TurnRateDegS`)) (* DeltaSeconds (select `bool` (< (`GameplayStatics.GetTimeSeconds`) (`self.WeakUntilS`)) :`false` 1.0 :`true` (`self.WeakTurnFactor`)))))))
  ; 3 Speed: W speeds up to TopSpeedCmS at AccelCmS2. S brakes at BrakeCmS2, then backs up to ReverseSpeedCmS. No key, or nobody in: it coasts down at CoastCmS2
  (if (> _returnvalue_3 0.1)
    (if (< (`self.Speed`) 0.0)
      (set `self.Speed` (`KismetMathLibrary.FMin` (+ (`self.Speed`) (* (`self.BrakeCmS2`) DeltaSeconds))))
      (else
        (set `self.Speed` (`KismetMathLibrary.FMin` (+ (`self.Speed`) (* (`self.AccelCmS2`) DeltaSeconds)) (`self.TopSpeedCmS`)))))
    (elif (< _returnvalue_3 -0.1)
      (if (> (`self.Speed`) 0.0)
        (set `self.Speed` (`KismetMathLibrary.FMax` (- (`self.Speed`) (* (`self.BrakeCmS2`) DeltaSeconds))))
        (else
          (set `self.Speed` (`KismetMathLibrary.FMax` (- (`self.Speed`) (* (`self.AccelCmS2`) DeltaSeconds)) (- (`self.ReverseSpeedCmS`))))))
      (elif (> (`self.Speed`) 0.0)
        (set `self.Speed` (`KismetMathLibrary.FMax` (- (`self.Speed`) (* (`self.CoastCmS2`) DeltaSeconds))))
        (else
          (set `self.Speed` (`KismetMathLibrary.FMin` (+ (`self.Speed`) (* (`self.CoastCmS2`) DeltaSeconds))))))))
  (set `self.AccelNow` (/ (- (`self.Speed`) (`local.PrevSpeed`)) (`KismetMathLibrary.FMax` DeltaSeconds 0.0001)))
  ; 4b A ledge taller than StepUpCm right ahead (or behind, when backing up) is a wall: the Hornet stops instead of riding up it
  (if (> (`KismetMathLibrary.Abs` (`self.Speed`)) 0.5)
    (bind _blocked (`self.LedgeAhead` (* (`self.GetActorForwardVector`) (`KismetMathLibrary.SignOfFloat` (`self.Speed`)))))
    (if _blocked
      (set `self.Speed` 0.0)))
  ; 4 Move: the movement component carries it at exactly this speed along its heading, with collision, floors and the step-up
  (set `CharacterMovementComponent.MaxWalkSpeed` (`self.CharacterMovement`) (`KismetMathLibrary.Abs` (`self.Speed`)))
  (if (> (`KismetMathLibrary.Abs` (`self.Speed`)) 0.5)
    (`self.AddMovementInput` self (* _returnvalue (`KismetMathLibrary.SignOfFloat` (`self.Speed`))) 1.0 false))
  ; 5 The wheel turns with the distance driven: one radian per WheelRadiusCm
  (set `self.WheelRollDeg` (mod (+ (`self.WheelRollDeg`) (/ (* (* (`self.Speed`) DeltaSeconds) 57.29578) (`KismetMathLibrary.FMax` (`self.WheelRadiusCm`) 1.0))) 360.0)))

(fn `UpdateLean`
  (params (DeltaSeconds :type "Float (double-precision)"))
  (bind _accelnow (`self.AccelNow`))
  (bind _leanrecovery (`self.LeanRecovery`))
  ; LeanRecovery is the spring's speed per second, LeanSettle its damping (below 1: it swings past and settles). Kept within the rig's limits
  (set `self.LeanVelDegS` (+ (`self.LeanVelDegS`) (* (- (* (* _leanrecovery _leanrecovery) (- (select `bool` (> _accelnow 1.0) :`false` (select `bool` (< _accelnow -1.0) :`true` (* (`self.LeanBackMaxDeg`) (`KismetMathLibrary.FClamp` (/ (- _accelnow) (select `bool` (> (`self.Speed`) 0.0) :`false` (`self.AccelCmS2`) :`true` (`self.BrakeCmS2`)))))) :`true` (* (- (`self.LeanForwardMaxDeg`)) (`KismetMathLibrary.FClamp` (/ _accelnow (select `bool` (>= (`self.Speed`) 0.0) :`false` (`self.BrakeCmS2`) :`true` (`self.AccelCmS2`)))))) (`self.LeanDeg`))) (* (* 2.0 (* (`self.LeanSettle`) _leanrecovery)) (`self.LeanVelDegS`))) DeltaSeconds)))
  (set `self.LeanDeg` (`KismetMathLibrary.FClamp` (+ (`self.LeanDeg`) (* (`self.LeanVelDegS`) DeltaSeconds)) (- (`self.RigForwardLimitDeg`)) (`self.RigBackLimitDeg`))))

(fn `UserConstructionScript`)
