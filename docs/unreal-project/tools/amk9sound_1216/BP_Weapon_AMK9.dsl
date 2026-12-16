(event `self.ReceiveBeginPlay`
  ; Sound and ammo: a full magazine, the reload clock's rate, the shot's audio components, and the Audio Volumes tagged Indoor (IndoorTag)
  (set `self.Ammo` (`/Game/Shamble/Weapons/PDA_WeaponHandling.MagazineSize` (`self.HandlingData`)))
  (set `self.ReloadRate` (`/Game/Shamble/Weapons/PDA_WeaponHandling.ReloadRate` (`self.HandlingData`)))
  (`self.MakeShotVoices`)
  (`KismetArrayLibrary.Array_Clear` (`self.IndoorVolumes`))
  (bind _outactors (`GameplayStatics.GetAllActorsWithTag` (`self.IndoorTag`)))
  (for _actor _outactors
    (bind (_asaudio_volume _isvolume) (cast `AudioVolume` _actor :!pure true))
    (if _isvolume
      (`KismetArrayLibrary.Array_Add` (`self.IndoorVolumes`) _actor)))
  ; Start: remember the soldier who carries this rifle (its owner)
  (bind _asbp_third_person_character (cast `/Game/Shamble/Core/BP_ThirdPersonCharacter` (`self.GetOwner`)))
  (set `self.Soldier` _asbp_third_person_character))

(event `MakeShotVoices`
  ; The shot's audio components: ShotVoiceCount of them, used in turn. Each stays where its shot was fired (absolute), so a long tail stays put and tails overlap
  (`KismetArrayLibrary.Array_Clear` (`self.ShotVoices`))
  (for _ (range (`self.ShotVoiceCount`))
    (bind _returnvalue (`|AddComponentByClass` :`Class` "/Script/Engine.AudioComponent" :`bManualAttachment` true))
    (`SceneComponent.SetAbsolute` _returnvalue true true true)
    (`AudioComponent.SetSound` _returnvalue (`self.ShotSound`))
    (`KismetArrayLibrary.Array_Add` (`self.ShotVoices`) _returnvalue)))

(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame: work out where a shot would go, so the rifle can point there
  (`self.FindShotTarget`)
  ; In a vehicle there is no reloading: getting in cancels a reload, the bolt's sounds and a pending reload. The rounds already in stay
  (bind _riding (`self.IsRiding`))
  (if (and _riding (or (`self.bReloading`) (`/Game/Shamble/Weapons/BPC_HandlingClock.bRunning` (`self.BoltClock`)) (`KismetSystemLibrary.K2_IsTimerActiveHandle` (`self.TH_AutoReload`))))
    (`self.CancelReload`))
  ; The temporary ammo readout ("4 / 5", bottom right), made once he is the player's soldier
  (if (not (`KismetSystemLibrary.IsValid` (`self.AmmoWidget`)))
    (if (`KismetSystemLibrary.IsValid` (`self.Soldier`))
      (if (`Pawn.IsPlayerControlled` (`self.Soldier`))
        (bind _widget (`|CreateWidget` :`Class` "/Game/Shamble/UI/HUD/WBP_AmmoReadout.WBP_AmmoReadout_C" :`OwningPlayer` (cast `PlayerController` (`Pawn.GetController` (`self.Soldier`)) :!pure true)))
        (set `self.AmmoWidget` _widget)
        (`UserWidget.AddToViewport` _widget 0)
        (`self.UpdateAmmo`)))))

(event `Fire`
  (bind _returnvalue (`SceneComponent.GetSocketLocation` (`self.Mesh`) "Muzzle"))
  (bind _returnvalue_2 (select `bool` (`self.bHasShotTarget`) :`false` (`SceneComponent.GetForwardVector` (`self.Mesh`)) :`true` (`KismetMathLibrary.Normal` (- (`self.ShotTarget`) _returnvalue))))
  (bind _returnvalue_3 (+ _returnvalue (* _returnvalue_2 (`self.RangeCm`))))
  ; 1 The bolt: fire only if the bolt is free, a soldier holds the rifle and a round is in it. Then block clicks for BoltTimeS. During a reload a click ends the reload early instead (StopReloadEarly)
  (if (`self.bReloading`)
    (`self.StopReloadEarly`)
    (elif (and (not (`self.bBoltBusy`)) (`KismetSystemLibrary.IsValid` (`self.Soldier`)) (> (`self.Ammo`) 0))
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
      (`AnimInstance.PlaySlotAnimationAsDynamicMontage` (`SkeletalMeshComponent.GetAnimInstance` (`Character.Mesh` (`self.Soldier`))) "/Game/Shamble/Characters/Shared/Mannequins/Anims/Rifle/MM_Rifle_Fire.MM_Rifle_Fire" "DefaultSlot" 0.05 0.1 1.0 1 -1.0 0.0)
      ; 9 The shot's sound at the muzzle, in this same frame as the tracer. One round less; then the bolt's sounds, or, after the last round, the reload
      (`self.PlayShotSound`)
      (set `self.Ammo` (- (`self.Ammo`) 1))
      (`self.UpdateAmmo`)
      (`self.AfterShot`))))

(event `BoltReady`
  ; The bolt is worked: the next click fires again. If R came during the bolt, the reload starts now
  (set `self.bBoltBusy` false)
  (if (`self.bReloadQueued`)
    (set `self.bReloadQueued` false)
    (`self.StartReload`)))

(event `AutoReload`
  ; The empty rifle reloads on its own, AutoReloadDelayS after its last shot (set by AfterShot)
  (set `self.bReloadQueued` false)
  (`self.StartReload`))

(event `self.ReloadClock.OnClockEvent`
  (params (EventName) (Round) (ElapsedS))
  ; Every reload event: logged, then broadcast (OnReloadEvent: for the active reload bar, the HUD and a reload animation later), then its sound and what it does. The sounds hang on the clock's events, so they cannot drift from the reload at any rate
  (set `self.LastReloadEvent` EventName)
  (`self.LogEvent` EventName Round ElapsedS)
  (`self.OnReloadEvent` EventName Round)
  (switch `name` EventName
    (:`BoltOpen`
      (`self.HandlingTrigger` "BoltOpen"))
    (:`Casing`
      (set `self.bCaseInChamber` false)
      (`self.HandlingTrigger` "Casing"))
    (:`Fill`
      (`self.HandlingTrigger` "Fill"))
    (:`RoundIn`
      (set `self.Ammo` (+ (`self.Ammo`) 1))
      (`self.UpdateAmmo`)
      (if (`self.bStopAfterRound`)
        (set `self.bStopAfterRound` false)
        (`self.JumpToBoltClose`)))
    (:`BoltClose`
      (`self.HandlingTrigger` "BoltClose"))
    (:`Ready`
      (set `self.bReloading` false)
      (set `self.ReloadRate` (`/Game/Shamble/Weapons/PDA_WeaponHandling.ReloadRate` (`self.HandlingData`))))))

(event `self.BoltClock.OnClockEvent`
  (params (EventName) (Round) (ElapsedS))
  ; The bolt after a shot: its three sounds on the handling MetaSound
  (`self.HandlingTrigger` EventName))

(event `HideTracer`
  ; TracerTimeS is over: hide the tracer
  (`SceneComponent.SetVisibility` (`self.Tracer`) false false))

(event `HideHitMark`
  ; HitMarkTimeS is over: hide the mark
  (`SceneComponent.SetVisibility` (`self.HitMark`) false false))

(fn `RequestReload`
  ; R, passed on by the soldier. During a reload R again is the test hook DebugActiveReload: the rest runs at ActiveReloadRate. In a vehicle, or with a full magazine: nothing. During the bolt's BoltTimeS it waits for the bolt (BoltReady starts it)
  (bind _riding (`self.IsRiding`))
  (if (`self.bReloading`)
    (if (`self.DebugActiveReload`)
      (`self.SetReloadRate` (`/Game/Shamble/Weapons/PDA_WeaponHandling.ActiveReloadRate` (`self.HandlingData`))))
    (elif _riding
      _
      (elif (>= (`self.Ammo`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.MagazineSize` (`self.HandlingData`)))
        _
        (elif (`self.bBoltBusy`)
          (set `self.bReloadQueued` true)
          (else
            (`self.StartReload`)))))))

(fn `StartReload`
  (locals (Names :type "Array of Name") (Times :type "Array of Float (double-precision)") (Rounds :type "Array of Integer") (LastFillS :type "Float (double-precision)"))
  (bind _riding (`self.IsRiding`))
  ; Not twice, not in a vehicle, not when full
  (if (or (`self.bReloading`) _riding (>= (`self.Ammo`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.MagazineSize` (`self.HandlingData`))))
    (return))
  ; 1 This reload's events, in seconds at rate 1, all from DA_AMK9_Handling: BoltOpen; Casing when a fired case is in the chamber; per missing round a Fill and, RoundInAfterFillS later, RoundIn (the round counts); BoltClose after the last Fill; Ready after BoltClose
  (`KismetArrayLibrary.Array_Add` (`local.Names`) "BoltOpen")
  (`KismetArrayLibrary.Array_Add` (`local.Times`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.BoltOpenS` (`self.HandlingData`)))
  (`KismetArrayLibrary.Array_Add` (`local.Rounds`) 0)
  (if (`self.bCaseInChamber`)
    (`KismetArrayLibrary.Array_Add` (`local.Names`) "Casing")
    (`KismetArrayLibrary.Array_Add` (`local.Times`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.CasingS` (`self.HandlingData`)))
    (`KismetArrayLibrary.Array_Add` (`local.Rounds`) 0))
  (for _k (range (- (`/Game/Shamble/Weapons/PDA_WeaponHandling.MagazineSize` (`self.HandlingData`)) (`self.Ammo`)))
    (bind _fill (+ (`/Game/Shamble/Weapons/PDA_WeaponHandling.FirstFillS` (`self.HandlingData`)) (* (`KismetMathLibrary.Conv_IntToDouble` _k) (`/Game/Shamble/Weapons/PDA_WeaponHandling.FillEveryS` (`self.HandlingData`)))))
    (`KismetArrayLibrary.Array_Add` (`local.Names`) "Fill")
    (`KismetArrayLibrary.Array_Add` (`local.Times`) _fill)
    (`KismetArrayLibrary.Array_Add` (`local.Rounds`) (+ _k 1))
    (`KismetArrayLibrary.Array_Add` (`local.Names`) "RoundIn")
    (`KismetArrayLibrary.Array_Add` (`local.Times`) (+ _fill (`/Game/Shamble/Weapons/PDA_WeaponHandling.RoundInAfterFillS` (`self.HandlingData`))))
    (`KismetArrayLibrary.Array_Add` (`local.Rounds`) (+ _k 1))
    (set `local.LastFillS` _fill))
  (`KismetArrayLibrary.Array_Add` (`local.Names`) "BoltClose")
  (`KismetArrayLibrary.Array_Add` (`local.Times`) (+ (`local.LastFillS`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.BoltCloseAfterFillS` (`self.HandlingData`))))
  (`KismetArrayLibrary.Array_Add` (`local.Rounds`) 0)
  (`KismetArrayLibrary.Array_Add` (`local.Names`) "Ready")
  (`KismetArrayLibrary.Array_Add` (`local.Times`) (+ (`local.LastFillS`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.BoltCloseAfterFillS` (`self.HandlingData`)) (`/Game/Shamble/Weapons/PDA_WeaponHandling.ReadyAfterBoltCloseS` (`self.HandlingData`))))
  (`KismetArrayLibrary.Array_Add` (`local.Rounds`) 0)
  ; 2 Start one clock at ReloadRate. No firing until Ready. The test log starts over
  (set `self.bReloading` true)
  (set `self.bStopAfterRound` false)
  (`KismetArrayLibrary.Array_Clear` (`self.LogNames`))
  (`KismetArrayLibrary.Array_Clear` (`self.LogRounds`))
  (`KismetArrayLibrary.Array_Clear` (`self.LogTimes`))
  (`KismetArrayLibrary.Array_Clear` (`self.LogClock`))
  (`/Game/Shamble/Weapons/BPC_HandlingClock.StartClock` (`self.ReloadClock`) (`local.Names`) (`local.Times`) (`local.Rounds`) (`self.ReloadRate`)))

(fn `StopReloadEarly`
  ; Fire during a reload: a round being pushed (its Fill has started) still goes in, then the bolt closes; between rounds the bolt closes now. After Ready he can fire
  (if (== (`self.LastReloadEvent`) "Fill")
    (set `self.bStopAfterRound` true)
    (elif (or (== (`self.LastReloadEvent`) "BoltClose") (== (`self.LastReloadEvent`) "Ready"))
      _
      (else
        (`self.JumpToBoltClose`)))))

(fn `JumpToBoltClose`
  ; Ends the reload early: the clock skips to BoltClose; rounds not yet in stay out. For a later rule (and fire during a reload)
  (if (`self.bReloading`)
    (`/Game/Shamble/Weapons/BPC_HandlingClock.JumpTo` (`self.ReloadClock`) "BoltClose")))

(fn `SetReloadRate`
  (params (NewRate :type "Float (double-precision)"))
  ; At any moment: the reload runs at NewRate from now on. Everything still to come moves with it, because it is one clock
  (set `self.ReloadRate` NewRate)
  (`/Game/Shamble/Weapons/BPC_HandlingClock.SetRate` (`self.ReloadClock`) NewRate)
  (if (`self.bReloading`)
    (`self.LogEvent` "SetRate" 0 (- (`GameplayStatics.GetTimeSeconds`) (`/Game/Shamble/Weapons/BPC_HandlingClock.StartTimeS` (`self.ReloadClock`))))))

(fn `CancelReload`
  ; Getting into a vehicle: the reload and the bolt stop and their sounds are cut (Stop). The rounds already in stay
  (`/Game/Shamble/Weapons/BPC_HandlingClock.StopClock` (`self.ReloadClock`))
  (`/Game/Shamble/Weapons/BPC_HandlingClock.StopClock` (`self.BoltClock`))
  (`KismetSystemLibrary.K2_ClearAndInvalidateTimerHandle` (`self.TH_AutoReload`))
  (if (`self.bReloading`)
    (`self.LogEvent` "Cancel" 0 (- (`GameplayStatics.GetTimeSeconds`) (`/Game/Shamble/Weapons/BPC_HandlingClock.StartTimeS` (`self.ReloadClock`))))
    (`self.OnReloadEvent` "Cancel" 0))
  (set `self.bReloading` false)
  (set `self.bReloadQueued` false)
  (set `self.bStopAfterRound` false)
  (set `self.ReloadRate` (`/Game/Shamble/Weapons/PDA_WeaponHandling.ReloadRate` (`self.HandlingData`)))
  (`self.HandlingTrigger` "Stop"))

(fn `AfterShot`
  ; Rounds left: the bolt is worked during BoltTimeS, its three sounds at their fractions of BoltTimeS (BoltCycleSounds). The last round: a fired case stays in the chamber, and the reload starts on its own AutoReloadDelayS later
  (if (> (`self.Ammo`) 0)
    (if (`self.BoltCycleSounds`)
      (`/Game/Shamble/Weapons/BPC_HandlingClock.StartClock` (`self.BoltClock`) (`|MakeArray` "BoltOpen" "Casing" "BoltClose" :!type "Name") (`|MakeArray` (* (`self.BoltTimeS`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.CycleBoltOpenFraction` (`self.HandlingData`))) (* (`self.BoltTimeS`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.CycleCasingFraction` (`self.HandlingData`))) (* (`self.BoltTimeS`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.CycleBoltCloseFraction` (`self.HandlingData`))) :!type "Float (double-precision)") (`|MakeArray` 0 0 0 :!type "Integer") 1.0))
    (else
      (set `self.bCaseInChamber` true)
      (bind _returnvalue (`KismetSystemLibrary.K2_SetTimerDelegate` (`|CreateDelegate` :!event `AutoReload`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.AutoReloadDelayS` (`self.HandlingData`))))
      (set `self.TH_AutoReload` _returnvalue))))

(fn `PlayShotSound`
  ; The shot at the Muzzle socket, on the next shot audio component. Indoor (the short shot) when the muzzle is in an Audio Volume tagged IndoorTag; that volume's reverb comes on top. The value is set before Play, so the MetaSound picks its wave right away
  (bind _muzzle (`SceneComponent.GetSocketLocation` (`self.Mesh`) "Muzzle"))
  (bind _inside (`self.IsIndoor` _muzzle))
  (bind _voice (`KismetArrayLibrary.Array_Get` (`self.ShotVoices`) (`self.NextShotVoice`)))
  (`AudioComponent.Stop` _voice)
  (`SceneComponent.K2_SetWorldLocation` _voice _muzzle false false)
  (`AudioComponent.SetBoolParameter` _voice "Indoor" _inside)
  (`AudioComponent.Play` _voice 0.0)
  (set `self.bLastShotIndoor` _inside)
  (set `self.NextShotVoice` (mod (+ (`self.NextShotVoice`) 1) (`KismetMathLibrary.Max` (`KismetArrayLibrary.Array_Length` (`self.ShotVoices`)) 1))))

(fn `IsIndoor`
  (params (Point :type "Vector Structure"))
  (returns (Inside :type Boolean))
  ; Inside: the point is within an Indoor audio volume's box (its bounds; the volumes over the houses are unrotated boxes)
  (for _volume (`self.IndoorVolumes`)
    (bind (_origin _boxextent) (`Actor.GetActorBounds` _volume false false))
    (if (`KismetMathLibrary.IsPointInBox` Point _origin _boxextent)
      (return true)))
  (return false))

(fn `IsRiding`
  (returns (Riding :type Boolean))
  ; He rides a vehicle: he is attached to it (the Hornet and the Leaper attach him)
  (if (`KismetSystemLibrary.IsValid` (`self.Soldier`))
    (return (`KismetSystemLibrary.IsValid` (`Actor.GetAttachParentActor` (`self.Soldier`)))))
  (return false))

(fn `HandlingTrigger`
  (params (Piece :type Name))
  ; One trigger on MS_AMK9_Handling: BoltOpen, Casing, Fill, BoltClose or Stop. The component plays from Begin Play; if anything stopped it, it starts again
  (if (not (`AudioComponent.IsPlaying` (`self.HandlingAudio`)))
    (`AudioComponent.Play` (`self.HandlingAudio`) 0.0))
  (`AudioParameterControllerInterface.SetTriggerParameter` (`self.HandlingAudio`) Piece))

(fn `UpdateAmmo`
  ; The temporary readout: "4 / 5"
  (if (`KismetSystemLibrary.IsValid` (`self.AmmoWidget`))
    (`/Game/Shamble/UI/HUD/WBP_AmmoReadout.SetAmmo` (`self.AmmoWidget`) (`self.Ammo`) (`/Game/Shamble/Weapons/PDA_WeaponHandling.MagazineSize` (`self.HandlingData`)))))

(fn `LogEvent`
  (params (EventName :type Name) (Round :type Integer) (ElapsedS :type "Float (double-precision)"))
  ; Test: every reload event, its round, its time since the reload started, and where the clock was
  (`KismetArrayLibrary.Array_Add` (`self.LogNames`) EventName)
  (`KismetArrayLibrary.Array_Add` (`self.LogRounds`) Round)
  (`KismetArrayLibrary.Array_Add` (`self.LogTimes`) ElapsedS)
  (`KismetArrayLibrary.Array_Add` (`self.LogClock`) (`/Game/Shamble/Weapons/BPC_HandlingClock.ClockS` (`self.ReloadClock`))))
