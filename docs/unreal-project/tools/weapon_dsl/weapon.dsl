(event `self.ReceiveBeginPlay`
  ; Start: remember the soldier who carries this rifle (its owner)
  (bind _asbp_third_person_character (cast `/Game/Shamble/Core/BP_ThirdPersonCharacter` (`self.GetOwner`)))
  (set `self.Soldier` _asbp_third_person_character))

(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame: work out where a shot would go, so the rifle can point there
  (`self.FindShotTarget`))

(event `Fire`
  (bind _returnvalue (`SceneComponent.GetSocketLocation` (`self.Mesh`) "Muzzle"))
  (bind _returnvalue_2 (select `bool` (`self.bHasShotTarget`) :`false` (`SceneComponent.GetForwardVector` (`self.Mesh`)) :`true` (`KismetMathLibrary.Normal` (- (`self.ShotTarget`) _returnvalue))))
  (bind _returnvalue_3 (+ _returnvalue (* _returnvalue_2 (`self.RangeCm`))))
  ; 1 The bolt: fire only if the bolt is free and a soldier holds the rifle. Then block clicks for BoltTimeS
  (if (and (not (`self.bBoltBusy`)) (`KismetSystemLibrary.IsValid` (`self.Soldier`)))
    (set `self.bBoltBusy` true)
    (bind _returnvalue_4 (`KismetSystemLibrary.K2_SetTimerDelegate` (delegate `BoltReady`) (`self.BoltTimeS`)))
    (set `self.TH_Bolt` _returnvalue_4)
    (set `self.ShotsFired` (+ (`self.ShotsFired`) 1))
    ; 2 Where the shot goes: refresh ShotTarget for this very moment
    (`self.FindShotTarget`)
    ; 3 Wall check: trace from his chest to the muzzle. Anything in between takes the shot
    (bind (_outhit _returnvalue_5) (`KismetSystemLibrary.LineTraceSingle` (+ (`self.K2_GetActorLocation` (`self.Soldier`)) (0.0 0.0 30.0)) (`SceneComponent.GetSocketLocation` (`self.Mesh`) "Muzzle") "TraceTypeQuery1" false (`|MakeArray` (`self.Soldier`) :!type "Actor Object Reference")))
    ; 4 The shot: trace from the Muzzle socket through ShotTarget and on, RangeCm long
    (bind (_outhit_2 _returnvalue_6) (`KismetSystemLibrary.LineTraceSingle` _returnvalue _returnvalue_3 "TraceTypeQuery1" false (`|MakeArray` (`self.Soldier`) :!type "Actor Object Reference")))
    ; 6 Damage and the mark at the hit
    (bind _returnvalue_7 (or _returnvalue_5 _returnvalue_6))
    (bind _returnvalue_8 (select `bool` _returnvalue_5 :`false` _outhit_2 :`true` _outhit))
    (bind _returnvalue_9 (select `bool` _returnvalue_7 :`false` _returnvalue_3 :`true` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _returnvalue_8))))
    (if _returnvalue_7
      (`GameplayStatics.ApplyPointDamage` (`.HitActor` (`GameplayStatics.BreakHitResult` _returnvalue_8)) (`self.DamagePerShot`) _returnvalue_2 _returnvalue_8 (`Pawn.GetController` (`self.Soldier`)) self "/Script/Engine.DamageType")
      (`SceneComponent.K2_SetWorldLocation` (`self.HitMark`) _returnvalue_9 false false)
      (`SceneComponent.SetVisibility` (`self.HitMark`) true false)
      (bind _returnvalue_10 (`KismetSystemLibrary.K2_SetTimerDelegate` (delegate `HideHitMark`) (`self.HitMarkTimeS`)))
      (set `self.TH_HitMark` _returnvalue_10))
    ; 7 Tracer: a thin bright box stretched from the muzzle to the hit, shown for TracerTimeS
    (`SceneComponent.K2_SetWorldLocationAndRotation` (`self.Tracer`) (* (+ _returnvalue _returnvalue_9) 0.5) (`KismetMathLibrary.FindLookAtRotation` _returnvalue _returnvalue_9) false false)
    (`SceneComponent.SetWorldScale3D` (`self.Tracer`) (`KismetMathLibrary.MakeVector` (/ (`KismetMathLibrary.VSize` (- _returnvalue_9 _returnvalue)) 100.0) 0.03 0.03))
    (`SceneComponent.SetVisibility` (`self.Tracer`) true false)
    (bind _returnvalue_11 (`KismetSystemLibrary.K2_SetTimerDelegate` (delegate `HideTracer`) (`self.TracerTimeS`)))
    (set `self.TH_Tracer` _returnvalue_11)
    ; 8 The fire animation on the soldier
    (`AnimInstance.PlaySlotAnimationAsDynamicMontage` (`SkeletalMeshComponent.GetAnimInstance` (`Character.Mesh` (`self.Soldier`))) "/Game/Shamble/Characters/Shared/Mannequins/Anims/Rifle/MM_Rifle_Fire.MM_Rifle_Fire" "DefaultSlot" 0.05 0.1 1.0 1 -1.0 0.0)))

(event `BoltReady`
  ; The bolt is worked: the next click fires again
  (set `self.bBoltBusy` false))

(event `HideTracer`
  ; TracerTimeS is over: hide the tracer
  (`SceneComponent.SetVisibility` (`self.Tracer`) false false))

(event `HideHitMark`
  ; HitMarkTimeS is over: hide the mark
  (`SceneComponent.SetVisibility` (`self.HitMark`) false false))

(fn `FindShotTarget`
  ; 1 Only with a soldier who has an aim point. Otherwise there is no target
  (if (`KismetSystemLibrary.IsValid` (`self.Soldier`))
    (if (`/Game/Shamble/Core/BP_ThirdPersonCharacter.bHasAimPoint` (`self.Soldier`))
      ; 2 Is the aim point on a floor? Repeat the camera's ray and read which way the surface it hits is facing
      (bind (_outhit _returnvalue) (`KismetSystemLibrary.LineTraceSingle` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.RayFrom` (`self.Soldier`)) (+ (`/Game/Shamble/Core/BP_ThirdPersonCharacter.RayFrom` (`self.Soldier`)) (* (`/Game/Shamble/Core/BP_ThirdPersonCharacter.RayDir` (`self.Soldier`)) (`/Game/Shamble/Core/BP_ThirdPersonCharacter.AimTraceCm` (`self.Soldier`)))) "TraceTypeQuery1" false (`|MakeArray` (`self.Soldier`) :!type "Actor Object Reference")))
      ; 3 ShotTarget: the aim point, raised by ChestHeightCm when it lies on a floor (or on the open ground plane)
      (set `self.ShotTarget` (+ (`/Game/Shamble/Core/BP_ThirdPersonCharacter.AimPoint` (`self.Soldier`)) (`KismetMathLibrary.MakeVector` 0.0 0.0 (select `bool` (or (not _returnvalue) (> (.z (`.ImpactNormal` (`GameplayStatics.BreakHitResult` _outhit))) 0.7)) :`true` (`self.ChestHeightCm`)))))
      (set `self.bHasShotTarget` true)
      ; 4 The pitch the rifle needs to point at ShotTarget (ABP_Soldier_Rifle reads it)
      (set `self.AimPitchDeg` (.pitch (`KismetMathLibrary.FindLookAtRotation` (`self.K2_GetActorLocation`) (`self.ShotTarget`))))
      (else
        (set `self.bHasShotTarget` false)))
    (else
      (set `self.bHasShotTarget` false))))

(fn `UserConstructionScript`)
