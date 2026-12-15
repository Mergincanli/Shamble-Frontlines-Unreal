(event `self.ReceiveBeginPlay`
  ; Start: the soldier who owns this line (he spawns it), and a material of its own for the line and for the dot
  (bind (_assoldier _bok) (cast `/Game/Shamble/Core/BP_ThirdPersonCharacter` (`self.GetOwner`) :!pure true))
  (if _bok
    (set `self.Soldier` _assoldier))
  (set `self.LineMID` (`PrimitiveComponent.CreateDynamicMaterialInstance` (`self.Line`) 0 null "None"))
  (set `self.DotMID` (`PrimitiveComponent.CreateDynamicMaterialInstance` (`self.Dot`) 0 null "None"))
  (`self.HideLine`))

(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame, after the soldier, his weapon and the animation (tick group Post Update Work), so the line starts at the muzzle where it is now
  (`self.UpdateLine`))

(fn `UpdateLine`
  (locals (Muzzle :type "Vector Structure") (Through :type "Vector Structure") (Range :type "Float (double-precision)") (bWall :type Boolean) (WallFrom :type "Vector Structure") (bHas :type Boolean) (Dir :type "Vector Structure") (LAim :type "Float (double-precision)") (SolidEnd :type "Float (double-precision)") (FadeEnd :type "Float (double-precision)"))
  ; 1 Only on his own screen, while right mouse is held and his bShowAimLine is on
  (if (not (`KismetSystemLibrary.IsValid` (`self.Soldier`)))
    (`self.HideLine`)
    (return))
  (if (not (and (`/Game/Shamble/Core/BP_ThirdPersonCharacter.bShowAimLine` (`self.Soldier`)) (`/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera.bAimHeld` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.ShambleCamera` (`self.Soldier`))) (`Pawn.IsLocallyControlled` (`self.Soldier`))))
    (`self.HideLine`)
    (return))
  ; 2 The weapon in use: the one in his hands, else what he rides (the Hornet)
  (if (`KismetSystemLibrary.IsValid` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` (`self.Soldier`)))
    (set `self.WeaponInUse` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.Weapon` (`self.Soldier`)))
    (else
      (set `self.WeaponInUse` (`Actor.GetAttachParentActor` (`self.Soldier`)))))
  (if (not (`KismetSystemLibrary.IsValid` (`self.WeaponInUse`)))
    (`self.HideLine`)
    (return))
  ; 3 Ask the weapon for its shot line (BPI_ShotLine: muzzle, the point the shot flies through, range, wall check). A weapon without it: its Muzzle socket, through his aim point, DefaultRangeCm
  (if (`KismetSystemLibrary.DoesImplementInterface` (`self.WeaponInUse`) "/Game/Shamble/Weapons/BPI_ShotLine.BPI_ShotLine_C")
    (bind (_hasline _muzzle _through _rangecm _bwallcheck _wallfrom) (`message /Game/Shamble/Weapons/BPI_ShotLine.GetShotLine` (`self.WeaponInUse`)))
    (set `local.bHas` _hasline)
    (set `local.Muzzle` _muzzle)
    (set `local.Through` _through)
    (set `local.Range` _rangecm)
    (set `local.bWall` _bwallcheck)
    (set `local.WallFrom` _wallfrom)
    (else
      (set `local.bHas` false)
      (for _comp (`Actor.K2_GetComponentsByClass` (`self.WeaponInUse`) "/Script/Engine.SceneComponent")
        (if (and (not (`local.bHas`)) (`SceneComponent.DoesSocketExist` _comp (`self.MuzzleSocket`)))
          (set `local.bHas` true)
          (set `local.Muzzle` (`SceneComponent.GetSocketLocation` _comp (`self.MuzzleSocket`)))))
      (set `local.Through` (`/Game/Shamble/Core/BP_ThirdPersonCharacter.AimPoint` (`self.Soldier`)))
      (set `local.Range` (`self.DefaultRangeCm`))
      (set `local.bWall` false)))
  (if (not (`local.bHas`))
    (`self.HideLine`)
    (return))
  ; 4 The shot's own line: the wall check from the holder to the muzzle first (the rifle's Fire, box 3), then from the muzzle through the target, Range long (box 4). The first thing hit is where the shot stops
  (set `local.Dir` (`KismetMathLibrary.Normal` (- (`local.Through`) (`local.Muzzle`))))
  (set `self.bLineHit` false)
  (set `self.LineEnd` (+ (`local.Muzzle`) (* (`local.Dir`) (`local.Range`))))
  (if (`local.bWall`)
    (bind (_wallhit _wallok) (`KismetSystemLibrary.LineTraceSingle` (`local.WallFrom`) (`local.Muzzle`) "TraceTypeQuery1" false (`|MakeArray` (`self.Soldier`) (`self.WeaponInUse`) :!type "Actor Object Reference")))
    (if _wallok
      (set `self.bLineHit` true)
      (set `self.LineEnd` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _wallhit)))))
  (if (not (`self.bLineHit`))
    (bind (_shothit _shotok) (`KismetSystemLibrary.LineTraceSingle` (`local.Muzzle`) (+ (`local.Muzzle`) (* (`local.Dir`) (`local.Range`))) "TraceTypeQuery1" false (`|MakeArray` (`self.Soldier`) (`self.WeaponInUse`) :!type "Actor Object Reference")))
    (if _shotok
      (set `self.bLineHit` true)
      (set `self.LineEnd` (`.ImpactPoint` (`GameplayStatics.BreakHitResult` _shothit)))))
  ; 5 Draw. A hit: the line to it and the dot on it. No hit: solid to the aim point, then fading out over FadeCm, never past Range
  (if (`self.bLineHit`)
    (`self.SetSegment` (`local.Muzzle`) (`self.LineEnd`) false (`local.Muzzle`) (`local.Dir`) 1.0)
    (`SceneComponent.K2_SetWorldLocation` (`self.Dot`) (`self.LineEnd`) false false)
    (`SceneComponent.SetWorldScale3D` (`self.Dot`) (`KismetMathLibrary.MakeVector` (/ (`self.DotSizeCm`) 100.0) (/ (`self.DotSizeCm`) 100.0) (/ (`self.DotSizeCm`) 100.0)))
    (`SceneComponent.SetVisibility` (`self.Dot`) true false)
    (else
      (set `local.LAim` (`KismetMathLibrary.Dot_VectorVector` (- (`local.Through`) (`local.Muzzle`)) (`local.Dir`)))
      (set `local.SolidEnd` (`KismetMathLibrary.FMin` (`local.LAim`) (`local.Range`)))
      (set `local.FadeEnd` (`KismetMathLibrary.FMin` (+ (`local.LAim`) (`self.FadeCm`)) (`local.Range`)))
      (if (< (- (`local.FadeEnd`) (`local.SolidEnd`)) 1.0)
        (set `local.SolidEnd` (`KismetMathLibrary.FMax` 0.0 (- (`local.Range`) (`self.FadeCm`))))
        (set `local.FadeEnd` (`local.Range`)))
      (`self.SetSegment` (`local.Muzzle`) (+ (`local.Muzzle`) (* (`local.Dir`) (`local.FadeEnd`))) true (+ (`local.Muzzle`) (* (`local.Dir`) (`local.SolidEnd`))) (`local.Dir`) (- (`local.FadeEnd`) (`local.SolidEnd`)))
      (`SceneComponent.SetVisibility` (`self.Dot`) false false))))

(fn `SetSegment`
  (params (A :type "Vector Structure") (B :type "Vector Structure") (bFade :type Boolean) (FadeStart :type "Vector Structure") (FadeDir :type "Vector Structure") (FadeLength :type "Float (double-precision)"))
  ; Stretch the Line cube (100 cm) from A to B, LineWidthCm thick, and give the line and the dot their colour, opacity, brightness and fade
  (`SceneComponent.K2_SetWorldLocationAndRotation` (`self.Line`) (* (+ A B) 0.5) (`KismetMathLibrary.FindLookAtRotation` A B) false false)
  (`SceneComponent.SetWorldScale3D` (`self.Line`) (`KismetMathLibrary.MakeVector` (/ (`KismetMathLibrary.Vector_Distance` A B) 100.0) (/ (`self.LineWidthCm`) 100.0) (/ (`self.LineWidthCm`) 100.0)))
  (`SceneComponent.SetVisibility` (`self.Line`) true false)
  (`MaterialInstanceDynamic.SetVectorParameterValue` (`self.LineMID`) "Colour" (`self.LineColour`))
  (`MaterialInstanceDynamic.SetScalarParameterValue` (`self.LineMID`) "Opacity" (`self.LineOpacity`))
  (`MaterialInstanceDynamic.SetScalarParameterValue` (`self.LineMID`) "Brightness" (`self.LineBrightness`))
  (`MaterialInstanceDynamic.SetScalarParameterValue` (`self.LineMID`) "FadeOn" (select `bool` bFade :`true` 1.0 :`false` 0.0))
  (`MaterialInstanceDynamic.SetVectorParameterValue` (`self.LineMID`) "FadeStart" (`KismetMathLibrary.Conv_VectorToLinearColor` FadeStart))
  (`MaterialInstanceDynamic.SetVectorParameterValue` (`self.LineMID`) "FadeDir" (`KismetMathLibrary.Conv_VectorToLinearColor` FadeDir))
  (`MaterialInstanceDynamic.SetScalarParameterValue` (`self.LineMID`) "FadeLength" FadeLength)
  (`MaterialInstanceDynamic.SetVectorParameterValue` (`self.DotMID`) "Colour" (`self.LineColour`))
  (`MaterialInstanceDynamic.SetScalarParameterValue` (`self.DotMID`) "Opacity" (`self.LineOpacity`))
  (`MaterialInstanceDynamic.SetScalarParameterValue` (`self.DotMID`) "Brightness" (`self.LineBrightness`)))

(fn `HideLine`
  ; Nothing to show
  (`SceneComponent.SetVisibility` (`self.Line`) false false)
  (`SceneComponent.SetVisibility` (`self.Dot`) false false))
