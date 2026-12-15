(event `self.ReceiveBeginPlay`
  ; Start: the driving numbers onto the movement component, then the shot pieces
  (`self.SetupHornet`)
  (`self.MakeFx`))

(event `MakeFx`
  ; The shot pieces, made once: PelletCount tracers and hit marks, and the beam. The rifle's tracer and mark: a bright 100 cm box stretched along the shot, and a 12 cm ball
  (`KismetArrayLibrary.Array_Clear` (`self.Tracers`))
  (`KismetArrayLibrary.Array_Clear` (`self.Marks`))
  (for _i (range (`self.PelletCount`))
    (bind _t (`|AddComponentByClass` :`Class` "/Script/Engine.StaticMeshComponent"))
    (`self.SetFxPiece` _t "/Engine/BasicShapes/Cube.Cube" 1.0)
    (`KismetArrayLibrary.Array_Add` (`self.Tracers`) _t)
    (bind _m (`|AddComponentByClass` :`Class` "/Script/Engine.StaticMeshComponent"))
    (`self.SetFxPiece` _m "/Engine/BasicShapes/Sphere.Sphere" 0.12)
    (`KismetArrayLibrary.Array_Add` (`self.Marks`) _m))
  (bind _b (`|AddComponentByClass` :`Class` "/Script/Engine.StaticMeshComponent"))
  (`self.SetFxPiece` _b "/Engine/BasicShapes/Cube.Cube" 1.0)
  (set `self.Beam` _b)
  (bind _mid (`PrimitiveComponent.CreateDynamicMaterialInstance` _b 0 null "None"))
  (`MaterialInstanceDynamic.SetVectorParameterValue` _mid "Colour" (`self.BeamColour`)))

(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame: E to get in or out, then drive, lean and aim
  (`self.CheckEnterKey`)
  (`self.UpdateDrive` DeltaSeconds)
  (`self.UpdateLean` DeltaSeconds)
  (`self.UpdateAim`))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Move`
  (params (ActionValue :type "Vector2D Structure") (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_Move.IA_Move"))
  (:`Triggered`
    ; The Hornet hears the keys only while driven. X: A and D turn. Y: W drives, S brakes and backs up
    (bind (_mx _my) (`KismetMathLibrary.BreakVector2D` ActionValue))
    (set `self.MoveX` _mx)
    (set `self.MoveY` _my))
  (:`Completed`
    (set `self.MoveX` 0.0)
    (set `self.MoveY` 0.0)))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Fire`
  (params (ActionValue :type Boolean) (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_Fire.IA_Fire"))
  (:`Started`
    ; Press: start charging, when the gun is ready (ShotIntervalS after a shot, WeakTimeS after a slug)
    (if (and (`self.bDriven`) (>= (`GameplayStatics.GetTimeSeconds`) (`self.ReadyAtS`)))
      (set `self.bCharging` true)
      (set `self.ChargeStartS` (`GameplayStatics.GetTimeSeconds`))))
  (:`Completed`
    ; Let go: before full charge, the pellets with the fan narrowed by the charge. At full charge, one slug
    (if (`self.bCharging`)
      (set `self.bCharging` false)
      (bind _charge (`KismetMathLibrary.FClamp` (/ (- (`GameplayStatics.GetTimeSeconds`) (`self.ChargeStartS`)) (`KismetMathLibrary.FMax` (`self.ChargeTimeS`) 0.01)) 0.0 1.0))
      (if (>= _charge 1.0)
        (`self.FireSlug`)
        (else
          (`self.FirePellets` (* (`self.PelletSpreadDeg`) (- 1.0 _charge))))))))

(event `HideTracers`
  ; TracerTimeS is over: hide the pellet tracers
  (for _t (`self.Tracers`)
    (`SceneComponent.SetVisibility` _t false false)))

(event `HideMarks`
  ; HitMarkTimeS is over: hide the hit marks
  (for _m (`self.Marks`)
    (`SceneComponent.SetVisibility` _m false false)))

(event `HideBeam`
  ; BeamTimeS is over: hide the beam
  (`SceneComponent.SetVisibility` (`self.Beam`) false false))

(fn `SetupHornet`
  ; 1 The soldier's movement component, with the Hornet's step-up. It moves without a controller; UpdateDrive sets the speed every frame
  (set `CharacterMovementComponent.MaxStepHeight` (`self.CharacterMovement`) (`self.StepUpCm`))
  (set `CharacterMovementComponent.bRunPhysicsWithNoController` (`self.CharacterMovement`) true))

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

(fn `CheckEnterKey`
  ; A press of EnterKey (E): parked, try to let the player's soldier in; driven, try to let him out
  (bind (_pc _ispc) (cast `PlayerController` (`GameplayStatics.GetPlayerController` 0) :!pure true))
  (if _ispc
    (bind _down (`PlayerController.IsInputKeyDown` _pc (`self.EnterKey`)))
    (if (and _down (not (`self.bEnterKeyWasDown`)))
      (if (`self.bDriven`)
        (`self.TryExit`)
        (else
          (`self.TryEnter`))))
    (set `self.bEnterKeyWasDown` _down)))

(fn `TryEnter`
  ; 1 The player's soldier, on foot, within EnterRangeCm of the Hornet's side, with no wall between his chest and the Hornet's middle
  (bind (_s _iss) (cast `/Game/Shamble/Core/BP_ThirdPersonCharacter` (`GameplayStatics.GetPlayerCharacter` 0) :!pure true))
  (if (not _iss)
    (return))
  (if (`KismetSystemLibrary.IsValid` (`Actor.GetAttachParentActor` _s))
    (return))
  (bind _sl (`Actor.K2_GetActorLocation` _s))
  (bind _hl (`self.K2_GetActorLocation`))
  (if (> (- (`KismetMathLibrary.Vector_Distance2D` _sl _hl) (`CapsuleComponent.GetScaledCapsuleRadius` (`self.CapsuleComponent`))) (`self.EnterRangeCm`))
    (return))
  (bind (_hit _blocked) (`KismetSystemLibrary.LineTraceSingle` (+ _sl (0.0 0.0 30.0)) (`KismetMathLibrary.MakeVector` (.x _hl) (.y _hl) (+ (.z _sl) 30.0)) "TraceTypeQuery1" false (`|MakeArray` _s self :!type "Actor Object Reference")))
  (if _blocked
    (return))
  ; 2 In: he disappears inside and rides along, attached to the Hornet, so the game camera now follows the Hornet. His rifle waits: hidden, and he cannot fire it. The Hornet takes the keys
  (set `self.Rider` _s)
  (set `self.RiderWeapon` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _s))
  (set `/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _s null)
  (if (`KismetSystemLibrary.IsValid` (`self.RiderWeapon`))
    (`Actor.SetActorHiddenInGame` (`self.RiderWeapon`) true))
  (`Actor.SetActorHiddenInGame` _s true)
  (`Actor.SetActorEnableCollision` _s false)
  (`CharacterMovementComponent.DisableMovement` (`Character.CharacterMovement` _s))
  (`Actor.K2_AttachToComponent` _s (`self.CapsuleComponent`) "None" "SnapToTarget" "SnapToTarget" "KeepWorld" false)
  (`Actor.K2_SetActorRelativeLocation` _s (`KismetMathLibrary.MakeVector` 0.0 0.0 (- (`self.RiderHeightCm`) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`)))) false false)
  (set `self.bDriven` true)
  (set `self.bCharging` false)
  (`Actor.EnableInput` self (`GameplayStatics.GetPlayerController` 0))
  ; 3 His vision while he drives: from the gun, pointing where the gun points (VisionEye), and his sight passes through his own Hornet
  (bind (_vc _isv) (cast `/Game/Shamble/Core/Vision/BPC_Vision` (`Actor.GetComponentByClass` _s "/Game/Shamble/Core/Vision/BPC_Vision.BPC_Vision_C") :!pure true))
  (if _isv
    (set `/Game/Shamble/Core/Vision/BPC_Vision.EyeSource` _vc (`self.VisionEye`))
    (`/Game/Shamble/Core/Vision/BPC_Vision.RefreshLists` _vc)))

(fn `TryExit`
  ; Out onto the first free spot ExitDistanceCm from the Hornet's middle: right, left, behind, in front. Free = room for him, floor under him, no wall between. None free: he stays in
  (if (not (`KismetSystemLibrary.IsValid` (`self.Rider`)))
    (return))
  (for _dir (`|MakeArray` (`self.GetActorRightVector`) (* (`self.GetActorRightVector`) -1.0) (* (`self.GetActorForwardVector`) -1.0) (`self.GetActorForwardVector`) :!type "Vector Structure")
    (bind (_feet _free) (`self.ExitSpot` (+ (`self.K2_GetActorLocation`) (* _dir (`self.ExitDistanceCm`)))))
    (if _free
      (`self.PlaceRiderOut` _feet)
      (return))))

(fn `ExitSpot`
  (params (Spot :type "Vector Structure"))
  (returns (Feet :type "Vector Structure") (Free :type Boolean))
  ; 1 A floor under the spot, at most 50 cm above or 300 cm below the Hornet's own ground
  (bind _ground (- (.z (`self.K2_GetActorLocation`)) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`))))
  (bind (_fh _hasfloor) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x Spot) (.y Spot) (+ _ground 50.0)) (`KismetMathLibrary.MakeVector` (.x Spot) (.y Spot) (- _ground 300.0)) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
  (if (not _hasfloor)
    (return (0.0 0.0 0.0) false))
  (bind _floor (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _fh)))
  ; 2 Room for him: a soldier-sized capsule standing there touches nothing
  (bind (_ch _crowded) (`KismetSystemLibrary.CapsuleTraceSingle` (+ _floor (0.0 0.0 95.0)) (+ _floor (0.0 0.0 96.0)) 35.0 88.0 "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
  ; 3 No wall between the Hornet's middle and the spot
  (bind (_wh _wall) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x (`self.K2_GetActorLocation`)) (.y (`self.K2_GetActorLocation`)) (+ _ground 100.0)) (+ _floor (0.0 0.0 100.0)) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
  (return _floor (and (not _crowded) (not _wall))))

(fn `PlaceRiderOut`
  (params (Feet :type "Vector Structure"))
  ; He reappears outside, his rifle with him again, walking. The Hornet lets go of the keys and his vision is his own again
  (bind _s (`self.Rider`))
  (`Actor.K2_DetachFromActor` _s "KeepWorld" "KeepWorld" "KeepWorld")
  (`Actor.K2_SetActorLocationAndRotation` _s (+ Feet (`KismetMathLibrary.MakeVector` 0.0 0.0 (`self.RiderHeightCm`))) (`self.K2_GetActorRotation`) false true)
  (`Actor.SetActorEnableCollision` _s true)
  (`Actor.SetActorHiddenInGame` _s false)
  (`CharacterMovementComponent.SetMovementMode` (`Character.CharacterMovement` _s) "MOVE_Walking" 0)
  (set `/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _s (cast `/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9` (`self.RiderWeapon`) :!pure true))
  (if (`KismetSystemLibrary.IsValid` (`self.RiderWeapon`))
    (`Actor.SetActorHiddenInGame` (`self.RiderWeapon`) false))
  (bind (_vc _isv) (cast `/Game/Shamble/Core/Vision/BPC_Vision` (`Actor.GetComponentByClass` _s "/Game/Shamble/Core/Vision/BPC_Vision.BPC_Vision_C") :!pure true))
  (if _isv
    (set `/Game/Shamble/Core/Vision/BPC_Vision.EyeSource` _vc null)
    (`/Game/Shamble/Core/Vision/BPC_Vision.RefreshLists` _vc))
  (`Actor.DisableInput` self (`GameplayStatics.GetPlayerController` 0))
  (set `self.bDriven` false)
  (set `self.bCharging` false)
  (set `self.MoveX` 0.0)
  (set `self.MoveY` 0.0)
  (set `self.Rider` null)
  (set `self.RiderWeapon` null))

(fn `UpdateDrive`
  (params (DeltaSeconds :type "Float (double-precision)"))
  ; 1 Blocked? If it really moved slower than its speed (a wall, a step too high), the speed drops to what it really did
  (bind _fwd (`self.GetActorForwardVector`))
  (bind _real (`KismetMathLibrary.Dot_VectorVector` (`self.GetVelocity`) _fwd))
  (if (> (`KismetMathLibrary.Abs` (`self.Speed`)) (+ (`KismetMathLibrary.Abs` _real) 50.0))
    (set `self.Speed` _real))
  (bind _prev (`self.Speed`))
  ; 2 Turning, tank style: A and D turn it on the spot or on the move at TurnRateDegS; WeakTurnFactor of that in the weak moment after a slug
  (if (`self.bDriven`)
    (`self.K2_AddActorWorldRotation` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (* (* (`self.MoveX`) (`self.TurnRateDegS`)) (* DeltaSeconds (select `bool` (< (`GameplayStatics.GetTimeSeconds`) (`self.WeakUntilS`)) :`true` (`self.WeakTurnFactor`) :`false` 1.0)))) false false))
  ; 3 Speed: W speeds up to TopSpeedCmS at AccelCmS2. S brakes at BrakeCmS2, then backs up to ReverseSpeedCmS. No key, or nobody in: it coasts down at CoastCmS2
  (bind _y (select `bool` (`self.bDriven`) :`true` (`self.MoveY`) :`false` 0.0))
  (if (> _y 0.1)
    (if (< (`self.Speed`) 0.0)
      (set `self.Speed` (`KismetMathLibrary.FMin` (+ (`self.Speed`) (* (`self.BrakeCmS2`) DeltaSeconds)) 0.0))
      (else
        (set `self.Speed` (`KismetMathLibrary.FMin` (+ (`self.Speed`) (* (`self.AccelCmS2`) DeltaSeconds)) (`self.TopSpeedCmS`)))))
    (elif (< _y -0.1)
      (if (> (`self.Speed`) 0.0)
        (set `self.Speed` (`KismetMathLibrary.FMax` (- (`self.Speed`) (* (`self.BrakeCmS2`) DeltaSeconds)) 0.0))
        (else
          (set `self.Speed` (`KismetMathLibrary.FMax` (- (`self.Speed`) (* (`self.AccelCmS2`) DeltaSeconds)) (- 0.0 (`self.ReverseSpeedCmS`))))))
      (else
        (if (> (`self.Speed`) 0.0)
          (set `self.Speed` (`KismetMathLibrary.FMax` (- (`self.Speed`) (* (`self.CoastCmS2`) DeltaSeconds)) 0.0))
          (else
            (set `self.Speed` (`KismetMathLibrary.FMin` (+ (`self.Speed`) (* (`self.CoastCmS2`) DeltaSeconds)) 0.0)))))))
  (set `self.AccelNow` (/ (- (`self.Speed`) _prev) (`KismetMathLibrary.FMax` DeltaSeconds 0.0001)))
  ; 4 Move: the movement component carries it at exactly this speed along its heading, with collision, floors and the step-up
  (set `CharacterMovementComponent.MaxWalkSpeed` (`self.CharacterMovement`) (`KismetMathLibrary.Abs` (`self.Speed`)))
  (if (> (`KismetMathLibrary.Abs` (`self.Speed`)) 0.5)
    (`Pawn.AddMovementInput` self (* _fwd (`KismetMathLibrary.SignOfFloat` (`self.Speed`))) 1.0 false))
  ; 5 The wheel turns with the distance driven: one radian per WheelRadiusCm
  (set `self.WheelRollDeg` (mod (+ (`self.WheelRollDeg`) (/ (* (* (`self.Speed`) DeltaSeconds) 57.29578) (`KismetMathLibrary.FMax` (`self.WheelRadiusCm`) 1.0))) 360.0)))

(fn `UpdateLean`
  (params (DeltaSeconds :type "Float (double-precision)"))
  ; The chassis leans as a spring, for the picture only. Target: forward up to LeanForwardMaxDeg while speeding up, back up to LeanBackMaxDeg while braking or reversing, scaled by how hard. LeanDeg positive = back
  (bind _a (`self.AccelNow`))
  (bind _target (select `bool` (> _a 1.0)
    :`true` (* (- 0.0 (`self.LeanForwardMaxDeg`)) (`KismetMathLibrary.FClamp` (/ _a (select `bool` (>= (`self.Speed`) 0.0) :`true` (`self.AccelCmS2`) :`false` (`self.BrakeCmS2`))) 0.0 1.0))
    :`false` (select `bool` (< _a -1.0)
      :`true` (* (`self.LeanBackMaxDeg`) (`KismetMathLibrary.FClamp` (/ (- 0.0 _a) (select `bool` (> (`self.Speed`) 0.0) :`true` (`self.BrakeCmS2`) :`false` (`self.AccelCmS2`))) 0.0 1.0))
      :`false` 0.0)))
  ; LeanRecovery is the spring's speed per second, LeanSettle its damping (below 1: it swings past and settles). Kept within the rig's limits
  (bind _w (`self.LeanRecovery`))
  (set `self.LeanVelDegS` (+ (`self.LeanVelDegS`) (* (- (* (* _w _w) (- _target (`self.LeanDeg`))) (* (* 2.0 (* (`self.LeanSettle`) _w)) (`self.LeanVelDegS`))) DeltaSeconds)))
  (set `self.LeanDeg` (`KismetMathLibrary.FClamp` (+ (`self.LeanDeg`) (* (`self.LeanVelDegS`) DeltaSeconds)) (- 0.0 (`self.RigForwardLimitDeg`)) (`self.RigBackLimitDeg`))))

(fn `UpdateAim`
  ; 1 Nobody in: the gun rests straight ahead
  (if (not (and (`self.bDriven`) (`KismetSystemLibrary.IsValid` (`self.Rider`))))
    (set `self.GunYawDeg` 0.0)
    (set `self.ShotPitchDeg` 0.0)
    (set `self.GunNodDeg` 0.0)
    (return))
  ; 2 The rifle's aim point: the soldier's cursor ray, traced again past the Hornet itself. On a floor (or the open ground) it is lifted AimLiftCm
  (bind _from (`/Game/Shamble/Core/BP_ThirdPersonCharacter.RayFrom` (`self.Rider`)))
  (bind _dir (`/Game/Shamble/Core/BP_ThirdPersonCharacter.RayDir` (`self.Rider`)))
  (bind (_hit _ok) (`KismetSystemLibrary.LineTraceSingle` _from (+ _from (* _dir (`/Game/Shamble/Core/BP_ThirdPersonCharacter.AimTraceCm` (`self.Rider`)))) "TraceTypeQuery1" false (`|MakeArray` (`self.Rider`) self :!type "Actor Object Reference")))
  (bind _ground (- (.z (`self.K2_GetActorLocation`)) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`))))
  (bind _p (select `bool` _ok :`true` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _hit)) :`false` (+ _from (* _dir (/ (- _ground (.z _from)) (`KismetMathLibrary.FMin` (.z _dir) -0.01))))))
  (bind _floor (or (not _ok) (> (.z (`.ImpactNormal` (`GameplayStatics.BreakHitResult` _hit))) 0.7)))
  (set `self.Target` (+ _p (`KismetMathLibrary.MakeVector` 0.0 0.0 (select `bool` _floor :`true` (`self.AimLiftCm`) :`false` 0.0))))
  ; 3 Gun turn within GunYawLimitDeg of the heading; gun pitch within GunUpLimitDeg up and GunDownLimitDeg down. The shots go exactly this way (ShotYawDeg, ShotPitchDeg), whatever the lean
  (bind _piv (`SceneComponent.GetSocketLocation` (`self.Mesh`) "head_nod"))
  (bind _rot (`KismetMathLibrary.FindLookAtRotation` _piv (`self.Target`)))
  (set `self.GunYawDeg` (`KismetMathLibrary.FClamp` (`KismetMathLibrary.NormalizeAxis` (- (.yaw _rot) (.yaw (`self.K2_GetActorRotation`)))) (- 0.0 (`self.GunYawLimitDeg`)) (`self.GunYawLimitDeg`)))
  (set `self.ShotYawDeg` (+ (.yaw (`self.K2_GetActorRotation`)) (`self.GunYawDeg`)))
  (set `self.ShotPitchDeg` (`KismetMathLibrary.FClamp` (.pitch _rot) (- 0.0 (`self.GunDownLimitDeg`)) (`self.GunUpLimitDeg`)))
  ; 4 The lean is for the picture only: the barrel counters it to hold the aim, within its limits
  (set `self.GunNodDeg` (`KismetMathLibrary.FClamp` (- (`self.ShotPitchDeg`) (* (`self.LeanDeg`) (`KismetMathLibrary.DegCos` (`self.GunYawDeg`)))) (- 0.0 (`self.GunDownLimitDeg`)) (`self.GunUpLimitDeg`)))
  ; 5 The driver's vision starts at the gun and points where it points
  (`SceneComponent.K2_SetWorldLocationAndRotation` (`self.VisionEye`) _piv (`KismetMathLibrary.MakeRotator` 0.0 0.0 (`self.ShotYawDeg`)) false false))

(fn `FirePellets`
  (params (SpreadDeg :type "Float (double-precision)"))
  ; PelletCount pellets from the muzzle bone in a vertical fan of SpreadDeg each way, PelletRangeCm long, PelletDamage each, through the rifle's damage path, with its tracers and hit marks
  (set `self.ReadyAtS` (+ (`GameplayStatics.GetTimeSeconds`) (`self.ShotIntervalS`)))
  (set `self.ShotsFired` (+ (`self.ShotsFired`) 1))
  (bind _start (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle"))
  (for (_tr _i) (`self.Tracers`)
    (bind _off (select `bool` (> (`self.PelletCount`) 1) :`true` (+ (- 0.0 SpreadDeg) (* (* 2.0 SpreadDeg) (/ (`KismetMathLibrary.Conv_IntToDouble` _i) (`KismetMathLibrary.Conv_IntToDouble` (- (`self.PelletCount`) 1))))) :`false` 0.0))
    (bind _dir (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 (+ (`self.ShotPitchDeg`) _off) (`self.ShotYawDeg`))))
    (bind _end (+ _start (* _dir (`self.PelletRangeCm`))))
    (bind (_hit _ok) (`KismetSystemLibrary.LineTraceSingle` _start _end "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    (bind _stop (select `bool` _ok :`true` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _hit)) :`false` _end))
    (if _ok
      (`GameplayStatics.ApplyPointDamage` (`.HitActor` (`GameplayStatics.BreakHitResult` _hit)) (`self.PelletDamage`) _dir _hit (`Pawn.GetController` (`self.Rider`)) self "/Script/Engine.DamageType")
      (bind _mk (`KismetArrayLibrary.Array_Get` (`self.Marks`) _i))
      (`SceneComponent.K2_SetWorldLocation` _mk _stop false false)
      (`SceneComponent.SetVisibility` _mk true false))
    (`self.ShowTracer` _tr _start _stop (`self.TracerThicknessCm`)))
  (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `HideTracers`) (`self.TracerTimeS`))
  (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `HideMarks`) (`self.HitMarkTimeS`)))

(fn `FireSlug`
  ; One slug at full charge: no spread, SlugRangeCm, SlugDamage, a short purple beam
  (bind _now (`GameplayStatics.GetTimeSeconds`))
  (set `self.ReadyAtS` (+ _now (`KismetMathLibrary.FMax` (`self.ShotIntervalS`) (`self.WeakTimeS`))))
  (set `self.WeakUntilS` (+ _now (`self.WeakTimeS`)))
  (set `self.ShotsFired` (+ (`self.ShotsFired`) 1))
  (bind _start (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle"))
  (bind _dir (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 (`self.ShotPitchDeg`) (`self.ShotYawDeg`))))
  (bind _end (+ _start (* _dir (`self.SlugRangeCm`))))
  (bind (_hit _ok) (`KismetSystemLibrary.LineTraceSingle` _start _end "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
  (bind _stop (select `bool` _ok :`true` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _hit)) :`false` _end))
  (if _ok
    (`GameplayStatics.ApplyPointDamage` (`.HitActor` (`GameplayStatics.BreakHitResult` _hit)) (`self.SlugDamage`) _dir _hit (`Pawn.GetController` (`self.Rider`)) self "/Script/Engine.DamageType")
    (bind _mk (`KismetArrayLibrary.Array_Get` (`self.Marks`) 0))
    (`SceneComponent.K2_SetWorldLocation` _mk _stop false false)
    (`SceneComponent.SetVisibility` _mk true false)
    (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `HideMarks`) (`self.HitMarkTimeS`)))
  (`self.ShowTracer` (`self.Beam`) _start _stop (`self.BeamThicknessCm`))
  (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `HideBeam`) (`self.BeamTimeS`))
  ; The kick: the body tips away from the shot (KickLeanDeg back when aimed ahead, forward when aimed behind), it slides KickSlideCm away and loses KickSpeedLossCmS. Then WeakTimeS: no firing, slow turning
  (set `self.LeanDeg` (`KismetMathLibrary.FClamp` (* (`self.KickLeanDeg`) (`KismetMathLibrary.DegCos` (`self.GunYawDeg`))) (- 0.0 (`self.RigForwardLimitDeg`)) (`self.RigBackLimitDeg`)))
  (set `self.LeanVelDegS` 0.0)
  (`self.K2_AddActorWorldOffset` (* (`KismetMathLibrary.Normal` (`KismetMathLibrary.MakeVector` (.x _dir) (.y _dir) 0.0)) (- 0.0 (`self.KickSlideCm`))) true false)
  (set `self.Speed` (* (`KismetMathLibrary.SignOfFloat` (`self.Speed`)) (`KismetMathLibrary.FMax` (- (`KismetMathLibrary.Abs` (`self.Speed`)) (`self.KickSpeedLossCmS`)) 0.0))))

(fn `ShowTracer`
  (params (Piece :type "StaticMeshComponent Object Reference") (Start :type "Vector Structure") (End :type "Vector Structure") (ThicknessCm :type "Float (double-precision)"))
  ; The rifle's tracer: a bright 100 cm box put halfway, turned along the shot and stretched from Start to End
  (`SceneComponent.K2_SetWorldLocationAndRotation` Piece (* (+ Start End) 0.5) (`KismetMathLibrary.FindLookAtRotation` Start End) false false)
  (`SceneComponent.SetWorldScale3D` Piece (`KismetMathLibrary.MakeVector` (/ (`KismetMathLibrary.VSize` (- End Start)) 100.0) (/ ThicknessCm 100.0) (/ ThicknessCm 100.0)))
  (`SceneComponent.SetVisibility` Piece true false))
