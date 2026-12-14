(event `self.ReceiveBeginPlay`
  ; Rifle: make a BP_Weapon_AMK9 that he owns and snap it to the grip socket of his right hand
  (bind _returnvalue (`|SpawnActorFromClass` "/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9.BP_Weapon_AMK9_C" (`self.GetTransform`) "AlwaysSpawn" "MultiplyWithRoot" self null))
  (`self.K2_AttachToComponent` _returnvalue (`self.Mesh`) "HandGrip_R" "SnapToTarget" "SnapToTarget" "KeepWorld" true)
  (set `self.Weapon` _returnvalue))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Fire`
  (params (ActionValue :type Boolean) (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_Fire.IA_Fire"))
  (:`Started`
    ; Fire: only pass the click on, and only while aiming with a rifle in hand. The rifle does the rest
    (if (and (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bAimHeld` (`self.ShambleCamera`)) (`KismetSystemLibrary.IsValid` (`self.Weapon`)))
      (`/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9.Fire` (`self.Weapon`)))))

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
    (bind (_outhit _returnvalue_4) (`KismetSystemLibrary.LineTraceSingle` (`self.RayFrom`) (+ (`self.RayFrom`) (* (`self.RayDir`) (`self.AimTraceCm`)))))
    (if _returnvalue_4
      (set `self.AimPoint` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _outhit)))
      (set `self.bHasAimPoint` true)
      (elif (< (.z (`self.RayDir`)) 0.0)
        (set `self.AimPoint` (+ (`self.RayFrom`) (* (`self.RayDir`) (/ (- (- (.z (`self.K2_GetActorLocation`)) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`self.CapsuleComponent`))) (.z (`self.RayFrom`))) (.z (`self.RayDir`))))))
        (set `self.bHasAimPoint` true))))
  (if (`self.bHasAimPoint`)
    (if (> (`KismetMathLibrary.VSize` _returnvalue_3) (`self.AimDeadZoneCm`))
      (`self.K2_SetActorRotation` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (.yaw (`KismetMathLibrary.Conv_VectorToRotator` _returnvalue_3)))))
    (if (and (`self.bShowAimLine`) (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bAimHeld` (`self.ShambleCamera`)))
      (`KismetSystemLibrary.DrawDebugLine` (+ (`self.K2_GetActorLocation`) (0.0 0.0 30.0)) (`self.AimPoint`) (struct :`R` 1.0 :`B` 1.0 :`A` 1.0) 0.0 1.0))))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_ShambleCameraPanel`
  (params (ActionValue :type Boolean) (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_ShambleCameraPanel.IA_ShambleCameraPanel"))
  (:`Started`
    (if (`KismetSystemLibrary.IsValid` (`self.CameraPanel`))
      (if (`Widget.IsInViewport` (`self.CameraPanel`))
        (`Widget.RemoveFromParent` (`self.CameraPanel`))
        (else
          (`UserWidget.AddToViewport` (`self.CameraPanel`) 10)))
      (else
        (bind _returnvalue (`|CreateWidget` "/Game/Shamble/Core/Camera/UI/WBP_ShambleCameraPanel.WBP_ShambleCameraPanel_C" (cast `PlayerController` (`self.GetController`) :!pure true)))
        (set `/Game/Shamble/Core/Camera/UI/WBP_ShambleCameraPanel.Settings` _returnvalue (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.Settings` (`self.ShambleCamera`)))
        (set `/Game/Shamble/Core/Camera/UI/WBP_ShambleCameraPanel.FollowCamera` _returnvalue (`self.ShambleCamera`))
        (set `/Game/Shamble/Core/Camera/UI/WBP_ShambleCameraPanel.Soldier` _returnvalue self)
        (set `self.CameraPanel` _returnvalue)
        (`UserWidget.AddToViewport` _returnvalue 10)))))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Aim`
  (params (ActionValue :type Boolean) (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_Aim.IA_Aim"))
  (:`Started`
    (set `/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bAimHeld` (`self.ShambleCamera`) true))
  (:`Completed`
    (set `/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bAimHeld` (`self.ShambleCamera`) false)))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_CameraTurn`
  (params (ActionValue :type Boolean) (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_CameraTurn.IA_CameraTurn"))
  (:`Started`
    (set `/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bTurnHeld` (`self.ShambleCamera`) true))
  (:`Completed`
    (set `/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bTurnHeld` (`self.ShambleCamera`) false)))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Move`
  (params (ActionValue :type "Vector2D Structure") (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_Move.IA_Move"))
  (:`Triggered`
    (`self.Move` ActionValue_X ActionValue_Y)))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Look`
  (params (ActionValue :type "Vector2D Structure") (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_Look.IA_Look"))
  (:`Triggered`
    (`self.Aim` ActionValue_X ActionValue_Y)))

(event `/Game/Shamble/Core/Input/Touch/BPI_TouchInterface.Primary Thumbstick`
  (params (Axis :type "Vector2D Structure"))
  ; A basic Character with a controllable, orbiting Third Person camera.
  _
  (`self.Move` Axis_X Axis_Y))

(event `/Game/Shamble/Core/Input/Touch/BPI_TouchInterface.Secondary Thumbstick`
  (params (Axis :type "Vector2D Structure"))
  (`self.Aim` Axis_X Axis_Y))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_MouseLook`
  (params (ActionValue :type "Vector2D Structure") (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_MouseLook.IA_MouseLook"))
  (:`Triggered`
    (`self.Aim` ActionValue_X ActionValue_Y)))

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Jump`
  (params (ActionValue :type Boolean) (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_Jump.IA_Jump"))
  (:`Started`
    (`self.Jump` :!label _label))
  (:`Completed`
    (`self.StopJumping` :!label _label_2)))

(event `/Game/Shamble/Core/Input/Touch/BPI_TouchInterface.Touch Jump Start`
  (goto _label))

(event `/Game/Shamble/Core/Input/Touch/BPI_TouchInterface.Touch Jump End`
  (goto _label_2))

(fn `Aim`
  (params (`X Axis` :type "Float (single-precision)") (`Y Axis` :type "Float (double-precision)"))
  ;[0.15 0.15 0.15 0.5 14] Left/Right
  (`self.AddControllerYawInput` `X Axis`)
  ;[0.15 0.15 0.15 0.5 14] Up/Down
  (`self.AddControllerPitchInput` `Y Axis`))

(fn `Move`
  (params (`X Axis` :type "Float (double-precision)") (`Y Axis` :type "Float (double-precision)"))
  (bind _yaw (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.CameraYawDeg` (`self.ShambleCamera`)))
  ;[0.15 0.15 0.15 0.5 14] Left/Right
  (`self.AddMovementInput` (`KismetMathLibrary.GetRightVector` (`KismetMathLibrary.MakeRotator` 0.0 0.0 _yaw)) `X Axis`)
  ;[0.15 0.15 0.15 0.5 14] Forward / Backward
  (`self.AddMovementInput` (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 0.0 _yaw)) `Y Axis`))

(fn `UserConstructionScript`)
