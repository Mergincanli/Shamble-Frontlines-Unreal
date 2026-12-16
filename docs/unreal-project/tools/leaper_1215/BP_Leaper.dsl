(event `self.ReceiveBeginPlay`
  ; Once, when play starts: the hull box onto the body bone, the shot capsules onto the legs, the feet onto the ground
  (`self.SetupLeaper`)
  (`self.MakeLegCapsules`))

(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame: the test measure (when on), E to get in or out and L for the debug view, the driver's keys, then the walk, the hull and the feet ABP_Leaper reads
  (if (`self.bMeasureSlide`)
    (`self.MeasureSlide`))
  (`self.CheckEnterKey`)
  (`self.ReadKeys`)
  (if (`self.bPoseOverride`)
    (`self.ApplyPose`)
    (else
      (`self.UpdateWalk` DeltaSeconds)
      (`self.UpdateHull`)
      (`self.WriteFeet`)))
  (if (`self.bDebugView`)
    (`self.DrawDebugView`)))

(event `MakeLegCapsules`
  ; One capsule per upper leg and per blade, along its bone. They block the Visibility channel only: shots, and sight too (both trace Visibility). Soldiers and vehicles walk through the legs; the hull box blocks them
  (`KismetArrayLibrary.Array_Clear` (`self.LegCapsules`))
  (for (_bone _i) (`|MakeArray` "leg_fl_upper" "leg_fl_lower" "leg_fr_upper" "leg_fr_lower" "leg_rl_upper" "leg_rl_lower" "leg_rr_upper" "leg_rr_lower" :!type "Name")
    (bind _child (`KismetArrayLibrary.Array_Get` (`|MakeArray` "leg_fl_lower" "leg_fl_tip" "leg_fr_lower" "leg_fr_tip" "leg_rl_lower" "leg_rl_tip" "leg_rr_lower" "leg_rr_tip" :!type "Name") _i))
    (bind _len (`KismetMathLibrary.Vector_Distance` (`SceneComponent.GetSocketLocation` (`self.Mesh`) _bone) (`SceneComponent.GetSocketLocation` (`self.Mesh`) _child)))
    (bind _radius (select `bool` (== (mod _i 2) 0) :`true` (`self.UpperLegRadiusCm`) :`false` (`self.BladeRadiusCm`)))
    (bind _cap (`|AddComponentByClass` :`Class` "/Script/Engine.CapsuleComponent" :`bManualAttachment` true))
    (`CapsuleComponent.SetCapsuleSize` _cap _radius (+ (* _len 0.5) _radius) false)
    (`PrimitiveComponent.SetCollisionEnabled` _cap "QueryOnly")
    (`PrimitiveComponent.SetCollisionObjectType` _cap "ECC_WorldDynamic")
    (`PrimitiveComponent.SetCollisionResponseToAllChannels` _cap "ECR_Ignore")
    (`PrimitiveComponent.SetCollisionResponseToChannel` _cap "ECC_Visibility" "ECR_Block")
    ; The bones count in metres (the skeleton's root carries a scale of 100): the capsule keeps its own size (absolute scale) and sits half its bone's length along the bone's -Y, in metres
    (`SceneComponent.SetAbsolute` _cap false false true)
    (`SceneComponent.K2_AttachToComponent` _cap (`self.Mesh`) _bone "SnapToTarget" "SnapToTarget" "KeepRelative" false)
    (`SceneComponent.K2_SetRelativeLocationAndRotation` _cap (`KismetMathLibrary.MakeVector` 0.0 (* _len -0.005) 0.0) (`KismetMathLibrary.MakeRotator` 90.0 0.0 0.0) false false)
    (`KismetArrayLibrary.Array_Add` (`self.LegCapsules`) _cap)))

(fn `SetupLeaper`
  ; 1 The hull box rides on the body bone, so it rises, pitches and rolls with the hull. It keeps its own size (absolute scale); its middle is HullBoxLiftCm above the bone, written in the bone's metres
  (`SceneComponent.SetAbsolute` (`self.Hull`) false false true)
  (`SceneComponent.K2_AttachToComponent` (`self.Hull`) (`self.Mesh`) "body" "SnapToTarget" "SnapToTarget" "KeepRelative" false)
  (`SceneComponent.K2_SetRelativeLocation` (`self.Hull`) (`KismetMathLibrary.MakeVector` 0.0 0.0 (/ (`self.HullBoxLiftCm`) 100.0)) false false)
  ; 2 The mesh (and so ABP_Leaper) waits for this Blueprint's tick, so the feet it draws are this frame's
  (`ActorComponent.AddTickPrerequisiteActor` (`self.Mesh`) self)
  ; 3 The feet start planted on the ground under their spots
  (`self.PlantFeet`))

(fn `PlantFeet`
  ; Each foot on the ground under its spot under the hull (or on the spot itself when no ground is found)
  (`KismetArrayLibrary.Array_Clear` (`self.FootWorld`))
  (`KismetArrayLibrary.Array_Clear` (`self.FootFrom`))
  (`KismetArrayLibrary.Array_Clear` (`self.FootTo`))
  (`KismetArrayLibrary.Array_Clear` (`self.FootPlantYaw`))
  (for _home (`self.HomeLocal`)
    (bind _spot (`KismetMathLibrary.TransformLocation` (`self.GetTransform`) _home))
    (bind (_z _found) (`self.GroundAt` _spot (.z (`self.K2_GetActorLocation`))))
    (bind _foot (`KismetMathLibrary.MakeVector` (.x _spot) (.y _spot) (select `bool` _found :`true` _z :`false` (.z _spot))))
    (`KismetArrayLibrary.Array_Add` (`self.FootWorld`) _foot)
    (`KismetArrayLibrary.Array_Add` (`self.FootFrom`) _foot)
    (`KismetArrayLibrary.Array_Add` (`self.FootTo`) _foot)
    (`KismetArrayLibrary.Array_Add` (`self.FootPlantYaw`) (.yaw (`self.K2_GetActorRotation`))))
  (set `self.StepPair` -1)
  (set `self.LastPair` 1))

(fn `CheckEnterKey`
  (bind (_pc _ok) (cast `PlayerController` (`GameplayStatics.GetPlayerController` 0) :!pure true))
  (if _ok
    (bind _e (`PlayerController.IsInputKeyDown` _pc (`self.EnterKey`)))
    (bind _l (`PlayerController.IsInputKeyDown` _pc (`self.DebugKey`)))
    ; A press of EnterKey (E): parked, try to let the player's soldier in; driven, try to let him out
    (if (and _e (not (`self.bEnterKeyWasDown`)))
      (if (`self.bDriven`)
        (`self.TryExit`)
        (else
          (`self.TryEnter`))))
    (set `self.bEnterKeyWasDown` _e)
    ; A press of DebugKey (L) switches the debug view: foot targets, planted feet, step state
    (if (and _l (not (`self.bDebugKeyWasDown`)))
      (set `self.bDebugView` (not (`self.bDebugView`))))
    (set `self.bDebugKeyWasDown` _l)))

(fn `ReadKeys`
  (bind (_pc _ok) (cast `PlayerController` (`GameplayStatics.GetPlayerController` 0) :!pure true))
  ; While driven, the Leaper reads the keys itself (the soldier stays the possessed pawn, so the game camera and the cursor stay his): ForwardKey and BackKey (W, S) walk, LeftKey and RightKey (A, D) turn. bExternalInput: tests now, an AI driver later, set MoveY and TurnInput instead
  (if (`self.bExternalInput`)
    _
    (elif (and (`self.bDriven`) _ok)
      (set `self.MoveY` (- (select `bool` (`PlayerController.IsInputKeyDown` _pc (`self.ForwardKey`)) :`true` 1.0) (select `bool` (`PlayerController.IsInputKeyDown` _pc (`self.BackKey`)) :`true` 1.0)))
      (set `self.TurnInput` (- (select `bool` (`PlayerController.IsInputKeyDown` _pc (`self.RightKey`)) :`true` 1.0) (select `bool` (`PlayerController.IsInputKeyDown` _pc (`self.LeftKey`)) :`true` 1.0)))
      (else
        (set `self.MoveY` 0.0)
        (set `self.TurnInput` 0.0)))))

(fn `TryEnter`
  (bind (_soldier _ok) (cast `/Game/Shamble/Core/BP_ThirdPersonCharacter` (`GameplayStatics.GetPlayerCharacter` 0) :!pure true))
  (bind _at (`self.K2_GetActorLocation` _soldier))
  (bind _me (`self.K2_GetActorLocation`))
  (bind (_vision _okv) (cast `/Game/Shamble/Core/Vision/BPC_Vision` (`self.GetComponentByClass` _soldier "/Game/Shamble/Core/Vision/BPC_Vision.BPC_Vision_C") :!pure true))
  ; 1 The player's soldier, on foot, within EnterRangeCm of the Leaper's middle, with no wall between his chest and the Leaper's middle
  (if _ok
    (if (`KismetSystemLibrary.IsValid` (`self.GetAttachParentActor` _soldier))
      _
      (elif (> (`KismetMathLibrary.Vector_Distance2D` _at _me) (`self.EnterRangeCm`))
        _
        (else
          (bind (_outhit _wall) (`KismetSystemLibrary.LineTraceSingle` (+ _at (0.0 0.0 30.0)) (`KismetMathLibrary.MakeVector` (.x _me) (.y _me) (+ (.z _at) 30.0)) "TraceTypeQuery1" false (`|MakeArray` _soldier self :!type "Actor Object Reference")))
          (if (not _wall)
            ; 2 In: he disappears inside and rides along, attached to the Leaper's root (the ground under its middle) RiderHeightCm up, so the game camera follows the Leaper. His rifle waits: hidden, and he cannot fire it. The Leaper takes the keys
            (set `self.Rider` _soldier)
            (set `self.RiderWeapon` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _soldier))
            (set `/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _soldier null)
            (if (`KismetSystemLibrary.IsValid` (`self.RiderWeapon`))
              (`self.SetActorHiddenInGame` (`self.RiderWeapon`) true))
            (`self.SetActorHiddenInGame` _soldier true)
            (`self.SetActorEnableCollision` _soldier false)
            (`CharacterMovementComponent.DisableMovement` (`Character.CharacterMovement` _soldier))
            (`self.K2_AttachToComponent` _soldier (`self.Mesh`) "None" "SnapToTarget" "SnapToTarget" "KeepWorld" false)
            (`self.K2_SetActorRelativeLocation` _soldier (`KismetMathLibrary.MakeVector` 0.0 0.0 (`self.RiderHeightCm`)) false false)
            (set `self.bDriven` true)
            ; 3 His vision while he drives: from the cabin, facing where the hull faces (VisionEye), and his sight passes through his own Leaper
            (if _okv
              (set `/Game/Shamble/Core/Vision/BPC_Vision.EyeSource` _vision (`self.VisionEye`))
              (`/Game/Shamble/Core/Vision/BPC_Vision.RefreshLists` _vision))))))))

(fn `TryExit`
  ; Out onto the first free spot ExitDistanceCm from the Leaper's middle: right, left, behind, in front. Free = room for him, floor under him, no wall between. None free: he stays in
  (if (`KismetSystemLibrary.IsValid` (`self.Rider`))
    (for _dir (`|MakeArray` (`self.GetActorRightVector`) (* (`self.GetActorRightVector`) -1.0) (* (`self.GetActorForwardVector`) -1.0) (`self.GetActorForwardVector`))
      (bind (_feet _free) (`self.ExitSpot` (+ (`self.K2_GetActorLocation`) (* _dir (`self.ExitDistanceCm`)))))
      (if _free
        (`self.PlaceRiderOut` _feet)
        (break)))))

(fn `ExitSpot`
  (params (Spot :type "Vector Structure"))
  (returns (Feet :type "Vector Structure") (Free :type Boolean))
  (bind _ground (.z (`self.K2_GetActorLocation`)))
  ; 1 A floor under the spot, at most 50 cm above or 300 cm below the Leaper's own ground (the ground under its middle)
  (bind (_outhit _floor) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x Spot) (.y Spot) (+ _ground 50.0)) (`KismetMathLibrary.MakeVector` (.x Spot) (.y Spot) (- _ground 300.0)) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
  (bind (_bblockinghit _binitialoverlap _time _distance _location _impactpoint) (`GameplayStatics.BreakHitResult` _outhit))
  (if _floor
    ; 2 Room for him: a soldier-sized capsule standing there touches nothing
    (bind (_outhit_2 _touch) (`KismetSystemLibrary.CapsuleTraceSingle` (+ _impactpoint (0.0 0.0 95.0)) (+ _impactpoint (0.0 0.0 96.0)) 35.0 88.0 "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    ; 3 No wall between the Leaper's middle and the spot, 100 cm up
    (bind (_outhit_3 _wall) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x (`self.K2_GetActorLocation`)) (.y (`self.K2_GetActorLocation`)) (+ _ground 100.0)) (+ _impactpoint (0.0 0.0 100.0)) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    (return _impactpoint (and (not _touch) (not _wall)))
    (else
      (return (0.0 0.0 0.0) false))))

(fn `PlaceRiderOut`
  (params (Feet :type "Vector Structure"))
  (bind _rider (`self.Rider`))
  (bind (_vision _okv) (cast `/Game/Shamble/Core/Vision/BPC_Vision` (`self.GetComponentByClass` _rider "/Game/Shamble/Core/Vision/BPC_Vision.BPC_Vision_C") :!pure true))
  ; He reappears outside, his rifle with him again, walking. The Leaper lets go of the keys and his vision is his own again
  (`self.K2_DetachFromActor` _rider "KeepWorld" "KeepWorld" "KeepWorld")
  (`self.K2_SetActorLocationAndRotation` _rider (+ Feet (`KismetMathLibrary.MakeVector` 0.0 0.0 (`self.RiderHeightCm`))) (`self.K2_GetActorRotation`) false true)
  (`self.SetActorEnableCollision` _rider true)
  (`self.SetActorHiddenInGame` _rider false)
  (`CharacterMovementComponent.SetMovementMode` (`Character.CharacterMovement` _rider) "MOVE_Walking" 0)
  (set `/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _rider (cast `/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9` (`self.RiderWeapon`) :!pure true))
  (if (`KismetSystemLibrary.IsValid` (`self.RiderWeapon`))
    (`self.SetActorHiddenInGame` (`self.RiderWeapon`) false))
  (if _okv
    (set `/Game/Shamble/Core/Vision/BPC_Vision.EyeSource` _vision null)
    (`/Game/Shamble/Core/Vision/BPC_Vision.RefreshLists` _vision))
  (set `self.bDriven` false)
  (set `self.MoveY` 0.0)
  (set `self.TurnInput` 0.0)
  (set `self.Rider` null)
  (set `self.RiderWeapon` null))

(fn `UpdateWalk`
  (params (DeltaSeconds :type "Float (double-precision)"))
  (locals (Want :type "Float (double-precision)") (Lead :type "Float (double-precision)") (Allowed :type "Float (double-precision)") (Share :type "Float (double-precision)"))
  ; 1 The keys ask for a speed and a turn: W WalkSpeedCmS forward, S BackSpeedCmS backward, A and D TurnRateDegS (+ is right). Both at once share it out (half speed and half turn), so the outer feet keep up
  (set `local.Share` (`KismetMathLibrary.FMax` (+ (`KismetMathLibrary.Abs` (`self.MoveY`)) (`KismetMathLibrary.Abs` (`self.TurnInput`))) 1.0))
  (set `local.Want` (/ (* (`self.MoveY`) (select `bool` (> (`self.MoveY`) 0.0) :`true` (`self.WalkSpeedCmS`) :`false` (`self.BackSpeedCmS`))) (`local.Share`)))
  (set `local.Lead` (* (`self.StepTimeS`) (+ 1.0 (`self.StepLead`))))
  (set `local.Allowed` (`KismetMathLibrary.Abs` (`local.Want`)))
  ; 2 The ground ahead of the two leading feet (ProbeAhead). A foot lands up to Lead seconds of walking ahead of its spot, so the speed is held down until that stays ProbeMarginCm short of anything higher than MaxStepUpCm, or deeper than MaxStepDownCm. Right in front of it the Leaper stops (bBlocked)
  (if (> (`KismetMathLibrary.Abs` (`local.Want`)) 1.0)
    (bind _dir (`KismetMathLibrary.SignOfFloat` (`local.Want`)))
    (bind _reach (+ (* (`KismetMathLibrary.Abs` (`local.Want`)) (`local.Lead`)) (`self.ProbeMarginCm`)))
    (bind _free_a (`self.ProbeAhead` (select `bool` (> _dir 0.0) :`true` 0 :`false` 2) _dir _reach))
    (bind _free_b (`self.ProbeAhead` (select `bool` (> _dir 0.0) :`true` 1 :`false` 3) _dir _reach))
    (set `local.Allowed` (`KismetMathLibrary.FMin` (`local.Allowed`) (/ (`KismetMathLibrary.FMax` (- (`KismetMathLibrary.FMin` _free_a _free_b) (`self.ProbeMarginCm`)) 0.0) (`KismetMathLibrary.FMax` (`local.Lead`) 0.01)))))
  (set `self.bBlocked` (and (> (`KismetMathLibrary.Abs` (`local.Want`)) 1.0) (< (`local.Allowed`) 1.0)))
  ; 3 Speed and turn ramp at AccelCmS2 and TurnAccelDegS2 (a sudden start drags the planted feet out of reach). The free ground ahead caps the speed at once
  (set `self.SpeedNow` (`KismetMathLibrary.FInterpTo_Constant` (`self.SpeedNow`) (* (`KismetMathLibrary.SignOfFloat` (`local.Want`)) (`local.Allowed`)) DeltaSeconds (`self.AccelCmS2`)))
  (if (and (> (`KismetMathLibrary.Abs` (`local.Want`)) 1.0) (> (* (`self.SpeedNow`) (`KismetMathLibrary.SignOfFloat` (`local.Want`))) (`local.Allowed`)))
    (set `self.SpeedNow` (* (`KismetMathLibrary.SignOfFloat` (`local.Want`)) (`local.Allowed`))))
  (set `self.TurnNow` (`KismetMathLibrary.FInterpTo_Constant` (`self.TurnNow`) (/ (* (`self.TurnInput`) (`self.TurnRateDegS`)) (`local.Share`)) DeltaSeconds (`self.TurnAccelDegS2`)))
  ; 4 Move: along the heading at SpeedNow, turning at TurnNow. The actor only moves and turns flat; its height comes from the feet (UpdateHull)
  (`self.K2_SetActorLocationAndRotation` (+ (`self.K2_GetActorLocation`) (* (`self.GetActorForwardVector`) (* (`self.SpeedNow`) DeltaSeconds))) (`KismetMathLibrary.MakeRotator` 0.0 0.0 (+ (.yaw (`self.K2_GetActorRotation`)) (* (`self.TurnNow`) DeltaSeconds))) false false)
  ; 5 A pair in the air travels StepTimeS from where it lifted to where it lands, re-aimed every frame (AimSwingFeet). Planted feet do not move at all
  (if (>= (`self.StepPair`) 0)
    (set `self.StepT` (`KismetMathLibrary.FMin` (+ (`self.StepT`) (/ DeltaSeconds (`KismetMathLibrary.FMax` (`self.StepTimeS`) 0.05))) 1.0))
    (`self.AimSwingFeet`)
    (`self.MoveSwingFeet`)
    (if (>= (`self.StepT`) 1.0)
      (set `self.LastPair` (`self.StepPair`))
      (set `self.StepPair` -1)
      (set `self.StepsTaken` (+ (`self.StepsTaken`) 1))))
  ; 6 No pair in the air (or one just landed, this same frame): a diagonal pair steps when one of its feet will be StepTriggerCm from its spot under the hull a step from now, or the hull will have turned StepTurnTriggerDeg from the turn its spot was set for. The pair that did not step last goes first. Pair 0 is FL and RR, pair 1 FR and RL
  (if (< (`self.StepPair`) 0)
    (bind _other (- 1 (`self.LastPair`)))
    (bind _need_other (`self.PairNeedsStep` _other))
    (if _need_other
      (`self.StartStep` _other)
      (else
        (bind _need_last (`self.PairNeedsStep` (`self.LastPair`)))
        (if _need_last
          (`self.StartStep` (`self.LastPair`)))))))

(fn `ProbeAhead`
  (params (Foot :type Integer) (Dir :type "Float (double-precision)") (Reach :type "Float (double-precision)"))
  (returns (FreeCm :type "Float (double-precision)"))
  (locals (PrevZ :type "Float (double-precision)") (PrevSpot :type "Vector Structure"))
  (bind _home (`KismetMathLibrary.TransformLocation` (`self.GetTransform`) (`KismetArrayLibrary.Array_Get` (`self.HomeLocal`) Foot)))
  (bind _way (* (`self.GetActorForwardVector`) Dir))
  ; From the foot's spot under the hull, every ProbeStepCm along the way, up to Reach: how far is the ground fit to step on? Returns the free distance (Reach when all is free)
  (set `local.PrevZ` (.z (`KismetArrayLibrary.Array_Get` (`self.FootWorld`) Foot)))
  (set `local.PrevSpot` _home)
  (for _k (range 1 (+ (`KismetMathLibrary.FCeil` (/ Reach (`KismetMathLibrary.FMax` (`self.ProbeStepCm`) 10.0))) 1))
    (bind _spot (+ _home (* _way (* (`KismetMathLibrary.Conv_IntToDouble` _k) (`self.ProbeStepCm`)))))
    ; a A floor: a line down from MaxStepUpCm + 5 above the last floor to MaxStepDownCm below it. None, or one higher than MaxStepUpCm: not free from here
    (bind (_outhit _hit) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x _spot) (.y _spot) (+ (`local.PrevZ`) (+ (`self.MaxStepUpCm`) 5.0))) (`KismetMathLibrary.MakeVector` (.x _spot) (.y _spot) (- (`local.PrevZ`) (`self.MaxStepDownCm`))) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    (bind _z (.z (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _outhit))))
    (if (or (not _hit) (> _z (+ (`local.PrevZ`) (`self.MaxStepUpCm`))))
      (return (* (- (`KismetMathLibrary.Conv_IntToDouble` _k) 1.0) (`self.ProbeStepCm`))))
    ; b No wall: a line from the last floor to this one, both MaxStepUpCm + 5 up (on a slope it runs along the slope)
    (bind (_outhit_2 _wall) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x (`local.PrevSpot`)) (.y (`local.PrevSpot`)) (+ (`local.PrevZ`) (+ (`self.MaxStepUpCm`) 5.0))) (`KismetMathLibrary.MakeVector` (.x _spot) (.y _spot) (+ _z (+ (`self.MaxStepUpCm`) 5.0))) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
    (if _wall
      (return (* (- (`KismetMathLibrary.Conv_IntToDouble` _k) 1.0) (`self.ProbeStepCm`))))
    (set `local.PrevZ` _z)
    (set `local.PrevSpot` _spot))
  (return Reach))

(fn `PairNeedsStep`
  (params (Pair :type Integer))
  (returns (Needs :type Boolean))
  (locals (Yaw :type "Float (double-precision)") (Base :type "Vector Structure"))
  ; Does a foot of this pair need a step? Its spot under the hull one StepTimeS from now (where the hull is going) is more than StepTriggerCm away, or the hull will then have turned more than StepTurnTriggerDeg from the turn its spot was set for
  (set `local.Yaw` (+ (.yaw (`self.K2_GetActorRotation`)) (* (`self.TurnNow`) (`self.StepTimeS`))))
  (set `local.Base` (+ (`self.K2_GetActorLocation`) (* (`self.GetActorForwardVector`) (* (`self.SpeedNow`) (`self.StepTimeS`)))))
  (for _foot (`|MakeArray` Pair (- 3 Pair) :!type "Integer")
    (bind _spot (+ (`local.Base`) (`KismetMathLibrary.GreaterGreater_VectorRotator` (`KismetArrayLibrary.Array_Get` (`self.HomeLocal`) _foot) (`KismetMathLibrary.MakeRotator` 0.0 0.0 (`local.Yaw`)))))
    (if (or (> (`KismetMathLibrary.Vector_Distance2D` (`KismetArrayLibrary.Array_Get` (`self.FootWorld`) _foot) _spot) (`self.StepTriggerCm`)) (> (`KismetMathLibrary.Abs` (`KismetMathLibrary.NormalizeAxis` (- (`local.Yaw`) (`KismetArrayLibrary.Array_Get` (`self.FootPlantYaw`) _foot)))) (`self.StepTurnTriggerDeg`)))
      (return true)))
  (return false))

(fn `StartStep`
  (params (Pair :type Integer))
  ; The pair lifts from where it stands; AimSwingFeet sets where it lands. Turning on the spot: the lower lift (StepHeightTurnCm) and no bob
  (set `self.bStepTurning` (and (< (`KismetMathLibrary.Abs` (`self.SpeedNow`)) 1.0) (> (`KismetMathLibrary.Abs` (`self.TurnNow`)) 0.1)))
  (for _foot (`|MakeArray` Pair (- 3 Pair) :!type "Integer")
    (`KismetArrayLibrary.Array_Set` (`self.FootFrom`) _foot (`KismetArrayLibrary.Array_Get` (`self.FootWorld`) _foot) false))
  (set `self.StepPair` Pair)
  (set `self.StepT` 0.0)
  (`self.AimSwingFeet`))

(fn `AimSwingFeet`
  (locals (Ahead :type "Float (double-precision)") (Yaw :type "Float (double-precision)") (Base :type "Vector Structure"))
  ; Where the pair in the air lands: its spot under the hull where the hull will be when it lands (the rest of StepTimeS from now), plus StepLead of a step further along the way, on the ground a trace finds there. Aimed again every frame, so a change of speed or turn moves the landing spot with it
  (set `local.Ahead` (* (`self.StepTimeS`) (+ (- 1.0 (`self.StepT`)) (`self.StepLead`))))
  (set `local.Yaw` (+ (.yaw (`self.K2_GetActorRotation`)) (* (`self.TurnNow`) (`local.Ahead`))))
  (set `local.Base` (+ (`self.K2_GetActorLocation`) (* (`self.GetActorForwardVector`) (* (`self.SpeedNow`) (`local.Ahead`)))))
  (for _foot (`|MakeArray` (`self.StepPair`) (- 3 (`self.StepPair`)) :!type "Integer")
    (bind _spot (+ (`local.Base`) (`KismetMathLibrary.GreaterGreater_VectorRotator` (`KismetArrayLibrary.Array_Get` (`self.HomeLocal`) _foot) (`KismetMathLibrary.MakeRotator` 0.0 0.0 (`local.Yaw`)))))
    (bind _from (`KismetArrayLibrary.Array_Get` (`self.FootFrom`) _foot))
    (bind (_z _found) (`self.GroundAt` _spot (.z _from)))
    (`KismetArrayLibrary.Array_Set` (`self.FootTo`) _foot (`KismetMathLibrary.MakeVector` (.x _spot) (.y _spot) (select `bool` _found :`true` _z :`false` (.z _from))) false)
    (`KismetArrayLibrary.Array_Set` (`self.FootPlantYaw`) _foot (`local.Yaw`) false)))

(fn `MoveSwingFeet`
  ; The pair in the air: across, easing in and out; up, StepHeightWalkCm (StepHeightTurnCm when turning on the spot) plus half the height difference above the straight line, highest in the middle
  (bind _t (`self.StepT`))
  (bind _ease (- 0.5 (* 0.5 (`KismetMathLibrary.DegCos` (* 180.0 _t)))))
  (for _foot (`|MakeArray` (`self.StepPair`) (- 3 (`self.StepPair`)) :!type "Integer")
    (bind _from (`KismetArrayLibrary.Array_Get` (`self.FootFrom`) _foot))
    (bind _to (`KismetArrayLibrary.Array_Get` (`self.FootTo`) _foot))
    (bind _flat (`KismetMathLibrary.VLerp` _from _to _ease))
    (bind _lift (* (`KismetMathLibrary.DegSin` (* 180.0 _t)) (+ (select `bool` (`self.bStepTurning`) :`true` (`self.StepHeightTurnCm`) :`false` (`self.StepHeightWalkCm`)) (* 0.5 (`KismetMathLibrary.Abs` (- (.z _to) (.z _from)))))))
    (`KismetArrayLibrary.Array_Set` (`self.FootWorld`) _foot (`KismetMathLibrary.MakeVector` (.x _flat) (.y _flat) (+ (`KismetMathLibrary.Lerp` (.z _from) (.z _to) _t) _lift)) false)))

(fn `GroundAt`
  (params (Spot :type "Vector Structure") (RefZ :type "Float (double-precision)"))
  (returns (Z :type "Float (double-precision)") (Found :type Boolean))
  ; The ground under a spot: a line down from FootTraceUpCm above RefZ to FootTraceDownCm below it, past the Leaper itself and its rider
  (bind (_outhit _hit) (`KismetSystemLibrary.LineTraceSingle` (`KismetMathLibrary.MakeVector` (.x Spot) (.y Spot) (+ RefZ (`self.FootTraceUpCm`))) (`KismetMathLibrary.MakeVector` (.x Spot) (.y Spot) (- RefZ (`self.FootTraceDownCm`))) "TraceTypeQuery1" false (`|MakeArray` self (`self.Rider`) :!type "Actor Object Reference")))
  (return (.z (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _outhit))) _hit))

(fn `FootGround`
  (params (Foot :type Integer))
  (returns (Z :type "Float (double-precision)"))
  ; The ground under a foot: where it stands, or, for a foot in the air, between where it lifted and where it lands
  (if (and (>= (`self.StepPair`) 0) (or (== Foot (`self.StepPair`)) (== Foot (- 3 (`self.StepPair`)))))
    (return (`KismetMathLibrary.Lerp` (.z (`KismetArrayLibrary.Array_Get` (`self.FootFrom`) Foot)) (.z (`KismetArrayLibrary.Array_Get` (`self.FootTo`) Foot)) (`self.StepT`)))
    (else
      (return (.z (`KismetArrayLibrary.Array_Get` (`self.FootWorld`) Foot))))))

(fn `UpdateHull`
  (bind _g0 (`self.FootGround` 0))
  (bind _g1 (`self.FootGround` 1))
  (bind _g2 (`self.FootGround` 2))
  (bind _g3 (`self.FootGround` 3))
  (bind _p0 (`KismetMathLibrary.InverseTransformLocation` (`self.GetTransform`) (`KismetArrayLibrary.Array_Get` (`self.FootWorld`) 0)))
  (bind _p1 (`KismetMathLibrary.InverseTransformLocation` (`self.GetTransform`) (`KismetArrayLibrary.Array_Get` (`self.FootWorld`) 1)))
  (bind _p2 (`KismetMathLibrary.InverseTransformLocation` (`self.GetTransform`) (`KismetArrayLibrary.Array_Get` (`self.FootWorld`) 2)))
  (bind _p3 (`KismetMathLibrary.InverseTransformLocation` (`self.GetTransform`) (`KismetArrayLibrary.Array_Get` (`self.FootWorld`) 3)))
  ; 1 Pitch and roll from the plane of the feet: the front pair against the rear pair, the left pair against the right pair, each at most MaxTiltDeg. Nose up and left side up are +
  (set `self.BodyPitchOut` (`KismetMathLibrary.FClamp` (`KismetMathLibrary.DegAtan2` (* 0.5 (- (+ _g0 _g1) (+ _g2 _g3))) (`KismetMathLibrary.FMax` (* 0.5 (- (+ (.x _p0) (.x _p1)) (+ (.x _p2) (.x _p3)))) 50.0)) (- (`self.MaxTiltDeg`)) (`self.MaxTiltDeg`)))
  (set `self.BodyRollOut` (`KismetMathLibrary.FClamp` (`KismetMathLibrary.DegAtan2` (* 0.5 (- (+ _g0 _g2) (+ _g1 _g3))) (`KismetMathLibrary.FMax` (* 0.5 (- (+ (.y _p1) (.y _p3)) (+ (.y _p0) (.y _p2)))) 50.0)) (- (`self.MaxTiltDeg`)) (`self.MaxTiltDeg`)))
  ; 2 The bob: the hull rises BobCm in the middle of each walking step (not when turning on the spot)
  (set `self.BodyZOut` (select `bool` (and (>= (`self.StepPair`) 0) (not (`self.bStepTurning`))) :`true` (* (`self.BobCm`) (`KismetMathLibrary.DegSin` (* 180.0 (`self.StepT`)))) :`false` 0.0))
  ; 3 Height: the actor (the ground under the Leaper's middle, where the root bone is) sits at the feet's average ground height
  (`self.K2_SetActorLocation` (`KismetMathLibrary.MakeVector` (.x (`self.K2_GetActorLocation`)) (.y (`self.K2_GetActorLocation`)) (* (+ _g0 _g1 _g2 _g3) 0.25)) false false))

(fn `WriteFeet`
  ; The feet, from the world into the mesh's space, for ABP_Leaper: it moves the ik_foot bones there and CR_Leaper solves the legs to them
  (for (_foot _i) (`self.FootWorld`)
    (`KismetArrayLibrary.Array_Set` (`self.FootLocal`) _i (`KismetMathLibrary.InverseTransformLocation` (`self.GetTransform`) _foot) true)))

(fn `ApplyPose`
  ; Test only (the Rig.json check): the feet and the hull are set from outside, the feet in the mesh's space
  (set `self.FootLocal` (`self.PoseFoot`))
  (set `self.BodyZOut` (`self.PoseBodyZ`))
  (set `self.BodyPitchOut` (`self.PoseBodyPitch`))
  (set `self.BodyRollOut` (`self.PoseBodyRoll`)))

(fn `MeasureSlide`
  ; Test only: how far each planted foot's blade tip is from the spot it was put down on (last frame's pose). The largest since switching on is kept in MaxSlideCm
  (for (_foot _i) (`self.FootWorld`)
    (if (and (>= (`self.StepPair`) 0) (or (== _i (`self.StepPair`)) (== _i (- 3 (`self.StepPair`)))))
      _
      (else
        (set `self.MaxSlideCm` (`KismetMathLibrary.FMax` (`self.MaxSlideCm`) (`KismetMathLibrary.Vector_Distance` (`SceneComponent.GetSocketLocation` (`self.Mesh`) (`KismetArrayLibrary.Array_Get` (`|MakeArray` "leg_fl_tip" "leg_fr_tip" "leg_rl_tip" "leg_rr_tip" :!type "Name") _i)) _foot)))))))

(fn `DrawDebugView`
  ; L: planted feet green, feet in the air yellow, where they land red (with a line from where they lifted), the spots under the hull white; above the hull the step state
  (for (_foot _i) (`self.FootWorld`)
    (bind _air (and (>= (`self.StepPair`) 0) (or (== _i (`self.StepPair`)) (== _i (- 3 (`self.StepPair`))))))
    (`KismetSystemLibrary.DrawDebugSphere` _foot 25.0 8 (select `bool` _air :`true` (struct :`R` 1.0 :`G` 0.85 :`B` 0.0 :`A` 1.0) :`false` (struct :`R` 0.0 :`G` 1.0 :`B` 0.2 :`A` 1.0)) 0.0 3.0)
    (`KismetSystemLibrary.DrawDebugSphere` (`KismetMathLibrary.TransformLocation` (`self.GetTransform`) (`KismetArrayLibrary.Array_Get` (`self.HomeLocal`) _i)) 12.0 6 (struct :`R` 1.0 :`G` 1.0 :`B` 1.0 :`A` 1.0) 0.0 1.0)
    (if _air
      (`KismetSystemLibrary.DrawDebugSphere` (`KismetArrayLibrary.Array_Get` (`self.FootTo`) _i) 32.0 8 (struct :`R` 1.0 :`G` 0.1 :`B` 0.1 :`A` 1.0) 0.0 3.0)
      (`KismetSystemLibrary.DrawDebugLine` (`KismetArrayLibrary.Array_Get` (`self.FootFrom`) _i) (`KismetArrayLibrary.Array_Get` (`self.FootTo`) _i) (struct :`R` 1.0 :`G` 0.1 :`B` 0.1 :`A` 1.0) 0.0 2.0)))
  (bind _s1 (`KismetStringLibrary.BuildString_Int` "" "pair " (`self.StepPair`) ""))
  (bind _s2 (`KismetStringLibrary.BuildString_Int` _s1 "  " (`KismetMathLibrary.Round` (* (`self.StepT`) 100.0)) "%"))
  (bind _s3 (`KismetStringLibrary.BuildString_Int` _s2 "  " (`KismetMathLibrary.Round` (`self.SpeedNow`)) " cm/s"))
  (bind _s4 (`KismetStringLibrary.BuildString_Int` _s3 "  " (`KismetMathLibrary.Round` (`self.TurnNow`)) " deg/s"))
  (bind _s5 (`KismetStringLibrary.BuildString_Int` _s4 "  steps " (`self.StepsTaken`) (select `bool` (`self.bBlocked`) :`true` "  BLOCKED" :`false` "")))
  (`KismetSystemLibrary.DrawDebugString` (+ (`self.K2_GetActorLocation`) (0.0 0.0 480.0)) _s5 null (struct :`R` 1.0 :`G` 1.0 :`B` 1.0 :`A` 1.0) 0.0))
