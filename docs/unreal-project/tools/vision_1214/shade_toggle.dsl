(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame: a press of DebugKey (V) switches the debug view, a press of ShadeKey (B) switches the shade, then the rule runs for every enemy
  (bind (_pc _pcok) (cast `PlayerController` (`Pawn.GetController` (`self.Soldier`)) :!pure true))
  (if (`KismetSystemLibrary.IsValid` (`self.Soldier`))
    (if _pcok
      (bind _down (`PlayerController.IsInputKeyDown` _pc (`self.DebugKey`)))
      (if (and _down (not (`self.bDebugKeyWasDown`)))
        (set `self.bDebugView` (not (`self.bDebugView`))))
      (set `self.bDebugKeyWasDown` _down)
      (bind _sdown (`PlayerController.IsInputKeyDown` _pc (`self.ShadeKey`)))
      (if (and _sdown (not (`self.bShadeKeyWasDown`)))
        (set `self.bShadeOn` (not (`self.bShadeOn`))))
      (set `self.bShadeKeyWasDown` _sdown)))
  (`self.UpdateVision` DeltaSeconds))

(fn `RefreshLists`
  ; 1 The enemies: every actor of EnemyClass in the level
  (bind _outactors (`GameplayStatics.GetAllActorsOfClass` (`self.EnemyClass`)))
  (set `self.Enemies` _outactors)
  ; 2 What the eye lines pass through: every soldier, every enemy, what this soldier carries, and actors tagged SeeThroughTag
  (bind _outactors_2 (`GameplayStatics.GetAllActorsOfClass` "/Script/Engine.Pawn"))
  (set `self.IgnoreActors` _outactors_2)
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) _outactors)
  (bind _outactors_3 (`GameplayStatics.GetAllActorsWithTag` (`self.SeeThroughTag`)))
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) _outactors_3)
  (`KismetArrayLibrary.Array_Append` (`self.IgnoreActors`) (`Actor.GetAttachedActors` (`self.GetOwner`) true true))
  ; 3 Every enemy starts as drawn; the first frame decides
  (`KismetArrayLibrary.Array_Clear` (`self.Alphas`))
  (`KismetArrayLibrary.Array_Clear` (`self.Seen`))
  (for _ _outactors
    (`KismetArrayLibrary.Array_Add` (`self.Alphas`) 1.0)
    (`KismetArrayLibrary.Array_Add` (`self.Seen`) true))
  ; 4 The shade's post-process volume: the actor tagged ShadeVolumeTag (PPV_Vision). UpdateShade switches it on and off with bShadeOn
  (set `self.ShadeVolume` null)
  (bind _vols (`GameplayStatics.GetAllActorsWithTag` (`self.ShadeVolumeTag`)))
  (for _v _vols
    (bind (_ppv _isppv) (cast `PostProcessVolume` _v :!pure true))
    (if _isppv
      (set `self.ShadeVolume` _ppv))))

(fn `UpdateShade`
  (params (Eye :type "Vector Structure") (Yaw :type "Float (double-precision)"))
  ; 1 bShadeOn (key B) switches the shade's post-process volume on and off. Off: no fan and no post-process pass, so the shade costs nothing. Off by default: the shade is for debugging
  (if (`KismetSystemLibrary.IsValid` (`self.ShadeVolume`))
    (set `PostProcessVolume.bEnabled` (`self.ShadeVolume`) (`self.bShadeOn`)))
  (if (not (`self.bShadeOn`))
    (`KismetMaterialLibrary.SetScalarParameterValue` (`self.ShadeParams`) "Strength" 0.0)
    (return))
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
  (bind (_canvas _size _ctx) (`KismetRenderingLibrary.BeginDrawCanvasToRenderTarget` (`self.ShadeRays`)))
  (bind _step (`KismetMathLibrary.FMax` (`self.ShadeRayStepDeg`) 1.0))
  (bind _first (`KismetMathLibrary.FCeil` (/ (- Yaw (* (`self.ConeWidthDeg`) 0.5)) _step)))
  (for _k (range (`KismetMathLibrary.FTrunc` (/ (`self.ConeWidthDeg`) _step)))
    (bind _a (* (`KismetMathLibrary.Conv_IntToDouble` (+ _first _k)) _step))
    (bind (_hit _blocked) (`KismetSystemLibrary.LineTraceSingle` Eye (+ Eye (* (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (+ _a (* _step 0.5)))) (`self.ShadeRangeCm`))) "TraceTypeQuery1" false (`self.IgnoreActors`)))
    (bind _f (select `bool` _blocked :`true` (* (`.Time` (`GameplayStatics.BreakHitResult` _hit)) 0.999) :`false` 1.0))
    (`Canvas.K2_DrawTexture` _canvas null (`KismetMathLibrary.MakeVector2D` (`KismetMathLibrary.FFloor64` (`KismetMathLibrary.Percent_FloatFloat` (+ (`KismetMathLibrary.Percent_FloatFloat` _a 360.0) 360.0) 360.0)) 0.0) (`KismetMathLibrary.MakeVector2D` _step 1.0) (`KismetMathLibrary.MakeVector2D` 0.0 0.0) (`KismetMathLibrary.MakeVector2D` 1.0 1.0) (make `LinearColor` _f _f _f 1.0) "BLEND_Opaque" 0.0 (`KismetMathLibrary.MakeVector2D` 0.5 0.5)))
  (`KismetRenderingLibrary.EndDrawCanvasToRenderTarget` _ctx))
