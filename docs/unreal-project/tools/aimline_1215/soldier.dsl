(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  (bind (_asplayer_controller _bsuccess) (cast `PlayerController` (`self.GetController`) :!pure true))
  (bind (_sizex _sizey) (`PlayerController.GetViewportSize` _asplayer_controller))
  (bind (_worldlocation _worlddirection _returnvalue) (`PlayerController.DeprojectScreenPositionToWorld` _asplayer_controller (* (+ (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.DebugCursorX` (`self.ShambleCamera`)) 1.0) 0.5 (`KismetMathLibrary.Conv_IntToDouble` _sizex)) (* (- 1.0 (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.DebugCursorY` (`self.ShambleCamera`))) 0.5 (`KismetMathLibrary.Conv_IntToDouble` _sizey))))
  (bind (_worldlocation_2 _worlddirection_2 _returnvalue_2) (`PlayerController.DeprojectMousePositionToWorld` _asplayer_controller))
  (bind _returnvalue_3 (`KismetMathLibrary.MakeVector` (- (.x (`self.AimPoint`)) (.x (`self.K2_GetActorLocation`))) (- (.y (`self.AimPoint`)) (.y (`self.K2_GetActorLocation`)))))
  (if (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bAimHeld` (`self.ShambleCamera`))
    (set `CharacterMovementComponent.MaxWalkSpeed` (`self.CharacterMovement`) (`self.AimWalkSpeed`))
    (else
      (set `CharacterMovementComponent.MaxWalkSpeed` (`self.CharacterMovement`) (`self.WalkSpeed`))))
  (set `self.bHasAimPoint` false)
  (set `self.bRayOk` false)
  (if _bsuccess
    (if (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bDebugCursorOverride` (`self.ShambleCamera`))
      (set `self.RayFrom` _worldlocation)
      (set `self.RayDir` _worlddirection)
      (set `self.bRayOk` _returnvalue)
      (else
        (set `self.RayFrom` _worldlocation_2)
        (set `self.RayDir` _worlddirection_2)
        (set `self.bRayOk` _returnvalue_2))))
  (if (`self.bRayOk`)
    ; Aim: the first thing under the cursor that you can see. With a BP_SeeThrough in the level, its AimTrace looks past what it hides or cuts away (14 Dec 2026 see-through fix). Without one, the plain trace as before. Shots, movement and sight keep the real walls
    (if (not (`KismetSystemLibrary.IsValid` (`self.SeeThrough`)))
      (bind _returnvalue_4 (`GameplayStatics.GetActorOfClass` "/Game/Shamble/Core/SeeThrough/BP_SeeThrough.BP_SeeThrough_C"))
      (bind (_asbp_see_through _bsuccess_2) (cast `/Game/Shamble/Core/SeeThrough/BP_SeeThrough` _returnvalue_4 :!pure true))
      (if _bsuccess_2
        (set `self.SeeThrough` _asbp_see_through)))
    (if (`KismetSystemLibrary.IsValid` (`self.SeeThrough`))
      (bind (_hit _point _visiblefrom) (`/Game/Shamble/Core/SeeThrough/BP_SeeThrough.AimTrace` (`self.SeeThrough`) (`self.RayFrom`) (`self.RayDir`) (`self.AimTraceCm`) self))
      (set `self.bAimVisibleHit` _hit)
      (set `self.AimVisiblePoint` _point)
      (set `self.RayFrom` _visiblefrom)
      (else
        (bind (_outhit _returnvalue_5) (`KismetSystemLibrary.LineTraceSingle` (`self.RayFrom`) (+ (`self.RayFrom`) (* (`self.RayDir`) (`self.AimTraceCm`)))))
        (set `self.bAimVisibleHit` _returnvalue_5)
        (set `self.AimVisiblePoint` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _outhit)))))
    (if (`self.bAimVisibleHit`)
      (set `self.AimPoint` (`self.AimVisiblePoint`))
      (set `self.bHasAimPoint` true)
      (elif (< (.z (`self.RayDir`)) 0.0)
        (set `self.AimPoint` (+ (`self.RayFrom`) (* (`self.RayDir`) (/ (- (- (.z (`self.K2_GetActorLocation`)) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`))) (.z (`self.RayFrom`))) (.z (`self.RayDir`))))))
        (set `self.bHasAimPoint` true))))
  ; Facing: turn to the aim point. The aim line is drawn by BP_AimLine (spawned at Begin Play), not here any more
  (if (`self.bHasAimPoint`)
    (if (> (`KismetMathLibrary.VSize` _returnvalue_3) (`self.AimDeadZoneCm`))
      (`self.K2_SetActorRotation` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (.yaw (`KismetMathLibrary.Conv_VectorToRotator` _returnvalue_3)))))))

(event `self.ReceiveBeginPlay`
  (bind _returnvalue (`|SpawnActorFromClass` "/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9.BP_Weapon_AMK9_C" (`self.GetTransform`) "AlwaysSpawn" "MultiplyWithRoot" self null))
  (`self.K2_AttachToComponent` _returnvalue (`self.Mesh`) "HandGrip_R" "SnapToTarget" "SnapToTarget" "KeepWorld" true)
  (set `self.Weapon` _returnvalue)
  ; Aim line: one BP_AimLine that he owns. While right mouse is held it shows where the shot of the weapon in use would go, on his own screen only. bShowAimLine switches it off
  (bind _aimline (`|SpawnActorFromClass` "/Game/Shamble/Core/AimLine/BP_AimLine.BP_AimLine_C" (`self.GetTransform`) "AlwaysSpawn" "MultiplyWithRoot" self null))
  (set `self.AimLine` _aimline))
