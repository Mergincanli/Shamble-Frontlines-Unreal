(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  (bind (_asplayer_controller _bsuccess) (cast `PlayerController` (`Pawn.GetController` (`self.Soldier`)) :!pure true))
  (bind _returnvalue (`PlayerController.IsInputKeyDown` _asplayer_controller (`self.DebugKey`)))
  (bind _returnvalue_2 (`PlayerController.IsInputKeyDown` _asplayer_controller (`self.ShadeKey`)))
  ; Every frame: a press of DebugKey (V) switches the debug view, a press of ShadeKey (B) switches the shade, then the rule runs for every enemy
  (if (`KismetSystemLibrary.IsValid` (`self.Soldier`))
    (if _bsuccess
      (if (and _returnvalue (not (`self.bDebugKeyWasDown`)))
        (set `self.bDebugView` (not (`self.bDebugView`))))
      (set `self.bDebugKeyWasDown` _returnvalue)
      (if (and _returnvalue_2 (not (`self.bShadeKeyWasDown`)))
        (set `self.bShadeOn` (not (`self.bShadeOn`))))
      (set `self.bShadeKeyWasDown` _returnvalue_2)))
  (`self.UpdateVision` DeltaSeconds))

(event `self.ReceiveBeginPlay`
  (bind (_asbp_third_person_character _bsuccess) (cast `/Game/Shamble/Core/BP_ThirdPersonCharacter` (`self.GetOwner`) :!pure true))
  (if _bsuccess
    (set `self.Soldier` _asbp_third_person_character)
    (set `self.ShambleCamera` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.ShambleCamera` _asbp_third_person_character)))
  (`self.RefreshLists`))

(fn `ApplyFade`
  (params (Target :type "Actor Object Reference") (Alpha :type "Float (double-precision)"))
  ; At 0 the enemy is not drawn at all (no shadow either). In between, his material dissolves by Custom Primitive Data slot FadeDataIndex (0 shown, 1 gone)
  (`Actor.SetActorHiddenInGame` Target (<= Alpha 0.0))
  (for _array_element (`Actor.K2_GetComponentsByClass` Target "/Script/Engine.PrimitiveComponent")
    (`PrimitiveComponent.SetCustomPrimitiveDataFloat` _array_element (`self.FadeDataIndex`) (- 1.0 Alpha))))

(fn `CanSee`
  (params (Eye :type "Vector Structure") (Yaw :type "Float (double-precision)") (Target :type "Actor Object Reference"))
  (returns (Visible :type Boolean))
  ; The whole rule for one enemy. It needs only an eye, a look direction and the enemy, so a server can run it for each player
  ; 1 The cone: the enemy's direction across the ground against where he looks, ConeWidthDeg wide. No height limit, no range limit
  (bind _feet (`self.FeetOf` Target))
  (bind _returnvalue (+ _feet (`KismetMathLibrary.MakeVector` 0.0 0.0 (`self.TargetChestCm`))))
  (if (< (`KismetMathLibrary.Dot_VectorVector` (`KismetMathLibrary.Normal` (`KismetMathLibrary.MakeVector` (- (.x _feet) (.x Eye)) (- (.y _feet) (.y Eye)))) (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 0.0 Yaw))) (`KismetMathLibrary.DegCos` (* (`self.ConeWidthDeg`) 0.5)))
    (if (`self.bDebugView`)
      (`KismetSystemLibrary.DrawDebugLine` Eye _returnvalue (struct :`R` 0.25 :`G` 0.25 :`B` 0.25 :`A` 1.0) 0.0 1.0))
    (return false)
    (else
      ; 2 A free line to his head, else to his chest
      (bind _seen (`self.PointSeen` Eye (+ _feet (`KismetMathLibrary.MakeVector` 0.0 0.0 (`self.TargetHeadCm`)))))
      (if _seen
        (return true)
        (else
          (bind _seen_2 (`self.PointSeen` Eye _returnvalue))
          (return _seen_2))))))

(fn `FeetOf`
  (params (Target :type "Actor Object Reference"))
  (returns (Feet :type "Vector Structure"))
  (bind (_ascharacter _bsuccess) (cast `Character` Target :!pure true))
  ; A soldier's origin is the middle of his capsule; other actors (the dummies) stand on their origin
  (if _bsuccess
    (return (- (`Actor.K2_GetActorLocation` Target) (`KismetMathLibrary.MakeVector` 0.0 0.0 (`CapsuleComponent.GetScaledCapsuleHalfHeight` (`Character.CapsuleComponent` _ascharacter)))))
    (else
      (return (`Actor.K2_GetActorLocation` Target)))))

(fn `GetEye`
  (returns (Eye :type "Vector Structure") (Yaw :type "Float (double-precision)"))
  ; 0 Riding a vehicle that gives an eye (EyeSource, e.g. the Hornet's gun): the cone starts there and points where it points
  (if (`KismetSystemLibrary.IsValid` (`self.EyeSource`))
    (return (`SceneComponent.K2_GetComponentLocation` (`self.EyeSource`)) (.yaw (`SceneComponent.K2_GetComponentRotation` (`self.EyeSource`))))
    (else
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
      (return _returnvalue (.yaw (`Actor.K2_GetActorRotation` (`self.GetOwner`)))))))

(fn `LineFree`
  (params (From :type "Vector Structure") (To :type "Vector Structure"))
  (returns (Free :type Boolean))
  ; One eye line: Visibility channel, simple collision (the window and door openings are open), passing through IgnoreActors
  (bind (_outhit _returnvalue) (`KismetSystemLibrary.LineTraceSingle` From To "TraceTypeQuery1" false (`self.IgnoreActors`)))
  (return (not _returnvalue)))

(fn `PointSeen`
  (params (Eye :type "Vector Structure") (Point :type "Vector Structure"))
  (returns (Seen :type Boolean))
  (bind _returnvalue (select `bool` (>= (.z Point) (.z Eye)) :`false` (`KismetMathLibrary.MakeVector` (.x Point) (.y Point) (.z Eye)) :`true` (`KismetMathLibrary.MakeVector` (.x Eye) (.y Eye) (.z Point))))
  ; 1 The straight eye line. Debug view: green free, red blocked
  (bind _free (`self.LineFree` Eye Point))
  (if (`self.bDebugView`)
    (`KismetSystemLibrary.DrawDebugLine` Eye Point (select `bool` _free :`false` (struct :`R` 1.0 :`A` 1.0) :`true` (struct :`G` 1.0 :`A` 1.0) :!type "LinearColor Structure") 0.0 1.5))
  (if _free
    (return true)
    (elif (`self.HeightCounts`)
      ; 2 HeightCounts off: height does not hide. Go straight up (or down) from the lower of the two to the other's height, then level across. Both legs free = seen. So the floor, roof or ledge either of you stands on never blocks, but a wall that rises between you does
      (return false)
      (else
        (bind _free_2 (`self.LineFree` Eye _returnvalue))
        (if _free_2
          (bind _free_3 (`self.LineFree` _returnvalue Point))
          (if (and _free_3 (`self.bDebugView`))
            (`KismetSystemLibrary.DrawDebugLine` Eye _returnvalue (struct :`G` 1.0 :`A` 1.0) 0.0 1.5)
            (`KismetSystemLibrary.DrawDebugLine` _returnvalue Point (struct :`G` 1.0 :`A` 1.0) 0.0 1.5))
          (return _free_3)
          (else
            (return false)))))))

(fn `RefreshLists`
  (bind _returnvalue (`Actor.GetAttachParentActor` (`self.GetOwner`)))
  ; 1 The enemies: every actor of EnemyClass in the level
  (bind _outactors (`GameplayStatics.GetAllActorsOfClass` (`self.EnemyClass`)))
  (set `self.Enemies` _outactors)
  ; 2 What the eye lines pass through: every soldier (a pawn not tagged VehicleTag: vehicles block sight), every enemy, what this soldier carries, the vehicle he rides in, and actors tagged SeeThroughTag
  (`KismetArrayLibrary.Array_Clear` (`self.IgnoreActors`))
  (bind _outactors_2 (`GameplayStatics.GetAllActorsOfClass` "/Script/Engine.Pawn"))
  (for _array_element _outactors_2
    (if (not (`Actor.ActorHasTag` _array_element (`self.VehicleTag`)))
      (`KismetArrayLibrary.Array_Add` (`self.IgnoreActors`) _array_element)))
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) _outactors)
  (bind _outactors_3 (`GameplayStatics.GetAllActorsWithTag` (`self.SeeThroughTag`)))
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) _outactors_3)
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) (`Actor.GetAttachedActors` (`self.GetOwner`) true true))
  (if (`KismetSystemLibrary.IsValid` _returnvalue)
    (`KismetArrayLibrary.Array_Add` (`self.IgnoreActors`) _returnvalue))
  ; 3 Every enemy starts as drawn; the first frame decides. Only when the list of enemies changed, so a refresh while playing does not flash anyone
  (if (!= (`KismetArrayLibrary.Array_Length` (`self.Alphas`)) (`KismetArrayLibrary.Array_Length` _outactors))
    (`KismetArrayLibrary.Array_Clear` (`self.Alphas`))
    (`KismetArrayLibrary.Array_Clear` (`self.Seen`))
    (for _ _outactors
      (`KismetArrayLibrary.Array_Add` (`self.Alphas`) 1.0)
      (`KismetArrayLibrary.Array_Add` (`self.Seen`) true)))
  ; 4 The shade's post-process volume: the actor tagged ShadeVolumeTag (PPV_Vision). UpdateShade switches it on and off with bShadeOn
  (set `self.ShadeVolume` null)
  (bind _outactors_4 (`GameplayStatics.GetAllActorsWithTag` (`self.ShadeVolumeTag`)))
  (for _array_element_2 _outactors_4
    (bind (_aspost_process_volume _bsuccess) (cast `PostProcessVolume` _array_element_2 :!pure true))
    (if _bsuccess
      (set `self.ShadeVolume` _aspost_process_volume))))

(fn `UpdateShade`
  (params (Eye :type "Vector Structure") (Yaw :type "Float (double-precision)"))
  (bind _returnvalue (`KismetMathLibrary.FMax` (`self.ShadeRayStepDeg`) 1.0))
  ; 1 bShadeOn (key B) switches the shade's post-process volume on and off. Off: no fan and no post-process pass, so the shade costs nothing. Off by default: the shade is for debugging
  (if (`KismetSystemLibrary.IsValid` (`self.ShadeVolume`))
    (set `PostProcessVolume.bEnabled` (`self.ShadeVolume`) (`self.bShadeOn`)))
  (if (`self.bShadeOn`)
    ; 2 Tell the post-process (MPC_Vision) where his eyes and feet are, how far the fan reaches, and how strong the shade is
    (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "EyeX" (.x Eye))
    (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "EyeY" (.y Eye))
    (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "FeetZ" (- (.z Eye) (`self.EyeHeightCm`)))
    (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "RangeCm" (`self.ShadeRangeCm`))
    (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "ShadeTopCm" (`self.ShadeTopCm`))
    (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "BiasCm" (`self.ShadeBiasCm`))
    (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "Strength" (`self.ShadeStrength`))
    ; 3 The fan: one trace every ShadeRayStepDeg degrees of the cone, at eye height. Each writes how far sight goes that way (1 = nothing in the way within ShadeRangeCm) into its texels of ShadeRays: 360 texels, one per degree. Texels outside the cone stay 0, so everything there is shaded
    (`KismetRenderingLibrary.ClearRenderTarget2D` (`self.ShadeRays`))
    (bind (_canvas _size _context) (`KismetRenderingLibrary.BeginDrawCanvasToRenderTarget` (`self.ShadeRays`)))
    (for _index (range (`KismetMathLibrary.FTrunc` (/ (`self.ConeWidthDeg`) _returnvalue)))
      (bind _returnvalue_2 (* (`KismetMathLibrary.Conv_IntToDouble` (+ (`KismetMathLibrary.FCeil` (/ (- Yaw (* (`self.ConeWidthDeg`) 0.5)) _returnvalue)) _index)) _returnvalue))
      (bind (_outhit _returnvalue_3) (`KismetSystemLibrary.LineTraceSingle` Eye (+ Eye (* (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (+ _returnvalue_2 (* _returnvalue 0.5)))) (`self.ShadeRangeCm`))) "TraceTypeQuery1" false (`self.IgnoreActors`)))
      (bind _returnvalue_4 (select `bool` _returnvalue_3 :`false` 1.0 :`true` (* (`.Time` (`GameplayStatics.BreakHitResult` _outhit)) 0.999)))
      (`Canvas.K2_DrawTexture` _canvas null (`KismetMathLibrary.MakeVector2D` (`KismetMathLibrary.Conv_Int64ToDouble` (`KismetMathLibrary.FFloor64` (mod (+ (mod _returnvalue_2 360.0) 360.0) 360.0)))) (`KismetMathLibrary.MakeVector2D` _returnvalue 1.0) (`KismetMathLibrary.MakeVector2D` 0.0) (`KismetMathLibrary.MakeVector2D` 1.0 1.0) (make `LinearColor` _returnvalue_4 _returnvalue_4 _returnvalue_4 1.0) "BLEND_Opaque" 0.0 (`KismetMathLibrary.MakeVector2D` 0.5 0.5)))
    (`KismetRenderingLibrary.EndDrawCanvasToRenderTarget` _context)
    (else
      (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "Strength"))))

(fn `UpdateVision`
  (params (DeltaSeconds :type "Float (double-precision)"))
  ; 1 His eyes and where he looks
  (bind (_eye _yaw) (`self.GetEye`))
  (set `self.EyeLocation` _eye)
  (set `self.LookYaw` _yaw)
  ; 2 Debug view: the two edges of the cone at eye height
  (if (`self.bDebugView`)
    (`KismetSystemLibrary.DrawDebugLine` _eye (+ _eye (* (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (+ _yaw (* (`self.ConeWidthDeg`) 0.5)))) (`self.DebugConeLengthCm`))) (struct :`R` 1.0 :`G` 0.85 :`A` 1.0) 0.0 3.0)
    (`KismetSystemLibrary.DrawDebugLine` _eye (+ _eye (* (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (- _yaw (* (`self.ConeWidthDeg`) 0.5)))) (`self.DebugConeLengthCm`))) (struct :`R` 1.0 :`G` 0.85 :`A` 1.0) 0.0 3.0))
  ; 3 The shade on the ground: what he cannot see is drawn a little darker (Part 2)
  (`self.UpdateShade` _eye _yaw)
  ; 4 Every enemy: the rule, then fade toward shown (1) or gone (0) over FadeTimeS. bVisionOn off shows everyone
  (for (_array_element _array_index) (`self.Enemies`)
    (bind _item (`KismetArrayLibrary.Array_Get` (`self.Alphas`) _array_index))
    (if (`KismetSystemLibrary.IsValid` _array_element)
      (bind _visible (`self.CanSee` _eye _yaw _array_element))
      (`KismetArrayLibrary.Array_Set` (`self.Seen`) _array_index _visible)
      (bind _returnvalue (`KismetMathLibrary.FInterpTo_Constant` _item (select `bool` (or _visible (not (`self.bVisionOn`))) :`true` 1.0) DeltaSeconds (/ 1.0 (`KismetMathLibrary.FMax` (`self.FadeTimeS`) 0.001))))
      (if (!= _returnvalue _item)
        (`self.ApplyFade` _array_element _returnvalue)
        (`KismetArrayLibrary.Array_Set` (`self.Alphas`) _array_index _returnvalue)))))
