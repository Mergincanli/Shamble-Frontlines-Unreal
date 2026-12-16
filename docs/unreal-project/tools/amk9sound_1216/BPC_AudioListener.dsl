(event `self.ReceiveBeginPlay`
  ; The ears keep their own turn (absolute rotation): the camera's, not the soldier's facing
  (`self.SetAbsolute` false true false))

(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  (bind (_pawn _ispawn) (cast `Pawn` (`self.GetOwner`) :!pure true))
  (bind (_char _ischar) (cast `Character` (`self.GetOwner`) :!pure true))
  ; 1 Where: EyeHeightCm above his feet (the bottom of his capsule). In a vehicle he rides along, hidden, and the ears with him
  (if _ischar
    (`self.K2_SetWorldLocation` (+ (`Actor.K2_GetActorLocation` _char) (`KismetMathLibrary.MakeVector` 0.0 0.0 (- (`self.EyeHeightCm`) (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`Character.CapsuleComponent` _char))))) false false))
  ; 2 Turned with the camera's yaw, so left on screen is left in the ears
  (if (`self.bFollowCameraYaw`)
    (`self.K2_SetWorldRotation` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (.yaw (`PlayerCameraManager.GetCameraRotation` (`GameplayStatics.GetPlayerCameraManager` 0)))) false false))
  ; 3 Once his player controller exists: it hears from here instead of from the camera (Set Audio Listener Override, attached to this component)
  (if (not (`self.bListenerSet`))
    (if _ispawn
      (bind (_pc _ispc) (cast `PlayerController` (`Pawn.GetController` _pawn) :!pure true))
      (if _ispc
        (`PlayerController.SetAudioListenerOverride` _pc self (0.0 0.0 0.0) (struct :`Yaw` 0.0))
        (set `self.bListenerSet` true)))))
