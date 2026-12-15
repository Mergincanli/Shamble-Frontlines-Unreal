(fn `GetEye`
  (returns (Eye :type "Vector Structure") (Yaw :type "Float (double-precision)"))
  ; 0 Riding a vehicle that gives an eye (EyeSource, e.g. the Hornet's gun): the cone starts there and points where it points
  (if (`KismetSystemLibrary.IsValid` (`self.EyeSource`))
    (return (`SceneComponent.K2_GetComponentLocation` (`self.EyeSource`)) (.yaw (`SceneComponent.K2_GetComponentRotation` (`self.EyeSource`)))))
  ; 1 His eyes: EyeHeightCm above his feet
  (bind _feet (`self.FeetOf` (`self.GetOwner`)))
  ; 2 Where he looks: at his aim point while aiming, otherwise where his body faces
  (bind _returnvalue (+ _feet (`KismetMathLibrary.MakeVector` 0.0 0.0 (`self.EyeHeightCm`))))
  (if (`KismetSystemLibrary.IsValid` (`self.ShambleCamera`))
    (if (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bAimHeld` (`self.ShambleCamera`))
      (if (`/Game/Shamble/Core/BP_ThirdPersonCharacter.bHasAimPoint` (`self.Soldier`))
        (return _returnvalue (.yaw (`KismetMathLibrary.Conv_VectorToRotator` (- (`/Game/Shamble/Core/BP_ThirdPersonCharacter.AimPoint` (`self.Soldier`)) _returnvalue))))
        (else
          _))))
  (return _returnvalue (.yaw (`Actor.K2_GetActorRotation` (`self.GetOwner`)))))

(fn `RefreshLists`
  ; 1 The enemies: every actor of EnemyClass in the level
  (bind _outactors (`GameplayStatics.GetAllActorsOfClass` (`self.EnemyClass`)))
  (set `self.Enemies` _outactors)
  ; 2 What the eye lines pass through: every soldier (a pawn not tagged VehicleTag: vehicles block sight), every enemy, what this soldier carries, the vehicle he rides in, and actors tagged SeeThroughTag
  (`KismetArrayLibrary.Array_Clear` (`self.IgnoreActors`))
  (bind _pawns (`GameplayStatics.GetAllActorsOfClass` "/Script/Engine.Pawn"))
  (for _p _pawns
    (if (not (`Actor.ActorHasTag` _p (`self.VehicleTag`)))
      (`KismetArrayLibrary.Array_Add` (`self.IgnoreActors`) _p)))
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) _outactors)
  (bind _outactors_3 (`GameplayStatics.GetAllActorsWithTag` (`self.SeeThroughTag`)))
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) _outactors_3)
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) (`Actor.GetAttachedActors` (`self.GetOwner`) true true))
  (bind _ride (`Actor.GetAttachParentActor` (`self.GetOwner`)))
  (if (`KismetSystemLibrary.IsValid` _ride)
    (`KismetArrayLibrary.Array_Add` (`self.IgnoreActors`) _ride))
  ; 3 Every enemy starts as drawn; the first frame decides. Only when the list of enemies changed, so a refresh while playing does not flash anyone
  (if (!= (`KismetArrayLibrary.Array_Length` (`self.Alphas`)) (`KismetArrayLibrary.Array_Length` _outactors))
    (`KismetArrayLibrary.Array_Clear` (`self.Alphas`))
    (`KismetArrayLibrary.Array_Clear` (`self.Seen`))
    (for _ _outactors
      (`KismetArrayLibrary.Array_Add` (`self.Alphas`) 1.0)
      (`KismetArrayLibrary.Array_Add` (`self.Seen`) true)))
  ; 4 The shade's post-process volume: the actor tagged ShadeVolumeTag (PPV_Vision). UpdateShade switches it on and off with bShadeOn
  (set `self.ShadeVolume` null)
  (bind _vols (`GameplayStatics.GetAllActorsWithTag` (`self.ShadeVolumeTag`)))
  (for _v _vols
    (bind (_ppv _isppv) (cast `PostProcessVolume` _v :!pure true))
    (if _isppv
      (set `self.ShadeVolume` _ppv))))
