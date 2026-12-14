(event `self.BlueprintUpdateAnimation`
  (params (DeltaTimeX :type "Float (single-precision)"))
  (bind _returnvalue (`self.CalculateDirection` (`self.Velocity`) (`Actor.K2_GetActorRotation` (`self.Character`))))
  ;[1 1 1] Only update values if the character is valid (character exists in the world and the reference is set).
  (`self.Character`
    (:`then`
      (`|ExecutionSequence`
        (:`then_0`
          ;[1 1 1] Set velocity and ground speed from the movement components velocity. Ground speed is calculated from only the X and Y axis of the velocity, so moving up or down does not affect it.
          (bind _output_get (set `self.Velocity` (`MovementComponent.Velocity` (`self.MovementComponent`))))
          (set `self.GroundSpeed` (`KismetMathLibrary.VSizeXY` _output_get))
          ;[1 1 1] Calculate direction using the delta between the velocity and the actor rotation. When the character is not strafing, clamp the value between - and + 45 degrees so that backwards animations do not play when turning around, but running into wall looks better.
          (set `self.Direction` (select `bool` (`CharacterMovementComponent.bOrientRotationToMovement` (`self.MovementComponent`)) :`false` _returnvalue :`true` (`KismetMathLibrary.FClamp` _returnvalue -45.0 45.0) :!type "Float (double-precision)")))
        (:`then_1`
          ;[1 1 1] Set Should Move to true only if ground speed is above a small threshold (to prevent incredibly small velocities from triggering animations) and if there is currently acceleration (input) applied.
          (set `self.ShouldMove` (and (> (`self.GroundSpeed`) 0.01) (!= (`CharacterMovementComponent.GetCurrentAcceleration` (`self.MovementComponent`)) _))))
        (:`then_2`
          ;[1 1 1] Set Is Falling from the movement components falling state.
          (set `self.IsFalling` (`NavMovementComponent.IsFalling` (`self.MovementComponent`))))
        (:`then_3`
          ;[1 1 1] Rifle: aiming while right mouse is held. Then read the pitch the rifle needs (AimPitchDeg) and turn it into the aim offset's -1 to 1.
          (bind _asbp_third_person_character (cast `/Game/Shamble/Core/BP_ThirdPersonCharacter` (`self.Character`)))
          (if (`KismetSystemLibrary.IsValid` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.ShambleCamera` _asbp_third_person_character))
            (set `self.bAiming` (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bAimHeld` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.ShambleCamera` _asbp_third_person_character))))
          (if (`KismetSystemLibrary.IsValid` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _asbp_third_person_character))
            (set `self.AimPitch` (`KismetMathLibrary.FClamp` (/ (`/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9.AimPitchDeg` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` _asbp_third_person_character)) (`self.AimOffsetMaxDeg`)) -1.0))))))
    (:`else`)))

(event `self.BlueprintInitializeAnimation`
  (bind _ascharacter (cast `Character` (`self.GetOwningActor`)))
  (bind _output_get (set `self.Character` _ascharacter))
  (set `self.MovementComponent` (`Character.CharacterMovement` _output_get)))
