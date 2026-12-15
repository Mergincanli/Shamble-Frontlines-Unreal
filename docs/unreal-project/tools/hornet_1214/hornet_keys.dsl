(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Move` :!delete)

(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Fire` :!delete)

(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame: E to get in or out, the driver's keys, then drive, lean and aim
  (`self.CheckEnterKey`)
  (`self.ReadKeys`)
  (`self.UpdateDrive` DeltaSeconds)
  (`self.UpdateLean` DeltaSeconds)
  (`self.UpdateAim`))

(fn `ReadKeys`
  ; While driven, the Hornet reads the keys itself (the soldier stays the possessed pawn, so the game camera and the cursor stay his): ForwardKey and BackKey (W, S), LeftKey and RightKey (A, D), FireKey (left mouse: press starts the charge, release fires)
  (if (not (`self.bDriven`))
    (set `self.MoveX` 0.0)
    (set `self.MoveY` 0.0)
    (set `self.bFireWasDown` false)
    (return))
  (bind (_pc _ispc) (cast `PlayerController` (`GameplayStatics.GetPlayerController` 0) :!pure true))
  (if (not _ispc)
    (return))
  (set `self.MoveY` (- (select `bool` (`PlayerController.IsInputKeyDown` _pc (`self.ForwardKey`)) :`true` 1.0 :`false` 0.0) (select `bool` (`PlayerController.IsInputKeyDown` _pc (`self.BackKey`)) :`true` 1.0 :`false` 0.0)))
  (set `self.MoveX` (- (select `bool` (`PlayerController.IsInputKeyDown` _pc (`self.RightKey`)) :`true` 1.0 :`false` 0.0) (select `bool` (`PlayerController.IsInputKeyDown` _pc (`self.LeftKey`)) :`true` 1.0 :`false` 0.0)))
  (bind _fire (`PlayerController.IsInputKeyDown` _pc (`self.FireKey`)))
  (if (and _fire (not (`self.bFireWasDown`)))
    (`self.FirePressed`))
  (if (and (not _fire) (`self.bFireWasDown`))
    (`self.FireReleased`))
  (set `self.bFireWasDown` _fire))

(fn `FirePressed`
  ; Press: start charging, when the gun is ready (ShotIntervalS after a shot, WeakTimeS after a slug)
  (if (>= (`GameplayStatics.GetTimeSeconds`) (`self.ReadyAtS`))
    (set `self.bCharging` true)
    (set `self.ChargeStartS` (`GameplayStatics.GetTimeSeconds`))))

(fn `FireReleased`
  ; Let go: before full charge, the pellets with the fan narrowed by the charge. At full charge (ChargeTimeS), one slug
  (if (`self.bCharging`)
    (set `self.bCharging` false)
    (bind _charge (`KismetMathLibrary.FClamp` (/ (- (`GameplayStatics.GetTimeSeconds`) (`self.ChargeStartS`)) (`KismetMathLibrary.FMax` (`self.ChargeTimeS`) 0.01)) 0.0 1.0))
    (if (>= _charge 1.0)
      (`self.FireSlug`)
      (else
        (`self.FirePellets` (* (`self.PelletSpreadDeg`) (- 1.0 _charge)))))))
